// Traducteur de l'interface (français → anglais)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const i18n = await import('../js/i18n.js');
const UI = (await import('../js/en/ui.js')).default;
i18n.loadDictionary(UI);
const tr = s => i18n.translateText(s);

test('une phrase connue est traduite, en gardant les espaces autour', () => {
  assert.equal(tr('  Passer cette mission  '), '  Skip this mission  ');
});

test('une phrase avec une valeur est traduite, la valeur gardée telle quelle', () => {
  assert.equal(tr('Mission 2 / 5'), 'Mission 2 / 5');
  assert.equal(tr('Bonjour Hugo !'), 'Hello Hugo!');
});

test('un prénom qui ressemble à un mot français n’est jamais traduit dans une phrase', () => {
  assert.equal(tr('Bonjour Fleur !'), 'Hello Fleur!');
  assert.equal(tr('Bravo Soleil !'), 'Well done Soleil!');
});

test('le motif le plus précis gagne (« 5-12 ans » n’est pas « 5-12 years old »)', () => {
  assert.equal(tr('5-12 ans'), '5-12 years');
});

test('une phrase imbriquée connue est traduite à l’intérieur d’une autre', () => {
  assert.equal(tr('Défi de la semaine · encore 3 jours'), 'Weekly challenge · 3 days left');
});

test('un texte inconnu ou sans lettres est laissé tel quel', () => {
  assert.equal(tr('Fort Carré'), null);
  assert.equal(tr('⭐ 12'), null);
});

test('t() insère les valeurs telles quelles, même avec un « $ »', () => {
  assert.equal(i18n.t('Bonjour {} !', 'A$&B'), 'Bonjour A$&B !'); // le français reste la langue par défaut
});
