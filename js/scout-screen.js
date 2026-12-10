// Family Explorer — écran du mode repérage (chargé seulement à l'ouverture de #/reperages)
import { state, save, uid, addPhotoToEntry, deletePhoto, resizeImage, getPhoto } from './store.js';
import { APP_VERSION } from './feedback.js';
import { FEEDBACK_EMAIL } from './config.js';
import { PLACES } from './data.js';
import { t } from './i18n.js';
import { SCOUT_TYPES, suggestPlace, captureEntryPosition, buildReport, photoFileName, planBatches } from './scout.js';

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
        <div style="flex:1"><b>${esc(typeName(e.type))}</b>${e.note ? `<span class="small muted" translate="no">${esc(e.note.slice(0, 80))}</span>` : `<span class="small muted">${t('Sans note')}</span>`}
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
    <div class="field"><label for="sc-note">${t('Note')}</label><textarea id="sc-note" class="input" rows="4" maxlength="1000" translate="no" data-scout-field="note" data-id="${e.id}" placeholder="${t('Ce qu’on voit, où exactement, ce qui est écrit…')}">${esc(e.note)}</textarea></div>
    <div class="field"><label for="sc-q">${t('Idée de question (facultatif)')}</label><input id="sc-q" class="input" maxlength="300" translate="no" data-scout-field="question" data-id="${e.id}" value="${esc(e.question)}"></div>
    <div class="field"><label for="sc-a">${t('Réponse (facultatif)')}</label><input id="sc-a" class="input" maxlength="300" translate="no" data-scout-field="answer" data-id="${e.id}" value="${esc(e.answer)}"></div>
    ${e.sentAt ? `<p class="small">✅ ${t('Envoyée')} · <button class="link-btn" data-act="scout-resend" data-id="${e.id}">${t('Renvoyer')}</button></p>` : ''}
  </div>
  <a class="btn big block" href="#/reperages">✅ ${t('Terminé')}</a>
  <button class="btn danger block" data-act="scout-del" data-id="${e.id}">${t('Supprimer ce repérage')}</button>`
    : `<p class="small muted center">${t('Commencez par une photo : la fiche est enregistrée dès la première.')}</p>`}`;
}

// ---------- Actions ----------
export function scoutActions({ go, render, toast, openModal, closeModal }) {
  return {
    'scout-send': () => sendScouting({ render, toast, openModal, closeModal }),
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
export async function onScoutPhoto(input, { render, toast }, { resize = resizeImage, addPhoto = addPhotoToEntry, locate = captureEntryPosition } = {}) {
  const e = findEntry(input.dataset.id); const file = input.files?.[0]; input.value = '';
  if (!e || !file) return;
  const camera = input.dataset.scoutPhoto === 'camera';
  const posP = camera && !Number.isFinite(e.lat) ? locate() : Promise.resolve(null);
  toast(t('📷 Enregistrement de la photo…'));
  try {
    const blob = await resize(file, 2000, 0.85);
    await addPhoto(e, blob);
    if (!entries().includes(e)) { entries().push(e); if (editing === e) editing = null; }
    save(); render(); // la fiche existe dès maintenant, même si la position tarde
  } catch (err) {
    console.error(err);
    toast(/3 photos/.test(err.message) ? t('3 photos au plus par fiche.') : t('Impossible d’enregistrer la photo : le téléphone manque peut-être de place.'), 5000);
    return;
  }
  const pos = await posP;
  if (pos && !Number.isFinite(e.lat)) { Object.assign(e, pos); if (!e.placeId) e.placeId = suggestPlace(pos.lat, pos.lng, PLACES); save(); render(); }
}

// ---------- Envoi par le menu de partage ----------
// Construit les fichiers (photos + reperages.txt) et les partage paquet par paquet.
// Renvoie 'shared', 'cancelled' (menu fermé : rien n'est marqué envoyé) ou 'downloaded' (pas de partage de fichiers).
export async function shareScouting(list, {
  getBlob = getPhoto,
  share = globalThis.navigator?.share?.bind(globalThis.navigator),
  canShare = globalThis.navigator?.canShare?.bind(globalThis.navigator),
  download = downloadFile,
  nextTap = async () => false, // (n° du paquet, total) → true quand le parent touche « Envoyer la suite »
} = {}) {
  const report = new File([buildReport(list, PLACES, { author: state.settings.scoutName || '', appVersion: APP_VERSION })], 'reperages.txt', { type: 'text/plain' });
  const photos = [];
  for (const e of list) for (const [i, id] of e.photoIds.entries()) {
    const b = await getBlob(id); if (b) photos.push(new File([b], photoFileName(e, i, PLACES), { type: b.type || 'image/jpeg' }));
  }
  const canFiles = typeof share === 'function' && typeof canShare === 'function' && canShare({ files: [report] });
  if (!canFiles) { for (const f of [report, ...photos]) await download(f); return 'downloaded'; }
  const batches = planBatches(photos, 20e6 - report.size, 9); // 9 photos + le récapitulatif = 10 fichiers
  try {
    const all = batches.length ? batches : [[]];
    for (const [i, b] of all.entries()) {
      if (i > 0 && !(await nextTap(i + 1, all.length))) return 'cancelled';
      await share({ files: [report, ...b], title: t('Repérages Family Explorer'), text: t('À envoyer à : {}', FEEDBACK_EMAIL) });
    }
    return 'shared';
  } catch (err) {
    if (err?.name === 'AbortError') return 'cancelled';
    throw err;
  }
}
function downloadFile(file) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// Parcours d'envoi : partage, puis « C'est bien parti ? », puis suppression proposée
export async function sendScouting({ render, toast, openModal, closeModal }) {
  const list = entries().filter(e => !e.sentAt);
  if (!list.length) { toast(t('Aucun repérage à envoyer.')); return; }
  let res;
  // Le téléphone n'ouvre le menu de partage qu'après un toucher : un bouton par paquet suivant
  const nextTap = (i, n) => new Promise(done => {
    const m = openModal(`<h2>${t('Paquet {} sur {}', i, n)}</h2>
      <p>${t('Le paquet précédent est prêt. Envoyez la suite de la même façon.')}</p>
      <button class="btn big block" id="sc-next">📤 ${t('Envoyer le paquet {}', i)}</button>
      <button class="btn ghost block" id="sc-stop">${t('Arrêter')}</button>`);
    m.querySelector('#sc-next').onclick = () => { closeModal(); done(true); };
    m.querySelector('#sc-stop').onclick = () => { closeModal(); done(false); };
  });
  // Le menu de partage ne sait pas remplir le destinataire : on copie l'adresse et on l'affiche
  const go = await new Promise(done => {
    const m = openModal(`<h2>${t('Envoyer mes repérages')}</h2>
      <p>${t('Dans le menu qui va s’ouvrir, choisissez votre messagerie, puis collez cette adresse dans le champ « À » :')}</p>
      <p class="center"><b translate="no" style="user-select:all">${FEEDBACK_EMAIL}</b></p>
      <button class="btn big block" id="sc-go">📋 ${t('Copier l’adresse et envoyer')}</button>
      <button class="btn ghost block" id="sc-cancel">${t('Annuler')}</button>`);
    m.querySelector('#sc-go').onclick = () => { navigator.clipboard?.writeText(FEEDBACK_EMAIL).catch(() => {}); closeModal(); done(true); };
    m.querySelector('#sc-cancel').onclick = () => { closeModal(); done(false); };
  });
  if (!go) return;
  try { res = await shareScouting(list, { nextTap }); } catch (err) { console.error(err); toast(t('Envoi impossible : réessayez plus tard.'), 5000); return; }
  if (res === 'cancelled') { toast(t('Envoi annulé : vos repérages restent sur le téléphone.')); return; }
  const m = openModal(`<h2>${t('C’est bien parti ?')}</h2>
    <p>${res === 'downloaded' ? t('Les fichiers ont été téléchargés. Joignez-les à un e-mail, puis confirmez.') : t('Vérifiez que le message est bien parti avec ses photos.')}</p>
    <button class="btn big block" id="sc-yes">${t('Oui, c’est parti')}</button>
    <button class="btn ghost block" id="sc-no">${t('Non, je réessaierai')}</button>`);
  m.querySelector('#sc-no').onclick = () => { closeModal(); toast(t('Vos repérages restent à envoyer.')); };
  m.querySelector('#sc-yes').onclick = () => {
    const now = new Date().toISOString();
    for (const e of list) e.sentAt = now;
    save(); closeModal(); render();
    const m2 = openModal(`<h2>${t('Merci pour vos repérages !')}</h2>
      <p>${t('Voulez-vous supprimer les fiches envoyées de ce téléphone ? Vous pouvez aussi les garder.')}</p>
      <button class="btn block" id="sc-del">${t('Supprimer les fiches envoyées')}</button>
      <button class="btn ghost block" id="sc-keep">${t('Les garder')}</button>`);
    m2.querySelector('#sc-keep').onclick = closeModal;
    m2.querySelector('#sc-del').onclick = async () => {
      for (const e of list) for (const p of e.photoIds) await deletePhoto(p).catch(() => {});
      const sent = new Set(list.map(e => e.id));
      state.scouting = entries().filter(e => !sent.has(e.id)); save(); closeModal(); render();
    };
  };
}
