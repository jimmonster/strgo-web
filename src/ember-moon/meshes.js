import * as T from '../assets/vendor/three-spatial.module.js'
import { TAU, enemyTypes } from './data.js'
import { mergeGeometries } from '../assets/vendor/three-spatial-geometry.js'
const PI=Math.PI
const X=new T.Vector3(0,1,0)
const geometries=new Map()
const materials=new Map()
const solid=(name,create)=>{
  if(!geometries.has(name))geometries.set(name,create())
  return geometries.get(name)
}
export const geom={
  box:()=>solid('box',()=>new T.BoxGeometry()),
  plane:()=>solid('plane',()=>new T.PlaneGeometry()),
  ball:(n=0)=>solid('ball'+n,()=>new T.DodecahedronGeometry(1,n)),
  stone:()=>solid('stone',()=>new T.IcosahedronGeometry(1,0)),
  gem:()=>solid('gem',()=>new T.OctahedronGeometry()),
  cap:(n=8,ratio=1)=>solid('cap'+n+'_'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n,1,false)),
  ring:(width=.04,n=72,length=TAU)=>solid('ring'+width+'/'+n+'/'+length,()=>new T.RingGeometry(1-width,1,n,1,0,length)),
  disk:(n=50)=>solid('disk'+n,()=>new T.CircleGeometry(1,n)),
  hoop:(tube=.045,n=48)=>solid('hoop'+tube+'-'+n,()=>new T.TorusGeometry(1,tube,5,n)),
  leaf:()=>solid('leaf',()=>{
    const shape=new T.Shape()
    shape.moveTo(0,-.9)
    for(const v of [[.09,-.33],[.65,-.32],[.34,-.08],[1,.4],[.35,.29],[.52,.74],[.21,.51],[0,1.2],[-.21,.51],[-.5,.76],[-.4,.29],[-1,.4],[-.34,-.08],[-.65,-.32],[-.09,-.33]])shape.lineTo(...v)
    shape.closePath()
    return new T.ShapeGeometry(shape)
  })
}
export function paint(color,lit=true){
  if(color?.isMaterial)return color
  const key=(lit?'l':'b')+color
  if(!materials.has(key)){
    const mat=lit?new T.MeshStandardMaterial({color,roughness:.8,metalness:.02,flatShading:true}):new T.MeshBasicMaterial({color,side:T.DoubleSide})
    materials.set(key,mat)
  }
  return materials.get(key)
}
export function group(parent,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z)
  if(parent)parent.add(g)
  return g
}
export function mesh(parent,geometry,material,x=0,y=0,z=0,sx=1,sy=sx,sz=sx){
  const m=new T.Mesh(geometry,paint(material))
  m.position.set(x,y,z);m.scale.set(sx,sy,sz)
  if(parent)parent.add(m)
  return m
}
export const box=(pa,col,x,y,z,w,h,d)=>mesh(pa,geom.box(),col,x,y,z,w,h,d)
export const ball=(pa,col,x,y,z,w,h=w,d=w,n=0)=>mesh(pa,geom.ball(n),col,x,y,z,w,h,d)
export function cap(pa,col,x,y,z,r,h,ratio=1,n=10){
  return mesh(pa,geom.cap(n,ratio),col,x,y,z,r,h,r)
}
export function beam(pa,col,a,b,r,ratio=1,n=6){
  const beg=new T.Vector3(...a),end=new T.Vector3(...b),off=end.clone().sub(beg)
  const m=cap(pa,col,...beg.lerp(end,.5).toArray(),r,off.length(),ratio,n)
  m.quaternion.setFromUnitVectors(X,off.normalize())
  return m
}
export function ground(parent,geometry,material,x,y,z,sx=1,sy=sx){
  const o=mesh(parent,geometry,material,x,y,z,sx,sy,1)
  o.rotation.x=-PI*.5
  return o
}
export function rawMat(map,color=0xffffff,opacity=1,add=false){
  const mat=new T.MeshBasicMaterial({map,color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,blending:add?T.AdditiveBlending:T.NormalBlending})
  mat.userData.unique=true
  return mat
}
export function disposeUnique(parent){
  parent.traverse(o=>{
    if(o.material?.userData.unique)o.material.dispose()
    if(o.geometry?.userData.unique)o.geometry.dispose()
    if(o.isInstancedMesh)o.dispose()
  })
  parent.removeFromParent()
}
export function bake(parent,shadows=false){
  parent.updateWorldMatrix(true,true)
  const inv=parent.matrixWorld.clone().invert()
  const groups=[[],[]], originals=[]
  parent.traverse(o=>{
    if(!o.isMesh||o.material.transparent||o.material.map)return
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
    const m=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)
    g.applyMatrix4(m)
    const c=o.material.color,colors=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<colors.length;i+=3){colors[i]=c.r;colors[i+1]=c.g;colors[i+2]=c.b}
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    g.deleteAttribute('uv')
    groups[o.material.isMeshBasicMaterial?1:0].push(g)
    originals.push(o)
  })
  for(const o of originals)o.removeFromParent()
  for(let j=0;j<groups.length;j++){
    const list=groups[j]
    if(!list.length)continue
    const geo=mergeGeometries(list)
    list.forEach(g=>g.dispose())
    geo.userData.unique=true
    const mat=j?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.85,metalness:.04})
    mat.userData.unique=true
    const m=mesh(parent,geo,mat)
    m.receiveShadow=!j
    m.castShadow=shadows&&!j
  }
  return parent
}
const ink=0x112435,black=0x101626,bronze=0x996238,gold=0xf2b854,rich=0xc99241,cream=0xf6d88b
const teal=0x21586a,white=0xe5edf0,red=0xce1822,red2=0x861425,blue=0x234259
export function blade(pa,col=0xa4f9ff,l=1){
  const g=group(pa)
  const core=paint(col,false),shine=paint(0xfffadd,false)
  const body=mesh(g,geom.gem(),core,0,0,.22,.113,.047,.78)
  body.rotation.z=.2
  mesh(g,geom.gem(),shine,0,.025,.23,.041,.043,.78)
  box(g,rich,0,0,-.473,.38,.073,.082)
  box(g,black,0,0,-.625,.074,.069,.27)
  ball(g,gold,0,0,-.78,.056)
  g.scale.setScalar(l)
  return g
}
function makeRibbon(pa,col,x,y,z,sz,side){
  const root=group(pa,x,y,z)
  let g=root
  const joints=[]
  for(let i=0;i<6;i++){
    const l=(i===5?.23:.255)*sz
    g=group(g,0,0,i===0?0:-l+.025)
    const width=(1-i*.124)*.166*sz
    const mat=i%2?col:side
    const t=box(g,mat,0,0,-l*.5,width,.037,l)
    t.rotation.z=(i-1)*.12
    joints.push(g)
  }
  return joints
}
function cape(pa,col,edge,x,y,z){
  const g=group(pa,x,y,z)
  for(let i=-2;i<=2;i++){
    const panel=box(g,col,i*.136,-.37,0,.164,.81-.056*Math.abs(i),.08)
    panel.rotation.z=i*.105
    panel.rotation.y=i*.2
  }
  box(g,edge,0,-.756,.02,.81,.043,.081)
  g.rotation.x=.46
  return g
}
function makeHero(body,rig){
  const coat=group(body)
  cap(coat,black,0,.72,0,.407,.66,.6,10).scale.z=.341
  cap(coat,teal,0,.76,.01,.352,.58,.66,10)
  cap(coat,ink,0,1.14,0,.264,.51,1.39).scale.z=.23
  cap(coat,rich,0,.995,0,.29,.092,1)
  box(coat,gold,0,1.005,.274,.165,.128,.075)
  for(const s of [-1,1]){
    const trim=box(coat,cream,s*.128,1.256,.218,.054,.362,.047)
    trim.rotation.z=-s*.59
    ball(coat,blue,s*.336,1.311,0,.23,.178,.22)
    cap(coat,rich,s*.326,1.318,.017,.195,.07,.91)
    const sleeve=group(body,s*.345,1.302,0)
    sleeve.rotation.z=.245*s
    cap(sleeve,teal,0,-.172,0,.186,.427,.74,7)
    cap(sleeve,rich,0,-.36,0,.176,.047,.9,7)
    cap(sleeve,ink,0,-.45,0,.116,.178,.85,8)
    ball(sleeve,black,0,-.553,0,.106,.125,.112)
    if(s===1){
      const sword=blade(sleeve,0xbafaff,1.02)
      sword.position.set(.05,-.61,.52);sword.rotation.y=.4;sword.rotation.x=.19
    }
    rig.arms.push(sleeve)
    const leg=group(body,.14*s,.61,0)
    cap(leg,ink,0,-.256,0,.103,.52,1.19,7)
    box(leg,black,0,-.512,.036,.194,.169,.325)
    cap(leg,rich,0,-.367,0,.113,.054,1)
    rig.legs.push(leg)
  }
  rig.coat=cape(body,0x194056,rich,0,1.37,-.203)
  ball(coat,0xe7ab75,0,1.676,.04,.277,.296,.278)
  ball(coat,black,0,1.741,-.09,.316,.357,.283)
  cap(coat,ink,0,1.574,.065,.285,.157,.92,10)
  cap(coat,red2,0,1.443,0,.382,.147,.95,10)
  cap(coat,red,0,1.49,0,.337,.15,1.03,10)
  ball(coat,red,-.189,1.46,-.27,.18,.128,.13)
  for(const s of [-1,1])box(coat,black,s*.097,1.71,.286,.08,.026,.024)
  const hat=group(coat,0,1.89,0)
  hat.rotation.x=.092
  cap(hat,0x542e1c,0,0,0,.73,.065,.975,24)
  cap(hat,0xd99a45,0,.021,0,.754,.034,.95,24)
  cap(hat,0xb37937,0,.141,0,.725,.236,.26,24)
  cap(hat,0x73421e,0,.276,0,.204,.116,.59,16)
  cap(hat,0xf3bc5e,0,.318,0,.159,.042,.82,16)
  cap(hat,red2,0,.224,0,.331,.044,.74,20)
  for(let i=0;i<18;i++){
    const a=i*TAU/18,pt=(r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r]
    beam(hat,i%2?0xe9b665:0x825029,pt(.12,.303),pt(.734,.042),.012,.9,4)
  }
  ball(hat,cream,0,.365,0,.078,.061,.078)
  rig.ribbons=[makeRibbon(body,0xff2930,-.17,1.49,-.248,1.1,red),makeRibbon(body,0xd3121a,-.06,1.413,-.259,.86,red2)]
  bake(coat,true)
}
function mask(pa,col,glow,style){
  const m=group(pa,0,1.53,.096)
  ball(m,black,0,0,-.06,.36,.4,.33)
  ball(m,col,0,-.014,.163,.322,.354,.225)
  for(const s of [-1,1]){
    const brow=box(m,ink,s*.144,.057,.343,.227,.095,.065)
    brow.rotation.z=.31*s
    const eye=box(m,glow,s*.141,.052,.382,.151,.047,.046)
    eye.rotation.z=.35*s
    const hornCol=style===1?gold:col
    beam(m,hornCol,[s*.22,.18,.07],[s*.373,.455,.083],.119,.4)
    beam(m,hornCol,[s*.37,.44,.083],[s*.354,.6,.09],.05,0)
    if(style!==0){
      beam(m,cream,[s*.124,-.118,.33],[s*.16,-.265,.36],.044,0)
      beam(m,red,[s*.294,-.037,.26],[s*.38,-.16,.21],.054,0)
    }
  }
  mesh(m,geom.gem(),glow,0,.2,.318,.048,.089,.037)
  mesh(m,geom.gem(),ink,0,-.149,.356,.123,.054,.044)
  return m
}
function demon(body,rig,kind){
  const main=group(body)
  const boss=enemyTypes[kind].boss
  const big=boss||kind==='ogre'
  const final=kind==='eclipse'
  const glow=paint(final?0xff41a1:0xff4d2b,false),glow2=paint(0xffcd72,false)
  const col=final?0x42306a:big?0x7c2335:0x392743
  const dark=final?0x211832:0x201a33
  const edge=big?gold:0xa93938
  cap(main,dark,0,.549,0,.401,.72,.65,8)
  cap(main,col,0,.868,0,.286,.75,1.24,9)
  cap(main,dark,0,1.177,0,.334,.32,1.21,8)
  cap(main,edge,0,.943,0,.341,.092,.99,8)
  cap(main,red2,0,1.355,0,.398,.175,1,8)
  mesh(main,geom.gem(),glow2,0,1.097,.342,.093,.137,.057)
  mask(main,big?(final?0xede1d6:0xcc4230):0xe0d5bc,glow,big?1:0)
  if(big){
    for(let i=0;i<3;i++){
      cap(main,i%2===0?col:dark,0,.518+i*.17,0,.46-(i*.028),.145,.77,8)
      for(const s of [-1,1]){
        const plate=box(main,i===1?bronze:edge,s*(.349+i*.062),1.405-i*.089,0,.292,.138,.537)
        plate.rotation.z=-s*.304
      }
    }
    if(boss){
      const halo=group(body,0,1.681,-.44)
      mesh(halo,geom.hoop(.042),glow,0,0,0,.929)
      mesh(halo,geom.hoop(.012),glow2,0,0,0,1.033)
      for(let i=0;i<12;i++){
        const anchor=group(halo);anchor.rotation.z=TAU*i/12
        mesh(anchor,geom.gem(),i%3?glow2:glow,0,.941,0,.079,i%3?.137:.31,.061)
      }
      rig.halo=halo
      bake(halo)
      const crown=group(main,0,1.92,.12)
      for(let s=-2;s<=2;s++){
        const gem=mesh(crown,geom.gem(),gold,s*.084,.15-Math.abs(s)*.031,.141,.073,.22-Math.abs(s)*.053,.065)
        gem.rotation.z=-s*.173
      }
      rig.coat=cape(body,final?0x992647:0x891b29,gold,0,1.335,-.25)
    }
  }
  for(const s of [-1,1]){
    const leg=group(body,s*.154,.59,0)
    box(leg,dark,0,-.237,0,.203,.54,.23)
    box(leg,black,0,-.463,.077,.233,.181,.328)
    rig.legs.push(leg)
    const arm=group(body,s*.369,1.281,0)
    cap(arm,col,0,-.264,0,.171,.502,.827,7)
    cap(arm,edge,0,-.465,0,.17,.07,1)
    ball(arm,black,0,-.573,.01,.127)
    if(big){
      cap(arm,bronze,0,-.385,0,.207,.18,1.08)
      for(let j=0;j<2;j++){
        beam(arm,gold,[s*.056,-.552,.091+j*.082],[s*.14,-.82,.17+j*.069],.07,0)
      }
    }
    arm.rotation.z=s*(big?.427:.297)
    rig.arms.push(arm)
  }
  bake(main,true)
}
function lantern(body,rig){
  const g=group(body,0,1.168,0),hot=paint(0xff3928,false),amber=paint(0xffac43,false)
  ball(g,0xb01d27,0,0,0,.475,.585,.475)
  cap(g,hot,0,.015,0,.391,.488,1,10)
  for(const s of [-1,1]){
    cap(g,bronze,0,s*.376,0,.422,.145,.98)
    const eye=box(g,ink,s*.164,.084,.385,.266,.108,.082)
    eye.rotation.z=s*.32
    const pupil=box(g,amber,s*.167,.08,.431,.155,.053,.028)
    pupil.rotation.z=s*.32
  }
  for(let i=0;i<8;i++){
    const a=i*TAU/8+.35
    beam(g,0x672539,[Math.sin(a)*.401,-.352,Math.cos(a)*.401],[Math.sin(a)*.401,.39,Math.cos(a)*.401],.032)
  }
  cap(g,0x351f36,0,.493,0,.62,.298,.139,8)
  cap(g,gold,0,.363,0,.644,.05,.96,8)
  ball(g,amber,0,.647,0,.081)
  cap(g,rich,0,-.567,0,.134,.37,.37,8)
  const halo=mesh(body,geom.hoop(.033),amber,0,1.1,0,.78)
  halo.rotation.x=1.1
  rig.halo=halo
  bake(g,true)
}
function scribe(body,rig){
  const g=group(body),paper=0xffdb8c,plum=0x713663,violet=paint(0xee69ff,false)
  cap(g,black,0,.795,0,.492,1.13,.44,9)
  cap(g,plum,0,.818,0,.458,1.12,.54,9)
  cap(g,0xdb9e53,0,.321,0,.474,.076,.982,9)
  cap(g,0xb05985,0,1.22,0,.354,.25,1.13,8)
  cap(g,bronze,0,.918,0,.392,.098,.912,9)
  ball(g,ink,0,1.664,0,.347,.4,.343)
  cap(g,0x402041,0,1.95,0,.419,.456,.734,8)
  cap(g,gold,0,1.838,0,.432,.076,.988,8)
  cap(g,0x392341,0,2.166,0,.32,.108,.36,8)
  const strip=(pa,x,y,z,w,h)=>{
    box(pa,paper,x,y,z,w,h,.03)
    box(pa,red2,x,y+h*.35,z+.021,w*.75,h*.077,.019)
    box(pa,red2,x,y-.007,z+.024,w*.136,h*.52,.02)
    for(const s of [-1,1])box(pa,red2,x+w*s*.206,y-.07,z+.022,w*.28,h*.058,.02).rotation.z=.69*s
  }
  strip(g,0,1.617,.335,.237,.63)
  for(const s of [-1,1]){
    box(g,violet,s*.166,1.63,.304,.105,.045,.03)
    beam(g,plum,[s*.31,1.23,0],[s*.63,.95,.32],.214,1.18,7)
    ball(g,ink,s*.653,.969,.328,.144)
    const sash=box(g,paper,s*.141,.72,.336,.086,.878,.053)
    sash.rotation.x=-.12;sash.rotation.z=s*.165
  }
  beam(g,bronze,[.698,.175,.415],[.698,2.089,.415],.052)
  mesh(g,geom.hoop(.138,12),gold,.698,2.08,.415,.216)
  mesh(g,geom.gem(),violet,.698,2.076,.415,.091,.188,.091)
  const pages=group(body,0,1.197,0)
  for(let i=0;i<4;i++){
    const anchor=group(pages);anchor.rotation.y=i*TAU/4
    strip(anchor,0,Math.sin(i*2.375)*.26,.76,.185,.443)
    anchor.rotation.x=i%2?.19:-.09
  }
  bake(pages);bake(g,true)
  rig.pages=pages
}
function beast(body,rig){
  const g=group(body),glow=paint(0xff382b,false)
  ball(g,0x2a2041,0,.67,-.11,.404,.441,.7)
  ball(g,0x391939,0,.786,.308,.48,.488,.52)
  for(let j=0;j<3;j++)mesh(g,geom.gem(),j===0?red:0x6f2638,0,1.035-j*.06,.199-j*.251,.236,.3,.278).rotation.x=-.7
  ball(g,0xe5d1b3,0,.773,.521,.349,.329,.372)
  box(g,ink,0,.659,.816,.254,.194,.192)
  for(const s of [-1,1]){
    beam(g,0x30203c,[s*.242,.836,.427],[s*.35,1.392,.31],.17,0)
    const eye=box(g,glow,s*.175,.863,.815,.162,.067,.046)
    eye.rotation.z=s*.42
    for(const z of [-.467,.293]){
      const leg=group(body,s*.24,.534,z)
      cap(leg,black,0,-.242,0,.087,.484,1.36,6)
      box(leg,0x6b2730,0,-.434,.086,.189,.161,.273)
      rig.legs.push(leg)
    }
  }
  beam(g,0x491734,[0,.704,-.539],[0,1.036,-1.133],.171,.65)
  beam(g,red,[0,1.03,-1.096],[0,1.376,-1.4],.115,0)
  bake(g,true)
}
export function actor(kind,maps){
  const root=group(),pivot=group(root),body=group(pivot)
  const rig={root,pivot,body,kind,arms:[],legs:[],mats:[],ribbons:[],shadow:null,halo:null,phase:Math.random()*TAU}
  const hero=kind==='hero'
  if(hero)makeHero(body,rig)
  else if(kind==='lantern')lantern(body,rig)
  else if(kind==='wolf')beast(body,rig)
  else if(kind==='scribe')scribe(body,rig)
  else demon(body,rig,kind)
  body.traverse(o=>{
    if(o.isMesh&&o.material.isMeshStandardMaterial&&o.material.userData.unique)rig.mats.push(o.material)
    if(o.isMesh&&o.material.isMeshStandardMaterial)o.castShadow=true
  })
  rig.size=hero?1.12:enemyTypes[kind].size
  pivot.scale.setScalar(rig.size)
  rig.shadow=ground(root,geom.plane(),rawMat(maps.blob,0x081320,.87),0,.026,0,hero?2.33:rig.size*2.12,hero?1.6:rig.size*1.88)
  if(hero){
    rig.ring=ground(root,geom.ring(.052,56),rawMat(null,0x97ffff,.94,true),0,.048,0,.9)
    rig.aura=ground(root,geom.plane(),rawMat(maps.glow,0x38e7ff,.63,true),0,.038,0,3.63)
    rig.shield=mesh(root,new T.IcosahedronGeometry(1,1),rawMat(null,0x82f1ff,.145,true),0,1.1,0,1.045,1.31,1.045)
    rig.shield.geometry.userData.unique=true;rig.shield.material.wireframe=true
  }
  return rig
}
export function pose(rig,e,t,hero=false){
  const {root,body,pivot,kind,arms,legs,mats,ribbons,phase}=rig
  root.position.set(e.x,0,e.z);pivot.rotation.y=e.face
  const walk=hero?e.move:(e.windup>0?0:1)
  const step=hero?t*12:e.step*4.4+phase
  const hover=kind==='lantern'||kind==='scribe'
  const attack=hero?e.anim>0?Math.sin(PI*(1-e.anim/.24)):0:e.windup>0?Math.sin(e.windup/e.windMax*PI):0
  const dash=e.dash>0
  const y=hover?.33+Math.sin(t*3+phase)*.157:.02+Math.abs(Math.sin(step))*.079*walk
  body.position.y=y
  body.rotation.x=dash?.51:attack?-.102*attack:.086*walk
  body.rotation.z=hover?Math.sin(t*2.1+phase)*.149:0
  for(let j=0;j<arms.length;j++){
    const s=j===0?-1:1
    arms[j].rotation.x=Math.sin(step)*s*.52*walk-(j===1?1.36:1.1)*attack+.02
    arms[j].rotation.y=attack*s*-.55
  }
  for(let j=0;j<legs.length;j++){
    const s=legs.length>2?(j===0||j===3?-1:1):(j===0?-1:1)
    legs[j].rotation.x=Math.sin(step)*s*.56*walk
  }
  if(rig.coat)rig.coat.rotation.x=.42+walk*.31+Math.sin(t*5+phase)*.097
  if(rig.halo)rig.halo.rotation.z=t*(hover?1.24:.46)
  if(rig.pages)rig.pages.rotation.y=t*(e.windup>0?3.45:1.46)
  for(let k=0;k<ribbons.length;k++)for(let i=0;i<ribbons[k].length;i++){
    const piece=ribbons[k][i]
    piece.rotation.x=Math.sin(t*7-i*1.08+k*1.05)*.235-(i===0?.18:0)+.012
    piece.rotation.y=Math.sin(t*4.2-i*.84)*.26+(i===0?(k===0?.54:-.17):0)
    piece.rotation.z=Math.cos(t*3-i*.66)*.264
  }
  if(hero){
    rig.ring.scale.setScalar(.971+Math.sin(t*3.8)*.042)
    rig.ring.material.color.setHex(e.ult>0||e.focus>0||e.boost>0?0xffe07a:0x9cffff)
    rig.aura.material.color.setHex(e.focus>0||e.boost>0?0xffb037:0x38e7ff)
    rig.shield.visible=e.shield>0
    rig.shield.rotation.y=t
    rig.aura.material.opacity=.71+.139*Math.sin(t*4)
    for(const mat of mats)mat.emissive.setHex(e.ult>0?0x775222:dash?0x498f9b:e.invuln>0&&Math.sin(t*30)>0?0x25454f:0x000000)
  }else{
    const h=e.born>0?Math.max(.03,1-e.born/.59):1
    pivot.scale.setScalar(rig.size*h)
    rig.shadow.visible=e.born<=0
    for(const mat of mats)mat.emissive.setHex(e.flash>.044?0xa57766:e.windup>0?0x67180c:e.slow>0?0x113c5a:e.angry?0x46101c:0)
  }
}
