import * as T from '../assets/vendor/three-spatial.module.js'
import { TAU, climates } from './data.js'
import { geom, mesh, cap, beam, box, ground, ball, group, paint, rawMat, bake, disposeUnique } from './meshes.js'
import { randomSource, stoneMap, surface } from './ink.js'
const PI=Math.PI
const wood=0x522e30,black=0x23283a,gold=0xe4ae65,iron=0x4c535f,stone=0x66717b,lead=0x353f55
function tree(pa,theme,rand,scale=1){
  const dark=0x321f29,light=0x4e3030
  const to=(x,y,z)=>[x*scale,y*scale,z*scale]
  const choose=()=>theme.leaves[Math.floor(rand()*4)]
  const nodes=[to(0,0,0),to(-.36,1.8,.2),to(.15,3.07,0),to(.56,4.18,.13),to(.88,5.13,0)]
  for(let j=0;j<4;j++)beam(pa,j%2?dark:light,nodes[j],nodes[j+1],(.49-j*.085)*scale,.78,7)
  for(let j=0;j<7;j++){
    const a=j*TAU/7
    beam(pa,dark,nodes[0],to(Math.cos(a)*1.55,.15,Math.sin(a)*1.55),.33*scale,.04,5)
  }
  for(let j=0;j<12;j++){
    const a=j*TAU/7+rand()*.35
    const r=(j<7?2.45:1.43)+rand()*.95
    const y=(j<7?3.6:4.96)+rand()*.83
    const x=Math.sin(a)*r,z=Math.cos(a)*r
    const end=to(x,y,z),mid=to(x*.63,y-.91,z*.61)
    beam(pa,dark,nodes[j<7?2:3],mid,.178*scale,.68,6)
    beam(pa,light,mid,end,.131*scale,.3,5)
    for(let k=0;k<4;k++){
      const u=x+rand()*1.95-1,v=y+rand()*1.1-.5,w=z+rand()*2-1
      const tip=to(u,v,w)
      beam(pa,light,mid,tip,.062*scale,.05,4)
      const l=(rand()*.62+.73)*scale
      const m=mesh(pa,geom.stone(),choose(),...tip,l,l*(.32+rand()*.18),l*(.64+rand()*.4))
      m.rotation.y=rand()*PI;m.rotation.z=rand()*.44-.22
      for(let f=0;f<7;f++){
        const a=rand()*TAU
        const h=mesh(pa,geom.stone(),choose(),tip[0]+Math.sin(a)*l,tip[1]+(rand()-.5)*l*.52,tip[2]+Math.cos(a)*l*.74,l*.26,l*.158,l*.22)
        h.rotation.z=rand()*PI
      }
    }
  }
}
function roof(pa,w,d,y,main){
  for(const s of [-1,1]){
    const panel=box(pa,main,0,y+.28*w/6,s*d*.245,w,.133,d*.56)
    panel.rotation.x=s*.37
    for(let i=0;i<=12;i++){
      const x=(i/12-.5)*w
      const h=(Math.abs(x)/w*2)**4
      beam(pa,lead,[x,y+.116*w,0],[x,y+.06+h*.18,s*d*.51],.06,1,5)
      ball(pa,bronzeTone(i),x,y+.06+h*.18,s*d*.51,.073)
    }
    beam(pa,gold,[-w*.49,y+.033,s*d*.51],[w*.49,y+.033,s*d*.51],.054)
    for(const t of [-1,1]){
      beam(pa,main,[t*w*.31,y+.09,s*d*.505],[t*w*.5,y+.219,s*d*.505],.139,.9)
      beam(pa,main,[t*w*.49,y+.219,s*d*.505],[t*w*.57,y+.59,s*d*.51],.128,.26)
      beam(pa,gold,[t*w*.49,y+.29,s*d*.51],[t*w*.57,y+.59,s*d*.51],.046,.16)
    }
  }
  beam(pa,lead,[-w*.53,y+.139*w,0],[w*.53,y+.139*w,0],.121)
  function bronzeTone(i){return i%3===0?gold:iron}
}
function lamp(pa,x,y,z,r){
  const c=group(pa,x,y,z)
  c.scale.setScalar(r)
  cap(c,wood,0,0,0,.081,.65,1)
  const warm=paint(0xff9f35,false)
  const hot=paint(0xffed9c,false)
  ball(c,warm,0,-.5,0,.36,.499,.36)
  cap(c,hot,0,-.5,0,.332,.4,1,12)
  for(let i=0;i<4;i++)cap(c,0xb83a22,0,-.276-i*.15,0,.354,.027,.99,12)
  for(const t of [-1,1])cap(c,gold,0,-.5+t*.43,0,.208,.081,1)
  cap(c,0xbf2320,0,-1.148,0,.076,.426,.52)
}
function gateway(pa,theme){
  const col=theme.wood
  for(const s of [-1,1]){
    const x=s*2.8
    box(pa,lead,x,.272,0,1.05,.61,1.04)
    cap(pa,iron,x,.646,0,.598,.221,.89,8)
    cap(pa,col,x,2.78,0,.285,4.34,.94,12)
    for(const y of [.8,.98,3.56,4.26,4.52])cap(pa,gold,x,y,0,.293,.127,1,12)
    beam(pa,wood,[s*2.78,3.427,0],[s*1.73,4.45,0],.127)
    lamp(pa,s*2.04,4.137,.388,1.174)
    lamp(pa,s*3.86,4.65,.12,.98)
  }
  box(pa,col,0,4.399,0,7.96,.364,.5)
  box(pa,gold,0,4.579,0,8.026,.085,.636)
  box(pa,wood,0,4.766,0,8.776,.285,.641)
  box(pa,black,0,4.445,.401,2.16,.846,.246)
  for(const s of [-1,1]){
    box(pa,gold,0,4.45+s*.384,.561,2.177,.039,.044)
    box(pa,gold,s*1.08,4.444,.561,.044,.794,.044)
  }
  const crest=mesh(pa,geom.hoop(.085,24),gold,0,4.446,.585,.279)
  crest.scale.y=.276
  const tile=mesh(pa,geom.gem(),gold,0,4.446,.59,.102,.174,.053)
  tile.rotation.z=.49
  roof(pa,9.24,2.95,5,black)
}
function tower(pa,theme,levels){
  const col=theme.wood,lit=paint(0xffb456,false)
  for(let j=0;j<levels;j++){
    const w=(1-j*.082)*5.54,y=j*2.53
    box(pa,wood,0,y+1,0,w*.68,2.16,w*.68)
    for(const s of [-1,1]){
      for(const t of [-1,1])cap(pa,col,s*w*.33,y+1,t*w*.33,.166,2.26,1,8)
      for(let i=0;i<4;i++){
        box(pa,lit,(i-1.5)*w*.141,y+1.03,s*w*.341,.31,.71,.045)
        box(pa,lit,s*w*.341,y+1,(i-1.5)*w*.141,.046,.711,.293)
      }
    }
    roof(pa,w,w,y+1.93,black)
  }
  cap(pa,gold,0,levels*2.53+.875,0,.173,1.96,0)
}
function stoneLamp(pa,theme){
  box(pa,lead,0,.126,0,1.036,.254,1.036)
  box(pa,iron,0,.301,0,.818,.155,.818)
  cap(pa,stone,0,.923,0,.318,1.106,.76,6)
  cap(pa,lead,0,1.5,0,.53,.17,1.097,6)
  cap(pa,paint(theme.flame,false),0,1.948,0,.406,.727,1,6)
  cap(pa,paint(0xffdf82,false),0,1.926,0,.414,.444,1,6)
  for(let j=0;j<6;j++)cap(pa,wood,Math.sin(j*PI/3)*.408,1.936,Math.cos(j*PI/3)*.408,.044,.785,1,5)
  cap(pa,lead,0,2.475,0,.79,.452,.21,6)
  cap(pa,gold,0,2.269,0,.812,.054,.967,6)
  ball(pa,stone,0,2.791,0,.161,.258,.161)
}
function props(root,theme,room,rand,lights){
  const main=group(root)
  const low=room===4
  const dark=0x2d3949
  cap(main,dark,0,-2.655,0,14.56,5,1.047,72)
  cap(main,stone,0,-.411,0,15.722,.541,.986,96)
  cap(main,gold,0,-.184,0,15.65,.059,1.004,96)
  for(let i=0;i<64;i++){
    const a=i*TAU/64
    const ring=group(main);ring.rotation.y=a
    const glow=low?0xbccddb:i%3===0?0x546072:0x495465
    const outer=box(ring,glow,0,-.095,15.29,1.47,.24,.949)
    outer.rotation.y=.001
    box(ring,iron,0,-.431,15.377,1.46,.44,.52)
    if(i%4===0)box(ring,gold,0,.038,15.27,.098,.023,.921)
    if(i%2===0){
      const rock=mesh(ring,geom.stone(),dark,0,-3.5,15+rand(),1+rand()*1.7,1+rand()*3,1+rand()*1.8)
      rock.rotation.y=a
    }
  }
  for(let i=0;i<16;i++){
    const a=TAU*i/16, x=Math.sin(a)*15.887,z=Math.cos(a)*15.887
    if(i===8||i===0)continue
    const g=group(main,x,0,z);g.rotation.y=a
    const s=z>8?.63:1
    if(i%2===1){
      stoneLamp(g,theme)
      g.scale.setScalar(s)
      lights.push([x,1.92*s,z,3.9*s])
    }else{
      for(let t=0;t<3;t++){
        const b=ball(g,rand()<.55?lead:iron,rand()*2-1,-.425,rand()*.73,.8+rand(),.66+rand()*.85,1.13)
        b.rotation.y=rand()*TAU
      }
    }
  }
  const gate=group(main,0,-.023,-16.622)
  gateway(gate,theme)
  for(const s of [-1,1]){
    lights.push([s*2.04,3.409,-16.14,3.8])
    lights.push([s*3.86,4.139,-16.54,3])
  }
  for(let i=0;i<18;i++){
    box(main,i%2?0x596273:0x667280,0,-.24-i*.208,-16.832-i*.73,6.278,.38,.747)
    if(i%3===0)for(const s of [-1,1]){
      box(main,lead,s*3.26,.158-i*.208,-16.832-i*.73,.5,1.18,.512)
      cap(main,stone,s*3.26,.78-i*.208,-16.832-i*.73,.46,.304,.662,4)
    }
  }
  const treeSets=[
    [[-12,-12,1.23],[10.2,-14,.99],[-17,2,.88],[17.9,4,1.17],[-14.5,11.7,.84]],
    [[-9.7,-15,.98],[14,-10.7,1.06],[-18,-2,1.12],[17,3,.84],[-15,10,.79]],
    [[-14,-10.69,1.11],[8.8,-17,1.21],[-17.5,4,1.02],[17.8,-2,1.03]],
    [[-11,-14,.93],[12.3,-12.3,1.21],[-17,-.6,.91],[17.9,1.8,1.01],[-14.1,12,.8]],
    [[-12,-12,1.14],[11.9,-12.1,1.13],[-17,2,.89],[17.7,.2,1.08],[-14,11.7,.77]],
    [[-13,-10.9,1.09],[12.1,-12,.89],[-17,1.62,.87],[17.6,.5,.92]]
  ]
  for(const [x,z,s] of treeSets[room-1]){
    // Foliage must stay outside the sightline from the elevated follow camera.
    const distance=Math.hypot(x,z)
    const clearance=(z<-7?18.8:z>8?22.4:20.15)+(s-1)*3.3
    const g=group(main,x*clearance/distance,-.38,z*clearance/distance)
    g.rotation.y=rand()*TAU
    tree(g,theme,rand,s)
    mesh(g,geom.stone(),lead,0,-4.3,0,3.11,5.04,3.36)
    for(let i=0;i<5;i++){
      const r=rand()*2.56
      const rock=ball(g,rand()<.5?dark:lead,rand()*3-1.5,-2.06,rand()*3-1.5,r*.84+1,2.4+rand(),r*.64+1.1)
      rock.rotation.y=rand()*TAU
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const g=group(main,s*(8.2+i*1.875),0,-14.62+i*1.33)
      g.rotation.y=-s*.62
      cap(g,lead,0,.52,0,.209,1.04,1,8)
      cap(g,stone,0,1.051,0,.312,.314,.655,8)
      if(i<3){
        beam(g,theme.wood,[0,.846,0],[s*2.43,.846,0],.123,1,6)
        beam(g,gold,[0,.434,0],[s*2.43,.434,0],.044,1,6)
      }
    }
  }
  bake(main,true)
}
function backdrop(root,theme,room,rand){
  const back=group(root)
  const tones=[0x203749,0x263e50,0x2f4d5b,0x465965]
  for(let i=0;i<75;i++){
    const angle=i*TAU/75, r=25+rand()*32
    const x=Math.sin(angle)*r,z=Math.cos(angle)*r
    const h=z>3?-(5+rand()*5):(rand()*14-6)
    for(let j=0;j<4;j++){
      const size=3.7+rand()*3
      const rock=mesh(back,geom.stone(),tones[(rand()*4)|0],x+rand()*4,h-8-rand()*4,z+rand()*4,size,8.6+rand()*7,size*.89)
      rock.rotation.y=rand()*TAU;rock.rotation.z=rand()*.4-.2
    }
  }
  for(const s of [-1,1]){
    const g=group(back,s*(17+rand()*4),-4.576,-23.393)
    const h=s<0?4:5
    tower(g,theme,h)
    g.scale.setScalar(s>0?.895:.75)
    g.rotation.y=-s*.55
    for(let i=0;i<4;i++)mesh(g,geom.stone(),iron,rand()*5-2.5,-6.755,rand()*4-2,4.146,7.7,4.232)
  }
  bake(back,false)
}
function clouds(root,maps,theme,rand){
  const g=group(root),list=[]
  const mat=rawMat(maps.blob,theme.sky,.61)
  for(let i=0;i<78;i++){
    const a=i*TAU/78,d=24+rand()*23
    const m=ground(g,geom.plane(),mat,Math.sin(a)*d,-3.78-rand()*9.04,Math.cos(a)*d,19+rand()*26,7+rand()*8)
    m.rotation.z=rand()*.9-.45
    list.push(m)
  }
  return list
}
export class World {
  constructor(scene,maps,room,quality){
    const root=this.root=group(scene)
    const theme=this.theme=climates[room-1]
    const rand=randomSource(room*437+589)
    this.quality=quality
    scene.background=new T.Color(theme.sky)
    scene.fog=new T.FogExp2(theme.fog,.0168)
    this.map=stoneMap(theme,room,quality)
    const mat=new T.MeshStandardMaterial({map:this.map,roughness:.84,metalness:.065})
    mat.userData.unique=true
    const floor=ground(root,geom.disk(128),mat,0,0,0,15.54)
    floor.receiveShadow=true
    const light=new T.HemisphereLight(0xc9e9ff,0x575371,1.62)
    root.add(light)
    const sun=new T.DirectionalLight(theme.sun,2.45)
    sun.position.set(-11,20,-11)
    sun.castShadow=true
    Object.assign(sun.shadow.camera,{left:-21,right:21,top:20,bottom:-18,near:.5,far:64})
    sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00024;sun.shadow.normalBias=.04
    root.add(sun);this.sun=sun
    const rim=new T.DirectionalLight(theme.rim,1.24)
    rim.position.set(6,7,11);root.add(rim)
    const lights=[]
    props(root,theme,room,rand,lights)
    backdrop(root,theme,room,rand)
    this.lights=[]
    for(const [x,y,z,size] of lights){
      const material=new T.SpriteMaterial({map:maps.glow,color:theme.flame,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false})
      material.userData.unique=true
      const s=new T.Sprite(material);s.position.set(x,y,z);s.scale.setScalar(size)
      root.add(s);this.lights.push(s)
      ground(root,geom.plane(),rawMat(maps.glow,theme.flame,.34,true),x,.063,z,6.55)
    }
    this.clouds=clouds(root,maps,theme,rand)
    const leaves=this.leaves=new T.InstancedMesh(geom.leaf(),paint(0xffffff,false),quality==='high'?118:53)
    leaves.instanceMatrix.setUsage(T.DynamicDrawUsage)
    leaves.frustumCulled=false
    root.add(leaves)
    this.petals=Array.from({length:leaves.count},(_,i)=>{
      leaves.setColorAt(i,new T.Color(theme.leaves[Math.floor(rand()*4)]))
      return {x:rand()*40-20,z:rand()*36-18,y:rand()*12,s:.042+rand()*.087,rate:.5+rand()*.96,theta:rand()*TAU}
    })
    const pts=new T.BufferGeometry(),array=[]
    for(let i=0;i<185;i++)array.push(rand()*40-20,rand()*10,rand()*35-17.5)
    pts.setAttribute('position',new T.Float32BufferAttribute(array,3))
    pts.userData.unique=true
    const m=new T.PointsMaterial({size:.168,color:room===4?0xb4e5ff:0xffde95,transparent:true,map:maps.glow,opacity:.81,blending:T.AdditiveBlending,depthWrite:false})
    m.userData.unique=true
    this.motes=new T.Points(pts,m);root.add(this.motes)
    this.dummy=new T.Object3D()
  }
  animate(t){
    this.lights.forEach((g,i)=>g.material.opacity=.75+.076*Math.sin(i+6*t)+.062*Math.cos(i*2+9*t))
    const obj=this.dummy
    this.petals.forEach((v,i)=>{
      const x=((v.x+20+t*v.rate*1.8)%40)-20+Math.sin(t+v.theta)*.81
      const y=12-((v.y+t*v.rate*.88)%12)
      obj.position.set(x,y,v.z+Math.sin(t*1.8+v.theta)*.475)
      obj.scale.setScalar(v.s)
      obj.rotation.set(t*v.rate,v.theta+t,v.theta+t*1.9)
      obj.updateMatrix();this.leaves.setMatrixAt(i,obj.matrix)
    })
    this.leaves.instanceMatrix.needsUpdate=true
    this.motes.rotation.y=t*.024
    this.motes.position.y=Math.sin(t*1.07)*.61
    this.motes.position.x=Math.sin(t*.36)*1.334
    this.clouds.forEach((m,i)=>m.position.y+=Math.sin(t*.25+i)*.0012)
  }
  dispose(){
    this.sun.shadow.dispose()
    this.map.dispose()
    disposeUnique(this.root)
  }
}
