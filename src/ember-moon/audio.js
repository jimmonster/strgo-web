const semitone=n=>440*2**((n-69)/12)
export class Sound {
  constructor(settings){
    this.settings=settings;this.ctx=null;this.battle=false;this.boss=false;this.index=0;this.next=0;this.last={}
  }
  unlock(){
    try{
      if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return}
      const c=this.ctx=new AudioContext()
      this.master=c.createGain()
      this.fx=c.createGain()
      this.music=c.createGain()
      const compressor=c.createDynamicsCompressor()
      compressor.threshold.value=-15;compressor.ratio.value=7
      this.fx.connect(this.master);this.music.connect(this.master)
      this.master.connect(compressor);compressor.connect(c.destination)
      const buffer=c.createBuffer(1,Math.floor(c.sampleRate*1.6),c.sampleRate)
      const data=buffer.getChannelData(0)
      for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**3
      const impulse=c.createConvolver()
      impulse.buffer=buffer
      const wet=c.createGain();wet.gain.value=.185
      this.music.connect(impulse);impulse.connect(wet);wet.connect(this.master)
      const noise=c.createBuffer(1,c.sampleRate,c.sampleRate)
      const d=noise.getChannelData(0)
      for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
      this.noiseBuffer=noise
      this.next=c.currentTime+.075
      this.apply()
    }catch{this.ctx=null}
  }
  apply(){
    const c=this.ctx,s=this.settings
    if(!c)return
    const set=(obj,value)=>obj.gain.setTargetAtTime(value,c.currentTime,.025)
    set(this.master,s.mute?0:.72)
    set(this.fx,s.sound/100)
    set(this.music,s.music/100)
  }
  tone(freq,time,duration,amplitude=.12,type='sine',end=freq,bus=this.fx,attack=.009){
    const c=this.ctx,o=c.createOscillator(),v=c.createGain()
    o.type=type;o.frequency.setValueAtTime(freq,time)
    if(end!==freq)o.frequency.exponentialRampToValueAtTime(Math.max(end,16),time+duration)
    v.gain.setValueAtTime(.0001,time)
    v.gain.exponentialRampToValueAtTime(amplitude,time+Math.min(attack,duration/2))
    v.gain.exponentialRampToValueAtTime(.0001,time+duration)
    o.connect(v);v.connect(bus)
    o.start(time);o.stop(time+duration+.036)
    o.onended=()=>{o.disconnect();v.disconnect()}
  }
  noise(f,time,duration,amplitude=.1,fall=.5,bus=this.fx){
    const c=this.ctx,n=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain()
    n.buffer=this.noiseBuffer
    filter.type='bandpass';filter.frequency.value=f;filter.Q.value=1.05
    filter.frequency.exponentialRampToValueAtTime(Math.max(36,f*fall),time+duration)
    gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(amplitude,time+.009)
    gain.gain.exponentialRampToValueAtTime(.0001,time+duration)
    n.connect(filter);filter.connect(gain);gain.connect(bus)
    n.start(time);n.stop(time+duration+.019)
    n.onended=()=>{n.disconnect();filter.disconnect();gain.disconnect()}
  }
  pluck(midi,t,gain=.2,bus=this.music,slow=false){
    const f=semitone(midi)
    this.tone(f,t,slow?3.4:1.48,gain,'sine',f*.999,bus,slow?.17:.009)
    this.tone(f*2.008,t,slow?2.32:.95,gain*.33,'sine',f*2,bus,slow?.23:.006)
    this.tone(f*3.025,t,.365,gain*.055,'triangle',f*3,bus)
    if(!slow)this.noise(f*3.5,t,.068,gain*.1,.35,bus)
  }
  update(playing,boss){
    const c=this.ctx
    if(!c||c.state!=='running'||this.settings.mute||this.settings.music===0)return
    if(playing!==this.battle||boss!==this.boss){this.next=c.currentTime+.05;this.index=0;this.battle=playing;this.boss=boss}
    if(this.next<c.currentTime-.2)this.next=c.currentTime+.04
    while(this.next<c.currentTime+.2){
      const ix=this.index++,t=this.next,bar=Math.floor(ix/8)%8,s=ix%8
      const roots=[38,34,41,36,38,34,32,33]
      const root=roots[bar]
      const notes=[
        [62,69,72,74,77,74,72,69],[58,65,67,70,74,77,74,70],
        [65,69,72,77,79,77,74,72],[60,67,72,74,79,74,72,67],
        [62,65,69,74,81,79,77,74],[58,65,70,74,77,74,70,65],
        [56,63,68,72,75,72,68,63],[57,64,69,72,76,74,69,64]
      ]
      if(s===0||s===4){
        this.pluck(root+(s===4?7:0),t,.265,this.music,true)
        this.pluck(root+12,t,.109,this.music,true)
      }
      const theme=[0,2,3,5,7,10,12,14,16,19,20,23,24,26,29,31,32,33,35,37,39,42,44,46,48,50,51,53,56,58,60]
      if(theme.includes(ix%64)||playing&&s%2===0)this.pluck(notes[bar][s],t,.13+(s%4===0?.055:0))
      if(playing){
        if(s%4===0||(boss&&s%2===1))this.tone(128,t,.43,.32,'sine',43,this.music)
        if(s===2||s===6)this.noise(661,t,.21,.11,.25,this.music)
        if(s===0||s===3||s===5||s===7)this.pluck(root+12+(s===3?7:0),t,.154)
      }
      this.next+=playing?(boss?.193:.255):.396
    }
  }
  play(name){
    if(!this.ctx||this.settings.mute||!this.settings.sound)return
    const t=this.ctx.currentTime+.002
    const gap={hit:.069,fire:.09,kill:.097,xp:.077,zone:.084,hover:.115}
    if(this.last[name]+(gap[name]||.033)>t)return
    this.last[name]=t
    const chord=(notes,gain=.24,interval=.1)=>notes.forEach((n,i)=>this.pluck(n,t+interval*i,gain,this.fx))
    switch(name){
      case 'hover':this.tone(632,t,.095,.028);break
      case 'click':chord([69,76],.142,.039);break
      case 'fire':this.noise(3300,t,.159,.057,.28);this.tone(971,t,.194,.028,'sine',560);break
      case 'hit':this.noise(1763,t,.118,.08,.17);this.tone(204,t,.13,.05,'triangle',92);break
      case 'kill':this.noise(964,t,.262,.117,.1);this.tone(118,t,.15,.14,'sine',52);break
      case 'dash':this.noise(2463,t,.37,.3,.089);this.tone(489,t,.304,.079,'sine',114);break
      case 'rush':this.noise(971,t,.327,.133,.23);break
      case 'hurt':this.noise(549,t,.31,.34,.1);this.tone(157,t,.392,.31,'triangle',39);break
      case 'ready':chord([74,81,86],.162,.052);break
      case 'ult':chord([50,57,62,69,72,74,77,81],.256,.048);this.tone(195,t,1.33,.43,'sine',32);this.noise(3704,t,.802,.345,.1);break
      case 'zone':case 'burst':this.tone(89,t,.43,.177,'sine',31);this.noise(922,t,.391,.142,.15);break
      case 'chain':this.noise(6841,t,.247,.12,.152);this.tone(510,t,.15,.06,'triangle',110);break
      case 'xp':this.tone(774+Math.random()*233,t,.156,.055);break
      case 'roll':chord([74,69,65],.152,.052);break
      case 'up':chord([62,69,74,77,81],.22,.083);break
      case 'choose':chord([69,74,81],.142,.071);break
      case 'start':chord([50,62,69,74],.254,.129);this.noise(1480,t,.49,.174,.13);break
      case 'clear':chord([62,69,74,77,81,86],.263,.152);break
      case 'lost':chord([62,57,53,50,45,38],.313,.315);break
      case 'victory':chord([50,57,62,65,69,74,77,81,86],.291,.18);break
    }
  }
}
