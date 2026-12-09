// Family Explorer — retour d'expérience : formulaire guidé qui prépare un e-mail pour le créateur
import { PLACES } from './data.js';
import { t, lang } from './i18n.js';
import { FEEDBACK_EMAIL } from './config.js';

import { VERSION } from './version.js';
export const APP_VERSION = VERSION;
export const feedbackReady = () => /@/.test(FEEDBACK_EMAIL);

const TYPES = [
  ['bug', '🐞 Signaler un bug'],
  ['idee', '💡 Proposer une amélioration'],
  ['question', '➕ Ajouter une question ou un savoir sur un lieu'],
  ['correction', '✏️ Corriger une information'],
  ['lieu', '📍 Proposer un nouveau lieu'],
  ['autre', '💬 Autre message'],
];
const SCREENS = ['Accueil', 'Explorer (carte)', 'Aventures prêtes à jouer', 'Création d\'une aventure', 'Aventure en cours', 'Collection (badges, savoir, album)', 'Famille et réglages', 'Carte souvenir', 'Lecture à voix haute', 'Version anglaise', 'Installation sur le téléphone', 'Autre'];
const PLACEHOLDER = {
  bug: 'Que s\'est-il passé ? Qu\'attendiez-vous ? Comment refaire le problème ?',
  idee: 'Décrivez votre idée : ce qui manque, ce qui serait plus simple ou plus amusant…',
  question: 'Votre question (avec les réponses possibles) ou le savoir à ajouter, et si possible votre source.',
  correction: 'Qu\'est-ce qui est faux, et quelle est la bonne information ? Une source aide beaucoup.',
  lieu: 'Nom du lieu, adresse ou quartier, et pourquoi il plairait aux familles.',
  autre: 'Votre message…',
};
// Champs affichés selon le type de message
const NEEDS = { bug: ['screen', 'place'], idee: ['screen', 'place'], question: ['place', 'mission'], correction: ['place', 'mission'], lieu: [], autre: [] };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[c]));
const sortedPlaces = () => [...PLACES].sort((a, b) => a.name.localeCompare(b.name, lang));

export function feedbackForm() {
  return `
  <h2>💬 ${t('Votre avis compte')}</h2>
  <p class="small muted">${t('Un bug, une idée, une question à ajouter ? Le formulaire prépare un e-mail pour le créateur de l\'application : vous le relisez puis l\'envoyez depuis votre messagerie.')}</p>
  <div class="field"><label for="fb-type">${t('Votre message concerne')}</label>
    <select id="fb-type" class="input">${TYPES.map(([v, l]) => `<option value="${v}">${esc(t(l))}</option>`).join('')}</select></div>
  <div class="field" data-fb="screen"><label for="fb-screen">${t('Écran concerné')}</label>
    <select id="fb-screen" class="input">${SCREENS.map(s => `<option>${esc(t(s))}</option>`).join('')}</select></div>
  <div class="field" data-fb="place"><label for="fb-place">${t('Lieu')}</label>
    <select id="fb-place" class="input"><option value="">${t('Aucun lieu en particulier')}</option>${sortedPlaces().map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div>
  <div class="field" data-fb="mission"><label for="fb-mission">${t('Mission')}</label>
    <select id="fb-mission" class="input"></select></div>
  <div class="field"><label for="fb-text">${t('Votre message')}</label>
    <textarea id="fb-text" class="input" rows="5" maxlength="1500"></textarea></div>
  <div class="field"><label for="fb-name">${t('Votre prénom (facultatif)')}</label>
    <input id="fb-name" class="input" autocomplete="given-name" maxlength="40"></div>
  <button class="btn big block" id="fb-mail">✉️ ${t('Préparer l\'e-mail')}</button>
  <button class="btn ghost block" id="fb-copy">📋 ${t('Copier le message')}</button>
  <button class="btn ghost block" id="fb-cancel">${t('Annuler')}</button>
  <p class="small muted center">${t('Destinataire')} : ${esc(FEEDBACK_EMAIL)}</p>`;
}

export function bindFeedback(modal, { toast, close }) {
  const $ = s => modal.querySelector(s);
  const fillMissions = () => {
    const p = PLACES.find(x => x.id === $('#fb-place').value);
    const first = $('#fb-type').value === 'question' ? t('— Nouvelle question ou nouveau savoir —') : t('— Aucune mission en particulier —');
    $('#fb-mission').innerHTML = `<option value="">${esc(first)}</option>` + (p ? p.steps.map(s => `<option value="${s.id}">${esc(s.title)}</option>`).join('') : '');
    $('#fb-mission').disabled = !p;
  };
  const refresh = () => {
    const type = $('#fb-type').value;
    modal.querySelectorAll('[data-fb]').forEach(el => { el.hidden = !NEEDS[type].includes(el.dataset.fb); });
    $('#fb-text').placeholder = t(PLACEHOLDER[type]);
    fillMissions();
  };
  $('#fb-type').onchange = refresh;
  $('#fb-place').onchange = fillMissions;
  refresh();

  const build = () => {
    const type = $('#fb-type').value;
    const text = $('#fb-text').value.trim();
    if (!text) { toast(t('Écrivez votre message avant d\'envoyer 🙂')); $('#fb-text').focus(); return null; }
    const typeLabel = $('#fb-type').selectedOptions[0].textContent;
    const p = PLACES.find(x => x.id === $('#fb-place').value);
    const st = p?.steps.find(s => s.id === $('#fb-mission').value);
    const lines = [`${t('Type')} : ${typeLabel}`];
    if (NEEDS[type].includes('screen')) lines.push(`${t('Écran')} : ${$('#fb-screen').value}`);
    if (p && NEEDS[type].includes('place')) lines.push(`${t('Lieu')} : ${p.name} (${p.id})`);
    if (p && NEEDS[type].includes('mission')) lines.push(`${t('Mission')} : ${st ? `${st.title} (${st.id})` : $('#fb-mission').selectedOptions[0]?.textContent || '—'}`);
    const name = $('#fb-name').value.trim();
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const body = [
      ...lines, '', text, '',
      ...(name ? [`— ${name}`, ''] : []),
      '----',
      `Family Explorer ${APP_VERSION} · ${lang.toUpperCase()} · ${standalone ? t('application installée') : t('navigateur')}`,
      `${new Date().toLocaleString(lang === 'en' ? 'en-GB' : 'fr-FR')} · ${navigator.userAgent}`,
    ].join('\n');
    const short = text.replace(/\s+/g, ' ').slice(0, 50);
    const subject = `[Family Explorer] ${typeLabel.replace(/^\S+\s/, '')}${p ? ' · ' + p.name : ''} : ${short}`;
    return { subject, body };
  };
  $('#fb-mail').onclick = async () => {
    const m = build(); if (!m) return;
    const enc = x => encodeURIComponent(x.replace(/\r?\n/g, '\r\n'));
    let url = `mailto:${FEEDBACK_EMAIL}?subject=${enc(m.subject)}&body=${enc(m.body)}`;
    if (url.length > 1800) {
      // message trop long pour certaines messageries : on le copie, et l'e-mail invite à le coller
      try { await navigator.clipboard.writeText(m.body); } catch { /* copie impossible */ }
      url = `mailto:${FEEDBACK_EMAIL}?subject=${enc(m.subject)}&body=${enc(t('(Votre message a été copié : collez-le ici.)'))}`;
      toast(t('Message long : il a été copié. Collez-le dans l’e-mail qui s’ouvre.'), 6000);
    } else setTimeout(() => toast(t('Votre messagerie s\'ouvre. Si rien ne se passe, utilisez « Copier le message ».'), 4500), 400);
    location.href = url;
  };
  $('#fb-copy').onclick = async () => {
    const m = build(); if (!m) return;
    const full = `${t('À')} : ${FEEDBACK_EMAIL}\n${t('Objet')} : ${m.subject}\n\n${m.body}`;
    try { await navigator.clipboard.writeText(full); toast(t('Message copié : collez-le dans un nouvel e-mail.'), 4500); }
    catch { toast(t('Copie impossible : sélectionnez le texte à la main.')); }
  };
  $('#fb-cancel').onclick = close;
}
