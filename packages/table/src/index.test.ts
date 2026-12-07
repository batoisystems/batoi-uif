import { describe, expect, it, vi } from 'vitest';
import { filterElements, filterTable, goToPage, initDeclarativeFilters, initScopedTable, initTable, loadRemoteTable, selectedRows, setTableState, sortTable } from './index.js';

describe('table', () => {
  it.each(['ltr', 'rtl'])('drags a column divider independently of sorting in %s', (direction) => {
    document.body.innerHTML = `
      <table data-uif-resizable="true" style="direction: ${direction}">
        <thead><tr><th data-uif-sort="name">Name</th><th>Role</th></tr></thead>
        <tbody><tr><td>Beta</td><td>Editor</td></tr><tr><td>Alpha</td><td>Author</td></tr></tbody>
      </table>`;
    const table = document.querySelector('table')!;
    table.querySelectorAll('th').forEach((cell) => {
      vi.spyOn(cell, 'getBoundingClientRect').mockReturnValue({ width: 100 } as DOMRect);
    });
    const controller = initTable(table);
    const divider = table.querySelector<HTMLElement>('[role="separator"]')!;
    const motion = (distance: number) => 200 + distance * (direction === 'rtl' ? -1 : 1);
    const send = (target: EventTarget, type: string, clientX: number, pointerId = 1) =>
      target.dispatchEvent(new PointerEvent(type, { pointerId, clientX, button: 0, bubbles: true, cancelable: true }));

    send(divider, 'pointerdown', 200);
    send(document.body, 'pointerup', 200);
    divider.click();
    expect(table.querySelector('colgroup')).toBeNull();
    expect(table.querySelector('th')?.getAttribute('aria-sort')).toBe('none');

    send(divider, 'pointerdown', 200);
    expect(divider.classList.contains('is-resizing')).toBe(true);
    send(document.body, 'pointermove', motion(80), 2);
    expect(table.querySelector('colgroup')).toBeNull();
    send(document.body, 'pointermove', motion(30));
    expect(divider.getAttribute('aria-valuenow')).toBe('130');
    send(document.body, 'pointerup', motion(44));
    expect(Array.from(table.querySelectorAll('col'), (col) => col.style.width)).toEqual(['144px', '100px']);
    expect(divider.classList.contains('is-resizing')).toBe(false);
    expect(table.tBodies[0].rows[0].textContent).toBe('BetaEditor');

    send(divider, 'pointerdown', 200);
    send(document.body, 'pointermove', motion(-150));
    expect(divider.getAttribute('aria-valuenow')).toBe('48');
    divider.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect(divider.getAttribute('aria-valuenow')).toBe('144');

    controller.destroy();
    expect(table.querySelector('colgroup')).toBeNull();
  });

  it('discards the first resize when the pointer is cancelled', () => {
    document.body.innerHTML = '<table data-uif-resizable="true" style="width: 90%"><thead><tr><th>Name</th></tr></thead></table>';
    const table = document.querySelector('table')!;
    const controller = initTable(table);
    const divider = table.querySelector('[role="separator"]')!;
    for (const [type, clientX] of [['pointerdown', 10], ['pointermove', 80]] as const) {
      divider.dispatchEvent(new PointerEvent(type, { pointerId: 1, clientX, bubbles: true }));
    }
    expect(table.querySelector('colgroup')).not.toBeNull();
    divider.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1, bubbles: true }));
    expect(table.querySelector('colgroup')).toBeNull();
    expect(table.style.width).toBe('90%');
    controller.destroy();
  });

  it('offers a single-pointer resize alternative and removes it on teardown', () => {
    document.body.innerHTML = '<div class="uif-table-wrap"><table data-uif-resizable="true"><thead><tr><th>Name</th><th>Role</th></tr></thead></table></div>';
    const table = document.querySelector('table')!;
    table.querySelectorAll('th').forEach((cell) => {
      vi.spyOn(cell, 'getBoundingClientRect').mockReturnValue({ width: 100 } as DOMRect);
    });
    const controller = initTable(table);
    const controls = document.querySelector('details')!;
    expect(controls.nextElementSibling).toBe(table.parentElement);
    controls.open = true;
    controls.querySelector('select')!.selectedIndex = 1;
    const [narrower, wider] = controls.querySelectorAll('button');
    wider.click();
    expect(Array.from(table.querySelectorAll('col'), (col) => col.style.width)).toEqual(['100px', '132px']);
    expect(controls.querySelector('output')?.value).toBe('132 pixels');
    narrower.click();
    expect(table.querySelectorAll('col')[1].style.width).toBe('100px');
    controls.querySelector('input')!.value = '123';
    controls.querySelectorAll('button')[2].click();
    expect(table.querySelectorAll('col')[1].style.width).toBe('123px');
    controller.destroy();
    expect(controls.isConnected).toBe(false);
  });

  it('resizes with the keyboard without sorting, and resets and removes generated widths', () => {
    document.body.innerHTML = `
      <button data-uif-table-reset="#resizable">Reset</button>
      <table id="resizable" data-uif-resizable="true" style="width: 90%">
        <thead><tr><th data-uif-sort="name">Name</th><th>Role</th></tr></thead>
        <tbody><tr><td>Beta</td><td>Editor</td></tr><tr><td>Alpha</td><td>Author</td></tr></tbody>
      </table>`;
    const table = document.querySelector('table')!;
    table.querySelectorAll('th').forEach((cell) => {
      vi.spyOn(cell, 'getBoundingClientRect').mockReturnValue({ width: 100 } as DOMRect);
    });
    const controller = initTable(table);
    const handle = table.querySelector<HTMLElement>('[role="separator"]')!;
    expect(handle.getAttribute('aria-label')).toBe('Resize Name');
    handle.click();
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    expect(table.querySelector('col')?.style.width).toBe('108px');
    expect(handle.getAttribute('aria-valuenow')).toBe('108');
    expect(table.tBodies[0].rows[0].textContent).toBe('BetaEditor');
    expect(table.querySelector('th')?.getAttribute('aria-sort')).toBe('none');
    document.querySelector('button')!.click();
    expect(table.querySelector('colgroup')).toBeNull();
    expect(table.style.width).toBe('90%');
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(table.querySelector('col')?.style.width).toBe('48px');
    controller.destroy();
    expect(table.querySelector('[role="separator"]')).toBeNull();
    expect(table.style.width).toBe('90%');
  });

  it.each(['stack', 'priority'])('does not resize a %s table', (mode) => {
    const table = document.createElement('table');
    table.dataset.uifResizable = 'true';
    table.dataset.uifResponsive = mode;
    table.innerHTML = '<thead><tr><th>Name</th></tr></thead>';
    const controller = initTable(table);
    expect(table.querySelector('[role="separator"]')).toBeNull();
    controller.destroy();
  });

  it('skips resizing when a header can be hidden at a breakpoint', () => {
    const table = document.createElement('table');
    table.dataset.uifResizable = 'true';
    table.innerHTML = '<thead><tr><th data-uif-priority="3">Name</th></tr></thead>';
    const controller = initTable(table);
    expect(table.querySelector('[role="separator"]')).toBeNull();
    controller.destroy();
  });

  it('restores the same table, controls, focus and authored button state on dialog close and destroy', () => {
    const proto = HTMLDialogElement.prototype;
    const show = Object.getOwnPropertyDescriptor(proto, 'showModal');
    const close = Object.getOwnPropertyDescriptor(proto, 'close');
    Object.defineProperty(proto, 'showModal', { configurable: true, value(this: HTMLDialogElement) { this.open = true; } });
    Object.defineProperty(proto, 'close', { configurable: true, value(this: HTMLDialogElement) { this.open = false; } });
    try {
      document.body.innerHTML = `
        <main><section data-uif-table-view aria-label="Accounts">
          <button type="button" data-uif-table-expand aria-label="Expand" disabled></button>
          <input data-uif-table-filter="#accounts">
          <table id="accounts"><tbody><tr><td>Sample</td></tr></tbody></table>
        </section><p>After table</p></main>`;
      const root = document.querySelector('main')!;
      const view = root.querySelector('section')!;
      const table = view.querySelector('table')!;
      const button = view.querySelector('button')!;
      const filter = view.querySelector('input')!;
      const controller = initScopedTable(table, root);
      button.click();
      const dialog = root.querySelector('dialog')!;
      expect(dialog.open).toBe(true);
      expect(dialog.getAttribute('aria-label')).toBe('Accounts');
      expect(dialog.querySelector('table')).toBe(table);
      expect(button.getAttribute('aria-label')).toBe('Restore table');
      filter.value = 'Sample';
      dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
      expect(root.firstElementChild).toBe(view);
      expect(filter.value).toBe('Sample');
      expect(document.activeElement).toBe(button);
      button.click();
      controller.destroy();
      expect(root.querySelector('dialog')).toBeNull();
      expect(root.firstElementChild).toBe(view);
      expect(button.disabled).toBe(true);
      expect(button.getAttribute('aria-label')).toBe('Expand');
    } finally {
      if (show) Object.defineProperty(proto, 'showModal', show);
      else Reflect.deleteProperty(proto, 'showModal');
      if (close) Object.defineProperty(proto, 'close', close);
      else Reflect.deleteProperty(proto, 'close');
    }
  });

  it('retires row handlers before remount and preserves header semantics', () => {
    document.body.innerHTML = '<table><thead><tr><th data-uif-sort="name">Name</th></tr></thead><tbody><tr><td><button data-uif-row-action="edit">Edit</button></td></tr></tbody></table>';
    const table = document.querySelector('table')!;
    const oldAction = vi.fn();
    initTable(table, { onRowAction: oldAction }).destroy();
    const nextAction = vi.fn();
    const next = initTable(table, { onRowAction: nextAction });
    table.querySelector('button')!.click();
    expect(oldAction).not.toHaveBeenCalled();
    expect(nextAction).toHaveBeenCalledOnce();
    expect(table.querySelector('th')!.hasAttribute('role')).toBe(false);
    next.destroy();
    table.querySelector('button')!.click();
    expect(nextAction).toHaveBeenCalledOnce();
  });
  it('sorts, filters, and returns selected rows', () => {
    document.body.innerHTML = `
      <table><tbody>
        <tr><td><input data-uif-role="row-select" type="checkbox" checked></td><td>Beta</td></tr>
        <tr><td><input data-uif-role="row-select" type="checkbox"></td><td>Alpha</td></tr>
      </tbody></table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    sortTable(table, 1);
    expect(table.tBodies[0].rows[0].cells[1].textContent).toBe('Alpha');
    filterTable(table, 'Beta');
    expect(table.tBodies[0].rows[0].hidden).toBe(true);
    expect(selectedRows(table)).toHaveLength(1);
  });

  it('sorts by named numeric and date columns and updates aria sort state', () => {
    document.body.innerHTML = `
      <table id="deals">
        <thead><tr><th data-uif-sort="name">Name</th><th data-uif-sort="value" data-uif-type="currency">Value</th><th data-uif-sort="close" data-uif-type="date">Close</th></tr></thead>
        <tbody>
          <tr><td>Beta</td><td>$9</td><td>2026-02-01</td></tr>
          <tr><td>Alpha</td><td>$120</td><td>2026-01-01</td></tr>
        </tbody>
      </table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    sortTable(table, 'value', 'desc');
    expect(table.tBodies[0].rows[0].cells[0].textContent).toBe('Alpha');
    expect(table.querySelector('[data-uif-sort="value"]')?.getAttribute('aria-sort')).toBe('descending');
    sortTable(table, 'close', 'asc');
    expect(table.tBodies[0].rows[0].cells[0].textContent).toBe('Alpha');
    expect(table.dataset.uifSort).toBe('close');
  });

  it('filters arbitrary declarative targets', () => {
    document.body.innerHTML = `
      <input data-uif-filter-target="[data-row]" value="">
      <article data-row>Alpha account</article>
      <article data-row>Beta account</article>`;
    const input = document.querySelector('input') as HTMLInputElement;
    initDeclarativeFilters(document);
    input.value = 'alpha';
    input.dispatchEvent(new Event('input'));
    expect((document.querySelectorAll('[data-row]')[0] as HTMLElement).hidden).toBe(false);
    expect((document.querySelectorAll('[data-row]')[1] as HTMLElement).hidden).toBe(true);
    filterElements('[data-row]', '');
    expect((document.querySelectorAll('[data-row]')[1] as HTMLElement).hidden).toBe(false);
  });

  it('renders remote row values as text', async () => {
    document.body.innerHTML = '<table><thead><tr><th>Name</th></tr></thead><tbody></tbody></table>';
    const table = document.querySelector('table') as HTMLTableElement;
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ rows: [{ name: '<img src=x onerror=alert(1)>' }], page: 1 })));
    await loadRemoteTable(table, { src: '/rows', columns: ['name'] });
    expect(table.querySelector('img')).toBeNull();
    expect(table.textContent).toContain('<img src=x onerror=alert(1)>');
    vi.unstubAllGlobals();
  });

  it('bounds remote rows and cell text before rendering', async () => {
    document.body.innerHTML = '<table><thead><tr><th>Name</th></tr></thead><tbody><tr><td>Fallback</td></tr></tbody></table>';
    const table = document.querySelector('table') as HTMLTableElement;
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ rows: [{ name: 'x'.repeat(20) }] })));
    await loadRemoteTable(table, { src: '/rows', columns: ['name'], maxCellLength: 10 });
    expect(table.tBodies[0].rows[0].cells[0].textContent).toBe('x'.repeat(10));

    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ rows: [{ name: 'one' }, { name: 'two' }] })));
    await expect(loadRemoteTable(table, { src: '/rows', columns: ['name'], maxRows: 1 })).rejects.toThrow('UIF_TABLE_LIMIT');
    expect(table.dataset.uifState).toBe('error');
  });

  it('rejects malformed and oversized trusted HTML table responses', async () => {
    const table = document.createElement('table');
    vi.stubGlobal('fetch', vi.fn(async () => Response.json(['invalid'])));
    await expect(loadRemoteTable(table, { src: '/rows' })).rejects.toThrow('Invalid remote table response');

    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ html: '<tr><td>Too long</td></tr>' })));
    await expect(loadRemoteTable(table, { src: '/rows', maxHTMLLength: 10 })).rejects.toThrow('UIF_TABLE_LIMIT');
  });

  it('ignores malformed declarative filter selectors', () => {
    document.body.innerHTML = '<p data-row>Visible</p>';
    expect(() => filterElements('[', 'visible')).not.toThrow();
    expect((document.querySelector('[data-row]') as HTMLElement).hidden).toBe(false);
  });

  it('loads pages through pagination hooks and updates metadata', async () => {
    document.body.innerHTML = '<table id="accounts" data-uif-src="/rows" data-uif-columns="name" data-uif-page-size="2"><thead><tr><th>Name</th></tr></thead><tbody></tbody></table>';
    const table = document.querySelector('table') as HTMLTableElement;
    const onPage = vi.fn();
    vi.stubGlobal('fetch', vi.fn(async (url: string | URL) => Response.json({ rows: [{ name: String(new URL(String(url)).searchParams.get('page')) }], page: 2, pageSize: 2, total: 10, totalPages: 5 })));
    await goToPage(table, 2, { onPage, columns: ['name'] });
    expect(onPage).toHaveBeenCalledWith(2, table);
    expect(table.dataset.uifPage).toBe('2');
    expect(table.dataset.uifTotalPages).toBe('5');
    expect(table.textContent).toContain('2');
    vi.unstubAllGlobals();
  });

  it('sends sort, page size, and column filters to remote table endpoints', async () => {
    document.body.innerHTML = `
      <input data-uif-table-filter="#accounts" data-uif-filter-column="status" data-uif-filter-op="equals" name="status" value="active">
      <select data-uif-table-page-size="#accounts"><option value="2" selected>2</option></select>
      <table id="accounts" data-uif-src="/rows" data-uif-columns="name,status" data-uif-page-size="2" data-uif-sort="name" data-uif-direction="desc">
        <thead><tr><th data-uif-sort="name">Name</th><th data-uif-sort="status">Status</th></tr></thead><tbody></tbody>
      </table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    const fetchMock = vi.fn(async (url: string | URL) => Response.json({ rows: [{ name: 'Ada', status: 'active' }], page: 1, pageSize: 2 }));
    vi.stubGlobal('fetch', fetchMock);
    await loadRemoteTable(table);
    const url = new URL(String(fetchMock.mock.calls[0][0]));
    expect(url.searchParams.get('sort')).toBe('name');
    expect(url.searchParams.get('direction')).toBe('desc');
    expect(url.searchParams.get('pageSize')).toBe('2');
    expect(url.searchParams.get('filters[status]')).toBe('active');
    expect(url.searchParams.get('filters[status][op]')).toBe('equals');
    vi.unstubAllGlobals();
  });

  it('dispatches row and bulk action events and updates selection state', () => {
    document.body.innerHTML = `
      <button data-uif-table-action="archive" data-uif-target="#accounts">Archive</button>
      <span id="selected"></span>
      <table id="accounts" data-uif-selection-target="#selected">
        <thead><tr><th><input type="checkbox" data-uif-role="select-all"></th><th>Name</th><th>Actions</th></tr></thead>
        <tbody>
          <tr><td><input type="checkbox" data-uif-role="row-select"></td><td>Ada</td><td><button data-uif-row-action="edit">Edit</button></td></tr>
          <tr><td><input type="checkbox" data-uif-role="row-select"></td><td>Grace</td><td></td></tr>
        </tbody>
      </table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    const bulk = vi.fn();
    const row = vi.fn();
    table.addEventListener('uif:table-bulk-action', bulk);
    table.addEventListener('uif:table-row-action', row);
    initTable(table);
    (table.querySelector('[data-uif-role="select-all"]') as HTMLInputElement).checked = true;
    table.querySelector('[data-uif-role="select-all"]')?.dispatchEvent(new Event('change', { bubbles: true }));
    expect(table.dataset.uifSelected).toBe('2');
    expect(document.querySelector('#selected')?.textContent).toBe('2');
    document.querySelector<HTMLButtonElement>('[data-uif-table-action]')?.click();
    table.querySelector<HTMLButtonElement>('[data-uif-row-action]')?.click();
    expect(bulk).toHaveBeenCalledWith(expect.objectContaining({ detail: expect.objectContaining({ action: 'archive', rows: expect.arrayContaining([expect.any(HTMLTableRowElement)]) }) }));
    expect(row).toHaveBeenCalledWith(expect.objectContaining({ detail: expect.objectContaining({ action: 'edit', row: expect.any(HTMLTableRowElement) }) }));
  });

  it('tracks selected ids and indeterminate select all state', () => {
    document.body.innerHTML = `
      <span id="selected"></span>
      <table id="accounts" data-uif-selection-target="#selected">
        <thead><tr><th><input type="checkbox" data-uif-role="select-all"></th><th>Name</th></tr></thead>
        <tbody>
          <tr data-uif-row-id="ada"><td><input type="checkbox" data-uif-role="row-select" value="ada"></td><td>Ada</td></tr>
          <tr data-uif-row-id="grace"><td><input type="checkbox" data-uif-role="row-select" value="grace"></td><td>Grace</td></tr>
        </tbody>
      </table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    initTable(table);
    const first = table.querySelector<HTMLInputElement>('[data-uif-role="row-select"]') as HTMLInputElement;
    const all = table.querySelector<HTMLInputElement>('[data-uif-role="select-all"]') as HTMLInputElement;
    first.checked = true;
    first.dispatchEvent(new Event('change', { bubbles: true }));
    expect(table.dataset.uifSelected).toBe('1');
    expect(table.dataset.uifSelectedIds).toBe('ada');
    expect(all.indeterminate).toBe(true);
  });

  it('filters local tables by column controls and resets table state', () => {
    document.body.innerHTML = `
      <input data-uif-table-filter="#accounts" data-uif-filter-column="status" data-uif-filter-op="equals" value="">
      <button data-uif-table-reset="#accounts">Reset</button>
      <table id="accounts">
        <thead><tr><th data-uif-sort="name">Name</th><th data-uif-sort="status">Status</th></tr></thead>
        <tbody>
          <tr><td>Ada</td><td>Active</td></tr>
          <tr><td>Grace</td><td>Paused</td></tr>
        </tbody>
      </table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    const input = document.querySelector('input') as HTMLInputElement;
    initTable(table);
    input.value = 'active';
    input.dispatchEvent(new Event('input'));
    expect(table.tBodies[0].rows[0].hidden).toBe(false);
    expect(table.tBodies[0].rows[1].hidden).toBe(true);
    sortTable(table, 'name', 'desc');
    document.querySelector<HTMLButtonElement>('[data-uif-table-reset]')?.click();
    expect(table.tBodies[0].rows[0].hidden).toBe(false);
    expect(table.tBodies[0].rows[1].hidden).toBe(false);
    expect(table.dataset.uifSort).toBeUndefined();
  });

  it('annotates responsive cell labels from headers', () => {
    document.body.innerHTML = `
      <table><thead><tr><th data-uif-label="Account" data-uif-hide="sm">Name</th></tr></thead><tbody><tr><td>Ada</td></tr></tbody></table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    initTable(table);
    expect(table.tBodies[0].rows[0].cells[0].dataset.uifLabel).toBe('Account');
    expect(table.tBodies[0].rows[0].cells[0].classList.contains('uif-hide-sm')).toBe(true);
  });

  it('renders configured visible state labels', () => {
    document.body.innerHTML = '<table data-uif-empty-text="No accounts found"><thead><tr><th>Name</th></tr></thead><tbody><tr><td>Ada</td></tr></tbody></table>';
    const table = document.querySelector('table') as HTMLTableElement;
    setTableState(table, 'empty');
    expect(table.querySelector('.uif-table-state')?.textContent).toBe('No accounts found');
  });

  it('owns external controls through a refreshable and destroyable controller', () => {
    document.body.innerHTML = `
      <input data-uif-table-filter="#accounts">
      <table id="accounts"><thead><tr><th>Name</th></tr></thead><tbody><tr><td>Ada</td></tr><tr><td>Grace</td></tr></tbody></table>`;
    const table = document.querySelector('table') as HTMLTableElement;
    const input = document.querySelector('input') as HTMLInputElement;
    const controller = initTable(table);
    expect(initTable(table)).toBe(controller);

    controller.destroy();
    input.value = 'Ada';
    input.dispatchEvent(new Event('input'));
    expect(table.tBodies[0].rows[1].hidden).toBe(false);

    const next = initTable(table);
    expect(next).not.toBe(controller);
    input.dispatchEvent(new Event('input'));
    expect(table.tBodies[0].rows[1].hidden).toBe(true);
    next.refresh();
    next.destroy();
  });

  it('blocks cross-origin remote table sources by default', async () => {
    const table = document.createElement('table');
    table.dataset.uifSrc = 'https://evil.example/rows';
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);

    await expect(loadRemoteTable(table)).rejects.toThrow(/unsafe table data URL/);

    expect(fetch).not.toHaveBeenCalled();
    expect(table.dataset.uifState).toBe('error');
  });

  it('keeps scoped filters, pagination, selection and bulk controls inside their app', () => {
    const controls = '<input data-uif-table-filter="#scoped"><button data-uif-table-action="delete" data-uif-target="#scoped">Delete</button><button data-uif-table-page="prev" data-uif-target="#scoped">Previous</button><span data-uif-table-page-label="#scoped">Unchanged</span><output class="count">Unchanged</output>';
    document.body.innerHTML = `<main>${controls}<table id="scoped" data-uif-selection-target=".count"><tbody><tr><td><input type="checkbox" data-uif-role="row-select"></td><td>Ada</td></tr><tr><td>Grace</td></tr></tbody></table></main><aside>${controls}</aside>`;
    const root = document.querySelector('main')!;
    const sibling = document.querySelector('aside')!;
    const table = root.querySelector('table')!;
    const onBulkAction = vi.fn();
    const controller = initScopedTable(table, root, { onBulkAction });
    expect(root.querySelector('[data-uif-table-page-label]')!.textContent).toBe('Page 1');
    expect(sibling.querySelector('[data-uif-table-page-label]')!.textContent).toBe('Unchanged');
    expect(sibling.querySelector('button[data-uif-table-page]')!.hasAttribute('disabled')).toBe(false);
    const foreignInput = sibling.querySelector('input')!;
    foreignInput.value = 'Missing'; foreignInput.dispatchEvent(new Event('input'));
    expect(table.tBodies[0].rows[0].hidden).toBe(false);
    const ownInput = root.querySelector('input')!;
    ownInput.value = 'Ada'; ownInput.dispatchEvent(new Event('input'));
    expect(table.tBodies[0].rows[1].hidden).toBe(true);
    const checkbox = table.querySelector('input')!;
    checkbox.checked = true; checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    expect(root.querySelector('.count')!.textContent).toBe('1');
    expect(sibling.querySelector('.count')!.textContent).toBe('Unchanged');
    sibling.querySelector<HTMLButtonElement>('[data-uif-table-action]')!.click();
    expect(onBulkAction).not.toHaveBeenCalled();
    root.querySelector<HTMLButtonElement>('[data-uif-table-action]')!.click();
    expect(onBulkAction).toHaveBeenCalledOnce();
    controller.destroy();
    ownInput.value = 'Missing'; ownInput.dispatchEvent(new Event('input'));
    expect(table.tBodies[0].rows[0].hidden).toBe(false);
  });

  it('does not read sibling filters into scoped remote table queries', async () => {
    document.body.innerHTML = '<main><input name="owned" value="yes" data-uif-table-filter="#scoped"><table id="scoped"><thead><tr><th>Name</th></tr></thead><tbody></tbody></table></main><aside><input name="foreign" value="private" data-uif-table-filter="#scoped"><form data-uif-table-controls="#scoped"><input name="grouped" value="private"></form></aside>';
    const root = document.querySelector('main')!;
    const table = root.querySelector('table')!;
    const controller = initScopedTable(table, root);
    const fetch = vi.fn(async (_url: RequestInfo | URL) => Response.json({ rows: [{ name: 'Ada' }] }));
    vi.stubGlobal('fetch', fetch);
    try {
      await loadRemoteTable(table, { src: '/rows', columns: ['name'] });
      const url = new URL(String(fetch.mock.calls[0][0]));
      expect(url.searchParams.get('owned')).toBe('yes');
      expect(url.searchParams.has('foreign')).toBe(false);
      expect(url.searchParams.has('grouped')).toBe(false);
    } finally { controller.destroy(); vi.unstubAllGlobals(); }
  });

  it('rejects foreign explicit filters and incompatible existing table ownership', () => {
    document.body.innerHTML = '<main><table></table></main><aside><input></aside>';
    const root = document.querySelector('main')!;
    const table = root.querySelector('table')!;
    expect(() => initScopedTable(table, root, { filterInput: document.querySelector('input') })).toThrow('UIF_TABLE_TARGET_SCOPE');
    const legacy = initTable(table);
    expect(() => initScopedTable(table, root)).toThrow('UIF_TABLE_ROOT_OWNED');
    legacy.destroy();
    const scoped = initScopedTable(table, root);
    expect(initScopedTable(table, root)).toBe(scoped);
    scoped.destroy();
  });
});
