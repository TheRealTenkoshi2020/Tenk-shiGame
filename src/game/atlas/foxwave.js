// @ts-nocheck
// Ascendant Foxwave: original scheduled six-layer score, no external audio samples.
// Procedural arrangement is a musical preview, not a finished studio soundtrack.
export const foxwaveTitles=["Neon Solitude","Rust and Resonance","Above the Noise","System Interference","Synthetic Heaven","Manufactured Order","Between Two Worlds","Iron Consciousness","Beneath Everything","Mechanical Heartbeat","Fragments of Innocence","Forgotten Frequencies","Where Silence Begins","Samira’s Embrace","Everything Worth Saving","Ninefold Resonance","False Frequency","Manufactured Reflections","Unbroken Truth","Symbiotic Fracture","Before Consciousness","The Seventh Resonance","Incomplete Eternity","Thirteenth Dawn"];
const palettes=[
 {bpm:82,root:45,chords:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]],cut:1050},
 {bpm:94,root:48,chords:[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],cut:1600},
 {bpm:74,root:43,chords:[[0,3,7,14],[5,8,12,15],[8,12,15,19],[2,5,9,12]],cut:760},
 {bpm:68,root:50,chords:[[0,4,7,14],[5,9,12,16],[9,12,16,19],[7,11,14,21]],cut:1250},
 {bpm:88,root:44,chords:[[0,3,6,10],[1,5,8,12],[8,11,15,18],[6,9,12,16]],cut:900},
 {bpm:76,root:47,chords:[[0,4,7,14],[5,9,12,19],[2,5,9,16],[7,11,14,21]],cut:1700}
];
export function scoreConfig(index){const p=palettes[Math.floor(index/4)%6],v=index%4;return {...p,bpm:p.bpm+v*3,root:p.root+[0,2,5,-2][v],variant:v}}
export const hz=n=>440*2**((n-69)/12);
export class Foxwave{
 constructor(){this.ctx=null;this.bus=null;this.layers=[];this.notes=new Set();this.level=-1;this.enabled=true;this.volume=.55;this.last=0;this.cursor=0;this.next=0;this.playing=false;}
 unlock(){try{this.ctx??=new(window.AudioContext||window.webkitAudioContext)();if(!this.bus){const c=this.ctx;this.bus=c.createGain();this.bus.gain.value=0;const comp=c.createDynamicsCompressor();this.bus.connect(comp).connect(c.destination);this.layers=Array.from({length:6},()=>{const g=c.createGain();g.gain.value=0;g.connect(this.bus);return g});const d=c.createDelay(1),fb=c.createGain(),wet=c.createGain();d.delayTime.value=.33;fb.gain.value=.22;wet.gain.value=.16;d.connect(fb).connect(d);d.connect(wet).connect(this.bus);this.layers[1].connect(d);this.layers[5].connect(d);this.delay=d;}this.ctx.resume().catch(()=>{});}catch{}}
 setPreferences(enabled,volume){this.enabled=!!enabled;this.volume=Math.max(0,Math.min(1,volume));if(!enabled)this.silence()}
 start(level,cinematic=false){if(!this.ctx||!this.bus||!this.enabled)return;const key=cinematic?level+100:level;if(this.level===key)return;this.stop();this.level=key;this.config=scoreConfig(level);if(cinematic)this.config={...this.config,bpm:Math.max(62,this.config.bpm-12)};this.cursor=0;this.next=this.ctx.currentTime+.035;}
 note(layer,midi,t,dur,amp,type='sine',attack=.035,release=.18){const c=this.ctx;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=hz(midi);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=this.config.cut*(layer===1||layer===5?2:1);o.connect(f).connect(g).connect(this.layers[layer]);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,amp),t+attack);g.gain.setTargetAtTime(.0001,t+Math.max(attack+.01,dur-release),Math.max(.018,release/4));const entry={o,g,f};this.notes.add(entry);o.onended=()=>{this.notes.delete(entry);try{o.disconnect();g.disconnect();f.disconnect()}catch{}};o.start(t);o.stop(t+dur+.08);}
 drum(t,accent){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(accent?105:68,t);o.frequency.exponentialRampToValueAtTime(39,t+.13);g.gain.setValueAtTime(accent?.16:.07,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(this.layers[3]);const entry={o,g};this.notes.add(entry);o.onended=()=>{this.notes.delete(entry);try{o.disconnect();g.disconnect()}catch{}};o.start(t);o.stop(t+.19);}
 schedule(t,n){const p=this.config,beat=60/p.bpm,sub=beat/2,bar=Math.floor(n/8),pos=n%8,phrase=Math.floor(bar/4)%4,ch=p.chords[Math.floor(bar/2)%4],root=p.root;const motif=[0,2,1,3,2,0,3,1];
  if(pos===0&&bar%2===0)ch.forEach((v,i)=>this.note(0,root+12+v,t,beat*8.6,.056,'triangle',.8,.95));
  if(pos===0||pos===4)this.note(2,root+ch[0]-12,t,beat*1.8,.15,'sine',.09,.26);
  if((pos+phrase+p.variant)%2===0||phrase===2)this.note(1,root+24+ch[motif[(pos+phrase)%8]],t,sub*1.65,.075,'triangle',.025,.22);
  if(pos===0||pos===4||(phrase===3&&pos===6))this.drum(t,pos===0);
  if(pos===2||pos===6)this.note(4,root+ch[0]+(p.variant%2?6:7),t,beat*.85,.05,'triangle',.1,.25);
  if(pos===1||pos===5)this.note(5,root+36+ch[(Math.floor(pos/4)+phrase+1)%4],t,beat*1.35,.055,'sine',.15,.35);
 }
 update(world,index,playing){if(!this.ctx||!this.bus)return;if(!playing||!this.enabled||!world){this.silence();return}this.start(index);const c=this.ctx,t=c.currentTime;if(c.state!=='running')return;this.playing=true;if(this.next<t-.12)this.next=t+.025;let guard=0;while(this.next<t+.18&&guard++<12){this.schedule(this.next,this.cursor++);this.next+=30/this.config.bpm;}if(t-this.last<.08)return;this.last=t;const p=world.player,moving=Math.min(1,Math.abs(p.vx)/265),threat=world.enemies.some(e=>e.hp>0&&Math.abs(e.x-p.x)<310),aura=p.aura>0,quiet=world.level.enemies.length===0;const target=[.82,.45+.25*moving,.46+(threat?.25:0),quiet?.03:.12+moving*.27+(threat?.4:0),threat?.64:p.hp<30?.38:.04,world.bonded?(aura?.85:.22+p.res*.002):0];this.bus.gain.setTargetAtTime(this.volume*.8,t,.28);this.layers.forEach((g,i)=>g.gain.setTargetAtTime(target[i],t,.45));}
 updateCinematic(scene,bonded,playing){if(!this.ctx||!this.bus||!this.enabled||!playing){this.silence();return}const n=Number(scene.id.slice(1)),i=Math.max(0,Math.min(23,n-3));this.start(i,true);const c=this.ctx,t=c.currentTime;if(c.state!=="running")return;if(this.next<t-.12)this.next=t+.025;let k=0;while(this.next<t+.18&&k++<12){this.schedule(this.next,this.cursor++);this.next+=30/this.config.bpm}if(t-this.last<.08)return;this.last=t;const tense=n===1||n===6||n>=19&&n<=22;const quiet=n===5||n===8||n===13||n===17;const target=[.72,quiet?.20:.34,.27,0,tense?.28:.015,bonded?.34:0];this.bus.gain.setTargetAtTime(this.volume*.47,t,.3);this.layers.forEach((g,j)=>g.gain.setTargetAtTime(target[j],t,.32));}
 silence(){if(this.ctx&&this.bus){this.bus.gain.setTargetAtTime(0,this.ctx.currentTime,.12);this.playing=false}}
 stop(){for(const n of this.notes){try{n.o.onended=null;n.o.stop();n.o.disconnect();n.g.disconnect();n.f?.disconnect()}catch{}}this.notes.clear();this.level=-1;this.cursor=0;this.last=0;}
 dispose(){this.stop();if(this.ctx){this.ctx.close().catch(()=>{});this.ctx=null;}this.bus=null;this.layers=[];}
}
