# Points mineurs de la revue de code — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Régler les 4 points mineurs laissés de côté par la revue de code : sons et polices servis par l'application (plus de requêtes vers Wikimedia et Google), badges vides sur la carte souvenir, ménage des vieilles aventures abandonnées.

**Architecture:** PWA vanilla JS (modules ES, sans build). Les sons et polices deviennent des fichiers locaux mis en cache par le service worker, comme les photos (`img/photos/`, cache `photos-v1`). Le badge « dessiné » reçoit une option sans photo pour la carte souvenir (canvas). Le ménage est une fonction pure de `js/store.js`, appelée au démarrage.

**Tech Stack:** HTML/CSS/JS sans dépendance, service worker, tests `node --test` (Node 22), PowerShell + `curl` pour les téléchargements ponctuels.

**Spec:** revue de code du 9 décembre 2026 (deux relecteurs) : relecteur A, points mineurs 1 (sauvegarde qui grossit), 9 (sons opaques en cache) et 12 (requêtes vers Google Fonts) ; relecteur B, point mineur 7 (badges vides sur la carte souvenir).

## Global Constraints

- Aucune dépendance npm ; tout doit marcher hors connexion après la première visite.
- Chaque fichier ajouté au hors-connexion doit apparaître dans `sw.js` (`FILES`, `PHOTO_FILES` ou nouvelle liste) : le test `tests/files.test.js` le vérifie.
- Crédits et licences conservés pour chaque son (auteur, licence, page Commons, inchangés) ; polices sous licence SIL OFL 1.1, à citer dans Famille › Crédits.
- Jamais de perte de données de la famille : le ménage ne touche ni l'aventure en cours, ni une aventure terminée, ni une aventure qui a des photos.
- Incrémenter la version aux deux endroits (`sw.js` et `js/version.js`, avec `WHATS_NEW`) : `fe-v12`.
- `npm test` doit rester entièrement vert à la fin de chaque tâche.
- Ne jamais tester dans le navigateur sur `localhost` ou `127.0.0.1` (données réelles) : utiliser `http://127.0.0.2:5188`.

## Review Focus

1. **Téléphones déjà installés** : l'ancien cache `runtime-v1` garde les sons Wikimedia opaques (≈7 Mo comptés chacun) ; à l'activation, supprimer de ce cache les entrées `upload.wikimedia.org` et `fonts.g*` → test dans la tâche 1 (texte de `sw.js`) et vérification manuelle.
2. **Premier lancement hors connexion juste après l'installation** : un son joué avant la fin du téléchargement ne doit pas lever d'erreur → `play()` reste silencieux en cas d'échec (déjà `catch`), test dans la tâche 1.
3. **Police absente ou bloquée** : le texte doit rester lisible avec la police de secours (`system-ui`) → `font-display: swap` exigé par un test de la tâche 2.
4. **Ménage et aventure en cours** : une aventure `active` (même ancienne) n'est jamais supprimée → test dans la tâche 4.
5. **Carte souvenir avec un badge de lieu sans image dédiée** (ex. `q-eilenroc`) : le nom du lieu et l'icône restent visibles → test dans la tâche 3.

---

### Task 1: Sons servis par l'application

**Files:**
- Create: `sounds/<clé>.mp3` (13 fichiers, une clé par entrée de `SOUNDS`)
- Modify: `js/sounds.js` (champ `src` → `sounds/<clé>.mp3`, ancien lien gardé dans `remote`), `js/app.js:689` (retirer `...soundURLs()` du préchargement `no-cors`), `sw.js` (liste `MEDIA_FILES`, cache `media-v1`, nettoyage de `runtime-v1`)
- Test: `tests/files.test.js`

**Interfaces:**
- Produces: `SOUNDS[clé].src` = chemin local `sounds/<clé>.mp3` ; `SOUNDS[clé].remote` = ancienne adresse Wikimedia ; `sw.js` expose `MEDIA_FILES` (tableau de chemins `./sounds/…`) mis en cache dans `media-v1` à la réception du message `CACHE_PHOTOS` (même fonction que les photos).

- [ ] **Step 1: Write the failing tests** dans `tests/files.test.js`
  - `'chaque son est un fichier de l’application, présent et listé pour le hors-connexion'` : pour chaque `[clé, s]` de `SOUNDS`, `assert.equal(s.src, \`sounds/${clé}.mp3\`)`, le fichier existe, et `sw.js` contient `'./sounds/${clé}.mp3'`.
  - `'chaque son garde son auteur, sa licence et sa page source'` : `s.author`, `s.license` non vides et `s.page` commence par `https://commons.wikimedia.org/wiki/File:`.
  - `'le service worker vide l’ancien cache des sons et polices externes'` : `read('sw.js')` contient `upload.wikimedia.org` dans un bloc de nettoyage à l'activation (assertion : `/activate[\s\S]*runtime[\s\S]*upload\.wikimedia\.org/`).
- [ ] **Step 2: Run** `node --test tests/files.test.js` — attendu : les 3 nouveaux tests échouent (src encore distant).
- [ ] **Step 3: Télécharger les 13 MP3** depuis `SOUNDS[clé].src` vers `sounds/<clé>.mp3` (curl, en-tête User-Agent générique `FamilyExplorerBuilder/1.0`, une requête par seconde) ; vérifier que chaque fichier fait plus de 2 Ko.
- [ ] **Step 4: Modifier `js/sounds.js`** : après l'objet `SOUNDS`, boucle `for (const [k, s] of Object.entries(SOUNDS)) { s.remote = s.src; s.src = \`sounds/${k}.mp3\`; }` (même modèle que `js/photos.js`).
- [ ] **Step 5: Modifier `sw.js`** : `const MEDIA_CACHE = 'media-v1'`, `const MEDIA_FILES = [...]` (13 chemins) ; `cachePhotos()` met aussi `MEDIA_FILES` dans `MEDIA_CACHE` ; la route cache-d'abord des photos couvre aussi `/sounds/` (cache `MEDIA_CACHE`) ; dans `activate`, supprimer de `RUNTIME` toute requête dont l'hôte est `upload.wikimedia.org`, `thumb.wikimedia.org`, `fonts.googleapis.com` ou `fonts.gstatic.com`.
- [ ] **Step 6: Modifier `js/app.js:689`** : `prefetchPhotos(photoURLs(...))` sans `soundURLs()` ; supprimer l'import `soundURLs` s'il n'est plus utilisé.
- [ ] **Step 7: Run** `npm test` — attendu : tout vert.
- [ ] **Step 8: Vérifier sur `http://127.0.0.2:5188`** : Famille › Crédits › bouton « Écouter » d'un son → le son est joué et l'onglet Réseau montre `sounds/…mp3` (aucune requête `upload.wikimedia.org`).
- [ ] **Step 9: Commit** `git add sounds js/sounds.js js/app.js sw.js tests/files.test.js` puis `git commit -m "Sons servis par l'application (hors connexion, sans Wikimedia)"`

### Task 2: Polices servies par l'application

**Files:**
- Create: `fonts/baloo2-700.woff2`, `fonts/baloo2-800.woff2`, `fonts/nunito-600.woff2`, `fonts/nunito-700.woff2`, `fonts/nunito-800.woff2`, `css/fonts.css`
- Modify: `index.html:18-20` (retirer les 3 liens Google, ajouter `<link rel="stylesheet" href="css/fonts.css">` avant `css/app.css`), `sw.js` (`FILES` : `css/fonts.css` et les 5 `fonts/…woff2`), `js/app.js` (page Crédits : ligne « Polices : Baloo 2 et Nunito, licence SIL Open Font License 1.1 »), `js/en/ui.js` (traduction de cette ligne)
- Test: `tests/files.test.js`

**Interfaces:**
- Consumes: rien des autres tâches.
- Produces: familles CSS inchangées (`"Baloo 2"`, `"Nunito"`), donc aucune autre modification de CSS ni de `js/souvenir.js`.

- [ ] **Step 1: Write the failing tests**
  - `'aucune police ni feuille de style chargée depuis Google'` : `read('index.html')` ne contient ni `fonts.googleapis.com` ni `fonts.gstatic.com`.
  - `'chaque police déclarée existe, est listée pour le hors-connexion et reste lisible si elle manque'` : pour chaque `url(../fonts/xxx.woff2)` de `css/fonts.css`, le fichier existe et `sw.js` contient `'./fonts/xxx.woff2'` ; chaque `@font-face` contient `font-display: swap`.
- [ ] **Step 2: Run** `node --test tests/files.test.js` — attendu : échec (index.html référence encore Google, css/fonts.css absent).
- [ ] **Step 3: Télécharger** les 5 fichiers woff2, sous-ensemble « latin » (couvre le français et l'anglais), depuis l'API CSS de Google Fonts (`https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@600;700;800&display=swap` avec un User-Agent de navigateur récent pour obtenir du woff2 ; garder les blocs `/* latin */`).
- [ ] **Step 4: Écrire `css/fonts.css`** : 5 règles `@font-face` (family, weight, `src: url(../fonts/….woff2) format('woff2')`, `font-display: swap`, `unicode-range` du bloc latin).
- [ ] **Step 5: Modifier `index.html`, `sw.js`, la page Crédits et `js/en/ui.js`** comme listé dans *Files*.
- [ ] **Step 6: Run** `npm test` — attendu : tout vert (dont « chaque phrase t('…') a sa traduction » si la ligne de crédit passe par `t()`).
- [ ] **Step 7: Vérifier sur `http://127.0.0.2:5188`** : les titres s'affichent en Baloo 2 (capture), l'onglet Réseau ne montre aucune requête vers `fonts.g*`.
- [ ] **Step 8: Commit** `git commit -m "Polices servies par l'application"`

### Task 3: Badges de lieu visibles sur la carte souvenir

**Files:**
- Modify: `js/art.js:359` (`styledBadge`) et `js/art.js:400` (`medal`), `js/souvenir.js:86`
- Test: `tests/art.test.js` (nouveau)

**Interfaces:**
- Produces: `medal(badgeId: string, collection: string, cls = '', size?: number, opts = { photo: true }) → string` ; avec `opts.photo === false`, le badge dessiné n'utilise pas la photo du lieu (pas d'élément `<image`) mais le fond de couleur et l'icône du lieu. `styledBadge` reçoit le même `opts`.

- [ ] **Step 1: Write the failing tests** dans `tests/art.test.js`
  - `'le badge dessiné d’un lieu montre sa photo à l’écran'` : `medal('q-eilenroc', 'quartiers')` contient `<image`.
  - `'sur la carte souvenir, le badge dessiné n’utilise pas de photo externe'` : `medal('q-eilenroc', 'quartiers', '', 100, { photo: false })` ne contient pas `<image` et contient le nom `Villa Eilenroc` (ou son début) et `<svg`.
- [ ] **Step 2: Run** `node --test tests/art.test.js` — attendu : le 2e test échoue (le 5e paramètre est ignoré).
- [ ] **Step 3: Implémenter** : `medal(..., opts = {})` transmet `opts` à `styledBadge` ; dans `styledBadge`, `const photo = placeId && opts.photo !== false ? placePhoto(placeId) : null;` (la branche « pas de photo » existe déjà pour les badges hors lieux).
- [ ] **Step 4: Modifier `js/souvenir.js:86`** : `svgImg(medal(b.id, b.collection, '', 100, { photo: false }))`.
- [ ] **Step 5: Run** `npm test` — attendu : tout vert.
- [ ] **Step 6: Vérifier sur `http://127.0.0.2:5188`** : terminer une aventure à la villa Eilenroc, créer la carte souvenir → le badge montre l'icône et le nom, pas un cadre vide.
- [ ] **Step 7: Commit** `git commit -m "Carte souvenir : badges de lieu visibles"`

### Task 4: Ménage des vieilles aventures abandonnées

**Files:**
- Modify: `js/store.js` (nouvelle fonction exportée), `js/app.js` (appel au démarrage, juste après `ensureSeen()`), `sw.js` et `js/version.js` (`fe-v12` + `WHATS_NEW['fe-v12']` en français et en anglais)
- Test: `tests/logic.test.js`

**Interfaces:**
- Produces: `pruneAdventures(state: object, now = Date.now(), maxAgeDays = 30) → number` (nombre d'aventures retirées) dans `js/store.js` ; retire les aventures `status === 'abandoned'` **sans** `interrupted` (donc sans photos) dont `abandonedAt` (ou à défaut `createdAt`) est plus vieux que `maxAgeDays` ; ne touche jamais `state.currentId`, ni `done`, ni `active`, ni `interrupted`.

- [ ] **Step 1: Write the failing tests** dans `tests/logic.test.js`
  - `'le ménage retire les vieilles aventures abandonnées sans photos'` : état avec une abandonnée datée de 40 jours sans photos → `pruneAdventures(s, now)` renvoie `1` et elle a disparu.
  - `'le ménage garde les aventures récentes, terminées, en cours et celles qui ont des photos'` : abandonnée de 5 jours, terminée de 400 jours, `active` de 90 jours (et `currentId` dessus), abandonnée de 90 jours avec `interrupted: true` → renvoie `0`, les 4 restent.
  - `'le ménage utilise la date de création quand l’abandon n’est pas daté (anciennes sauvegardes)'` : abandonnée sans `abandonedAt`, `createdAt` à 60 jours → retirée.
- [ ] **Step 2: Run** `node --test tests/logic.test.js` — attendu : échec « pruneAdventures is not a function ».
- [ ] **Step 3: Implémenter `pruneAdventures`** dans `js/store.js` (filtre en place de `state.adventures`, renvoie le nombre retiré ; ne sauvegarde pas lui-même).
- [ ] **Step 4: Appeler au démarrage** dans `js/app.js` : `if (pruneAdventures(state)) save();` après `ensureSeen();`.
- [ ] **Step 5: Passer la version à `fe-v12`** dans `sw.js` et `js/version.js` ; `WHATS_NEW['fe-v12']` : « Sons et polices intégrés : moins de données mobiles et tout fonctionne sans réseau » / « Sounds and fonts built in: less mobile data and everything works offline », et « Corrections de la revue de code » / « Code review fixes ».
- [ ] **Step 6: Run** `npm test` — attendu : tout vert (dont « la version est la même dans sw.js et js/version.js »).
- [ ] **Step 7: Commit** `git commit -m "Ménage des vieilles aventures abandonnées, version fe-v12"`

---

## Hors périmètre (décidé)

- Leaflet (carte réelle) reste chargé depuis unpkg : la carte réelle a de toute façon besoin d'internet pour ses tuiles.
- Pas de publication dans ce plan : elle se fait seulement sur demande de David, après `npm test` vert.
