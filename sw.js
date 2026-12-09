// Service worker : application disponible hors connexion
const VERSION = 'fe-v13';
// Photos des lieux et des indices : cache à part, gardé d’une version à l’autre
const PHOTO_CACHE = 'photos-v1';
// Sons : cache à part, gardé d’une version à l’autre
const MEDIA_CACHE = 'media-v1';
const MEDIA_FILES = ['./sounds/applause.mp3', './sounds/badge.mp3', './sounds/bell.mp3', './sounds/chime.mp3', './sounds/cicada.mp3', './sounds/coins.mp3', './sounds/gull.mp3', './sounds/magic.mp3', './sounds/page.mp3', './sounds/shutter.mp3', './sounds/success.mp3', './sounds/waves.mp3', './sounds/wrong.mp3'];
const PHOTO_FILES = ['./img/photos/albert1.jpg','./img/photos/brague.jpg','./img/photos/jazz-boulevard.jpg','./img/photos/palais-congres.jpg','./img/photos/aigrette.jpg','./img/photos/amphore.jpg','./img/photos/aqueduc.jpg','./img/photos/archeo-entree.jpg','./img/photos/archeo.jpg','./img/photos/bastion-jaume.jpg','./img/photos/bernardin-porte.jpg','./img/photos/bernardin.jpg','./img/photos/calvaire.jpg','./img/photos/cathedrale.jpg','./img/photos/chapelle-garoupe.jpg','./img/photos/de-gaulle.jpg','./img/photos/ecureuil.jpg','./img/photos/eilenroc-facade.jpg','./img/photos/eilenroc.jpg','./img/photos/eucalyptus.jpg','./img/photos/exflora.jpg','./img/photos/exvotos.jpg','./img/photos/fc-aerien.jpg','./img/photos/fc-mer.jpg','./img/photos/fort-face.jpg','./img/photos/gallice.jpg','./img/photos/gravette.jpg','./img/photos/grimaldi.jpg','./img/photos/heron.jpg','./img/photos/ilette.jpg','./img/photos/jazz-mains.jpg','./img/photos/juan.jpg','./img/photos/liege.jpg','./img/photos/marche-etals.jpg','./img/photos/marche.jpg','./img/photos/martyrs.jpg','./img/photos/monet-juan.jpg','./img/photos/monet-salis.jpg','./img/photos/nomade.jpg','./img/photos/olivier.jpg','./img/photos/ondes.jpg','./img/photos/pelote.jpg','./img/photos/peynet-facade.jpg','./img/photos/peynet.jpg','./img/photos/phare-jour.jpg','./img/photos/phare.jpg','./img/photos/picasso.jpg','./img/photos/pinede-1927.jpg','./img/photos/pinede.jpg','./img/photos/place-nationale.jpg','./img/photos/pomme-pin.jpg','./img/photos/ponteil.jpg','./img/photos/port-fort.jpg','./img/photos/port.jpg','./img/photos/porte-marine.jpg','./img/photos/posidonie.jpg','./img/photos/remparts-mer.jpg','./img/photos/remparts.jpg','./img/photos/romarin.jpg','./img/photos/saint-jean.jpg','./img/photos/salis.jpg','./img/photos/street-art.jpg','./img/photos/thuret-jardin.jpg','./img/photos/thuret.jpg','./img/photos/tirepoil.jpg','./img/photos/va-arches.jpg','./img/photos/va-ruelle.jpg','./img/photos/vaugrenier-chateau.jpg','./img/photos/vaugrenier.jpg'];
const SHELL = `shell-${VERSION}`;
const RUNTIME = 'runtime-v1';
const TILES = 'tiles-v1';
const MAX_TILES = 600;

const FILES = [
  './', './index.html', './manifest.webmanifest', './css/fonts.css', './fonts/baloo2.woff2', './fonts/nunito.woff2', './css/app.css', './css/theme.css',
  './js/app.js', './js/data.js', './js/data-extra.js', './js/generator.js', './js/store.js', './js/souvenir.js', './js/art.js', './js/photos.js', './js/sounds.js', './js/data-antibes2.js', './js/data-antibes3.js', './js/data-antibes4.js', './js/voice.js', './js/replay.js', './js/data-antibes5.js', './js/i18n.js', './js/feedback.js', './js/config.js', './js/practical.js', './js/scout.js', './js/scout-screen.js', './js/events.js', './js/version.js', './js/updater.js', './img/store/1-accueil.jpg', './img/store/2-mission.jpg', './img/store/3-carte.jpg', './img/store/4-lieu.jpg', './img/store/5-badges.jpg', './js/en/ui.js', './js/en/misc.js', './js/en/photos.js', './js/en/places-1.js', './js/en/places-2.js', './js/en/places-3.js', './js/en/places-4.js', './js/en/places-5.js', './js/en/places-6.js', './js/en/places-7.js', './img/logo-fort.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
];
const EXTRA = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    // cache: 'reload' : on prend les fichiers sur le serveur, jamais une ancienne copie du cache HTTP
    await c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })));
    try { const r = await caches.open(RUNTIME); await r.addAll(EXTRA); } catch { /* hors ligne à l'installation */ }
    // Première installation : active tout de suite. Mise à jour : attend le feu vert de la page (aucune mission en cours).
    if (!self.registration.active) await self.skipWaiting();
  })());
});

async function cachePhotos() {
  const mc = await caches.open(MEDIA_CACHE);
  for (const f of MEDIA_FILES) { try { if (!(await mc.match(f))) { const r = await fetch(f); if (r.ok) await mc.put(f, r); } } catch { /* hors ligne : on réessaiera */ } }
  const pc = await caches.open(PHOTO_CACHE);
  for (const f of PHOTO_FILES) { try { if (!(await pc.match(f))) { const r = await fetch(f); if (r.ok) await pc.put(f, r); } } catch { /* hors ligne : on réessaiera au prochain lancement */ } }
}
self.addEventListener('message', e => {
  if (e.data?.type === 'SKIP_WAITING') self.skipWaiting();
  if (e.data?.type === 'CACHE_PHOTOS') e.waitUntil(cachePhotos()); // en dehors de l'activation : ne bloque pas les autres requêtes
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('shell-') && k !== SHELL) await caches.delete(k);
    // Anciennes copies des sons et polices externes (réponses opaques qui occupent beaucoup de place) : supprimées
    const old = await caches.open(RUNTIME);
    for (const q of await old.keys()) if (['upload.wikimedia.org', 'thumb.wikimedia.org', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(new URL(q.url).hostname)) await old.delete(q);
    await self.clients.claim();
  })());
});

async function trimTiles() {
  const c = await caches.open(TILES); const keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Météo : toujours en ligne
  if (url.hostname === 'api.open-meteo.com') return;

  // Tuiles de carte : cache d'abord
  if (url.hostname.endsWith('tile.openstreetmap.org')) {
    e.respondWith((async () => {
      const c = await caches.open(TILES);
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); if (res.ok) { c.put(req, res.clone()); trimTiles(); } return res; }
      catch { return new Response('', { status: 504 }); }
    })());
    return;
  }

  // Photos : cache d’abord (elles ne changent pas)
  if (url.origin === location.origin && (url.pathname.includes('/img/photos/') || url.pathname.includes('/sounds/'))) {
    e.respondWith((async () => {
      const pc = await caches.open(url.pathname.includes('/sounds/') ? MEDIA_CACHE : PHOTO_CACHE);
      const hit = await pc.match(req, { ignoreSearch: true }); if (hit) return hit;
      try { const res = await fetch(req); if (res.ok) pc.put(req, res.clone()); return res; } catch { return new Response('', { status: 504 }); }
    })());
    return;
  }

  // Application : cache d'abord. Tous les fichiers viennent de la même version (pas de mélange ancien / nouveau) ;
  // une nouvelle version arrive par la mise à jour du service worker, installée quand aucune mission n'est en cours.
  if (url.origin === location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(SHELL);
      const hit = (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await c.match('./index.html') : null);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok && req.method === 'GET') c.put(req, res.clone()); return res; }
      catch { return new Response('Hors connexion', { status: 503 }); }
    })());
    return;
  }

  // Polices et bibliothèques : périmé-pendant-revalidation
  if (['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com', 'upload.wikimedia.org', 'thumb.wikimedia.org'].includes(url.hostname)) {
    e.respondWith((async () => {
      const c = await caches.open(RUNTIME);
      const hit = await c.match(req);
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => null);
      return hit || (await net) || new Response('', { status: 504 });
    })());
  }
});
