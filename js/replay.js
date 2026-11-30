// Family Explorer — raisons de revenir : maîtrise de chaque lieu et défi de la semaine
import { state, save } from './store.js';
import { PLACES } from './data.js';

const done = () => state.adventures.filter(a => a.status === 'done');
export const weekIdx = d => Math.floor((new Date(d).getTime() - Date.UTC(2024, 0, 1)) / (7 * 864e5));

// ---------- Maîtrise d'un lieu ----------
// state.seen[placeId] = toutes les missions déjà jouées dans ce lieu (sans limite, contrairement à l'historique anti-répétition)
export function ensureSeen() {
  if (state.seen) return;
  state.seen = {};
  for (const a of done()) recordSeen(a, false);
  save();
}
export function recordSeen(a, persist = true) {
  state.seen ||= {};
  const ids = a.steps.filter(s => s.done && s.id !== 'final').map(s => s.id);
  state.seen[a.placeId] = [...new Set([...(state.seen[a.placeId] || []), ...ids])];
  if (persist) save();
}
export const MASTER_PCT = 80;
export function placeProgress(id) {
  const p = PLACES.find(x => x.id === id);
  const total = p ? p.steps.length : 0;
  const ids = new Set(p ? p.steps.map(s => s.id) : []);
  const seen = (state.seen?.[id] || []).filter(s => ids.has(s)).length;
  const visited = done().some(a => a.placeId === id);
  const pct = total ? Math.round(seen / total * 100) : 0;
  const stars = !visited ? 0 : pct >= MASTER_PCT ? 3 : pct >= 40 ? 2 : 1;
  return { seen, total, pct, stars, visited, mastered: stars === 3 };
}
export const masteredPlaces = () => new Set(PLACES.filter(p => placeProgress(p.id).mastered).map(p => p.id));
export const placeStarsHtml = n => `<span class="place-stars" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`;

// ---------- Défi de la semaine ----------
const T = { treasure: 'une chasse au trésor', detective: 'une enquête de détective', nature: 'une aventure nature', photo: 'un défi photo', challenge: 'une aventure Défis et challenges', imaginary: 'une aventure imaginaire' };
const advsOfWeek = w => done().filter(a => weekIdx(a.finishedAt) === w);
const isFirstVisit = a => !done().some(b => b.placeId === a.placeId && b.finishedAt < a.finishedAt);
const advStars = a => a.steps.reduce((s, x) => s + (x.stars || 0), 0) + (a.bonus?.done ? 2 : 0);
const placeOf = a => PLACES.find(p => p.id === a.placeId);

export const WEEKLY = [
  { id: 'new', icon: 'map', text: 'Explorez un lieu où vous n\'êtes jamais allés', goal: 1, count: W => W.filter(isFirstVisit).length },
  { id: 'two', icon: 'boot', text: 'Partez deux fois à l\'aventure cette semaine', goal: 2, count: W => W.length },
  { id: 'stars', icon: 'star', text: 'Gagnez 12 étoiles cette semaine', goal: 12, count: W => W.reduce((n, a) => n + advStars(a), 0) },
  { id: 'cap', icon: 'lighthouse', text: 'Partez à l\'aventure au Cap d\'Antibes', goal: 1, count: W => W.filter(a => placeOf(a)?.area === 'Cap d\'Antibes').length },
  { id: 'juan', icon: 'note', text: 'Partez à l\'aventure à Juan-les-Pins', goal: 1, count: W => W.filter(a => placeOf(a)?.area === 'Juan-les-Pins').length },
  { id: 'facts', icon: 'book', text: 'Découvrez 5 nouveaux secrets d\'Antibes', goal: 5, count: (W, w) => Object.values(state.facts || {}).filter(f => f.at && weekIdx(f.at) === w).length },
  ...Object.entries(T).map(([t, label]) => ({ id: 't-' + t, icon: 'puzzle', text: `Jouez ${label}`, goal: 1, count: W => W.filter(a => a.type === t).length })),
  { id: 'bonus', icon: 'gem', text: 'Réussissez une mission bonus', goal: 1, count: W => W.filter(a => a.bonus?.done).length },
  { id: 'team', icon: 'heart', text: 'Faites une aventure à trois explorateurs ou plus', goal: 1, count: W => W.filter(a => a.memberIds.length >= 3).length },
];
export const WEEKLY_REWARD = 3; // étoiles bonus

export function weeklyChallenge(date = new Date()) {
  const w = weekIdx(date);
  // ordre mélangé mais stable : chaque défi revient une fois par cycle
  const order = WEEKLY.map((c, i) => [c, (i * 7919 + 13) % 101]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const ch = order[((w % order.length) + order.length) % order.length];
  const W = advsOfWeek(w);
  const n = Math.min(ch.goal, ch.count(W, w));
  const end = new Date(Date.UTC(2024, 0, 1) + (w + 1) * 7 * 864e5);
  const daysLeft = Math.max(1, Math.ceil((end - date) / 864e5));
  return { ...ch, week: w, n, done: n >= ch.goal || !!state.weekly?.[w], claimed: !!state.weekly?.[w], daysLeft };
}
// À la fin d'une aventure : défi relevé ? (renvoie le défi s'il vient d'être relevé)
export function checkWeekly() {
  const ch = weeklyChallenge();
  if (ch.claimed || ch.n < ch.goal) return null;
  state.weekly ||= {};
  state.weekly[ch.week] = new Date().toISOString();
  save();
  return ch;
}
export const weeklyCount = () => Object.keys(state.weekly || {}).length;
export const weeklyBonusStars = () => weeklyCount() * WEEKLY_REWARD;
