import { bindRealtime } from '../../dist/uif.esm.js';

const button = document.querySelector('#activity-toggle');
const status = document.querySelector('#activity-status');
const feed = document.querySelector('#activity-feed');
let dispose;
let previousMessage;

const labels = {
  connecting: 'Connecting to the sample feed…',
  connected: 'Sample feed connected.',
  reconnecting: 'Reconnecting. Showing the last known update.',
  error: 'Feed unavailable. Showing the last known update.',
  failed: 'Retries exhausted. Stop polling and start again to retry.',
};

function stop() {
  dispose?.();
  dispose = undefined;
  button.textContent = 'Start polling';
  status.textContent = 'Polling stopped. Showing the last known update.';
}

button.hidden = false;
button.addEventListener('click', () => {
  if (dispose) return stop();
  button.textContent = 'Stop polling';
  dispose = bindRealtime({
    channel: 'public-operations-demo',
    transport: 'poll',
    src: new URL('./activity.json', import.meta.url).href,
    interval: 5000,
    reconnect: true,
    maxReconnectAttempts: 3,
    onState(state) {
      const message = labels[state];
      if (message && status.textContent !== message) status.textContent = message;
    },
    onMessage(payload) {
      if (typeof payload?.message !== 'string' || payload.message === previousMessage) return;
      previousMessage = payload.message;
      const item = document.createElement('li');
      item.textContent = previousMessage;
      feed.replaceChildren(item);
    },
  });
});
window.addEventListener('pagehide', stop);
