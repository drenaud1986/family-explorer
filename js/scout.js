// Family Explorer — mode repérage : logique pure (testable sans navigateur)
// Une fiche : { id, createdAt, placeId|null, lat, lng, accuracy, type, note, question, answer, photoIds[1..3], sentAt|null }

export const SCOUT_TYPES = [['panneau', 'Panneau ou plaque'], ['detail', 'Détail à trouver'], ['nature', 'Animal ou plante'], ['savoir', 'Histoire ou savoir'], ['vue', 'Point de vue']];
const TYPE_IDS = SCOUT_TYPES.map(([id]) => id);
const ID = /^[\w-]{1,40}$/;
const MAX_PHOTOS = 3;

const km = (lat1, lng1, lat2, lng2) => Math.hypot((lat2 - lat1) * 111, (lng2 - lng1) * 111 * Math.cos(lat1 * Math.PI / 180));

// Lieu le plus proche, seulement s'il est à moins de maxKm
export function suggestPlace(lat, lng, places, maxKm = 0.3) {
  let best = null, bestD = Infinity;
  for (const p of places) { const d = km(lat, lng, p.lat, p.lng); if (d < bestD) { bestD = d; best = p; } }
  return best && bestD <= maxKm ? best.id : null;
}

const day = iso => (iso || '').slice(0, 10).replace(/-/g, '');
export const photoFileName = (entry, index, places) => `${places.some(p => p.id === entry.placeId) ? entry.placeId : 'autre'}-${entry.type}-${day(entry.createdAt)}-${entry.id}-${index + 1}.jpg`;

// Récapitulatif texte (lisible par David, et ligne par ligne par un programme)
export function buildReport(entries, places, { author = '', appVersion = '' } = {}) {
  const typeName = id => SCOUT_TYPES.find(([t]) => t === id)?.[1] || id;
  const head = [
    'FAMILY EXPLORER — REPÉRAGES',
    `Envoyé le : ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`,
    author ? `Auteur : ${author}` : null,
    appVersion ? `Version : ${appVersion}` : null,
    `Fiches : ${entries.length}`,
  ].filter(Boolean).join('\n');
  const blocks = entries.map(e => [
    `Fiche : ${e.id}`,
    `Lieu : ${places.find(p => p.id === e.placeId)?.name || 'Autre endroit'}`,
    `Type : ${typeName(e.type)}`,
    `Date : ${(e.createdAt || '').slice(0, 16).replace('T', ' ')}`,
    `Position : ${Number.isFinite(e.lat) && Number.isFinite(e.lng) ? `${e.lat}, ${e.lng}${Number.isFinite(e.accuracy) ? ` (± ${Math.round(e.accuracy)} m)` : ''}` : 'inconnue'}`,
    `Note : ${e.note || ''}`,
    e.question ? `Question : ${e.question}` : null,
    e.answer ? `Réponse : ${e.answer}` : null,
    `Photos : ${e.photoIds.map((_, i) => photoFileName(e, i, places)).join(', ')}`,
  ].filter(Boolean).join('\n'));
  return [head, ...blocks].join('\n---\n') + '\n';
}

// Paquets d'envoi : au plus maxFiles fichiers et maxBytes octets, dans l'ordre ; une photo trop grosse part seule
export function planBatches(items, maxBytes = 20e6, maxFiles = 10) {
  const out = []; let cur = [], size = 0;
  for (const it of items) {
    if (cur.length && (cur.length >= maxFiles || size + it.size > maxBytes)) { out.push(cur); cur = []; size = 0; }
    cur.push(it); size += it.size;
  }
  if (cur.length) out.push(cur);
  return out;
}

const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = v => (Number.isFinite(v) ? v : null);

// Nettoie les fiches lues (sauvegarde, stockage) : ids valides, 1 à 3 photos, textes bornés
export function normalizeScouting(list) {
  return (Array.isArray(list) ? list : [])
    .filter(e => e && typeof e === 'object' && ID.test(String(e.id)))
    .map(e => ({
      id: e.id,
      createdAt: typeof e.createdAt === 'string' ? e.createdAt : new Date().toISOString(),
      placeId: typeof e.placeId === 'string' && ID.test(e.placeId) ? e.placeId : null,
      lat: num(e.lat), lng: num(e.lng), accuracy: num(e.accuracy),
      type: TYPE_IDS.includes(e.type) ? e.type : 'detail',
      note: text(e.note, 1000), question: text(e.question, 300), answer: text(e.answer, 300),
      photoIds: (Array.isArray(e.photoIds) ? e.photoIds : []).filter(p => ID.test(String(p))).slice(0, MAX_PHOTOS),
      sentAt: typeof e.sentAt === 'string' ? e.sentAt : null,
    }))
    .filter(e => e.photoIds.length > 0);
}

// Restauration : les fiches de la sauvegarde, plus celles du téléphone qu'elle ne contient pas
export function mergeScouting(current, incoming) {
  const inc = Array.isArray(incoming) ? incoming : [];
  const ids = new Set(inc.map(e => e.id));
  return [...inc, ...(Array.isArray(current) ? current : []).filter(e => !ids.has(e.id))];
}

// Position au moment de la photo : jamais d'erreur, null si refusée, absente ou trop lente (forêt, musée)
export function captureEntryPosition(geo = globalThis.navigator?.geolocation, timeoutMs = 10000) {
  return new Promise(res => {
    if (!geo?.getCurrentPosition) return res(null);
    let done = false;
    const finish = v => { if (!done) { done = true; clearTimeout(timer); res(v); } };
    const timer = setTimeout(() => finish(null), timeoutMs);
    try {
      geo.getCurrentPosition(
        p => finish({ lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6), accuracy: Math.round(p.coords.accuracy * 10) / 10 }),
        () => finish(null),
        { enableHighAccuracy: true, timeout: timeoutMs, maximumAge: 30000 },
      );
    } catch { finish(null); }
  });
}
