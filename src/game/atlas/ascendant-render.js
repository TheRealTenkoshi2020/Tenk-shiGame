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
// Kagami P1-4 scaffold (PROVISIONAL procedural art): Ayame's study as an interior at the end of L04.
// Location language follows the C06 stills (desk lamp, beige CRT, bookshelves, papers, dark window).
// No green, no fox, no Samira light: the computer glows pale until the download.
export function drawInterior(ctx,room,cam,t,reduced){
 const x0=room.x-cam,x1=room.end-cam;if(x1<0||x0>960)return;
 ctx.save();
 const wall=ctx.createLinearGradient(0,40,0,440);wall.addColorStop(0,'#1a1410');wall.addColorStop(1,'#2a2019');
 ctx.fillStyle=wall;ctx.fillRect(x0,30,x1-x0,410);
 // doorway frame
 ctx.fillStyle='#0d0a08';ctx.fillRect(x0-14,30,22,410);ctx.fillStyle='#3a2d22';ctx.fillRect(x0+8,30,4,410);
 // window with city rain
 const wx=x0+40;ctx.fillStyle='#0b1622';ctx.fillRect(wx,120,70,120);ctx.strokeStyle='#4a3a2c';ctx.lineWidth=5;ctx.strokeRect(wx,120,70,120);ctx.beginPath();ctx.moveTo(wx+35,120);ctx.lineTo(wx+35,240);ctx.stroke();
 if(!reduced){ctx.fillStyle='rgba(170,195,215,.35)';for(let i=0;i<9;i++){const yy=120+((i*37+t*160)%120);ctx.fillRect(wx+6+i*7,yy,1,7)}}
 // bookshelves
 for(let k=0;k<2;k++){const bx=x0+140+k*58;ctx.fillStyle='#2d2219';ctx.fillRect(bx,90,52,350);for(let r=0;r<6;r++){ctx.fillStyle='#1b140f';ctx.fillRect(bx+4,98+r*56,44,48);for(let b=0;b<6;b++){ctx.fillStyle=['#5b4636','#6e5b44','#3e4a52','#584038'][(b+r+k)%4];ctx.fillRect(bx+6+b*7,106+r*56+(b%3)*3,5,38-(b%3)*3)}}}
 // desk, lamp, CRT, papers
 const dx=(room.desk??room.end-150)-cam+20;ctx.fillStyle='#3b2b1f';ctx.fillRect(dx-60,372,150,10);ctx.fillRect(dx-54,382,8,58);ctx.fillRect(dx+78,382,8,58);
 const lamp=ctx.createRadialGradient(dx-40,360,4,dx-40,372,120);lamp.addColorStop(0,'rgba(255,196,120,.42)');lamp.addColorStop(1,'rgba(255,196,120,0)');ctx.fillStyle=lamp;ctx.fillRect(dx-170,250,260,190);
 ctx.fillStyle='#2a221a';ctx.fillRect(dx-46,340,4,32);ctx.fillRect(dx-54,336,20,6);
 ctx.fillStyle='#cfc4ad';ctx.fillRect(dx+2,318,60,50);ctx.fillStyle='#111a1f';ctx.fillRect(dx+8,324,48,36);
 const glow=.55+(reduced?0:Math.sin(t*3)*.05);ctx.fillStyle=`rgba(196,214,226,${glow})`;ctx.fillRect(dx+12,328,40,28);
 ctx.fillStyle='#d9d3c4';ctx.fillRect(dx-30,368,22,4);ctx.fillRect(dx-6,369,18,3);
 ctx.restore();
}
