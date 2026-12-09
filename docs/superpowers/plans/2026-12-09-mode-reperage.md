# Mode repérage — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Permettre à David et aux parents volontaires de noter sur place des détails de terrain (1 à 3 photos, lieu, position, type, note, idée de question) et de les lui envoyer par le menu de partage.

**Architecture:** La logique pure (lieu proposé, récapitulatif texte, noms de photos, découpage des envois, nettoyage des fiches) vit dans `js/scout.js`, testable sous Node. L'écran vit dans `js/scout-screen.js`, chargé seulement à l'ouverture de `#/reperages` (aucun poids pour les familles qui ne participent pas). Les fiches sont dans `state.scouting`, leurs photos dans IndexedDB, comme les photos d'aventures.

**Tech Stack:** PWA vanilla JS (modules ES, sans dépendance), IndexedDB, Geolocation, Web Share API (fichiers), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-09-mode-reperage-design.md`

## Global Constraints

- Aucun envoi automatique : rien ne part sans « Envoyer mes repérages » puis le choix dans le menu de partage. Pas de serveur, pas de compte.
- Jamais de perte de fiche : une fiche existe dès sa première photo (brouillon enregistré), survit à la fermeture de l'appli, aux mises à jour et à la restauration d'une sauvegarde (fusion des fiches non envoyées).
- Accès : il faut une famille ; le mode s'active dans Famille par l'interrupteur « Je participe aux repérages » (`state.settings.scout === true`).
- Fiche : 1 à 3 photos ; lieu parmi les 44 ou `null` (« Autre endroit ») ; position + précision seulement si la photo est prise avec l'appli ; types `panneau`, `detail`, `nature`, `savoir`, `vue` ; note ; question et réponse facultatives ; dates de création et d'envoi.
- Le récapitulatif envoyé est un fichier **texte brut** `reperages.txt` (Android refuse le JSON en partage).
- Photos de repérage réduites à **2000 px** de côté, qualité JPEG 0,85 (texte des panneaux lisible).
- Lieu proposé automatiquement seulement si le lieu le plus proche est à **300 m** au plus.
- Envoi par paquets d'au plus **20 Mo** et **10 fichiers** (photos + récapitulatif).
- Après le menu de partage : « C'est bien parti ? » ; seul « oui » marque les fiches `sentAt`. Suppression proposée ensuite, jamais automatique.
- Français par défaut, anglais complet (`js/en/ui.js`), version **fe-v13** aux deux endroits.
- Ne jamais tester sur `localhost` ou `127.0.0.1` : `http://127.0.0.2:5188`.

## Review Focus

1. **Position refusée ou trop lente** (permission refusée, pas de signal GPS en forêt) : la photo est gardée, la fiche passe en « position inconnue », aucune attente bloquante → test dans la tâche 3 (`captureEntryPosition` avec un géolocalisateur qui échoue).
2. **Stockage plein pendant l'enregistrement d'une photo** : message clair, la fiche garde les photos déjà enregistrées, pas de fiche à moitié corrompue → test dans la tâche 2 (`addPhoto` refusé quand `putPhoto` échoue).
3. **Menu de partage annulé** (AbortError) ou indisponible (ordinateur) : rien n'est marqué envoyé ; solution de repli par téléchargement → test dans la tâche 4.
4. **Restauration d'une ancienne sauvegarde avec des fiches non envoyées sur le téléphone** : elles restent → test dans la tâche 2.
5. **Fiche saisie à moitié puis appli fermée** : au retour, le brouillon est dans la liste avec ses photos → vérification manuelle dans la tâche 3.

---

### Task 1: Logique des repérages (`js/scout.js`)

**Files:**
- Create: `js/scout.js`
- Test: `tests/scout.test.js`

**Interfaces:**
- Produces (toutes exportées, pures, sans DOM) :
  - `SCOUT_TYPES: Array<[id, libelléFR]>` = `[['panneau', 'Panneau ou plaque'], ['detail', 'Détail à trouver'], ['nature', 'Animal ou plante'], ['savoir', 'Histoire ou savoir'], ['vue', 'Point de vue']]`
  - `suggestPlace(lat: number, lng: number, places: Place[], maxKm = 0.3) → string | null` (id du lieu le plus proche, ou `null` au-delà de `maxKm`)
  - `photoFileName(entry, index: number, places) → string` : `<idLieu|autre>-<type>-<AAAAMMJJ>-<idFiche>-<index+1>.jpg`
  - `buildReport(entries, places, { author = '', appVersion }) → string` : en-tête (date, auteur, version, nombre de fiches), puis un bloc par fiche avec des lignes `Clé : valeur` (Lieu, Type, Date, Position « lat, lng (± précision m) » ou « inconnue », Note, Question, Réponse, Photos = noms de fichiers) séparés par `---`
  - `planBatches(items: {name, size}[], maxBytes = 20e6, maxFiles = 10) → Array<items[]>` : un récapitulatif est ajouté par l'appelant ; garde l'ordre ; une photo plus grosse que `maxBytes` part seule
  - `normalizeScouting(list) → Entry[]` : garde les fiches dont `id` est valide (`/^[\w-]{1,40}$/`), `photoIds` (1 à 3, ids valides), `type` dans `SCOUT_TYPES` (sinon `detail`), textes coupés (note 1000, question/réponse 300), `lat/lng/accuracy` nombres ou `null`
  - `mergeScouting(current, incoming) → Entry[]` : fiches de `incoming`, plus celles de `current` absentes de `incoming` (par `id`)

- [ ] **Step 1: Write the failing tests** dans `tests/scout.test.js` :
  - `suggestPlace` : coordonnées du Fort Carré → `'fort-carre'` ; point à 1 km en mer (43.55, 7.20) → `null`.
  - `photoFileName({ id: 'ab12', placeId: 'exflora', type: 'panneau', createdAt: '2026-12-07T10:00:00Z' }, 0, PLACES)` → `'exflora-panneau-20261207-ab12-1.jpg'` ; `placeId: null` → commence par `autre-`.
  - `buildReport` sur 2 fiches (une avec position, une sans) : contient `Lieu : Parc Exflora`, `Position : inconnue`, `Photos : exflora-panneau-…-1.jpg`, l'auteur s'il est donné, et un `---` entre les fiches.
  - `planBatches` : 12 photos de 1 Mo → 2 paquets (10 puis 2) ; 3 photos de 9 Mo → 2 paquets (2 puis 1) ; une photo de 25 Mo → seule dans son paquet.
  - `normalizeScouting` écarte une fiche sans photo, un id piégé `'x"><img>'`, coupe une note de 5000 caractères à 1000, ramène un type inconnu à `detail`, garde au plus 3 photos.
  - `mergeScouting` : fiche `b` seulement sur le téléphone → présente après fusion ; même `id` des deux côtés → version de la sauvegarde.
- [ ] **Step 2: Run** `node --test tests/scout.test.js` — Expected: FAIL (module absent).
- [ ] **Step 3: Implement** `js/scout.js` (distance : même formule que `nearestPlace` dans `js/generator.js` ; ne pas importer `generator.js`, recevoir `places` en paramètre).
- [ ] **Step 4: Run** `node --test tests/scout.test.js` puis `npm test` — Expected: PASS, suite entière verte (le test « tous les modules sont listés pour le hors-connexion » échoue tant que `js/scout.js` n'est pas dans `FILES` de `sw.js` : l'ajouter).
- [ ] **Step 5: Commit** `git add js/scout.js tests/scout.test.js sw.js` — `git commit -m "Repérages : logique (lieu proposé, récapitulatif, paquets)"`

### Task 2: Stockage des fiches

**Files:**
- Modify: `js/store.js` (`normalizeState`, `applyBackup`, nouvelle fonction `addPhotoToEntry`)
- Test: `tests/scout.test.js`

**Interfaces:**
- Consumes: `normalizeScouting`, `mergeScouting` (Task 1).
- Produces:
  - `normalizeState` renvoie toujours `scouting: Entry[]` (défaut `[]`), passé par `normalizeScouting` ; `settings.scout` booléen, `settings.scoutName` texte ≤ 40.
  - `applyBackup` : `next.scouting = mergeScouting(state.scouting, next.scouting)` avant `replaceState`.
  - `addPhotoToEntry(entry, blob, put = putPhoto) → Promise<string>` : refuse au-delà de 3 photos, enregistre le blob avec `put(id, blob)` (id `'p-' + uid()`), l'ajoute à `entry.photoIds`, sauvegarde ; si `put` échoue, `entry.photoIds` est inchangé et la promesse est rejetée.

- [ ] **Step 1: Write the failing tests** (fichier `tests/scout.test.js`, avec un `localStorage` simulé avant l'import de `store.js`, comme `tests/reset.test.js` ; `put` simulé passé en paramètre) :
  - `normalizeState({ ... })` sans `scouting` → `scouting: []` ; avec une fiche valide → conservée telle quelle.
  - Restauration : état courant avec la fiche non envoyée `b`, sauvegarde contenant `a` → après `applyBackup`, `state.scouting` contient `a` et `b`.
  - `addPhotoToEntry` avec un `putPhoto` qui échoue (stockage plein simulé) → rejet, `photoIds` inchangé ; 4e photo → rejet « 3 photos au plus ».
- [ ] **Step 2: Run** `node --test tests/scout.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** les trois changements dans `js/store.js`.
- [ ] **Step 4: Run** `npm test` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Repérages : stockage, fusion à la restauration"`

### Task 3: Écran Repérages et prise de photo

**Files:**
- Create: `js/scout-screen.js` (rendu de `#/reperages` et de la fiche, actions)
- Modify: `js/app.js` (route `reperages` chargée par `import('./scout-screen.js')` à la première ouverture ; interrupteur et prénom facultatif dans Famille ; lien « Mes repérages » dans Famille quand actif ; gestion du champ photo de repérage dans l'écouteur `change` vers `js/app.js:1452`), `js/store.js` (`resizeImage(file, max, quality = 0.82)`), `js/scout.js` (`captureEntryPosition`), `js/en/ui.js`, `sw.js` (`FILES`), `css/theme.css`
- Test: `tests/scout.test.js`, `tests/english.test.js` (existant)

**Interfaces:**
- Consumes: `SCOUT_TYPES`, `suggestPlace` (Task 1) ; `addPhotoToEntry` (Task 2) ; `PLACES`, `resizeImage(file, 2000)`, `t()`.
- Produces:
  - `captureEntryPosition(geo = navigator.geolocation, timeoutMs = 10000) → Promise<{lat, lng, accuracy} | null>` exportée par `js/scout.js` (ajout à la Task 1 du fichier) : `null` si refus, absence ou délai dépassé, jamais de rejet.
  - Écran : liste par lieu (brouillons, à envoyer, envoyées), bouton « Nouveau repérage » ; fiche : 1 à 3 photos (« Prendre une photo » = appareil, position notée à cet instant ; « Choisir dans la galerie » = pas de position, lieu à choisir), lieu (proposé puis modifiable, 44 lieux + « Autre endroit »), type, note, question, réponse ; enregistrement à chaque champ modifié ; supprimer la fiche (confirmation) ; rappel « photographiez les détails, pas les personnes » ; sur iPhone non installé, rappel d'installer l'appli et d'envoyer régulièrement.
  - `resizeImage(file, max)` accepte déjà `max` : appeler avec `2000` et qualité 0,85 (ajouter un 3e paramètre `quality = 0.82` à `resizeImage` dans `js/store.js`).

- [ ] **Step 1: Write the failing tests** : `captureEntryPosition` avec un faux géolocalisateur qui renvoie une position → `{lat, lng, accuracy}` ; qui appelle l'erreur → `null` ; qui ne répond jamais avec `timeoutMs = 50` → `null`.
- [ ] **Step 2: Run** `node --test tests/scout.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `captureEntryPosition`, puis `js/scout-screen.js` et les branchements de `js/app.js` ; toutes les phrases passent par le dictionnaire anglais.
- [ ] **Step 4: Run** `npm test` — Expected: PASS (dont « chaque phrase t('…') a sa traduction » et « tous les modules sont listés »).
- [ ] **Step 5: Vérifier sur `http://127.0.0.2:5188`** au format téléphone : activer dans Famille ; créer une fiche avec 2 photos, choisir le type, écrire une note ; fermer et rouvrir l'onglet → la fiche est là avec ses 2 photos ; refuser la position → « position inconnue » ; une famille sans le mode activé ne voit rien et ne charge pas `scout-screen.js` (onglet Réseau).
- [ ] **Step 6: Commit** `git commit -m "Repérages : écran, photos, lieu et position"`

### Task 4: Envoi par le menu de partage

**Files:**
- Modify: `js/scout-screen.js`, `js/en/ui.js`
- Test: `tests/scout.test.js`

**Interfaces:**
- Consumes: `buildReport`, `photoFileName`, `planBatches` (Task 1) ; `getPhoto` (`js/store.js`) ; `APP_VERSION` (`js/feedback.js`).
- Produces: `shareScouting(entries, { share = navigator.share?.bind(navigator), canShare = navigator.canShare?.bind(navigator), download }) → Promise<'shared' | 'cancelled' | 'downloaded'>` exportée par `js/scout-screen.js` : construit les fichiers (photos nommées par `photoFileName`, `reperages.txt` en `text/plain` dans chaque paquet), partage paquet par paquet ; `AbortError` → `'cancelled'` sans rien marquer ; pas de partage de fichiers → appelle `download(file)` pour chaque fichier et renvoie `'downloaded'`. L'écran, sur `'shared'` ou `'downloaded'`, demande « C'est bien parti ? » puis, sur « oui », met `sentAt` sur les fiches envoyées, sauvegarde, et propose « Supprimer les fiches envoyées du téléphone ? ». Bouton « Renvoyer » sur une fiche envoyée.

- [ ] **Step 1: Write the failing tests** (avec de faux `share`, `canShare`, `download`, et des photos de tailles connues) :
  - 2 fiches, 3 photos → `share` appelé une fois avec 4 fichiers dont `reperages.txt` de type `text/plain` ; résultat `'shared'`.
  - 12 photos → `share` appelé 2 fois, chaque appel contient `reperages.txt`.
  - `share` qui rejette une `AbortError` → `'cancelled'`.
  - `canShare` absent → `download` appelé pour chaque fichier, résultat `'downloaded'`.
- [ ] **Step 2: Run** `node --test tests/scout.test.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `shareScouting` et le parcours d'écran décrit dans *Produces*.
- [ ] **Step 4: Run** `npm test` — Expected: PASS.
- [ ] **Step 5: Vérifier sur `http://127.0.0.2:5188`** : « Envoyer mes repérages » ; sur ordinateur, les fichiers se téléchargent ; répondre « non » à « C'est bien parti ? » → les fiches restent « à envoyer » ; « oui » → « envoyées », puis suppression proposée.
- [ ] **Step 6: Commit** `git commit -m "Repérages : envoi par le menu de partage"`

### Task 5: Version et documentation

**Files:**
- Modify: `sw.js`, `js/version.js` (fe-v13 ; `WHATS_NEW['fe-v13']` FR/EN : « Nouveau : le mode repérage, pour proposer des détails de terrain à transformer en missions »), `README.md` (ligne pour `js/scout.js` et `js/scout-screen.js`, et comment intégrer un envoi reçu)

- [ ] **Step 1: Run** `npm test` après la montée de version — Expected: PASS (test « la version est la même dans sw.js et js/version.js » et « nouveautés »).
- [ ] **Step 2: Commit** `git commit -m "Mode repérage, version fe-v13"`
