import { describe, expect, it, vi } from 'vitest';
import { createInspectionFixtureClient } from '../../../apps/rad-starter/src/job-fixtures.js';
import { createJobApp, type Job } from '../../../apps/rad-starter/src/job-app.js';
import { createPortableWebRenderer } from './portable-web.js';

const firstJob = { id: 'dock', title: 'Inspect loading dock' };
const secondJob = { id: 'lighting', title: 'Check emergency lighting' };

describe('portable RAD jobs', () => {
  it('validates in the shared app, saves through the injected client and restores focus', async () => {
    const root = document.createElement('div');
    document.body.append(root);
    try {
      const save = vi.fn(async (job: Job) => ({ ...job, title: `${job.title} (saved)` }));
      const renderer = createPortableWebRenderer(root, (action) => {
        void app.dispatch(action);
      });
      const app = createJobApp({ list: async () => [firstJob, secondJob], save }, renderer.render);
      await app.load();
      root.querySelector('button')!.click();
      const input = () => root.querySelector('input')!;
      const submit = () => root.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      expect(document.activeElement).toBe(input());
      input().value = '  ';
      submit();
      expect(save).not.toHaveBeenCalled();
      expect(input().getAttribute('aria-invalid')).toBe('true');
      expect(root.querySelector(`#${input().getAttribute('aria-describedby')}`)?.textContent).toBe(
        'Enter a job title.',
      );
      expect(document.activeElement).toBe(input());

      input().value = '  Check <dock>  ';
      submit();
      await vi.waitFor(() =>
        expect(root.querySelector('[role="status"]')?.textContent).toBe('Job saved.'),
      );
      expect(save).toHaveBeenCalledExactlyOnceWith({ id: firstJob.id, title: 'Check <dock>' });
      expect(document.activeElement?.textContent).toBe('Check <dock> (saved)');
      expect(root.querySelector('dock')).toBeNull();
      expect(root.textContent).toContain(secondJob.title);
    } finally {
      root.remove();
    }
  });

  it('keeps the draft on an error and ignores duplicate submissions while saving', async () => {
    let rejectSave!: (reason: Error) => void;
    const save = vi.fn(
      () =>
        new Promise<Job>((_, reject) => {
          rejectSave = reject;
        }),
    );
    const render = vi.fn();
    const app = createJobApp({ list: async () => [firstJob], save }, render);
    await app.load();
    await app.dispatch({ type: 'select', key: firstJob.id });
    const submit = { type: 'submit', name: 'title', value: 'New job title' } as const;
    const pending = app.dispatch(submit);
    await app.dispatch(submit);
    expect(save).toHaveBeenCalledTimes(1);
    rejectSave(new Error('offline'));
    await pending;
    expect(render).toHaveBeenLastCalledWith(
      expect.objectContaining({
        kind: 'form',
        busy: false,
        status: 'Could not save the job. Try again.',
        field: expect.objectContaining({ value: submit.value }),
      }),
    );
    await app.dispatch({ type: 'cancel' });
    expect(render).toHaveBeenLastCalledWith(
      expect.objectContaining({
        kind: 'list',
        focusItem: firstJob.id,
        items: [{ key: firstJob.id, label: firstJob.title }],
      }),
    );
  });

  it('reopens saved jobs from the host store and handles Back from the editor', async () => {
    const savedTitles = new Map<string, string>();
    const store = {
      get: async (id: string) => savedTitles.get(id) ?? null,
      set: async (id: string, title: string) => {
        savedTitles.set(id, title);
      },
    };
    const client = createInspectionFixtureClient(store);
    const [sample] = await client.list();
    await client.save({ ...sample, title: 'Reinspect loading dock' });

    const render = vi.fn();
    const app = createJobApp(createInspectionFixtureClient(store), render);
    await app.load();
    expect(app.goBack()).toBe(false);
    await app.dispatch({ type: 'select', key: sample.id });
    expect(render).toHaveBeenLastCalledWith(
      expect.objectContaining({
        kind: 'form',
        field: expect.objectContaining({ value: 'Reinspect loading dock' }),
      }),
    );
    expect(app.goBack()).toBe(true);
    expect(render).toHaveBeenLastCalledWith(
      expect.objectContaining({ kind: 'list', focusItem: sample.id }),
    );
    expect(app.goBack()).toBe(false);
  });
});
