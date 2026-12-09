// Family Explorer — écran du mode repérage (chargé seulement à l'ouverture de #/reperages)
import { state, save, uid, addPhotoToEntry, deletePhoto, resizeImage } from './store.js';
import { PLACES } from './data.js';
import { t } from './i18n.js';
import { SCOUT_TYPES, suggestPlace, captureEntryPosition } from './scout.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sortedPlaces = () => [...PLACES].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
const placeName = id => PLACES.find(p => p.id === id)?.name || t('Autre endroit');
const typeName = id => t(SCOUT_TYPES.find(([k]) => k === id)?.[1] || id);
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

let editing = null; // fiche en cours de saisie (pas encore enregistrée tant qu'elle n'a pas de photo)
const entries = () => (state.scouting ||= []);
const findEntry = id => entries().find(e => e.id === id) || (editing?.id === id ? editing : null);
const newEntry = () => ({ id: uid(), createdAt: new Date().toISOString(), placeId: null, lat: null, lng: null, accuracy: null, type: 'detail', note: '', question: '', answer: '', photoIds: [], sentAt: null });

// ---------- Rendu ----------
export function renderScout(r) {
  const arg = r.arg;
  if (arg) return renderEntry(findEntry(arg));
  const list = entries();
  const byPlace = new Map();
  for (const e of list) { const k = e.placeId || ''; if (!byPlace.has(k)) byPlace.set(k, []); byPlace.get(k).push(e); }
  const toSend = list.filter(e => !e.sentAt).length;
  return `
  <div class="top"><a class="icon-btn" href="#/famille" aria-label="${t('Retour')}">←</a><h1>${t('Mes repérages')}</h1></div>
  <div class="card stack scout-tips">
    <p>${t('Repérez sur place les détails qui feraient de belles missions : panneau, plaque, statue, curiosité, animal…')}</p>
    <p class="small">📷 ${t('Photographiez les détails, pas les personnes.')}</p>
    ${isIOS() && !isStandalone() ? `<p class="small warn">⚠️ ${t('Sur iPhone, installez l’application et envoyez vos repérages régulièrement : Safari peut effacer les données d’un site non installé après quelques jours sans utilisation.')}</p>` : ''}
  </div>
  <button class="btn big block" data-act="scout-new">📷 ${t('Nouveau repérage')}</button>
  ${list.length ? `<button class="btn sea block" data-act="scout-send" ${toSend ? '' : 'disabled'}>📤 ${t('Envoyer mes repérages ({})', toSend)}</button>` : ''}
  ${list.length ? [...byPlace.entries()].map(([pid, items]) => `
    <h3 class="scout-place">${esc(placeName(pid || null))} <span class="pill">${items.length}</span></h3>
    <div class="stack">${items.map(e => `
      <a class="card row scout-item" href="#/reperages/${e.id}">
        <img data-photo="${e.photoIds[0]}" alt="" class="scout-thumb">
        <div style="flex:1"><b>${esc(typeName(e.type))}</b><span class="small muted">${esc((e.note || t('Sans note')).slice(0, 80))}</span>
          <span class="small">${e.photoIds.length} 📷 · ${Number.isFinite(e.lat) ? '📍' : t('position inconnue')} · ${e.sentAt ? '✅ ' + t('envoyée') : '🕓 ' + t('à envoyer')}</span></div>
      </a>`).join('')}</div>`).join('')
    : `<p class="muted center">${t('Aucun repérage pour l’instant.')}</p>`}`;
}

function renderEntry(e) {
  if (!e) return `<div class="card empty"><p>${t('Repérage introuvable.')}</p><a class="btn" href="#/reperages">${t('Retour')}</a></div>`;
  const saved = entries().includes(e);
  const opt = (v, label, cur) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(label)}</option>`;
  return `
  <div class="top"><a class="icon-btn" href="#/reperages" aria-label="${t('Retour')}">←</a><h2>${saved ? t('Repérage') : t('Nouveau repérage')}</h2></div>
  <div class="card stack">
    <div class="scout-photos">${e.photoIds.map(id => `<div class="scout-photo"><img data-photo="${id}" alt=""><button class="icon-btn" data-act="scout-photo-del" data-id="${e.id}" data-p="${id}" aria-label="${t('Retirer cette photo')}">✕</button></div>`).join('')}</div>
    ${e.photoIds.length < 3 ? `<div class="row">
      <label class="btn sea" style="cursor:pointer">📷 ${t('Prendre une photo')}<input type="file" accept="image/*" capture="environment" class="sr" data-scout-photo="camera" data-id="${e.id}"></label>
      <label class="btn ghost" style="cursor:pointer">🖼️ ${t('Galerie')}<input type="file" accept="image/*" class="sr" data-scout-photo="gallery" data-id="${e.id}"></label>
    </div>` : `<p class="small muted">${t('3 photos au plus par fiche.')}</p>`}
    <p class="small muted">${Number.isFinite(e.lat) ? `📍 ${t('Position notée')} (± ${Math.round(e.accuracy ?? 0)} m)` : t('Position inconnue (photo de la galerie ou position refusée).')}</p>
  </div>
  ${saved ? `<div class="card stack">
    <div class="field"><label for="sc-place">${t('Lieu')}</label><select id="sc-place" class="input" data-scout-field="placeId" data-id="${e.id}">${opt('', t('Autre endroit'), e.placeId || '')}${sortedPlaces().map(p => opt(p.id, p.name, e.placeId)).join('')}</select></div>
    <div class="field"><label for="sc-type">${t('Type de détail')}</label><select id="sc-type" class="input" data-scout-field="type" data-id="${e.id}">${SCOUT_TYPES.map(([k, l]) => opt(k, t(l), e.type)).join('')}</select></div>
    <div class="field"><label for="sc-note">${t('Note')}</label><textarea id="sc-note" class="input" rows="4" maxlength="1000" data-scout-field="note" data-id="${e.id}" placeholder="${t('Ce qu’on voit, où exactement, ce qui est écrit…')}">${esc(e.note)}</textarea></div>
    <div class="field"><label for="sc-q">${t('Idée de question (facultatif)')}</label><input id="sc-q" class="input" maxlength="300" data-scout-field="question" data-id="${e.id}" value="${esc(e.question)}"></div>
    <div class="field"><label for="sc-a">${t('Réponse (facultatif)')}</label><input id="sc-a" class="input" maxlength="300" data-scout-field="answer" data-id="${e.id}" value="${esc(e.answer)}"></div>
    ${e.sentAt ? `<p class="small">✅ ${t('Envoyée')} · <button class="link-btn" data-act="scout-resend" data-id="${e.id}">${t('Renvoyer')}</button></p>` : ''}
  </div>
  <a class="btn big block" href="#/reperages">✅ ${t('Terminé')}</a>
  <button class="btn danger block" data-act="scout-del" data-id="${e.id}">${t('Supprimer ce repérage')}</button>`
    : `<p class="small muted center">${t('Commencez par une photo : la fiche est enregistrée dès la première.')}</p>`}`;
}

// ---------- Actions ----------
export function scoutActions({ go, render, toast }) {
  return {
    'scout-new': () => { editing = newEntry(); go(`#/reperages/${editing.id}`); },
    'scout-del': async d => {
      const e = findEntry(d.id); if (!e) return;
      if (!confirm(t('Supprimer ce repérage et ses photos ?'))) return;
      for (const p of e.photoIds) await deletePhoto(p).catch(() => {});
      state.scouting = entries().filter(x => x.id !== e.id); save(); go('#/reperages');
    },
    'scout-photo-del': async d => {
      const e = findEntry(d.id); if (!e) return;
      if (e.photoIds.length === 1 && entries().includes(e)) { toast(t('Une fiche garde au moins une photo : supprimez la fiche si besoin.')); return; }
      e.photoIds = e.photoIds.filter(p => p !== d.p); await deletePhoto(d.p).catch(() => {}); save(); render();
    },
    'scout-resend': d => { const e = findEntry(d.id); if (e) { e.sentAt = null; save(); render(); toast(t('La fiche repart avec le prochain envoi.')); } },
  };
}

// Saisie d'un champ : enregistrée tout de suite
export function onScoutField(el) {
  const e = findEntry(el.dataset.id); if (!e) return;
  const k = el.dataset.scoutField;
  e[k] = k === 'placeId' ? (el.value || null) : el.value;
  save();
}

// Photo prise ou choisie : position notée seulement avec l'appareil photo
export async function onScoutPhoto(input, { render, toast }) {
  const e = findEntry(input.dataset.id); const file = input.files?.[0]; input.value = '';
  if (!e || !file) return;
  const camera = input.dataset.scoutPhoto === 'camera';
  const posP = camera && !Number.isFinite(e.lat) ? captureEntryPosition() : Promise.resolve(null);
  toast(t('📷 Enregistrement de la photo…'));
  try {
    const blob = await resizeImage(file, 2000, 0.85);
    await addPhotoToEntry(e, blob);
    const pos = await posP;
    if (pos) { Object.assign(e, pos); if (!e.placeId) e.placeId = suggestPlace(pos.lat, pos.lng, PLACES); }
    if (!entries().includes(e)) { entries().push(e); if (editing === e) editing = null; }
    save(); render();
  } catch (err) {
    console.error(err);
    toast(/3 photos/.test(err.message) ? t('3 photos au plus par fiche.') : t('Impossible d’enregistrer la photo : le téléphone manque peut-être de place.'), 5000);
  }
}
