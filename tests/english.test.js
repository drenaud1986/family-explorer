// Version anglaise : tout le contenu et toutes les phrases de l'interface doivent être traduits
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { root, read } from './helpers.js';

const d = await import('../js/data.js');
const misc = await import('../js/en/misc.js');
const enPhotos = await import('../js/en/photos.js');
const { PHOTOS } = await import('../js/photos.js');
const UI = (await import('../js/en/ui.js')).default;
const EN = Object.assign({}, ...(await Promise.all([1, 2, 3, 4, 5, 6, 7].map(i => import(`../js/en/places-${i}.js`)))).map(m => m.default));

test('chaque lieu a son nom, son « at », son contexte et son badge en anglais', () => {
  const bad = d.PLACES.filter(p => !EN[p.id]?.name || !EN[p.id]?.at || !EN[p.id]?.context || !EN[p.id]?.badge).map(p => p.id);
  assert.deepEqual(bad, []);
});

test('chaque mission de lieu est traduite, avec le même nombre de réponses', () => {
  const bad = [];
  for (const p of d.PLACES) for (const s of p.steps) {
    const e = EN[p.id]?.steps?.[s.id];
    if (!e?.title || !e.easy || !e.hard) { bad.push(`${p.id} › ${s.id} : titre ou consignes`); continue; }
    if (s.fact && !e.fact) bad.push(`${p.id} › ${s.id} : anecdote`);
    if (s.quiz && (!e.q || !e.explain || e.choices?.length !== s.quiz.choices.length)) bad.push(`${p.id} › ${s.id} : énigme`);
  }
  assert.deepEqual(bad, []);
});

test('aucune traduction de mission ne vise une mission qui n’existe plus', () => {
  const ids = new Set(d.PLACES.flatMap(p => p.steps.map(s => `${p.id} › ${s.id}`)));
  const orphans = Object.entries(EN).flatMap(([pid, p]) => Object.keys(p.steps || {}).map(sid => `${pid} › ${sid}`)).filter(k => !ids.has(k));
  assert.deepEqual(orphans, []);
});

test('missions génériques et bonus traduites', () => {
  const bad = [...d.GENERIC_STEPS.filter(s => !misc.GENERIC[s.id]?.title || (s.quiz && misc.GENERIC[s.id].choices?.length !== s.quiz.choices.length)).map(s => s.id),
    ...d.BONUS_STEPS.filter(s => !misc.BONUS[s.id]?.title).map(s => s.id)];
  assert.deepEqual(bad, []);
});

test('types, thèmes, rôles, niveaux, badges et collections traduits', () => {
  const bad = [];
  for (const [id, T] of Object.entries(d.TYPES)) {
    const e = misc.TYPES[id];
    if (!e) { bad.push('type ' + id); continue; }
    for (const k of ['titles', 'intros', 'lines']) if (T[k] && e[k]?.length !== T[k].length) bad.push(`type ${id} : ${k}`);
    for (const th of T.themes || []) if (!e.themes?.[th.id]) bad.push(`thème ${th.id}`);
  }
  for (const r of d.ROLES) if (!misc.ROLES[r.id]) bad.push('rôle ' + r.id);
  if (misc.LEVELS.length !== d.LEVELS.length) bad.push('niveaux');
  for (const c of d.COLLECTIONS) if (!misc.COLLECTIONS[c.id]) bad.push('collection ' + c.id);
  for (const b of d.ALL_BADGES) if (!b.id.startsWith('q-') && !misc.BADGES[b.id]) bad.push('badge ' + b.id);
  assert.deepEqual(bad, []);
});

test('photos et indices photo traduits', () => {
  const bad = Object.keys(PHOTOS).filter(k => !enPhotos.PHOTOS[k]?.title);
  assert.deepEqual(bad, []);
});

test('chaque phrase t(\'…\') du code a sa traduction anglaise', () => {
  const missing = new Set();
  const files = readdirSync(root + '/js').filter(f => f.endsWith('.js')).map(f => 'js/' + f);
  for (const f of files) {
    const src = read(f).split('\n').filter(l => !l.trim().startsWith('//')).join('\n'); // les exemples en commentaire ne comptent pas
    for (const m of src.matchAll(/\bt\('((?:[^'\\]|\\.)+)'/g)) { const key = m[1].replace(/\\'/g, "'"); if (!(key in UI)) missing.add(`${f} : ${key}`); }
  }
  assert.deepEqual([...missing], []);
});

test('les {} des phrases de l’interface sont les mêmes en français et en anglais', () => {
  const count = s => (s.match(/\{\}/g) || []).length;
  const bad = Object.entries(UI).filter(([fr, en]) => count(fr) !== count(en)).map(([fr]) => fr);
  assert.deepEqual(bad, []);
});
