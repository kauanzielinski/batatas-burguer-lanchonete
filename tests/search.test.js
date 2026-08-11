import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesMenuSearch, compactSearchText } from '../src/lib/search.js';

test('normaliza X - Bacon para busca compacta', () => {
  assert.equal(compactSearchText('X - Bacon'), 'xbacon');
  assert.equal(compactSearchText('X bacon'), 'xbacon');
});

test('busca somente pelo nome do produto', () => {
  const item = { n: 'X - Bacon', d: 'molho especial' };
  assert.equal(matchesMenuSearch(item, 'bacon'), true);
  assert.equal(matchesMenuSearch(item, 'molho'), false);
});

test('aceita pequeno erro de digitação em buscas específicas', () => {
  assert.equal(matchesMenuSearch({ n: 'X - Bacon' }, 'xbacn'), true);
});
