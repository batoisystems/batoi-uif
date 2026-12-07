import { createPortableWebRenderer } from '../../../packages/profiles/src/portable-web.js';
import { createJobApp } from './job-app.js';
import { createInspectionFixtureClient } from './job-fixtures.js';

export function mountInspectionJobs(root: HTMLElement, client = createInspectionFixtureClient()) {
  const renderer = createPortableWebRenderer(root, (action) => {
    void app.dispatch(action);
  });
  const app = createJobApp(client, renderer.render);
  void app.load();
  return app;
}
