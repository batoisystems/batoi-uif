import type { PortableAction, PortableScreen } from './portable-screen.js';

let nextFieldId = 0;

export function createPortableWebRenderer(
  root: HTMLElement,
  dispatch: (action: PortableAction) => void,
) {
  const doc = root.ownerDocument;
  const fieldId = `uif-portable-field-${++nextFieldId}`;
  const content = doc.createElement('div');
  const status = doc.createElement('p');
  status.setAttribute('role', 'status');
  root.replaceChildren(content, status);

  function button(label: string, type: 'button' | 'submit' = 'button') {
    const element = doc.createElement('button');
    element.type = type;
    element.className = 'uif-btn';
    element.textContent = label;
    return element;
  }

  return {
    render(screen: PortableScreen) {
      const heading = doc.createElement('h2');
      heading.textContent = screen.title;
      let focus: HTMLElement | undefined;
      if (screen.kind === 'list') {
        const list = doc.createElement('ul');
        for (const item of screen.items) {
          const row = doc.createElement('li');
          const open = button(item.label);
          open.addEventListener('click', () => dispatch({ type: 'select', key: item.key }));
          if (screen.focusItem === item.key) focus = open;
          row.append(open);
          list.append(row);
        }
        content.replaceChildren(heading, list);
        if (screen.retryLabel) {
          const retry = button(screen.retryLabel);
          retry.addEventListener('click', () => dispatch({ type: 'retry' }));
          content.append(retry);
        }
      } else {
        const form = doc.createElement('form');
        form.className = 'uif-stack';
        form.noValidate = true;
        const label = doc.createElement('label');
        label.htmlFor = fieldId;
        label.textContent = screen.field.label;
        const input = doc.createElement('input');
        input.id = fieldId;
        input.className = 'uif-input';
        input.name = screen.field.name;
        input.value = screen.field.value;
        input.required = screen.field.required;
        input.readOnly = Boolean(screen.busy);
        form.append(label, input);
        if (screen.field.error) {
          const error = doc.createElement('p');
          error.id = `${fieldId}-error`;
          error.className = 'uif-error';
          error.textContent = screen.field.error;
          input.setAttribute('aria-invalid', 'true');
          input.setAttribute('aria-describedby', error.id);
          form.append(error);
        }
        const save = button(screen.submitLabel, 'submit');
        const cancel = button(screen.cancelLabel);
        cancel.classList.add('uif-btn-secondary');
        save.disabled = cancel.disabled = Boolean(screen.busy);
        cancel.addEventListener('click', () => dispatch({ type: 'cancel' }));
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          dispatch({ type: 'submit', name: input.name, value: input.value });
        });
        form.append(save, cancel);
        content.replaceChildren(heading, form);
        focus = input;
      }
      status.textContent = screen.status;
      focus?.focus();
    },
  };
}
