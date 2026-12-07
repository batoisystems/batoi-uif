const button = document.querySelector('#enable-offline-demo');
const status = document.querySelector('#offline-demo-status');

if ('serviceWorker' in navigator) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      const registration = await navigator.serviceWorker.register(new URL('./sw.js', import.meta.url), { scope: './' });
      const worker = registration.installing ?? registration.waiting ?? registration.active;
      if (worker && worker.state !== 'activated') await new Promise((resolve, reject) => {
        const onState = () => {
          if (!['activated', 'redundant'].includes(worker.state)) return;
          worker.removeEventListener('statechange', onState);
          if (worker.state === 'activated') resolve();
          else reject(new Error('Offline demo worker did not activate'));
        };
        worker.addEventListener('statechange', onState);
        onState();
      });
      status.textContent = 'Offline fallback enabled for this example. To try it, go offline and reload.';
    } catch {
      status.textContent = 'Could not enable offline mode. The online example still works.';
      button.disabled = false;
    }
  });
} else status.textContent = 'This browser does not offer service workers here. The online example still works.';
