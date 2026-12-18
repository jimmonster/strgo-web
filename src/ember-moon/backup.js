import { arts, enemyTypes, legacy, paths, relics, stances } from './data.js'

// Keep display and audio settings on the current device. A portable save holds
// progression and a complete simulation snapshot, including unmade choices.
export const backupLimit=512*1024
const format='ember-moon/1'
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
const range=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi
const count=(v,hi=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&range(v,0,hi)
const numeric=(o,fields)=>fields.split(' ').every(k=>Number.isFinite(o[k]))
const member=(v,table)=>typeof v==='string'&&Object.hasOwn(table,v)
const mode=v=>['easy','normal','hard'].includes(v)
const room=v=>count(v,6)&&v>0
const list=(arr,n,fn)=>Array.isArray(arr)&&arr.length<=n&&arr.every(fn)
const ranks=(o,table)=>obj(o)&&Object.entries(o).every(([k,n])=>member(k,table)&&count(n,table[k].max))
const point=o=>obj(o)&&range(o.x,-100,100)&&range(o.z,-100,100)
const item=o=>point(o)&&count(o.id)
const boolean=v=>typeof v==='boolean'
const validHistory=h=>obj(h)&&boolean(h.won)&&room(h.room)&&mode(h.mode)&&count(h.kills)&&count(h.earned)&&range(h.time,0,1e9)
const profile=p=>obj(p)&&p.version===1&&member(p.stance,stances)&&mode(p.mode)&&
  ['dust','wins','runs','kills','best'].every(k=>count(p[k]))&&p.wins<=p.runs&&p.best<=6&&
  range(p.fastest,0,1e9)&&ranks(p.legacy,legacy)&&list(p.history,8,validHistory)

function validChoices(r){
  const choices=r.choices
  if(!Array.isArray(choices)||new Set(choices).size!==choices.length)return false
  switch(r.resumeTo){
    case 'play':return choices.length===0
    case 'upgrade':return choices.length>=1&&list(choices,3,k=>member(k,arts)&&(r.p.arts[k]||0)<arts[k].max)
    case 'relic':return r.room===3&&r.cleared&&!r.relic&&choices.length===3&&choices.every(k=>member(k,relics))
    case 'route':return r.room<6&&r.cleared&&choices.length===2&&choices.every(k=>member(k,paths))
    default:return false
  }
}
const hero=p=>point(p)&&range(p.max,1,10000)&&range(p.hp,1,p.max)&&range(p.energy,0,100)&&
  count(p.level,1000)&&range(p.need,1,1e6)&&range(p.xp,0,p.need)&&ranks(p.arts,arts)&&
  numeric(p,'skillCD skillDelay parry focus chill boost chimeCD face dx dz move shield buff invuln fireCD shots dashCD dash guardCD stormCD ult ultTick ultIndex anim')&&
  (!p.dash||Number.isFinite(p.dashA))&&(!p.secondShot||Number.isFinite(p.skillAngle))
const foe=e=>item(e)&&member(e.kind,enemyTypes)&&e.boss===!!enemyTypes[e.kind].boss&&
  numeric(e,'hp max face speed radius damage born cd flash slow dash windup step pattern orbitCD')&&
  ['','cut','bolt','chant','rush','blast','fall','strike'].includes(e.action)&&
  (!e.windup||numeric(e,'windMax aimX aimZ'))
const bullet=b=>item(b)&&boolean(b.foe)&&['normal','mirror','blaze','wind','moon','lantern'].includes(b.kind)&&
  numeric(b,'angle speed damage targetId life through')&&list(b.hit,100,k=>count(k))
const zone=z=>item(z)&&numeric(z,'radius ttl max damage')&&typeof z.by==='string'&&
  ['nova','slam','rain','mark','hex','chime','fire','starfall'].includes(z.kind)
const shrine=s=>item(s)&&numeric(s,'radius cooldown')&&['ice','star','spring'].includes(s.type)
const drop=d=>item(d)&&numeric(d,'value life')&&['xp','heal','charge'].includes(d.kind)
function run(r){
  return obj(r)&&r.v===1&&room(r.room)&&mode(r.mode)&&member(r.stance,stances)&&
    count(r.seed,0xffffffff)&&count(r.originalSeed,0xffffffff)&&ranks(r.meta,legacy)&&
    boolean(r.cleared)&&r.bossRoom===(r.room%3===0)&&[1,2,3].includes(r.wave)&&
    (r.relic===''||member(r.relic,relics))&&(r.path===''||member(r.path,paths))&&
    list(r.routeLog,5,k=>member(k,paths))&&hero(r.p)&&validChoices(r)&&
    numeric(r,'id time roomTime kills damageDealt damageTaken earned redraw combo comboTTL peak perfect wheel pending nextSpawn roomKills goal hazardDelay interlude bell lockId')&&
    count(r.pending,100)&&count(r.redraw,100)&&count(r.id)&&count(r.kills)&&count(r.earned)&&
    list(r.enemies,64,foe)&&list(r.bullets,512,bullet)&&list(r.drops,150,drop)&&
    list(r.zones,128,zone)&&list(r.shrines,12,shrine)
}
export function writeBackup(game){
  game.save()
  return JSON.stringify({format,profile:game.profile,run:game.savedRun})
}
export function readBackup(text){
  if(typeof text!=='string'||text.length>backupLimit)throw Error('Invalid file size')
  const raw=JSON.parse(text,(key,v)=>{
    if(key==='__proto__'||key==='constructor'||key==='prototype'||typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid value')
    return v
  })
  if(!obj(raw)||raw.format!==format||!profile(raw.profile)||!(raw.run===null||run(raw.run)))throw Error('Unknown or incomplete save file')
  return {profile:raw.profile,run:raw.run}
}
export function restoreBackup(game,text){
  if(game.state!=='home')throw Error('Return to the main menu before importing')
  const data=readBackup(text)
  game.profile=data.profile
  game.savedRun=data.run
  game.save()
}
