// Family Explorer — aventures d'événements : elles apparaissent aux bonnes dates (mois, jour) et donnent un badge exceptionnel
import { lang } from './i18n.js';

const Q = (id, types, title, easy, hard, q, choices, explain) => ({ id, kind: 'quiz', types, title, easy, hard, quiz: { q, choices, answer: 0, explain } });

const FR = [
  {
    id: 'jazz', emoji: '🎷', name: 'Jazz à Juan', when: 'en juillet', from: [7, 1], to: [7, 31], place: 'jazz', type: 'challenge', badge: 'x-jazz', guide: { name: 'Pistou le musicien', emoji: '🦊' },
    title: 'Le grand concert sous les pins',
    intro: 'Le festival Jazz à Juan commence ! Les musiciens ont perdu leur partition {at}. Retrouvez les notes du code secret avant le concert du soir.',
    steps: [
      { id: 'ev-jazz-orchestre', kind: 'challenge', types: ['challenge', 'imaginary'], title: 'L’orchestre de la famille', coop: true, timer: 60,
        easy: 'Chacun choisit un instrument et le mime : tambour, trompette, piano… Jouez ensemble pendant une minute !', hard: 'Inventez un morceau en trois parties : un début doux, un solo pour chacun, puis un grand final tous ensemble.' },
      { id: 'ev-jazz-affiche', kind: 'observe', types: ['detective', 'photo'], title: 'L’affiche du festival',
        easy: 'Cherche une affiche ou une banderole du festival Jazz à Juan.', hard: 'Trouve une affiche du festival : quelles dates, et quel musicien aimerais-tu écouter ?',
        fact: 'Créé en 1960, Jazz à Juan est l’un des plus anciens festivals de jazz d’Europe. Les concerts ont lieu le soir, dans la Pinède.' },
      Q('ev-jazz-instrument', ['detective', 'challenge'], 'L’instrument mystère', 'Sur l’une des sculptures de la Pinède, on reconnaît un instrument célèbre du jazz.', 'Cet instrument en cuivre, à clés, a été inventé par un Belge au XIXe siècle.',
        'Quel instrument est le symbole de la Pinède ?', ['Le saxophone', 'La harpe', 'Le tambourin'],
        'Le saxophone, inventé par Adolphe Sax vers 1840 : une sculpture-saxophone de Sosno rappelle le festival dans la Pinède.'),
    ],
  },
  {
    id: 'coulheures', emoji: '🎨', name: 'Coul’Heures d’Automne', when: 'en octobre', from: [10, 1], to: [10, 31], place: 'street-art', type: 'photo', badge: 'x-coulheures', guide: { name: 'Pistou le reporter', emoji: '🦊' },
    title: 'Les reporters du festival des murs',
    intro: 'C’est le festival Coul’Heures d’Automne : de nouvelles fresques apparaissent {at}. Le journal de Pistou cherche des reporters pour les photographier !',
    steps: [
      { id: 'ev-ch-nouvelle', kind: 'photo', types: ['photo', 'detective'], title: 'La fresque la plus récente',
        easy: 'Trouve une fresque qui a l’air toute neuve et photographie-la.', hard: 'Trouve la fresque la plus récente et photographie un détail que l’artiste a caché.',
        fact: 'Depuis 2020, le festival Coul’Heures d’Automne a fait naître plus de 50 fresques à Antibes : un vrai musée à ciel ouvert.' },
      { id: 'ev-ch-signature', kind: 'observe', types: ['detective', 'treasure'], title: 'La signature de l’artiste',
        easy: 'Les artistes signent souvent leur fresque. Trouve une signature !', hard: 'Trouve trois signatures d’artistes différents : laquelle est la plus difficile à lire ?' },
      { id: 'ev-ch-palette', kind: 'imagine', types: ['imaginary', 'photo'], title: 'Ma fresque d’automne',
        easy: 'Si tu peignais un mur pour l’automne, quelles couleurs choisirais-tu ?', hard: 'Imagine la fresque d’automne de ta famille : son titre, ses couleurs et son message pour la ville.' },
    ],
  },
  {
    id: 'printanieres', emoji: '🌼', name: 'Printanières d’Estagnol', when: 'en mai', from: [5, 1], to: [5, 31], place: 'estagnol', type: 'nature', badge: 'x-printanieres', guide: { name: 'Pistou le jardinier', emoji: '🦊' },
    title: 'La fête du printemps',
    intro: 'C’est le mois des Printanières d’Estagnol ! Les fleurs et les petites bêtes se réveillent {at}. Pistou a besoin de vous pour l’inventaire du printemps.',
    steps: [
      { id: 'ev-pr-bouquet', kind: 'observe', types: ['nature', 'photo'], title: 'Le bouquet du printemps',
        easy: 'Trouve des fleurs de trois couleurs différentes… sans les cueillir !', hard: 'Trouve cinq fleurs différentes et classe-les de la plus petite à la plus grande.',
        fact: 'Au printemps, les abeilles et les papillons butinent les fleurs : en transportant le pollen, ils aident les plantes à faire des fruits et des graines.' },
      { id: 'ev-pr-butineurs', kind: 'count', types: ['nature', 'challenge'], title: 'Les butineurs', timer: 60,
        easy: 'Pendant une minute, compte les abeilles et les papillons que tu vois.', hard: 'Pendant une minute, compte les abeilles d’un côté et les papillons de l’autre. Qui gagne ?' },
      { id: 'ev-pr-chant', kind: 'challenge', types: ['nature', 'imaginary'], title: 'Le concert des oiseaux',
        easy: 'Fermez les yeux 30 secondes : combien d’oiseaux différents entendez-vous ?', hard: 'Écoutez les oiseaux, puis imitez chacun un chant différent : les autres devinent lequel.', timer: 30 },
    ],
  },
  {
    id: 'noel', emoji: '🎄', name: 'Noël à Antibes', when: 'en décembre', from: [12, 1], to: [12, 31], place: 'place-nationale', type: 'imaginary', badge: 'x-noel', guide: { name: 'Pistou le lutin', emoji: '🦊' },
    title: 'Les lutins de la place Nationale',
    intro: 'Les lutins du Père Noël ont semé des lettres magiques {at}. Retrouvez-les toutes pour que le traîneau puisse décoller le soir de Noël !',
    steps: [
      { id: 'ev-noel-lumieres', kind: 'count', types: ['detective', 'challenge'], title: 'Les lumières de Noël',
        easy: 'Compte les décorations lumineuses que tu vois autour de la place.', hard: 'Compte les étoiles, les sapins et les guirlandes séparément. Quelle décoration gagne ?' },
      { id: 'ev-noel-vitrine', kind: 'photo', types: ['photo', 'imaginary'], title: 'La plus belle vitrine',
        easy: 'Photographie la vitrine de Noël que tu préfères.', hard: 'Photographie une vitrine de Noël et invente l’histoire qu’elle raconte.' },
      Q('ev-noel-santons', ['detective', 'imaginary'], 'Les petits saints de Provence', 'En Provence, on installe pour Noël de petites figurines dans la crèche.', 'Ces figurines en argile peinte représentent les habitants d’un village provençal.',
        'Comment s’appellent les figurines de la crèche provençale ?', ['Les santons', 'Les lutins', 'Les galets'],
        'Les santons, « petits saints » en provençal, sont des figurines en argile : boulanger, pêcheur, berger… tout un village autour de la crèche.'),
    ],
  },
];

const EN = {
  jazz: { guide: 'Pistou the musician', name: 'Jazz à Juan', when: 'in July', title: 'The big concert under the pines',
    intro: 'The Jazz à Juan festival is starting! The musicians have lost their score {at}. Find the notes of the secret code before the evening concert.',
    steps: {
      'ev-jazz-orchestre': { title: 'The family orchestra', easy: 'Everyone picks an instrument and mimes it: drum, trumpet, piano… Play together for one minute!', hard: 'Invent a three-part piece: a soft start, a solo for each player, then a grand finale all together.' },
      'ev-jazz-affiche': { title: 'The festival poster', easy: 'Look for a poster or banner for the Jazz à Juan festival.', hard: 'Find a festival poster: which dates, and which musician would you like to hear?', fact: 'Created in 1960, Jazz à Juan is one of the oldest jazz festivals in Europe. The concerts take place in the evening, in the Pinède.' },
      'ev-jazz-instrument': { title: 'The mystery instrument', easy: 'On one of the sculptures in the Pinède you can recognise a famous jazz instrument.', hard: 'This brass instrument with keys was invented by a Belgian in the 19th century.', q: 'Which instrument is the symbol of the Pinède?', choices: ['The saxophone', 'The harp', 'The tambourine'], explain: 'The saxophone, invented by Adolphe Sax around 1840: a saxophone sculpture by Sosno recalls the festival in the Pinède.' },
    } },
  coulheures: { guide: 'Pistou the reporter', name: 'Coul’Heures d’Automne', when: 'in October', title: 'The reporters of the wall festival',
    intro: 'It’s the Coul’Heures d’Automne festival: new murals are appearing {at}. Pistou’s newspaper is looking for reporters to photograph them!',
    steps: {
      'ev-ch-nouvelle': { title: 'The newest mural', easy: 'Find a mural that looks brand new and photograph it.', hard: 'Find the newest mural and photograph a detail the artist has hidden.', fact: 'Since 2020, the Coul’Heures d’Automne festival has created more than 50 murals in Antibes: a real open-air museum.' },
      'ev-ch-signature': { title: 'The artist’s signature', easy: 'Artists often sign their murals. Find a signature!', hard: 'Find three signatures by different artists: which is the hardest to read?' },
      'ev-ch-palette': { title: 'My autumn mural', easy: 'If you painted a wall for autumn, which colours would you choose?', hard: 'Imagine your family’s autumn mural: its title, its colours and its message for the town.' },
    } },
  printanieres: { guide: 'Pistou the gardener', name: 'Printanières d’Estagnol', when: 'in May', title: 'The spring festival',
    intro: 'It’s the month of the Printanières d’Estagnol! Flowers and little creatures are waking up {at}. Pistou needs you for the spring inventory.',
    steps: {
      'ev-pr-bouquet': { title: 'The spring bouquet', easy: 'Find flowers of three different colours… without picking them!', hard: 'Find five different flowers and rank them from smallest to biggest.', fact: 'In spring, bees and butterflies visit flowers: by carrying pollen, they help plants make fruit and seeds.' },
      'ev-pr-butineurs': { title: 'The pollinators', easy: 'For one minute, count the bees and butterflies you can see.', hard: 'For one minute, count the bees on one side and the butterflies on the other. Which wins?' },
      'ev-pr-chant': { title: 'The bird concert', easy: 'Close your eyes for 30 seconds: how many different birds can you hear?', hard: 'Listen to the birds, then each copy a different song: the others guess which one.' },
    } },
  noel: { guide: 'Pistou the elf', name: 'Christmas in Antibes', when: 'in December', title: 'The elves of the Place Nationale',
    intro: 'Father Christmas’s elves have scattered magic letters {at}. Find them all so the sleigh can take off on Christmas Eve!',
    steps: {
      'ev-noel-lumieres': { title: 'Christmas lights', easy: 'Count the light decorations you can see around the square.', hard: 'Count the stars, the trees and the garlands separately. Which decoration wins?' },
      'ev-noel-vitrine': { title: 'The finest shop window', easy: 'Photograph your favourite Christmas shop window.', hard: 'Photograph a Christmas shop window and invent the story it tells.' },
      'ev-noel-santons': { title: 'The little saints of Provence', easy: 'In Provence, little figurines are placed in the nativity scene at Christmas.', hard: 'These painted clay figurines show the people of a Provençal village.', q: 'What are the figurines of the Provençal nativity scene called?', choices: ['Santons', 'Elves', 'Pebbles'], explain: 'Santons, “little saints” in Provençal, are clay figurines: baker, fisherman, shepherd… a whole village around the nativity scene.' },
    } },
};

function localise(ev) {
  if (lang !== 'en' || !EN[ev.id]) return ev;
  const e = EN[ev.id];
  return { ...ev, guide: ev.guide && e.guide ? { ...ev.guide, name: e.guide } : ev.guide, name: e.name, when: e.when, title: e.title, intro: e.intro,
    steps: ev.steps.map(s => { const x = e.steps[s.id] || {}; return { ...s, title: x.title || s.title, easy: x.easy || s.easy, hard: x.hard || s.hard, fact: x.fact || s.fact, quiz: s.quiz && x.q ? { ...s.quiz, q: x.q, choices: x.choices, explain: x.explain } : s.quiz }; }) };
}
export const EVENTS = FR;
export const eventById = id => { const ev = FR.find(e => e.id === id); return ev ? localise(ev) : null; };

const md = d => (d.getMonth() + 1) * 100 + d.getDate();
const inRange = (ev, d) => { const v = md(d), a = ev.from[0] * 100 + ev.from[1], b = ev.to[0] * 100 + ev.to[1]; return a <= b ? v >= a && v <= b : v >= a || v <= b; };
export const activeEvents = (d = new Date()) => FR.filter(ev => inRange(ev, d)).map(localise);
// Prochains événements (dans l'ordre du calendrier, à partir d'aujourd'hui)
export function upcomingEvents(d = new Date(), n = 3) {
  const v = md(d);
  return FR.filter(ev => !inRange(ev, d))
    .map(ev => { const a = ev.from[0] * 100 + ev.from[1]; return { ev, k: a >= v ? a : a + 1300 }; })
    .sort((x, y) => x.k - y.k).slice(0, n).map(x => localise(x.ev));
}
