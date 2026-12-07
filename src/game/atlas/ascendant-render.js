// @ts-nocheck
// Runtime material/prop pass; procedural detail, not final painted artwork.
export function drawDistrict(ctx,l,cam,t,reduced){
 const sector=l.sectors?.find(s=>cam+480>=s.x&&cam+480<s.end)||l.sectors?.[0];if(!sector)return;
 const tint=ctx.createLinearGradient(0,0,0,540);tint.addColorStop(0,'rgba(7,12,20,.10)');tint.addColorStop(.65,'rgba(3,10,16,.04)');tint.addColorStop(1,'rgba(2,5,9,.45)');ctx.fillStyle=tint;ctx.fillRect(0,0,960,540);
 ctx.save();ctx.globalAlpha=.35;
 for(let n=Math.floor(cam/310)-1;n<=Math.floor((cam+960)/310)+1;n++){
  const x=n*310-cam;const h=90+((n*47+l.chapter*31)%90+90)%90;
  const g=ctx.createLinearGradient(x,440-h,x+46,440);g.addColorStop(0,'#687780');g.addColorStop(.25,'#26363c');g.addColorStop(1,'#101820');ctx.fillStyle=g;
  ctx.fillRect(x+32,440-h,34,h);ctx.fillRect(x+24,440-h,50,7);ctx.fillStyle='#192127';ctx.fillRect(x+39,440-h+10,5,h-15);
  ctx.strokeStyle='#86969a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+66,440-h+16);ctx.lineTo(x+160,440-h+16);ctx.lineTo(x+160,440-h+53);ctx.stroke();
  ctx.fillStyle=l.palette[3];ctx.fillRect(x+45,440-h+20,13,4);
 }
 ctx.restore();
 const local=cam+480-sector.x;if(local<720){ctx.save();ctx.globalAlpha=Math.min(1,(720-local)/220);ctx.fillStyle='rgba(7,14,20,.78)';ctx.fillRect(20,82,Math.min(390,sector.name.length*9+48),35);ctx.font='600 15px system-ui';ctx.fillStyle='#cfe0df';ctx.fillText(sector.name,34,105);ctx.restore()}
}
export function drawSurface(ctx,x,y,w,depth,palette,cam,platform=false){
 if(x+w<cam-40||x>cam+1000)return;
 const g=ctx.createLinearGradient(0,y,0,y+depth);g.addColorStop(0,'#66737a');g.addColorStop(.13,'#343e44');g.addColorStop(.4,'#212a30');g.addColorStop(1,'#0a1118');ctx.fillStyle=g;ctx.fillRect(x,y,w,depth);
 ctx.fillStyle='rgba(217,227,224,.7)';ctx.fillRect(x,y,w,1.5);ctx.fillStyle=palette[3];ctx.globalAlpha=.55;ctx.fillRect(x,y+2,w,2);ctx.globalAlpha=1;
 const a=Math.max(x+9,Math.floor((cam-48)/42)*42),end=Math.min(x+w-6,cam+1010);
 for(let k=a;k<end;k+=42){ctx.fillStyle='rgba(0,0,0,.48)';ctx.fillRect(k,y+7,1,depth-9);ctx.fillStyle='#929b9d';ctx.fillRect(k+3,y+7,2,2);ctx.fillStyle='rgba(204,221,222,.12)';ctx.fillRect(k+7,y+9,18,1);if(!platform){ctx.fillStyle='rgba(0,0,0,.38)';ctx.fillRect(k+9,y+20,26,4)}}
 if(platform){ctx.strokeStyle='#414f58';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+3,y+depth);ctx.lineTo(x+12,y+depth+9);ctx.lineTo(x+w-12,y+depth+9);ctx.lineTo(x+w-3,y+depth);ctx.stroke()}
}
