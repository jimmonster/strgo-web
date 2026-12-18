import { TAU, clamp, arts, combos, relics, legacy, costOf, paths, stages, stances, enemyTypes, newProfile, newSettings } from './data.js'

export const ARENA=14.4
export const STEP=1/60
const dist2=(a,b)=>(b.x-a.x)**2+(b.z-a.z)**2
const towards=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
const advance=(a,angle,speed)=>{ a.x+=Math.sin(angle)*speed; a.z+=Math.cos(angle)*speed }
const inArena=(a,r=ARENA)=>{
  const d=Math.hypot(a.x,a.z)
  if(d>r){a.x*=r/d; a.z*=r/d}
}
const at=(obj,ang,r)=>({x:obj.x+Math.sin(ang)*r,z:obj.z+Math.cos(ang)*r})
const coord=(obj)=>({x:obj.x,z:obj.z})
const near=(a,b,r)=>dist2(a,b)<r*r
const howMany=[18,24,1,29,35,1]
const waveCounts=[[5,6,7],[7,8,9],[1],[8,10,11],[10,12,13],[1]]
const saveKey='ember-moon:v1'
const modes=['easy','normal','hard']
const noEvents=()=>{}
export class Game {
  constructor({storage=null, onEvent=noEvents}={}) {
    this.onEvent=onEvent
    this.storage=storage
    this.profile=newProfile()
    this.settings=newSettings()
    this.run=null
    this.savedRun=null
    this.canSave=!!storage
    this.state='home'
    this.saveTimer=0
    this.load()
  }
  get p(){return this.run?.p}
  get boss(){return this.run?.enemies.find(e=>e.boss&&!e.dead)}
  get playing(){return this.state==='play'}
  get over(){return this.state==='lost'||this.state==='won'}
  emit(type,data={}){this.onEvent(type,data)}
  setState(state){this.state=state;this.emit('state',{state})}
  load(){
    if(!this.storage)return
    try {
      const raw=JSON.parse(this.storage.getItem(saveKey)||'null')
      if(!raw||raw.version!==1)return
      const profile=raw.profile||{}
      const s=raw.settings||{}
      for(const key of ['dust','wins','runs','kills','best','fastest'])if(Number.isFinite(profile[key]))this.profile[key]=Math.max(0,profile[key])
      for(const [key,v] of Object.entries(legacy))this.profile.legacy[key]=clamp((profile.legacy?.[key]|0),0,v.max)
      if(Object.hasOwn(stances,profile.stance))this.profile.stance=profile.stance
      if(modes.includes(profile.mode))this.profile.mode=profile.mode
      if(Array.isArray(profile.history))this.profile.history=profile.history.slice(0,8).filter(h=>h&&Number.isInteger(h.room)&&h.room>=1&&h.room<=6&&Number.isFinite(h.time)&&Number.isInteger(h.kills)&&typeof h.won==='boolean')
      for(const k of ['shake','hits','auto','mute','contrast'])if(typeof s[k]==='boolean')this.settings[k]=s[k]
      for(const k of ['sound','music'])if(Number.isFinite(s[k]))this.settings[k]=clamp(s[k],0,100)
      if(['low','high'].includes(s.quality))this.settings.quality=s.quality
      const r=raw.run
      if(r&&r.v===1&&Number.isInteger(r.room)&&r.room>=1&&r.room<=6&&r.p?.hp>0&&r.p.max>0&&r.p.arts&&Array.isArray(r.enemies)&&Array.isArray(r.bullets)&&Array.isArray(r.drops)&&Array.isArray(r.zones)&&Array.isArray(r.choices)&&Object.hasOwn(stances,r.stance)&&modes.includes(r.mode)&&['play','upgrade','route','relic'].includes(r.resumeTo)&&Number.isInteger(r.seed))this.savedRun=r
    }catch{this.canSave=false}
  }
  save(){
    if(this.run&&!this.over&&this.state!=='home'){
      this.run.resumeTo=this.state==='paused'?'play':this.state
      this.savedRun=this.run
    }
    if(!this.storage)return
    try{
      this.storage.setItem(saveKey,JSON.stringify({version:1,profile:this.profile,settings:this.settings,run:this.savedRun}))
      this.canSave=true
    }catch{this.canSave=false}
  }
  buy(key){
    if(!Object.hasOwn(legacy,key))return false
    const l=legacy[key],n=this.profile.legacy[key]||0
    if(!l||n>=l.max||this.profile.dust<costOf(key,n))return false
    this.profile.dust-=costOf(key,n)
    this.profile.legacy[key]=n+1
    this.save()
    this.emit('sound',{name:'up'})
    return true
  }
  random(){
    let s=this.run.seed=(this.run.seed+0x6D2B79F5)>>>0
    s=Math.imul(s^(s>>>15),s|1)
    s^=s+Math.imul(s^(s>>>7),s|61)
    return ((s^(s>>>14))>>>0)/4294967296
  }
  pick(list){return list[Math.floor(this.random()*list.length)]}
  id(){return ++this.run.id}
  start(seed=Math.floor(Math.random()*4294967296)){
    const meta={...this.profile.legacy}, stance=this.profile.stance
    const hp=100+12*(meta.vitality||0)-(stance==='sun'?10:0)
    this.run={
      v:1,seed:seed>>>0,originalSeed:seed>>>0,mode:this.profile.mode,stance,meta,id:0,room:1,time:0,roomTime:0,
      kills:0,damageDealt:0,damageTaken:0,earned:0,choices:[],redraw:1+(meta.insight||0),extra:0,combo:0,comboTTL:0,peak:0,
      enemies:[],bullets:[],drops:[],zones:[],shrines:[],perfect:0,relic:'',spent:false,wheel:0,pending:0,path:'',routeLog:[],nextSpawn:0,
      p:{skillCD:0,skillDelay:0,secondShot:false,parry:0,focus:0,chill:0,boost:0,chimeCD:3,x:0,z:1,face:Math.PI,dx:0,dz:-1,move:0,hp,max:hp,shield:0,energy:28,level:1,xp:0,need:10,arts:{},buff:0,invuln:0,
        fireCD:.25,shots:0,dashCD:0,dash:0,guardCD:0,stormCD:2.5,ult:0,ultTick:0,ultIndex:0,anim:0}
    }
    if(stance==='sun')this.p.arts.burn=1
    if(stance==='mist')this.p.arts.orbit=1
    this.savedRun=null
    this.enterRoom('')
  }
  continueRun(){
    if(!this.savedRun)return false
    this.run=this.savedRun
    for(const k of ['parry','chill','focus','boost'])this.p[k]??=0
    this.run.shrines??=[]
    this.run.bell??=0
    this.run.perfect??=0
    this.run.relic??='';this.run.spent??=false;this.p.chimeCD??=3
    this.p.skillCD??=0;this.p.skillDelay??=0;this.p.secondShot??=false;this.run.lockId??=0
    this.emit('room',{resume:true})
    this.setState(this.run.resumeTo)
    return true
  }
  pause(){
    if(!this.playing)return
    this.setState('paused')
    this.save()
  }
  resume(){
    if(this.state!=='paused')return
    this.setState('play')
  }
  home(){
    this.save()
    this.run=null
    this.setState('home')
  }
  finish(won){
    if(this.over||!this.run)return
    const r=this.run,m=this.profile
    r.earned+=Math.floor(r.kills/3)+(won?42:0)
    if(r.mode==='hard')r.earned=Math.ceil(r.earned*1.5)
    if(r.mode==='easy')r.earned=Math.ceil(r.earned*.8)
    m.dust+=r.earned
    m.kills+=r.kills
    m.runs++
    m.best=Math.max(r.room,m.best)
    if(won){
      m.wins++
      if(!m.fastest||r.time<m.fastest)m.fastest=r.time
    }
    m.history.unshift({won,time:r.time,kills:r.kills,room:r.room,mode:r.mode,earned:r.earned})
    m.history=m.history.slice(0,8)
    this.savedRun=null
    this.setState(won?'won':'lost')
    this.save()
    this.emit('sound',{name:won?'victory':'lost'})
  }
  enterRoom(path){
    const r=this.run,p=r.p
    r.path=path
    if(path)r.routeLog.push(path)
    r.roomTime=0
    r.roomKills=0
    r.goal=howMany[r.room-1]
    r.wave=0
    r.bossRoom=r.room%3===0
    r.cleared=false;r.hazardDelay=r.bossRoom?5.2:8.35
    r.interlude=0
    r.nextSpawn=0
    r.enemies=[];r.drops=[];r.bullets=[];r.zones=[];r.shrines=[];r.bell=0;r.lockId=0
    r.combo=0;r.comboTTL=0;r.wheel=0
    r.choices=[]
    Object.assign(p,{skillCD:0,skillDelay:0,secondShot:false,parry:0,focus:0,chill:0,boost:0,chimeCD:3,x:0,z:r.bossRoom?3:1,dx:0,dz:-1,face:Math.PI,move:0,dash:0,dashCD:0,invuln:1.25,fireCD:.42,ult:0,guardCD:0,stormCD:2.1})
    p.shield=Math.max(p.shield,(r.meta.armor||0)*6+(p.arts.guard||0)*12+(r.relic==='seal'?12:0))
    if(path==='wind'){p.energy=100;p.shield+=20}
    if(path==='dawn')this.heal(Math.ceil(p.max*.3))
    if(path==='gold')r.earned+=16
    if(path==='shrine'){this.heal(15);r.redraw++}
    if(path==='thorn'){p.hp=Math.max(1,Math.ceil(p.hp*.82));p.buff+=.18}
    if(r.room>1)this.heal(8)
    const a=this.random()*TAU
    for(let i=0;i<2;i++){
      const pos=at({x:0,z:0},a+i*Math.PI,10+this.random()*2)
      this.drop(i===0?'heal':'charge',pos,i===0?18:32)
    }
    if(r.room===2||r.room===4||r.room===5){
      const count=r.room===2?2:r.room===4?4:3
      const type=r.room===2?'spring':r.room===4?'ice':'star'
      for(let i=0;i<count;i++){
        const pos=at({x:0,z:0},a+.85+i*TAU/count,(r.room===4?5.25:6.8)+this.random()*2.86)
        r.shrines.push({id:this.id(),...pos,type,cooldown:0,radius:type==='ice'?2.27:1.69})
      }
    }
    this.emit('room',{resume:false})
    this.spawnWave()
    this.setState('play')
    if(path==='blood')this.offerArt(true)
    this.save()
  }
  spawnWave(){
    const r=this.run,p=r.p
    const n=waveCounts[r.room-1][r.wave]
    if(!n)return
    r.wave++
    r.nextSpawn=0
    let offset=this.random()*TAU
    const kinds=(r.room===1?['shade','shade','shade','lantern']:r.room===2?['shade','shade','wolf','lantern']:['shade','shade','wolf','lantern','ogre'])
    for(let i=0;i<n;i++){
      const angle=offset+TAU*(i+this.random()*.35)/n
      const radius=(r.room===1&&r.wave===1?6.9:9.3)+this.random()*3.2
      let pos=at({x:0,z:0},angle,radius)
      if(near(p,pos,5))pos=at(p,towards(p,{x:0,z:0})+this.random()*1.6-.8,7+this.random()*5)
      let kind=r.bossRoom?(r.room===3?'warden':'eclipse'):this.pick(kinds)
      if(r.room===1&&r.wave===1)kind=i===3?'lantern':'shade'
      if(r.room===1&&r.wave===3&&i===0)kind='wolf'
      if(r.room===2&&r.wave===3&&i===0)kind='ogre'
      if(r.room===4&&r.wave>=2&&i===n-2||r.room===5&&(i===1||r.wave===3&&i===n-2))kind='scribe'
      this.spawn(kind,r.bossRoom?{x:0,z:-5}:pos,.48+i*.065)
    }
    if(!r.bossRoom&&r.wave>1)this.emit('banner',{title:'第 '+r.wave+' 波',sub:stages[r.room-1]})
  }
  spawn(kind,pos,wait=.5){
    const r=this.run,base=enemyTypes[kind]
    const factor=(base.boss?1:1+(r.room-1)*.29)*(r.mode==='hard'?1.27:r.mode==='easy'?.69:1)
    const hp=Math.round(base.hp*factor)
    const e={...pos,id:this.id(),kind,hp,max:hp,boss:!!base.boss,face:towards(pos,r.p),speed:base.speed*(r.mode==='hard'?1.14:1),radius:base.radius,
      damage:Math.round(base.damage*(r.path==='blood'?1.3:1)*(r.mode==='hard'?1.33:r.mode==='easy'?.62:1)),born:wait,cd:.6+this.random()*.9,flash:0,slow:0,
      dash:0,dashHit:false,windup:0,action:'',step:0,pattern:0,orbitCD:0,pushX:0,pushZ:0,angry:false}
    r.enemies.push(e)
    return e
  }
  drop(kind,pos,value){
    const item={...coord(pos),id:this.id(),kind,value,life:0}
    inArena(item,ARENA-.35)
    this.run.drops.push(item)
  }
  heal(value){
    const p=this.p
    if(p.hp<=0)return
    const n=Math.min(value,p.max-p.hp)
    if(n<=0)return
    p.hp+=n
    this.emit('num',{...coord(p),text:'+'+n,color:'#8dffb5',big:true})
  }
  charge(n){
    const p=this.p,v=p.energy
    p.energy=clamp(p.energy+n*(1+(this.run.meta.soul||0)*.12+(p.arts.spirit||0)*.35),0,100)
    if(v<100&&p.energy===100)this.emit('sound',{name:'ready'})
  }
  gain(n){
    const r=this.run,p=this.p
    p.xp+=n*(r.path==='jade'?1.55:1)*(1+(r.meta.fortune||0)*.06)
    while(p.xp>=p.need){
      p.xp-=p.need;p.level++
      p.need=Math.round(10+3.5*(p.level-1))
      r.pending++
    }
  }
  offerArt(extra=false,reroll=false){
    const r=this.run
    let pool=Object.keys(arts).filter(k=>(r.p.arts[k]||0)<arts[k].max)
    if(reroll&&pool.length>=6)pool=pool.filter(k=>!r.choices.includes(k))
    const choices=[]
    while(choices.length<3&&pool.length){
      const weights=pool.map(k=>(arts[k].rare?.8:1)*(r.p.arts[k]?1.5:1)*(combos.some(c=>c.need.includes(k)&&c.need.some(j=>j!==k&&r.p.arts[j]))?1.6:1))
      let w=this.random()*weights.reduce((a,b)=>a+b,0)
      let i=0
      while(i<pool.length-1&&w>weights[i])w-=weights[i++]
      choices.push(pool.splice(i,1)[0])
    }
    if(!choices.length){
      this.heal(25)
      r.pending=0
      this.setState('play')
      return
    }
    r.choices=choices
    r.extra=extra
    this.setState('upgrade')
    this.emit('sound',{name:reroll?'roll':'up'})
    this.save()
  }
  reroll(){
    if(this.state!=='upgrade'||this.run.redraw<=0)return
    this.run.redraw--
    this.offerArt(this.run.extra,true)
  }
  choose(i){
    const r=this.run
    if(!r||!Number.isInteger(i)||!r.choices[i])return
    const k=r.choices[i]
    if(this.state==='relic'){
      if(!Object.hasOwn(relics,k)||r.relic)return
      r.relic=k
      this.emit('sound',{name:'choose'})
      this.offerRoute()
      return
    }
    if(this.state==='route'){
      if(!paths[k])return
      r.room++
      this.enterRoom(k)
      return
    }
    if(this.state!=='upgrade'||!arts[k])return
    const p=this.p
    const rank=p.arts[k]=(p.arts[k]||0)+1
    if(k==='life'){p.max+=30;this.heal(40)}
    if(k==='guard'){p.shield+=12;p.guardCD=12}
    if(k==='blood'){p.max+=10;this.heal(10)}
    if(k==='storm')p.stormCD=.6
    if(!r.extra)r.pending=Math.max(0,r.pending-1)
    r.extra=false;r.choices=[]
    const combo=rank===1&&combos.find(c=>c.need.includes(k)&&c.need.every(j=>p.arts[j]))
    this.emit('sound',{name:'choose'})
    this.emit('toast',{text:combo?'合璧 · '+combo.name+'  '+combo.desc:arts[k].name+'  ·  '+rank+' 重'})
    if(r.pending>0)this.offerArt()
    else{
      this.setState('play')
      p.invuln=Math.max(p.invuln,.6)
      this.save()
    }
  }
  offerRelic(){
    const pool=Object.keys(relics)
    this.run.choices=[]
    for(let j=0;j<3;j++){
      const k=this.pick(pool)
      pool.splice(pool.indexOf(k),1)
      this.run.choices.push(k)
    }
    this.setState('relic')
    this.emit('sound',{name:'clear'})
    this.save()
  }
  offerRoute(){
    const r=this.run
    const pool=Object.keys(paths).filter(k=>k!==r.path&&!(r.room===5&&k==='jade'))
    const first=r.p.hp<r.p.max*.5&&pool.includes('dawn')?'dawn':this.pick(pool)
    r.choices=[first,this.pick(pool.filter(k=>k!==first&&(paths[first].hue!=='red'||paths[k].hue!=='red')))]
    this.setState('route')
    this.emit('sound',{name:'clear'})
    this.save()
  }
  stats(){
    const r=this.run,p=r.p,a=p.arts
    return {
      damage:Math.round(18*(1+(r.meta.blade||0)*.08+(a.power||0)*.3+(a.pierce||0)*.12+(a.frost||0)*.1+p.buff+(p.focus>0?.3:0))),
      delay:.49/(1+(a.haste||0)*.24+(p.boost>0?.5:0)+(r.stance==='azure'?.12:r.stance==='mist'?-.1:0)),
      speed:5.85*(1+(a.dash||0)*.08)*(p.chill>0?.77:1),
      cooldown:2.35*.82**(a.dash||0)*(a.dash&&a.blaze?.5:1),
      crit:.08+(a.crit||0)*.15,
      multi:1.75+(a.crit||0)*.25
    }
  }
  dash(input){
    const p=this.p
    if(p.dashCD>0||p.dash>0)return
    const angle=Math.hypot(input.x||0,input.z||0)>.1?Math.atan2(input.x||0,input.z||0):Math.atan2(p.dx,p.dz)
    p.dash=.18;p.dashA=angle;p.parry=.24;p.chill=0;p.invuln=Math.max(p.invuln,.38)
    p.dashCD=this.stats().cooldown
    this.emit('dash',{...coord(p),angle})
  }
  aimEnemy(distance=13.3){
    const r=this.run,p=r.p
    const active=r.enemies.filter(e=>!e.dead&&e.born<=0&&near(p,e,distance+e.radius))
    return active.find(e=>e.id===r.lockId)||active.sort((a,b)=>dist2(p,a)-dist2(p,b))[0]
  }
  windVolley(){
    const r=this.run,p=r.p,target=this.aimEnemy()
    const angle=target?towards(p,target):p.skillAngle
    if(!Number.isFinite(angle))return
    const base=this.stats().damage
    p.face=angle;p.anim=.24
    for(let i=-2;i<=2;i++){
      const pos=at(p,angle+Math.PI*.5,i*.479)
      this.shoot(pos,angle+i*.058,base*.68,i===0?target?.id||0:0,false,24,'wind')
      r.bullets.at(-1).through+=4
    }
    this.emit('volley',{...coord(p),angle})
  }
  castSkill(){
    const p=this.p,r=this.run
    if(p.skillCD>0||r.cleared)return
    const target=this.aimEnemy(r.stance==='mist'?8.2:13.3)
    if(!target){this.emit('toast',{text:'附近没有可攻击的目标'});return}
    p.skillCD=stances[r.stance].cd
    p.face=towards(p,target);p.anim=.24
    const amount=this.stats().damage
    if(r.stance==='azure'){
      p.skillAngle=p.face
      p.secondShot=true;p.skillDelay=.21
      this.windVolley()
    }else if(r.stance==='sun'){
      const where=coord(target)
      for(let i=0;i<3;i++)this.zone(where,3.7+i*.39,.21+i*.42,amount*1.31,'fire')
      this.emit('sound',{name:'rush'})
    }else{
      p.shield=Math.max(p.shield,Math.min(24,p.shield+8))
      for(const e of r.enemies){
        if(e.born>0||e.dead||!near(e,p,8.2+e.radius))continue
        e.pull=.47
        e.slow=Math.max(e.slow,1.45)
        this.hurt(e,amount*1.38,'orbit')
      }
      this.emit('gather',coord(p))
    }
    this.emit('skill',{name:r.stance})
  }
  ultimate(){
    const r=this.run,p=this.p
    if(p.energy<100||p.ult>0)return
    if(r.relic==='chalice')this.heal(15)
    p.energy=0;p.ult=1.55;p.ultTick=0;p.ultIndex=0;p.invuln=Math.max(1.6,p.invuln)
    r.bullets=r.bullets.filter(b=>!b.foe)
    this.emit('ult',coord(p))
  }
  stepUlt(dt){
    const r=this.run,p=r.p
    p.ult=Math.max(0,p.ult-dt);p.ultTick-=dt
    if(!p.ult&&r.relic==='chalice')this.charge(20)
    if(p.ultTick>0||p.ultIndex>=6)return
    p.ultTick=.23;p.ultIndex++
    const power=(1+(p.arts.spirit||0)*.3)*(20+this.stats().damage*.32)
    const targets=r.enemies.filter(e=>!e.dead&&e.born<=0&&near(p,e,12))
    for(const e of targets){
      this.emit('fall',{...coord(e),color:0xffcf63})
      this.hurt(e,power*(e.boss?1.32:1),'ult')
    }
    this.emit('ring',{...coord(p),radius:11.9,color:0xffdb85,time:.38})
  }
  lock(id){
    if(!this.playing)return
    const r=this.run
    const enemy=r.enemies.find(e=>e.id===id&&!e.dead)
    r.lockId=enemy&&id!==r.lockId?id:0
    this.emit('target',{id:r.lockId})
  }
  cycleLock(){
    if(!this.playing)return
    const r=this.run,p=r.p
    const alive=r.enemies.filter(e=>!e.dead&&e.born<=0).sort((a,b)=>a.id-b.id)
    const index=alive.findIndex(e=>e.id===r.lockId)
    if(index<0&&alive.length){
      const e=alive.reduce((a,b)=>dist2(p,a)<dist2(p,b)?a:b)
      this.lock(e.id)
    }else this.lock(alive[index+1]?.id||0)
  }
  autoFire(stats){
    const p=this.p,r=this.run
    const list=r.enemies.filter(e=>!e.dead&&e.born<=0&&near(p,e,11.8+e.radius)).sort((a,b)=>dist2(p,a)-dist2(p,b))
    if(!list.length){p.fireCD=.05;return}
    if(r.lockId){
      const i=list.findIndex(e=>e.id===r.lockId)
      if(i>0)list.unshift(list.splice(i,1)[0])
    }
    p.fireCD=stats.delay;p.shots++;p.anim=.24
    const main=list[0]
    p.face=towards(p,main)
    const extra=p.arts.fork||0
    for(let i=0;i<=extra;i++){
      const target=list[i%list.length]
      const offset=i>0?(i%2===0?-1:1)*(.27+.1*i):0
      const pos=at(p,p.face+Math.PI/2,offset)
      this.shoot(pos,towards(pos,target),stats.damage*(i===0?1:p.arts.pierce?.9:.62),target.id,false)
    }
    if(r.relic==='mirror'&&p.shots%4===0){
      for(let i=0;i<4;i++){
        const sign=i%2?-1:1
        const start=at(p,p.face+sign*Math.PI*.5,1.75+Math.floor(i/2)*1.11)
        inArena(start)
        const target=list[i%list.length]
        this.emit('ring',{...start,color:0x9ee9ff,radius:.81,time:.29})
        this.shoot(start,towards(start,target),stats.damage*.7,target.id,false,21,'mirror')
      }
    }
    if(p.arts.thunder&&p.shots%3===0){
      let source=p
      const hit=new Set()
      for(let i=0;i<4;i++){
        const t=i===0?main:r.enemies.filter(e=>!hit.has(e.id)&&e.born<=0&&!e.dead&&near(source,e,6)).sort((a,b)=>dist2(a,source)-dist2(b,source))[0]
        if(!t)break
        this.emit('chain',{from:coord(source),to:coord(t)})
        this.hurt(t,24*p.arts.thunder*(t.slow>0?2:1),'thunder')
        source=t;hit.add(t.id)
      }
      this.emit('sound',{name:'chain'})
    }
    this.emit('sound',{name:'fire'})
  }
  shoot(pos,angle,damage,targetId,foe=false,speed=22,kind='normal'){
    this.run.bullets.push({id:this.id(),...coord(pos),angle,speed,damage,targetId,foe,kind,life:foe?4:.86,
      through:foe?0:(this.p.arts.pierce||0)*2,hit:[]})
  }
  hurt(e,amount,source){
    if(e.dead||e.born>0)return
    const p=this.p,r=this.run
    const stats=this.stats()
    const crit=source==='blade'&&this.random()<stats.crit
    const n=Math.max(1,Math.round(amount*(crit?stats.multi:1)*(r.relic==='seal'&&e.boss?1.3:1)))
    if(source==='blade'&&p.arts.frost)e.slow=2
    e.flash=.12
    r.damageDealt+=Math.min(e.hp,n)
    e.hp-=n
    if(p.ult<=0&&source!=='burn')this.charge(source==='blade'?1.8:.8)
    this.emit('hit',{...coord(e),n,crit,source,id:e.id,boss:e.boss})
    if(e.hp>0)return
    e.dead=true
    if(r.lockId===e.id)r.lockId=0
    r.kills++;r.roomKills++
    r.comboTTL=3.1;r.combo++;r.peak=Math.max(r.peak,r.combo)
    this.emit('kill',{...coord(e),boss:e.boss,kind:e.kind})
    if(p.arts.blood&&r.kills%4===0)this.heal(p.arts.blood*4)
    if(!e.boss&&this.random()<.055)this.drop('heal',e,10)
    if(!e.boss||r.room!==6)this.drop('xp',e,enemyTypes[e.kind].xp)
    this.charge(2.9)
    if(p.arts.burn)this.explode(e,p.arts.burn*25,2.75)
  }
  explode(pos,damage,radius){
    this.emit('burst',{...coord(pos),radius,color:0xff7029})
    for(const other of this.run.enemies)if(!other.dead&&near(pos,other,radius+other.radius))this.hurt(other,damage,'burn')
  }
  damage(n,by){
    const r=this.run,p=r.p
    if(p.hp<=0||r.cleared)return
    if(p.parry>0&&p.ult<=0){
      p.parry=0
      p.focus=2
      p.dashCD=Math.max(0,p.dashCD-.48)
      r.perfect=(r.perfect||0)+1
      this.charge(15)
      this.emit('perfect',coord(p))
      return
    }
    if(p.invuln>0)return
    const absorbed=Math.min(n,p.shield)
    p.shield-=absorbed
    p.hp=Math.max(0,p.hp-(n-absorbed));p.invuln=.8
    r.damageTaken+=n-absorbed
    this.charge(5)
    this.emit('hurt',{...coord(p),n:n-absorbed,absorbed})
    if(p.hp===0&&r.relic==='phoenix'&&!r.spent){
      p.hp=Math.ceil(p.max*.45);p.invuln=2;p.energy=100;r.spent=true
      r.bullets=r.bullets.filter(b=>!b.foe)
      this.emit('ring',{...coord(p),radius:7.5,color:0xffac28,time:.8})
      this.emit('banner',{title:'续命灯',sub:'灵焰护体 · 气血复苏'})
      this.emit('sound',{name:'up'})
    }else if(p.hp===0)r.cause=by||'妖邪'
  }
  stageEffects(dt){
    const r=this.run,p=r.p
    if(r.cleared)return
    for(const s of r.shrines||[]){
      if(s.cooldown>0){s.cooldown=Math.max(0,s.cooldown-dt);continue}
      if(!near(s,p,s.radius)||p.dash>0)continue
      if(s.type==='spring'){
        if(p.hp>=p.max&&p.energy>88)continue
        this.heal(8);this.charge(15)
        s.cooldown=11
        this.emit('toast',{text:'灵泉 · 气血与剑意回复'})
        this.emit('ring',{...coord(s),color:0x81ffb1,radius:2.9,time:.65})
      }else if(s.type==='star'){
        p.boost=5;s.cooldown=11.5
        this.emit('toast',{text:'摘星 · 出招速度提高 50%'})
        this.emit('ring',{...coord(s),color:0xffda7f,radius:3.3,time:.59})
      }else if(s.type==='ice'){
        if(p.chill<=0)this.emit('num',{...coord(p),text:'霜寒',color:'#b4eeff',big:true})
        p.chill=.41
        continue
      }
      this.emit('sound',{name:'choose'})
    }
  }
  updatePlayer(dt,input){
    const r=this.run,p=this.p,a=p.arts
    const stats=this.stats()
    for(const k of ['fireCD','dashCD','invuln','anim','guardCD','stormCD','parry','focus','chill','boost','chimeCD','skillCD','skillDelay'])p[k]=Math.max(0,p[k]-dt)
    let x=input.x||0,z=input.z||0
    const len=Math.hypot(x,z)
    if(len>.05){x/=len;z/=len;p.dx=x;p.dz=z}
    if(input.dash)this.dash(input)
    if(input.skill)this.castSkill()
    if(p.secondShot&&!p.skillDelay){p.secondShot=false;this.windVolley()}
    if(input.ult||(this.settings.auto&&r.enemies.some(e=>e.born<=0&&near(p,e,10))))this.ultimate()
    if(p.ult>0)this.stepUlt(dt)
    if(p.dash>0){
      advance(p,p.dashA,Math.min(p.dash,dt)*25)
      p.dash=Math.max(0,p.dash-dt)
      if(!p.dash&&r.relic==='scale'){
        const targets=r.enemies.filter(e=>!e.dead&&e.born<=0&&near(e,p,7.2)).sort((a,b)=>dist2(p,a)-dist2(p,b)).slice(0,5)
        for(const target of targets){
          this.emit('chain',{from:coord(p),to:coord(target)})
          this.hurt(target,stats.damage*1.6,'thunder')
        }
        if(targets.length)this.emit('sound',{name:'chain'})
      }
      if(!p.dash&&a.blaze)for(let i=0;i<8;i++)this.shoot(p,TAU*i/8,stats.damage*.65*a.blaze,0,false,19,'blaze')
    }else if(len>.05){
      p.x+=x*stats.speed*dt;p.z+=z*stats.speed*dt
      if(p.anim<=0)p.face=Math.atan2(x,z)
    }
    p.move=len>.05?1:0
    inArena(p)
    if(p.fireCD<=0&&p.dash===0)this.autoFire(stats)
    if(a.guard&&p.guardCD<=0){
      p.guardCD=12
      p.shield=Math.max(p.shield,Math.min(12*a.guard,p.shield+12))
    }
    if(r.relic==='chime'&&p.chimeCD<=0){
      const alive=r.enemies.filter(e=>!e.dead&&e.born<=0)
      if(alive.length){
        const best=alive.map(e=>[e,alive.filter(o=>near(o,e,3.65)).length]).sort((a,b)=>b[1]-a[1])[0][0]
        this.zone(best,4.27,.51,stats.damage*3,'chime')
        p.chimeCD=6
      }
    }
    if(a.storm&&p.stormCD<=0){
      const t=r.enemies.filter(e=>!e.dead&&e.born<=0).sort((a,b)=>dist2(p,a)-dist2(p,b))[0]
      if(t){
        p.stormCD=4
        this.zone(t,3.2,.55,45*a.storm,'rain')
      }
    }
    r.wheel+=dt*3.4
    for(let i=0;i<(a.orbit||0);i++){
      const pos=at(p,r.wheel+i*TAU/a.orbit,2.15)
      for(const e of r.enemies){
        if(e.orbitCD>0||e.dead||e.born>0||!near(e,pos,e.radius+.7))continue
        e.orbitCD=.26
        this.hurt(e,stats.damage*.92+5,'orbit')
        if(a.burn)this.explode(pos,12*a.burn,1.55)
      }
    }
    this.charge(dt*.85)
  }
  zone(pos,radius,delay,damage,kind='slam',by='地煞'){
    const z={id:this.id(),...coord(pos),radius,ttl:delay,max:delay,damage,kind,by}
    inArena(z,ARENA)
    this.run.zones.push(z)
  }
  startAttack(e,action,time){
    e.action=action;e.windup=time;e.windMax=time;e.face=towards(e,this.p)
    const p=this.p
    if((action==='bolt'||action==='rush')&&p.move&&this.run.mode!=='easy'){
      const seconds=(action==='rush'?.75:1.18)*(.52+this.random()*.62)
      const pos={x:p.x+p.dx*5.8*seconds,z:p.z+p.dz*5.8*seconds}
      inArena(pos)
      e.face=towards(e,pos)
    }
    e.aimX=this.p.x;e.aimZ=this.p.z
  }
  mend(e){
    const list=this.run.enemies.filter(o=>o!==e&&o.kind!=='scribe'&&o.born<=0&&!o.dead&&o.hp<o.max&&near(e,o,8.6))
    list.sort((a,b)=>a.hp/a.max-b.hp/b.max)
    if(!list.length)return false
    for(const ally of list.slice(0,2)){
      const n=Math.min(ally.max-ally.hp,Math.round(ally.max*.23))
      ally.hp+=n
      this.emit('mend',{from:coord(e),to:coord(ally),n})
    }
    e.cd=3.4
    return true
  }
  act(e){
    const p=this.p,r=this.run,hard=e.kind==='eclipse',by=enemyTypes[e.kind].name
    const aim={x:e.aimX,z:e.aimZ}
    switch(e.action){
      case 'cut':
        if(near(e,p,1.62)&&Math.cos(towards(e,p)-e.face)>-.1)this.damage(e.damage,by)
        this.emit('cut',{...coord(e),angle:e.face,radius:1.6})
        e.cd=1.05
        break
      case 'bolt':
        this.shoot(e,e.face,e.damage,0,true,6.7,'lantern')
        if(r.room>=4||r.mode==='hard')for(const sign of [-1,1])this.shoot(e,e.face+sign*.34,e.damage,0,true,5.8,'lantern')
        e.cd=2.35
        break
      case 'chant':
        if(!this.mend(e)){
          for(let j=-1;j<=1;j++)this.zone(at(aim,e.face+Math.PI/2,j*2.84),1.48,1.28+Math.abs(j)*.13,e.damage,'hex',by)
          e.cd=3.3
        }
        break
      case 'rush':
        e.dash=e.boss?.53:.41;e.dashHit=false
        e.cd=e.boss?1.25:2.45
        this.emit('sound',{name:'rush'})
        break
      case 'blast':{
        const count=hard?18:13
        for(let j=0;j<count;j++)this.shoot(e,e.face+j*TAU/count,e.damage,0,true,4.8+(e.angry?.9:0),'moon')
        if(e.angry||hard)for(let j=0;j<5;j++)this.shoot(e,e.face+(j-2)*.28,e.damage,0,true,7.7,'moon')
        this.emit('burst',{...coord(e),radius:2.4,color:0xff5429})
        e.cd=1.45
        break
      }
      case 'fall':{
        const n=hard?6:4
        this.zone(p,2.35,.92,e.damage,'slam',by)
        for(let j=0;j<n;j++)this.zone(at(aim,j*TAU/n+e.pattern,4.1),2.05,1.15+j*.065,e.damage,'slam',by)
        e.cd=1.8
        break
      }
      case 'strike':
        this.zone(e,e.boss?3.55:2.65,e.boss?.8:.7,e.damage,'slam',by)
        e.cd=e.boss?1.46:2.3
        break
    }
    e.action='';e.windup=0
  }
  enemyAI(e,dt){
    const r=this.run,p=r.p
    for(const k of ['flash','slow','orbitCD','cd'])e[k]=Math.max(0,e[k]-dt)
    if(e.born>0){e.born-=dt;return}
    if(e.pull>0){
      e.pull=Math.max(0,e.pull-dt)
      if(!e.boss&&!e.windup&&!e.dash){
        const dist=Math.sqrt(dist2(p,e))
        const step=clamp((dist-2.13)*10,-3,19)*dt
        advance(e,towards(e,p),step)
        inArena(e,ARENA)
        return
      }
    }
    if(e.dash>0){
      advance(e,e.face,Math.min(dt,e.dash)*(e.boss?19:16));e.dash=Math.max(0,e.dash-dt)
      inArena(e,ARENA+.05)
      if(!e.dashHit&&near(e,p,e.radius+.53)){this.damage(e.damage,enemyTypes[e.kind].name);e.dashHit=true}
      return
    }
    if(e.windup>0){
      e.windup-=dt
      if(e.windup<=0)this.act(e)
      return
    }
    const d=Math.sqrt(dist2(p,e)),dir=towards(e,p)
    e.face=dir
    if(e.boss&&!e.angry&&e.hp<e.max*.52){
      e.angry=true
      this.emit('banner',{title:'妖气暴涨',sub:enemyTypes[e.kind].name+' · 二式'})
      const n=e.kind==='eclipse'?4:3
      for(let i=0;i<n;i++){
        const pos=at(e,i*TAU/n,5)
        inArena(pos,ARENA-.25)
        this.spawn(i===1?'lantern':'shade',pos,.95)
      }
      e.cd=.38
    }
    let move=1,angle=dir
    if(e.kind==='shade'){
      if(d<1.4){
        move=0
        if(!e.cd)this.startAttack(e,'cut',.4)
      }
    }else if(e.kind==='lantern'){
      if(d<11&&!e.cd)this.startAttack(e,'bolt',.64)
      if(d<7.4){angle+=Math.PI*.5*(e.id%2?1:-1);move=.55}
      if(d<4&&Math.hypot(e.x,e.z)<13){angle=dir+Math.PI;move=.8}
    }else if(e.kind==='scribe'){
      if(!e.cd&&d<12)this.startAttack(e,'chant',.77)
      if(d<8.5){angle+=Math.PI*.47*(e.id%2?1:-1);move=.65}
      if(d<4.8&&Math.hypot(e.x,e.z)<13.1){angle=dir+Math.PI;move=.75}
    }else if(e.kind==='wolf'){
      if(d<7&&!e.cd)this.startAttack(e,'rush',.65)
      if(d<2&&e.cd){angle+=Math.PI*.6;move=.65}
    }else if(e.kind==='ogre'){
      if(d<2.28&&!e.cd)this.startAttack(e,'strike',.18)
      if(d<1.45)move=0
    }else if(e.boss){
      if(!e.cd){
        const options=e.kind==='eclipse'?['fall','rush','blast','rush','fall','blast']:['rush','strike','blast','fall']
        let action=options[e.pattern++%options.length]
        if(action==='strike'&&d>3.1)action='rush'
        if(action==='rush'&&d<2.3)action='strike'
        this.startAttack(e,action,action==='rush'?.82:action==='blast'?.78:.35)
      }
      if(d<1.5)move=0
    }
    if(e.windup===0){
      const speed=e.speed*move*(e.slow>0?.7:1)*(e.angry?1.23:1)
      advance(e,angle,speed*dt)
      e.step+=speed*dt
    }
    inArena(e,ARENA+.1)
  }
  hazards(dt){
    const r=this.run,p=r.p
    if(r.cleared||r.room===1||!r.enemies.length)return
    r.hazardDelay-=dt
    if(r.hazardDelay>0)return
    const final=r.room===6,dir=Math.atan2(p.dx,p.dz)
    const angle=this.random()*TAU
    const power=Math.round((r.bossRoom?15:11)*(r.mode==='hard'?1.4:r.mode==='easy'?.55:1))
    if(final&&r.bell++%2===1&&this.boss){
      const boss=this.boss
      r.zones.push({id:this.id(),...coord(boss),radius:.04,max:3.3,ttl:3.3,kind:'nova',lastRadius:0,damage:power,by:'蚀月波',hit:false})
      this.emit('toast',{text:'蚀月波 · 闪避穿过红环'})
      return void (r.hazardDelay=r.mode==='hard'?3.46:4.59)
    }
    const pattern=this.random()>.52
    const n=r.room===4?3:r.room===5?7:r.room>=4?5:3
    for(let j=0;j<n;j++){
      const pos=r.room===5?at(p,dir,(j-1)*2.72):pattern?at(p,dir+(j-Math.floor(n/2))*.58,4.6):at(p,angle+(j%2?Math.PI:0),Math.ceil(j/2)*3.2)
      this.zone(pos,final?2.25:1.82,r.room===5?1+j*.124:1.37+j*.065,power,r.room===5?'starfall':'mark',r.room===5?'陨星':'蚀月咒')
    }
    r.hazardDelay=(final?3.95:r.bossRoom?5.2:7.6)*(r.mode==='hard'?.74:1)
  }
  updateWorld(dt){
    const r=this.run,p=r.p,es=r.enemies
    for(const e of es)if(!e.dead)this.enemyAI(e,dt)
    for(let i=0;i<es.length;i++){
      const a=es[i]
      if(a.dead||a.born>0||a.dash>0)continue
      for(let j=i+1;j<es.length;j++){
        const b=es[j],minimum=(a.radius+b.radius)*.96
        if(b.dead||b.born>0||b.dash>0||!near(a,b,minimum))continue
        const ang=towards(a,b),push=(minimum-Math.sqrt(dist2(a,b)))*.4
        if(!a.boss&&!a.windup)advance(a,ang,-push)
        if(!b.boss&&!b.windup)advance(b,ang,push)
      }
      if(near(p,a,a.radius+.34)&&p.dash===0&&!a.windup)advance(a,towards(p,a),.045)
      inArena(a,ARENA+.15)
    }
    for(const b of r.bullets){
      b.life-=dt
      if(b.targetId&&b.life>.24){
        const t=es.find(e=>!e.dead&&e.id===b.targetId)
        if(t){
          const diff=towards(b,t)-b.angle
          b.angle+=clamp(Math.atan2(Math.sin(diff),Math.cos(diff)),-dt*5.5,dt*5.5)
        }
      }
      advance(b,b.angle,b.speed*dt)
      if(b.foe){
        if(near(b,p,.53)){
          this.damage(b.damage,b.kind==='moon'?enemyTypes[r.room===6?'eclipse':'warden'].name:'引魂灯')
          b.life=0
        }
      }else{
        for(const e of es){
          if(e.dead||e.born>0||b.hit.includes(e.id)||!near(b,e,e.radius+.26))continue
          this.hurt(e,b.damage,'blade')
          b.hit.push(e.id);b.targetId=0
          if(b.through--<=0){b.life=0;break}
        }
      }
    }
    r.bullets=r.bullets.filter(b=>b.life>0&&b.x*b.x+b.z*b.z<17.3**2)
    for(const z of r.zones){
      z.ttl-=dt
      if(z.kind==='nova'){
        z.lastRadius=z.radius
        z.radius=clamp((z.max-z.ttl-.85)*8.96,.04,22)
        const gap=Math.sqrt(dist2(z,p))
        if(!z.hit&&z.radius>.1&&gap>z.lastRadius-.36&&gap<z.radius+.36){
          this.damage(z.damage,z.by)
          z.hit=true
        }
        continue
      }
      if(z.ttl>0)continue
      if(z.kind==='rain'||z.kind==='chime'||z.kind==='fire'){
        for(const e of es)if(!e.dead&&e.born<=0&&near(z,e,z.radius+e.radius)){
          this.hurt(e,z.damage,z.kind)
          if(z.kind==='chime')e.slow=2
          else if(z.kind==='rain'&&p.arts.spirit)this.charge(5)
        }
      }else if(near(z,p,z.radius+.1))this.damage(z.damage,z.by)
      this.emit('zone',z)
    }
    r.zones=r.zones.filter(z=>z.ttl>0)
    r.enemies=es.filter(e=>!e.dead)
  }
  collect(dt){
    const p=this.p,r=this.run
    for(const d of r.drops){
      d.life+=dt
      if(d.kind==='heal'&&p.hp>=p.max&&!d.pulled)continue
      if(d.kind==='charge'&&p.energy>=100&&!d.pulled)continue
      const isXP=d.kind==='xp'
      if(d.pulled||near(d,p,(isXP?4.4:1.85)*(1+(r.meta.fortune||0)*.35))||(isXP&&(r.cleared||d.life>8||r.nextSpawn>0))){
        d.pulled=true
        advance(d,towards(d,p),Math.min(Math.sqrt(dist2(d,p)),dt*(isXP?19:10)))
        if(near(d,p,.69)){
          if(isXP)this.gain(d.value)
          else if(d.kind==='heal')this.heal(d.value)
          else this.charge(d.value)
          this.emit('pickup',{...coord(d),kind:d.kind})
          d.done=true
        }
      }
    }
    r.drops=r.drops.filter(d=>!d.done)
  }
  step(dt=STEP,input={}){
    if(!this.playing)return
    const r=this.run,p=r.p
    r.time+=dt;r.roomTime+=dt
    r.comboTTL-=dt
    if(r.comboTTL<=0)r.combo=0
    this.stageEffects(dt)
    this.updatePlayer(dt,input)
    this.hazards(dt)
    this.updateWorld(dt)
    if(p.hp<=0){this.finish(false);return}
    if(!r.cleared&&((r.bossRoom&&!this.boss)||(!r.bossRoom&&r.enemies.length===0&&r.wave===3))){
      r.cleared=true;r.interlude=1.4;r.earned+=r.bossRoom?18:6
      r.enemies=[];r.bullets=[];r.zones=[];r.shrines=[];r.lockId=0
      this.emit('banner',{title:'妖雾尽散',sub:stages[r.room-1]+' · 破阵'})
    }
    if(!r.cleared&&!r.bossRoom&&!r.enemies.length){
      if(!r.nextSpawn)r.nextSpawn=1.08
      r.nextSpawn-=dt
      if(r.nextSpawn<=0)this.spawnWave()
    }
    this.collect(dt)
    if(r.pending>0&&!(r.cleared&&r.room===6)){this.offerArt();return}
    if(r.cleared){
      r.interlude-=dt
      if(r.interlude<=0&&!r.drops.some(d=>d.kind==='xp')){
        if(r.room===6)this.finish(true)
        else if(r.room===3&&!r.relic)this.offerRelic()
        else this.offerRoute()
        return
      }
    }
    this.saveTimer+=dt
    if(this.saveTimer>=3){this.saveTimer=0;this.save()}
  }
}
