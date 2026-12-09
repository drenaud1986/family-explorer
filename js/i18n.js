// Family Explorer — langue (français par défaut, anglais en option)
// Le contenu (lieux, missions, badges…) est remplacé à la source au démarrage ;
// l'interface est traduite après chaque affichage à partir d'un dictionnaire français → anglais.
import { state, save } from './store.js';

export let lang = state.settings?.lang === 'en' ? 'en' : 'fr';
let UI = new Map(), PATTERNS = [];

export function setLang(l) {
  state.settings ||= {};
  state.settings.lang = l === 'en' ? 'en' : 'fr';
  save();
  location.reload();
}

// t('Texte {} avec {}', a, b) : traduction d'une phrase de code (JS), avec remplacement des {}
export function t(fr, ...vars) {
  let s = lang === 'en' ? (UI.get(fr) ?? fr) : fr;
  for (const v of vars) s = s.replace('{}', () => String(v)); // fonction : un « $ » dans la valeur reste tel quel
  return s;
}
export const locale = () => (lang === 'en' ? 'en-GB' : 'fr-FR');

const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function compile(dict) {
  for (const [fr, en] of Object.entries(dict)) {
    if (fr.includes('{}')) PATTERNS.push([new RegExp('^' + fr.split('{}').map(escRe).join('(.*?)') + '$', 's'), en, fr.replace(/\{\}/g, '').length]);
    UI.set(fr, en);
  }
  PATTERNS.sort((a, b) => b[2] - a[2]); // les motifs les plus précis d'abord ('{}-12 ans' avant '{} ans')
}
export function translateText(raw, inner = false) {
  const trimmed = raw.trim();
  if (!trimmed || !/[a-zA-ZÀ-ÿ]/.test(trimmed)) return null;
  // à l'intérieur d'une phrase, un mot isolé est sans doute un prénom ou un nom propre : on n'y touche pas
  let en = inner && !/\s/.test(trimmed) ? null : UI.get(trimmed);
  if (en == null) {
    for (const [re, rep] of PATTERNS) {
      const m = trimmed.match(re);
      if (m) { let i = 1; en = rep.replace(/\{\}/g, () => { const g = m[i++] ?? ''; return translateText(g, true) ?? g; }); break; }
    }
  }
  if (en == null) return null;
  const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
  return lead + en + tail;
}
const ATTRS = ['aria-label', 'placeholder', 'title', 'alt'];
const doneText = new WeakSet(); // textes déjà traduits : jamais deux fois ('Explorateur' → 'Explorer' → 'Explore')
const doneAttr = new WeakMap(); // élément -> { attribut: valeur déjà traduite }
const skip = el => !!el?.closest?.('[translate="no"]'); // prénoms et textes saisis par la famille
function trNode(n) {
  if (doneText.has(n) || skip(n.parentElement) || /^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName || '')) return;
  const tr = translateText(n.nodeValue); if (tr != null) n.nodeValue = tr;
  doneText.add(n);
}
export function translateDOM(root) {
  if (lang !== 'en' || !root) return;
  if (root.nodeType === 3) { trNode(root); return; }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(trNode);
  const els = [...(root.querySelectorAll?.('[aria-label],[placeholder],[title],[alt]') || [])]; if (root.getAttribute) els.unshift(root);
  els.forEach(el => {
    if (skip(el)) return;
    const seen = doneAttr.get(el) || {};
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v && seen[a] !== v) { const tr = translateText(v); if (tr != null) el.setAttribute(a, tr); seen[a] = tr ?? v; }
    }
    doneAttr.set(el, seen);
  });
}
// Traduit aussi ce qui apparaît plus tard (fenêtres, messages, cartes)
export function watchDOM(root) {
  if (lang !== 'en') return;
  new MutationObserver(muts => {
    for (const m of muts) for (const n of m.addedNodes) {
      if (n.nodeType === 1 || n.nodeType === 3) translateDOM(n);
    }
  }).observe(root, { childList: true, subtree: true });
}

// ---------- Contenu ----------
function applyStep(st, en) {
  if (!en) return;
  for (const k of ['title', 'easy', 'hard', 'fact']) if (en[k]) st[k] = en[k];
  if (st.quiz && en.q) st.quiz = { ...st.quiz, q: en.q, choices: en.choices || st.quiz.choices, explain: en.explain || st.quiz.explain };
}

export async function initLang() {
  document.documentElement.lang = lang;
  if (lang !== 'en') return;
  try { await loadEnglish(); }
  catch (err) {
    // un fichier anglais manquant ou abîmé ne doit pas bloquer l'application : on reste en français
    console.error('English unavailable, falling back to French', err);
    lang = 'fr'; UI = new Map(); PATTERNS = []; document.documentElement.lang = 'fr';
  }
}
async function loadEnglish() {
  const [data, photos, ui, misc, ...parts] = await Promise.all([
    import('./data.js'), import('./photos.js'), import('./en/ui.js'), import('./en/misc.js'),
    ...[1, 2, 3, 4, 5, 6, 7].map(i => import(`./en/places-${i}.js`)),
  ]);
  compile(ui.default);
  const P = Object.assign({}, ...parts.map(p => p.default));
  for (const p of data.PLACES) {
    const e = P[p.id]; if (!e) continue;
    for (const k of ['name', 'at', 'context', 'safety', 'hoursNote']) if (e[k]) p[k] = e[k];
    if (p.badge && e.badge) p.badge = { ...p.badge, name: e.badge };
    for (const st of p.steps) applyStep(st, e.steps?.[st.id]);
  }
  for (const st of data.GENERIC_STEPS) applyStep(st, misc.GENERIC[st.id]);
  for (const st of data.BONUS_STEPS) applyStep(st, misc.BONUS[st.id]);
  for (const [id, T] of Object.entries(data.TYPES)) {
    const e = misc.TYPES[id]; if (!e) continue;
    T.name = e.name; if (e.guide && T.guide) T.guide = { ...T.guide, name: e.guide };
    for (const k of ['titles', 'intros', 'lines']) if (e[k]) T[k] = e[k];
    if (e.final) T.final = e.final;
    if (T.themes && e.themes) T.themes.forEach((th, i) => { const x = e.themes[th.id]; if (x) T.themes[i] = { ...th, name: x.name, title: x.title, intro: x.intro, guide: { ...th.guide, name: x.guide } }; });
  }
  data.ROLES.forEach(r => Object.assign(r, misc.ROLES[r.id] || {}));
  data.LEVELS.forEach((l, i) => { if (misc.LEVELS[i]) l.name = misc.LEVELS[i]; });
  for (const [k, v] of Object.entries(misc.KIND)) if (data.KIND_LABEL[k]) data.KIND_LABEL[k].name = v;
  for (const [k, v] of Object.entries(misc.WEATHER)) if (data.WEATHER[k]) data.WEATHER[k].name = v;
  for (const k of Object.keys(data.WORDS)) data.WORDS[k] = misc.WORDS[k] || data.WORDS[k];
  const placeName = id => data.PLACES.find(p => 'q-' + p.id === id);
  const badgeText = b => {
    const pl = placeName(b.id);
    if (pl) return [pl.badge?.name || b.name, `Finish an adventure: ${pl.name}`];
    return misc.BADGES[b.id] || null;
  };
  for (const c of data.COLLECTIONS) {
    if (misc.COLLECTIONS[c.id]) c.name = misc.COLLECTIONS[c.id];
    for (const b of c.badges) { const x = badgeText(b); if (x) { b.name = x[0]; b.desc = x[1]; } }
  }
  for (const b of data.ALL_BADGES) { const x = badgeText(b); if (x) { b.name = x[0]; b.desc = x[1]; } }
  // Photothèque : titres et indices
  const ph = await import('./en/photos.js').catch(() => null);
  if (ph) {
    if (ph.DEFAULT_HINTS) photos.DEFAULT_HINTS.splice(0, photos.DEFAULT_HINTS.length, ...ph.DEFAULT_HINTS);
    for (const [k, d] of Object.entries(ph.DETAIL || {})) if (photos.STEP_DETAIL[k]) photos.STEP_DETAIL[k].hints = d;
    for (const [k, x] of Object.entries(ph.PHOTOS || {})) if (photos.PHOTOS[k]) Object.assign(photos.PHOTOS[k], x);
  }
}
export const loadDictionary = compile; // chargement direct d'un dictionnaire (tests)
