// Family Explorer — mises à jour automatiques
// Le service worker télécharge la nouvelle version en arrière-plan. La page l'active toute seule
// dès que c'est sans risque (aucune mission en cours, écran au repos ou application en arrière-plan),
// puis prévient la famille au prochain affichage.

const FLAG = 'fe-just-updated';
const SAFE_SCREENS = ['accueil', 'explorer', 'collection', 'famille', 'aventures', 'kit', 'credits', 'installer'];
let reg = null, waiting = null, applying = false, lastInput = Date.now(), opts = null;

const screen = () => (location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] || 'accueil');
const idle = () => SAFE_SCREENS.includes(screen()) && !document.querySelector('.modal-back') && Date.now() - lastInput > 15000;

function tryApply() {
  if (!waiting || applying || !navigator.serviceWorker.controller) return;
  if (!opts.canUpdate()) return; // une mission est en cours : on attend qu'elle soit finie
  if (document.visibilityState === 'visible' && !idle()) return; // on ne recharge pas sous les doigts de la famille
  applying = true;
  try { localStorage.setItem(FLAG, '1'); } catch { /* stockage indisponible */ }
  waiting.postMessage({ type: 'SKIP_WAITING' });
}

function track(w) {
  if (!w) return;
  const done = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { waiting = w; tryApply(); } };
  w.addEventListener('statechange', done); done();
}

export function initUpdater(options) {
  opts = options;
  if (!('serviceWorker' in navigator)) return;
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true }));
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (applying && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
    reg = r;
    if (r.waiting) track(r.waiting);
    r.addEventListener('updatefound', () => track(r.installing));
    const check = () => { if (navigator.onLine) r.update().catch(() => {}); };
    check();
    setInterval(check, 30 * 60 * 1000); // toutes les 30 minutes
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); else tryApply(); });
    addEventListener('online', check);
    setInterval(tryApply, 20 * 1000); // réessaie quand l'écran est au repos
  }).catch(err => console.warn('SW', err));
}

// À appeler après chaque affichage : applique la mise à jour en attente dès que la mission est terminée
export const updaterTick = () => { if (waiting) setTimeout(tryApply, 500); };

// Vrai juste après une mise à jour (une seule fois)
export function justUpdated() {
  try { if (localStorage.getItem(FLAG)) { localStorage.removeItem(FLAG); return true; } } catch { /* ignoré */ }
  return false;
}
