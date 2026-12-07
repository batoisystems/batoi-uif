import type {
  PortableAction,
  PortableScreen,
} from '../../../packages/profiles/src/portable-screen.js';

export interface Job {
  id: string;
  title: string;
}

export interface JobClient {
  list(): Promise<readonly Job[]>;
  save(job: Job): Promise<Job>;
}

export function createJobApp(client: JobClient, render: (screen: PortableScreen) => void) {
  let jobs: readonly Job[] = [];
  let editing: Job | undefined;
  let busy = false;
  let destroyed = false;

  function showList(status = '', focusItem?: string, retry = false) {
    render({
      kind: 'list',
      title: 'Inspection jobs',
      status,
      focusItem,
      retryLabel: retry ? 'Retry loading jobs' : undefined,
      items: jobs.map(({ id, title }) => ({ key: id, label: title })),
    });
  }

  function showForm(job: Job, status = '', error?: string) {
    render({
      kind: 'form',
      title: 'Edit inspection job',
      status,
      busy,
      submitLabel: 'Save job',
      cancelLabel: 'Cancel',
      field: { name: 'title', label: 'Job title', value: job.title, required: true, error },
    });
  }

  async function load() {
    if (busy || destroyed) return;
    busy = true;
    showList('Loading jobs…');
    try {
      jobs = await client.list();
      if (!destroyed) showList(jobs.length ? '' : 'No inspection jobs.');
    } catch {
      if (!destroyed) showList('Could not load jobs.', undefined, true);
    } finally {
      busy = false;
    }
  }

  function goBack(): boolean {
    if (destroyed || !editing) return false;
    if (!busy) {
      const { id } = editing;
      editing = undefined;
      showList('', id);
    }
    return true;
  }

  async function dispatch(action: PortableAction): Promise<void> {
    if (destroyed || busy) return;
    if (action.type === 'retry' && !editing) return load();
    if (action.type === 'select' && !editing) {
      editing = jobs.find((job) => job.id === action.key);
      if (editing) showForm(editing);
      return;
    }
    if (!editing) return;
    if (action.type === 'cancel') {
      goBack();
      return;
    }
    if (action.type !== 'submit' || action.name !== 'title') return;
    const title = action.value.trim();
    if (!title) {
      showForm({ ...editing, title: action.value }, '', 'Enter a job title.');
      return;
    }
    const draft = { ...editing, title };
    busy = true;
    showForm(draft, 'Saving job…');
    try {
      const saved = await client.save(draft);
      if (destroyed) return;
      jobs = jobs.map((job) => (job.id === draft.id ? { ...saved, id: draft.id } : job));
      editing = undefined;
      showList('Job saved.', draft.id);
    } catch {
      if (!destroyed) {
        busy = false;
        showForm(draft, 'Could not save the job. Try again.');
      }
    } finally {
      busy = false;
    }
  }

  return {
    load,
    dispatch,
    goBack,
    destroy() {
      destroyed = true;
    },
  };
}
