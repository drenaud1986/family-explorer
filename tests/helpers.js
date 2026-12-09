// Outils partagés par les tests
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..').replace(/\\/g, '/');
export const read = f => readFileSync(join(root, f), 'utf8');

// Toutes les missions de l'application (lieux, génériques, bonus, événements)
export async function allSteps() {
  const d = await import('../js/data.js');
  const { EVENTS } = await import('../js/events.js');
  return [
    ...d.PLACES.flatMap(p => p.steps.map(s => ({ ...s, where: p.id }))),
    ...d.GENERIC_STEPS.map(s => ({ ...s, where: 'générique' })),
    ...d.BONUS_STEPS.map(s => ({ ...s, where: 'bonus' })),
    ...EVENTS.flatMap(e => e.steps.map(s => ({ ...s, where: 'événement ' + e.id }))),
  ];
}
