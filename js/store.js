// Persistance : état familial dans localStorage, photos dans IndexedDB
import { normalizeScouting, mergeScouting } from './scout.js';
const KEY = 'family-explorer-v1';
const PREV_KEY = 'family-explorer-v1-prev'; // copie de secours avant une importation ou un effacement

const defaults = () => ({
  family: { name: '', members: [] },
  adventures: [],      // aventures (en cours, terminées)
  badges: {},          // badgeId -> date ISO
  currentId: null,
  history: {},         // placeId -> [stepIds récents]
  weather: null,       // { code, temp, wind, kind, at }
  settings: { duration: 45, difficulty: 'auto' },
});

// Remet d'aplomb un état chargé ou importé : champs manquants, entrées abîmées, valeurs qui iront dans l'affichage
const ID = /^[\w-]{1,40}$/;
const plain = v => v && typeof v === 'object' && !Array.isArray(v);
// Une aventure a-t-elle des photos ? (missions ou mission bonus)
export const hasPhotos = a => (a.steps || []).some(s => s?.photoIds?.length) || !!a.bonus?.photoIds?.length;
export function normalizeState(raw) {
  const s = Object.assign(defaults(), plain(raw) ? raw : {});
  if (!plain(s.family)) s.family = { name: '', members: [] };
  s.family.name = typeof s.family.name === 'string' ? s.family.name.slice(0, 60) : '';
  s.family.members = (Array.isArray(s.family.members) ? s.family.members : [])
    .filter(m => plain(m) && ID.test(String(m.id)) && typeof m.name === 'string')
    .map(m => ({ ...m, name: m.name.slice(0, 30), age: Math.max(0, Math.min(120, Math.round(Number(m.age)) || 0)),
      avatar: typeof m.avatar === 'string' && !/[<>"'&]/.test(m.avatar) ? m.avatar.slice(0, 8) : '🦊' }));
  s.adventures = (Array.isArray(s.adventures) ? s.adventures : [])
    .filter(a => plain(a) && ID.test(String(a.id)) && Array.isArray(a.steps) && a.steps.length)
    .map(a => {
      const x = { ...a, memberIds: Array.isArray(a.memberIds) ? a.memberIds.filter(id => ID.test(String(id))) : [] };
      x.steps = a.steps.filter(plain).map(st => ({ ...st, photoIds: Array.isArray(st.photoIds) ? st.photoIds.filter(id => ID.test(String(id))) : [],
        letter: typeof st.letter === 'string' ? st.letter.replace(/[^A-Z]/gi, '').slice(0, 1) : st.letter }));
      if (x.status === 'done' && typeof x.finishedAt !== 'string') x.finishedAt = typeof x.createdAt === 'string' ? x.createdAt : new Date().toISOString();
      if (!Number.isInteger(x.pos) || x.pos < 0 || x.pos >= x.steps.length) x.pos = 0;
      if (x.status === 'abandoned' && hasPhotos(x)) x.interrupted = true; // anciennes versions : rangées dans l'album
      return x;
    });
  for (const k of ['badges', 'history', 'settings']) if (!plain(s[k])) s[k] = defaults()[k];
  // Mode repérage : fiches nettoyées, réglages bornés
  s.scouting = normalizeScouting(s.scouting);
  if ('scout' in s.settings) s.settings.scout = s.settings.scout === true;
  if ('scoutName' in s.settings) s.settings.scoutName = typeof s.settings.scoutName === 'string' ? s.settings.scoutName.slice(0, 40) : '';
  if (s.currentId && !s.adventures.some(a => a.id === s.currentId && a.status === 'active')) s.currentId = null;
  return s;
}

function load() {
  try { return normalizeState(JSON.parse(localStorage.getItem(KEY))); }
  catch { return defaults(); }
}

export const state = load();

let saveFailed = false;
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); saveFailed = false; }
  catch (e) {
    console.warn('Sauvegarde impossible', e);
    // prévient l'application une fois (stockage plein…)
    if (!saveFailed) { saveFailed = true; dispatchEvent(new CustomEvent('fe-save-error')); }
  }
}

// Copie de secours de l'état actuel (une seule, la plus récente)
export function keepPrevious() { try { localStorage.setItem(PREV_KEY, JSON.stringify(state)); } catch { /* stockage plein */ } }

// « Tout effacer » : aucune copie de secours ne doit garder les données de la famille
export function eraseAll() {
  try { localStorage.removeItem(PREV_KEY); } catch { /* stockage indisponible */ }
  replaceState({});
}

export function replaceState(next) {
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, normalizeState(next));
  save();
}

// Ménage : retire les aventures abandonnées depuis plus de maxAgeDays jours qui n'ont pas de photos.
// Ne touche jamais l'aventure en cours, une aventure terminée ou une aventure interrompue avec photos.
export function pruneAdventures(s, now = Date.now(), maxAgeDays = 30) {
  const limit = now - maxAgeDays * 864e5;
  const before = s.adventures.length;
  s.adventures = s.adventures.filter(a => {
    if (a.status !== 'abandoned' || a.interrupted || hasPhotos(a) || a.id === s.currentId) return true;
    const when = Date.parse(a.abandonedAt || a.createdAt || '');
    return !(when < limit); // date inconnue : on garde
  });
  return before - s.adventures.length;
}

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

// ---------- Photos (IndexedDB) ----------
let dbp;
function db() {
  return dbp ||= new Promise((res, rej) => {
    const r = indexedDB.open('family-explorer-photos', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => res(r.result);
    r.onerror = () => { dbp = null; rej(r.error); }; // on pourra réessayer
  });
}
function tx(mode, fn) {
  return db().then(d => new Promise((res, rej) => {
    const t = d.transaction('photos', mode);
    const req = fn(t.objectStore('photos'));
    t.oncomplete = () => res(req?.result);
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error || new Error('Enregistrement interrompu')); // stockage plein : la transaction est annulée
  }));
}
export const putPhoto = (id, blob) => (blob ? tx('readwrite', s => s.put(blob, id)).then(() => id) : Promise.reject(new Error('Photo illisible')));
export const getPhoto = id => tx('readonly', s => s.get(id));
export const deletePhoto = id => { urls.delete(id); return tx('readwrite', s => s.delete(id)); };
export const allPhotoKeys = () => tx('readonly', s => s.getAllKeys());

const urls = new Map();
export async function photoURL(id) {
  if (urls.has(id)) return urls.get(id);
  const b = await getPhoto(id).catch(() => null);
  if (!b) return null;
  const u = URL.createObjectURL(b);
  urls.set(id, u);
  return u;
}

export async function resizeImage(file, max = 1280, quality = 0.82) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close?.();
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('Photo illisible'))), 'image/jpeg', quality));
}

export async function requestPersistence() {
  try { if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch { /* ignoré */ }
}

// ---------- Sauvegarde / restauration ----------
const blobToDataURL = b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });

export async function exportBackup() {
  const keys = await allPhotoKeys().catch(() => []);
  const photos = {};
  for (const k of keys) { const b = await getPhoto(k); if (b) photos[k] = await blobToDataURL(b); }
  const data = { app: 'family-explorer', version: 1, exportedAt: new Date().toISOString(), state, photos };
  return new Blob([JSON.stringify(data)], { type: 'application/json' });
}

// Lit et vérifie une sauvegarde sans rien remplacer : renvoie un résumé pour demander confirmation
export async function readBackup(file) {
  let data;
  try { data = JSON.parse(await file.text()); } catch { throw new Error('Ce fichier n\'est pas une sauvegarde Family Explorer.'); }
  if (!plain(data) || data.app !== 'family-explorer' || !plain(data.state)) throw new Error('Ce fichier n\'est pas une sauvegarde Family Explorer.');
  const next = normalizeState(data.state);
  const photos = Object.entries(plain(data.photos) ? data.photos : {}).filter(([k, v]) => ID.test(k) && typeof v === 'string' && v.startsWith('data:image/'));
  return {
    next, photos,
    summary: { exportedAt: typeof data.exportedAt === 'string' ? data.exportedAt : null, members: next.family.members.length,
      adventures: next.adventures.filter(a => a.status === 'done').length, photos: photos.length },
  };
}
// Remplace l'état par la sauvegarde (après confirmation), en gardant une copie de secours de l'état actuel
export async function applyBackup({ next, photos }) {
  for (const [k, durl] of photos) { const blob = await (await fetch(durl)).blob(); await putPhoto(k, blob); }
  keepPrevious();
  // les fiches de repérage du téléphone absentes de la sauvegarde ne sont jamais perdues
  replaceState({ ...next, scouting: mergeScouting(state.scouting, next.scouting) });
}

// Ajoute une photo à une fiche de repérage (3 au plus) ; si l'enregistrement échoue, la fiche ne change pas
export async function addPhotoToEntry(entry, blob, put = putPhoto) {
  if ((entry.photoIds || []).length >= 3) throw new Error('3 photos au plus par fiche');
  const id = 'p-' + uid();
  await put(id, blob);
  entry.photoIds = [...(entry.photoIds || []), id];
  save();
  return id;
}
