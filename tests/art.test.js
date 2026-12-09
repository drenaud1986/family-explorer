// Badges dessinés : à l'écran avec la photo du lieu, sur la carte souvenir sans photo externe
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { medal } = await import('../js/art.js');

test('le badge dessiné d’un lieu montre sa photo à l’écran', () => {
  assert.ok(medal('q-eilenroc', 'quartiers').includes('<image'));
});

test('sur la carte souvenir, le badge dessiné n’utilise pas de photo externe', () => {
  const svg = medal('q-eilenroc', 'quartiers', '', 100, { photo: false });
  assert.ok(svg.includes('<svg'), 'pas de dessin SVG');
  assert.ok(!svg.includes('<image'), 'le badge charge encore une photo externe');
  assert.ok(svg.includes('Eilenroc'), 'le nom du lieu a disparu');
});
