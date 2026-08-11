export function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function compactSearchText(value) {
  return normalizeSearchText(value).replace(/[\s\-_]+/g, '');
}

export function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (a.length > b.length) [a, b] = [b, a];
  let previous = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let j = 1; j <= b.length; j++) {
    const current = [j];
    for (let i = 1; i <= a.length; i++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[i] = Math.min(current[i - 1] + 1, previous[i] + 1, previous[i - 1] + cost);
    }
    previous = current;
  }
  return previous[a.length];
}

export function matchesMenuSearch(item, rawQuery = '') {
  const query = compactSearchText(rawQuery);
  if (!query) return true;
  const itemName = compactSearchText(item?.n);
  if (!itemName) return false;
  if (itemName.includes(query)) return true;
  if (query.length >= 4) {
    const maxDistance = query.length >= 8 ? 2 : 1;
    if (Math.abs(itemName.length - query.length) <= maxDistance && levenshteinDistance(query, itemName) <= maxDistance) return true;
  }
  return false;
}
