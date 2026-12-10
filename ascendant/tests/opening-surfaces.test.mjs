import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atmosphere = readFileSync(new URL('../src/opening-atmosphere.js', import.meta.url), 'utf8');
const rebirth = readFileSync(new URL('../src/visual-rebirth.js', import.meta.url), 'utf8');

test('P03 floor is a darker linoleum over the pale shell vinyl', () => {
  assert.match(atmosphere, /kind==='linoleum'/);
  assert.match(atmosphere, /therapy-floor/);
  assert.match(atmosphere, /k\.count\('therapy-floor'\)/);
});

test('P04 counters are cabinets with one top, not a second slab', () => {
  assert.equal(atmosphere.includes('k.box(4.14,.10,1.9,wood,-6,1.015,3)'), false);
  assert.equal(atmosphere.includes('k.box(3.12,.09,1.27,wood,7,1.02,-5)'), false);
  assert.equal((atmosphere.match(/k\.count\('built-counter'\)/g) || []).length, 2);
  assert.equal(rebirth.includes('k.rounded(w,.07,d,wood,x,1.04,z,.04)'), false);
});
