type State = Record<string, unknown>;
type Subscriber = (value: unknown) => void;
type Computed = (state: State) => unknown;
type SyncStatus = 'queued' | 'syncing' | 'synced' | 'failed' | 'conflict' | 'expired';
interface SyncQueueOptions {
    maxItems?: number;
    maxAttempts?: number;
    ttlMilliseconds?: number;
    owner?: string;
    now?: () => Date;
}
interface StoreOptions {
    immutable?: boolean;
    persist?: 'local' | 'session';
    key?: string;
    computed?: Record<string, Computed>;
    maxPersistBytes?: number;
    onPersistError?: (error: Error) => void;
    persistVersion?: number;
}
interface MicroAppStoreOptions extends StoreOptions {
    historyLimit?: number;
}
type ArtifactStoreOptions = MicroAppStoreOptions;
interface LocalStoreOptions {
    namespace?: string;
    driver?: 'indexeddb' | 'localstorage' | 'memory';
    maxBytes?: number;
    maxEntries?: number;
    version?: number;
    databaseName?: string;
    storeName?: string;
    migrate?: (context: IndexedDBMigrationContext) => void;
}
interface IndexedDBMigrationContext {
    database: IDBDatabase;
    transaction: IDBTransaction;
    store: IDBObjectStore;
    oldVersion: number;
    newVersion: number;
}
interface LocalStore {
    namespace: string;
    version: number;
    get<T = unknown>(key: string): Promise<T | undefined>;
    set<T = unknown>(key: string, value: T): Promise<void>;
    delete(key: string): Promise<void>;
    list<T = unknown>(): Promise<Array<{
        key: string;
        value: T;
    }>>;
    clear(): Promise<void>;
    exportJSON(space?: number): Promise<string>;
    importJSON(json: string): Promise<void>;
}
interface SyncQueueItem<T = unknown> {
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
interface SyncQueue<T = unknown> {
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
declare function createStore<T extends State>(initialState: T): {
    get(path?: string): unknown;
    replace(next: State): void;
    set(path: string, value: unknown): void;
    update(path: string, updater: (value: unknown) => unknown): void;
    push(path: string, value: unknown): void;
    removeAt(path: string, index: number): void;
    subscribe(pathOrHandler: string | Subscriber, handler?: Subscriber): () => void;
    bind(root?: ParentNode): void;
    destroy(): void;
};
declare function createAdvancedStore<T extends State>(initialState: T, options?: StoreOptions): {
    get(path?: string): unknown;
    replace(next: State): void;
    set(path: string, value: unknown): void;
    update(path: string, updater: (value: unknown) => unknown): void;
    push(path: string, value: unknown): void;
    removeAt(path: string, index: number): void;
    subscribe(pathOrHandler: string | Subscriber, handler?: Subscriber): () => void;
    bind(root?: ParentNode): void;
    destroy(): void;
};
/** @deprecated Use createArtifactStore. */
declare function createMicroAppStore<T extends State>(initialState: T, options?: MicroAppStoreOptions): {
    set(path: string, value: unknown): void;
    update(path: string, updater: (value: unknown) => unknown): void;
    push(path: string, value: unknown): void;
    removeAt(path: string, index: number): void;
    reset(): void;
    exportJSON(space?: number): string;
    importJSON(json: string): void;
    canUndo(): boolean;
    canRedo(): boolean;
    undo(): boolean;
    redo(): boolean;
    get(path?: string): unknown;
    replace(next: State): void;
    subscribe(pathOrHandler: string | Subscriber, handler?: Subscriber): () => void;
    bind(root?: ParentNode): void;
    destroy(): void;
};
declare function createArtifactStore<T extends State>(initialState: T, options?: ArtifactStoreOptions): {
    set(path: string, value: unknown): void;
    update(path: string, updater: (value: unknown) => unknown): void;
    push(path: string, value: unknown): void;
    removeAt(path: string, index: number): void;
    reset(): void;
    exportJSON(space?: number): string;
    importJSON(json: string): void;
    canUndo(): boolean;
    canRedo(): boolean;
    undo(): boolean;
    redo(): boolean;
    get(path?: string): unknown;
    replace(next: State): void;
    subscribe(pathOrHandler: string | Subscriber, handler?: Subscriber): () => void;
    bind(root?: ParentNode): void;
    destroy(): void;
};
declare function createIndexedDBLocalStore(options?: LocalStoreOptions): LocalStore;
declare function createLocalStore(options?: LocalStoreOptions): LocalStore;
declare function createSyncQueue<T = unknown>(store: LocalStore, key?: string, options?: SyncQueueOptions): SyncQueue<T>;

export { type ArtifactStoreOptions, type IndexedDBMigrationContext, type LocalStore, type LocalStoreOptions, type MicroAppStoreOptions, type StoreOptions, type SyncQueue, type SyncQueueItem, type SyncQueueOptions, type SyncStatus, createAdvancedStore, createArtifactStore, createIndexedDBLocalStore, createLocalStore, createMicroAppStore, createStore, createSyncQueue };
