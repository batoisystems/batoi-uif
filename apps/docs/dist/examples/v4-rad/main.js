import { startRAD } from '../../dist/v4/rad.js';
import { mountInspectionJobs } from './portable-jobs.js';

const application = startRAD(document.querySelector('#application'));
const jobs = mountInspectionJobs(document.querySelector('#inspection-jobs'));
window.addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  jobs.destroy();
  application.destroy();
});
