// Family Explorer — contenu : lieux d'Antibes / Juan-les-Pins, missions, types d'aventures, badges.
import { MORE_PLACES, MORE_PLACE_STEPS, FACTS, MORE_BADGES } from './data-antibes2.js';
import { NEW_PLACES, MERGE_STEPS, RENAMES, MOVES, REMOVED_STEPS, REMOVED_PLACES } from './data-antibes3.js';
import { EXTRA_PLACES, EXTRA_PLACE_STEPS, EXTRA_GENERIC_STEPS, EXTRA_BONUS_STEPS, EXTRA_STORIES, EXTRA_THEMES } from './data-extra.js';
import { PLACE_CONTEXT, DETAIL_STEPS, REPLAY_BADGES, EVENT_BADGES } from './data-antibes4.js';
import { SMALL_STEPS } from './data-antibes5.js';

// Types d'aventure : treasure, detective, nature, photo, challenge, imaginary.
// Une mission : { id, kind, types, title, easy, hard, quiz?, fact?, wx?, dry?, coop?, timer? }
//   kind : observe | photo | quiz | count | challenge | imagine

export const TYPES = {
  treasure: {
    name: 'Chasse au trésor', emoji: '🗝️', color: '#E0A21B',
    guide: { name: 'Capitaine Barbe-Sel', emoji: '🏴‍☠️' },
    titles: ['Le mystère du vieux parchemin', 'Le trésor du navigateur oublié', 'La carte aux indices', 'Le coffre de {place}'],
    intros: [
      "Une lettre ancienne a été retrouvée {at}. Elle contient les indices permettant de retrouver le trésor d'un ancien navigateur.",
      "Un vieux marin a caché un coffre {at} il y a très longtemps. Sa carte est déchirée : à vous de reconstituer le chemin !",
    ],
    lines: ['Ouvrez grand les yeux, moussaillons !', 'Le trésor n\'est plus très loin…', 'Mille sabords, quelle équipe !', 'Une lettre de plus pour le code secret !'],
    final: 'Le trésor',
  },
  detective: {
    name: 'Enquête de détective', emoji: '🔎', color: '#6C5CE7',
    guide: { name: 'Pistou le détective', emoji: '🦊' },
    titles: ["L'affaire de {place}", 'La disparition du chat Pistache', 'Le secret du monument', 'Qui a volé la cloche ?'],
    intros: [
      "Quelque chose de mystérieux s'est passé {at}. Personne n'a rien vu… sauf peut-être vous ! Réunissez les indices pour résoudre l'affaire.",
      "Pistache, le chat le plus célèbre d'Antibes, a disparu {at}. Il a laissé derrière lui une piste d'indices.",
    ],
    lines: ['Un bon détective remarque tout.', 'Notez bien chaque détail…', 'L\'enquête avance !', 'Excellent travail, agents !'],
    final: 'La solution',
  },
  nature: {
    name: 'Explorateur de la nature', emoji: '🌿', color: '#3E9B5A',
    guide: { name: 'Pistou le naturaliste', emoji: '🦊' },
    titles: ['Les botanistes secrets', 'Le carnet du naturaliste', 'La mission des petites bêtes', 'Les gardiens de {place}'],
    intros: [
      "Pistou a perdu les pages de son carnet de naturaliste {at}. Chaque observation vous aidera à le reconstituer.",
      "Les plantes et les animaux {at} ont des secrets. Saurez-vous les découvrir sans rien abîmer ?",
    ],
    lines: ['Regardez, écoutez, sentez…', 'La nature adore les observateurs patients.', 'Votre carnet se remplit !', 'Bravo, jeunes naturalistes !'],
    final: 'Le carnet complet',
  },
  photo: {
    name: 'Défi photo', emoji: '📸', color: '#E0603A',
    guide: { name: 'Pistou le reporter', emoji: '🦊' },
    titles: ['Reportage à {place}', "L'œil du photographe", 'Le grand safari photo'],
    intros: [
      "Le journal d'Antibes cherche des reporters ! Votre mission : rapporter les plus belles images {at}.",
      "Pistou prépare une exposition secrète. Il a besoin de vos photos prises {at}.",
    ],
    lines: ['Cadrez bien !', 'Cherchez l\'angle original…', 'Superbe cliché !', 'L\'exposition prend forme !'],
    final: "L'exposition",
  },
  challenge: {
    name: 'Défis et challenges', emoji: '⚡', color: '#0E6E8C',
    guide: { name: 'Pistou le coach', emoji: '🦊' },
    titles: ['Les jeux de {place}', 'Défis en folie', 'Le parcours des champions'],
    intros: [
      "Pistou a préparé une série de défis {at}. Rires garantis, médaille à la clé !",
      "Bienvenue aux jeux olympiques de la famille ! Les épreuves se déroulent {at}.",
    ],
    lines: ['Prêts ? Partez !', 'On s\'entraide, c\'est la règle !', 'Quelle énergie !', 'Champions !'],
    final: 'La médaille',
  },
  imaginary: {
    name: 'Aventure imaginaire', emoji: '🎭', color: '#C0397B',
    themes: [
      { id: 'pirate', name: 'Pirates', guide: { name: 'Capitaine Barbe-Sel', emoji: '🏴‍☠️' },
        title: 'Les pirates de {place}', intro: "Vous êtes l'équipage du Capitaine Barbe-Sel ! Votre navire a accosté {at}. Il faut retrouver la boussole magique avant la marée." },
      { id: 'archeo', name: 'Archéologues', guide: { name: 'Pistou l\'archéologue', emoji: '🦊' },
        title: 'Les archéologues du temps perdu', intro: "Des archéologues pensent qu'un objet de l'antique Antipolis est caché {at}. Vous êtes leur équipe de fouille !" },
      { id: 'chevalier', name: 'Chevaliers', guide: { name: 'Pistou le chevalier', emoji: '🦊' },
        title: 'La quête des chevaliers', intro: "Le royaume a besoin de chevaliers courageux. Votre quête commence {at}." },
      { id: 'agent', name: 'Agents secrets', guide: { name: 'Pistou, agent secret', emoji: '🦊' },
        title: 'Opération {place}', intro: "Message codé reçu : une mission top secrète vous attend {at}. Restez discrets !" },
      { id: 'temps', name: 'Voyageurs du temps', guide: { name: 'Pistou, voyageur du temps', emoji: '🦊' },
        title: 'Les explorateurs temporels', intro: "La machine à voyager dans le temps de Pistou s'est posée {at}. Il faut retrouver ses pièces éparpillées à travers les siècles !" },
    ],
    lines: ['Entrez dans l\'histoire !', 'Votre imagination est votre super-pouvoir.', 'L\'aventure continue…', 'Héros légendaires !'],
    final: 'Le grand final',
  },
};

// Mots-codes : une lettre par mission (3, 4, 5 ou 7 missions)
export const WORDS = {
  treasure: { 3: ['ILE', 'ROI', 'CAP'], 4: ['CLEF', 'PORT', 'NORD', 'CAPE'], 5: ['PERLE', 'ANCRE', 'CARTE', 'RUBIS', 'PHARE'], 7: ['GALIONS', 'PIRATES', 'DOUBLON'] },
  detective: { 3: ['VOL', 'CLE', 'NEZ'], 4: ['CODE', 'MAIN', 'CHAT'], 5: ['LOUPE', 'PISTE', 'ALIBI'], 7: ['SECRETS', 'ENQUETE', 'MYSTERE'] },
  nature: { 3: ['PIN', 'NID', 'LYS'], 4: ['ROSE', 'THYM', 'PINS'], 5: ['CHENE', 'FLEUR', 'LILAS'], 7: ['ABEILLE', 'LAVANDE', 'MIMOSAS'] },
  photo: { 3: ['VUE', 'ART'], 4: ['ZOOM', 'OEIL', 'CLIC'], 5: ['FLASH', 'IMAGE', 'PHOTO'], 7: ['PAYSAGE', 'SOURIRE'] },
  challenge: { 3: ['TOP', 'OUI', 'BIS'], 4: ['FORT', 'JEUX', 'SAUT'], 5: ['BRAVO', 'YOUPI', 'SUPER'], 7: ['EXPLOIT', 'TROPHEE'] },
  imaginary: { 3: ['ILE', 'FEE'], 4: ['REVE', 'JOIE', 'RIRE'], 5: ['MAGIE', 'REVES', 'CONTE'], 7: ['FAMILLE', 'MYSTERE'] },
};

export const ROLES = [
  { id: 'detective', name: 'Détective', emoji: '🔎', job: 'trouve les indices' },
  { id: 'photographe', name: 'Photographe', emoji: '📸', job: 'immortalise les découvertes' },
  { id: 'cryptographe', name: 'Cryptographe', emoji: '🧩', job: 'résout les énigmes' },
  { id: 'navigateur', name: 'Navigateur', emoji: '🧭', job: 'choisit le chemin' },
  { id: 'gardien', name: 'Gardien du temps', emoji: '⏱️', job: 'surveille le temps et la sécurité' },
];

const ALL = ['treasure', 'detective', 'nature', 'photo', 'challenge', 'imaginary'];

export const PLACES = [
  {
    id: 'vieil-antibes', name: 'Vieil Antibes', emoji: '🏰', area: 'Antibes', lat: 43.5812944, lng: 7.1269512,
    at: 'dans une ruelle du Vieil Antibes', hours: 'always', tags: ['histoire', 'quartier'], priority: 1,
    safety: 'Ruelles parfois ouvertes aux voitures de livraison : restez groupés.',
    badge: { id: 'q-vieil-antibes', name: 'Explorateur du Vieil Antibes', emoji: '🏰' },
    steps: [
      { id: 'va-porte', kind: 'photo', types: ['treasure', 'detective', 'photo', 'imaginary'], title: 'La porte oubliée',
        easy: 'Trouve une porte en bois qui a l\'air très, très vieille. Photographie-la !',
        hard: 'Trouve une porte qui semble avoir plusieurs siècles et photographie son détail le plus étrange (heurtoir, serrure, clous, gravure).' },
      { id: 'va-blason', kind: 'quiz', types: ['treasure', 'detective', 'imaginary'], title: 'Le symbole secret',
        easy: 'Repère un blason, un symbole ou une date gravée sur un mur.',
        hard: 'Repère un blason ou une date gravée. Note la date la plus ancienne que tu trouves.',
        quiz: { q: 'À ton avis, à quoi servait un blason ?', choices: ['À montrer à quelle famille ou quelle ville appartenait un lieu', 'À décorer pour Noël', 'À indiquer la météo'], answer: 0,
          explain: 'Un blason, c\'est comme une carte d\'identité dessinée : il montre une famille, une ville ou un métier.' } },
      { id: 'va-ruelle', kind: 'challenge', types: ['challenge', 'treasure', 'imaginary'], title: 'Le passage étroit',
        easy: 'Trouvez la ruelle la plus étroite. Pouvez-vous toucher les deux murs en tendant les bras ?',
        hard: 'Trouvez la ruelle la plus étroite et mesurez sa largeur en pas de géant, puis en pas de fourmi.' },
      { id: 'va-antipolis', kind: 'quiz', types: ['detective', 'treasure', 'imaginary', 'nature', 'photo', 'challenge'], title: 'Le nom ancien',
        easy: 'Il y a plus de 2 000 ans, des Grecs ont fondé une ville ici. Ils l\'appelaient Antipolis.',
        hard: 'Antibes vient du grec Antipolis. Observe la baie : de quel côté se trouve Nice ?',
        quiz: { q: 'Que veut dire « Antipolis » ?', choices: ['La ville d\'en face', 'La ville des chats', 'La ville du soleil'], answer: 0,
          explain: 'Antipolis, c\'est « la ville d\'en face » : en face de Nice, de l\'autre côté de la baie des Anges.' } },
      { id: 'va-volets', kind: 'photo', types: ['photo', 'nature'], title: 'Volets et fleurs',
        easy: 'Photographie une fenêtre fleurie ou des volets colorés.',
        hard: 'Trouve trois couleurs de volets différentes dans la même rue et photographie ta préférée.' },
      { id: 'va-sculpture', kind: 'photo', types: ['detective', 'photo', 'treasure'], title: "L'œil du détective",
        easy: 'Trouve un visage ou un animal sculpté sur un mur ou une fontaine.',
        hard: 'Observe une sculpture et trouve un détail que les autres passants ne remarquent pas. Photographie-le de près.' },
      { id: 'va-cathedrale', kind: 'observe', types: ['detective', 'imaginary', 'treasure'], title: 'La façade du château',
        easy: 'Trouve la cathédrale, tout près du château Grimaldi. Quelles couleurs vois-tu sur sa façade ?',
        hard: 'Trouve la cathédrale près du château Grimaldi. Compare : laquelle des deux tours est la plus haute, le clocher ou la tour du château ?' },
      { id: 'va-numero', kind: 'count', types: ['detective', 'challenge', 'treasure'], title: 'Le numéro mystère',
        easy: 'Trouve le plus grand numéro de maison possible dans une ruelle. Écris-le !',
        hard: 'Additionne les numéros de trois portes voisines. Quel total trouves-tu ?' },
      { id: 'va-habitant', kind: 'imagine', types: ['imaginary', 'detective', 'treasure'], title: 'L\'habitant d\'autrefois',
        easy: 'Choisis la plus vieille porte que tu as vue. Qui habitait là il y a 300 ans ? Un pêcheur ? Un boulanger ?',
        hard: 'Invente l\'histoire de la personne qui vivait derrière cette porte il y a 300 ans : son métier, son secret, son animal.' },
    ],
  },
  {
    id: 'fort-carre', name: 'Fort Carré', emoji: '⭐', area: 'Antibes', lat: 43.5903395, lng: 7.1276191,
    at: 'au pied du Fort Carré', hours: 'day', hoursNote: 'Visites du fort selon horaires : à vérifier avant de partir.', tags: ['histoire'],
    safety: 'Murs et talus hauts : on ne grimpe pas, on reste sur les chemins.',
    badge: { id: 'q-fort-carre', name: 'Gardien du Fort Carré', emoji: '⭐' },
    steps: [
      { id: 'fc-forme', kind: 'quiz', types: ALL, title: 'La forme du fort',
        easy: 'Regarde le fort de loin, puis de près. Vu du ciel, il a une forme très spéciale.',
        hard: 'Fais le tour du regard : combien de grandes pointes comptes-tu ? Pourquoi des pointes plutôt que des murs droits ?',
        quiz: { q: 'Vu du ciel, quelle forme a le Fort Carré ?', choices: ['Une étoile à quatre pointes', 'Un rond parfait', 'Un triangle'], answer: 0,
          explain: 'Ses quatre pointes s\'appellent des bastions : elles permettaient de surveiller et défendre tous les côtés à la fois.' } },
      { id: 'fc-geometrie', kind: 'observe', types: ['detective', 'challenge', 'treasure', 'photo'], title: 'Les formes cachées',
        easy: 'Trouve un carré, un triangle et un rond dans les murs ou les chemins du fort.',
        hard: 'Trouve un angle droit, un angle pointu et un mur en pente. Pourquoi les murs sont-ils inclinés ?' },
      { id: 'fc-meurtriere', kind: 'photo', types: ['photo', 'imaginary', 'detective'], title: 'La fente des gardes',
        easy: 'Trouve une petite ouverture étroite dans un mur. C\'est par là que les gardes surveillaient !',
        hard: 'Trouve une meurtrière ou une embrasure. Photographie-la et devine dans quelle direction elle surveillait.' },
      { id: 'fc-napoleon', kind: 'quiz', types: ['detective', 'imaginary', 'treasure'], title: 'Le prisonnier célèbre',
        easy: 'Il y a longtemps, un personnage très célèbre a été enfermé ici quelques jours.',
        hard: 'En 1794, un jeune général a été retenu prisonnier au Fort Carré avant de devenir empereur.',
        quiz: { q: 'Qui a été prisonnier au Fort Carré en 1794 ?', choices: ['Napoléon Bonaparte', 'Le roi Arthur', 'Christophe Colomb'], answer: 0,
          explain: 'Napoléon Bonaparte, alors jeune général, y a été retenu quelques jours en 1794.' } },
      { id: 'fc-pirates', kind: 'challenge', types: ['imaginary', 'challenge', 'treasure'], title: 'Alerte pirates !', coop: true,
        easy: 'Des pirates arrivent par la mer ! Chacun prend un poste : qui guette, qui sonne l\'alerte, qui ferme les portes ? Jouez la scène !',
        hard: 'Des pirates approchent ! Inventez ensemble un plan de défense en utilisant la forme du fort, puis expliquez-le au parent.' },
      { id: 'fc-montee', kind: 'count', types: ['challenge', 'detective'], title: 'La montée des gardes',
        easy: 'Comptez vos pas pendant la montée vers le fort.',
        hard: 'Comptez vos pas pendant la montée, puis estimez la distance (1 pas d\'enfant ≈ 50 cm).' },
      { id: 'fc-vue', kind: 'observe', types: ['nature', 'photo', 'treasure'], title: 'La vigie',
        easy: 'Depuis la colline, repère le port. Quel est le plus grand bateau que tu vois ?',
        hard: 'Depuis la colline, repère le port, la vieille ville et les montagnes. Lesquelles sont les plus éloignées ?' },
    ],
  },
  {
    id: 'port-vauban', name: 'Port Vauban & le Nomade', emoji: '⚓', area: 'Antibes', lat: 43.5867908, lng: 7.1286660,
    at: 'sur les quais du Port Vauban', hours: 'always', tags: ['mer', 'art'],
    safety: 'Quais sans barrière : on marche loin du bord et on tient la main des petits.',
    badge: { id: 'q-port-vauban', name: 'Capitaine du Port Vauban', emoji: '⚓' },
    steps: [
      { id: 'pv-nomade', kind: 'quiz', types: ALL, title: 'Le géant qui regarde la mer',
        easy: 'Trouve le géant assis qui regarde la mer, sur le bastion près du port.',
        hard: 'Trouve le Nomade et approche-toi : de quoi est faite sa « peau » ? Peux-tu y lire quelque chose ?',
        quiz: { q: 'De quoi est fait le Nomade ?', choices: ['De lettres', 'De coquillages', 'De Lego'], answer: 0,
          explain: 'Le Nomade est une sculpture de l\'artiste Jaume Plensa, faite de lettres d\'acier. On peut même passer à l\'intérieur !' } },
      { id: 'pv-pavillons', kind: 'observe', types: ['detective', 'treasure', 'photo'], title: 'Les pavillons',
        easy: 'Trouve trois drapeaux différents sur les bateaux.',
        hard: 'Trouve un pavillon étranger et devine de quel pays il vient. Bonus : un fanion avec un dessin.' },
      { id: 'pv-nom', kind: 'observe', types: ['detective', 'challenge', 'treasure'], title: 'Le bateau qui porte ton initiale',
        easy: 'Trouve un bateau dont le nom commence par la même lettre que ton prénom.',
        hard: 'Trouve un bateau qui porte un prénom, et un autre qui porte un nom de ville ou de pays.' },
      { id: 'pv-code', kind: 'quiz', types: ['treasure', 'detective', 'imaginary', 'challenge'], title: 'Le code maritime',
        easy: 'À la radio, les marins épellent les lettres avec des mots : A = Alpha, B = Bravo, C = Charlie…',
        hard: 'Les marins épellent avec l\'alphabet radio : A = Alpha, B = Bravo, C = Charlie… Épelle ton prénom comme un marin !',
        quiz: { q: 'Quel mot les marins utilisent-ils pour la lettre O ?', choices: ['Oscar', 'Orange', 'Olive'], answer: 0,
          explain: 'O se dit « Oscar » ! Cet alphabet permet de se comprendre même quand la radio grésille.' } },
      { id: 'pv-geant', kind: 'count', types: ['detective', 'challenge', 'photo'], title: 'Le plus grand bateau',
        easy: 'Trouvez le plus grand bateau du port. Combien d\'étages (de ponts) a-t-il ?',
        hard: 'Trouvez le plus grand bateau et comptez ses hublots sur un seul niveau.' },
      { id: 'pv-gravette', kind: 'observe', types: ['treasure', 'nature', 'imaginary'], title: 'La plage cachée',
        easy: 'Trouvez la petite plage cachée dans les remparts, à côté du port : la Gravette.',
        hard: 'Trouvez la plage de la Gravette. Pourquoi est-elle si bien protégée des vagues ?' },
      { id: 'pv-capitaine', kind: 'imagine', types: ['imaginary', 'treasure', 'detective'], title: 'Le capitaine disparu',
        easy: 'Un capitaine a disparu ! Choisis un bateau : à quoi ressemble son capitaine ?',
        hard: 'Le capitaine d\'un bateau a disparu. Invente où il est parti, pourquoi, et quel indice il a laissé à bord.' },
    ],
  },
  {
    id: 'exflora', name: 'Parc Exflora', emoji: '🌺', area: 'Juan-les-Pins', lat: 43.5717575, lng: 7.0882720,
    at: 'dans les jardins du parc Exflora', hours: 'day', hoursNote: 'Parc ouvert en journée : horaires à vérifier.', tags: ['nature', 'jardin'],
    safety: 'Bassins et canaux : on ne s\'approche pas seul du bord de l\'eau.',
    badge: { id: 'q-exflora', name: 'Botaniste d\'Exflora', emoji: '🌺' },
    steps: [
      { id: 'ex-feuilles', kind: 'photo', types: ['nature', 'photo', 'detective'], title: 'Les formes de feuilles',
        easy: 'Trouve trois feuilles de formes différentes : une ronde, une pointue, une en aiguille.',
        hard: 'Trouve une feuille dentelée, une feuille composée (plusieurs petites feuilles) et une aiguille. Photographie la plus étonnante.' },
      { id: 'ex-arcenciel', kind: 'observe', types: ['nature', 'photo', 'challenge'], title: 'L\'arc-en-ciel des fleurs',
        easy: 'Trouve des fleurs d\'au moins 4 couleurs différentes.',
        hard: 'Trouve une fleur pour chaque couleur de l\'arc-en-ciel. Laquelle manque ?' },
      { id: 'ex-canards', kind: 'count', types: ['nature', 'detective'], title: 'Les habitants du bassin',
        easy: 'Observe les canards ou les oiseaux près de l\'eau. Combien en comptes-tu ?',
        hard: 'Observe les oiseaux près de l\'eau : combien sont-ils, et combien d\'espèces différentes ?' },
      { id: 'ex-fleur', kind: 'photo', types: ['nature', 'photo', 'treasure'], title: 'La fleur remarquable',
        easy: 'Photographie la fleur la plus jolie du parc.',
        hard: 'Photographie la fleur la plus étrange du parc, en gros plan sur son cœur.' },
      { id: 'ex-secheresse', kind: 'quiz', types: ['nature', 'detective'], title: 'Le secret des plantes du Sud',
        easy: 'Touche doucement les feuilles d\'un olivier ou d\'un romarin. Elles sont petites et un peu dures.',
        hard: 'Compare une plante méditerranéenne (olivier, romarin) à une plante aux grandes feuilles tendres. Quelle différence ?',
        quiz: { q: 'Pourquoi beaucoup de plantes du Sud ont-elles de petites feuilles ?', choices: ['Pour perdre moins d\'eau quand il fait chaud', 'Pour faire joli', 'Parce qu\'elles ont froid'], answer: 0,
          explain: 'Petites feuilles = moins d\'eau qui s\'évapore. C\'est leur astuce contre la chaleur de l\'été !' } },
      { id: 'ex-parfum', kind: 'observe', types: ['nature', 'imaginary'], title: 'Le parfumeur',
        easy: 'Trouve une plante qui sent bon (lavande, romarin, thym…). Frotte doucement une feuille, sans la cueillir, et sens tes doigts.',
        hard: 'Trouve deux plantes aromatiques différentes et décris leur odeur avec un mot inventé.' },
      { id: 'ex-magique', kind: 'imagine', types: ['imaginary', 'nature'], title: 'La plante magique',
        easy: 'Invente une plante magique : de quelle couleur est-elle et quel est son pouvoir ?',
        hard: 'Invente une plante magique qui pousserait dans ce parc : son nom latin rigolo, son pouvoir et comment la protéger.' },
    ],
  },
  {
    id: 'pinede', name: 'Jardin de la Pinède', emoji: '🌲', area: 'Juan-les-Pins', lat: 43.5672179, lng: 7.1150882,
    at: 'sous les pins de la Pinède de Juan-les-Pins', hours: 'day', tags: ['nature', 'jeux'],
    safety: 'Avenue proche : on reste dans le jardin.',
    badge: { id: 'q-pinede', name: 'Écureuil de la Pinède', emoji: '🐿️' },
    steps: [
      { id: 'pi-pommes', kind: 'count', types: ['nature', 'challenge', 'treasure'], title: 'La récolte de l\'écureuil',
        easy: 'Trouve des pommes de pin. Combien en trouvez-vous en 2 minutes ?',
        hard: 'Trouve la plus grosse et la plus petite pomme de pin. Combien de fois la petite tient-elle dans la grosse ?' },
      { id: 'pi-arbres', kind: 'observe', types: ['nature', 'detective'], title: 'Les arbres du jardin',
        easy: 'Touche l\'écorce de deux arbres différents. Laquelle est la plus rugueuse ?',
        hard: 'Combien d\'espèces d\'arbres différentes comptes-tu ? Compare leurs écorces et leurs feuilles.' },
      { id: 'pi-ecorce', kind: 'photo', types: ['photo', 'nature'], title: 'L\'écorce puzzle',
        easy: 'Photographie une écorce de pin : elle ressemble à un puzzle !',
        hard: 'Photographie une écorce de pin en gros plan et trouve une pièce de puzzle en forme d\'animal.' },
      { id: 'pi-ombre', kind: 'challenge', types: ['challenge', 'imaginary'], title: 'La course de l\'écureuil', wx: ['sun', 'heat'],
        easy: 'Sautez d\'ombre en ombre sans toucher le soleil jusqu\'au prochain arbre !',
        hard: 'Allez d\'un bout à l\'autre du jardin en marchant uniquement dans l\'ombre. Chrono !', timer: 60 },
      { id: 'pi-jazz', kind: 'quiz', types: ['detective', 'treasure', 'challenge', 'imaginary'], title: 'La musique sous les pins',
        easy: 'Chaque été, des musiciens du monde entier viennent jouer ici, sous les pins.',
        hard: 'Un festival célèbre a lieu ici chaque été depuis les années 1960. Fredonne un air de jazz !',
        quiz: { q: 'Quel festival a lieu chaque été dans la pinède ?', choices: ['Jazz à Juan', 'Rock à la plage', 'L\'opéra des écureuils'], answer: 0,
          explain: 'Jazz à Juan est l\'un des plus anciens festivals de jazz d\'Europe !' } },
      { id: 'pi-ecureuil', kind: 'observe', types: ['nature', 'detective'], title: 'Les traces de l\'écureuil',
        easy: 'Cherche un écureuil… ou une pomme de pin rongée, c\'est son indice !',
        hard: 'Cherche des traces d\'animaux : pomme de pin rongée, plume, trou dans l\'écorce. Qui est passé par là ?' },
      { id: 'pi-insolite', kind: 'photo', types: ['photo', 'detective', 'treasure'], title: 'L\'objet insolite',
        easy: 'Trouve quelque chose de bizarre ou de rigolo dans le jardin.',
        hard: 'Trouve l\'objet le plus inattendu du jardin et photographie-le sous un angle mystérieux.' },
    ],
  },
  {
    id: 'garoupe', name: 'Cap d\'Antibes & Garoupe', emoji: '🗼', area: 'Cap d\'Antibes', lat: 43.5643396, lng: 7.1327155,
    at: 'sur le plateau de la Garoupe', hours: 'day', tags: ['nature', 'mer', 'vue'],
    safety: 'Sentier du littoral : falaises et rochers glissants. On reste sur le chemin, loin du bord, surtout par vent fort.',
    badge: { id: 'q-garoupe', name: 'Explorateur du littoral', emoji: '🗼' },
    steps: [
      { id: 'ga-phare', kind: 'quiz', types: ALL, title: 'Le phare',
        easy: 'Trouve le phare de la Garoupe.',
        hard: 'Trouve le phare. Selon toi, pourquoi l\'a-t-on construit si haut, sur une colline ?',
        quiz: { q: 'À quoi sert un phare ?', choices: ['Guider les bateaux la nuit', 'Éclairer la plage pour se baigner', 'Chauffer la chapelle'], answer: 0,
          explain: 'Sa lumière tourne et se voit de très loin en mer : les marins savent ainsi où sont la côte et les rochers.' } },
      { id: 'ga-vue', kind: 'photo', types: ['photo', 'nature', 'treasure'], title: 'Le plus bel horizon',
        easy: 'Trouve un point de vue sur la mer et photographie l\'horizon.',
        hard: 'Trouve un point de vue où l\'on voit à la fois la mer, la ville et les montagnes. Photographie-le.' },
      { id: 'ga-iles', kind: 'observe', types: ['nature', 'detective', 'imaginary'], title: 'Les îles au loin',
        easy: 'Par temps clair, on voit des îles au large de Cannes. Les vois-tu ?',
        hard: 'Repère les îles de Lérins et les montagnes au loin. Y a-t-il de la neige sur les sommets ?' },
      { id: 'ga-chapelle', kind: 'observe', types: ['detective', 'imaginary', 'treasure'], title: 'Le merci des marins',
        easy: 'Près du phare se trouve une chapelle. Des marins y ont laissé des objets pour dire merci après une tempête.',
        hard: 'Si la chapelle de la Garoupe est ouverte, cherche un objet laissé par des marins. Quelle histoire raconte-t-il ?' },
      { id: 'ga-nature', kind: 'observe', types: ['nature', 'challenge'], title: 'Les trésors naturels',
        easy: 'Trouve un rocher rigolo, une plante qui pousse entre les pierres et un oiseau.',
        hard: 'Trouve trois plantes qui résistent au vent et au sel. Comment sont leurs feuilles ?' },
      { id: 'ga-naufrage', kind: 'imagine', types: ['imaginary', 'treasure'], title: 'Le naufrage',
        easy: 'Imagine un bateau pris dans une tempête au large du cap. Qui est à bord ?',
        hard: 'Invente l\'histoire d\'un naufrage évité grâce au phare : le bateau, l\'équipage, la cargaison.' },
    ],
  },
  {
    id: 'marche', name: 'Marché provençal', emoji: '🍅', area: 'Antibes', lat: 43.5809316, lng: 7.1275759,
    at: 'sous la halle du marché provençal', hours: 'morning', hoursNote: 'Le marché a lieu le matin (fermé certains lundis hors saison).', tags: ['quartier', 'goût'],
    safety: 'Beaucoup de monde : on choisit un point de rendez-vous en cas de séparation.',
    badge: { id: 'q-marche', name: 'Fin gourmet du marché', emoji: '🍅' },
    steps: [
      { id: 'ma-couleurs', kind: 'observe', types: ['nature', 'photo', 'challenge'], title: 'Le marché arc-en-ciel',
        easy: 'Trouve un fruit ou un légume rouge, un jaune, un vert et un violet.',
        hard: 'Trouve un fruit ou légume pour chaque couleur de l\'arc-en-ciel. Lequel est le plus rare ?' },
      { id: 'ma-odeurs', kind: 'challenge', types: ['nature', 'detective', 'challenge'], title: 'Le nez du détective',
        easy: 'Ferme les yeux 20 secondes près d\'un étal. Quelle odeur reconnais-tu ?',
        hard: 'Les yeux fermés, reconnais trois odeurs différentes (herbes, savon, fleurs, olives…).', timer: 20 },
      { id: 'ma-olives', kind: 'count', types: ['detective', 'challenge'], title: 'Les olives',
        easy: 'Compte les sortes d\'olives sur un étal.',
        hard: 'Compte les sortes d\'olives et trouve celle qui a la couleur la plus surprenante.' },
      { id: 'ma-olivier', kind: 'quiz', types: ['nature', 'detective', 'treasure'], title: 'L\'or de Provence',
        easy: 'Trouve de l\'huile d\'olive sur un étal.',
        hard: 'Trouve de l\'huile d\'olive. Combien d\'olives faut-il, à ton avis, pour une bouteille ? Beaucoup !',
        quiz: { q: 'Quel arbre donne les olives ?', choices: ['L\'olivier', 'Le pin', 'Le palmier'], answer: 0,
          explain: 'L\'olivier ! Certains oliviers de Provence ont plusieurs centaines d\'années.' } },
      { id: 'ma-photo', kind: 'photo', types: ['photo'], title: 'L\'étal le plus coloré',
        easy: 'Photographie l\'étal le plus coloré du marché (demande avant si besoin !).',
        hard: 'Photographie un détail du marché qui raconte la Provence en une seule image.' },
    ],
  },
  {
    id: 'remparts', name: 'Les remparts', emoji: '🧱', area: 'Antibes', lat: 43.5800560, lng: 7.1280790,
    at: 'le long des remparts face à la mer', hours: 'always', tags: ['histoire', 'mer', 'vue'],
    safety: 'Parapets hauts : on ne grimpe jamais dessus.',
    badge: { id: 'q-remparts', name: 'Sentinelle des remparts', emoji: '🧱' },
    steps: [
      { id: 're-montagnes', kind: 'observe', types: ['nature', 'detective', 'photo'], title: 'Les montagnes au loin',
        easy: 'Depuis les remparts, regarde vers les montagnes. Vois-tu de la neige ?',
        hard: 'Repère les montagnes et la baie. Combien de villes vois-tu de l\'autre côté de l\'eau ?' },
      { id: 're-pierres', kind: 'count', types: ['challenge', 'detective'], title: 'Le mur des gardes',
        easy: 'Choisis un morceau de mur et compte ses grosses pierres sur une rangée.',
        hard: 'Estime combien de pierres il y a dans un carré de mur d\'un mètre sur un mètre.' },
      { id: 're-vagues', kind: 'challenge', types: ['nature', 'challenge'], title: 'Le compteur de vagues',
        easy: 'Comptez les vagues qui arrivent pendant 30 secondes.',
        hard: 'Comptez les vagues pendant 30 secondes, puis calculez combien il y en aurait en une heure.', timer: 30 },
      { id: 're-patrouille', kind: 'challenge', types: ['challenge', 'imaginary'], title: 'La patrouille',
        easy: 'Marchez comme des soldats en patrouille jusqu\'au prochain banc !',
        hard: 'Patrouille secrète : avancez sans faire de bruit jusqu\'au prochain banc. Le parent doit fermer les yeux et deviner où vous êtes.' },
      { id: 're-tours', kind: 'photo', types: ['photo', 'treasure', 'detective'], title: 'Les deux tours',
        easy: 'Photographie la vieille ville avec ses deux tours, vue depuis les remparts.',
        hard: 'Trouve l\'endroit où les deux tours (château et clocher) semblent se toucher, et photographie-les.' },
    ],
  },
  {
    id: 'picasso', name: 'Musée Picasso', emoji: '🎨', area: 'Antibes', lat: 43.5807090, lng: 7.1282596, indoor: true, noPhoto: true,
    at: 'dans le château Grimaldi, au musée Picasso', hours: 'museum', hoursNote: 'Musée payant, fermé le lundi : horaires à vérifier.', tags: ['art', 'histoire', 'pluie'],
    safety: 'On ne touche pas les œuvres, on chuchote.',
    badge: { id: 'q-picasso', name: 'Artiste du château Grimaldi', emoji: '🎨' },
    steps: [
      { id: 'pc-chateau', kind: 'quiz', types: ALL, title: 'Le château du peintre',
        easy: 'En 1946, Pablo Picasso a peint dans ce château, au bord de la mer.',
        hard: 'Picasso a travaillé ici en 1946. Trouve une fenêtre : qu\'est-ce qui a pu l\'inspirer ?',
        quiz: { q: 'Comment s\'appelle le château où se trouve le musée ?', choices: ['Le château Grimaldi', 'Le château de la Belle au bois dormant', 'Le château Fort Carré'], answer: 0,
          explain: 'Le château Grimaldi ! Il porte le nom d\'une famille qui l\'a habité pendant des siècles.' } },
      { id: 'pc-visage', kind: 'observe', types: ['detective', 'photo', 'challenge'], title: 'Le visage bizarre',
        easy: 'Trouve une œuvre où un visage est dessiné avec des formes bizarres.',
        hard: 'Trouve un visage peint avec des formes géométriques. Combien de formes différentes y vois-tu ?' },
      { id: 'pc-mer', kind: 'observe', types: ['nature', 'detective', 'treasure'], title: 'La Méditerranée de Picasso',
        easy: 'Trouve une œuvre avec un poisson, une chèvre ou un personnage qui danse.',
        hard: 'Trouve une œuvre qui parle de la mer ou de la Méditerranée. Quels indices te le disent ?' },
      { id: 'pc-portrait', kind: 'imagine', types: ['imaginary', 'photo', 'challenge'], title: 'Mon portrait façon Picasso',
        easy: 'Imagine ton visage façon Picasso : où mettrais-tu tes yeux et ton nez ?',
        hard: 'Invente le titre et l\'histoire d\'un tableau de Picasso qui représenterait ta famille.' },
      { id: 'pc-terrasse', kind: 'observe', types: ['photo', 'imaginary', 'nature'], title: 'La terrasse',
        easy: 'Si la terrasse est ouverte, trouve une sculpture qui regarde la mer.',
        hard: 'Sur la terrasse, choisis une sculpture et imite sa pose pendant 10 secondes.' },
    ],
  },
  {
    id: 'archeo', name: 'Musée d\'Archéologie', emoji: '🏺', area: 'Antibes', lat: 43.5772935, lng: 7.1260450, indoor: true, noPhoto: true,
    at: 'dans le bastion Saint-André, au musée d\'Archéologie', hours: 'museum', hoursNote: 'Fermé le lundi : horaires à vérifier.', tags: ['histoire', 'pluie'],
    safety: 'On ne touche pas les vitrines.',
    badge: { id: 'q-archeo', name: 'Archéologue d\'Antipolis', emoji: '🏺' },
    steps: [
      { id: 'ar-amphore', kind: 'quiz', types: ALL, title: 'L\'amphore',
        easy: 'Trouve une amphore : un grand vase avec deux anses et un bout pointu.',
        hard: 'Trouve une amphore. Pourquoi a-t-elle un bout pointu, à ton avis ?',
        quiz: { q: 'À quoi servait une amphore ?', choices: ['À transporter du vin, de l\'huile ou des aliments en bateau', 'À arroser les fleurs', 'À jouer de la musique'], answer: 0,
          explain: 'Les amphores voyageaient par milliers dans les bateaux antiques. Leur pointe permettait de les caler dans le sable ou entre elles.' } },
      { id: 'ar-epave', kind: 'observe', types: ['treasure', 'detective', 'imaginary'], title: 'Le trésor des épaves',
        easy: 'Trouve un objet qui a l\'air d\'avoir dormi au fond de la mer.',
        hard: 'Trouve un objet retrouvé dans une épave. Quels indices montrent qu\'il est resté sous l\'eau ?' },
      { id: 'ar-monnaie', kind: 'observe', types: ['treasure', 'detective'], title: 'La pièce ancienne',
        easy: 'Trouve une pièce de monnaie très ancienne.',
        hard: 'Trouve une pièce ancienne et observe ce qui est dessiné dessus.' },
      { id: 'ar-objet', kind: 'imagine', types: ['imaginary', 'detective', 'treasure'], title: 'L\'objet mystère',
        easy: 'Choisis l\'objet le plus étrange : à quoi pouvait-il servir ?',
        hard: 'Tu es archéologue : invente la vie de la personne qui a utilisé l\'objet le plus étrange du musée.' },
      { id: 'ar-compter', kind: 'count', types: ['challenge', 'detective'], title: 'L\'inventaire',
        easy: 'Compte les amphores dans une salle.',
        hard: 'Compte les amphores et classe-les : combien de formes différentes ?' },
    ],
  },
  {
    id: 'eilenroc', name: 'Villa Eilenroc', emoji: '🌹', area: 'Cap d\'Antibes', lat: 43.5456105, lng: 7.1302910,
    at: 'dans les jardins de la villa Eilenroc', hours: 'day', hoursNote: 'Ouverture selon les saisons : à vérifier avant de partir.', tags: ['jardin', 'histoire', 'mer'],
    safety: 'Bord de mer rocheux en contrebas : restez dans les allées.',
    badge: { id: 'q-eilenroc', name: 'Jardinier d\'Eilenroc', emoji: '🌹' },
    steps: [
      { id: 'ei-nom', kind: 'quiz', types: ALL, title: 'Le nom à l\'envers',
        easy: 'Le nom de cette villa cache un secret : lis EILENROC à l\'envers, lettre par lettre !',
        hard: 'Lis le nom EILENROC à l\'envers. À qui ce nom pourrait-il rendre hommage ?',
        quiz: { q: 'Que donne EILENROC lu à l\'envers ?', choices: ['CORNELIE', 'CROCODILE', 'ROC-ELIE'], answer: 0,
          explain: 'Eilenroc, c\'est Cornélie à l\'envers : le prénom de l\'épouse du premier propriétaire.' } },
      { id: 'ei-roses', kind: 'observe', types: ['nature', 'photo'], title: 'La roseraie',
        easy: 'Trouve la roseraie et sens une rose (sans la cueillir).',
        hard: 'Dans la roseraie, trouve trois couleurs de roses. Laquelle sent le plus fort ?' },
      { id: 'ei-vue', kind: 'photo', types: ['photo', 'nature', 'treasure'], title: 'La villa et la mer',
        easy: 'Photographie la villa avec la mer derrière.',
        hard: 'Trouve l\'angle où la villa, les arbres et la mer tiennent dans une seule photo parfaitement équilibrée.' },
      { id: 'ei-colonnes', kind: 'count', types: ['detective', 'challenge'], title: 'Les colonnes',
        easy: 'Compte les colonnes de la façade.',
        hard: 'Compte les colonnes et les fenêtres de la façade principale.' },
    ],
  },
  {
    id: 'juan-plage', name: 'Plages de Juan-les-Pins', emoji: '🏖️', area: 'Juan-les-Pins', lat: 43.5666359, lng: 7.1138352,
    at: 'sur la plage de Juan-les-Pins', hours: 'always', tags: ['mer', 'nature', 'jeux'],
    safety: 'Baignade uniquement avec un adulte, et jamais par mer agitée.',
    badge: { id: 'q-juan-plage', name: 'Ami de la mer', emoji: '🏖️' },
    steps: [
      { id: 'jp-coquillages', kind: 'observe', types: ['nature', 'treasure', 'detective'], title: 'Les coquillages',
        easy: 'Trouve trois coquillages différents… et laisse-les sur la plage !',
        hard: 'Trouve un coquillage en spirale, un en éventail et un morceau de verre poli par la mer.' },
      { id: 'jp-sable', kind: 'challenge', types: ['challenge', 'imaginary', 'treasure'], title: 'La carte dans le sable', dry: true, coop: true,
        easy: 'Dessinez ensemble une carte au trésor géante dans le sable avec un X !',
        hard: 'Dessinez dans le sable une carte de la baie avec Juan-les-Pins, le cap et les îles.' },
      { id: 'jp-iles', kind: 'observe', types: ['nature', 'imaginary', 'detective'], title: 'Les îles de Lérins',
        easy: 'Regarde au loin, vers Cannes : vois-tu des îles ?',
        hard: 'Repère les îles de Lérins. Laquelle est la plus grande ?' },
      { id: 'jp-vague', kind: 'challenge', types: ['challenge', 'nature'], title: 'La vague géante',
        easy: 'Faites tous ensemble le bruit des vagues, de la plus petite à la plus grosse !',
        hard: 'Observez les vagues 1 minute : arrivent-elles toujours à la même taille ? Trouvez la 7e plus grosse !', timer: 60 },
      { id: 'jp-galets', kind: 'count', types: ['challenge', 'nature'], title: 'La tour de galets',
        easy: 'Construisez la plus haute tour de galets ou de sable possible. Combien d\'étages ?',
        hard: 'Construisez la plus haute tour de galets. Record à battre la prochaine fois !' },
    ],
  },
];

// Missions génériques : utilisables partout
export const GENERIC_STEPS = [
  { id: 'g-jaune', kind: 'photo', types: ['photo', 'challenge', 'detective'], title: 'Chasse au jaune',
    easy: 'Photographie quelque chose de jaune.', hard: 'Photographie trois choses jaunes différentes dans la même photo.' },
  { id: 'g-animal', kind: 'photo', types: ['photo', 'imaginary', 'nature'], title: 'L\'animal caché',
    easy: 'Trouve un objet qui ressemble à un animal et photographie-le.', hard: 'Trouve un objet, un mur ou un nuage qui ressemble à un animal. Donne-lui un nom.' },
  { id: 'g-forme', kind: 'photo', types: ['photo', 'challenge'], title: 'La forme rigolote',
    easy: 'Photographie une forme amusante.', hard: 'Photographie une forme qui ressemble à une lettre de ton prénom.' },
  { id: 'g-ombre', kind: 'photo', types: ['photo', 'challenge', 'imaginary'], title: 'L\'ombre géante', wx: ['sun', 'heat'],
    easy: 'Faites la plus drôle des ombres avec vos corps et photographiez-la.', hard: 'Créez avec vos ombres la silhouette d\'un monstre à plusieurs bras et photographiez-la.' },
  { id: 'g-vieux', kind: 'photo', types: ['photo', 'detective', 'treasure'], title: 'Plus vieux que papi',
    easy: 'Trouve quelque chose qui est sûrement plus vieux que tes grands-parents.', hard: 'Trouve l\'objet le plus ancien du lieu et explique pourquoi tu penses qu\'il est si vieux.' },
  { id: 'g-reflet', kind: 'photo', types: ['photo', 'detective'], title: 'Le reflet',
    easy: 'Photographie un reflet (flaque, vitre, eau, rétroviseur).', hard: 'Photographie un reflet où l\'on voit quelque chose qui n\'est pas dans le cadre.' },
  { id: 'g-rond', kind: 'challenge', types: ['challenge', 'detective', 'treasure'], title: 'Trois choses rondes', coop: true,
    easy: 'Trouvez trois choses rondes. Chacun en montre au moins une !', hard: 'Trouvez trois choses rondes, deux carrées et une en triangle.' },
  { id: 'g-robot', kind: 'challenge', types: ['challenge', 'imaginary'], title: 'Les robots', timer: 20,
    easy: 'Marchez comme des robots pendant 20 secondes !', hard: 'Marchez comme des robots pendant 20 secondes sans rire. Le premier qui rit recommence !' },
  { id: 'g-statue', kind: 'challenge', types: ['challenge', 'imaginary', 'photo'], title: 'Les statues', timer: 10,
    easy: 'Prenez une pose de statue et ne bougez plus pendant 10 secondes.', hard: 'Imitez une statue ou une sculpture que vous avez vue aujourd\'hui, sans bouger 10 secondes.' },
  { id: 'g-marches', kind: 'count', types: ['challenge', 'detective', 'treasure'], title: 'L\'escalier',
    easy: 'Comptez les marches de l\'escalier le plus proche.', hard: 'Comptez les marches à la montée, puis à la descente. Même nombre ?' },
  { id: 'g-sons', kind: 'count', types: ['nature', 'detective', 'challenge'], title: 'Les oreilles de lynx', timer: 30,
    easy: 'Fermez les yeux 30 secondes. Combien de sons différents entendez-vous ?', hard: 'Fermez les yeux 30 secondes et listez les sons : lesquels viennent de la nature, lesquels des humains ?' },
  { id: 'g-feuille', kind: 'observe', types: ['nature', 'challenge'], title: 'La feuille géante',
    easy: 'Trouve une feuille plus grande que ta main.', hard: 'Trouve la plus grande et la plus petite feuille possibles. Quelle différence de taille ?' },
  { id: 'g-oiseau', kind: 'observe', types: ['nature', 'detective'], title: 'Le chant de l\'oiseau',
    easy: 'Écoute bien : entends-tu un oiseau chanter ? Montre d\'où vient le chant.', hard: 'Trouve un oiseau et décris-le : taille, couleur, ce qu\'il fait.' },
  { id: 'g-insecte', kind: 'observe', types: ['nature'], title: 'La petite bête',
    easy: 'Cherche une fourmi ou un insecte (sans le toucher).', hard: 'Trouve un insecte et observe-le 1 minute : où va-t-il, que fait-il ?' },
  { id: 'g-nuage', kind: 'imagine', types: ['nature', 'imaginary'], title: 'Le nuage dessiné', wx: ['cloud', 'sun', 'wind'],
    easy: 'Trouve un nuage qui ressemble à quelque chose. À quoi ?', hard: 'Invente une histoire en trois phrases à partir des formes de nuages.' },
  { id: 'g-chapeau', kind: 'observe', types: ['detective'], title: 'La filature',
    easy: 'Repère discrètement quelqu\'un qui porte un chapeau (sans le montrer du doigt !).', hard: 'Repère discrètement une personne avec un chapeau, un chien et un sac rouge.' },
  { id: 'g-memoire', kind: 'challenge', types: ['detective', 'challenge'], title: 'La mémoire photographique', timer: 10,
    easy: 'Regarde une vitrine 10 secondes, puis tourne-toi : cite 3 choses que tu as vues.', hard: 'Regarde une vitrine 10 secondes, retourne-toi et décris 5 objets avec leur couleur.' },
  { id: 'g-fleche', kind: 'observe', types: ['detective', 'treasure'], title: 'La piste',
    easy: 'Trouve une flèche, un panneau ou une marque au sol.', hard: 'Trouve trois flèches qui indiquent des directions différentes.' },
  { id: 'g-x', kind: 'observe', types: ['treasure'], title: 'Le X marque l\'endroit',
    easy: 'Trouve un X caché : une croix, un croisement, un dessin au sol…', hard: 'Trouve deux X différents et dis lequel pourrait marquer un trésor.' },
  { id: 'g-nom', kind: 'imagine', types: ['imaginary', 'treasure', 'detective'], title: 'Le nom secret',
    easy: 'Invente un nom secret pour cet endroit.', hard: 'Invente un nom secret pour cet endroit et la légende qui va avec.' },
  { id: 'g-personnage', kind: 'imagine', types: ['imaginary'], title: 'Si ce lieu parlait…',
    easy: 'Si ce lieu était un personnage de dessin animé, qui serait-il ?', hard: 'Fais parler ce lieu : qu\'a-t-il vu depuis 100 ans ?' },
  { id: 'g-sourire', kind: 'photo', types: ['photo', 'challenge', 'imaginary'], title: 'Le selfie d\'équipe', coop: true,
    easy: 'Prenez une photo d\'équipe avec vos grimaces les plus drôles !', hard: 'Prenez une photo d\'équipe où chacun imite un personnage de l\'aventure.' },
];

// Missions bonus (débloquées en cours de route)
export const BONUS_STEPS = [
  { id: 'b-merci', kind: 'challenge', title: 'Mission bonus : le sourire', easy: 'Dites bonjour avec un grand sourire à un commerçant ou un passant.', hard: 'Dites bonjour avec un grand sourire à un commerçant ou un passant.' },
  { id: 'b-chat', kind: 'observe', title: 'Mission bonus : le chat', easy: 'Trouvez un chat (vrai, dessiné ou sculpté) avant la fin de l\'aventure.', hard: 'Trouvez un chat (vrai, dessiné ou sculpté) avant la fin de l\'aventure.' },
  { id: 'b-dechet', kind: 'challenge', title: 'Mission bonus : gardiens de la planète', easy: 'Ramassez un déchet et jetez-le dans une poubelle (avec l\'aide d\'un adulte).', hard: 'Ramassez un déchet et jetez-le dans la bonne poubelle de tri.' },
  { id: 'b-chanson', kind: 'challenge', title: 'Mission bonus : l\'hymne', easy: 'Inventez une chanson de 2 lignes sur votre aventure.', hard: 'Inventez un refrain de 4 lignes qui rime sur votre aventure.' },
  { id: 'b-bleu', kind: 'photo', title: 'Mission bonus : le bleu', easy: 'Photographiez la chose la plus bleue que vous voyez.', hard: 'Photographiez trois bleus différents.' },
];

// ---------- Fusion du contenu supplémentaire (data-extra.js) ----------
PLACES.push(...EXTRA_PLACES);
for (const [id, steps] of Object.entries(EXTRA_PLACE_STEPS)) PLACES.find(p => p.id === id)?.steps.push(...steps);
GENERIC_STEPS.push(...EXTRA_GENERIC_STEPS);
BONUS_STEPS.push(...EXTRA_BONUS_STEPS);
for (const [t, s] of Object.entries(EXTRA_STORIES)) { TYPES[t].titles.push(...s.titles); TYPES[t].intros.push(...s.intros); }
TYPES.imaginary.themes.push(...EXTRA_THEMES);
PLACES.push(...MORE_PLACES);
for (const [id, steps] of Object.entries(MORE_PLACE_STEPS)) PLACES.find(p => p.id === id)?.steps.push(...steps);
// 3e vague : suppressions, nouveaux lieux, fusions, renommages, missions déplacées
for (const id of REMOVED_PLACES) { const i = PLACES.findIndex(p => p.id === id); if (i >= 0) PLACES.splice(i, 1); }
PLACES.push(...NEW_PLACES);
for (const [id, steps] of Object.entries(MERGE_STEPS)) PLACES.find(p => p.id === id)?.steps.push(...steps);
for (const [id, r] of Object.entries(RENAMES)) { const p = PLACES.find(x => x.id === id); if (p) Object.assign(p, r); }
for (const [sid, from, to] of MOVES) {
  const f = PLACES.find(p => p.id === from), t = PLACES.find(p => p.id === to);
  const i = f ? f.steps.findIndex(s => s.id === sid) : -1;
  if (f && t && i >= 0) t.steps.push(...f.steps.splice(i, 1));
}
// 4e vague : contexte de chaque lieu et questions ciblées
for (const [id, steps] of Object.entries(DETAIL_STEPS)) PLACES.find(p => p.id === id)?.steps.push(...steps);
for (const [id, steps] of Object.entries(SMALL_STEPS)) PLACES.find(p => p.id === id)?.steps.push(...steps);
for (const p of PLACES) if (PLACE_CONTEXT[p.id]) p.context = PLACE_CONTEXT[p.id];
for (const p of PLACES) p.steps = p.steps.filter(s => !REMOVED_STEPS.includes(s.id));
for (const p of PLACES) for (const st of p.steps) if (FACTS[st.id] && !st.fact) st.fact = FACTS[st.id];
for (const st of GENERIC_STEPS) if (FACTS[st.id] && !st.fact) st.fact = FACTS[st.id];

// ---------- Badges ----------
// cond(stats, adv) -> bool. stats = statistiques après l'aventure, adv = aventure terminée
const season = d => { const m = d.getMonth(); return m <= 1 || m === 11 ? 'hiver' : m <= 4 ? 'printemps' : m <= 7 ? 'ete' : 'automne'; };
const between = (d, m1, d1, m2, d2) => { const v = (d.getMonth() + 1) * 100 + d.getDate(); return v >= m1 * 100 + d1 && v <= m2 * 100 + d2; };

export const COLLECTIONS = [
  { id: 'quartiers', name: 'Les lieux d\'Antibes', emoji: '🗺️',
    badges: PLACES.map(p => ({ ...p.badge, desc: `Terminer une aventure : ${p.name}`, cond: (s, a) => a.placeId === p.id })) },
  { id: 'nature', name: 'La nature', emoji: '🌿', badges: [
    { id: 'n-1', name: 'Petit naturaliste', emoji: '🐞', desc: 'Terminer une aventure nature', cond: s => s.byType.nature >= 1 },
    { id: 'n-3', name: 'Grand naturaliste', emoji: '🦋', desc: 'Terminer 3 aventures nature', cond: s => s.byType.nature >= 3 },
    { id: 'n-vert', name: 'Ami des arbres', emoji: '🌳', desc: 'Explorer Exflora et la Pinède', cond: s => s.places.has('exflora') && s.places.has('pinede') },
    { id: 'n-mer', name: 'Gardien du littoral', emoji: '🐚', desc: 'Explorer le Cap et les plages', cond: s => s.places.has('garoupe') && s.places.has('juan-plage') },
    { id: 'n-thuret', name: 'Botaniste voyageur', emoji: '🌴', desc: 'Explorer la Villa Thuret et Exflora', cond: s => s.places.has('thuret') && s.places.has('exflora') },
    { id: 'n-foret', name: 'Coureur des bois', emoji: '🦔', desc: 'Explorer le parc de la Brague et la Pinède', cond: s => s.places.has('brague') && s.places.has('pinede') },
  ] },
  { id: 'histoire', name: 'L\'histoire', emoji: '📜', badges: [
    { id: 'h-antipolis', name: 'Citoyen d\'Antipolis', emoji: '🏛️', desc: 'Explorer le Vieil Antibes et le musée d\'Archéologie', cond: s => s.places.has('vieil-antibes') && s.places.has('archeo') },
    { id: 'h-fort', name: 'Bâtisseur de forts', emoji: '🏯', desc: 'Explorer le Fort Carré et les remparts', cond: s => s.places.has('fort-carre') && s.places.has('remparts') },
    { id: 'h-musees', name: 'Amateur de musées', emoji: '🖼️', desc: 'Explorer les musées Picasso et d\'Archéologie', cond: s => s.places.has('picasso') && s.places.has('archeo') },
    { id: 'h-artistes', name: 'Ami des artistes', emoji: '🖌️', desc: 'Explorer les musées Picasso et Peynet', cond: s => s.places.has('picasso') && s.places.has('peynet') },
    { id: 'h-detective', name: 'Détective confirmé', emoji: '🕵️', desc: 'Résoudre 3 enquêtes', cond: s => s.byType.detective >= 3 },
  ] },
  { id: 'saisons', name: 'Les saisons', emoji: '🍂', badges: [
    { id: 's-printemps', name: 'Explorateur du printemps', emoji: '🌸', desc: 'Une aventure au printemps', cond: (s, a) => season(new Date(a.finishedAt)) === 'printemps' },
    { id: 's-ete', name: 'Explorateur de l\'été', emoji: '☀️', desc: 'Une aventure en été', cond: (s, a) => season(new Date(a.finishedAt)) === 'ete' },
    { id: 's-automne', name: 'Explorateur de l\'automne', emoji: '🍁', desc: 'Une aventure en automne', cond: (s, a) => season(new Date(a.finishedAt)) === 'automne' },
    { id: 's-hiver', name: 'Explorateur de l\'hiver', emoji: '❄️', desc: 'Une aventure en hiver', cond: (s, a) => season(new Date(a.finishedAt)) === 'hiver' },
    { id: 's-pluie', name: 'Même pas peur de la pluie', emoji: '☔', desc: 'Une aventure sous la pluie', cond: (s, a) => a.weather === 'rain' },
  ] },
  { id: 'explorateurs', name: 'Les explorateurs', emoji: '🧭', badges: [
    { id: 'e-1', name: 'Première aventure', emoji: '🥾', desc: 'Terminer sa première aventure', cond: s => s.count >= 1 },
    { id: 'e-5', name: 'Aventurier', emoji: '🎒', desc: 'Terminer 5 aventures', cond: s => s.count >= 5 },
    { id: 'e-10', name: 'Légende d\'Antibes', emoji: '👑', desc: 'Terminer 10 aventures', cond: s => s.count >= 10 },
    { id: 'e-types', name: 'Touche-à-tout', emoji: '🎲', desc: 'Essayer les 6 types d\'aventures', cond: s => Object.values(s.byType).filter(v => v > 0).length >= 6 },
    { id: 'e-equipe', name: 'Esprit d\'équipe', emoji: '🤝', desc: 'Une aventure à 3 explorateurs ou plus', cond: (s, a) => a.memberIds.length >= 3 },
    { id: 'e-surprise', name: 'Amateur de surprises', emoji: '🎁', desc: 'Terminer une mission surprise', cond: (s, a) => a.surprise },
    { id: 'e-bonus', name: 'Chasseur de bonus', emoji: '💎', desc: 'Réussir une mission bonus', cond: (s, a) => a.bonusDone },
    { id: 'e-lieux', name: 'Grand explorateur', emoji: '🌍', desc: 'Explorer 6 lieux différents', cond: s => s.places.size >= 6 },
    { id: 'e-20', name: 'Explorateur infatigable', emoji: '🏃', desc: 'Terminer 20 aventures', cond: s => s.count >= 20 },
    { id: 'e-tous', name: 'Explorateur ultime', emoji: '🌟', desc: 'Explorer tous les lieux d’Antibes', cond: s => PLACES.every(p => s.places.has(p.id)) },
  ] },
  { id: 'exceptionnels', name: 'Exceptionnels', emoji: '✨', badges: [
    { id: 'x-halloween', name: 'Citrouille d\'Halloween', emoji: '🎃', desc: 'Une aventure autour d\'Halloween (24 oct. – 2 nov.)', cond: (s, a) => between(new Date(a.finishedAt), 10, 24, 11, 2) },
    { id: 'x-noel', name: 'Lutin de Noël', emoji: '🎄', desc: 'Une aventure en décembre', cond: (s, a) => a.event === 'noel' || new Date(a.finishedAt).getMonth() === 11 },
    { id: 'x-musique', name: 'Fête de la musique', emoji: '🎶', desc: 'Une aventure le 21 juin', cond: (s, a) => between(new Date(a.finishedAt), 6, 21, 6, 21) },
    { id: 'x-jazz', name: 'Jazz à Juan', emoji: '🎷', desc: 'Explorer la Pinède en juillet', cond: (s, a) => a.event === 'jazz' || (['pinede', 'jazz'].includes(a.placeId) && new Date(a.finishedAt).getMonth() === 6) },
    { id: 'x-nouvelan', name: 'Bonne année !', emoji: '🎆', desc: 'Une aventure la première semaine de janvier', cond: (s, a) => between(new Date(a.finishedAt), 1, 1, 1, 7) },
    { id: 'x-mimosa', name: 'Fleur de mimosa', emoji: '🌼', desc: 'Une aventure en février, saison du mimosa', cond: (s, a) => new Date(a.finishedAt).getMonth() === 1 },
  ] },
];

for (const b of MORE_BADGES) COLLECTIONS.find(c => c.id === (b.id.startsWith('n-') ? 'nature' : 'explorateurs')).badges.push(b);

COLLECTIONS.find(c => c.id === 'explorateurs').badges.push(...REPLAY_BADGES);
COLLECTIONS.find(c => c.id === 'exceptionnels').badges.push(...EVENT_BADGES);
export const ALL_BADGES = COLLECTIONS.flatMap(c => c.badges.map(b => ({ ...b, collection: c.id })));

export const LEVELS = [
  { min: 0, name: 'Mousse', emoji: '🐣' },
  { min: 10, name: 'Moussaillon', emoji: '⛵' },
  { min: 30, name: 'Explorateur', emoji: '🧭' },
  { min: 60, name: 'Aventurier', emoji: '🗺️' },
  { min: 100, name: 'Capitaine', emoji: '⚓' },
  { min: 160, name: 'Légende', emoji: '👑' },
];

export const AVATARS = ['🦊', '🐻', '🐼', '🦁', '🐯', '🐸', '🐙', '🦄', '🐬', '🦉', '🐢', '🐝', '🦖', '🐧', '🐱', '🐶'];

export const WEATHER = {
  sun: { name: 'Soleil', emoji: '☀️' },
  cloud: { name: 'Nuageux', emoji: '⛅' },
  rain: { name: 'Pluie', emoji: '🌧️' },
  wind: { name: 'Vent', emoji: '💨' },
  heat: { name: 'Chaleur', emoji: '🥵' },
};

export const KIND_LABEL = {
  observe: { name: 'Observation', emoji: '👀' },
  photo: { name: 'Photo', emoji: '📸' },
  quiz: { name: 'Énigme', emoji: '🧩' },
  count: { name: 'Comptage', emoji: '🔢' },
  challenge: { name: 'Défi', emoji: '⚡' },
  imagine: { name: 'Imagination', emoji: '💭' },
  final: { name: 'Le code secret', emoji: '🗝️' },
};
