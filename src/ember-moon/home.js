import {randomSource} from './ink.js'

export function makeBrush(){
  const seed=randomSource(9371),canvas=document.createElement('canvas')
  canvas.width=1000;canvas.height=230
  const c=canvas.getContext('2d')
  c.fillStyle='#fff'
  c.beginPath()
  c.moveTo(74,30)
  for(let i=0;i<=40;i++)c.lineTo(78+i*21.5,33-14*Math.sin(i*.06)+seed()*5)
  c.lineTo(953,68)
  c.lineTo(910,153)
  c.lineTo(927,184)
  for(let i=40;i>=0;i--)c.lineTo(73+i*21.38,193+Math.sin(i*.15)*8+seed()*5)
  c.lineTo(91,162)
  c.lineTo(67,134)
  c.closePath();c.fill()
  for(let i=0;i<1250;i++){
    const k=seed(),y=26+163*k
    const x0=27+53*seed()+31*(1-k)**2
    const x1=879+90*seed()+15*Math.sin(y/13)
    c.beginPath();c.moveTo(x0,y+seed()*9)
    c.quadraticCurveTo(602+seed()*90,y+1-k*10,x1,y-13+seed()*8)
    c.strokeStyle='rgba(255,255,255,'+(seed()*.93+.044)+')'
    c.lineWidth=.4+seed()*4.7
    c.stroke()
  }
  for(let i=0;i<138;i++){
    const x=seed()>.55?4+seed()*86:907+seed()*89
    const y=seed()*189+20
    c.fillStyle='rgba(255,255,255,'+seed()+')'
    c.beginPath();c.ellipse(x,y,seed()*7,seed()*2,-.1,0,Math.PI*2);c.fill()
  }
  c.globalCompositeOperation='destination-out'
  for(let i=0;i<1460;i++){
    const x=seed()*1000,edge=x<144||x>838
    c.fillStyle='rgba(0,0,0,'+((edge?.35:.19)*seed())+')'
    c.fillRect(x,seed()*211,seed()*(edge?52:22),.39+seed()*1.69)
  }
  document.documentElement.style.setProperty('--brush','url('+canvas.toDataURL()+')')
}
export class Breeze {
  constructor(element){
    this.el=element;this.c=element.getContext('2d')
    this.rng=randomSource(48)
    this.leaves=Array.from({length:21},()=>this.create(true))
    this.embers=Array.from({length:83},()=>this.create(false))
    this.resize()
  }
  create(leaf){
    const r=this.rng
    return {x:r()*1.36,y:r()*1.1,angle:r()*6,spin:.23+r()*1.34,speed:leaf?.022+r()*.052:.005+r()*.023,size:leaf?5+r()*11:.45+r()*1.42,alpha:.27+r()*.64,hue:r()}
  }
  resize(){
    const s=Math.min(1.6,window.devicePixelRatio||1)
    this.w=innerWidth;this.h=innerHeight
    this.el.width=Math.round(this.w*s);this.el.height=Math.round(this.h*s)
    this.c.setTransform(s,0,0,s,0,0)
  }
  draw(t,dt){
    const c=this.c,w=this.w,h=this.h
    c.clearRect(0,0,w,h)
    const scale=Math.min(w/1430,h/830)
    c.save()
    for(const p of this.leaves){
      p.x-=p.speed*dt;p.y+=dt*p.speed*.52
      if(p.x<-.05||p.y>1.07){p.x=.48+this.rng()*.8;p.y=-.04}
      const x=p.x*w+Math.sin(t*p.spin+p.angle)*33,y=p.y*h+Math.cos(t*p.spin*.82+p.angle)*14
      const s=scale*p.size
      c.save();c.translate(x,y);c.rotate(t*p.spin*.91+p.angle)
      c.scale(s*(.28+.81*Math.abs(Math.sin(t*.96+p.angle))),s)
      c.globalAlpha=p.alpha*(x<w*.41?.33:.79)
      c.fillStyle=p.hue>.79?'#ee5b23':p.hue>.45?'#c82510':'#951b13'
      c.beginPath();c.moveTo(0,.51);c.lineTo(-.6,.61);c.lineTo(-.37,.18);c.lineTo(-.98,-.24);c.lineTo(-.33,-.18);c.lineTo(-.46,-.73);c.lineTo(-.12,-.44);c.lineTo(0,-1.13);c.lineTo(.19,-.49);c.lineTo(.47,-.63);c.lineTo(.35,-.18);c.lineTo(1,-.27);c.lineTo(.35,.28);c.lineTo(.67,.5);c.lineTo(.054,.45);c.lineTo(-.07,.946);c.closePath();c.fill()
      c.restore()
    }
    c.globalCompositeOperation='lighter'
    for(const p of this.embers){
      p.x-=dt*p.speed*.42;p.y-=dt*p.speed
      if(p.y<-.05||p.x<-.04){p.y=1.02;p.x=this.rng()*1.08}
      const x=p.x*w+Math.sin(t*.77+p.angle)*12,y=p.y*h+Math.sin(t*.53+p.angle)*10
      const s=p.size*Math.max(.7,scale)
      c.globalAlpha=p.alpha*(.61+.34*Math.sin(t*p.spin+p.angle))*(x<w*.36?.69:1)
      c.fillStyle='#ffad54';c.shadowBlur=6*s;c.shadowColor='#ff6617'
      c.beginPath();c.ellipse(x,y,s*.57,s*1.45,p.angle*.16,0,Math.PI*2);c.fill()
    }
    c.restore()
  }
}
