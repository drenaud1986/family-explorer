# Family Explorer – Les sorties deviennent des aventures

PWA mobile (HTML/CSS/JS, sans build ni dépendance) qui transforme une sortie à Antibes / Juan-les-Pins en mission : chasse au trésor, enquête, nature, défi photo, challenges ou aventure imaginaire.

**En ligne :** https://drenaud1986.github.io/family-explorer/ (GitHub Pages, dépôt drenaud1986/family-explorer)

## Mettre à jour le site

0. Lancer les contrôles automatiques : `npm test` (Node 22, aucune installation). Ils vérifient la syntaxe de chaque fichier, les fichiers du hors-connexion, la version, les photos et leurs crédits, la cohérence des 306 missions, la version anglaise complète, le générateur d’aventures, la lecture des sauvegardes et le traducteur. Ne publier que si tout est vert.
1. Modifier les fichiers, puis incrémenter la version **aux deux endroits** : `VERSION` dans `sw.js` et dans `js/version.js` (avec la liste des nouveautés dans `WHATS_NEW`). Les téléphones téléchargent la mise à jour en arrière-plan et l’installent tout seuls quand aucune mission n’est en cours, puis affichent « Application mise à jour ».
2. `git add -A`, `git commit -m "…"`, `git push` : GitHub Pages republie le site en une minute environ.

## Lancer en local

```powershell
node tools/serve.mjs 5188
```

Puis ouvrir http://localhost:5188 (sur téléphone, mode « mobile » des outils développeur).

## Installer sur un téléphone

Une PWA doit être servie en **HTTPS**. Déposez le dossier tel quel sur n'importe quel hébergement statique (Netlify, GitHub Pages, Cloudflare Pages, Vercel…), ouvrez l'URL sur le téléphone puis :
- Android / Chrome : menu ⋮ → « Installer l'application » (ou bouton dans l'onglet Famille) ;
- iPhone / Safari : Partager → « Sur l'écran d'accueil ».

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Coquille de l'application et barre d'onglets |
| `css/app.css` | Interface (jetons de couleurs sur `:root`, gros boutons, lisible en plein soleil) |
| `js/data.js` | **Contenu de base** : 12 lieux, missions, 6 types d'aventures, personnages, mots-codes, badges |
| `js/data-extra.js` | **Contenu ajouté** : 4 lieux (Villa Thuret, parc de la Brague, plage de la Salis, musée Peynet), missions supplémentaires, missions de saison, nouveaux scénarios |
| `js/data-antibes2.js` | **Contenus de novembre 2026** : 11 nouveaux lieux (empreintes du jazz, Gravette, bastion Saint-Jaume, Saint-Bernardin, bois de la Garoupe, Hartung-Bergman, Posidonia, street art, Tire-Poil, chemin du Calvaire, Vaugrenier), missions ciblées et anecdotes « Le savais-tu ? » |
| `js/data-antibes3.js` | **Lieux de la 3e vague** : 17 nouveaux lieux (cathédrale, places, squares, parcs, plages, ports, La sChOOl…), découpage Saint-Bernardin / place Nationale, fusions (bastion Saint-André, square Gould, Nomade), suppression de la Fondation Hartung-Bergman |
| `js/data-antibes4.js` | **Contexte de chaque lieu** (« Le lieu en bref ») et questions ciblées, badges « raisons de revenir » |
| `js/data-antibes5.js` | **Missions des petits lieux** (squares, parcs, places, chapelles) ; sources dans `recherche/petits-lieux.md` |
| `js/replay.js` | **Raisons de revenir** : maîtrise de chaque lieu (1 à 3 étoiles, couronne dorée sur la carte), défi de la semaine (+3 étoiles) |
| `js/voice.js` | **Lecture à voix haute** des missions (voix du téléphone, bouton « Écouter » et lecture automatique dans Famille) |
| `js/i18n.js`, `js/en/` | **Version anglaise** : choix de la langue sur l'écran de bienvenue et dans Famille ; contenus traduits dans `js/en/places-*.js`, `misc.js`, `photos.js`, interface dans `js/en/ui.js` (phrase française → anglaise) |
| `js/config.js` | **Réglages du créateur** : nom affiché en crédit et adresse qui reçoit les retours d'expérience |
| `js/feedback.js` | **Retour d'expérience** (Famille › Donner mon avis) : formulaire guidé (type, écran, lieu, mission) qui prépare un e-mail ou copie le message |
| `js/practical.js` | **Infos pratiques** par lieu (poussette, toilettes, point d'eau, ombre, aire de jeux) et filtres ; valeurs indicatives, null = à vérifier |
| `js/events.js` | **Aventures d'événements** datées (Jazz à Juan, Coul'Heures d'Automne, Printanières d'Estagnol, Noël), en français et en anglais |
| `img/photos/` | **Photos hors connexion** : copies de 720 px des photos Wikimedia (crédits inchangés), mises en cache par le service worker |
| `js/updater.js`, `js/version.js` | **Mises à jour automatiques** (jamais pendant une mission) et nouveautés affichées après la mise à jour |
| `img/store/` | **Captures d'écran** de la page de présentation (#/installer), prises avec la démo : `?demo` sur un navigateur sans famille |
| `js/scout.js`, `js/scout-screen.js` | **Mode repérage** (Famille › Repérages de terrain) : fiches de terrain (1 à 3 photos, lieu, position, type, note, idée de question) envoyées par le menu de partage avec `reperages.txt`. Pour intégrer un envoi reçu : lire `reperages.txt` (une fiche par bloc séparé par ---) et les photos nommées lieu-type-date-fiche-n.jpg, puis rédiger les missions dans les fichiers de contenu. |
| `js/sounds.js` | **Bruitages et jingles** enregistrés (13 sons, Wikimedia Commons, licences libres), lecture et réglage du son |
| `css/theme.css` | **Thème v6** (refonte selon la maquette : ciel bleu, boutons jaunes, bulles, écran Aventures, victoire) |
| `img/pistou/`, `img/badges/` | Illustrations fournies : Pistou (10 poses), Capitaine Barbe-Sel (6 poses), badges découpés des planches ; nouvelles émotions prévues dans `recherche/brief-illustrations.md` (déposer les fichiers dans `img/pistou/` : ils sont pris en compte automatiquement) découpés des planches |
| `tools/ImageTool.cs` | Outil de découpe (icône, badges) utilisé depuis PowerShell |
| `js/art.js` | **Kit graphique** SVG maison : mascotte Pistou (5 expressions, 11 costumes), 52 objets et pictogrammes, médailles, carte au trésor illustrée |
| `js/photos.js` | **Photothèque** : 57 photos réelles (Wikimedia Commons) avec auteur, licence et source, et les **fiches photographiques des missions** (`STEP_DETAIL` : photo de référence, point du détail, zoom, indices progressifs) |
| `js/generator.js` | Générateur d'aventures (lieu, âges, durée, type, météo, heure, missions déjà jouées) |
| `js/app.js` | Écrans : Accueil, Explorer, Aventure, Collection, Famille + création / aperçu / souvenir |
| `js/store.js` | Sauvegarde locale (localStorage + photos dans IndexedDB), export / import |
| `js/souvenir.js` | Carte souvenir PNG (titre, date, participants, photos, badges) |
| `sw.js` | Service worker : fonctionnement hors connexion, cache des tuiles de carte |
| `tools/make-icons.mjs` | Regénère les icônes PNG (`node tools/make-icons.mjs`) |

## Ajouter du contenu

Le plus simple est d'ajouter dans `js/data-extra.js` (fusionné automatiquement au chargement), ou directement dans `js/data.js` :
- **un lieu** : ajouter un objet dans `PLACES` (coordonnées, consignes de sécurité, badge, missions) ;
- **une mission** : `{ id, kind, types, title, easy, hard }`, avec `quiz` pour une énigme, `timer` pour un chrono, `wx` pour exiger une météo, `coop` pour une mission d'équipe, `seasons` / `months` pour une mission de saison, `outdoor` pour l'exclure des musées ;
- **un badge** : ajouter une entrée dans `COLLECTIONS` avec sa condition `cond(stats, aventure)`.

Après modification, incrémenter `VERSION` dans `sw.js` pour mettre à jour les téléphones déjà installés.

## Bibliothèque visuelle

Trois familles de visuels, un seul univers « carnet d'explorateur » :
1. **Photographies réelles** (`js/photos.js`) pour reconnaître lieux et objets : bandeau de chaque lieu et « photo de repère » dans certaines missions (pour les énigmes, elle s'affiche une fois la réponse trouvée). Licences libres uniquement (CC0, domaine public, CC BY, CC BY-SA) ; l'auteur et la licence sont affichés sous chaque image et dans **Famille › Crédits**.
2. **Illustrations** (`js/art.js`) : Pistou, le renard explorateur, déguisé selon le guide (pirate, détective, botaniste…) et selon le rôle de chaque enfant.
3. **Éléments de jeu** : objets, pictogrammes de missions, médailles de badges, parchemins, lettres du code, carte au trésor.

Toute la bibliothèque est visible dans l'app : **Famille › Bibliothèque visuelle**.

Pour ajouter une photo : choisir un fichier sous licence libre sur Wikimedia Commons, l'ajouter dans `PHOTOS` (`src` = vignette 960 px, `author`, `license`, `licenseUrl`, `page`) puis l'associer à un lieu (`place`) ou à une mission (`STEP_PHOTOS`).

⚠️ Avant un usage commercial : le Nomade de Jaume Plensa est une œuvre récente protégée, et la France n'a pas de « liberté de panorama » pour les œuvres d'art. Sa photo est sous licence libre, mais l'œuvre elle-même reste protégée. Mieux vaut la retirer ou demander l'accord de l'artiste.

## Services externes (facultatifs)

- Météo : [Open-Meteo](https://open-meteo.com) (sans clé), pour Antibes uniquement ; la position n'est jamais envoyée.
- Carte : Leaflet + tuiles © OpenStreetMap (nécessite internet ; les tuiles vues sont gardées en cache).
- Polices : Google Fonts (Baloo 2, Nunito).
- Photos : copies allégées dans img/photos/ (licences libres de Wikimedia Commons), téléchargées en arrière-plan à l'installation pour le hors-connexion.
