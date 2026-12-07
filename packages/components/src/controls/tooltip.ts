import { positionOverlay } from '@batoi/uif-overlays';
import type { ComponentInstance } from '../controller.js';
let tooltipSequence = 0;
export function initTooltip(el: HTMLElement): ComponentInstance {
  const doc = el.ownerDocument;
  const panel = doc.createElement('div');
  panel.className = 'uif-tooltip';
  do { panel.id = `uif-tooltip-${++tooltipSequence}`; } while (doc.getElementById(panel.id));
  const title = el.getAttribute('title');
  panel.setAttribute('role', 'tooltip');
  panel.textContent = el.dataset.uifMessage || title || '';
  panel.hidden = true;
  el.removeAttribute('title');
  el.setAttribute('aria-describedby', [el.getAttribute('aria-describedby'), panel.id].filter(Boolean).join(' '));
  doc.body.appendChild(panel);
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let timer: ReturnType<typeof setTimeout> | undefined;
  let hovered = false;
  let focused = false;
  const open = () => {
    clearTimeout(timer);
    panel.hidden = false;
    positionOverlay(el, panel);
  };
  const close = () => {
    clearTimeout(timer);
    panel.hidden = true;
  };
  const leave = () => {
    hovered = false;
    if (!focused) timer = setTimeout(close, 150);
  };
  el.addEventListener('mouseenter', () => { hovered = true; open(); }, options);
  el.addEventListener('mouseleave', leave, options);
  panel.addEventListener('mouseenter', () => { hovered = true; clearTimeout(timer); }, options);
  panel.addEventListener('mouseleave', leave, options);
  el.addEventListener('focus', () => { focused = true; open(); }, options);
  el.addEventListener('blur', () => { focused = false; if (!hovered) close(); }, options);
  doc.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden || !(focused || hovered)) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }, { ...options, capture: true });
  return {
    destroy: () => {
      listeners.abort();
      clearTimeout(timer);
      const descriptions = (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((value) => value && value !== panel.id);
      if (descriptions.length) el.setAttribute('aria-describedby', descriptions.join(' '));
      else el.removeAttribute('aria-describedby');
      if (title !== null && !el.hasAttribute('title')) el.setAttribute('title', title);
      panel.remove();
    },
    open,
    close,
  };
}
