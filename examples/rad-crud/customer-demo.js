const form = document.querySelector('#customer-form');
const name = form.elements.namedItem('name');
const list = document.querySelector('#customers');
const status = document.querySelector('#customer-status');

name.addEventListener('input', () => name.setCustomValidity(''));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = name.value.trim();
  if (!value) {
    name.setCustomValidity('Enter a customer name.');
    name.reportValidity();
    return;
  }
  const row = document.createElement('li');
  row.textContent = value;
  list.append(row);
  form.reset();
  form.querySelector('[data-uif-action="close"]').click();
  status.textContent = `Added sample row for ${value}. No data was sent.`;
});
document.querySelector('#customer-add').disabled = false;
