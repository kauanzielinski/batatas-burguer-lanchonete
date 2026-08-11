export function money(value) {
  if (value === null || value === undefined) return 'consulte';
  return 'R$ ' + Number(value).toFixed(2).replace('.', ',');
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
