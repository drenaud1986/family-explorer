// Générateur d'aventures et lecture des sauvegardes
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { generate, DURATIONS } = await import('../js/generator.js');
const d = await import('../js/data.js');
const { normalizeState, readBackup } = await import('../js/store.js');
const { EVENTS } = await import('../js/events.js');

const kids = [{ id: 'k1', name: 'Léa', age: 6 }, { id: 'k2', name: 'Hugo', age: 10 }];
const gen = o => generate({ members: kids, duration: 45, type: 'treasure', weather: 'sun', hour: 15, seed: 1, ...o });

test('une aventure a le bon nombre de missions selon la durée, puis le code secret', () => {
  const bad = [];
  for (const p of d.PLACES) for (const [dur, n] of Object.entries(DURATIONS)) {
    const a = gen({ placeId: p.id, duration: Number(dur) });
    const missions = a.steps.filter(s => s.kind !== 'final');
    if (missions.length !== n || a.steps.at(-1).kind !== 'final') bad.push(`${p.id} ${dur} min : ${missions.length} missions`);
  }
  assert.deepEqual(bad, []);
});

test('le mot secret a une lettre par mission, et les lettres distribuées le reconstituent', () => {
  const bad = [];
  for (const p of d.PLACES) for (const type of Object.keys(d.TYPES)) for (let seed = 0; seed < 3; seed++) {
    const a = gen({ placeId: p.id, type, seed });
    const fin = a.steps.at(-1), letters = a.steps.filter(s => s.kind !== 'final').map(s => s.letter).join('');
    if ([...letters].sort().join('') !== [...fin.word].sort().join('')) bad.push(`${p.id} ${type} ${seed} : ${letters} ≠ ${fin.word}`);
    if (fin.decoys.includes(fin.word)) bad.push(`${p.id} ${type} : le leurre est la bonne réponse`);
  }
  assert.deepEqual(bad, []);
});

test('une aventure ne contient jamais deux fois la même mission', () => {
  const bad = [];
  for (const p of d.PLACES) for (let seed = 0; seed < 5; seed++) {
    const ids = gen({ placeId: p.id, duration: 90, seed }).steps.map(s => s.id);
    if (new Set(ids).size !== ids.length) bad.push(`${p.id} seed ${seed}`);
  }
  assert.deepEqual(bad, []);
});

test('une aventure d’événement contient toujours ses 3 missions spéciales', () => {
  const bad = [];
  for (const ev of EVENTS) for (const dur of [20, 45, 60, 90]) for (let seed = 0; seed < 10; seed++) {
    const a = gen({ placeId: ev.place, type: ev.type, event: ev.id, duration: dur, seed });
    const n = a.steps.filter(s => ev.steps.some(e => e.id === s.id)).length;
    if (n !== 3 || a.event !== ev.id) bad.push(`${ev.id} ${dur} min seed ${seed} : ${n}/3`);
  }
  assert.deepEqual(bad, []);
});

test('dans un musée, pas de mission générique de plein air', () => {
  const outdoor = ['g-feuille', 'g-oiseau', 'g-insecte', 'g-nuage', 'g-ombre'];
  const bad = [];
  for (const p of d.PLACES.filter(x => x.indoor)) for (let seed = 0; seed < 10; seed++) {
    const ids = gen({ placeId: p.id, duration: 90, seed }).steps.map(s => s.id);
    for (const id of ids) if (outdoor.includes(id)) bad.push(`${p.id} : ${id}`);
  }
  assert.deepEqual(bad, []);
});

// ---------- Sauvegardes ----------
const familyState = () => ({
  family: { name: 'Les Martin', members: [{ id: 'abc123xyz', name: 'Léa', age: 7, avatar: '🦊' }] },
  adventures: [{ id: 'adv1', status: 'done', finishedAt: '2026-11-01T10:00:00.000Z', placeId: 'fort-carre', memberIds: ['abc123xyz'], pos: 2,
    steps: [{ id: 'fc-forme', kind: 'quiz', done: true, stars: 2, letter: 'K', photoIds: ['p-1a2b'] }, { id: 'final', kind: 'final', word: 'KEY', letter: null }] }],
  badges: { 'e-1': '2026-11-01' }, currentId: null, history: {}, settings: { lang: 'fr' }, facts: { 'fc-forme': { text: 'x' } },
});

test('le nettoyage des données garde intacte une famille normale', () => {
  const s = familyState(), n = normalizeState(structuredClone(s));
  assert.deepEqual(n.family, s.family);
  assert.equal(n.adventures.length, 1);
  assert.deepEqual(n.adventures[0].steps[0].photoIds, ['p-1a2b']);
  assert.equal(n.adventures[0].finishedAt, s.adventures[0].finishedAt);
  assert.deepEqual(n.badges, s.badges);
  assert.deepEqual(n.facts, s.facts);
});

test('le nettoyage écarte les identifiants et avatars piégés (injection de code)', () => {
  const s = familyState();
  s.family.members.push({ id: 'x"><img src=x onerror=alert(1)>', name: 'Pirate', age: 9, avatar: '🦊' }, { id: 'ok2', name: 'Tom', age: 8, avatar: '<img src=x>' });
  const n = normalizeState(s);
  assert.deepEqual(n.family.members.map(m => m.id), ['abc123xyz', 'ok2']);
  assert.equal(n.family.members[1].avatar, '🦊');
});

test('le nettoyage répare une aventure terminée sans date et oublie une aventure en cours disparue', () => {
  const s = familyState();
  delete s.adventures[0].finishedAt; s.adventures[0].createdAt = '2026-10-01T00:00:00.000Z'; s.currentId = 'introuvable';
  const n = normalizeState(s);
  assert.equal(n.adventures[0].finishedAt, '2026-10-01T00:00:00.000Z');
  assert.equal(n.currentId, null);
});

test('une sauvegarde valide est lue avec son résumé, sans rien remplacer', async () => {
  const file = { text: async () => JSON.stringify({ app: 'family-explorer', exportedAt: '2026-11-02T00:00:00.000Z', state: familyState(), photos: { 'p-1a2b': 'data:image/jpeg;base64,AAAA', 'bad id': 'data:image/jpeg;base64,AAAA' } }) };
  const b = await readBackup(file);
  assert.deepEqual(b.summary, { exportedAt: '2026-11-02T00:00:00.000Z', members: 1, adventures: 1, photos: 1 });
});

test('un fichier qui n’est pas une sauvegarde est refusé', async () => {
  for (const content of ['pas du json', JSON.stringify({ app: 'autre' }), JSON.stringify({ app: 'family-explorer', state: null })]) {
    await assert.rejects(readBackup({ text: async () => content }), /pas une sauvegarde/);
  }
});

// ---------- Ménage des vieilles aventures abandonnées ----------
const DAY = 864e5, NOW = Date.parse('2026-12-09T12:00:00Z');
const ago = days => new Date(NOW - days * DAY).toISOString();
const adv = (id, status, extra = {}) => ({ id, status, steps: [{ id: 'final', kind: 'final' }], memberIds: [], ...extra });

test('le ménage retire les vieilles aventures abandonnées sans photos', async () => {
  const { pruneAdventures } = await import('../js/store.js');
  const s = { adventures: [adv('old', 'abandoned', { abandonedAt: ago(40) })], currentId: null };
  assert.equal(pruneAdventures(s, NOW), 1);
  assert.deepEqual(s.adventures, []);
});

test('le ménage garde les aventures récentes, terminées, en cours et celles qui ont des photos', async () => {
  const { pruneAdventures } = await import('../js/store.js');
  const s = { currentId: 'cur', adventures: [
    adv('recent', 'abandoned', { abandonedAt: ago(5) }),
    adv('done', 'done', { finishedAt: ago(400), createdAt: ago(400) }),
    adv('cur', 'active', { createdAt: ago(90) }),
    adv('photos', 'abandoned', { abandonedAt: ago(90), interrupted: true }),
  ] };
  assert.equal(pruneAdventures(s, NOW), 0);
  assert.deepEqual(s.adventures.map(a => a.id), ['recent', 'done', 'cur', 'photos']);
});

test('le ménage utilise la date de création quand l’abandon n’est pas daté (anciennes sauvegardes)', async () => {
  const { pruneAdventures } = await import('../js/store.js');
  const s = { adventures: [adv('legacy', 'abandoned', { createdAt: ago(60) })], currentId: null };
  assert.equal(pruneAdventures(s, NOW), 1);
});

// ---------- Corrections après la relecture finale ----------
test('le ménage garde une ancienne aventure abandonnée qui a des photos, même sans indicateur « interrompue »', async () => {
  const { pruneAdventures } = await import('../js/store.js');
  const s = { currentId: null, adventures: [adv('legacy-photos', 'abandoned', { createdAt: ago(90), steps: [{ id: 'fc-forme', photoIds: ['p-1a2b'] }, { id: 'final', kind: 'final' }] })] };
  assert.equal(pruneAdventures(s, NOW), 0);
});

test('les anciennes aventures abandonnées avec photos sont rangées dans l’album', () => {
  const s = familyState();
  s.adventures.push({ id: 'old1', status: 'abandoned', createdAt: '2026-09-01T00:00:00.000Z', steps: [{ id: 'fc-forme', photoIds: ['p-9z9z'] }, { id: 'final', kind: 'final' }] });
  const n = normalizeState(s);
  assert.equal(n.adventures.find(a => a.id === 'old1').interrupted, true);
});
