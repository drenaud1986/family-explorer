// Contenu : lieux, missions, énigmes, badges, infos pratiques, événements
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allSteps } from './helpers.js';

const d = await import('../js/data.js');
const { STEP_DETAIL, PHOTOS } = await import('../js/photos.js');
const { FACTS } = await import('../js/data-antibes2.js');
const { PRACTICAL } = await import('../js/practical.js');
const { EVENTS } = await import('../js/events.js');
const art = await import('../js/art.js');

test('chaque mission a un identifiant unique dans toute l’application', async () => {
  const seen = new Map(), dup = [];
  for (const s of await allSteps()) { if (seen.has(s.id)) dup.push(`${s.id} (${seen.get(s.id)} et ${s.where})`); else seen.set(s.id, s.where); }
  assert.deepEqual(dup, []);
});

test('chaque mission a un type connu, un titre et ses deux consignes', async () => {
  const kinds = new Set(Object.keys(d.KIND_LABEL));
  const bad = (await allSteps()).filter(s => !kinds.has(s.kind) || !s.title?.trim() || !s.easy?.trim() || !s.hard?.trim()).map(s => `${s.where} › ${s.id}`);
  assert.deepEqual(bad, []);
});

test('chaque énigme a des réponses non vides, distinctes, une bonne réponse valide et une explication', async () => {
  const bad = [];
  for (const s of await allSteps()) {
    if (s.kind !== 'quiz') continue;
    const q = s.quiz;
    if (!q || !q.q?.trim()) { bad.push(`${s.id} : question manquante`); continue; }
    if (!Array.isArray(q.choices) || q.choices.length < 2) bad.push(`${s.id} : moins de 2 réponses`);
    else {
      if (q.choices.some(c => !String(c).trim())) bad.push(`${s.id} : réponse vide`);
      if (new Set(q.choices).size !== q.choices.length) bad.push(`${s.id} : réponses en double`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) bad.push(`${s.id} : bonne réponse hors liste`);
    }
    if (!q.explain?.trim()) bad.push(`${s.id} : explication manquante`);
  }
  assert.deepEqual(bad, []);
});

test('chaque lieu a un nom, un contexte, des coordonnées dans la région et son badge', () => {
  const bad = [];
  for (const p of d.PLACES) {
    if (!p.name || !p.at || !p.context) bad.push(`${p.id} : nom, « at » ou contexte manquant`);
    if (!(p.lat > 43.5 && p.lat < 43.7 && p.lng > 6.95 && p.lng < 7.2)) bad.push(`${p.id} : coordonnées hors d’Antibes et environs`);
    if (p.badge?.id !== 'q-' + p.id) bad.push(`${p.id} : badge q-${p.id} manquant`);
    if (p.steps.length < 5) bad.push(`${p.id} : seulement ${p.steps.length} missions`);
  }
  assert.deepEqual(bad, []);
});

test('chaque badge a une condition et une image ou une icône', () => {
  const icons = new Set(art.ICON_NAMES);
  const bad = d.ALL_BADGES.filter(b => typeof b.cond !== 'function' || !b.name || !(art.badgeImage(b.id) || icons.has(art.badgeIcon(b.id)))).map(b => b.id);
  assert.deepEqual(bad, []);
});

test('les fiches photo et les anecdotes ne pointent que vers des missions qui existent', async () => {
  const ids = new Set((await allSteps()).map(s => s.id));
  const orphans = [...Object.keys(STEP_DETAIL).filter(k => !ids.has(k)).map(k => `STEP_DETAIL › ${k}`),
    ...Object.keys(FACTS).filter(k => !ids.has(k)).map(k => `FACTS › ${k}`)];
  assert.deepEqual(orphans, []);
});

test('les fiches photo utilisent des photos de la photothèque', () => {
  const bad = Object.entries(STEP_DETAIL).filter(([, v]) => v.photo && !PHOTOS[v.photo]).map(([k, v]) => `${k} → ${v.photo}`);
  assert.deepEqual(bad, []);
});

test('chaque lieu a ses infos pratiques, avec des valeurs autorisées', () => {
  const bad = [];
  for (const p of d.PLACES) {
    const x = PRACTICAL[p.id];
    if (!x) { bad.push(`${p.id} : pas d’infos pratiques`); continue; }
    if (![null, 'oui', 'difficile', 'non'].includes(x.poussette)) bad.push(`${p.id} : poussette « ${x.poussette} »`);
    if (![null, 'beaucoup', 'un peu', 'peu'].includes(x.ombre)) bad.push(`${p.id} : ombre « ${x.ombre} »`);
    for (const k of ['wc', 'eau', 'jeux']) if (![null, true, false].includes(x[k])) bad.push(`${p.id} : ${k} « ${x[k]} »`);
  }
  assert.deepEqual(bad, []);
});

test('chaque événement pointe vers un lieu, un type et un badge existants, avec 3 missions', () => {
  const places = new Set(d.PLACES.map(p => p.id)), badges = new Set(d.ALL_BADGES.map(b => b.id));
  const bad = EVENTS.filter(e => !places.has(e.place) || !d.TYPES[e.type] || !badges.has(e.badge) || e.steps.length !== 3).map(e => e.id);
  assert.deepEqual(bad, []);
});

test('les mots secrets n’ont que des lettres A–Z et la bonne longueur', () => {
  const bad = [];
  for (const [type, byLen] of Object.entries(d.WORDS)) for (const [n, list] of Object.entries(byLen)) for (const w of list) if (!/^[A-Z]+$/.test(w) || w.length !== Number(n)) bad.push(`${type} ${n} : ${w}`);
  assert.deepEqual(bad, []);
});
