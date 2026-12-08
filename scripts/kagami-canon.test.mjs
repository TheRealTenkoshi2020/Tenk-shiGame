// Kagami canon and continuity guards (see docs/creative/QUALITY_REGISTER.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { levels } from '../src/game/atlas/levels.js';
import { cinematics, MEMORY_GRADE } from '../src/game/atlas/cinematics-live.js';
import { shotAt } from '../src/game/atlas/chronicle.js';
import { createWorld, step, canExit } from '../src/game/atlas/core.js';


test('D-05: every shot start resolves to that shot (Manual pace can reach every shot)', () => {
  for (const scene of cinematics) for (const shot of scene.shots) assert.equal(shotAt(scene, shot.start + 1e-3).id, shot.id, shot.id);
});

test('D-07: no Samira name or speaker in player-facing pre-download text (L01–L04 intro/dialogue, C00–C06)', () => {
  for (const l of levels.slice(0, 4)) {
    const text = [l.description, l.objective, ...l.dialogue, l.clue.text, ...l.stations.flatMap(s => [s.label, ...(s.lines || [])])].join('\n');
    assert.ok(!/samira/i.test(text), l.id);
  }
  for (const s of cinematics.slice(0, 7)) {
    for (const shot of s.shots) { assert.notEqual(shot.speaker, 'Samira', shot.id); assert.ok(!/samira/i.test(shot.caption || ''), shot.id); }
  }
});

test('D-03: L04 download happens in Ayame\'s study after the Warden and ends the level', () => {
  const l = levels[3];
  const dl = l.stations.find(s => s.download);
  const heavy = l.enemies.find(e => e.type === 'heavy');
  assert.ok(dl.x > heavy.x + heavy.w || dl.x > heavy.x + 100, 'download is past the Warden');
  assert.equal(dl.requires, 'clear');
  assert.equal(dl.endsLevel, true);
  assert.equal(l.interior?.kind, 'study');
  assert.ok(dl.x >= l.interior.x && dl.x <= l.interior.end, 'download station is inside the study');
  const w = createWorld(l);
  for (const s of w.stations) if (!s.download) s.done = true;
  for (const e of w.enemies) e.hp = 0;
  w.player.x = dl.x;
  step(w, new Set(), new Set(['interact']));
  assert.ok(w.events.includes('codeDownload'));
  assert.ok(canExit(w), 'nothing left to do after the download, so the level can end directly into C06');
});

test('D-01: C08 memory is graded neutral until Myke rules on its chronology', () => {
  assert.ok(MEMORY_GRADE.has('C08'));
  for (const shot of cinematics.find(s => s.id === 'C08').shots) assert.equal(shot.tone, 'memory');
});

test('only L06+ are bonded; no level before L06 is bonded even with a full journal', async () => {
  const { bondedForLevel } = await import('../src/game/atlas/samira-progression.js');
  const j = { codeDownloaded: true, samiraBonded: true };
  levels.forEach((_, i) => assert.equal(bondedForLevel(i, j), i >= 5));
});
