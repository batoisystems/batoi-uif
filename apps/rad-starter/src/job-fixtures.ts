import type { JobClient } from './job-app.js';

interface JobTitleStore {
  get(id: string): Promise<string | null>;
  set(id: string, title: string): Promise<void>;
}

const sampleJobs = [
  { id: 'inspection-01', title: 'Inspect loading dock' },
  { id: 'inspection-02', title: 'Check emergency lighting' },
];

export function createInspectionFixtureClient(store?: JobTitleStore): JobClient {
  return {
    async list() {
      return Promise.all(
        sampleJobs.map(async ({ id, title }) => ({
          id,
          title: (await store?.get(id)) ?? title,
        })),
      );
    },
    async save(job) {
      await store?.set(job.id, job.title);
      return job;
    },
  };
}
