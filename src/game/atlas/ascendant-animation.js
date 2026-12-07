// @ts-nocheck
// Stable frame timing; one-shots use action timers, not a global modulo.
export function heroFrame(p,state,count,clock,reduced=false){
 if(reduced||count<2)return 0;
 if(state!==clock.state){clock.state=state;clock.start=clock.now;clock.distance=0;clock.lastX=p.x}
 const elapsed=Math.max(0,clock.now-clock.start);
 if(state==='attack')return Math.min(count-1,Math.floor(Math.max(0,1-p.attack/.32)*count));
 if(state==='dodge')return Math.min(count-1,Math.floor(Math.max(0,1-p.dodge/.22)*count));
 if(state==='hit')return Math.min(count-1,Math.floor(Math.max(0,1-p.inv/.65)*count));
 if(state==='jump')return p.vy < -240?0:count-1;
 if(state==='fall')return count-1;
 if(state==='guard')return Math.min(count-1,Math.floor(elapsed*8));
 if(state==='run'){clock.distance+=Math.abs(p.x-clock.lastX);clock.lastX=p.x;return Math.floor(clock.distance/19)%count}
 return Math.floor(elapsed*3)%count;
}
export function enemyFrame(e,count,t,reduced=false){
 if(reduced||count<2)return 0;
 if(e.phase==='tell')return Math.min(count-1,Math.max(0,Math.floor((1-e.timer/1.05)*count)));
 if(e.phase==='recover')return Math.min(count-1,Math.max(0,Math.floor((1-e.timer/1.1)*count)));
 return Math.floor(t*3+e.id)%count;
}
