import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {strategicChallenges,solvePlan} from '../game/src/strategy.mjs';
const levels=JSON.parse(readFileSync(new URL('../game/src/campaign.json',import.meta.url)));
test('medical story uses distinct review operations',()=>{const l=levels.find(l=>l.id==='P02');assert.equal(l.era,'medical');for(const r of l.rooms.slice(1,3)){assert.equal(r.kind,'strategy');assert.equal(r.nodes.length,3);assert.equal(r.nodes[2].kind,'match');assert.ok(solvePlan(strategicChallenges[r.strategy]))}assert.deepEqual(l.after,['C01'])});
test('P01 skate layouts differ',()=>{const [a,b]=levels[0].rooms;assert.notDeepEqual(a.platforms,b.platforms);assert.notDeepEqual(a.nodes,b.nodes)});
