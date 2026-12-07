import {
  assertSafeObject,
  assertSafePropertyPath,
  isSafeObjectKey,
  parseUIFJSON,
} from '@batoi/uif-core';

type State = Record<string, unknown>;
type Subscriber = (value: unknown) => void;
type Computed = (state: State) => unknown;
export type SyncStatus = 'queued' | 'syncing' | 'synced' | 'failed' | 'conflict' | 'expired';

export interface SyncQueueOptions {
  maxItems?: number;
  maxAttempts?: number;
  ttlMilliseconds?: number;
  owner?: string;
  now?: () => Date;
}

export interface StoreOptions {
  immutable?: boolean;
  persist?: 'local' | 'session';
  key?: string;
  computed?: Record<string, Computed>;
  maxPersistBytes?: number;
  onPersistError?: (error: Error) => void;
  persistVersion?: number;
}

export interface MicroAppStoreOptions extends StoreOptions {
  historyLimit?: number;
}

export type ArtifactStoreOptions = MicroAppStoreOptions;

export interface LocalStoreOptions {
  namespace?: string;
  driver?: 'indexeddb' | 'localstorage' | 'memory';
  maxBytes?: number;
  maxEntries?: number;
  version?: number;
  databaseName?: string;
  storeName?: string;
  migrate?: (context: IndexedDBMigrationContext) => void;
}

export interface IndexedDBMigrationContext {
  database: IDBDatabase;
  transaction: IDBTransaction;
  store: IDBObjectStore;
  oldVersion: number;
  newVersion: number;
}

export interface LocalStore {
  namespace: string;
  version: number;
  get<T = unknown>(key: string): Promise<T | undefined>;
  set<T = unknown>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<void>;
  list<T = unknown>(): Promise<Array<{ key: string; value: T }>>;
  clear(): Promise<void>;
  exportJSON(space?: number): Promise<string>;
  importJSON(json: string): Promise<void>;
}

export interface SyncQueueItem<T = unknown> {
  id: string;
  action: string;
  payload: T;
  status: SyncStatus;
  attempts: number;
  createdAt: string;
  updatedAt: string;
  lastError?: string;
  owner?: string;
  expiresAt?: string;
}

export interface SyncQueue<T = unknown> {
  enqueue(action: string, payload: T, id?: string): Promise<SyncQueueItem<T>>;
  list(status?: SyncStatus): Promise<SyncQueueItem<T>[]>;
  update(id: string, patch: Partial<Omit<SyncQueueItem<T>, 'id' | 'createdAt'>>): Promise<SyncQueueItem<T>>;
  remove(id: string): Promise<void>;
  clear(status?: SyncStatus): Promise<void>;
  clearOwner(owner?: string): Promise<void>;
  resolveConflict(id: string, payload: T): Promise<SyncQueueItem<T>>;
  exportJSON(space?: number): Promise<string>;
  importJSON(json: string): Promise<void>;
}

function getByPath(obj: State, path: string): unknown {
  assertSafePropertyPath(path);
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object') return (acc as State)[part];
    return undefined;
  }, obj);
}

function setByPath(obj: State, path: string, value: unknown): void {
  assertSafePropertyPath(path);
  assertSafeObject(value);
  const parts = path.split('.');
  const leaf = parts.pop();
  if (!leaf) return;
  let ref: State = obj;
  for (const part of parts) {
    if (typeof ref[part] !== 'object' || ref[part] === null) ref[part] = {};
    ref = ref[part] as State;
  }
  ref[leaf] = value;
}

export function createStore<T extends State>(initialState: T) {
  return createAdvancedStore(initialState);
}

export function createAdvancedStore<T extends State>(initialState: T, options: StoreOptions = {}) {
  assertSafeObject(initialState);
  const persistVersion = Math.max(1, Math.floor(options.persistVersion ?? 1));
  const maxPersistBytes = Math.max(1, Math.floor(options.maxPersistBytes ?? 1_000_000));
  const reportPersistError = (operation: string, error: unknown) => {
    const cause = error instanceof Error ? error : new Error(String(error));
    options.onPersistError?.(new Error(`State persistence ${operation} failed: ${cause.message}`, { cause }));
  };
  let storage: Storage | undefined;
  try {
    storage = options.persist === 'local' ? window.localStorage : options.persist === 'session' ? window.sessionStorage : undefined;
  } catch (error) {
    reportPersistError('initialization', error);
  }
  let state = structuredClone(initialState) as State;
  if (storage && options.key) {
    try {
      const persisted = storage.getItem(options.key);
      if (persisted !== null) {
        if (byteLength(persisted) > maxPersistBytes) throw new Error(`payload exceeds the ${maxPersistBytes} byte limit`);
        const parsed = JSON.parse(persisted) as unknown;
        assertSafeObject(parsed);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('payload must be a JSON object');
        if ('__uifStateVersion' in parsed) {
          const envelope = parsed as { __uifStateVersion?: unknown; state?: unknown };
          if (envelope.__uifStateVersion !== persistVersion) throw new Error(`version ${String(envelope.__uifStateVersion)} does not match ${persistVersion}`);
          if (!envelope.state || typeof envelope.state !== 'object' || Array.isArray(envelope.state)) throw new Error('envelope state must be a JSON object');
          state = envelope.state as State;
        } else {
          if (persistVersion !== 1) throw new Error(`legacy state does not match version ${persistVersion}`);
          state = parsed as State;
        }
      }
    } catch (error) {
      reportPersistError('read', error);
    }
  }
  const subscribers = new Map<string, Set<Subscriber>>();
  const notify = (path: string) => {
    if (storage && options.key) {
      try {
        const serialized = JSON.stringify({ __uifStateVersion: persistVersion, state });
        if (byteLength(serialized) > maxPersistBytes) throw new Error(`payload exceeds the ${maxPersistBytes} byte limit`);
        storage.setItem(options.key, serialized);
      } catch (error) {
        reportPersistError('write', error);
      }
    }
    subscribers.get(path)?.forEach((fn) => fn(getByPath(state, path)));
    if (path !== '*') subscribers.get('*')?.forEach((fn) => fn(state));
  };
  const nextState = (): State => (options.immutable ? structuredClone(state) : state);

  const api = {
    get(path?: string): unknown {
      if (path && options.computed?.[path]) return options.computed[path](state);
      return path ? getByPath(state, path) : state;
    },
    replace(next: State): void {
      assertSafeObject(next);
      state = structuredClone(next);
      notify('*');
    },
    set(path: string, value: unknown): void {
      state = nextState();
      setByPath(state, path, value);
      notify(path);
    },
    update(path: string, updater: (value: unknown) => unknown): void {
      this.set(path, updater(getByPath(state, path)));
    },
    push(path: string, value: unknown): void {
      const list = getByPath(state, path);
      this.set(path, [...(Array.isArray(list) ? list : []), value]);
    },
    removeAt(path: string, index: number): void {
      const list = getByPath(state, path);
      if (!Array.isArray(list)) return;
      this.set(
        path,
        list.filter((_, i) => i !== index),
      );
    },
    subscribe(pathOrHandler: string | Subscriber, handler?: Subscriber): () => void {
      const path = typeof pathOrHandler === 'string' ? pathOrHandler : '*';
      const cb = typeof pathOrHandler === 'string' ? handler : pathOrHandler;
      if (!cb) return () => undefined;
      if (!subscribers.has(path)) subscribers.set(path, new Set());
      subscribers.get(path)?.add(cb);
      return () => subscribers.get(path)?.delete(cb);
    },
    bind(root: ParentNode = document): void {
      root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[data-uif-model]').forEach((el) => {
        const path = el.dataset.uifModel;
        if (!path) return;
        el.addEventListener('input', () => this.set(path, el.value));
      });
      root.querySelectorAll<HTMLElement>('[data-uif-bind]').forEach((el) => {
        const path = el.dataset.uifBind;
        if (!path) return;
        this.subscribe(path, (value) => {
          el.textContent = String(value ?? '');
        });
        el.textContent = String(this.get(path) ?? '');
      });
    },
    destroy(): void {
      subscribers.clear();
    },
  };
  return api;
}

/** @deprecated Use createArtifactStore. */
export function createMicroAppStore<T extends State>(initialState: T, options: MicroAppStoreOptions = {}) {
  const base = createAdvancedStore(initialState, { ...options, immutable: true });
  const historyLimit = Math.max(1, options.historyLimit ?? 50);
  const past: State[] = [];
  const future: State[] = [];
  const snapshot = () => structuredClone(base.get() as State);
  const remember = () => {
    past.push(snapshot());
    if (past.length > historyLimit) past.shift();
    future.length = 0;
  };

  return {
    ...base,
    set(path: string, value: unknown): void {
      remember();
      base.set(path, value);
    },
    update(path: string, updater: (value: unknown) => unknown): void {
      remember();
      base.set(path, updater(base.get(path)));
    },
    push(path: string, value: unknown): void {
      remember();
      base.push(path, value);
    },
    removeAt(path: string, index: number): void {
      remember();
      base.removeAt(path, index);
    },
    reset(): void {
      remember();
      base.replace(structuredClone(initialState));
    },
    exportJSON(space = 2): string {
      return JSON.stringify(base.get(), null, space);
    },
    importJSON(json: string): void {
      const parsed = JSON.parse(json) as State;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Micro App state must be a JSON object');
      assertSafeObject(parsed);
      remember();
      base.replace(parsed);
    },
    canUndo(): boolean {
      return past.length > 0;
    },
    canRedo(): boolean {
      return future.length > 0;
    },
    undo(): boolean {
      const previous = past.pop();
      if (!previous) return false;
      future.push(snapshot());
      base.replace(previous);
      return true;
    },
    redo(): boolean {
      const next = future.pop();
      if (!next) return false;
      past.push(snapshot());
      base.replace(next);
      return true;
    },
  };
}

export function createArtifactStore<T extends State>(initialState: T, options: ArtifactStoreOptions = {}) {
  return createMicroAppStore(initialState, options);
}

function makeScopedKey(namespace: string, key: string): string {
  return `${namespace}:${key}`;
}

function stripScope(namespace: string, key: string): string {
  return key.startsWith(`${namespace}:`) ? key.slice(namespace.length + 1) : key;
}

const localStoreMetadataKey = '__uif_meta__';

function localStoreError(operation: string, error: unknown): Error {
  const message = error instanceof Error ? error.message : String(error);
  return new Error(`Local store ${operation} failed: ${message}`, { cause: error });
}

function validateLocalStoreKey(key: string): void {
  if (!key || key.length > 200 || key === localStoreMetadataKey || !isSafeObjectKey(key)) throw new Error('Local store key must be 1-200 characters and not reserved');
}

function validateStorageIdentifier(value: string, label: string): void {
  if (!value || value.length > 200 || !isSafeObjectKey(value) || /[\u0000-\u001f]/.test(value)) {
    throw new Error(`${label} must be 1-200 safe characters`);
  }
}

function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

function makeMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

function idbRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'));
  });
}

function idbTransactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error ?? new Error('IndexedDB transaction aborted'));
    transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB transaction failed'));
  });
}

export function createIndexedDBLocalStore(options: LocalStoreOptions = {}): LocalStore {
  const namespace = options.namespace || 'uif';
  const version = Math.max(1, Math.floor(options.version ?? 1));
  const maxBytes = Math.max(1, Math.floor(options.maxBytes ?? 1_000_000));
  const maxEntries = Math.max(1, Math.floor(options.maxEntries ?? 1_000));
  const databaseName = options.databaseName || `batoi-uif:${namespace}`;
  const storeName = options.storeName || 'records';
  validateStorageIdentifier(namespace, 'Local store namespace');
  validateStorageIdentifier(databaseName, 'IndexedDB database name');
  validateStorageIdentifier(storeName, 'IndexedDB object store name');
  if (typeof indexedDB === 'undefined') throw new Error('Local store initialization failed: IndexedDB is unavailable');

  const database = new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open(databaseName, version);
    open.onupgradeneeded = (event) => {
      const db = open.result;
      const transaction = open.transaction;
      if (!transaction) return;
      const store = db.objectStoreNames.contains(storeName)
        ? transaction.objectStore(storeName)
        : db.createObjectStore(storeName);
      options.migrate?.({
        database: db,
        transaction,
        store,
        oldVersion: event.oldVersion,
        newVersion: event.newVersion ?? version,
      });
    };
    open.onsuccess = () => {
      open.result.onversionchange = () => open.result.close();
      resolve(open.result);
    };
    open.onerror = () => reject(localStoreError('initialization', open.error));
    open.onblocked = () => reject(localStoreError('initialization', new Error('IndexedDB upgrade is blocked by another open page')));
  });

  const serialize = (value: unknown): string => {
    assertSafeObject(value);
    let serialized: string | undefined;
    try {
      serialized = JSON.stringify(value);
    } catch (error) {
      throw localStoreError('serialization', error);
    }
    if (serialized === undefined) throw new Error('Local store values must be JSON-serializable');
    if (byteLength(serialized) > maxBytes) throw new Error(`Local store value exceeds the ${maxBytes} byte limit`);
    return serialized;
  };

  const api: LocalStore = {
    namespace,
    version,
    async get<T = unknown>(key: string): Promise<T | undefined> {
      validateLocalStoreKey(key);
      try {
        const db = await database;
        const raw = await idbRequest(db.transaction(storeName).objectStore(storeName).get(key)) as unknown;
        return typeof raw === 'string' ? JSON.parse(raw) as T : undefined;
      } catch (error) {
        throw localStoreError(`read for ${key}`, error);
      }
    },
    async set<T = unknown>(key: string, value: T): Promise<void> {
      validateLocalStoreKey(key);
      const raw = serialize(value);
      try {
        const db = await database;
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const [existing, count] = await Promise.all([
          idbRequest(store.getKey(key)),
          idbRequest(store.count()),
        ]);
        if (existing === undefined && count >= maxEntries) {
          transaction.abort();
          throw new Error(`Local store exceeds the ${maxEntries} entry limit`);
        }
        store.put(raw, key);
        await idbTransactionDone(transaction);
      } catch (error) {
        if (error instanceof Error && error.message.startsWith('Local store ')) throw error;
        throw localStoreError(`write for ${key}`, error);
      }
    },
    async delete(key: string): Promise<void> {
      validateLocalStoreKey(key);
      try {
        const db = await database;
        const transaction = db.transaction(storeName, 'readwrite');
        transaction.objectStore(storeName).delete(key);
        await idbTransactionDone(transaction);
      } catch (error) {
        throw localStoreError(`delete for ${key}`, error);
      }
    },
    async list<T = unknown>(): Promise<Array<{ key: string; value: T }>> {
      try {
        const db = await database;
        const transaction = db.transaction(storeName);
        const store = transaction.objectStore(storeName);
        const [keys, values] = await Promise.all([idbRequest(store.getAllKeys()), idbRequest(store.getAll())]);
        return keys.map((key, index) => ({ key: String(key), value: JSON.parse(String(values[index])) as T }));
      } catch (error) {
        throw localStoreError('list', error);
      }
    },
    async clear(): Promise<void> {
      try {
        const db = await database;
        const transaction = db.transaction(storeName, 'readwrite');
        transaction.objectStore(storeName).clear();
        await idbTransactionDone(transaction);
      } catch (error) {
        throw localStoreError('clear', error);
      }
    },
    async exportJSON(space = 2): Promise<string> {
      const entries = await api.list();
      return JSON.stringify(entries.reduce<Record<string, unknown>>((output, entry) => {
        output[entry.key] = entry.value;
        return output;
      }, Object.create(null) as Record<string, unknown>), null, space);
    },
    async importJSON(json: string): Promise<void> {
      if (byteLength(json) > maxBytes * maxEntries) throw new Error('Local store import exceeds the aggregate byte limit');
      const parsed = JSON.parse(json) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Local store import must be a JSON object');
      assertSafeObject(parsed);
      const entries = Object.entries(parsed);
      if (entries.length > maxEntries) throw new Error(`Local store import exceeds the ${maxEntries} entry limit`);
      const serialized = entries.map(([key, value]) => {
        validateLocalStoreKey(key);
        return [key, serialize(value)] as const;
      });
      try {
        const db = await database;
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        store.clear();
        serialized.forEach(([key, raw]) => store.put(raw, key));
        await idbTransactionDone(transaction);
      } catch (error) {
        throw localStoreError('import', error);
      }
    },
  };
  return api;
}

export function createLocalStore(options: LocalStoreOptions = {}): LocalStore {
  if (options.driver === 'indexeddb') return createIndexedDBLocalStore(options);
  const namespace = options.namespace || 'uif';
  const version = Math.max(1, Math.floor(options.version ?? 1));
  const maxBytes = Math.max(1, Math.floor(options.maxBytes ?? 1_000_000));
  const maxEntries = Math.max(1, Math.floor(options.maxEntries ?? 1_000));
  validateStorageIdentifier(namespace, 'Local store namespace');
  let storage: Storage;
  try {
    storage = options.driver === 'memory' ? makeMemoryStorage() : window.localStorage;
    const metadataKey = makeScopedKey(namespace, localStoreMetadataKey);
    const rawMetadata = storage.getItem(metadataKey);
    if (rawMetadata) {
      const metadata = JSON.parse(rawMetadata) as { version?: unknown };
      if (metadata.version !== version) throw new Error(`namespace version ${String(metadata.version)} does not match ${version}`);
    } else storage.setItem(metadataKey, JSON.stringify({ version }));
  } catch (error) {
    throw localStoreError('initialization', error);
  }

  const serialize = (value: unknown): string => {
    assertSafeObject(value);
    let serialized: string | undefined;
    try {
      serialized = JSON.stringify(value);
    } catch (error) {
      throw localStoreError('serialization', error);
    }
    if (serialized === undefined) throw new Error('Local store values must be JSON-serializable');
    if (byteLength(serialized) > maxBytes) throw new Error(`Local store value exceeds the ${maxBytes} byte limit`);
    return serialized;
  };

  const scopedEntries = (): Array<{ key: string; raw: string }> => {
    const entries: Array<{ key: string; raw: string }> = [];
    for (let index = 0; index < storage.length; index += 1) {
      const scopedKey = storage.key(index);
      if (!scopedKey?.startsWith(`${namespace}:`)) continue;
      const key = stripScope(namespace, scopedKey);
      if (key === localStoreMetadataKey) continue;
      const raw = storage.getItem(scopedKey);
      if (raw !== null) entries.push({ key, raw });
    }
    return entries;
  };

  const api: LocalStore = {
    namespace,
    version,
    async get<T = unknown>(key: string): Promise<T | undefined> {
      validateLocalStoreKey(key);
      try {
        const raw = storage.getItem(makeScopedKey(namespace, key));
        return raw === null ? undefined : (JSON.parse(raw) as T);
      } catch (error) {
        throw localStoreError(`read for ${key}`, error);
      }
    },
    async set<T = unknown>(key: string, value: T): Promise<void> {
      validateLocalStoreKey(key);
      const exists = storage.getItem(makeScopedKey(namespace, key)) !== null;
      if (!exists && scopedEntries().length >= maxEntries) throw new Error(`Local store exceeds the ${maxEntries} entry limit`);
      try {
        storage.setItem(makeScopedKey(namespace, key), serialize(value));
      } catch (error) {
        if (error instanceof Error && error.message.startsWith('Local store ')) throw error;
        throw localStoreError(`write for ${key}`, error);
      }
    },
    async delete(key: string): Promise<void> {
      validateLocalStoreKey(key);
      try {
        storage.removeItem(makeScopedKey(namespace, key));
      } catch (error) {
        throw localStoreError(`delete for ${key}`, error);
      }
    },
    async list<T = unknown>(): Promise<Array<{ key: string; value: T }>> {
      try {
        return scopedEntries().map(({ key, raw }) => ({ key, value: JSON.parse(raw) as T }));
      } catch (error) {
        throw localStoreError('list', error);
      }
    },
    async clear(): Promise<void> {
      try {
        scopedEntries().forEach((item) => storage.removeItem(makeScopedKey(namespace, item.key)));
      } catch (error) {
        throw localStoreError('clear', error);
      }
    },
    async exportJSON(space = 2): Promise<string> {
      const entries = await api.list();
      return JSON.stringify(
        entries.reduce<Record<string, unknown>>((acc, item) => {
          acc[item.key] = item.value;
          return acc;
        }, Object.create(null) as Record<string, unknown>),
        null,
        space,
      );
    },
    async importJSON(json: string): Promise<void> {
      if (byteLength(json) > maxBytes) throw new Error(`Local store import exceeds the ${maxBytes} byte limit`);
      const parsed = JSON.parse(json) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Local store import must be a JSON object');
      assertSafeObject(parsed);
      const next = Object.entries(parsed);
      if (next.length > maxEntries) throw new Error(`Local store import exceeds the ${maxEntries} entry limit`);
      const serialized = next.map(([key, value]) => {
        validateLocalStoreKey(key);
        return { key, raw: serialize(value) };
      });
      const previous = scopedEntries();
      try {
        await api.clear();
        serialized.forEach(({ key, raw }) => storage.setItem(makeScopedKey(namespace, key), raw));
      } catch (error) {
        scopedEntries().forEach((item) => storage.removeItem(makeScopedKey(namespace, item.key)));
        previous.forEach(({ key, raw }) => storage.setItem(makeScopedKey(namespace, key), raw));
        throw localStoreError('import', error);
      }
    },
  };

  return api;
}

function id(prefix = 'sync'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createSyncQueue<T = unknown>(store: LocalStore, key = 'sync-queue', options: SyncQueueOptions = {}): SyncQueue<T> {
  validateLocalStoreKey(key);
  if (options.owner) validateStorageIdentifier(options.owner, 'Sync queue owner');
  const maxItems = Math.max(1, Math.floor(options.maxItems ?? 1_000));
  const maxAttempts = Math.max(1, Math.floor(options.maxAttempts ?? 10));
  const ttlMilliseconds = options.ttlMilliseconds === undefined ? undefined : Math.max(1, Math.floor(options.ttlMilliseconds));
  const now = options.now ?? (() => new Date());
  const read = async (): Promise<SyncQueueItem<T>[]> => (await store.get<SyncQueueItem<T>[]>(key)) ?? [];
  const write = (items: SyncQueueItem<T>[]) => store.set(key, items);
  return {
    async enqueue(action: string, payload: T, itemId = id()): Promise<SyncQueueItem<T>> {
      validateStorageIdentifier(action, 'Sync queue action');
      validateLocalStoreKey(itemId);
      assertSafeObject(payload);
      const items = await read();
      if (items.length >= maxItems) throw new Error(`Sync queue exceeds the ${maxItems} item limit`);
      if (items.some((entry) => entry.id === itemId)) throw new Error(`Sync queue item already exists: ${itemId}`);
      const timestamp = now();
      const createdAt = timestamp.toISOString();
      const item: SyncQueueItem<T> = {
        id: itemId,
        action,
        payload,
        status: 'queued',
        attempts: 0,
        createdAt,
        updatedAt: createdAt,
        owner: options.owner,
        expiresAt: ttlMilliseconds ? new Date(timestamp.getTime() + ttlMilliseconds).toISOString() : undefined,
      };
      await write([...items, item]);
      return item;
    },
    async list(status?: SyncStatus): Promise<SyncQueueItem<T>[]> {
      const items = await read();
      let changed = false;
      const timestamp = now().getTime();
      items.forEach((item) => {
        if (item.expiresAt && Date.parse(item.expiresAt) <= timestamp && !['synced', 'expired'].includes(item.status)) {
          item.status = 'expired';
          item.updatedAt = new Date(timestamp).toISOString();
          changed = true;
        }
      });
      if (changed) await write(items);
      return status ? items.filter((item) => item.status === status) : items;
    },
    async update(itemId: string, patch: Partial<Omit<SyncQueueItem<T>, 'id' | 'createdAt'>>): Promise<SyncQueueItem<T>> {
      assertSafeObject(patch);
      const items = await read();
      const index = items.findIndex((item) => item.id === itemId);
      if (index < 0) throw new Error(`Sync queue item not found: ${itemId}`);
      if (patch.attempts !== undefined && (!Number.isInteger(patch.attempts) || patch.attempts < 0 || patch.attempts > maxAttempts)) {
        throw new Error(`Sync queue attempts must be between 0 and ${maxAttempts}`);
      }
      const next = { ...items[index], ...patch, updatedAt: new Date().toISOString() };
      items[index] = next;
      await write(items);
      return next;
    },
    async remove(itemId: string): Promise<void> {
      await write((await read()).filter((item) => item.id !== itemId));
    },
    async clear(status?: SyncStatus): Promise<void> {
      await write(status ? (await read()).filter((item) => item.status !== status) : []);
    },
    async clearOwner(owner = options.owner): Promise<void> {
      if (!owner) throw new Error('Sync queue owner is required for owner-scoped cleanup');
      validateStorageIdentifier(owner, 'Sync queue owner');
      await write((await read()).filter((item) => item.owner !== owner));
    },
    async resolveConflict(itemId: string, payload: T): Promise<SyncQueueItem<T>> {
      assertSafeObject(payload);
      const items = await read();
      const item = items.find((entry) => entry.id === itemId);
      if (!item || item.status !== 'conflict') throw new Error(`Sync queue conflict not found: ${itemId}`);
      return this.update(itemId, { payload, status: 'queued', attempts: 0, lastError: undefined });
    },
    async exportJSON(space = 2): Promise<string> {
      return JSON.stringify(await read(), null, space);
    },
    async importJSON(json: string): Promise<void> {
      const result = parseUIFJSON<SyncQueueItem<T>[]>(json, {
        shape: 'array',
        limits: { maxBytes: 5_000_000, maxCharacters: 5_000_000, maxItems, maxKeys: maxItems * 12, maxDepth: 16 },
      });
      if (!result.valid || !result.value) throw new Error('Sync queue import must be safe, bounded JSON');
      result.value.forEach((item) => {
        if (!item || typeof item !== 'object' || typeof item.id !== 'string' || typeof item.action !== 'string') throw new Error('Sync queue import contains an invalid item');
        if (options.owner && item.owner !== options.owner) throw new Error('Sync queue import contains an item owned by another principal');
      });
      await write(result.value);
    },
  };
}
