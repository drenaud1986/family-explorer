# Mode repérage — conception

*9 décembre 2026 — décidé avec David RENAUD (créateur de Family Explorer)*

## Intention

Ce que les enfants préfèrent dans Family Explorer, ce sont les missions vraiment liées au lieu : son histoire, un détail précis à chercher, un savoir, une photo de détail. Exemple vécu : au parc Exflora, un panneau présente les variétés de carpes koï du bassin et demande de ne pas les nourrir ; la famille a regardé les poissons pour essayer de les reconnaître. Aucune mission de l'appli ne parle de ce bassin.

Ces détails de terrain (panneaux, plaques, statues, curiosités) ne se trouvent presque jamais en ligne : il faut aller les voir. David va parcourir les lieux pour les repérer, et veut ouvrir l'outil aux parents qui souhaitent s'impliquer. Les repérages lui sont envoyés ; ils sont ensuite transformés en missions lors d'une mise à jour de l'appli (rédaction faite par l'assistant de développement, pas dans l'appli).

## Objectifs

- Sur place, noter un détail en moins d'une minute : photo, lieu, position précise, type de détail, note, idée de question facultative.
- Fonctionner sans réseau (sentiers, musées) ; la position GPS doit être notée même hors connexion.
- Envoyer tous les repérages en une fois par le **menu de partage** du téléphone (e-mail, WhatsApp…), photos en pièces jointes.
- Réservé à ceux qui le souhaitent : invisible tant qu'on ne l'a pas activé.

## Non-objectifs

- Créer des missions jouables dans l'appli : la rédaction des missions reste faite à partir des repérages, lors d'une mise à jour.
- Modifier ou supprimer des missions existantes depuis l'appli.
- Partager les repérages entre familles, ou les afficher dans le jeu.

## À éviter absolument (anti-objectifs)

- Tout envoi automatique de données : rien ne part sans que la personne touche « Envoyer » et choisisse le destinataire dans le menu de partage. Pas de serveur, pas de compte (principe actuel : « tout reste sur le téléphone »).
- Ralentir ou encombrer le jeu pour les familles qui ne participent pas (le module ne doit pas peser sur leur chargement).
- Un formulaire long ou compliqué sur le terrain.
- Perdre un repérage (fermeture de l'appli, mise à jour, téléphone en veille).

## Contraintes

- PWA vanilla JS sans dépendance, déjà en place (`js/app.js`, `js/store.js`, service worker `sw.js`, tests `npm test`).
- Photos rangées dans IndexedDB comme les photos d'aventures (`putPhoto` / `getPhoto`, identifiants `p-` + `uid()`), données dans l'état local (`state`, localStorage `family-explorer-v1`). Les repérages font donc partie de la sauvegarde exportée et de « Tout effacer ».
- `normalizeState` (js/store.js) doit conserver les repérages et neutraliser les valeurs piégées, comme pour les aventures.
- **Partage de fichiers** : `navigator.share({ files })`. Sur Android (Chrome), seuls certains types de fichiers sont acceptés : images, texte brut, PDF, CSV… mais **pas le JSON**. Le récapitulatif doit donc être un fichier **texte brut** (`.txt`), lisible par David et assez structuré pour être relu par un programme.
- Les messageries limitent la taille des pièces jointes (≈ 20-25 Mo pour un e-mail) : l'envoi doit pouvoir se faire en plusieurs fois (par lieu, ou par paquets).
- Les panneaux contiennent du texte : les photos doivent rester lisibles (résolution plus haute que les photos d'aventures, qui sont réduites à 1280 px).
- Sans partage de fichiers disponible (ordinateur), une solution de repli : télécharger le récapitulatif et les photos.
- Français par défaut, anglais complet (dictionnaire `js/en/ui.js`, test « chaque phrase t('…') a sa traduction »).
- Ne jamais tester sur `localhost` ni `127.0.0.1` (données réelles) : `http://127.0.0.2:5188`.

## Approches envisagées

- **A. Module dans l'application actuelle — choisi.** Un écran Famille › Repérages, visible après activation ; photos et données sur le téléphone ; envoi par le menu de partage. Rien de plus à installer, hors connexion, la même appli sert aux parents contributeurs. Inconvénient : l'appli grossit un peu (le module doit se charger seulement à l'usage).
- B. Petite appli séparée réservée aux repérages : le jeu reste intact, mais deux outils à maintenir et une deuxième appli à installer pour les parents. Écartée.
- C. Envoi direct vers un serveur : le plus confortable pour David, mais serveur, comptes et données en ligne, contraire au principe « tout reste sur le téléphone ». Écartée.

## Ce qui a été décidé

- **Activation** : interrupteur « Je participe aux repérages » dans Famille. Une fois activé, l'écran Repérages devient accessible.
- **Accès** : il faut une famille dans l'appli (un parent contributeur crée sa famille comme tout le monde). Pas d'accès « repérages seulement » depuis l'écran de bienvenue.
- **Une fiche de repérage** contient :
  - **de 1 à 3 photos** (au moins une) : par exemple une vue d'ensemble et un gros plan sur le texte d'un panneau ;
  - le lieu : proposé automatiquement d'après la position (lieu le plus proche parmi les 44, s'il est assez près), modifiable dans une liste des 44 lieux plus « Autre endroit » ;
  - la position GPS précise et sa précision, notée au moment où la photo est prise avec l'appli, si disponible ;
  - le type de détail, dans une liste : panneau ou plaque ; détail à trouver ; animal ou plante ; histoire ou savoir ; point de vue ;
  - une note libre ;
  - facultatif : une idée de question et sa réponse ;
  - la date.
- **Fiche faite plus tard** : on peut créer une fiche à la maison avec des photos de la galerie. Dans ce cas, le lieu est choisi à la main et la fiche n'a **pas** de position GPS (marquée « position inconnue »). On ne lit pas la position cachée dans les photos.
- **Liste des repérages** rangée par lieu, avec la possibilité de corriger ou supprimer une fiche avant l'envoi.
- **Envoi** : bouton « Envoyer mes repérages » → menu de partage avec les photos et un récapitulatif texte (lieu, type, note, question, réponse, position, date, nom de chaque photo). Par défaut, seules les fiches pas encore envoyées partent ; on peut renvoyer une fiche déjà envoyée.
- **Après l'envoi** *(choix de conception)* : le menu de partage ne garantit pas que le message est vraiment parti. L'appli demande donc « C'est bien parti ? » ; seulement sur « oui », les fiches sont marquées « envoyées ». La suppression du téléphone est proposée ensuite, jamais automatique.
- **Restauration d'une sauvegarde** *(choix de conception)* : les repérages présents sur le téléphone et absents de la sauvegarde sont conservés (fusion), pour ne jamais perdre une fiche non envoyée.
- **Téléphones** *(choix de conception)* : Android et iPhone. Sur iPhone, Safari peut effacer les données d'une appli non installée au bout d'environ 7 jours sans utilisation : l'écran Repérages rappelle d'installer l'appli et d'envoyer régulièrement ses fiches.
- **Relecture** : rien n'entre directement dans le jeu ; tout passe par David puis par la mise à jour de l'appli.
- **Vie privée** : rappel « photographiez les détails, pas les personnes » ; prénom du contributeur facultatif (pour le remercier dans les Crédits s'il le souhaite), indiqué dans le récapitulatif.

## Laissé au développeur

- La mise en page des écrans et la place exacte des boutons (en suivant le style de l'appli).
- Le nommage des photos envoyées et le format précis du récapitulatif texte (lisible par un humain et par un programme).
- La distance au-delà de laquelle aucun lieu n'est proposé automatiquement.
- Le découpage des envois trop gros et la solution de repli sans partage de fichiers.
- La résolution et la qualité des photos de repérage, tant que le texte d'un panneau reste lisible.
- Les tests automatiques (au minimum : conservation des repérages par `normalizeState`, récapitulatif texte, lieu proposé selon la position, traductions).
