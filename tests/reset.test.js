// « Tout effacer » ne laisse aucune copie des données de la famille
import { test } from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map();
globalThis.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const store = await import('../js/store.js');

test('tout effacer ne garde aucune copie cachée des prénoms', () => {
  store.state.family = { name: 'Les Martin', members: [{ id: 'abc', name: 'Léa', age: 7, avatar: '🦊' }] };
  store.save(); store.keepPrevious(); // une importation précédente a laissé une copie de secours
  store.eraseAll();
  const left = [...mem.values()].join(' ');
  assert.ok(!left.includes('Léa') && !left.includes('Martin'), 'des données de la famille restent après « Tout effacer »');
});
