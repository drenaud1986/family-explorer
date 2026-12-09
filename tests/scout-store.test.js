// Mode repérage : stockage des fiches (conservation, fusion à la restauration, photo refusée)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map();
globalThis.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const store = await import('../js/store.js');

const fiche = (id, o = {}) => ({ id, createdAt: '2026-12-07T10:00:00.000Z', placeId: 'exflora', type: 'panneau', note: 'n', question: '', answer: '', lat: null, lng: null, accuracy: null, photoIds: ['p-1'], sentAt: null, ...o });

test('les fiches de repérage sont conservées par le nettoyage des données', () => {
  assert.deepEqual(store.normalizeState({}).scouting, []);
  assert.deepEqual(store.normalizeState({ scouting: [fiche('a')] }).scouting, [fiche('a')]);
});

test('restaurer une sauvegarde garde les fiches non envoyées du téléphone', async () => {
  store.state.scouting = [fiche('b')];
  await store.applyBackup({ next: store.normalizeState({ family: { name: '', members: [] }, scouting: [fiche('a')] }), photos: [] });
  assert.deepEqual(store.state.scouting.map(e => e.id).sort(), ['a', 'b']);
});

test('une photo refusée (téléphone plein) ne change pas la fiche', async () => {
  const e = fiche('c', { photoIds: ['p-1'] });
  await assert.rejects(store.addPhotoToEntry(e, new Blob(['x']), async () => { throw new Error('QuotaExceededError'); }));
  assert.deepEqual(e.photoIds, ['p-1']);
});

test('une fiche n’accepte pas plus de 3 photos', async () => {
  const e = fiche('d', { photoIds: ['p-1', 'p-2', 'p-3'] });
  await assert.rejects(store.addPhotoToEntry(e, new Blob(['x']), async () => {}), /3 photos/);
  assert.equal(e.photoIds.length, 3);
});

test('une photo acceptée est ajoutée à la fiche', async () => {
  const e = fiche('f', { photoIds: [] });
  const id = await store.addPhotoToEntry(e, new Blob(['x']), async () => {});
  assert.match(id, /^p-/);
  assert.deepEqual(e.photoIds, [id]);
});
