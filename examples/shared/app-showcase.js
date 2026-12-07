import { autoStart, mountIcons } from '../../dist/uif.esm.js';

const page = document.querySelector('.app-example-page');
const snippet = document.querySelector('[data-example-code]');

function setOption(name, value) {
  if (!page || !value) return;
  page.dataset[name] = value;
}

async function copySnippet(button) {
  if (!snippet) return;
  const container = button.parentElement;
  let status = container.querySelector('[data-example-copy-status]');
  if (!status) {
    status = document.createElement('span');
    status.dataset.exampleCopyStatus = '';
    status.setAttribute('role', 'status');
    container.append(status);
  }
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(snippet.value.trim());
    status.textContent = 'Copied the starter markup.';
  } catch {
    snippet.focus();
    snippet.select();
    status.textContent = 'Automatic copy is unavailable. Copy the selected markup manually.';
  }
}

document.addEventListener('change', (event) => {
  const select = event.target.closest('[data-example-tweak]');
  if (!select) return;
  setOption(select.dataset.exampleTweak, select.value);
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-example-copy]');
  if (!button) return;
  void copySnippet(button);
});

autoStart();
mountIcons(document);
