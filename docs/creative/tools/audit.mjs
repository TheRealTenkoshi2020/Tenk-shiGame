import { chromium } from '/workspace/tenkoshi/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const BASE='http://127.0.0.1:8137/?test=1';
const OUT='/workspace/tenkoshi-shots';
const mode=process.argv[2]||'all';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--autoplay-policy=no-user-gesture-required','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const log=[];const errors=[];
const VIEWS={desktop:{viewport:{width:1366,height:900}},phone:{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2},phoneLand:{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2},fold:{viewport:{width:673,height:841},isMobile:true,hasTouch:true,deviceScaleFactor:2}};
async function page(view,journal,save){const ctx=await browser.newContext(VIEWS[view]);const p=await ctx.newPage();
 p.on('console',m=>{if(m.type()==='error')errors.push(`[${view}] ${m.text()}`)});p.on('pageerror',e=>errors.push(`[${view}] pageerror ${e.message}`));
 p.on('requestfailed',r=>errors.push(`[${view}] reqfail ${r.url()}`));p.on('response',r=>{if(r.status()>=400)errors.push(`[${view}] HTTP ${r.status()} ${r.url()}`)});
 await p.addInitScript(([j,s])=>{if(!sessionStorage.getItem('init')){localStorage.clear();if(j)localStorage.setItem('tenkoshi.chronicle.v1',JSON.stringify(j));if(s)localStorage.setItem('tenkoshi-campaign-atlas-v1',JSON.stringify(s));sessionStorage.setItem('init','1')}},[journal,save]);
 await p.goto(BASE);await p.waitForFunction(()=>window.__atlas);await p.waitForTimeout(800);return {ctx,p}}
const J=(dl,b,extra={})=>({version:1,seen:[],pending:null,music:true,volume:.55,codeDownloaded:dl,samiraBonded:b,pace:'manual',...extra});
const fullJ=J(true,true,{seen:['C00','C01','C02']});
const jFor=i=>i<=3?J(false,false,{seen:['C00','C01','C02']}):i===4?J(true,false,{seen:['C00','C01','C02']}):fullJ;
fs.mkdirSync(OUT+'/levels',{recursive:true});fs.mkdirSync(OUT+'/cinematics',{recursive:true});fs.mkdirSync(OUT+'/ui',{recursive:true});fs.mkdirSync(OUT+'/mobile',{recursive:true});
const levels=(await import('/workspace/tenkoshi/src/game/atlas/levels.js')).levels;
const cins=(await import('/workspace/tenkoshi/src/game/atlas/cinematics-live.js')).cinematics;

if(mode==='all'||mode==='ui'){
 for(const v of Object.keys(VIEWS)){const {ctx,p}=await page(v,null,null);await p.screenshot({path:`${OUT}/ui/title-${v}.png`});
  // clean begin -> opening
  await p.click('#continue');await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}/ui/opening-first-${v}.png`});
  const st=await p.evaluate(()=>({screen:__atlas.state().screen,cap:document.querySelector('.chronicle-caption')?.innerText,img:document.querySelector('.continuity-image')?.src,top:document.querySelector('.chronicle-top')?.innerText}));log.push({v,opening:st});
  if(v==='desktop'){ // skip x3 -> L01 intro
   for(let k=0;k<3;k++){await p.click('[data-c="skip"]');await p.waitForTimeout(500)}
   const s2=await p.evaluate(()=>({screen:__atlas.state().screen,h:document.querySelector('#panel h2')?.innerText,seen:JSON.parse(localStorage.getItem('tenkoshi.chronicle.v1')).seen}));log.push({skipChain:s2});
   await p.screenshot({path:`${OUT}/ui/L01-intro-after-opening-desktop.png`});
   await p.click('#enter');await p.waitForTimeout(800);
   // hold right 2.5s with real keys
   await p.keyboard.down('KeyD');await p.waitForTimeout(2500);await p.keyboard.up('KeyD');
   const s3=await p.evaluate(()=>{const w=__atlas.state().w;return {x:w.player.x,hp:w.player.hp,bonded:w.bonded}});log.push({L01move:s3});
   await p.screenshot({path:`${OUT}/ui/L01-play-desktop.png`});
   // checkpoint persistence: teleport to cp 1550
   await p.evaluate(()=>{const w=__atlas.state().w;w.player.x=1500;w.player.y=300});await p.keyboard.down('KeyD');await p.waitForTimeout(700);await p.keyboard.up('KeyD');await p.waitForTimeout(300);
   const sv=await p.evaluate(()=>JSON.parse(localStorage.getItem('tenkoshi-campaign-atlas-v1')));log.push({afterCheckpointSave:sv});
   await p.reload();await p.waitForFunction(()=>window.__atlas);await p.waitForTimeout(600);await p.click('#continue');await p.waitForTimeout(800);
   const s4=await p.evaluate(()=>{const s=__atlas.state();return {screen:s.screen,index:s.index,x:s.w?.player.x,cp:s.w?.checkpointX}});log.push({resumeAfterReload:s4});
  }
  if(v!=='desktop'){ // mobile gameplay
   await p.evaluate(()=>{const s=__atlas.state();});
   for(let k=0;k<3;k++){const b=await p.$('[data-c="skip"]');if(b){await b.click();await p.waitForTimeout(400)}}
   const e=await p.$('#enter');if(e){await e.click();await p.waitForTimeout(800)}
   const r=await p.$('[data-action="right"]');let box=r&&await r.boundingBox();
   log.push({v,rightBtn:box,canvas:await p.$eval('#screen',c=>{const b=c.getBoundingClientRect();return {w:b.width,h:b.height,top:b.top}}),scroll:await p.evaluate(()=>({sh:document.documentElement.scrollHeight,ih:innerHeight,sw:document.documentElement.scrollWidth,iw:innerWidth}))});
   if(box){await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);}
   // hold right via pointer events
   await p.evaluate(()=>{const b=document.querySelector('[data-action="right"]');b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:7,bubbles:true}))});await p.waitForTimeout(1500);
   const j=await p.$('[data-action="jump"]');await p.evaluate(()=>{const b=document.querySelector('[data-action="jump"]');b.dispatchEvent(new PointerEvent('pointerdown',{pointerId:8,bubbles:true}))});await p.waitForTimeout(120);
   await p.screenshot({path:`${OUT}/mobile/L01-play-${v}.png`,fullPage:true});
   await p.evaluate(()=>{for(const [a,id] of [['right',7],['jump',8]])document.querySelector(`[data-action="${a}"]`).dispatchEvent(new PointerEvent('pointerup',{pointerId:id,bubbles:true}))});
   log.push({v,touchMove:await p.evaluate(()=>{const w=__atlas.state().w;return w&&{x:w.player.x,y:w.player.y}})});
  }
  await ctx.close();}
}

if(mode==='all'||mode==='levels'){
 for(let i=0;i<levels.length;i++){const l=levels[i];const {ctx,p}=await page('desktop',jFor(i),{version:1,level:i,checkpoint:false,checkpointX:null,reduced:false,assist:false,sound:true,done:[...Array(i).keys()]});
  await p.evaluate(i=>__atlas.start(i),i);await p.waitForTimeout(500);
  const intro=await p.evaluate(()=>document.querySelector('#panel').innerText);
  await p.screenshot({path:`${OUT}/levels/${l.id}-0-intro.png`});
  await p.evaluate(()=>__atlas.play());
  const xs=[l.spawn[0]+200,...l.sectors.map(s=>Math.round((s.x+s.end)/2)),l.exit-150];
  const shots=[];
  for(const [k,x] of xs.entries()){await p.evaluate(x=>{const w=__atlas.state().w;w.player.x=x;w.player.y=300;w.player.vy=0;w.camera=Math.max(0,x-350);for(const e of w.enemies)e.phase='idle'},x);await p.waitForTimeout(700);
   const f=`${OUT}/levels/${l.id}-${k+1}-x${x}.png`;await (await p.$('#screen')).screenshot({path:f});shots.push(f)}
  const info=await p.evaluate(()=>{const w=__atlas.state().w;return {bonded:w.bonded,index:__atlas.state().index,screen:__atlas.state().screen,status:document.querySelector('#status').innerText,help:document.querySelector('.help').innerText,aura:document.querySelector('[data-action="manifest"]').textContent}});
  log.push({level:l.id,intro:intro.slice(0,600),info,shots});await ctx.close();}
}

if(mode==='all'||mode==='cin'){
 const {ctx,p}=await page('desktop',fullJ,null);
 for(const s of cins){
  await p.evaluate(()=>{});await p.click('#gallery').catch(async()=>{});await p.waitForTimeout(300);
  const btn=await p.$(`[data-scene="${s.id}"]`);if(!btn){log.push({cin:s.id,error:'not in gallery'});continue}
  await btn.click();await p.waitForTimeout(900);
  const rec=[];
  for(let k=0;k<s.shots.length;k++){await p.waitForFunction(()=>!document.querySelector('.continuity-loading')||document.querySelector('.continuity-loading').hidden,{timeout:6000}).catch(()=>{});await p.waitForTimeout(450);
   const d=await p.evaluate(()=>({cap:document.querySelector('.chronicle-caption')?.innerText.replace(/\n/g,' '),img:document.querySelector('.continuity-image')?.getAttribute('src'),nw:document.querySelector('.continuity-image')?.naturalWidth,prog:document.querySelector('[data-c="progress"]')?.innerText}));
   const f=`${OUT}/cinematics/${s.shots[k].id}.png`;await (await p.$('.chronicle-media')).screenshot({path:f});rec.push({...d,f});
   if(k<s.shots.length-1){await p.click('[data-c="next"]');await p.waitForTimeout(200)}}
  log.push({cin:s.id,title:s.title,shots:rec});
  await p.click('[data-c="skip"]');await p.waitForTimeout(400);
  const back=await p.evaluate(()=>({screen:__atlas.state().screen,j:JSON.parse(localStorage.getItem('tenkoshi.chronicle.v1'))}));
  if(back.screen!=='gallery')log.push({cin:s.id,afterSkip:back.screen});
  // gallery must not change progression
 }
 const j=await p.evaluate(()=>JSON.parse(localStorage.getItem('tenkoshi.chronicle.v1')));log.push({galleryJournalAfter:j});
 await ctx.close();
 // mobile cinematic sample
 for(const v of ['phone','phoneLand','fold']){const {ctx,p}=await page(v,fullJ,null);await p.click('#gallery');await p.waitForTimeout(300);await p.click('[data-scene="C00"]');await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}/mobile/C00-${v}.png`});await p.click('[data-c="next"]');await p.click('[data-c="next"]');await p.click('[data-c="next"]');await p.waitForTimeout(1200);await p.screenshot({path:`${OUT}/mobile/C00-04-${v}.png`});await ctx.close();}
}
fs.writeFileSync(`/workspace/tenkoshi-audit/log-${mode}.json`,JSON.stringify({log,errors},null,1));
console.log('errors',errors.length);console.log(errors.slice(0,30).join('\n'));
await browser.close();
