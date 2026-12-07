export function mountTableView(table: HTMLTableElement, root: Document | HTMLElement, signal: AbortSignal): () => void {
  const view = table.closest<HTMLElement>('[data-uif-table-view]');
  if (!view || view === root || !root.contains(view) || view.querySelector('table') !== table || view.querySelectorAll('table').length !== 1) return () => {};
  const button = view.querySelector<HTMLButtonElement>('button[data-uif-table-expand]');
  const dialog = table.ownerDocument.createElement('dialog');
  if (!button || typeof dialog.showModal !== 'function') return () => {};

  const label = button.getAttribute('aria-label') || button.textContent?.trim() || 'Expand table';
  const originalLabel = button.getAttribute('aria-label');
  const originalExpanded = button.getAttribute('aria-expanded');
  const originalPopup = button.getAttribute('aria-haspopup');
  const originalDisabled = button.disabled;
  const restoreLabel = button.dataset.uifTableExpand || 'Restore table';
  const placeholder = table.ownerDocument.createComment('UIF table view');
  dialog.className = 'uif-table-expanded-view';
  const labelledBy = view.getAttribute('aria-labelledby');
  if (labelledBy) dialog.setAttribute('aria-labelledby', labelledBy);
  else dialog.setAttribute('aria-label', view.getAttribute('aria-label') || table.caption?.textContent?.trim() || 'Expanded table');
  button.disabled = false;
  button.setAttribute('aria-haspopup', 'dialog');

  const sync = (expanded: boolean) => {
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', expanded ? restoreLabel : label);
  };
  const restore = (focus: boolean) => {
    if (view.parentNode === dialog && placeholder.parentNode) placeholder.replaceWith(view);
    else placeholder.remove();
    dialog.remove();
    sync(false);
    if (focus) button.focus({ preventScroll: true });
  };
  button.addEventListener('click', () => {
    if (dialog.open) {
      dialog.close();
      restore(true);
      return;
    }
    if (!view.isConnected) return;
    view.before(placeholder, dialog);
    dialog.append(view);
    try {
      dialog.showModal();
      sync(true);
      button.focus({ preventScroll: true });
    } catch {
      restore(true);
    }
  }, { signal });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dialog.close();
    restore(true);
  }, { signal });
  dialog.addEventListener('close', () => {
    if (!dialog.open && dialog.isConnected) restore(true);
  }, { signal });
  sync(false);
  return () => {
    if (dialog.open) dialog.close();
    if (placeholder.parentNode) restore(false);
    button.disabled = originalDisabled;
    for (const [name, value] of [['aria-expanded', originalExpanded], ['aria-label', originalLabel], ['aria-haspopup', originalPopup]] as const) {
      if (value === null) button.removeAttribute(name);
      else button.setAttribute(name, value);
    }
  };
}

export function mountColumnResize(table: HTMLTableElement, signal: AbortSignal): { reset(): void; destroy(): void } {
  const noop = { reset() {}, destroy() {} };
  if (table.dataset.uifResizable !== 'true' || !['scroll', undefined].includes(table.dataset.uifResponsive)) return noop;
  const head = table.tHead;
  const headers = Array.from(head?.rows[0]?.cells ?? []);
  if (head?.rows.length !== 1 || !headers.length || headers.some((cell) => cell.tagName !== 'TH'
    || cell.colSpan !== 1 || cell.rowSpan !== 1 || cell.hidden
    || cell.matches('[data-uif-hide], .uif-hide-sm, .uif-hide-md, .uif-priority-3, .uif-priority-4, .uif-priority-5'))
    || Array.from(table.children).some((child) => child.tagName === 'COLGROUP')) return noop;

  const min = 48;
  const doc = table.ownerDocument;
  const group = doc.createElement('colgroup');
  const columns = headers.map(() => doc.createElement('col'));
  group.append(...columns);
  let widths: number[] | undefined;
  let originalWidth = '';
  let originalPriority = '';
  let releaseDrag: (() => void) | undefined;
  const controls = doc.createElement('details');
  controls.className = 'uif-table-widths';
  const summary = doc.createElement('summary');
  summary.textContent = 'Column widths';
  const label = doc.createElement('label');
  const select = doc.createElement('select');
  select.setAttribute('aria-label', 'Column to resize');
  label.append('Column ', select);
  const current = doc.createElement('output');
  const widthLabel = doc.createElement('label');
  const widthInput = doc.createElement('input');
  let widthEdited = false;
  widthInput.type = 'number';
  widthInput.min = String(min);
  widthInput.addEventListener('input', () => { widthEdited = true; }, { signal });
  widthLabel.append('Width in pixels ', widthInput);
  const apply = doc.createElement('button');
  apply.type = 'button';
  apply.textContent = 'Apply width';
  apply.addEventListener('click', () => {
    if (!Number.isFinite(widthInput.valueAsNumber) || !widthInput.reportValidity()) return;
    const index = select.selectedIndex;
    adjust(index, widthInput.valueAsNumber, max(readWidth(index)));
  }, { signal });
  const buttons = [-32, 32].map((delta) => {
    const button = doc.createElement('button');
    button.type = 'button';
    button.textContent = delta < 0 ? 'Narrower' : 'Wider';
    button.addEventListener('click', () => {
      const index = select.selectedIndex;
      const width = readWidth(index);
      adjust(index, width + delta, max(width));
    }, { signal });
    return button;
  });
  controls.append(summary, label, ' ', buttons[0], ' ', buttons[1], ' ', widthLabel, ' ', apply, ' ', current);
  const measure = (header: HTMLTableCellElement) => Math.max(min, Math.round(header.getBoundingClientRect().width));
  const max = (width: number) => Math.max(1200, width);
  const readWidth = (index: number) => widths?.[index] ?? measure(headers[index]);
  const syncWidth = () => {
    const width = readWidth(select.selectedIndex);
    widthInput.value = String(width);
    widthInput.max = String(max(width));
    current.value = `${width} pixels`;
    widthEdited = false;
  };
  const setValue = (handle: HTMLElement, width: number) => {
    handle.setAttribute('aria-valuenow', String(width));
    handle.setAttribute('aria-valuemax', String(max(width)));
    handle.setAttribute('aria-valuetext', `${width} pixels`);
  };
  const adjust = (index: number, width: number, limit: number) => {
    if (!widths) {
      originalWidth = table.style.getPropertyValue('width');
      originalPriority = table.style.getPropertyPriority('width');
      widths = headers.map(measure);
      table.insertBefore(group, head);
      table.classList.add('uif-table-widths-adjusted');
      widths.forEach((value, column) => { columns[column].style.width = `${value}px`; });
    }
    widths[index] = Math.max(min, Math.min(limit, Math.round(width)));
    columns[index].style.width = `${widths[index]}px`;
    table.style.setProperty('width', `${widths.reduce((sum, value) => sum + value, 0)}px`);
    handles.forEach((handle, column) => setValue(handle, readWidth(column)));
    if (controls.open) syncWidth();
  };
  const handles = headers.map((header, index) => {
    const handle = doc.createElement('span');
    const name = header.dataset.uifLabel || header.textContent?.trim() || `column ${index + 1}`;
    const option = doc.createElement('option');
    option.textContent = name;
    select.append(option);
    handle.className = 'uif-table-resize-handle';
    handle.tabIndex = 0;
    handle.setAttribute('role', 'separator');
    handle.setAttribute('aria-orientation', 'vertical');
    handle.setAttribute('aria-label', `Resize ${name}`);
    handle.setAttribute('aria-valuemin', String(min));
    const rtl = () => doc.defaultView?.getComputedStyle(header).direction === 'rtl' ? -1 : 1;
    handle.addEventListener('focus', () => setValue(handle, readWidth(index)), { signal });
    handle.addEventListener('click', (event) => event.stopPropagation(), { signal });
    handle.addEventListener('keydown', (event) => {
      event.stopPropagation();
      const width = readWidth(index);
      const step = event.shiftKey ? 32 : 8;
      const limit = max(width);
      const next = event.key === 'Home' ? min : event.key === 'End' ? limit
        : event.key === 'ArrowRight' ? width + step * rtl()
        : event.key === 'ArrowLeft' ? width - step * rtl() : undefined;
      if (next === undefined) return;
      event.preventDefault();
      adjust(index, next, limit);
    }, { signal });
    handle.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || releaseDrag) return;
      event.preventDefault();
      handle.focus({ preventScroll: true });
      const width = readWidth(index);
      const direction = rtl();
      const pointer = event.pointerId;
      const startX = event.clientX;
      const wasAdjusted = Boolean(widths);
      const drag = new AbortController();
      // Document listeners preserve the drag if capture is unavailable or the pointer
      // leaves the divider while the resized column changes its position.
      try { handle.setPointerCapture(pointer); } catch { /* use document listeners */ }
      handle.classList.add('is-resizing');
      releaseDrag = () => {
        drag.abort();
        handle.classList.remove('is-resizing');
        releaseDrag = undefined;
        if (handle.hasPointerCapture?.(pointer)) handle.releasePointerCapture(pointer);
      };
      const options = { signal: drag.signal, capture: true };
      let latestWidth = width;
      const applyPointer = (move: PointerEvent) => {
        const next = Math.max(min, Math.min(max(width), Math.round(width + (move.clientX - startX) * direction)));
        if (next === latestWidth) return;
        latestWidth = next;
        adjust(index, next, max(width));
      };
      const cancel = () => {
        releaseDrag?.();
        if (wasAdjusted) {
          if (latestWidth !== width) adjust(index, width, max(width));
        } else if (widths) reset();
      };
      doc.addEventListener('pointermove', (move) => {
        if (move.pointerId === pointer) applyPointer(move);
      }, options);
      doc.addEventListener('pointerup', (end) => {
        if (end.pointerId !== pointer) return;
        applyPointer(end);
        releaseDrag?.();
      }, options);
      doc.addEventListener('pointercancel', (end) => {
        if (end.pointerId === pointer) cancel();
      }, options);
      handle.addEventListener('lostpointercapture', (end) => {
        if (end.pointerId === pointer) cancel();
      }, options);
      doc.addEventListener('keydown', (key) => {
        if (key.key !== 'Escape') return;
        key.preventDefault();
        key.stopPropagation();
        cancel();
      }, options);
      doc.defaultView?.addEventListener('blur', cancel, options);
    }, { signal });
    header.classList.add('uif-table-resize-header');
    header.append(handle);
    setValue(handle, readWidth(index));
    return handle;
  });
  const wrap = table.parentElement;
  (wrap?.matches('.uif-table-wrap') ? wrap : table).before(controls);
  select.addEventListener('change', syncWidth, { signal });
  controls.addEventListener('toggle', () => { if (controls.open && !widthEdited) syncWidth(); }, { signal });
  const reset = () => {
    releaseDrag?.();
    if (!widths) return;
    group.remove();
    table.classList.remove('uif-table-widths-adjusted');
    table.style.setProperty('width', originalWidth, originalPriority);
    widths = undefined;
    handles.forEach((handle, index) => setValue(handle, readWidth(index)));
    if (controls.open) syncWidth();
  };
  return {
    reset,
    destroy() {
      reset();
      controls.remove();
      handles.forEach((handle, index) => {
        handle.remove();
        headers[index].classList.remove('uif-table-resize-header');
      });
    },
  };
}
