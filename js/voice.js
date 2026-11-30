// Lecture à voix haute : voix de synthèse du téléphone (gratuite, hors connexion si la voix est installée)
let lang = 'fr-FR';
let speakingKey = null;
const listeners = new Set();

export const voiceSupported = () => 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
export function setVoiceLang(l) { lang = l === 'en' ? 'en-GB' : 'fr-FR'; }
export const speaking = () => speakingKey;
export function onVoiceChange(fn) { listeners.add(fn); }
const emit = () => listeners.forEach(fn => fn(speakingKey));

function pickVoice() {
  const voices = speechSynthesis.getVoices();
  const base = lang.slice(0, 2);
  return voices.find(v => v.lang === lang && /google|natural|premium|enhanced/i.test(v.name))
    || voices.find(v => v.lang === lang) || voices.find(v => v.lang?.startsWith(base)) || null;
}

// Nettoie le texte pour la synthèse (émojis, guillemets, abréviations)
function clean(t) {
  return String(t || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/[«»"]/g, '')
    .replace(/\bXVIe\b/g, 'seizième').replace(/\bXVIIe\b/g, 'dix-septième').replace(/\bXIXe\b/g, 'dix-neuvième').replace(/\bXVIIIe\b/g, 'dix-huitième').replace(/\bXVe\b/g, 'quinzième').replace(/\bVe\b/g, 'cinquième').replace(/\bXXe\b/g, 'vingtième')
    .replace(/\s+/g, ' ').trim();
}

export function speak(parts, key = 'x') {
  if (!voiceSupported()) return false;
  stop();
  const list = (Array.isArray(parts) ? parts : [parts]).map(clean).filter(Boolean);
  if (!list.length) return false;
  speakingKey = key; emit();
  const voice = pickVoice();
  list.forEach((text, i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; if (voice) u.voice = voice;
    u.rate = 0.92; u.pitch = 1.05;
    if (i === list.length - 1) u.onend = u.onerror = () => { if (speakingKey === key) { speakingKey = null; emit(); } };
    speechSynthesis.speak(u);
  });
  return true;
}

export function stop() {
  if (!voiceSupported()) return;
  speechSynthesis.cancel();
  if (speakingKey) { speakingKey = null; emit(); }
}

// Certaines voix se chargent après le démarrage
if (voiceSupported()) speechSynthesis.getVoices();
