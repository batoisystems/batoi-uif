import { createJobApp } from '../rad-starter/src/job-app.js';
import { createInspectionFixtureClient } from '../rad-starter/src/job-fixtures.js';
import type { PortableAction, PortableScreen } from '../../packages/profiles/src/portable-screen.js';

interface NativeHost {
  render(screen: string): void;
  readTitle(id: string): string | null;
  writeTitle(id: string, title: string): boolean;
}

export function start(host: NativeHost) {
  const client = createInspectionFixtureClient({
    async get(id) { return host.readTitle(id); },
    async set(id, title) {
      if (!host.writeTitle(id, title)) throw new Error('The title could not be stored.');
    },
  });
  const app = createJobApp(client, (screen: PortableScreen) => host.render(JSON.stringify(screen)));
  const ready = app.load();
  return {
    ready,
    dispatch(action: PortableAction) { return app.dispatch(action); },
    goBack: app.goBack,
    destroy: app.destroy,
  };
}
