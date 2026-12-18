import { Game, STEP } from './game.js'
import { backupLimit, writeBackup, readBackup, restoreBackup } from './backup.js'
import { stages, numbers, timeText, paths, clamp } from './data.js'
import { View } from './view.js'
import { UI } from './ui.js'
import { Sound } from './audio.js'
import { Breeze, makeBrush } from './home.js'

const $=q=>document.querySelector(q)
const app=$('#stage'),loader=$('#loading'),problem=$('#problem')
const safeStorage=()=>{try{return window.localStorage}catch{return null}}
const game=new Game({storage:safeStorage()})
const sound=new Sound(game.settings)
const breeze=new Breeze($('#wind'))
const ui=new UI(game)
const keys=new Set()
let view,loading=false,stamp=performance.now(),accum=0,renderNow=true,menuFrame=0,wasPlaying=false
let input={x:0,z:0,dash:false,ult:false,skill:false},touch=null
const touchUI=$('#touchRing')
makeBrush()

function resetInput(){
  keys.clear()
  input={x:0,z:0,dash:false,ult:false,skill:false}
  touch=null
  touchUI.classList.remove('show')
}
function event(name,d){
  switch(name){
    case 'state':
      if(!game.playing){
        if(['upgrade','relic','route'].includes(d.state)){
          input.dash=false;input.ult=false;input.skill=false
        }else resetInput()
      }
      ui.pop=''
      ui.render()
      if(d.state==='home'){view?.clear();ui.menuIndex=0;ui.setMenu(0)}
      renderNow=true
      return
    case 'room':{
      const r=game.run
      view.room(r)
      if(!d.resume){
        ui.banner(stages[r.room-1],r.bossRoom?'第'+numbers[r.room]+'关 · 镇守之战':'第'+numbers[r.room]+'关')
        if(r.path)ui.toast(paths[r.path].name+'道 · '+paths[r.path].effect)
      }
      renderNow=true
      return
    }
    case 'banner':ui.banner(d.title,d.sub);return
    case 'toast':ui.toast(d.text);return
    case 'sound':sound.play(d.name);return
    case 'target':sound.play('click');return
    case 'skill':sound.play(d.name==='sun'?'burst':d.name==='mist'?'chain':'dash');return
    case 'perfect':sound.play('ready');view?.event(name,d);return
  }
  view?.event(name,d)
  if(name==='pickup')sound.play(d.kind==='xp'?'xp':'choose')
  else if(['hit','kill','hurt','dash','ult','zone','burst'].includes(name))sound.play(name)
}
game.onEvent=event

function showProblem(message){
  $('#problemText').textContent=message
  problem.hidden=false
}
function launch(resume=false){
  if(loading)return
  loading=true;loader.hidden=false
  ui.pop='';resetInput()
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    try{
      view??=new View($('#world'),$('#overlay'),game.settings)
      ui.helpDismissed=false
      if(resume&&game.savedRun)game.continueRun()
      else game.start()
      view.render(game.run,0)
      sound.play('start')
    }catch(e){
      console.error(e)
      if(game.run)game.home()
      showProblem('请使用支持 WebGL 2 的 Chrome 或 Edge 浏览器，并启用图形加速。若已开启，请刷新后重试。')
    }finally{
      stamp=performance.now();accum=0;loading=false;loader.hidden=true
    }
  }))
}
function closePanel(){
  if(ui.pop==='import')openBackup()
  else if(ui.pop==='backup')ui.open('settings')
  else if(ui.pop)ui.close()
  else if(game.state==='paused')game.resume()
  else if(game.over)game.home()
}
function openBackup(message=''){
  ui.backupPreview=null
  ui.backupStatus=message
  ui.open('backup')
}
function exportFile(){
  const url=URL.createObjectURL(new Blob([writeBackup(game)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url
  a.download='烬月行-存档-'+new Date().toISOString().replace(/[:.]/g,'-').slice(0,19)+'.json'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
  openBackup('已请求下载，请在浏览器的下载列表中查看。')
}
async function previewFile(input){
  const f=input.files[0]
  if(!f||game.state!=='home'||ui.pop!=='backup')return
  try{
    if(f.size>backupLimit)throw Error('file size')
    const text=await f.text()
    if(!input.isConnected||ui.pop!=='backup')return
    ui.backupPreview={...readBackup(text),text}
    ui.backupStatus=''
    ui.open('import')
  }catch{
    if(input.isConnected)openBackup('无法读取这份存档，请选择《烬月行》导出的完整文件。')
  }
}
function setMode(key){
  game.profile.mode=key;game.save();ui.render()
}
function applySetting(){
  game.save();sound.apply()
}
function mute(){
  game.settings.mute=!game.settings.mute
  applySetting()
  ui.tools()
  if(ui.pop==='settings')ui.render()
}
async function full(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()
  }catch{ui.toast('当前浏览器暂不支持全屏')}
}
function action(a,key,choice){
  if(loading)return
  sound.unlock()
  if(a!=='mute')sound.play('click')
  if(!problem.hidden&&a!=='dismiss')return
  switch(a){
    case 'start':if(game.savedRun)ui.open('confirm');else launch();break
    case 'continue':launch(true);break
    case 'restart':launch();break
    case 'pause':game.pause();break
    case 'resume':game.resume();break
    case 'mute':mute();break
    case 'full':full();break
    case 'settings':ui.open('settings');break
    case 'backup':openBackup();break
    case 'export':exportFile();break
    case 'import':if(game.state==='home')$('#saveFile')?.click();break
    case 'restore':
      if(ui.backupPreview&&game.state==='home'){
        restoreBackup(game,ui.backupPreview.text)
        ui.menuIndex=0
        openBackup(game.canSave?'导入成功，返回主菜单即可游玩。':'导入成功。浏览器未允许存档，进度仅本次有效。')
      }
      break
    case 'legacy':ui.open('legacy');break
    case 'journal':ui.open('journal','arts');break
    case 'guide':ui.open('journal','guide');break
    case 'loadout':ui.open('loadout');break
    case 'tab':ui.open('journal',key);break
    case 'toggle':game.settings[key]=!game.settings[key];applySetting();ui.render();break
    case 'quality':
      game.settings.quality=key;applySetting()
      if(view&&game.run){view.room(game.run);view.render(game.run,0)}
      ui.render();break
    case 'buy':if(game.buy(key))ui.render();break
    case 'stance':game.profile.stance=key;game.save();ui.render();break
    case 'mode':setMode(key);break
    case 'choose':game.choose(Number(choice));break
    case 'roll':game.reroll();break
    case 'home':game.home();break
    case 'close':closePanel();break
    case 'dismiss':problem.hidden=true;break
  }
}

function joystick(x,z){
  if(!touch)return
  const dx=x-touch.x,dz=z-touch.z,d=Math.max(.001,Math.hypot(dx,dz)),radius=Math.min(51,innerHeight*.098)
  const l=Math.min(d,radius)
  if(d>9)touch.moved=true
  touch.dx=d<8?0:dx/d;touch.dz=d<8?0:dz/d
  touchUI.firstElementChild.style.transform=`translate(calc(-50% + ${l*dx/d}px),calc(-50% + ${l*dz/d}px))`
}
function readKeys(){
  const x=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
  const z=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))
  input.x=x||touch?.dx||0;input.z=z||touch?.dz||0
  return input
}
function useSkill(skill){
  if(!game.playing)return
  ui.helpDismissed=true
  if(skill==='dash')input.dash=true
  if(skill==='skill')input.skill=true
  if(skill==='ult'){
    input.ult=true
    if(game.p.energy<100)ui.toast('剑意未满 · '+Math.floor(game.p.energy)+'%')
  }
}
app.addEventListener('pointerdown',e=>{
  sound.unlock()
  if(!game.playing)return
  const skill=e.target.closest('[data-skill]')
  if(skill){
    useSkill(skill.dataset.skill)
    e.preventDefault()
    return
  }
  if(e.target.closest('button')||e.target.closest('#modal'))return
  if(e.pointerType==='mouse'&&e.button===2){useSkill('dash');return}
  if(touch||e.pointerType!=='mouse'&&e.clientX>innerWidth*.72){
    const target=view.pickEnemy(game.run,e.clientX,e.clientY)
    if(target)game.lock(target.id)
    return
  }
  if(e.pointerType==='mouse'&&e.button!==0)return
  e.preventDefault()
  touch={id:e.pointerId,x:e.clientX,z:e.clientY,dx:0,dz:0,moved:false,started:performance.now()}
  touchUI.style.left=e.clientX+'px';touchUI.style.top=e.clientY+'px'
  touchUI.classList.add('show')
  app.setPointerCapture(e.pointerId)
  joystick(e.clientX,e.clientY)
})
app.addEventListener('pointermove',e=>{
  if(touch?.id===e.pointerId)joystick(e.clientX,e.clientY)
})
for(const name of ['pointerup','pointercancel','lostpointercapture'])app.addEventListener(name,e=>{
  if(touch?.id!==e.pointerId)return
  if(name==='pointerup'&&game.playing&&!touch.moved&&performance.now()-touch.started<400){
    const target=view.pickEnemy(game.run,e.clientX,e.clientY)
    if(target||game.run.lockId)game.lock(target?.id||0)
  }
  touch=null;touchUI.classList.remove('show')
})
app.addEventListener('contextmenu',e=>e.preventDefault())
app.addEventListener('pointerover',e=>{
  const b=e.target.closest('button')
  if(!b||b.contains(e.relatedTarget)||e.pointerType==='touch'||b.disabled)return
  if(b.dataset.menu!==undefined&&!ui.pop)ui.setMenu(+b.dataset.menu)
  if(b.dataset.choice!==undefined)ui.setChoice(+b.dataset.choice)
  if(!game.playing)sound.play('hover')
})
app.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]')
  if(b&&!b.disabled)action(b.dataset.action,b.dataset.key,b.dataset.choice)
  if(e.target===$('#modal')&&ui.pop)closePanel()
})
app.addEventListener('input',e=>{
  const k=e.target.dataset.setting
  if(k){
    game.settings[k]=+e.target.value
    e.target.nextElementSibling.textContent=e.target.value
    applySetting()
  }
})
app.addEventListener('change',e=>{
  if(e.target.id==='saveFile')previewFile(e.target)
  if(e.target.dataset.setting)sound.play('choose')
})
function menuAction(){
  const b=$('[data-menu].current')
  if(b)action(b.dataset.action)
}
addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.target.closest?.('strgo-navigation, a')||e.ctrlKey||e.altKey||e.metaKey||loading)return
  sound.unlock()
  const code=e.code,key=e.key
  if(!problem.hidden){
    if(key==='Escape'||key==='Enter')problem.hidden=true
    return
  }
  if(code==='KeyM'&&!e.repeat){mute();return}
  if(code==='KeyF'&&!e.repeat){full();return}
  if(code==='Escape'||code==='KeyP'){
    e.preventDefault()
    if(e.repeat)return
    if(game.playing)game.pause()
    else if(game.state==='home'&&!ui.pop)return
    else closePanel()
    return
  }
  if(e.target instanceof HTMLInputElement)return
  if(ui.pop){
    if(code==='KeyH'&&ui.pop==='journal'&&ui.tab==='guide')ui.close()
    else if(code==='Enter'&&ui.pop==='confirm'&&e.target.tagName!=='BUTTON')action('restart')
    return
  }
  if(key==='Tab')return
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(code)){
    if((key==='Enter'||code==='Space')&&e.target.tagName==='BUTTON'&&!game.playing&&e.target.matches(':focus-visible'))return
    e.preventDefault()
  }
  if(game.playing){
    keys.add(code)
    if(e.repeat)return
    if(code==='Space'||code==='ShiftLeft')useSkill('dash')
    if(code==='KeyQ')useSkill('ult')
    if(code==='KeyE')useSkill('skill')
    if(code==='KeyT')game.cycleLock()
    if(code==='KeyH'){game.pause();ui.open('journal','guide')}
    return
  }
  if(e.repeat)return
  if(game.state==='home'){
    if(code==='Home')ui.setMenu(0)
    else if(code==='End')ui.setMenu(-1)
    else if(code==='ArrowUp'||code==='KeyW')ui.setMenu(ui.menuIndex-1)
    else if(code==='ArrowDown'||code==='KeyS')ui.setMenu(ui.menuIndex+1)
    else if(code==='Enter'||code==='Space')menuAction()
    else if(code==='KeyH')ui.open('journal','guide')
    else if(code==='KeyC')ui.open('loadout')
    return
  }
  if(game.state==='upgrade'||game.state==='route'||game.state==='relic'){
    if(code==='KeyR'&&game.state==='upgrade')game.reroll()
    if(/^(Digit|Numpad)[123]$/.test(code))game.choose(Number(code.slice(-1))-1)
    if(code==='ArrowLeft'||code==='KeyA')ui.setChoice(ui.selectIndex-1)
    if(code==='ArrowRight'||code==='KeyD')ui.setChoice(ui.selectIndex+1)
    if(code==='Enter')game.choose(ui.selectIndex)
    return
  }
  if(game.state==='paused'&&code==='Enter')game.resume()
  else if(game.over&&code==='Enter')launch()
})
addEventListener('keyup',e=>keys.delete(e.code))
function blur(){
  resetInput()
  if(game.playing)game.pause()
  else game.save()
}
addEventListener('blur',blur)
addEventListener('pagehide',blur)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){blur();sound.ctx?.suspend().catch(()=>{})}
  else{stamp=performance.now();sound.ctx?.resume().catch(()=>{})}
})
document.addEventListener('fullscreenchange',()=>{
  ui.tools()
  if(!document.fullscreenElement&&game.playing)game.pause()
})
addEventListener('resize',()=>{
  breeze.resize()
  view?.resize()
  renderNow=true
})
$('#world').addEventListener('webglcontextlost',e=>{
  e.preventDefault();blur();showProblem('图形设备暂时不可用。请稍候，或刷新页面后选择继续试炼。')
})
$('#world').addEventListener('webglcontextrestored',()=>{
  problem.hidden=true;renderNow=true
})
function frame(now){
  requestAnimationFrame(frame)
  const delta=clamp((now-stamp)*.001,0,.099)
  stamp=now
  if(loading||document.hidden)return
  sound.update(game.playing,!!game.run?.bossRoom&&game.playing)
  if(game.state==='home'){
    if(now-menuFrame>=1000/35){
      const dt=clamp((now-menuFrame)*.001,0,.1)
      menuFrame=now;breeze.draw(now*.001,dt)
    }
    return
  }
  if(!game.run||!view)return
  const running=game.playing
  let elapsed=0
  if(running){
    accum+=delta
    while(accum>=STEP&&game.playing){
      game.step(STEP,readKeys())
      input.dash=false;input.ult=false;input.skill=false
      accum-=STEP;elapsed+=STEP
    }
  }else accum=0
  if(renderNow||running||wasPlaying){
    view.render(game.run,elapsed)
    ui.updateHUD()
    renderNow=false
  }
  wasPlaying=running
}
requestAnimationFrame(frame)
