// Fichiers de l'application : syntaxe, liste du service worker, version, photos
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { root, read } from './helpers.js';

const jsFiles = () => [
  ...readdirSync(root + '/js').filter(f => f.endsWith('.js')).map(f => 'js/' + f),
  ...readdirSync(root + '/js/en').filter(f => f.endsWith('.js')).map(f => 'js/en/' + f),
  'sw.js',
];

test('chaque fichier JavaScript a une syntaxe valide (une apostrophe oubliée casse toute l’appli)', () => {
  const bad = [];
  for (const f of jsFiles()) {
    try { execFileSync(process.execPath, ['--check', root + '/' + f], { stdio: 'pipe' }); }
    catch (e) { bad.push(`${f}\n${String(e.stderr).split('\n').slice(0, 4).join('\n')}`); }
  }
  assert.deepEqual(bad, [], 'Fichiers en erreur :\n' + bad.join('\n\n'));
});

const swFiles = () => {
  const sw = read('sw.js');
  const block = sw.slice(sw.indexOf('const FILES = ['), sw.indexOf('];', sw.indexOf('const FILES = [')));
  return [...block.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]);
};

test('tous les fichiers listés pour le hors-connexion existent (sinon l’installation échoue)', () => {
  const missing = swFiles().filter(f => f && !existsSync(root + '/' + f));
  assert.deepEqual(missing, []);
});

test('tous les modules JavaScript sont listés pour le hors-connexion', () => {
  const listed = new Set(swFiles());
  const missing = jsFiles().filter(f => f !== 'sw.js' && !listed.has(f));
  assert.deepEqual(missing, []);
});

test('la version est la même dans sw.js et js/version.js', async () => {
  const sw = read('sw.js').match(/const VERSION = '([^']+)'/)[1];
  const { VERSION, WHATS_NEW } = await import('../js/version.js');
  assert.equal(sw, VERSION);
  assert.ok(WHATS_NEW[VERSION], `Pas de nouveautés pour ${VERSION} dans WHATS_NEW`);
});

test('chaque photo de la photothèque existe et est listée pour le hors-connexion', async () => {
  const { PHOTOS } = await import('../js/photos.js');
  const sw = read('sw.js');
  const problems = [];
  for (const [id, p] of Object.entries(PHOTOS)) {
    if (!existsSync(root + '/' + p.src)) problems.push(`${id} : fichier ${p.src} absent`);
    if (!sw.includes(`'./${p.src}'`)) problems.push(`${id} : absent de PHOTO_FILES dans sw.js`);
  }
  assert.deepEqual(problems, []);
});

test('chaque photo garde son auteur, sa licence et sa page source', async () => {
  const { PHOTOS } = await import('../js/photos.js');
  const bad = Object.entries(PHOTOS).filter(([, p]) => !p.author || !p.license || !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(p.page)).map(([id]) => id);
  assert.deepEqual(bad, []);
});

test('les captures d’écran de la page de présentation existent', () => {
  const app = read('js/app.js');
  const shots = [...app.matchAll(/\['(\d-[a-z]+)', '/g)].map(m => m[1]);
  assert.ok(shots.length >= 3, 'liste des captures introuvable');
  assert.deepEqual(shots.filter(s => !existsSync(`${root}/img/store/${s}.jpg`)), []);
});

// ---------- Sons servis par l'application ----------
test('chaque son est un fichier de l’application, présent et listé pour le hors-connexion', async () => {
  const { SOUNDS } = await import('../js/sounds.js');
  const sw = read('sw.js'), bad = [];
  for (const [k, s] of Object.entries(SOUNDS)) {
    if (s.src !== `sounds/${k}.mp3`) bad.push(`${k} : src = ${s.src}`);
    else if (!existsSync(`${root}/sounds/${k}.mp3`)) bad.push(`${k} : fichier absent`);
    if (!sw.includes(`'./sounds/${k}.mp3'`)) bad.push(`${k} : absent de sw.js`);
  }
  assert.deepEqual(bad, []);
});

test('chaque son garde son auteur, sa licence et sa page source', async () => {
  const { SOUNDS } = await import('../js/sounds.js');
  const bad = Object.entries(SOUNDS).filter(([, s]) => !s.author || !s.license || !s.page?.startsWith('https://commons.wikimedia.org/wiki/File:')).map(([k]) => k);
  assert.deepEqual(bad, []);
});

test('le service worker vide l’ancien cache des sons et polices externes', () => {
  assert.match(read('sw.js'), /activate[\s\S]*runtime[\s\S]*upload\.wikimedia\.org/i);
});

// ---------- Polices servies par l'application ----------
test('aucune police ni feuille de style chargée depuis Google', () => {
  const html = read('index.html');
  assert.ok(!html.includes('fonts.googleapis.com') && !html.includes('fonts.gstatic.com'), 'index.html appelle encore Google Fonts');
});

test('chaque police déclarée existe, est listée pour le hors-connexion et reste lisible si elle manque', () => {
  assert.ok(existsSync(root + '/css/fonts.css'), 'css/fonts.css absent');
  const css = read('css/fonts.css'), sw = read('sw.js');
  const faces = css.match(/@font-face\s*\{[^}]*\}/g) || [];
  assert.ok(faces.length >= 2, `${faces.length} polices déclarées`);
  const bad = [];
  for (const face of faces) {
    const file = face.match(/url\(\.\.\/fonts\/([^)]+\.woff2)\)/)?.[1];
    if (!file || !existsSync(`${root}/fonts/${file}`)) bad.push(`fichier manquant : ${file}`);
    else if (!sw.includes(`'./fonts/${file}'`)) bad.push(`absent de sw.js : ${file}`);
    if (!/font-display:\s*swap/.test(face)) bad.push(`pas de font-display: swap pour ${file}`);
  }
  if (!sw.includes("'./css/fonts.css'")) bad.push('css/fonts.css absent de sw.js');
  assert.deepEqual(bad, []);
});
