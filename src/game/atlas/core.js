// @ts-nocheck
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const near=(a,b,d)=>Math.abs(a-b)<d;
export const rectHit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
export const enemyStats={drone:{hp:40,w:56,h:36,range:210,damage:9},enforcer:{hp:65,w:48,h:70,range:82,damage:13},turret:{hp:45,w:50,h:45,range:240,damage:10},heavy:{hp:150,w:100,h:82,range:150,damage:19}};
export const SAVE='tenkoshi-campaign-atlas-v1';
export function readSave(storage,count){try{const a=JSON.parse(storage.getItem(SAVE));if(a?.version!==1||!Number.isInteger(a.level)||a.level<0||a.level>=count)return null;return {version:1,level:a.level,checkpoint:a.checkpoint===true,reduced:a.reduced===true,assist:a.assist===true,sound:a.sound===true,done:Array.isArray(a.done)?[...new Set(a.done.filter(n=>Number.isInteger(n)&&n>=0&&n<count))]:[]};}catch{return null}}
export function writeSave(storage,a){try{storage.setItem(SAVE,JSON.stringify(a));return true}catch{return false}}
export function createWorld(level,checkpoint=false){const x=checkpoint?level.checkpoint:level.spawn[0];return {level,t:0,camera:0,player:{x,y:380,w:30,h:60,vx:0,vy:0,facing:1,ground:false,jumps:0,coyote:0,buffer:0,hp:100,res:0,inv:0,attack:0,attackHit:false,dodge:0,dodgeCD:0,cyberCD:0,aura:0},enemies:level.enemies.map((e,i)=>{const a=enemyStats[e.type];return {...e,...a,id:i,maxHp:a.hp,home:e.x,y:e.type==='drone'?335:440-a.h,phase:'idle',timer:0,pattern:0,target:0}}),stations:level.stations.map(s=>({...s,done:false})),checkpoint,clue:false,projectiles:[],notice:'',noticeTime:0,completed:false,dead:false,events:[]}}
const notify=(w,t)=>{w.notice=t;w.noticeTime=3.5};
const event=(w,t)=>w.events.push(t);
function hurt(w,damage,source,guard,assist){const p=w.player;if(p.inv>0||p.dodge>0||p.aura>0)return;if(assist)damage*=.5;if(guard&&(source-p.x)*p.facing>=0){damage*=.25;p.res=clamp(p.res+14,0,100);event(w,'guard')}else event(w,'hit');p.hp=Math.max(0,p.hp-damage);p.inv=.65;if(p.hp<=0){w.dead=true;event(w,'dead')}}
function strike(w,e,dmg){if(e.hp<=0)return;e.hp=Math.max(0,e.hp-dmg);w.player.res=clamp(w.player.res+12,0,100);event(w,'hitEnemy');if(e.hp<=0)event(w,'defeatEnemy')}
export function canExit(w){return w.stations.every(s=>s.done)&&!w.enemies.some(e=>e.type==='heavy'&&e.hp>0)}
export function step(w,held,pressed,dt=1/60,assist=false){if(w.dead||w.completed)return;const p=w.player,l=w.level;w.t+=dt;w.noticeTime=Math.max(0,w.noticeTime-dt);for(const k of ['inv','attack','dodge','dodgeCD','cyberCD','aura','coyote','buffer'])p[k]=Math.max(0,p[k]-dt);if(p.ground)p.coyote=.1;
 const move=(held.has('right')?1:0)-(held.has('left')?1:0),guard=held.has('guard');if(move&&p.dodge<=0)p.facing=move;
 if(pressed.has('jump'))p.buffer=.13;if(p.buffer>0&&(p.coyote>0||p.jumps<2)){p.vy=-510;p.jumps=p.coyote>0?1:p.jumps+1;p.ground=false;p.coyote=0;p.buffer=0;event(w,'jump')}
 if(pressed.has('dodge')&&p.dodgeCD<=0){p.dodge=.22;p.dodgeCD=.68;event(w,'dodge')}
 if(pressed.has('attack')&&p.attack<=0){p.attack=.32;p.attackHit=false;event(w,'attack')}
 if(pressed.has('cyber')&&p.cyberCD<=0){p.cyberCD=.55;w.projectiles.push({x:p.x+p.w/2,y:p.y+25,vx:520*p.facing,life:.9,team:'player'});event(w,'cyber')}
 if(pressed.has('manifest')&&p.res>=100){p.res=0;p.aura=1.15;for(const e of w.enemies)if(Math.abs(e.x-p.x)<240)strike(w,e,45);p.res=0;event(w,'manifest')}
 const target=p.dodge>0?620*p.facing:move*(guard?125:265);p.vx+=(target-p.vx)*Math.min(1,dt*(p.ground?16:10));p.x=clamp(p.x+p.vx*dt,0,l.width-p.w);const old=p.y+p.h;p.vy+=1420*dt;if(!held.has('jump')&&p.vy< -200)p.vy+=900*dt;p.y+=p.vy*dt;p.ground=false;
 if(p.vy>=0){let surface=Infinity;for(const [x,y,ww] of [...l.floor,...l.platforms])if(p.x+p.w>x&&p.x<x+ww&&old<=y+2&&p.y+p.h>=y)surface=Math.min(surface,y);if(surface<Infinity){p.y=surface-p.h;p.vy=0;p.ground=true;p.jumps=0}}
 if(p.y>620){w.dead=true;event(w,'dead');return}
 if(p.attack>.1&&p.attack<.23&&!p.attackHit){p.attackHit=true;for(const e of w.enemies){const dx=e.x+e.w/2-(p.x+p.w/2);if(e.hp>0&&dx*p.facing>=-12&&Math.abs(dx)<97&&Math.abs(e.y+e.h/2-(p.y+p.h/2))<64)strike(w,e,22)}}
 for(const e of w.enemies){if(e.hp<=0)continue;const dist=p.x+p.w/2-(e.x+e.w/2);const abs=Math.abs(dist);if(e.type==='drone')e.y=335+Math.sin(w.t*2+e.id)*12;if(e.phase==='idle'&&abs<e.range+40){e.phase='tell';e.timer=assist?1.05:.72;e.target=Math.sign(dist)||1;e.pattern++}else if(e.phase==='tell'){e.timer-=dt;if(e.timer<=0){e.phase='recover';e.timer=e.type==='heavy'?1.1:.8;if(e.type==='drone'||e.type==='turret'||(e.type==='heavy'&&e.pattern%2===0)){w.projectiles.push({x:e.x+e.w/2,y:e.y+e.h*.55,vx:260*e.target,life:1.15,team:'enemy',damage:e.damage});}else if(abs<e.range&&Math.abs(p.y+30-(e.y+e.h/2))<75)hurt(w,e.damage,e.x,guard,assist);event(w,'enemyAttack')}}else if(e.phase==='recover'){e.timer-=dt;if(e.timer<=0)e.phase='idle'}}
 for(const b of w.projectiles){b.x+=b.vx*dt;b.life-=dt;if(b.team==='player'){for(const e of w.enemies)if(e.hp>0&&rectHit({x:b.x-8,y:b.y-18,w:16,h:36},e)){strike(w,e,24);b.life=0;break}}else if(rectHit({x:b.x-5,y:b.y-5,w:10,h:10},p)){hurt(w,b.damage,b.x-b.vx*.1,guard,assist);b.life=0}}w.projectiles=w.projectiles.filter(b=>b.life>0);
 for(const h of l.hazards){const phase=(w.t+h.phase)%3.6;if(phase>2.1&&phase<3.1&&p.x+p.w>h.x&&p.x<h.x+h.w&&p.y+p.h>398)hurt(w,12,h.x,guard,assist)}
 if(!w.checkpoint&&near(p.x,l.checkpoint,65)&&p.ground){w.checkpoint=true;p.hp=100;notify(w,'Checkpoint — health restored');event(w,'checkpoint')}
 for(const s of w.stations){if(s.done||!near(p.x,s.x,78))continue;if(s.action?(pressed.has(s.action)||held.has(s.action)):pressed.has('interact')){s.done=true;notify(w,s.label+' complete');event(w,'station');if(l.mode==='safe')event(w,'dialogue')}}
 if(!w.clue&&near(p.x,l.clue.x,65)&&pressed.has('interact')){w.clue=true;event(w,'clue')}
 if(near(p.x,l.exit,70)&&pressed.has('interact')){if(canExit(w)){w.completed=true;event(w,'complete')}else notify(w,w.stations.some(s=>!s.done)?'Finish remaining stations':'Disable heavy security unit')}
 const targetCam=clamp(p.x-350+p.facing*65,0,l.width-960);w.camera+=(targetCam-w.camera)*Math.min(1,dt*5);}
