import { chromium } from '/workspace/tenkoshi/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const which=process.argv[2].split(',').map(Number);
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const levels=(await import('/workspace/tenkoshi/src/game/atlas/levels.js')).levels;
const J=(dl,b)=>({version:1,seen:['C00','C01','C02','C03','C04','C05','C06','C07','C08','C09','C10','C11','C12','C13','C14','C15','C16','C17','C18','C19','C20','C21','C22','C23','C24','C25'],pending:null,music:false,volume:.55,codeDownloaded:dl,samiraBonded:b,pace:'manual'});
const results=[];
for(const i of which){const ctx=await browser.newContext({viewport:{width:1280,height:800}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const j=i<=3?J(false,false):i===4?J(true,false):J(true,true);
 await p.addInitScript(([j,i])=>{if(!sessionStorage.getItem('x')){localStorage.clear();localStorage.setItem('tenkoshi.chronicle.v1',JSON.stringify(j));localStorage.setItem('tenkoshi-campaign-atlas-v1',JSON.stringify({version:1,level:i,checkpoint:false,reduced:false,assist:false,sound:false,done:[...Array(i).keys()]}));sessionStorage.setItem('x',1)}},[j,i]);
 await p.goto('http://127.0.0.1:8137/?test=1');await p.waitForFunction(()=>window.__atlas);
 await p.evaluate(i=>__atlas.start(i),i);await p.waitForTimeout(300);await p.click('#enter');
 const r=await p.evaluate(async(maxMs)=>{
  const codes={left:'KeyA',right:'KeyD',jump:'Space',attack:'KeyJ',interact:'KeyF',guard:'KeyL',dodge:'ShiftLeft',cyber:'KeyE'};
  const down=new Set();const kd=a=>{if(!down.has(a)){down.add(a);dispatchEvent(new KeyboardEvent('keydown',{code:codes[a]}))}};const ku=a=>{if(down.has(a)){down.delete(a);dispatchEvent(new KeyboardEvent('keyup',{code:codes[a]}))}};
  const tap=a=>{ku(a);kd(a);setTimeout(()=>ku(a),40)};
  const t0=performance.now();let deaths=0,dialogs=0,stuck=0,lastX=0,lastT=0,clueRead=false,events=[];let gameSec=0;
  while(performance.now()-t0<maxMs){await new Promise(r=>setTimeout(r,50));const s=__atlas.state();
   if(s.screen==='dialogue'){dialogs++;document.querySelector('#resume')?.click();continue}
   if(s.screen==='dead'){deaths++;events.push('dead@'+Math.round(s.w.player.x));document.querySelector('#retry')?.click();await new Promise(r=>setTimeout(r,200));document.querySelector('#enter')?.click();continue}
   if(s.screen==='intro'){document.querySelector('#enter')?.click();continue}
   if(s.screen==='cinematic'||s.screen==='complete'){return {done:true,ms:performance.now()-t0,gameSec:s.w.t,deaths,dialogs,events,screen:s.screen,clue:s.w.clue}}
   if(s.screen!=='play')continue;
   const w=s.w,p=w.player,l=w.level;
   let target=null,act=null;
   const st=w.stations.find(x=>!x.done);
   if(!w.clue&&(!st||l.clue.x<st.x))target=l.clue.x;else if(st){target=st.x;act=st.action||'interact'}else{const h=w.enemies.find(e=>e.type==='heavy'&&e.hp>0);target=h?h.x:l.exit}
   const dx=target-(p.x+p.w/2);
   const enemyNear=w.enemies.find(e=>e.hp>0&&Math.abs(e.x+e.w/2-(p.x+p.w/2))<100&&Math.abs(e.y-p.y)<120);
   if(enemyNear){const d=Math.sign(e=enemyNear.x-p.x);if(Math.sign(d)!==p.facing){ku(d>0?'left':'right');kd(d>0?'right':'left')}tap('attack');if(enemyNear.phase==='tell'&&Math.random()<.3)tap('dodge');continue}
   if(Math.abs(dx)<30){ku('left');ku('right');tap(act==='interact'||!act?'interact':act);continue}
   kd(dx>0?'right':'left');ku(dx>0?'left':'right');
   // gap or hazard ahead
   const ahead=p.x+(dx>0?60:-30);const onFloor=[...l.floor].some(([x,y,ww])=>ahead>x&&ahead<x+ww);const hz=l.hazards.some(h=>ahead+40>h.x&&ahead<h.x+h.w+20);
   if(p.ground&&(!onFloor||hz))tap('jump');
   if(Math.abs(p.x-lastX)<2){if(performance.now()-lastT>700){tap('jump');stuck++;lastT=performance.now()}}else{lastX=p.x;lastT=performance.now()}
  }
  const s=__atlas.state();return {done:false,ms:performance.now()-t0,gameSec:s.w.t,deaths,dialogs,events,x:s.w.player.x,stations:s.w.stations.map(x=>x.done),screen:s.screen};
 },240000);
 results.push({level:levels[i].id,...r,errs});console.log(JSON.stringify(results.at(-1)));await ctx.close()}
fs.writeFileSync(`/workspace/tenkoshi-audit/bot-${which.join('_')}.json`,JSON.stringify(results,null,1));await browser.close();
