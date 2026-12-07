import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { mountInspectionJobs } from '../rad-starter/src/inspection-jobs.js';
import { createInspectionFixtureClient } from '../rad-starter/src/job-fixtures.js';
import '../../packages/css/rad.css';
import './pilot.css';

const root = document.querySelector<HTMLElement>('#inspection-jobs');
if (!root) throw new Error('The inspection job mount is missing.');

const client = createInspectionFixtureClient({
  async get(id) {
    const { value } = await Preferences.get({ key: `rad-pilot.title.${id}` });
    return value;
  },
  set(id, title) {
    return Preferences.set({ key: `rad-pilot.title.${id}`, value: title });
  },
});
const jobs = mountInspectionJobs(root, client);

const backListener =
  Capacitor.getPlatform() === 'android'
    ? App.addListener('backButton', () => {
        if (!jobs.goBack()) void App.minimizeApp();
      })
    : undefined;

window.addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  jobs.destroy();
  void backListener?.then((listener) => listener.remove());
});
