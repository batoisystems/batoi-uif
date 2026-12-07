import { describe, expect, it } from 'vitest';
import { initCombobox } from './controls/combobox.js';

describe('combobox', () => {
  it('waits for IME composition and clears stale highlighted state when dismissed', () => {
    document.body.innerHTML = '<div><input><div role="listbox" hidden><div data-uif-role="option">Tokyo</div><div data-uif-role="option">Osaka</div></div></div>';
    const root = document.body.firstElementChild as HTMLElement;
    const input = root.querySelector('input')!;
    const controller = initCombobox(root);
    input.dispatchEvent(new CompositionEvent('compositionstart'));
    input.value = 'Tokyo';
    input.dispatchEvent(new InputEvent('input', { isComposing: true }));
    expect(input.getAttribute('aria-expanded')).toBe('false');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
    input.dispatchEvent(new CompositionEvent('compositionend'));
    expect(input.getAttribute('aria-expanded')).toBe('true');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    expect(root.querySelector('[aria-selected="true"]')?.textContent).toBe('Tokyo');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
    expect(root.querySelector('[aria-selected="true"]')).toBeNull();
    controller.destroy();
  });
});
