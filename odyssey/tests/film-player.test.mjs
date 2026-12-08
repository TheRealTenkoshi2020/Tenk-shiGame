import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../game/src/app.mjs', import.meta.url), 'utf8');

test('films are not replaced by stills on a timer or reduced motion', () => {
  assert.equal(app.includes('if(save.reduced){fallback'), false);
  assert.equal(app.includes('setTimeout(()=>{if(mode===\'scene\'&&scene?.id===current&&!filmReady)fallback()},7000)'), false);
  assert.match(app, /preload="auto"/);
  assert.match(app, /Press Play film/);
  assert.match(app, /A still will not replace it/);
});
