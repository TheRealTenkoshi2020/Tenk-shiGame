(function(W){
  'use strict';
  class EnvironmentalAudio{
    constructor(){this.ctx=null;this.step=0;this.previousShot=-1;this.nodes=[];}
    attach(audio){if(this.ctx||!audio.ctx)return;const c=this.ctx=audio.ctx;this.parent=audio;this.env=c.createGain();this.env.connect(audio.master);this.fx=c.createGain();this.fx.connect(audio.sfxGain);
      const buffer=c.createBuffer(1,c.sampleRate*2,c.sampleRate),a=buffer.getChannelData(0);let seed=1771;for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;a[i]=(seed/4294967296*2-1);}
      this.buffer=buffer;
      const loop=(filterType,freq,gain,dest)=>{const src=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain();src.buffer=buffer;src.loop=true;filter.type=filterType;filter.frequency.value=freq;g.gain.value=gain;src.connect(filter);filter.connect(g);g.connect(dest);src.start();this.nodes.push(src,filter,g);return {src,filter,g};};
      this.wind=loop('lowpass',330,.045,this.env);this.roll=loop('bandpass',650,0,this.fx);this.roll.filter.Q.value=.65;
      this.trafficGain=c.createGain();this.trafficGain.gain.value=.017;this.trafficPan=c.createPanner();this.trafficPan.panningModel='HRTF';this.trafficPan.distanceModel='inverse';this.trafficPan.refDistance=12;this.trafficPan.maxDistance=180;this.trafficPan.rolloffFactor=1;this.trafficPan.setPosition(8,1,29);this.trafficPan.connect(this.env);const city=loop('lowpass',145,1,this.trafficGain);this.trafficGain.connect(this.trafficPan);
    }
    volumes(s){if(this.ctx)this.env.gain.setTargetAtTime(s.environmentVol,this.ctx.currentTime,.08);}
    pause(value){if(!this.ctx)return;this.env.gain.setTargetAtTime(value?0:this.currentEnvironment||0,this.ctx.currentTime,.035);this.fx.gain.setTargetAtTime(value?0:1,this.ctx.currentTime,.035);}
    update(dt,p,pos,state,listenerCamera){if(!this.ctx)return;const c=this.ctx,speed=Math.hypot(p.vx,p.vz),active=state.started&&!state.paused&&!state.inDialogue&&!state.inC00;
      this.currentEnvironment=state.settings.environmentVol*(state.chapter==='P01'?1:.32);this.env.gain.setTargetAtTime(active?this.currentEnvironment:0,c.currentTime,.08);this.fx.gain.setTargetAtTime(active?1:0,c.currentTime,.04);
      const surface=W.surfaceAt(pos.x,pos.z),grind=!!p.grind;
      this.roll.g.gain.setTargetAtTime(active&&state.onBoard&&(p.grounded||grind)?Math.min(.12,speed*.009):0,c.currentTime,.025);
      this.roll.filter.frequency.setTargetAtTime(grind?2100:surface==='grass'?240:surface==='asphalt'?850:530+speed*24,c.currentTime,.06);
      if(c.listener.positionX){c.listener.positionX.value=pos.x;c.listener.positionY.value=pos.y+1.5;c.listener.positionZ.value=pos.z;const e=listenerCamera.matrixWorld.elements;c.listener.forwardX.value=-e[8];c.listener.forwardY.value=-e[9];c.listener.forwardZ.value=-e[10];c.listener.upX.value=0;c.listener.upY.value=1;c.listener.upZ.value=0;}
      this.step+=dt*speed;if(active&&!state.onBoard&&p.grounded&&speed>.25&&this.step>.95){this.step=0;this.hit('step',surface);}
    }
    hit(kind,surface='concrete'){if(!this.ctx)return;const c=this.ctx,source=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();source.buffer=this.buffer;f.type='lowpass';f.frequency.value=kind==='grind'?2600:surface==='grass'?280:kind==='land'?580:1100;
      const now=c.currentTime,d=kind==='land'?.13:.055;g.gain.setValueAtTime(kind==='land'?.23:.085,now);g.gain.exponentialRampToValueAtTime(.001,now+d);source.connect(f);f.connect(g);g.connect(this.fx);source.start(now);source.stop(now+d+.01);source.onended=()=>{source.disconnect();f.disconnect();g.disconnect();};}
    cinematic(shot){if(this.previousShot===shot)return;this.previousShot=shot;if(!this.ctx)return;if(shot===3)this.parent.playTone(62,.3,.10);if(shot===4)this.parent.playTone(186,.5,.025);}
  }
  W.EnvironmentalAudio=EnvironmentalAudio;
})(globalThis.WorldRebirth);
