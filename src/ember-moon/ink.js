import * as T from '../assets/vendor/three-spatial.module.js'
import {TAU} from './data.js'
export function randomSource(seed) {
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
export function surface(size,paint,linear=false){
  const c=document.createElement('canvas')
  c.width=c.height=size
  const ctx=c.getContext('2d')
  paint(ctx,size)
  const texture=new T.CanvasTexture(c)
  texture.colorSpace=linear?T.NoColorSpace:T.SRGBColorSpace
  texture.anisotropy=8
  return texture
}
export function softGlow(){
  return surface(128,(ctx,s)=>{
    const r=s/2,g=ctx.createRadialGradient(r,r,0,r,r,r)
    for(const [t,k] of [[0,1],[.09,.98],[.21,.62],[.44,.22],[.72,.05],[1,0]])g.addColorStop(t,'rgba(255,255,255,'+k+')')
    ctx.fillStyle=g;ctx.fillRect(0,0,s,s)
  })
}
export function blob(){
  return surface(128,(ctx,s)=>{
    const g=ctx.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#ffffff');g.addColorStop(.36,'#ffffffbb');g.addColorStop(.68,'#ffffff6a');g.addColorStop(1,'#ffffff00')
    ctx.fillStyle=g;ctx.fillRect(0,0,s,s)
  })
}
function noiseLayer(ctx,size,rand,alpha){
  const pic=ctx.getImageData(0,0,size,size), d=pic.data
  for(let i=0;i<d.length;i+=4){
    const u=(rand()+rand()-1)*alpha
    d[i]+=u;d[i+1]+=u;d[i+2]+=u
  }
  ctx.putImageData(pic,0,0)
}
export function stoneMap(theme,room,quality){
  return surface(quality==='high'?2048:1024,(c,s)=>{
    const rand=randomSource(room*341+21)
    c.fillStyle=theme.floor;c.fillRect(0,0,s,s)
    c.save();c.translate(s*.5,s*.5);c.scale(s/2048,s/2048)
    const arc=(r,col,lw=2,dash=[])=>{
      c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash);c.stroke();c.setLineDash([])
    }
    const line=(points,col,w,close=false,fill=false)=>{
      c.beginPath();c.moveTo(...points[0])
      for(const pair of points.slice(1))c.lineTo(...pair)
      if(close)c.closePath()
      if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
    }
    const rotate=(count,fn,angle=0)=>{
      c.save();c.rotate(angle)
      for(let i=0;i<count;i++){fn(i);c.rotate(TAU/count)}
      c.restore()
    }
    const gold=theme.vein, dark='#0a1d28', jade=theme.glow
    c.save()
    c.rotate((room===1?.07:room*.34))
    const tileSize=116
    for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){
      const x=i*tileSize+(j%2)*tileSize*.5,y=j*tileSize
      if(x*x+y*y>1210**2)continue
      const d=tileSize-.3
      c.fillStyle=dark+'bb';c.fillRect(x,y,d,d)
      const cut=1+rand()*6,edge=[[x+2,y+cut],[x+cut,y+2],[x+d-3,y+2],[x+d-2,y+d-4],[x+d-5,y+d-2],[x+cut,y+d-2],[x+2,y+d-cut]]
      line(edge,rand()>.35?theme.tile:theme.floor,0,true,true)
      const g=c.createLinearGradient(x,y,x+rand()*120,y+110)
      g.addColorStop(0,'rgba(235,239,207,'+(rand()*.096)+')')
      g.addColorStop(1,'rgba(5,22,22,'+(rand()*.18)+')')
      c.fillStyle=g;c.fillRect(x+2,y+2,d-4,d-4)
      line([[x+2,y+d-6],[x+2,y+4],[x+d-4,y+2]],'#cfeddd29',2)
      if(rand()<.28){
        let ax=x+rand()*100,ay=y+1
        const path=[[ax,ay]]
        for(let m=0;m<5;m++){ax+=rand()*32-17;ay+=rand()*19;path.push([ax,ay])}
        line(path,'#152e3e50',1+rand()*2)
      }
      if(rand()<.28){
        c.fillStyle='#bac78d14'
        for(let m=0;m<9;m++)c.fillRect(x+rand()*90,y+rand()*112,rand()*21,1+rand()*2)
      }
    }
    c.restore()
    for(let i=0;i<680;i++){
      const x=rand()*2200-1100,y=rand()*2200-1100,rad=rand()*125+13
      const g=c.createRadialGradient(x,y,0,x,y,rad)
      g.addColorStop(0,rand()>.52?'#0b232a1c':'#dee1b312');g.addColorStop(1,'#62828300')
      c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2)
    }
    c.save();c.globalAlpha=.84
    for(let i=0;i<6;i++)arc(954+i*11,dark+'c0',12)
    arc(888,dark+'88',27);arc(899,gold+'c0',3);arc(880,gold+'b0',3)
    arc(936,gold,4);arc(945,dark,5);arc(954,jade+'d8',6);arc(960,gold+'c0',3);arc(990,gold+'b0',3)
    arc(885,gold+'b8',3,[3,12]);arc(965,jade+'65',9,[7,10])
    arc(682,dark+'87',13);arc(686,gold+'99',2.8);arc(670,gold+'76',2.5)
    rotate(64,i=>{
      line([[-30,-914],[1,-925],[30,-914]],gold+'b2',2.8)
      if(i%2===0)line([[0,-911],[6,-918],[0,-925],[-6,-918]],gold,1,true,true)
    })
    rotate(16,i=>{
      c.save();c.translate(0,-764)
      if(i%2===0){
        line([[-54,1],[0,-86],[54,1],[0,84]],dark+'68',0,true,true)
        line([[-54,1],[0,-86],[54,1],[0,84]],gold+'a2',3.2,true)
        line([[-43,1],[0,-68],[43,1],[0,66]],gold+'7c',2.6,true)
        line([[0,-61],[7,-10],[27,0],[6,7],[0,56],[-6,7],[-27,0],[-7,-10]],gold+'c0',1,true,true)
      }else{
        for(let m=0;m<3;m++){
          if((i>>(m+1))&1){line([[-46,-19+m*20],[46,-19+m*20]],gold+'94',9)}
          else{line([[-46,-19+m*20],[-9,-19+m*20]],gold+'94',9);line([[9,-19+m*20],[46,-19+m*20]],gold+'94',9)}
        }
      }
      c.restore()
    })
    c.globalAlpha=.64
    const petals=[8,12,16,10,8,12][room-1]
    rotate(petals,()=>{
      c.beginPath()
      c.moveTo(0,-250);c.bezierCurveTo(138,-420,83,-526,0,-647)
      c.bezierCurveTo(-83,-526,-138,-420,0,-250);c.closePath()
      c.strokeStyle=gold+'98';c.lineWidth=3;c.stroke()
      line([[0,-490],[0,-641]],gold+'72',3)
      line([[-13,-556],[0,-607],[13,-556],[0,-535]],gold+'72',1,true,true)
    },room*.2)
    rotate(petals,()=>{
      c.beginPath();c.moveTo(0,-300);c.quadraticCurveTo(90,-450,0,-520);c.quadraticCurveTo(-90,-450,0,-300)
      c.strokeStyle=gold+'70';c.lineWidth=3;c.stroke()
    },room*.2+Math.PI/petals)
    c.globalAlpha=.8
    arc(319,dark+'7a',19)
    for(const r of [242,253,295,312,328])arc(r,gold+'c5',r===242?5:2.6)
    rotate(72,i=>line([[0,-295],[0,i%3?-280:-271]],gold+'b8',i%3?2:5))
    c.save();c.beginPath();c.arc(0,0,238,0,TAU);c.clip()
    c.fillStyle=dark+'7f';c.fillRect(-240,-240,480,480)
    c.rotate(room*.38)
    c.beginPath();c.arc(0,0,193,-1.13,4.07)
    c.bezierCurveTo(-24,-62,100,-80,80,-173)
    c.fillStyle=gold+'9a';c.fill()
    c.beginPath();c.arc(-4,-7,174,0,TAU);c.fillStyle=theme.floor;c.fill()
    rotate(8,i=>{
      line([[0,-75],[10,-16],[26,0],[12,11],[0,88],[-13,12],[-25,0],[-13,-13]],gold+'99',1,true,true)
    })
    c.restore();c.restore()
    for(let cluster=0;cluster<57;cluster++){
      const a=rand()*TAU,r=(.3+.71*Math.sqrt(rand()))*995,x=Math.cos(a)*r,y=Math.sin(a)*r
      for(let i=0;i<3+rand()*14;i++){
        c.save();c.translate(x+rand()*120-60,y+rand()*100-50);c.rotate(rand()*TAU)
        const l=2+rand()*5
        c.fillStyle=theme.leaves[(rand()*4)|0]+'bc'
        c.beginPath();c.ellipse(0,0,l,.43*l,0,0,TAU);c.fill();c.restore()
      }
    }
    const v=c.createRadialGradient(0,0,370,0,0,1024)
    v.addColorStop(0,'#03212a00');v.addColorStop(.79,'#031c2b16');v.addColorStop(1,'#02142057')
    c.fillStyle=v;c.fillRect(-1024,-1024,2048,2048)
    c.restore()
    noiseLayer(c,s,rand,16)
  })
}
export function runeMap(){
  return surface(512,(c,s)=>{
    c.translate(256,256);c.lineCap='round'
    c.strokeStyle='#fff';c.fillStyle='#fff'
    const ring=(r,w,pattern=[])=>{c.beginPath();c.arc(0,0,r,0,TAU);c.setLineDash(pattern);c.lineWidth=w;c.stroke();c.setLineDash([])}
    ring(246,3);ring(238,2);ring(226,7,[1.5,12]);ring(207,2);ring(161,3);ring(177,1.5)
    for(let i=0;i<12;i++){
      c.rotate(TAU/12)
      c.beginPath();c.moveTo(-14,-190);c.lineTo(0,-203);c.lineTo(14,-190);c.lineTo(0,-180);c.closePath();c.fill()
      c.beginPath();c.moveTo(0,-159);c.lineTo(-17,-96);c.lineTo(0,-26);c.lineTo(17,-96);c.closePath();c.lineWidth=2;c.stroke()
    }
    ring(32,4);ring(18,1.5)
  })
}
export function slashMap(){
  return surface(256,(c)=>{
    for(let i=0;i<44;i++){
      const t=i/44
      c.beginPath();c.arc(128,128,118-i*.85,-Math.PI*.92+t,Math.PI*.2-t*.9);c.lineWidth=2.6
      c.strokeStyle='rgba(255,255,255,'+((1-t)**4*.82)+')';c.stroke()
    }
  })
}
