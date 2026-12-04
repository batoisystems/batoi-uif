import type { ComponentInstance } from '../controller.js';
let sequence = 0;
export function initAccordion(el: HTMLElement): ComponentInstance {
  const trigger = el.querySelector<HTMLElement>('[data-uif-role="trigger"]');
  const panel = el.querySelector<HTMLElement>('[data-uif-role="panel"]');
  if (panel && !panel.id) panel.id = `${el.id || `uif-accordion-${++sequence}`}-panel`;
  let animation: Animation | undefined;
  const authoredInert = panel?.hasAttribute('inert') ?? false;
  const settle = (expanded: boolean) => {
    if (panel) {
      panel.hidden = !expanded;
      panel.toggleAttribute('inert', authoredInert);
    }
    animation?.cancel();
    animation = undefined;
  };
  const setExpanded = (expanded: boolean, animate = true) => {
    const motion = animate && panel && typeof panel.animate === 'function'
      && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const from = motion && !panel.hidden ? getComputedStyle(panel).height : '0px';
    animation?.cancel();
    animation = undefined;
    el.dataset.uifState = expanded ? 'expanded' : 'collapsed';
    trigger?.setAttribute('aria-expanded', String(expanded));
    if (!panel) return;
    panel.dataset.uifState = expanded ? 'open' : 'closed';
    panel.classList.toggle('uif-is-expanded', expanded);
    if (!expanded && panel.contains(panel.ownerDocument.activeElement)) trigger?.focus();
    if (!motion) {
      settle(expanded);
      return;
    }
    panel.hidden = false;
    panel.toggleAttribute('inert', authoredInert || !expanded);
    const to = expanded ? getComputedStyle(panel).height : '0px';
    const current = panel.animate(
      [{ height: from, overflow: 'hidden' }, { height: to, overflow: 'hidden' }],
      { duration: 180, easing: 'ease-in-out' },
    );
    animation = current;
    const finish = () => {
      if (animation === current) settle(expanded);
    };
    void current.finished.then(finish, finish);
  };
  const toggle = () => setExpanded(trigger?.getAttribute('aria-expanded') !== 'true');
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };
  trigger?.setAttribute('aria-controls', panel?.id || '');
  trigger?.addEventListener('keydown', onKey);
  trigger?.addEventListener('click', toggle);
  setExpanded(el.dataset.uifState === 'expanded', false);
  return {
    destroy: () => {
      trigger?.removeEventListener('keydown', onKey);
      trigger?.removeEventListener('click', toggle);
      settle(el.dataset.uifState === 'expanded');
    },
    toggle,
  };
}
