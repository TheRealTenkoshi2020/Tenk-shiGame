// @ts-nocheck
// Opt-in Genesis cinematic adapter. Preserve old films until verified replacement assets exist.
export function mergeGenesis(base,script,ready={}) {
 const byId=new Map(script.map(s=>[s.id,s]));
 return base.map(old=>{const s=byId.get(old.id),r=ready[old.id];
 if(!s||!r||r.approved!==true)return old;
 const complete=Array.isArray(r.stills)&&r.stills.length===s.shots.length&&r.stills.every(x=>typeof x==='string'&&x.length>0);
 if(!complete||typeof r.video!=='string'||!r.video||typeof r.captions!=='string'||!r.captions||!Number.isFinite(Number(r.duration))||Math.abs(Number(r.duration)-s.duration)>.5)return old;
 return {...old,title:s.title,period:s.period,trigger:s.trigger,duration:s.duration,video:r.video,captions:r.captions,forceStills:false,shots:s.shots.map((x,i)=>({id:x.id,set:'genesis',start:x.start,duration:x.duration,description:x.action,speaker:x.speaker,caption:x.line,image:r.stills[i]}))};
 });
}
