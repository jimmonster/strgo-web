import * as T from '../assets/vendor/three-spatial.module.js'
import { TAU, clamp, enemyTypes } from './data.js'
import { World } from './world.js'
import { geom, mesh, group, ground, actor, pose, blade, paint, ball, beam, rawMat, disposeUnique, bake } from './meshes.js'
import { softGlow, blob, runeMap, slashMap } from './ink.js'

const PI=Math.PI
const playerHue=0x60faff, red=0xff4532, amber=0xffcf60
const rand=(a,b)=>a+Math.random()*(b-a)
const tmp=new T.Vector3()
const mix=(a,b,t)=>a+(b-a)*t
const poolLimit=40

export class View {
  constructor(canvas,overlay,settings){
    this.canvas=canvas;this.overlay=overlay
    this.ctx=overlay.getContext('2d')
    this.settings=settings
    const renderer=this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
    renderer.shadowMap.enabled=settings.quality==='high'
    renderer.shadowMap.type=T.PCFSoftShadowMap
    renderer.outputColorSpace=T.SRGBColorSpace
    this.scene=new T.Scene()
    this.camera=new T.PerspectiveCamera(45,1,.2,110)
    this.clock=0;this.follow=new T.Vector2()
    this.maps={blob:blob(),glow:softGlow(),rune:runeMap(),slash:slashMap()}
    this.hero=actor('hero',this.maps)
    this.scene.add(this.hero.root)
    this.pools=new Map()
    this.objects=new Map()
    this.effects=[]
    this.particles=[]
    this.numbers=[]
    this.shake=0;this.hurtFade=0
    this.sparks=new T.InstancedMesh(geom.gem(),paint(0xffffff,false),700)
    this.sparks.instanceMatrix.setUsage(T.DynamicDrawUsage)
    this.sparks.frustumCulled=false;this.sparks.count=0
    this.scene.add(this.sparks)
    this.particleObj=new T.Object3D()
    this.particleCol=new T.Color()
    this.orbits=[]
    this.ultRing=ground(this.scene,geom.plane(),rawMat(this.maps.rune,amber,.84,true),0,.079,0,13.3)
    this.ultRing.visible=false
    this.resize()
  }
  resize(){
    const w=this.w=window.innerWidth,h=this.h=window.innerHeight
    const quality=this.settings.quality
    const dpr=this.dpr=Math.min(window.devicePixelRatio||1,quality==='low'?1:1.75,Math.sqrt((quality==='low'?1540000:4000000)/(w*h)))
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(w,h,false)
    this.overlay.width=Math.round(w*dpr);this.overlay.height=Math.round(h*dpr)
    this.ctx.setTransform(this.overlay.width/w,0,0,this.overlay.height/h,0,0)
    const camera=this.camera
    camera.aspect=w/h;camera.fov=clamp(42.4+Math.max(0,1.4-w/h)*23,42,64)
    camera.updateProjectionMatrix()
  }
  clear(){
    for(const [id,o] of this.objects)this.recycle(id,o)
    for(const fx of this.effects)disposeUnique(fx.obj)
    this.effects=[];this.particles=[];this.numbers=[]
    this.hurtFade=0;this.shake=0;this.sparks.count=0
    this.orbits.forEach(o=>o.visible=false)
    this.ultRing.visible=false
    this.ctx.clearRect(0,0,this.w,this.h)
  }
  room(r){
    this.clear()
    this.follow.set(r.p.x,r.p.z)
    this.setQuality()
    if(!this.world||this.lastRoom!==r.room||this.world.quality!==this.settings.quality){
      this.world?.dispose()
      this.world=new World(this.scene,this.maps,r.room,this.settings.quality)
      this.lastRoom=r.room
    }
    this.hero.root.visible=true
  }
  setQuality(){
    const hi=this.settings.quality==='high'
    if(this.renderer.shadowMap.enabled!==hi){
      this.renderer.shadowMap.enabled=hi
      this.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})
      this.resize()
    }
  }
  get(id,kind,make){
    let o=this.objects.get(id)
    if(o&&o.poolKey!==kind){this.recycle(id,o);o=null}
    if(!o){
      const pool=this.pools.get(kind)
      o=pool?.length?pool.pop():make()
      this.objects.set(id,o)
      o.poolKey=kind
      this.scene.add(o.root)
    }
    o.used=true
    return o
  }
  recycle(id,o){
    this.objects.delete(id)
    o.root.removeFromParent()
    let pool=this.pools.get(o.poolKey)
    if(!pool){pool=[];this.pools.set(o.poolKey,pool)}
    if(pool.length<poolLimit)pool.push(o)
    else disposeUnique(o.root)
  }
  createBolt(type){
    const root=group(),foe=type==='lantern'||type==='moon'
    const color=foe?0xff3d1e:type==='blaze'?0xffb325:type==='wind'?0x37e1ff:playerHue
    if(foe){
      ball(root,paint(0xff240f,false),0,0,0,.253,.234,.297)
      ball(root,paint(0xffec9a,false),0,.103,.03,.159,.169,.196)
      mesh(root,geom.gem(),paint(0xff5316,false),0,0,-.315,.176,.153,.514)
      ground(root,geom.ring(.15,26),rawMat(null,0xffba62,.92),0,-.12,0,.347)
    }else{
      const g=blade(root,type==='blaze'?0xffb263:0x7bfaff,type==='wind'?1.25:.93)
      g.rotation.z=.11
      bake(root)
    }
    ground(root,geom.plane(),rawMat(this.maps.glow,color,.83,true),0,0,-.236,foe?1.83:1.195,foe?2.32:3.96)
    ground(root,geom.plane(),rawMat(this.maps.glow,color,.4,true),0,-.745,0,1.64,2.28)
    return {root}
  }
  createDrop(kind){
    const root=group(),xp=kind==='xp',charge=kind==='charge'
    const col=xp?playerHue:charge?amber:0x53ff83
    const item=group(root)
    if(xp){
      mesh(item,geom.gem(),paint(0x88ffff,false),0,0,0,.12,.24,.12)
      mesh(item,geom.gem(),paint(0xebffff,false),0,.087,.038,.07,.132,.075)
    }else{
      mesh(item,geom.gem(),paint(col,false),0,0,0,.27,.426,.27)
      const halo=mesh(item,geom.hoop(.045,32),paint(col,false),0,0,0,.47)
      halo.rotation.y=PI/4
      mesh(item,geom.hoop(.04,32),paint(col,false),0,0,0,.47).rotation.y=-PI/4
      ground(root,geom.ring(.041),rawMat(null,col,.87,true),0,.05,0,.626)
    }
    ground(root,geom.plane(),rawMat(this.maps.glow,col,xp?.68:.9,true),0,.069,0,xp?1.5:2.9)
    return {root,item}
  }
  telegraph(key,x,z,radius,progress,color,style,angle=0){
    const isRush=style==='rush'
    const o=this.get('warn'+key,'warn'+style,()=>{
      const root=group()
      const fill=ground(root,isRush?geom.plane():geom.disk(),rawMat(null,color,.22),0,.061,0)
      const line=ground(root,isRush?geom.plane():geom.ring(.042,64),rawMat(null,color,.97),0,.067,0)
      const grow=ground(root,isRush?geom.plane():geom.ring(.066,52),rawMat(null,color,.87),0,.073,0)
      let rune
      if(!isRush)rune=ground(root,geom.plane(),rawMat(this.maps.rune,color,.4,true),0,.071,0,2)
      else{
        for(const side of [-1,1])ground(root,geom.plane(),rawMat(null,color,.94),side*.526,.07,.5,.042,1)
      }
      return {root,fill,line,grow,rune}
    })
    o.root.position.set(x,0,z)
    o.root.rotation.y=angle
    if(isRush){
      const len=radius
      o.root.scale.set(radius>8?1.88:1.24,1,len)
      o.fill.position.z=.5
      o.line.scale.set(.034,1,1);o.line.position.z=.5
      o.grow.scale.set(1,Math.max(.01,progress),1);o.grow.position.z=progress/2
      o.grow.material.opacity=.27
    }else{
      o.root.scale.set(radius,1,radius)
      o.grow.scale.setScalar(Math.max(.01,progress))
      o.rune.rotation.z=this.clock*.63
      o.rune.material.opacity=.15+progress*.46
    }
    o.fill.material.color.setHex(color);o.line.material.color.setHex(color);o.grow.material.color.setHex(color)
    o.fill.material.opacity=(this.settings.contrast?.41:.18)+progress*.16
  }
  shrine(s,t){
    const ice=s.type==='ice',spring=s.type==='spring'
    const color=ice?0x76ceff:spring?0x73ffa4:0xffd962
    const o=this.get(s.id,'shrine-'+s.type,()=>{
      const root=group()
      const wash=ground(root,geom.disk(),rawMat(null,color,ice?.205:.125),0,.045,0,1)
      const outline=ground(root,geom.ring(.023,72),rawMat(null,color,.75,true),0,.049,0)
      const runes=ground(root,geom.plane(),rawMat(this.maps.rune,color,.63,true),0,.05,0,2)
      const orb=group(root)
      if(ice){
        for(let i=0;i<6;i++){
          const arm=group(orb)
          arm.rotation.y=TAU*i/6
          beam(arm,paint(0x9bd6e8,false),[0,.058,0],[0,.058,.67],.009,.95,4)
          for(const sign of [-1,1])beam(arm,paint(0x9bd6e8,false),[0,.058,.399],[sign*.195,.058,.509],.009,1,4)
        }
      }else if(spring){
        for(let i=0;i<7;i++){
          const stem=group(orb);stem.rotation.y=i*TAU/7
          const petal=mesh(stem,geom.gem(),paint(i%2?0xb3ffd3:0x55df82,false),0,.15,.165,.068,.134,.095)
          petal.rotation.x=.92
        }
        ball(orb,paint(0xffefa5,false),0,.213,0,.073)
      }else{
        for(const size of [0,.785]){
          const m=mesh(orb,geom.gem(),paint(size?0xffd862:0xffefa5,false),0,.258,0,.071,.326,.071)
          m.rotation.z=size
          const n=m.clone();n.rotation.z=size+PI*.5;orb.add(n)
        }
      }
      bake(orb)
      return {root,orb,runes,wash,outline}
    })
    o.root.position.set(s.x,0,s.z);o.root.scale.setScalar(s.radius)
    const active=s.cooldown<=0
    o.runes.rotation.z=(ice?.08:.31)*t
    o.wash.material.opacity=active?(ice?.21:.13):.023
    o.runes.material.opacity=active?.54:.074
    o.outline.material.opacity=active?.72:.19
    o.orb.visible=active
    if(!ice){
      o.orb.rotation.y=spring?t*.66:Math.sin(t*.89)*.779
      o.orb.position.y=.21+.082*Math.cos(t*2.38)
    }
  }
  nova(z,t){
    const o=this.get(z.id,'nova',()=>{
      const root=group()
      const band=ground(root,geom.ring(.053,144),rawMat(null,0xff4528,.87),0,.107,0)
      const edge=ground(root,geom.ring(.019,144),rawMat(null,0xffbf75,.91,true),0,.114,0)
      const wave=ground(root,geom.plane(),rawMat(this.maps.rune,0xff3a0c,.77,true),0,.129,0,2)
      const wind=ground(root,geom.plane(),rawMat(this.maps.rune,0xff8943,.78,true),0,.19,0,6.6)
      return {root,band,edge,wave,wind}
    })
    o.root.position.set(z.x,0,z.z)
    const active=z.radius>.1
    o.wind.visible=!active
    o.wind.rotation.z=-t*2.94
    o.band.visible=o.edge.visible=o.wave.visible=active
    o.band.scale.setScalar(z.radius+.16)
    o.edge.scale.setScalar(z.radius+.23)
    o.wave.scale.setScalar((z.radius+.16)*2)
    o.wave.rotation.z=t*.4
    o.wave.material.opacity=.29
  }
  drawEntities(r,dt){
    const p=r.p,t=this.clock
    pose(this.hero,p,t,true)
    const color=this.settings.contrast?0xff2117:0xf43826
    for(const o of this.objects.values())o.used=false
    for(const e of r.enemies){
      const rig=this.get(e.id,e.kind,()=>actor(e.kind,this.maps))
      pose(rig,e,t)
      if(e.born>0)this.telegraph(e.id,e.x,e.z,(e.boss?1.72:.92),clamp(1-e.born,0,1),0xff8038,'born')
      if(e.windup>0){
        const f=1-e.windup/e.windMax
        if(e.action==='rush')this.telegraph(e.id,e.x,e.z,e.boss?10.04:6.68,f,color,'rush',e.face)
        if(e.action==='cut')this.telegraph(e.id,e.x,e.z,1.62,f,color,'cut')
        if(e.action==='blast')this.telegraph(e.id,e.x,e.z,2.21,f,0xff6024,'blast')
      }
      if(e.dash>0&&dt>0)this.spray(e,0xff5534,2,.85,1.8,.7)
    }
    for(const shrine of r.shrines||[])this.shrine(shrine,t)
    for(const z of r.zones)if(z.kind==='nova')this.nova(z,t);else this.telegraph(z.id,z.x,z.z,z.radius,1-z.ttl/z.max,z.kind==='fire'?0xffb439:z.kind==='chime'?0xffdd76:z.kind==='rain'?0x65faff:color,z.kind)
    for(const b of r.bullets){
      const o=this.get(b.id,'projectile-'+b.kind,()=>this.createBolt(b.kind))
      o.root.position.set(b.x,b.foe?.827:.986,b.z)
      o.root.rotation.y=b.angle
    }
    for(const d of r.drops){
      const o=this.get(d.id,'drop-'+d.kind,()=>this.createDrop(d.kind))
      o.root.position.set(d.x,0,d.z)
      o.item.rotation.y=t*2.1+d.id
      o.item.position.y=(d.kind==='xp'?.38:.62)+.108*Math.sin(t*3.9+d.id)
    }
    for(const [key,o] of this.objects)if(!o.used)this.recycle(key,o)
    const n=p.arts.orbit||0
    for(let i=0;i<Math.max(this.orbits.length,n);i++){
      if(i>=n){this.orbits[i].visible=false;continue}
      const a=r.wheel+i*TAU/n
      let o=this.orbits[i]
      if(!o){
        o=group(this.scene)
        blade(o,0xffdf83,.86)
        ground(o,geom.plane(),rawMat(this.maps.glow,0xffd537,.6,true),0,.02,0,1.5,3.17)
        bake(o)
        this.orbits.push(o)
      }
      o.visible=true
      o.position.set(p.x+Math.sin(a)*2.15,.85+Math.sin(t*5+i)*.1,p.z+Math.cos(a)*2.15)
      o.rotation.y=a+1.22
    }
    this.ultRing.visible=p.ult>0
    if(p.ult>0){
      this.ultRing.position.set(p.x,.074,p.z)
      this.ultRing.rotation.z=t*.87
      this.ultRing.scale.setScalar(15.55+.51*Math.sin(t*6))
      this.ultRing.material.opacity=Math.min(p.ult*2,.77)
    }
    if(p.dash>0&&dt>0)this.spray(p,playerHue,4,.84,2.64,.67)
  }
  spray(pos,color,count,y=.9,force=3,spread=.25){
    for(let i=0;i<count&&this.particles.length<690;i++){
      const a=Math.random()*TAU,l=rand(.3,1)*force,life=rand(.22,.56)
      this.particles.push({x:pos.x+rand(-spread,spread),y:y+rand(-.24,.24),z:pos.z+rand(-spread,spread),vx:Math.sin(a)*l,vy:rand(1,force+1),vz:Math.cos(a)*l,life,ttl:life,color,size:rand(.023,.083),angle:a})
    }
  }
  ring(pos,color,radius,duration=.44){
    const material=rawMat(null,color,.97,true)
    const obj=ground(this.scene,geom.ring(.034,60),material,pos.x,.16,pos.z,.1)
    this.effects.push({obj,time:0,duration,update:v=>{
      obj.scale.setScalar(radius*(1-(1-v)**2))
      material.opacity=(1-v)*.93
    }})
  }
  fall(pos,color){
    const obj=group(this.scene,pos.x,5,pos.z)
    const m=rawMat(null,color,.78,true)
    mesh(obj,geom.gem(),m,0,0,0,.196,3.8,.19)
    ground(obj,geom.plane(),rawMat(this.maps.glow,color,.82,true),0,-2.49,0,2.3)
    this.effects.push({obj,time:0,duration:.31,update:v=>{obj.position.y=5.8-6.4*v;obj.scale.y=1-v*.88;m.opacity=1-v}})
  }
  number(pos,text,color,big=false){
    if(!this.settings.hits&&pos.id!==undefined)return
    if(pos.id!==undefined){
      const last=this.numbers.find(n=>n.id===pos.id&&n.age<.22)
      if(last){
        last.text=String(Number(last.text)+Number(text))
        last.big=last.big||big
        last.color=big?color:last.color
        last.ttl=last.big?.86:.67
        last.x=pos.x+last.vx*.12;last.z=pos.z
        return
      }
    }
    const vx=pos.id===undefined?rand(-.47,.47):((this.numbers.filter(n=>n.id===pos.id).at(-1)?.vx||1)>0?-1:1)*rand(.54,.96)
    this.numbers.push({id:pos.id,x:pos.x+vx*.37,z:pos.z,y:pos.boss?3.83:2.13,text,color,big,age:0,ttl:big?.88:.648,vx})
    if(this.numbers.length>76)this.numbers.shift()
  }
  event(name,d){
    switch(name){
      case 'hit':{
        const col=d.crit?0xffdb60:d.source==='thunder'?0xdaa7ff:d.source==='burn'?0xff7833:0x99ffff
        this.spray(d,col,d.crit?10:4,d.boss?1.42:.89,3.19)
        this.number(d,String(d.n),d.crit?'#ffdc66':d.source==='thunder'?'#e4c1ff':d.source==='burn'?'#ffae75':'#e6fcff',d.crit)
        break
      }
      case 'kill':
        this.spray(d,0xff723a,d.boss?65:17,.8,d.boss?8:4.4)
        this.spray(d,0xffd68a,d.boss?46:9,.75,4.442)
        this.ring(d,0xffad63,d.boss?5.1:1.45)
        if(d.boss)this.shake=.45
        break
      case 'num':this.number(d,d.text,d.color,d.big);break
      case 'hurt':
        this.hurtFade=.48;this.shake=.26
        this.number(d,d.n?'−'+d.n:'格挡',d.n?'#ff8769':'#a0eeff',true)
        this.spray(d,d.n?0xff4535:playerHue,19)
        break
      case 'volley':{
        const obj=ground(this.scene,geom.plane(),rawMat(this.maps.slash,playerHue,.86,true),d.x,.975,d.z,3.6)
        obj.rotation.z=d.angle-PI*.26
        this.effects.push({obj,time:0,duration:.37,update:f=>{
          obj.position.x=d.x+Math.sin(d.angle)*3.69*f
          obj.position.z=d.z+Math.cos(d.angle)*3.69*f
          obj.rotation.z=d.angle-PI*.26+f*.65
          obj.scale.setScalar(3.6+f*2.31)
          obj.material.opacity=1-f
        }})
        break
      }
      case 'gather':{
        const obj=ground(this.scene,geom.plane(),rawMat(this.maps.rune,0xb3ebff,.9,true),d.x,.133,d.z,16)
        this.effects.push({obj,time:0,duration:.56,update:f=>{
          obj.rotation.z=2.1*f
          obj.scale.setScalar(16-12*(1-(1-f)**2))
          obj.material.opacity=.8*(1-f*f)
        }})
        this.ring(d,amber,3.1,.45)
        break
      }
      case 'perfect':
        this.spray(d,0xffed99,32,1.24,4.5,.74)
        this.ring(d,amber,3.28,.46)
        this.number(d,'完美闪避','#ffe6a1',true)
        break
      case 'dash':
        this.ring(d,playerHue,1.6,.32);this.spray(d,playerHue,12,.718,3.4,.29)
        break
      case 'cut':{
        const obj=ground(this.scene,geom.plane(),rawMat(this.maps.slash,0xff6543,1,true),d.x,.94,d.z,d.radius*2)
        obj.rotation.z=d.angle-PI*.78
        this.effects.push({obj,time:0,duration:.265,update:f=>{obj.rotation.z=d.angle+f*1.07-PI*.78;obj.material.opacity=1-f}})
        break
      }
      case 'ult':
        this.shake=.32;this.spray(d,amber,54,1,5.18,.95);this.ring(d,amber,11.8,.65)
        break
      case 'ring':this.ring(d,d.color,d.radius,d.time);break
      case 'fall':this.fall(d,d.color);break
      case 'zone':
        if(d.kind==='fire'){
          this.ring(d,0xffc340,d.radius,.57)
          this.spray(d,0xff6b16,42,.46,5.89,d.radius*.46)
          this.spray(d,0xffde70,31,.45,5.1,d.radius*.71)
          const obj=ground(this.scene,geom.plane(),rawMat(this.maps.glow,0xff871d,.92,true),d.x,.2,d.z,d.radius*2.69)
          this.effects.push({obj,time:0,duration:.523,update:f=>obj.material.opacity=1.16*(1-f)})
          break
        }
        this.ring(d,d.kind==='chime'?amber:d.kind==='rain'?playerHue:red,d.radius,.39)
        this.spray(d,d.kind==='chime'?amber:d.kind==='rain'?playerHue:0xff6823,22,.17,3.7,d.radius*.66)
        if(d.kind==='chime')for(let j=0;j<6;j++)this.fall({x:d.x+rand(-2,2),z:d.z+rand(-2,2)},amber)
        if(d.kind==='starfall')this.fall(d,0xff8d52)
        if(d.kind==='rain')for(let j=0;j<8;j++)this.fall({x:d.x+rand(-2,2),z:d.z+rand(-2,2)},playerHue)
        break
      case 'burst':this.ring(d,d.color,d.radius);this.spray(d,0xff6824,19,.4,4.5,.38);break
      case 'mend':
        this.number(d.to,'+'+d.n,'#c3ff97',false)
        this.ring(d.to,0x90ff70,1.4,.65)
        this.event('chain',{...d,mend:true})
        break
      case 'chain':{
        const obj=group(this.scene),mat=rawMat(null,d.mend?0x98ff85:0xbcaaff,1,true)
        let last=[d.from.x,1.18,d.from.z]
        for(let i=1;i<=6;i++){
          const k=i/6,a=i===6?0:.362
          const next=[mix(d.from.x,d.to.x,k)+rand(-a,a),1.1+rand(-a,a),mix(d.from.z,d.to.z,k)+rand(-a,a)]
          beam(obj,mat,last,next,.063,1,4);last=next
        }
        this.effects.push({obj,time:0,duration:.27,update:v=>mat.opacity=(1-v)**.7})
        break
      }
      case 'pickup':this.spray(d,d.kind==='heal'?0x59ff78:d.kind==='xp'?playerHue:amber,5,.69,1.57);break
    }
  }
  updateEffects(dt){
    const dummy=this.particleObj,col=this.particleCol,s=this.sparks
    let n=0
    for(const p of this.particles){
      p.ttl-=dt
      if(p.ttl<=0)continue
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=12.12*dt
      const sz=p.ttl/p.life*p.size
      dummy.position.set(p.x,Math.max(.05,p.y),p.z);dummy.scale.set(sz,sz,sz*3.98)
      dummy.rotation.set(-Math.atan2(p.vy,Math.hypot(p.vx,p.vz)),p.angle,0)
      dummy.updateMatrix();s.setMatrixAt(n,dummy.matrix);s.setColorAt(n,col.setHex(p.color));n++
    }
    s.count=n
    if(n){s.instanceMatrix.needsUpdate=true;s.instanceColor.needsUpdate=true}
    this.particles=this.particles.filter(p=>p.ttl>0)
    for(const e of this.effects){
      e.time+=dt
      if(e.time>=e.duration){disposeUnique(e.obj);continue}
      e.update(e.time/e.duration)
    }
    this.effects=this.effects.filter(e=>e.time<e.duration)
    this.numbers=this.numbers.filter(n=>(n.age+=dt)<n.ttl)
    this.shake=Math.max(0,this.shake-dt);this.hurtFade=Math.max(0,this.hurtFade-dt)
  }
  screen(x,y,z){
    tmp.set(x,y,z).project(this.camera)
    return [(tmp.x*.5+.5)*this.w,(.5-tmp.y*.5)*this.h]
  }
  pickEnemy(r,x,y){
    if(!r)return null
    let chosen=null,distance=Infinity
    for(const e of r.enemies){
      if(e.dead||e.born>0)continue
      const size=enemyTypes[e.kind].size
      const [sx,sy]=this.screen(e.x,(e.kind==='wolf'?.69:e.kind==='scribe'||e.kind==='lantern'?1.47:1.06)*size,e.z)
      const [fx,fy]=this.screen(e.x,0,e.z)
      const d=Math.hypot(sx-x,(sy-y)*.785)
      const width=clamp(Math.hypot(sx-fx,sy-fy)*1.03,21,89)
      if(d<width&&d<distance){chosen=e;distance=d}
    }
    return chosen
  }
  overlayDraw(r){
    const p=r.p,c=this.ctx,w=this.w,h=this.h
    c.clearRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
    const scale=clamp(h/850,.76,1.41)
    for(const e of r.enemies){
      if(e.born>0)continue
      const [x,y]=this.screen(e.x,enemyTypes[e.kind].size*(e.kind==='wolf'?1.62:e.kind==='lantern'?2.49:2.625),e.z)
      const locked=e.id===r.lockId
      if(locked){
        const [cx,cy]=this.screen(e.x,1.15*enemyTypes[e.kind].size,e.z)
        const size=clamp(Math.abs(cy-y)*.8,19,73)
        c.save();c.translate(cx,cy)
        for(let i=0;i<4;i++){
          c.rotate(PI/2)
          c.beginPath();c.moveTo(size*.51,-size*.85);c.lineTo(size,-size*.85);c.lineTo(size,-size*.41)
          c.strokeStyle='#392718b1';c.lineWidth=4.2;c.stroke()
          c.strokeStyle='#ffdf75';c.lineWidth=2.3;c.stroke()
        }
        c.restore()
        c.font='600 '+Math.max(12,14*scale)+'px sans-serif'
        c.strokeStyle='#14232d';c.lineWidth=3.1
        const txt='锁定 · '+enemyTypes[e.kind].name
        c.strokeText(txt,cx,y-14);c.fillStyle='#ffe69d';c.fillText(txt,cx,y-14)
      }
      if(!e.boss&&(locked||e.hp<e.max||e.windup>0)){
        const width=Math.floor(39*scale),height=4*scale
        c.fillStyle='#120f19d7';c.fillRect(x-width/2-1,y-1,width+2,height+2)
        c.fillStyle=e.slow?'#7cd8fc':'#fc6854';c.fillRect(x-width/2,y,width*e.hp/e.max,height)
      }
      const [gx,gy]=this.screen(e.x,.9,e.z)
      if(gx<14||gx>w-14||gy<22||gy>h-15){
        const [px,py]=this.screen(p.x,1,p.z)
        const dx=gx-px,dy=gy-py,margin=w<620?19:24
        const f=Math.min(1,(dx<0?px-margin:w-px-margin)/Math.max(1,Math.abs(dx)),(dy<0?py-81:h-62-py)/Math.max(1,Math.abs(dy)))
        const x=clamp(px+dx*f,margin,w-margin),y=clamp(py+dy*f,67,h-59)
        c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx))
        if(e.boss||e.windup||locked){
          c.fillStyle=e.boss?'#351221cd':'#3b1918aa';c.beginPath();c.arc(0,0,e.boss?13:10,0,TAU);c.fill()
          c.lineWidth=1.5;c.strokeStyle=e.boss?'#ffc577':'#ff6439';c.stroke()
        }
        c.beginPath();c.moveTo(8,0);c.lineTo(-6,6);c.lineTo(-3,0);c.lineTo(-6,-6);c.closePath()
        c.strokeStyle='#44201e';c.lineWidth=2.5;c.stroke();c.fillStyle=locked?'#fff49e':e.boss?'#ffb648':'#ff7658';c.fill();c.restore()
      }
    }
    for(const s of r.shrines||[]){
      if(s.cooldown>0||Math.hypot(s.x-p.x,s.z-p.z)>5.75&&r.roomTime>4.45)continue
      const [x,y]=this.screen(s.x,1.63,s.z)
      const text=s.type==='ice'?'寒霜 · 减速':s.type==='spring'?'灵泉 · 回复':'星辉 · 急速'
      c.font='600 '+Math.round(13*scale)+'px sans-serif'
      c.fillStyle=s.type==='ice'?'#c2ecff':s.type==='spring'?'#b3ffcc':'#ffde8b'
      c.strokeStyle='#0b1d2dd4';c.lineWidth=3.6;c.strokeText(text,x,y);c.fillText(text,x,y)
    }
    for(const d of r.drops)if(d.kind!=='xp'){
      const [x,y]=this.screen(d.x,1.58,d.z)
      const dist=Math.hypot(p.x-d.x,p.z-d.z)
      if(dist<5.6||r.time<6.5){
        c.fillStyle=d.kind==='heal'?'#aaffc4':'#ffe3a0'
        c.font='600 '+Math.round(13*scale)+'px sans-serif'
        c.lineWidth=3.5;c.strokeStyle='#122938cc'
        const str=d.kind==='heal'?'气血 +'+d.value:'剑意 +'+d.value
        c.strokeText(str,x,y);c.fillText(str,x,y)
      }
    }
    const labels=[]
    for(const n of this.numbers){
      const k=n.age/n.ttl
      const [x,base]=this.screen(n.x+n.vx*k,n.y+.294+1.39*k,n.z)
      let y=base
      const size=(n.big?24:16)*scale*(1+Math.sin(Math.min(1,k*3.51)*PI)*.25)
      for(let tries=0;tries<4;tries++){
        const overlap=labels.find(([px,py,ps])=>Math.abs(px-x)<(size+ps)*.93&&Math.abs(py-y)<(size+ps)*.56)
        if(!overlap)break
        y=overlap[1]-(size+overlap[2])*.57
      }
      labels.push([x,y,size])
      c.globalAlpha=clamp((1-k)*3,0,1)
      c.font='bold '+Math.round(size)+'px "Trebuchet MS",sans-serif'
      c.strokeStyle='#071926bd';c.lineWidth=n.big?4:3;c.strokeText(n.text,x,y)
      c.fillStyle=n.color;c.fillText(n.text,x,y)
    }
    c.globalAlpha=1
    if(this.hurtFade>0||p.hp/p.max<.24){
      const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.34,w/2,h/2,Math.hypot(w,h)*.53)
      g.addColorStop(0,'rgba(175,22,12,0)')
      g.addColorStop(1,'rgba(202,24,11,'+clamp(this.hurtFade*1.4+(p.hp/p.max<.24?.27+.09*Math.sin(this.clock*5):0),0,.79)+')')
      c.fillStyle=g;c.fillRect(0,0,w,h)
    }
  }
  render(r,dt){
    if(!r||!this.world)return
    this.clock+=dt
    const p=r.p,t=this.clock
    this.world.animate(t)
    this.drawEntities(r,dt)
    this.updateEffects(dt)
    const smooth=1-Math.exp(-dt*8.3)
    const narrow=this.w/this.h<1.05
    const cx=p.x*(narrow?.94:.78),cz=p.z*.81
    this.follow.x=mix(this.follow.x,cx,smooth)
    this.follow.y=mix(this.follow.y,cz,smooth)
    const shake=this.settings.shake?this.shake*.41:0
    const sx=rand(-shake,shake),sz=rand(-shake,shake)
    const ex=this.follow.x+sx,ez=this.follow.y+sz
    const zoom=1+(p.ult>0?.037*Math.sin(p.ult/1.55*PI):0)
    this.camera.position.set(ex,18.15*zoom,ez+14.83*zoom)
    this.camera.lookAt(ex,.37,ez-.726)
    this.renderer.render(this.scene,this.camera)
    this.overlayDraw(r)
  }
}
