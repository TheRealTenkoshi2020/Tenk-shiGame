// Technical candidate gate: not proof of artistic quality or owner approval.
export function validateFilm(scene,edit,probe,sourceHash,originalHash) {
  const errors=[],check=(ok,msg)=>{if(!ok)errors.push(msg)};
  const v=probe.streams?.find(s=>s.codec_type==="video"),a=probe.streams?.find(s=>s.codec_type==="audio");
  const fps=String(v?.avg_frame_rate||"0/1").split("/").map(Number);const rate=fps[0]/(fps[1]||1);
  const duration=Number(probe.format?.duration);
  check(edit.sceneId===scene.id,"Scene ID mismatch");
  check(typeof sourceHash==="string"&&/^[a-f0-9]{64}$/.test(sourceHash)&&sourceHash!==originalHash,"Media must differ from original rejected film");
  check(v?.codec_name==="h264","Expected H.264 video");
  check(v?.width>=1280&&v?.height>=720&&Math.abs(v.width/v.height-16/9)<.025,"Expected at least 720p 16:9");
  check(rate>=23.9,"Expected at least 24 FPS");
  check(v?.pix_fmt==="yuv420p","Expected browser-compatible yuv420p");
  check(a?.codec_name==="aac"&&a?.channels>=2&&Number(a.sample_rate)>=44100,"Expected AAC stereo at 44.1 kHz or higher");
  check(Number.isFinite(duration)&&duration>0,"Invalid media duration");
  check(typeof edit.provenance==="string"&&edit.provenance.trim().length>=20,"Document real footage/animation origin");
  check(typeof edit.voiceProvenance==="string"&&edit.voiceProvenance.trim().length>=20,"Document speech source and rights");
  check(!/\bespeak\b|placeholder|scratch voice|motion animatic|still.image pan/i.test((edit.provenance||"")+" "+(edit.voiceProvenance||"")),"Rejected production method declared");
  check(edit.rightsConfirmed===true,"Confirm rights to footage, performances and audio");
  const shots=Array.isArray(edit.shots)?edit.shots:[];
  check(shots.length===scene.shots.length,"All canonical shots must be accounted for");
  let previous=0;
  const result=scene.shots.map((q,i)=>{
    const e=shots[i]||{},start=e.start,end=e.end;
    check(e.id===q.id,`Shot order/identity mismatch at ${q.id}`);
    check(Number.isFinite(start)&&Number.isFinite(end)&&end>start&&Math.abs(start-previous)<.075,`Invalid or discontinuous timing at ${q.id}`);
    previous=end;
    if(q.line){check(e.spokenLine===q.line&&e.speaker===q.speaker,`Dialogue or speaker changed at ${q.id}`);check(Number.isFinite(e.cueStart)&&Number.isFinite(e.cueEnd)&&e.cueStart>=start-.001&&e.cueEnd<=end+.001&&e.cueEnd>e.cueStart,`Invalid caption timing at ${q.id}`)}
    else check(e.spokenLine===undefined||e.spokenLine==="",`Unexpected dialogue at ${q.id}`);
    return {...q,start,duration:end-start,caption:q.line||"",captionStart:q.line?e.cueStart:null,captionEnd:q.line?e.cueEnd:null,visualStatus:"PRODUCTION_CANDIDATE_REVIEW_REQUIRED"};
  });
  check(Math.abs(previous-duration)<.15,"Last shot does not match film duration");
  if(errors.length)throw Error(errors.join("\n"));
  return {...scene,duration:previous,shots:result,status:"PRODUCTION_CANDIDATE_REVIEW_REQUIRED",mediaStatus:"Technical gate passed; artistic, audible and independent browser review required"};
}
function timestamp(seconds){const n=Math.round(seconds*1000);return [Math.floor(n/3600000),Math.floor(n/60000)%60,Math.floor(n/1000)%60].map(x=>String(x).padStart(2,"0")).join(":")+"."+String(n%1000).padStart(3,"0")}
export function captionsFor(scene){return "WEBVTT\n\n"+scene.shots.filter(q=>q.line).map(q=>`${q.id}\n${timestamp(q.captionStart)} --> ${timestamp(q.captionEnd)}\n${q.speaker}: ${q.line.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}\n`).join("\n")}
