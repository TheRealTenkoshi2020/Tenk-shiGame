import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {strategicChallenges,makeState,applyPlan,solvePlan} from '../game/src/strategy.mjs';
import {createWorld,createSave,interact,resolveChoice,requirements} from '../game/src/engine.mjs';
const levels=JSON.parse(readFileSync(new URL('../game/src/campaign.json',import.meta.url)));
for(const [id,p] of Object.entries(strategicChallenges)){
 test(id+' has a solvable plan, enforces resource and prerequisite limits',()=>{const s=makeState(p);assert.ok(solvePlan(p,s)?.complete);for(const a of p.actions){if(a.requires.length)assert.equal(applyPlan(p,s,a.id).ok,false);if(a.cost>0)assert.equal(applyPlan(p,{...s,remaining:0},a.id).ok,false)}});
 test(id+' requires physical evidence before strategy interaction and exit',()=>{const level=levels.find(l=>l.rooms.some(r=>r.id===id));const room=level.rooms.find(r=>r.id===id);const save=createSave();save.downloaded=save.bonded=level.era==='bonded';const w=createWorld(level,room,save);w.x=room.nodes[2].x;interact(w);assert.ok(!w.events.some(e=>e.type==='match'));for(const n of room.nodes.slice(0,2)){w.x=n.x;interact(w)}w.x=room.nodes[2].x;interact(w);assert.ok(w.events.some(e=>e.type==='match'));assert.equal(requirements(w),false);resolveChoice(w,true);assert.equal(requirements(w),true)});
}
test('each changed geometry is coherent and interactable',()=>{for(const id of ["L01-3","L02-2","L03-1","L03-3","L09-1","L10-1","L12-1","L13-1"]){const r=levels.flatMap(l=>l.rooms).find(r=>r.id===id);for(const [a,b] of r.gaps)assert.ok(a>70&&b>a&&b<r.exit);for(const n of r.nodes){assert.ok(n.x>0&&n.x<r.exit);if(n.y<430)assert.ok(r.platforms.some(p=>n.x>=p.x&&n.x<=p.x+p.w&&p.y===n.y));else assert.ok(!r.gaps.some(([a,b])=>n.x>a&&n.x<b))}}});
