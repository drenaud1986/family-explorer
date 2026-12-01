// Family Explorer — infos pratiques par lieu (poussette, toilettes, point d'eau, ombre, aire de jeux)
// Valeurs indicatives : null = non vérifié. Les familles peuvent signaler une erreur avec « Donner mon avis ».
// poussette : 'oui' | 'difficile' | 'non' ; ombre : 'beaucoup' | 'un peu' | 'peu' ; abri = lieu couvert
import { t } from './i18n.js';

const P = (poussette, wc, eau, ombre, jeux, note) => ({ poussette, wc, eau, ombre, jeux, note });
export const PRACTICAL = {
  'vieil-antibes': P('difficile', null, null, 'un peu', false, 'Ruelles pavées et quelques marches.'),
  'fort-carre': P('non', null, null, 'peu', false, 'Montée en pente et escaliers dans le fort.'),
  'port-vauban': P('oui', null, null, 'peu', false, 'Quais plats, mais sans barrière.'),
  exflora: P('oui', null, null, 'un peu', null, 'Grandes allées.'),
  pinede: P('oui', null, null, 'beaucoup', null, 'Allées plates sous les pins.'),
  garoupe: P('difficile', null, null, 'peu', false, 'Accès par une route en montée.'),
  marche: P('oui', null, null, 'beaucoup', false, 'Halle couverte, très fréquentée le matin.'),
  remparts: P('oui', null, null, 'peu', false, 'Promenade plate le long de la mer.'),
  picasso: P('difficile', true, null, 'beaucoup', false, 'Musée sur plusieurs niveaux.'),
  archeo: P('difficile', true, null, 'beaucoup', false, 'Musée dans un bastion.'),
  eilenroc: P('difficile', null, null, 'un peu', false, 'Allées en gravier.'),
  'juan-plage': P('difficile', null, null, 'peu', false, 'Plage de sable : poussette jusqu’à la promenade.'),
  thuret: P('difficile', null, null, 'beaucoup', false, 'Allées en terre et gravier.'),
  brague: P('non', false, false, 'beaucoup', false, 'Sentiers de forêt : porte-bébé conseillé.'),
  salis: P('difficile', null, null, 'peu', false, 'Plage : poussette jusqu’à la promenade.'),
  peynet: P('difficile', true, null, 'beaucoup', false, 'Petit musée sur plusieurs niveaux.'),
  jazz: P('oui', null, null, 'beaucoup', null, 'Trottoir large le long de la Pinède.'),
  gravette: P('difficile', null, null, 'peu', false, 'Petite plage de sable sous les remparts.'),
  'bastion-jaume': P('oui', null, null, 'peu', false, 'Terrasse plate au bord du quai.'),
  bernardin: P('difficile', null, null, 'beaucoup', false, 'Ruelles pavées de la vieille ville.'),
  'bois-garoupe': P('non', false, false, 'beaucoup', false, 'Chemins de forêt en pente.'),
  posidonia: P('difficile', true, null, 'beaucoup', false, 'Espace d’exposition couvert.'),
  'street-art': P('oui', null, null, 'un peu', false, 'Fresques dans plusieurs rues.'),
  tirepoil: P('non', false, false, 'peu', false, 'Sentier rocheux avec marches : porte-bébé uniquement.'),
  calvaire: P('non', false, false, 'un peu', false, 'Chemin de pierre en montée raide.'),
  vaugrenier: P('difficile', null, null, 'beaucoup', null, 'Chemins de terre autour de l’étang.'),
  'place-nationale': P('oui', null, null, 'beaucoup', null, 'Place piétonne plate.'),
  cathedrale: P('difficile', null, null, 'beaucoup', false, 'Marches à l’entrée.'),
  martyrs: P('oui', null, null, 'un peu', false, 'Place plate du centre-ville.'),
  'de-gaulle': P('oui', null, null, 'un peu', false, 'Grande place plate.'),
  albert1: P('oui', null, null, 'beaucoup', null, 'Square ombragé.'),
  ponteil: P('difficile', null, null, 'un peu', false, 'Plage : promenade plate et ombragée au-dessus.'),
  ondes: P('difficile', null, null, 'peu', false, 'Plage de sable.'),
  ilette: P('difficile', false, false, 'peu', false, 'Point de vue rocheux.'),
  gallice: P('oui', null, null, 'peu', false, 'Quais plats, sans barrière.'),
  'palais-congres': P('oui', true, null, 'peu', null, 'Office de tourisme sur place.'),
  'saint-jean': P('difficile', false, false, 'peu', false, 'Bord de route : trottoir étroit.'),
  school: P('difficile', null, null, 'un peu', false, 'Jardin de l’ancienne école.'),
  cerutti: P('oui', null, null, 'un peu', null, 'Petit square de quartier.'),
  semboules: P('oui', true, null, 'un peu', true, 'Toilettes sèches et château en bois.'),
  estagnol: P('oui', null, null, 'un peu', null, 'Parc de quartier.'),
  combes: P('oui', null, null, null, true, 'Aire de jeux de quartier.'),
  fontonne: P('oui', null, null, null, null, 'Square de quartier.'),
  bouillides: P('difficile', null, null, 'beaucoup', true, 'Aire de jeux et sentiers en terre.'),
};
export const practical = id => PRACTICAL[id] || P(null, null, null, null, null, '');
export const strollerOK = id => practical(id).poussette === 'oui'; // filtre : lieux faciles en poussette
export const hasWC = id => practical(id).wc === true;
export const hasPlay = id => practical(id).jeux === true;

const val = v => v === true ? ['ok', t('oui')] : v === false ? ['no', t('non')] : ['unk', t('à vérifier')];
export function practicalHtml(id) {
  const p = practical(id);
  const pous = p.poussette === 'oui' ? ['ok', t('oui')] : p.poussette === 'difficile' ? ['mid', t('avec difficulté')] : p.poussette === 'non' ? ['no', t('non')] : ['unk', t('à vérifier')];
  const ombre = p.ombre === 'beaucoup' ? ['ok', t('beaucoup')] : p.ombre === 'un peu' ? ['mid', t('un peu')] : p.ombre === 'peu' ? ['no', t('peu')] : ['unk', t('à vérifier')];
  const items = [['👶', t('Poussette'), pous], ['🚻', t('Toilettes'), val(p.wc)], ['🚰', t('Point d’eau'), val(p.eau)], ['🌳', t('Ombre'), ombre], ['🛝', t('Aire de jeux'), val(p.jeux)]];
  return `<div class="practical">
    <h3>${t('Infos pratiques')}</h3>
    <div class="practical-grid">${items.map(([e, l, [c, v]]) => `<div class="pr ${c}"><span class="pr-e" aria-hidden="true">${e}</span><span class="pr-l">${l}</span><b>${v}</b></div>`).join('')}</div>
    ${p.note ? `<p class="small">${t(p.note)}</p>` : ''}
    <p class="small muted">${t('Infos indicatives. Une erreur ? Signalez-la dans Famille › Donner mon avis.')}</p>
  </div>`;
}
export function practicalMini(id) {
  const p = practical(id);
  return [p.poussette === 'oui' ? '👶' : '', p.wc ? '🚻' : '', p.jeux ? '🛝' : '', p.ombre === 'beaucoup' ? '🌳' : ''].filter(Boolean).join(' ');
}
