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

// ---------- Envoi par le menu de partage ----------
const { shareScouting } = await import('../js/scout-screen.js');
const blobOf = mb => new Blob([new Uint8Array(Math.round(mb * 1e6))], { type: 'image/jpeg' });
const getBlob = async () => blobOf(1);

test('l’envoi partage les photos et le récapitulatif texte en une fois', async () => {
  const calls = [];
  const res = await shareScouting([fiche('a', { photoIds: ['p-1', 'p-2'] }), fiche('b', { photoIds: ['p-3'] })], { getBlob, canShare: () => true, share: async d => { calls.push(d.files); } });
  assert.equal(res, 'shared');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].length, 4);
  const txt = calls[0].find(f => f.name === 'reperages.txt');
  assert.ok(txt && txt.type.startsWith('text/plain'), 'récapitulatif texte manquant');
});

test('un gros envoi est découpé, avec le récapitulatif dans chaque paquet', async () => {
  const calls = [];
  const many = Array.from({ length: 4 }, (_, i) => fiche('m' + i, { photoIds: ['p-a' + i, 'p-b' + i, 'p-c' + i] })); // 12 photos
  await shareScouting(many, { getBlob, canShare: () => true, share: async d => { calls.push(d.files); }, nextTap: async () => true });
  assert.equal(calls.length, 2);
  for (const files of calls) assert.ok(files.some(f => f.name === 'reperages.txt'));
});

test('envoi annulé : rien n’est considéré comme envoyé', async () => {
  const abort = Object.assign(new Error('annulé'), { name: 'AbortError' });
  const res = await shareScouting([fiche('a')], { getBlob, canShare: () => true, share: async () => { throw abort; } });
  assert.equal(res, 'cancelled');
});

test('sans partage de fichiers (ordinateur), les fichiers sont téléchargés', async () => {
  const got = [];
  const res = await shareScouting([fiche('a', { photoIds: ['p-1', 'p-2'] })], { getBlob, canShare: undefined, share: undefined, download: f => got.push(f.name) });
  assert.equal(res, 'downloaded');
  assert.equal(got.length, 3);
  assert.ok(got.includes('reperages.txt'));
});

// ---------- Corrections de la relecture finale ----------
// Le menu de partage exige un nouveau toucher à chaque ouverture (Web Share).
const tapShare = calls => { let tapped = true; return { tap: () => { tapped = true; }, share: async d => { if (!tapped) throw Object.assign(new Error('no tap'), { name: 'NotAllowedError' }); tapped = false; calls.push(d.files); } }; };

test('plusieurs paquets : chaque paquet attend un nouveau toucher', async () => {
  const calls = []; const s = tapShare(calls); const asked = [];
  const many = Array.from({ length: 4 }, (_, i) => fiche('t' + i, { photoIds: ['p-a' + i, 'p-b' + i, 'p-c' + i] }));
  const res = await shareScouting(many, { getBlob, canShare: () => true, share: s.share, nextTap: async (i, n) => { asked.push(`${i}/${n}`); s.tap(); return true; } });
  assert.equal(res, 'shared');
  assert.equal(calls.length, 2);
  assert.deepEqual(asked, ['2/2']);
});

test('le parent arrête entre deux paquets : rien n’est marqué envoyé', async () => {
  const calls = []; const s = tapShare(calls);
  const many = Array.from({ length: 4 }, (_, i) => fiche('u' + i, { photoIds: ['p-a' + i, 'p-b' + i, 'p-c' + i] }));
  const res = await shareScouting(many, { getBlob, canShare: () => true, share: s.share, nextTap: async () => false });
  assert.equal(res, 'cancelled');
  assert.equal(calls.length, 1);
});

const { onScoutPhoto, scoutActions, renderScout } = await import('../js/scout-screen.js');

test('la fiche est enregistrée dès la première photo, sans attendre la position', async () => {
  store.state.scouting = [];
  let id; scoutActions({ go: h => { id = h.split('/').pop(); } })['scout-new']();
  let resolvePos, rendered = 0;
  const input = { dataset: { id, scoutPhoto: 'camera' }, files: [{}], value: '' };
  const done = onScoutPhoto(input, { render: () => { rendered++; }, toast: () => {} }, {
    resize: async () => new Blob(['x']), addPhoto: async e => { e.photoIds = [...e.photoIds, 'p-z']; },
    locate: () => new Promise(r => { resolvePos = r; }),
  });
  for (let i = 0; i < 20 && !rendered; i++) await new Promise(r => setTimeout(r, 5));
  assert.equal(store.state.scouting.length, 1, 'fiche pas encore enregistrée pendant l’attente de la position');
  assert.ok(JSON.parse(mem.get('family-explorer-v1')).scouting.some(e => e.id === id), 'fiche absente du stockage');
  resolvePos({ lat: 43.58, lng: 7.12, accuracy: 8 }); await done;
  assert.equal(store.state.scouting[0].lat, 43.58);
});

test('les textes saisis par le parent ne passent pas par le traducteur', () => {
  store.state.scouting = [fiche('v', { note: 'Ce chêne a 300 ans' })];
  const html = renderScout({ arg: 'v' });
  for (const k of ['note', 'question', 'answer']) assert.match(html, new RegExp(`data-scout-field="${k}"[^>]*translate="no"|translate="no"[^>]*data-scout-field="${k}"`), k);
  assert.match(renderScout({}), /translate="no"[^>]*>Ce chêne a 300 ans/);
});

// ---------- Adresse de destination rappelée dans le message ----------
const { FEEDBACK_EMAIL } = await import('../js/config.js');

test('le message partagé rappelle l’adresse de destination', async () => {
  let sent;
  await shareScouting([fiche('w')], { getBlob, canShare: () => true, share: async d => { sent = d; } });
  assert.ok(sent.text?.includes(FEEDBACK_EMAIL), 'adresse absente du message');
});
