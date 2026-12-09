// Mode repérage : logique pure (lieu proposé, récapitulatif, noms de photos, paquets, nettoyage)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { PLACES } = await import('../js/data.js');
const scout = await import('../js/scout.js');

const fiche = (o = {}) => ({ id: 'ab12', createdAt: '2026-12-07T10:00:00.000Z', placeId: 'exflora', type: 'panneau', note: 'Panneau des carpes koï', question: '', answer: '', lat: 43.5874, lng: 7.0989, accuracy: 8, photoIds: ['p-1', 'p-2'], sentAt: null, ...o });

test('le lieu proposé est le plus proche, s’il est à moins de 300 m', () => {
  const fort = PLACES.find(p => p.id === 'fort-carre');
  assert.equal(scout.suggestPlace(fort.lat, fort.lng, PLACES), 'fort-carre');
  assert.equal(scout.suggestPlace(43.55, 7.2, PLACES), null);
});

test('chaque photo envoyée porte un nom parlant : lieu, type, date, fiche, numéro', () => {
  assert.equal(scout.photoFileName(fiche(), 0, PLACES), 'exflora-panneau-20261207-ab12-1.jpg');
  assert.ok(scout.photoFileName(fiche({ placeId: null }), 1, PLACES).startsWith('autre-panneau-'));
});

test('le récapitulatif texte reprend chaque fiche, avec ou sans position', () => {
  const txt = scout.buildReport([fiche(), fiche({ id: 'cd34', lat: null, lng: null, accuracy: null, question: 'Combien de variétés ?', answer: '6' })], PLACES, { author: 'David', appVersion: 'fe-v13' });
  assert.match(txt, /Lieu : Parc Exflora/);
  assert.match(txt, /Position : inconnue/);
  assert.match(txt, /Position : 43\.5874, 7\.0989 \(± 8 m\)/);
  assert.match(txt, /Photos : exflora-panneau-20261207-ab12-1\.jpg, exflora-panneau-20261207-ab12-2\.jpg/);
  assert.match(txt, /Question : Combien de variétés \?/);
  assert.match(txt, /David/);
  assert.match(txt, /\n---\n/);
});

test('les envois sont découpés en paquets de 20 Mo et 10 fichiers au plus', () => {
  const ph = (n, mb) => Array.from({ length: n }, (_, i) => ({ name: `p${i}.jpg`, size: mb * 1e6 }));
  assert.deepEqual(scout.planBatches(ph(12, 1)).map(b => b.length), [10, 2]);
  assert.deepEqual(scout.planBatches(ph(3, 9)).map(b => b.length), [2, 1]);
  assert.deepEqual(scout.planBatches(ph(1, 25)).map(b => b.length), [1]);
});

test('le nettoyage des fiches écarte les fiches abîmées ou piégées', () => {
  const list = scout.normalizeScouting([
    fiche(),
    fiche({ id: 'nophoto', photoIds: [] }),
    fiche({ id: 'x"><img src=x>' }),
    fiche({ id: 'long', note: 'a'.repeat(5000), type: 'inconnu', photoIds: ['p-1', 'p-2', 'p-3', 'p-4'] }),
  ]);
  assert.deepEqual(list.map(e => e.id), ['ab12', 'long']);
  const long = list[1];
  assert.equal(long.note.length, 1000);
  assert.equal(long.type, 'detail');
  assert.equal(long.photoIds.length, 3);
});

test('la fusion garde les fiches du téléphone absentes de la sauvegarde', () => {
  const merged = scout.mergeScouting([fiche({ id: 'b' }), fiche({ id: 'a', note: 'téléphone' })], [fiche({ id: 'a', note: 'sauvegarde' })]);
  assert.deepEqual(merged.map(e => e.id).sort(), ['a', 'b']);
  assert.equal(merged.find(e => e.id === 'a').note, 'sauvegarde');
});

// ---------- Position au moment de la photo ----------
test('la position est notée quand le téléphone la donne', async () => {
  const geo = { getCurrentPosition: ok => ok({ coords: { latitude: 43.58, longitude: 7.12, accuracy: 6.4 } }) };
  assert.deepEqual(await scout.captureEntryPosition(geo), { lat: 43.58, lng: 7.12, accuracy: 6.4 });
});

test('position refusée : la fiche continue sans position, sans erreur', async () => {
  const geo = { getCurrentPosition: (ok, ko) => ko({ code: 1 }) };
  assert.equal(await scout.captureEntryPosition(geo), null);
  assert.equal(await scout.captureEntryPosition(undefined), null);
});

test('pas de réponse du GPS (forêt, musée) : on n’attend pas indéfiniment', async () => {
  const geo = { getCurrentPosition: () => {} };
  assert.equal(await scout.captureEntryPosition(geo, 50), null);
});
