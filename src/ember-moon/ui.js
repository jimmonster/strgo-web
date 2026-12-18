import { arts, relics, paths, stages, numbers, legacy, stances, combos, activeCombos, enemyTypes, timeText, costOf, clamp } from './data.js'
import { icon, flourish, divider } from './icons.js'
const $=q=>document.querySelector(q)
const num=n=>numbers[n]||n
const modeNames={easy:'游历',normal:'侠客',hard:'炼狱'}
const modes={easy:'敌人气血与伤害降低，结算灵烬 ×0.8。',normal:'标准强度，适合熟悉闪避与剑诀搭配。',hard:'敌人更快、更强，结算灵烬 ×1.5。'}
const kbd=key=>`<kbd>${key}</kbd>`
const deco=(txt,cls='')=>`<div class="deco ${cls}">${flourish}<span>${txt}</span>${flourish}</div>`
const tool=(action,i,label)=>`<button class="tool" aria-label="${label}" title="${label}" data-action="${action}">${icon(i)}</button>`
const btn=(action,text,main=false,i='')=>`<button class="flatBtn ${main?'primary':''}" data-action="${action}">${i?icon(i):''}<span>${text}</span></button>`
const progress=(value,max)=>`<div class="pips">${Array.from({length:max},(_,j)=>`<i class="${j<value?'full':''}"></i>`).join('')}</div>`
const dust=n=>`<span class="dust">${icon('flame')} ${n}</span>`
const statsRow=arr=>`<div class="statsRow">${arr.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>`
const relicArt=k=>`<span aria-hidden="true" class="relicArt relic-${Object.keys(relics).indexOf(k)}"></span>`
const medallion=(i,hue='gold')=>`<div class="medallion ${hue}"><div class="seal">${icon(i)}</div></div>`
const setText=(el,t)=>{if(el.textContent!==String(t))el.textContent=t}
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const hint=()=>matchMedia('(pointer:coarse)').matches
const cardText=(artsOwned,k)=>{
  const active=combos.find(c=>c.need.includes(k)&&c.need.some(j=>j!==k&&artsOwned[j]))
  return active?`<div class="synergy">${icon('bolt')}${active.need.every(j=>artsOwned[j])?'已合璧':'可合璧'} · ${active.name}<small>${active.desc}</small></div>`:''
}

export class UI{
  constructor(game){
    this.game=game
    this.pop=''
    this.tab='guide'
    this.backupPreview=null
    this.backupStatus=''
    this.menuIndex=0
    this.selectIndex=0
    this.hud=$('#hud')
    this.modal=$('#modal')
    this.lastArts=''
    this.showUntil=0
    this.bannerUntil=0
    this.helpDismissed=false
    $('.english').innerHTML=deco('EMBER MOON')
    $('#quickHelp').innerHTML=icon('keys')+'<span>操作指南</span>'+kbd('H')
    this.setupHUD()
    this.render()
  }
  renderHome(){
    const g=this.game,s=g.savedRun,p=g.profile
    const entries=[s?['continue','继续试炼','blade']:['start','开始试炼','blade']]
    if(s)entries.push(['start','重新启程','reset'])
    entries.push(['legacy','剑心修行','lotus'],['journal','江湖图鉴','book'],['settings','游戏设置','gear'])
    this.menuIndex=clamp(this.menuIndex,0,entries.length-1)
    const nav=$('#homeMenu')
    nav.innerHTML=entries.map(([action,label,i],idx)=>`<button class="menuEntry ${idx===0?'first':''} ${idx===this.menuIndex?'current':''}" data-menu="${idx}" data-action="${action}"><span class="menuDecor"></span><span class="menuContent">${icon(i)}<span>${label}</span></span><span class="tail">◆</span></button>`).join('')
    nav.classList.toggle('resume',!!s)
    this.tools()
    $('#footHelp').innerHTML=`<button class="link stanceLink" data-action="loadout">${icon(stances[p.stance].icon)}<span>${stances[p.stance].name}</span><span class="dot">/</span><span>${modeNames[p.mode]}</span>${icon('next')}</button>${s?`<span class="homeSave">已存档 · 第${num(s.room)}关</span>`:''}`
    if(!g.canSave)$('#footHelp').insertAdjacentHTML('beforeend','<span class="homeSave">存档仅本次有效</span>')
  }
  tools(){
    const s=this.game.settings
    const fs=!!document.fullscreenElement
    const full=document.fullscreenEnabled?tool('full',fs?'shrink':'full',fs?'退出全屏 · F':'全屏 · F'):''
    $('#homeTools').innerHTML=tool('mute',s.mute?'muted':'volume',s.mute?'开启声音 · M':'静音 · M')+full
    const box=$('#hudTools')
    if(box)box.innerHTML=tool('pause','pause','暂停 · Esc')
  }
  setMenu(n){
    const items=Array.from(document.querySelectorAll('[data-menu]'))
    if(items.length===0)return
    this.menuIndex=(n+items.length)%items.length
    items.forEach((e,i)=>e.classList.toggle('current',i===this.menuIndex))
  }
  setChoice(n){
    const items=Array.from(document.querySelectorAll('[data-choice]'))
    if(!items.length)return
    this.selectIndex=(n+items.length)%items.length
    items.forEach((e,i)=>e.classList.toggle('selected',i===this.selectIndex))
  }
  open(pop,tab){
    this.pop=pop
    if(tab)this.tab=tab
    this.render()
  }
  close(){this.pop='';this.render()}
  render(){
    const g=this.game,s=g.state
    document.body.classList.toggle('home',s==='home')
    document.body.classList.toggle('battle',s!=='home')
    document.body.classList.toggle('playing',g.playing)
    document.body.classList.toggle('isTouch',hint())
    document.body.dataset.state=s
    this.hud.hidden=s==='home'
    $('#title').inert=s!=='home'||!!this.pop
    this.hud.inert=!g.playing
    this.modal.innerHTML=''
    this.modal.hidden=true
    if(s==='home')this.renderHome()
    else if(g.run)this.updateHUD(true)
    if(this.pop==='settings')this.settings()
    else if(this.pop==='backup'||this.pop==='import')this.backupPage()
    else if(this.pop==='legacy')this.legacyPage()
    else if(this.pop==='journal')this.journal()
    else if(this.pop==='loadout')this.loadout()
    else if(this.pop==='confirm')this.confirm()
    else if(s==='upgrade')this.upgradePage()
    else if(s==='relic')this.relicPage()
    else if(s==='route')this.routePage()
    else if(s==='paused')this.pausePage()
    else if(g.over)this.resultPage()
    if(this.modal.hidden){
      $('#banner').hidden=!g.playing||this.bannerUntil<performance.now()
    }else $('#banner').hidden=true
    $('#toast').hidden=!g.playing||this.showUntil<performance.now()
    if(!this.modal.hidden){
      this.modal.scrollTop=0
      this.modal.focus({preventScroll:true})
    }
  }
  panel(title,kicker,body,opts={}){
    this.modal.hidden=false
    this.modal.setAttribute('tabindex','-1')
    this.modal.innerHTML=`<section aria-modal="true" role="dialog" aria-label="${title}" class="panel ${opts.cls||''}">
      <div class="corners"></div>${opts.fixed?'':tool('close','cross','返回 · Esc')}
      <header class="panelHead">${deco(kicker)}<h2>${title}</h2>${opts.line===false?'':divider}</header>
      ${body}
    </section>`
  }
  setupHUD(){
    this.hud.innerHTML=`<div class="topFade"></div>
      <div class="playerStats">
        <div class="lv"><span>境</span><b id="lv">1</b></div>
        <div class="meters">
          <div class="lifeText"><span id="stanceName">青冥</span><span id="hpText"></span></div>
          <div class="track hp"><i id="lifeFill"></i></div>
          <div class="track xp"><i id="xpFill"></i></div>
          <div class="buffText"><span id="xpText"></span><span id="shieldText"></span></div>
        </div>
      </div>
      <div class="roomStats"><div class="topTitle" id="roomTitle"></div><div id="roomDetail"></div>
        <div id="bossBar" hidden><div id="bossName"></div><div class="track boss"><i id="bossFill"></i></div></div>
      </div>
      <div class="rightStats"><div class="runStats"><span>${icon('skull')}<b id="kills"></b></span><span>${icon('time')}<b id="timer"></b></span></div><div id="hudTools"></div></div>
      <div id="combatArts"></div><div id="statusEffects"></div><div class="chain" id="combo"></div>
      <div id="beginTip"></div>
      <div id="touchRing"><b></b></div>
      <div class="skills">
        <button class="skill dash" data-skill="dash" aria-label="踏风闪避">
          <div class="dial"><i></i>${icon('wind')}<b id="dashVal"></b></div>
          <div class="skillLabel">${kbd('空格')}<span>闪避</span></div>
        </button>
        <button class="skill special" data-skill="skill" aria-label="流派绝技">
          <div class="dial"><i></i><span class="specialIcon" id="skillIcon"></span><b id="skillVal"></b></div>
          <div class="skillLabel">${kbd('E')}<span id="skillName"></span></div>
        </button>
        <button class="skill ult" data-skill="ult" aria-label="万剑归宗">
          <div class="dial"><i></i>${icon('rain')}<b id="ultVal"></b></div>
          <div class="skillLabel">${kbd('Q')}<span>万剑归宗</span></div>
        </button>
      </div>`
    this.el=Object.fromEntries([...this.hud.querySelectorAll('[id]')].map(e=>[e.id,e]))
    this.el.ultBtn=$('.skill.ult');this.el.dashBtn=$('.skill.dash');this.el.skillBtn=$('.skill.special')
    this.tools()
  }
  updateHUD(force=false){
    const g=this.game,r=g.run,p=r.p,e=this.el
    if(force){
      const txt=`第${num(r.room)}关<span class="sep"> · </span>${stages[r.room-1]}`
      e.roomTitle.innerHTML=deco(txt)
      const cls=stances[r.stance]
      e.stanceName.textContent=cls.name+' · '+modeNames[r.mode]
      e.skillIcon.innerHTML=icon(cls.icon)
      e.skillName.textContent=cls.skill
      e.skillBtn.className='skill special '+cls.hue
      e.skillBtn.title=cls.skill+' · '+cls.skillDesc
      e.skillBtn.setAttribute('aria-label',e.skillBtn.title)
      e.beginTip.innerHTML=hint()?'左侧拖动移动，右侧轻触施放招式':`${kbd('W A S D')} 移动 <em>·</em> ${kbd('空格')} 闪避 <em>·</em> ${kbd('E')} 绝技 <em>·</em> ${kbd('Q')} 剑阵 <em>·</em> 自动御剑`
    }
    setText(e.lv,p.level)
    setText(e.hpText,Math.ceil(p.hp)+' / '+p.max)
    setText(e.xpText,'修为 '+Math.floor(p.xp)+' / '+p.need)
    setText(e.shieldText,p.shield>0?'护盾 '+p.shield:'')
    e.lifeFill.style.transform='scaleX('+clamp(p.hp/p.max,0,1)+')'
    e.lifeFill.parentElement.classList.toggle('low',p.hp/p.max<.28)
    e.xpFill.style.transform='scaleX('+clamp(p.xp/p.need,0,1)+')'
    setText(e.kills,r.kills);setText(e.timer,timeText(r.time))
    setText(e.roomDetail,r.bossRoom?(r.cleared?'镇守已破':'镇守之战'):`第 ${r.wave} / 3 波　·　${r.roomKills} / ${r.goal}`)
    const boss=g.boss
    e.bossBar.hidden=!boss
    if(boss){
      setText(e.bossName,enemyTypes[boss.kind].name+'　'+Math.ceil(100*boss.hp/boss.max)+'%')
      e.bossFill.style.transform='scaleX('+Math.max(0,boss.hp/boss.max)+')'
    }
    const cd=g.stats().cooldown,dashP=1-clamp(p.dashCD/cd,0,1)
    e.dashBtn.style.setProperty('--charge',Math.round(dashP*360)+'deg')
    e.dashBtn.classList.toggle('ready',p.dashCD<=0)
    setText(e.dashVal,p.dashCD>0?p.dashCD.toFixed(1):'')
    e.skillBtn.style.setProperty('--charge',Math.round((1-clamp(p.skillCD/stances[r.stance].cd,0,1))*360)+'deg')
    e.skillBtn.classList.toggle('ready',p.skillCD<=0)
    setText(e.skillVal,p.skillCD>0?p.skillCD.toFixed(1):'')
    e.ultBtn.style.setProperty('--charge',Math.round(p.energy*3.6)+'deg')
    e.ultBtn.classList.toggle('ready',p.energy>=100)
    setText(e.ultVal,p.energy>=100?'':Math.floor(p.energy)+'%')
    const showCombo=r.combo>=4&&r.comboTTL>0
    e.combo.hidden=!showCombo
    if(showCombo){
      setText(e.combo,r.combo+' 连斩')
      e.combo.style.opacity=clamp(r.comboTTL*2,0,1)
    }
    const states=[]
    if(p.chill>0)states.push('霜寒 · 减速')
    if(p.focus>0)states.push('剑伤 +30%　'+Math.ceil(p.focus)+'s')
    if(p.boost>0)states.push('星辉 · 急速　'+Math.ceil(p.boost)+'s')
    if(r.path==='blood'&&!r.cleared)states.push('修罗 · 敌伤 +30%')
    setText(e.statusEffects,states.join('　'))
    e.statusEffects.hidden=!states.length
    const visible=!this.helpDismissed&&r.time<8.5&&r.room===1&&g.playing
    e.beginTip.hidden=!visible
    const key=JSON.stringify(p.arts)+r.relic+!!r.spent
    if(force||this.lastArts!==key){
      e.combatArts.innerHTML=(r.relic?`<span class="tinyArt relicIcon ${relics[r.relic].hue} ${r.spent?'spent':''}" title="${relics[r.relic].name} · ${r.spent?'已消耗':relics[r.relic].desc}">${relicArt(r.relic)}</span>`:'')+Object.entries(p.arts).map(([k,n])=>`<span class="tinyArt ${arts[k].hue}" title="${arts[k].name} · ${num(n)}重">${icon(arts[k].icon)}<b>${n}</b></span>`).join('')
      this.lastArts=key
    }
    if(performance.now()>this.showUntil)$('#toast').hidden=true
    if(performance.now()>this.bannerUntil)$('#banner').hidden=true
  }
  toast(text){
    const n=$('#toast');n.hidden=false
    n.textContent=text
    n.getAnimations().forEach(a=>a.cancel())
    n.animate([{opacity:0,transform:'translate(-50%,10px)'},{opacity:1,offset:.14},{opacity:1,offset:.76},{opacity:0,transform:'translate(-50%,-9px)'}],{duration:2290,fill:'both'})
    this.showUntil=performance.now()+2300
  }
  banner(title,sub){
    const n=$('#banner');n.hidden=false
    n.innerHTML=`<b>${title}</b>${deco(sub)}`
    n.getAnimations().forEach(a=>a.cancel())
    n.animate([{opacity:0,transform:'translate(-50%,7px) scale(.9)'},{opacity:1,offset:.15,transform:'translate(-50%,0) scale(1)'},{opacity:1,offset:.64},{opacity:0,transform:'translate(-50%,-17px) scale(1.04)'}],{duration:1930,fill:'both'})
    this.bannerUntil=performance.now()+1930
  }
  settings(){
    const s=this.game.settings
    const toggle=(k,l)=>`<div class="setLine"><span>${l}</span><button role="switch" aria-label="${l}" aria-checked="${s[k]}" class="toggle" data-action="toggle" data-key="${k}"><i></i></button></div>`
    const slider=(k,l)=>`<label class="setLine"><span>${l}</span><input type="range" aria-label="${l}" min="0" max="100" value="${s[k]}" data-setting="${k}"><em>${s[k]}</em></label>`
    this.panel('游戏设置','设 定',`<div class="settingsList">
      ${slider('music','音乐音量')}${slider('sound','音效音量')}${toggle('mute','全部静音')}
      <div class="setLine"><span>画面品质</span><div class="segments">${['low','high'].map((k,i)=>`<button class="${s.quality===k?'on':''}" data-action="quality" data-key="${k}">${i?'精致':'流畅'}</button>`).join('')}</div></div>
      ${toggle('shake','受击震动')}${toggle('hits','伤害数字')}${toggle('contrast','强化危险提示')}${toggle('auto','自动施放万剑归宗')}
    </div><div class="panelActions">${btn('backup','管理存档',false,'scroll')}${btn('close','完成',true)}</div>`,{cls:'settingsPanel small'})
  }
  backupPage(){
    const g=this.game,preview=this.backupPreview,confirm=this.pop==='import'&&!!preview
    const p=confirm?preview.profile:g.profile,r=confirm?preview.run:g.savedRun
    const summary=r?'第'+num(r.room)+'关 · '+stages[r.room-1]+'　'+stances[r.stance].name+' · 境 '+r.p.level:'暂无进行中的试炼'
    const buttons=confirm?
      btn('backup','取消')+btn('restore','确认导入',true):
      btn('export','导出存档',true)+(g.state==='home'?btn('import','导入存档'):'')
    const info=confirm?'导入后会覆盖本机的战绩、修行和试炼进度。画质、音量等设置保持不变。':
      g.state==='home'?'导出的文件包含战绩、修行和当前试炼。更换浏览器或移动游戏前，请先导出。':'可在这里备份当前进度。要导入存档，请先保存并返回主菜单。'
    this.panel(confirm?'确认导入':'管理存档',confirm?'存 档 预 览':'本 机 存 档',`
      ${statsRow([['试炼',p.runs],['通关',p.wins],['斩妖',p.kills],['灵烬',p.dust]])}
      <p class="centerCopy">${summary}</p><p class="note">${info}</p>
      <div class="panelActions">${buttons}</div>
      <p id="saveMessage" role="status" class="note" ${this.backupStatus?'':'hidden'}>${escapeHtml(this.backupStatus)}</p>
      <input type="file" id="saveFile" accept=".json,application/json" hidden>`,{cls:'backupPanel small'})
  }
  legacyPage(){
    const p=this.game.profile
    this.panel('剑心修行','轮 回',`<div class="legacyTop"><span>消耗灵烬永久强化，下一轮生效。</span><div>持有 ${dust(p.dust)}</div></div>
      <div class="legacyGrid">${Object.entries(legacy).map(([key,l])=>{
        const rank=p.legacy[key]||0,cost=costOf(key,rank),max=rank>=l.max
        return `<article class="legacyItem"><div class="legacyHead">${icon(l.icon)}<h3>${l.name}</h3>${progress(rank,l.max)}</div>
        <p>${l.desc}</p>
        <button class="buyBtn" data-action="buy" data-key="${key}" ${max||cost>p.dust?'disabled':''}>${max?'已圆满':`修行 ${dust(cost)}`}</button></article>`
      }).join('')}</div>
      <footer class="panelActions">${btn('close','返回',false,'back')}</footer>`,{cls:'legacyPanel'})
  }
  loadout(){
    const p=this.game.profile
    this.panel('启程准备','剑 心',`<div class="stanceGrid">${Object.entries(stances).map(([key,a])=>`<button class="stanceOption ${a.hue} ${p.stance===key?'picked':''}" data-action="stance" data-key="${key}">${medallion(a.icon,a.hue)}<h3>${a.name}</h3><p>${a.desc}</p><div class="stanceSkill"><strong>${a.skill} · ${a.cd} 秒</strong>${a.skillDesc}</div>${p.stance===key?icon('check','check'):''}</button>`).join('')}</div>
      <div class="modeSelect"><div class="segments">${Object.entries(modeNames).map(([key,name])=>`<button class="${p.mode===key?'on':''}" data-action="mode" data-key="${key}">${name}</button>`).join('')}</div><p>${modes[p.mode]}</p></div>
      ${this.game.savedRun?'<p class="note">改动只会在新一轮试炼中生效。</p>':''}
      <footer class="panelActions">${btn('close','确定',true)}</footer>`,{cls:'loadoutPanel'})
  }
  confirm(){
    this.panel('重新启程','新 的 试 炼',`<p class="centerCopy">当前进度会被新一轮试炼覆盖，本轮尚未结算的灵烬将丢失。</p><div class="panelActions">${btn('close','取消')}${btn('restart','重新开始',true)}</div>`,{cls:'small'})
  }
  guide(){
    const line=(keys,title,text)=>`<div class="guideLine"><div>${keys.map(kbd).join(' ')}</div><strong>${title}</strong><p>${text}</p></div>`
    return `<section class="guide">
      <p class="guideStory">踏过六处秘境，在蚀月巅击败蚀月尊者。每一轮都会遇到不同的剑诀和岔路。</p>
      ${line(['WASD','方向键'],'移动','自动攻击射程内的敌人，走近灵晶可拾取。')}
      ${line(['T','点按敌人'],'锁定目标','射程内优先攻击锁定的敌人。重复点按目标可解除锁定。')}
      ${line(['空格'],'踏风闪避','朝移动方向冲刺。迎着攻击完美闪避，可回剑意、减冷却，并获得 2 秒剑伤加成。')}
      ${line(['E'],'流派绝技','青冥发出穿透剑气，赤霄引发炎爆，素影聚敌并获得护盾。')}
      ${line(['Q'],'万剑归宗','剑意蓄满后清除敌方飞弹，短暂无敌并召唤六轮剑雨。')}
      ${line(['1','2','3'],'领悟剑诀','修为满时三选一。相契的剑诀可触发合璧效果。')}
      ${line(['Esc','P'],'暂停','查看当前流派或保存回主菜单。M 静音，F 切换全屏。')}
      <div class="dropHelp"><span class="cyan">${icon('gem')} 青晶 · 修为</span><span class="jade">${icon('gem')} 绿晶 · 气血</span><span class="gold">${icon('gem')} 金晶 · 剑意</span></div>
      <p class="note">触屏可拖动左侧移动，点按右下角招式。通关或倒下后，用结算的灵烬在「剑心修行」中永久强化。</p></section>`
  }
  journal(){
    const g=this.game,p=g.profile
    const tabs={guide:'操作',arts:'剑诀',synergy:'合璧',relic:'法宝',foes:'妖谱',realm:'秘境',record:'战绩'}
    const tab=this.tab
    const t=Object.entries(tabs).map(([k,v])=>`<button class="${k===tab?'on':''}" data-action="tab" data-key="${k}">${v}</button>`).join('')
    const notes={shade:'成群逼近，抬手后向身前挥击。',wolf:'锁定方向后快速突进，横向闪避。',lantern:'远距离发射火弹，时常预判移动方向。',ogre:'近身后重击地面，避开脚下的红圈。',scribe:'为附近受伤的妖怪疗伤。点按锁定它，优先解决。',warden:'第三关镇守者。冲锋后重击，半血时召来魇卒。',eclipse:'第六关镇守者。交替施放落印与弹幕，半血后攻势加快。'}
    let content
    if(tab==='guide')content=this.guide()
    else if(tab==='arts')content=`<div class="bookGrid">${Object.values(arts).map(a=>`<article class="bookItem ${a.hue}">${icon(a.icon)}<div><h4>${a.name} <small>${a.type} · 上限${num(a.max)}重</small></h4><p>${a.desc}</p></div></article>`).join('')}</div>`
    else if(tab==='relic')content=`<p class="guideStory">击败第三关镇守者后，从三件随机法宝中择一携带。</p><div class="bookGrid">${Object.entries(relics).map(([k,a])=>`<article class="bookItem ${a.hue}">${relicArt(k)}<div><h4>${a.name}</h4><p>${a.desc}</p></div></article>`).join('')}</div>`
    else if(tab==='foes')content=`<div class="bookGrid">${Object.entries(enemyTypes).map(([key,a])=>`<article class="bookItem ${a.boss?'red':'gold'}">${icon(a.boss?'flame':'skull')}<div><h4>${a.name}</h4><p>${notes[key]}</p></div></article>`).join('')}</div>`
    else if(tab==='realm'){
      const tips=['青晶积累修为。每波结束时自动吸收，气血和剑意灵晶要走近拾取。','两处绿色灵泉能回复 8 点气血和 15 点剑意，每 11 秒恢复。','战将会沿红色直线冲锋。生命降至一半后会召唤妖卒，留意后续的弹幕。','冰面使移动速度降低 23%。用闪避快速穿过冰面，可解除霜寒。','陨星沿移动方向依次落下。收取星辉后，出招速度提高 50%，持续 5 秒。','红色圆环向外扩散时，迎着它闪避。剑意蓄满后，万剑归宗可以清除飞弹。']
      content='<div class="bookGrid">'+stages.map((stage,i)=>`<article class="bookItem ${i%3===2?'red':'gold'}">${icon(['gate','lotus','skull','snow','moon','skull'][i])}<div><h4>${stage} <small>第${num(i+1)}关</small></h4><p>${tips[i]}</p></div></article>`).join('')+'</div>'
    }
    else if(tab==='synergy')content=`<div class="comboList">${combos.map(c=>`<div>${icon('bolt')}<strong>${c.name}</strong><span>${c.need.map(k=>arts[k].name).join(' ＋ ')}</span><p>${c.desc}</p></div>`).join('')}</div>`
    else content=`${statsRow([['试炼',p.runs],['通关',p.wins],['斩妖',p.kills],['最快通关',p.fastest?timeText(p.fastest):'—']])}<div class="history">${p.history.length?p.history.map(h=>`<div><span>${h.won?'通关':'止步'} · ${stages[h.room-1]}</span><span>${Object.hasOwn(modeNames,h.mode)?modeNames[h.mode]:'侠客'}</span><span>斩妖 ${h.kills}</span><span>${timeText(h.time)}</span>${dust(Math.max(0,h.earned|0))}</div>`).join(''):'<p class="empty">尚无战绩，完成一轮试炼后会记入此处。</p>'}</div>`
    this.panel('江湖图鉴','见 闻',`<div class="tabs segments">${t}</div><div class="bookBody">${content}</div>`,{cls:'journalPanel',line:false})
  }
  upgradePage(){
    const r=this.game.run,p=r.p
    this.selectIndex=0
    const rows=r.choices.map((k,i)=>{
      const a=arts[k],rank=p.arts[k]||0
      return `<button class="pickCard ${a.hue} ${i===0?'selected':''}" data-action="choose" data-choice="${i}">
        <div class="cardTop">${kbd(i+1)}<span>${a.rare?'稀有 · ':''}${a.type}</span></div>
        ${medallion(a.icon,a.hue)}<h3>${a.name}</h3>
        <div class="rank">${rank?num(rank)+'重 → '+num(rank+1)+'重':'初习 · 一重'}</div>
        <p>${a.desc}</p>${cardText(p.arts,k)}<div class="cardMark"></div></button>`
    }).join('')
    const btnRoll=`<button class="link roll" data-action="roll" ${r.redraw<=0?'disabled':''}>${icon('reset')}重抽 ${r.redraw} 次 ${kbd('R')}</button>`
    this.panel('领悟剑诀',r.extra?'修罗道 · 额外机缘':'修为突破 · 境 '+p.level,`<div class="pickGrid">${rows}</div><div class="choiceFoot"><span>${hint()?'轻触选择一门剑诀':'按数字键或点击选择'}</span>${btnRoll}</div>`,{fixed:true,line:false,cls:'choicePanel'})
  }
  relicPage(){
    const r=this.game.run
    this.selectIndex=0
    const cards=r.choices.map((key,i)=>{
      const a=relics[key]
      return `<button class="pickCard treasure ${a.hue} ${i===0?'selected':''}" data-action="choose" data-choice="${i}">
        <div class="cardTop">${kbd(i+1)}<span>珍宝</span></div>
        ${relicArt(key)}<h3>${a.name}</h3>
        <p>${a.desc}</p><div class="cardMark"></div>
        </button>`
    }).join('')
    this.panel('镇山遗珍','第三关 · 镇守已破',`<div class="pickGrid">${cards}</div><p class="note">任选一件随身法宝，效果持续至本轮结束。</p>`,{fixed:true,line:false,cls:'choicePanel relicPanel'})
  }
  routePage(){
    const r=this.game.run
    this.selectIndex=0
    const rows=r.choices.map((k,i)=>{
      const a=paths[k]
      return `<button class="pickCard routeCard ${a.hue} ${i===0?'selected':''}" data-action="choose" data-choice="${i}"><div class="cardTop">${kbd(i+1)}<span>${a.hue==='red'?'险途':'机缘'}</span></div>${medallion(a.icon,a.hue)}<h3>${a.name}道</h3><p>${a.desc}</p><div class="cardMark"></div></button>`
    }).join('')
    const next=r.room+1
    const tip=['','绿色灵泉可回复气血与剑意','离开红色直线，避开冲锋','避开冰面，点按咒纸师可锁定攻击','收取星辉加速出招，留心陨星','迎着扩散的红环闪避'][next-1]
    this.panel('择路而行',stages[r.room-1]+' · 已破阵',`<div class="milestones">${stages.map((_,i)=>`<span class="${i<r.room?'done':i===r.room?'here':''}">${i<r.room?icon('check'):i%3===2?icon('skull'):num(i+1)}</span>`).join('')}</div>
      <div class="routeDest">下一关　${stages[next-1]} ${next%3===0?' · 镇守之战':''}<small>${tip}</small></div>
      <div class="pickGrid routes">${rows}</div>
      <div class="choiceFoot"><span>气血 ${Math.ceil(r.p.hp)} / ${r.p.max}　·　入关回复 8 点气血</span><span>已获灵烬 ${dust(r.earned)}</span></div>`,{fixed:true,line:false,cls:'choicePanel routePanel'})
  }
  knownArts(){
    const p=this.game.p,r=this.game.run
    const a=Object.entries(p.arts),s=activeCombos(p.arts)
    return `${r.relic?`<div class="knownRelic ${relics[r.relic].hue}">${relicArt(r.relic)}<strong>${relics[r.relic].name}</strong><span>${r.spent?'已消耗':relics[r.relic].desc}</span></div>`:''}<div class="knownArts">${a.length?a.map(([k,n])=>`<span class="${arts[k].hue}" title="${arts[k].desc}">${icon(arts[k].icon)}${arts[k].name} · ${num(n)}重</span>`).join(''):'<small>尚未领悟剑诀</small>'}</div>
      ${s.length?`<div class="activeCombos">已合璧　${s.map(c=>c.name).join(' · ')}</div>`:''}`
  }
  pausePage(){
    const g=this.game,r=g.run,p=r.p,stats=g.stats()
    const help=g.canSave?'已自动保存，可随时继续':'浏览器未允许本地存档，关闭页面将丢失本轮进度'
    this.panel('暂歇片刻',`第${num(r.room)}关 · ${stages[r.room-1]}`,`
      ${statsRow([['飞剑伤害',stats.damage],['出招 / 秒',(1/stats.delay).toFixed(1)],['暴击率',Math.round(stats.crit*100)+'%'],['本轮灵烬',r.earned]])}
      <div class="skillNote">${kbd('E')} ${stances[r.stance].skill} · ${stances[r.stance].skillDesc}</div>
      ${this.knownArts()}
      <div class="pauseLinks">${btn('guide','江湖图鉴',false,'book')}${btn('settings','游戏设置',false,'gear')}</div>
      <div class="panelActions">${btn('home','保存并返回')}${btn('resume','继续试炼',true,'play')}</div><p class="note">${help}</p>`,{cls:'pausePanel'})
  }
  resultPage(){
    const g=this.game,r=g.run,won=g.state==='won'
    const subtitle=won?'月明山河净，剑归鞘。':'止步于 '+stages[r.room-1]+' · '+escapeHtml(r.cause||'妖邪')
    this.panel(won?'烬散月明':'此行未竟',won?'六关尽破':'第'+num(r.room)+'关 · '+stages[r.room-1],`<p class="centerCopy">${subtitle}</p>
      ${statsRow([['用时',timeText(r.time)],['斩妖',r.kills],['最高连斩',r.peak],['境界',r.p.level]])}
      ${this.knownArts()}<div class="runSummary">完美闪避 ${r.perfect||0} 次　·　总伤害 ${Math.round(r.damageDealt).toLocaleString('zh-CN')}</div><div class="earned">本轮获得 ${dust('+'+r.earned)}</div>
      <div class="panelActions">${btn('home','主菜单')}${btn('legacy','剑心修行')}${btn('restart','再战一轮',true,'reset')}</div>`,{fixed:true,cls:'resultPanel '+(won?'victory':'defeat')})
  }
}
