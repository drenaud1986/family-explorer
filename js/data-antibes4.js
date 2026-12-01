// Family Explorer — contexte de chaque lieu et questions ciblées supplémentaires (30 novembre 2026).
// Les faits viennent du dossier recherche/dossier-contenus-antibes.md et de vérifications complémentaires.

// « Le lieu en bref » : affiché avant l'aventure, dans l'introduction et sur la carte
export const PLACE_CONTEXT = {
  'vieil-antibes': 'Antibes est l\'une des plus anciennes villes de la Côte d\'Azur : des marins grecs venus de Phocée y ont fondé Antipolis, « la ville d\'en face », il y a plus de 2 300 ans. Ses ruelles sont encore protégées par des remparts face à la mer, et deux tours carrées, dites « sarrasines », dominent la vieille ville.',
  'fort-carre': 'Construit au XVIe siècle sur ordre du roi Henri II, quand Antibes était à la frontière avec la Savoie, le fort a la forme d\'une étoile à quatre branches. En 1794, le jeune Napoléon Bonaparte y a été retenu une dizaine de jours. Il se visite depuis 1998.',
  'port-vauban': 'Les marins grecs fréquentaient déjà cette baie il y a plus de 2 300 ans. Retravaillé par Vauban au XVIIe siècle, le port accueille aujourd\'hui une multitude de bateaux, et son quai Camille-Rayon, dit « des Milliardaires », reçoit des yachts géants jusqu\'à 165 m.',
  exflora: 'Jardin public d\'environ 5 hectares, Exflora raconte l\'histoire des jardins de la Méditerranée, de la Rome antique jusqu\'à la Riviera du XIXe siècle : palmeraie, jardins italiens, labyrinthe d\'arbustes et jardin de l\'Islam avec ses canaux.',
  pinede: 'Plantée de grands pins parasols, la Pinède Gould porte le nom de Frank Jay Gould, l\'Américain qui a lancé Juan-les-Pins dans les années 1920. Chaque été depuis 1960, elle accueille le festival Jazz à Juan. Dans ses arbres vivent des écureuils à ventre rouge venus d\'Asie.',
  garoupe: 'Point le plus haut du Cap d\'Antibes (75 m), le plateau de la Garoupe réunit un phare et une chapelle de marins. Le premier phare date de 1836 ; détruit le 23 août 1944, il a été reconstruit. La chapelle conserve environ 300 ex-votos, dont le plus ancien date de 1506.',
  marche: 'Sous une halle en fer du cours Masséna, le marché provençal ouvre le matin du mardi au dimanche, et tous les jours en été : fruits, légumes, olives, fleurs et épices. L\'après-midi, la même halle accueille un marché d\'artisans d\'art.',
  remparts: 'Pendant des siècles, Antibes a été une ville fortifiée face à la mer. À partir de 1895, on a démoli la plupart de ses remparts, mais ceux du bord de mer ont été gardés : ils soutiennent les maisons et forment aujourd\'hui la promenade de l\'Amiral-de-Grasse.',
  picasso: 'Le château Grimaldi, acheté par la ville en 1925, a accueilli Pablo Picasso pendant deux mois en 1946. Le peintre a laissé 23 tableaux et 44 dessins à Antibes, et le château est devenu en 1966 le premier musée au monde consacré à Picasso.',
  archeo: 'Installé dans le bastion Saint-André, renforcé par Vauban en 1693, le musée a ouvert en 1963 après la découverte de nombreuses épaves par des plongeurs. Il expose des objets de l\'antique Antipolis, dont des amphores de plus de 2 000 ans.',
  eilenroc: 'Achevée en 1867 pour Hugh-Hope Loudon, ancien gouverneur des Indes néerlandaises, la villa porte le prénom de son épouse Cornélie écrit à l\'envers. Ses plans sont attribués à Charles Garnier, l\'architecte de l\'Opéra de Paris. Son parc de 11 hectares abrite une roseraie et une oliveraie.',
  'juan-plage': 'Juan-les-Pins est née le 12 mars 1882, quand Antibes a créé ce nouveau quartier entre les plages de sable et les pins. En 1888, le peintre Claude Monet a passé quatre mois à Antibes et a peint la plage de Juan-les-Pins.',
  thuret: 'Créé à partir de 1857 par le botaniste Gustave Thuret, ce jardin étudie comment les plantes venues du monde entier s\'adaptent au climat d\'ici. Légué à l\'État en 1878, il est géré par des chercheurs de l\'INRAE depuis 1927 et compte environ 2 500 arbres et arbustes.',
  brague: 'Le parc naturel départemental de la Brague suit la rivière du même nom entre Biot, Valbonne et Antibes. Ses sentiers de la Rine et du Bruguet font découvrir la forêt méditerranéenne et la ripisylve, la forêt des bords de rivière.',
  salis: 'Face à la vieille ville et à ses remparts, la plage de la Salis offre l\'une des plus belles vues d\'Antibes. En 1888, Claude Monet a peint ce paysage depuis la Salis.',
  peynet: 'Le dessinateur Raymond Peynet (1908-1999), célèbre pour ses « Amoureux », s\'est installé à Antibes en 1950. Le musée, aménagé dans une ancienne école du XIXe siècle, présente ses dessins et ceux d\'une trentaine d\'autres dessinateurs d\'humour.',
  jazz: 'Le long de la Pinède, le boulevard Édouard-Baudoin garde les empreintes de mains des musiciens du festival Jazz à Juan : 45 moulages réalisés de 1992 à 2000, puis d\'autres signatures. Le square Frank Jay Gould rappelle l\'Américain qui a lancé la station.',
  gravette: 'Petite plage de sable publique nichée sous les remparts, près du port, la Gravette est protégée du vent et des vagues : idéale pour les plus petits.',
  'bastion-jaume': 'Sur ce bastion qui avance dans le port se dresse le Nomade, sculpture de 8 m de l\'artiste Jaume Plensa, exposée ici en 2007 puis installée pour toujours en 2010. « Jaume », c\'est Jacques en provençal.',
  bernardin: 'Construite au XVIe siècle et dédiée à saint Bernardin de Sienne, cette chapelle de la vieille ville garde une porte latérale datée de 1581. Elle abrite les statues de saint Roch, saint Sébastien et saint Bernardin.',
  'bois-garoupe': 'Ce bois au bord de la mer appartient au Conservatoire du littoral, qui protège les rivages de France. On y accède par le chemin du Calvaire, qui monte vers le plateau de la Garoupe.',
  posidonia: 'Installé dans l\'ancienne batterie du Graillon, au Cap d\'Antibes, cet espace fait découvrir les grands milieux de la Méditerranée, dont l\'herbier de posidonie, une plante à fleurs qui ne pousse que dans cette mer.',
  'street-art': 'Depuis 2020, le festival Coul\'Heures d\'Automne invite des artistes à peindre d\'immenses fresques sur les murs d\'Antibes : plus de 50 œuvres forment un musée à ciel ouvert, comme le poisson volant de l\'artiste Ardif.',
  tirepoil: 'Long d\'environ 5 km, le sentier du Littoral fait le tour de la pointe du Cap, de la plage de la Garoupe à la villa Eilenroc. Son tronçon de Tire-Poil doit son nom au vent qui décoiffe les promeneurs. C\'était autrefois le chemin des douaniers.',
  calvaire: 'Ce chemin de pierre monte de la plage de la Salis au plateau de la Garoupe. Il est bordé de petits oratoires sculptés et, au sommet, d\'un oratoire dessiné par Raymond Peynet.',
  vaugrenier: 'Le parc naturel départemental de Vaugrenier, à Villeneuve-Loubet, abrite le dernier étang naturel d\'eau douce de la côte des Alpes-Maritimes, refuge des hérons, des aigrettes et des canards. On y trouve aussi les ruines d\'un temple dédié à Mercure.',
  'place-nationale': 'Cœur de la vieille ville, la place Nationale accueille la colonne inaugurée en 1818 pour remercier Antibes d\'avoir fermé ses portes à Napoléon en 1815. Le kiosque à musique actuel a été inauguré le 21 juin 2017, jour de la Fête de la musique.',
  cathedrale: 'Siège de l\'évêque d\'Antibes du Ve siècle jusqu\'en 1244, la cathédrale Notre-Dame a été plusieurs fois reconstruite. Sa façade, abîmée par un bombardement en 1746 et restaurée grâce au roi Louis XV, voisine avec une tour de guet carrée d\'environ 30 m.',
  martyrs: 'Cette place animée du centre-ville porte le nom des résistants d\'Antibes, qui ont lutté contre l\'occupation pendant la Seconde Guerre mondiale. Des stèles leur rendent hommage.',
  'de-gaulle': 'Grande place du centre-ville, la place du Général-de-Gaulle est un carrefour de bus et un lieu de rendez-vous. Tout près, le passage Michel-Genty cache le poisson volant géant de l\'artiste Ardif.',
  albert1: 'Ce square ombragé domine la plage du Ponteil et offre un point de vue sur la mer, la vieille ville et le Cap d\'Antibes.',
  ponteil: 'Crique de sable abritée entre les remparts de la vieille ville et le Cap d\'Antibes, la plage du Ponteil est longée d\'une promenade plantée d\'arbres.',
  ondes: 'Première plage du Cap d\'Antibes après Juan-les-Pins, la plage des Ondes est une plage de sable publique très appréciée des habitants, face aux îles de Lérins.',
  ilette: 'Au sud-ouest du Cap d\'Antibes, la pointe de l\'Îlette marque l\'entrée du golfe Juan, où Napoléon a débarqué en 1815. Elle fait face aux îles de Lérins et aux montagnes de l\'Estérel.',
  gallice: 'Construit à partir de 1962 à l\'entrée du Cap, le Port Gallice est réputé pour son plan d\'eau calme, très bien abrité du vent, face au golfe Juan et aux îles de Lérins.',
  'palais-congres': 'À deux pas de la Pinède, le Palais des Congrès de Juan-les-Pins accueille spectacles et événements ; l\'Office de tourisme est installé à la même adresse.',
  'saint-jean': 'L\'une des plus anciennes chapelles d\'Antibes, autrefois liée à l\'abbaye de Lérins, la chapelle Saint-Jean est protégée comme monument historique depuis 1989. Elle appartient à des propriétaires privés : on l\'admire de l\'extérieur.',
  school: 'Installée depuis 2019 dans l\'ancienne école de la Croix-Rouge, La sChOOl est un centre d\'art urbain et de musiques actuelles. Son jardin est une galerie de fresques à ciel ouvert.',
  cerutti: 'Petit square du quartier de la Croix-Rouge, avec un terrain pour se dépenser en famille.',
  semboules: 'Parc de quartier rénové en 2024, avec un château en bois pour jouer, un amphithéâtre de 250 places, des toilettes sèches à lombricompostage et de nouveaux arbres plantés pour la biodiversité.',
  estagnol: 'Parc de quartier d\'Antibes qui accueille chaque printemps les Printanières d\'Estagnol, une fête pour les familles.',
  combes: 'Aire de jeux du quartier des Combes, pour grimper, glisser et se balancer en famille.',
  fontonne: 'Square du quartier de la Fontonne, au nord d\'Antibes, pour une pause jeux en famille.',
  bouillides: 'À Sophia Antipolis, le parc des Bouillides offre aire de jeux, pique-nique et balades. Un sentier y suit l\'aqueduc romain de la Bouillide, qui apportait l\'eau jusqu\'à Antipolis.',
};

const Q = (id, types, title, easy, hard, q, choices, explain) => ({ id, kind: 'quiz', types, title, easy, hard, quiz: { q, choices, answer: 0, explain } });
const HIST = ['detective', 'treasure', 'imaginary'];
const NAT = ['nature', 'detective'];

// Questions ciblées supplémentaires par lieu
export const DETAIL_STEPS = {
  'vieil-antibes': [
    Q('va-phocee', HIST, 'Les marins de Phocée', 'Il y a plus de 2 300 ans, des marins grecs ont fondé une ville ici.', 'Les fondateurs d\'Antipolis venaient de la même cité grecque que ceux qui ont fondé Marseille.',
      'D\'où venaient les marins grecs qui ont fondé Antipolis ?', ['De Phocée, une cité grecque', 'De Paris', 'D\'Amérique'],
      'Les Phocéens, des marins grecs, ont fondé Marseille, puis des comptoirs le long de la côte, comme Antipolis.'),
  ],
  'fort-carre': [
    Q('fc-vauban2', HIST, 'Le projet de Vauban', 'Le grand ingénieur Vauban est venu plusieurs fois à Antibes.', 'Vauban avait un grand projet pour le Fort Carré, qui n\'a jamais été réalisé.',
      'Que voulait faire Vauban du Fort Carré ?', ['Le transformer en citadelle, mais c\'était trop cher', 'Le démolir', 'En faire une piscine'],
      'Vauban voulait en faire une citadelle, mais le roi a refusé : c\'était trop cher. La silhouette du fort est restée celle du XVIe siècle.'),
    Q('fc-1998', ['detective', 'challenge'], 'Les portes s\'ouvrent', 'Pendant longtemps, le fort était réservé aux soldats.', 'Le fort n\'est ouvert aux visiteurs que depuis peu de temps.',
      'Depuis quand peut-on visiter le Fort Carré ?', ['Depuis 1998', 'Depuis 1515', 'Depuis hier'],
      'Le Fort Carré est ouvert au public depuis 1998. Du chemin de ronde, à 43 m de hauteur, la vue fait le tour complet de l\'horizon.'),
  ],
  'port-vauban': [
    Q('pv-19', ['detective', 'challenge'], 'Les géants du quai', 'Le quai des Milliardaires accueille des bateaux immenses.', 'Compte les très grands yachts amarrés au quai Camille-Rayon.',
      'Combien de superyachts le quai des Milliardaires peut-il accueillir ?', ['Jusqu\'à 19', 'Jusqu\'à 2', 'Jusqu\'à 1 000'],
      'Achevé en 1986, le quai Camille-Rayon peut recevoir jusqu\'à 19 superyachts de 70 à 165 m.'),
  ],
  picasso: [
    Q('pc-dor', HIST, 'L\'invitation', 'En 1946, quelqu\'un a proposé à Picasso de peindre dans le château.', 'Le conservateur du musée Grimaldi a prêté une partie du château à Picasso.',
      'Qui a invité Picasso à peindre au château en 1946 ?', ['Le conservateur du musée, Romuald Dor de la Souchère', 'Le roi de France', 'Un pirate'],
      'Romuald Dor de la Souchère, premier conservateur du musée Grimaldi, a offert à Picasso un atelier dans le château.'),
    Q('pc-67', ['challenge', 'detective'], 'Le calcul du peintre', 'Picasso a laissé 23 tableaux et 44 dessins à Antibes.', 'Fais le calcul de tête : 23 tableaux + 44 dessins…',
      'Combien d\'œuvres Picasso a-t-il laissées en tout à Antibes ?', ['67', '12', '1 000'],
      '23 + 44 = 67 œuvres ! Elles ont été présentées au public dès 1947.'),
  ],
  archeo: [
    Q('ar-1963', HIST, 'L\'ouverture du musée', 'Ce musée est né grâce aux trésors trouvés sous la mer.', 'Les épaves ont été découvertes dans les années 1950 : le musée a ouvert juste après.',
      'En quelle année le musée d\'Archéologie a-t-il ouvert ?', ['1963', '1789', '2020'],
      'Le musée a ouvert en 1963, après la découverte de nombreuses épaves au large d\'Antibes.'),
  ],
  garoupe: [
    Q('ga-1836', HIST, 'Le premier phare', 'Avant le phare actuel, il y en a eu un autre.', 'Le premier phare de la Garoupe a été construit au XIXe siècle.',
      'En quelle année a-t-on construit le premier phare de la Garoupe ?', ['1836', '1066', '2010'],
      'Le premier phare d\'Antibes, une tour ronde, a été construit en 1836. Détruit en 1944, il a été remplacé par le phare actuel.'),
    Q('ga-1506', ['detective', 'treasure'], 'Le plus vieux merci', 'Dans la chapelle, les marins ont laissé des objets pour dire merci.', 'Parmi les 300 ex-votos de la chapelle, l\'un est très, très ancien.',
      'De quand date le plus ancien ex-voto de la chapelle ?', ['1506', '1990', '1950'],
      'Le plus ancien ex-voto date de 1506 : il a plus de 500 ans !'),
  ],
  eilenroc: [
    Q('ei-loudon', HIST, 'Le propriétaire', 'La villa a été construite pour un homme qui avait gouverné un pays lointain.', 'Le premier propriétaire avait dirigé une colonie néerlandaise en Asie.',
      'Pour qui la villa Eilenroc a-t-elle été construite ?', ['Hugh-Hope Loudon, ancien gouverneur des Indes néerlandaises', 'Napoléon', 'Picasso'],
      'La villa a été achevée en 1867 pour Hugh-Hope Loudon. Son nom est le prénom de son épouse, Cornélie, écrit à l\'envers.'),
    Q('ei-aout', NAT, 'L\'été dangereux', 'La villa ferme ses portes pendant un mois d\'été.', 'En plein été, la villa ferme pour protéger la nature. Pourquoi ?',
      'Pourquoi la villa Eilenroc est-elle fermée en août ?', ['À cause du risque d\'incendie', 'Parce que les roses dorment', 'Pour les vacances des pirates'],
      'En août, la chaleur et la sécheresse augmentent le risque d\'incendie : le parc est fermé par précaution.'),
  ],
  'juan-plage': [
    Q('jp-1882', HIST, 'La naissance de Juan', 'Juan-les-Pins n\'a pas toujours existé : c\'est un quartier assez récent.', 'Juan-les-Pins a reçu son nom un jour précis du XIXe siècle.',
      'Quand Juan-les-Pins est-elle née ?', ['Le 12 mars 1882', 'En l\'an 1000', 'En 2001'],
      'Le 12 mars 1882, Antibes a créé un nouveau quartier entre les plages de sable et les pins : Juan-les-Pins.'),
    Q('jp-monet4', ['detective', 'photo', 'imaginary'], 'Le séjour du peintre', 'Le peintre Claude Monet a peint ces plages.', 'Monet a peint 39 tableaux pendant son séjour à Antibes.',
      'Combien de temps Claude Monet est-il resté à Antibes en 1888 ?', ['Environ quatre mois', 'Une heure', 'Dix ans'],
      'De janvier à mai 1888, Monet a séjourné à Antibes et a peint 39 tableaux, sur les conseils de l\'écrivain Guy de Maupassant.'),
  ],
  thuret: [
    Q('th-1878', HIST, 'Le cadeau du jardin', 'Après la mort de son créateur, le jardin a été offert.', 'En 1878, le jardin a changé de propriétaire pour continuer la recherche.',
      'À qui le jardin Thuret a-t-il été légué en 1878 ?', ['À l\'État français', 'À un pirate', 'À un écureuil'],
      'Le jardin a été légué à l\'État en 1878. Depuis 1927, ce sont des chercheurs de l\'INRAE qui s\'en occupent.'),
  ],
  marche: [
    { id: 'ma-halle', kind: 'observe', types: ['detective', 'photo'], title: 'La grande halle',
      easy: 'Lève les yeux : en quelle matière est le toit de la halle ?', hard: 'Observe la charpente de la halle : comment tient-elle debout ?',
      fact: 'Le marché provençal se tient sous une halle en fer, sur le cours Masséna.' },
    Q('ma-artisans', ['detective', 'imaginary'], 'Le marché de l\'après-midi', 'Le matin, on vend des fruits et des légumes ici.', 'L\'après-midi, la halle change complètement de visage.',
      'Qui s\'installe sous la halle l\'après-midi ?', ['Des artisans d\'art : peintres, sculpteurs, céramistes', 'Des dinosaures', 'Personne'],
      'L\'après-midi, la halle accueille le marché des artisans : peintres, sculpteurs et céramistes y exposent leurs créations.'),
  ],
  remparts: [
    Q('re-1895', HIST, 'La grande démolition', 'Autrefois, des remparts entouraient toute la ville.', 'À la fin du XIXe siècle, la ville a décidé d\'abattre la plupart de ses murs.',
      'En quelle année a-t-on commencé à démolir les remparts d\'Antibes ?', ['1895', '1500', '2015'],
      'La démolition a commencé en 1895. Seuls les remparts du bord de mer ont été gardés : ils soutiennent les maisons.'),
  ],
  peynet: [
    Q('pe-1950', HIST, 'L\'arrivée du dessinateur', 'Raymond Peynet a choisi de vivre à Antibes.', 'Peynet est né en 1908 et s\'est installé à Antibes à 42 ans.',
      'En quelle année Raymond Peynet s\'est-il installé à Antibes ?', ['1950', '1850', '2050'],
      'Raymond Peynet (1908-1999) s\'est installé à Antibes en 1950.'),
    Q('pe-ecole', ['detective', 'imaginary'], 'Avant le musée', 'Ce bâtiment n\'a pas toujours été un musée.', 'Observe la façade : à quoi servait ce bâtiment au XIXe siècle ?',
      'Qu\'y avait-il dans ce bâtiment avant le musée ?', ['Une école', 'Une boulangerie', 'Une prison'],
      'Le musée Peynet est installé dans une ancienne école du XIXe siècle, sur la place Nationale.'),
  ],
  exflora: [
    { id: 'ex-labyrinthe', kind: 'challenge', types: ['challenge', 'imaginary'], title: 'Le labyrinthe vert', coop: true, timer: 120,
      easy: 'Trouvez le labyrinthe d\'arbustes taillés et cherchez la sortie ensemble !', hard: 'Traversez le labyrinthe en moins de 2 minutes, sans faire demi-tour plus de deux fois.',
      fact: 'Exflora possède un labyrinthe d\'arbustes taillés, comme dans les jardins de la Renaissance.' },
    { id: 'ex-islam', kind: 'observe', types: ['nature', 'detective'], title: 'Les canaux du jardin de l\'Islam',
      easy: 'Dans le jardin de l\'Islam, suis le chemin de l\'eau.', hard: 'Suis les petits canaux en terre cuite : d\'où vient l\'eau, et où va-t-elle ?',
      fact: 'Le jardin de l\'Islam d\'Exflora est irrigué par des canaux en terre cuite, comme les jardins anciens du monde arabe.' },
  ],
  brague: [
    Q('br-sentiers', NAT, 'Les deux sentiers', 'Le parc a deux sentiers aménagés pour découvrir la nature.', 'L\'un des sentiers longe la rivière, l\'autre traverse la forêt méditerranéenne.',
      'Comment s\'appellent les deux sentiers aménagés du parc ?', ['La Rine et le Bruguet', 'Le Tic et le Tac', 'Le Nord et le Sud'],
      'Le sentier de la Rine présente les milieux méditerranéens ; celui du Bruguet longe la rivière et sa ripisylve.'),
  ],
  salis: [
    Q('sa-maupassant', ['detective', 'imaginary', 'photo'], 'Le conseil de l\'écrivain', 'Le peintre Monet est venu peindre ici sur les conseils d\'un ami écrivain.', 'Un célèbre écrivain du XIXe siècle a conseillé à Monet de séjourner à Antibes.',
      'Quel écrivain a conseillé à Monet de venir à Antibes ?', ['Guy de Maupassant', 'Victor Hugo', 'Jules Verne'],
      'C\'est Guy de Maupassant qui a conseillé à Monet de loger à Antibes, au Château de la Pinède, en 1888.'),
  ],
  tirepoil: [
    Q('tp-5km', ['challenge', 'nature'], 'La longueur du sentier', 'Ce sentier fait le tour de la pointe du Cap.', 'Le sentier va de la plage de la Garoupe à la villa Eilenroc. Combien de temps faut-il ?',
      'Quelle est la longueur du sentier du Littoral ?', ['Environ 5 km', '50 m', '500 km'],
      'Le sentier fait environ 5 km : comptez 1 h 30 à 2 h en prenant le temps d\'admirer la mer.'),
  ],
  posidonia: [
    Q('po-mediterranee', NAT, 'Une plante unique', 'La posidonie ne pousse pas n\'importe où.', 'La posidonie est une plante endémique : qu\'est-ce que ça veut dire ?',
      'Où pousse la posidonie ?', ['Seulement en Méditerranée', 'Partout dans le monde', 'Dans les déserts'],
      'La posidonie ne pousse qu\'en Méditerranée. Ses prairies sous-marines abritent de nombreux poissons.'),
  ],
  jazz: [
    Q('jz-capron', ['detective', 'treasure'], 'Les ateliers des moulages', 'Les empreintes ont été fabriquées par des artisans de la région.', 'Les moulages viennent d\'une ville voisine, célèbre pour ses céramiques.',
      'Où les moulages des mains ont-ils été fabriqués ?', ['Dans les ateliers Roger Capron, à Vallauris', 'À Paris', 'Sur la Lune'],
      'Les 45 premiers moulages ont été réalisés de 1992 à 2000 dans les ateliers Roger Capron, à Vallauris, ville de la céramique.'),
  ],
};

// Badges « raisons de revenir »
export const REPLAY_BADGES = [
  { id: 'm-1', name: 'Maître des lieux', emoji: '👑', desc: 'Maîtriser un lieu : découvrir au moins 80 % de ses missions', cond: s => (s.mastered || 0) >= 1 },
  { id: 'm-5', name: 'Seigneur d’Antibes', emoji: '👑', desc: 'Maîtriser 5 lieux', cond: s => (s.mastered || 0) >= 5 },
  { id: 'm-15', name: 'Gardien de la cité', emoji: '🏰', desc: 'Maîtriser 15 lieux', cond: s => (s.mastered || 0) >= 15 },
  { id: 'w-1', name: 'Défi relevé', emoji: '🎯', desc: 'Relever un défi de la semaine', cond: s => (s.weekly || 0) >= 1 },
  { id: 'w-5', name: 'Champion de la semaine', emoji: '🎯', desc: 'Relever 5 défis de la semaine', cond: s => (s.weekly || 0) >= 5 },
  { id: 'w-15', name: 'Légende des défis', emoji: '🏆', desc: 'Relever 15 défis de la semaine', cond: s => (s.weekly || 0) >= 15 },
];

// Badges des aventures d'événements (collection « Exceptionnels »)
export const EVENT_BADGES = [
  { id: 'x-coulheures', name: 'Artiste de l’automne', emoji: '🎨', desc: 'Jouer l’aventure du festival Coul’Heures d’Automne (octobre)', cond: (s, a) => a.event === 'coulheures' },
  { id: 'x-printanieres', name: 'Fleur des Printanières', emoji: '🌼', desc: 'Jouer l’aventure des Printanières d’Estagnol (mai)', cond: (s, a) => a.event === 'printanieres' },
];
