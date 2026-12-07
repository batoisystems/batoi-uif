import { expect, it, vi } from 'vitest';
import { start } from './native-app.js';

it('renders the shared job workflow over the native host bridge', async () => {
  const titles = new Map<string, string>();
  const render = vi.fn<(screen: string) => void>();
  const writeTitle = vi.fn((id: string, title: string) => {
    titles.set(id, title);
    return true;
  });
  const host = { render, readTitle: (id: string) => titles.get(id) ?? null, writeTitle };
  const screen = () => JSON.parse(render.mock.lastCall![0]);
  const job = { key: 'inspection-01', label: 'Inspect loading dock' };

  const app = start(host);
  await app.ready;
  expect(screen()).toMatchObject({ kind: 'list', items: [job, { key: 'inspection-02' }] });

  await app.dispatch({ type: 'select', key: job.key });
  expect(screen()).toMatchObject({ kind: 'form', field: { required: true, value: job.label } });
  await app.dispatch({ type: 'submit', name: 'title', value: '   ' });
  expect(screen()).toMatchObject({ field: { error: 'Enter a job title.' } });
  expect(writeTitle).not.toHaveBeenCalled();

  writeTitle.mockReturnValueOnce(false);
  await app.dispatch({ type: 'submit', name: 'title', value: ' Check dock ' });
  expect(screen()).toMatchObject({ kind: 'form', busy: false, status: 'Could not save the job. Try again.' });
  await app.dispatch({ type: 'submit', name: 'title', value: ' Check dock ' });
  expect(writeTitle).toHaveBeenLastCalledWith(job.key, 'Check dock');
  expect(screen()).toMatchObject({ kind: 'list', status: 'Job saved.', focusItem: job.key });
  app.destroy();

  const relaunched = start(host);
  await relaunched.ready;
  expect(screen().items[0]).toEqual({ key: job.key, label: 'Check dock' });
  await relaunched.dispatch({ type: 'select', key: job.key });
  expect(relaunched.goBack()).toBe(true);
  expect(screen()).toMatchObject({ kind: 'list', focusItem: job.key });
  expect(relaunched.goBack()).toBe(false);
  relaunched.destroy();
});
