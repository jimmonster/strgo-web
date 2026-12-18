export const TAU = Math.PI * 2
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n))
export const stages = ['枫渡台', '雾隐祠', '镇山门', '寒潭雪', '落星坛', '蚀月巅']
export const numbers = ['〇','一','二','三','四','五','六','七','八','九','十']
export const climates = [
  { sky:0x7ba7ae, fog:0x739ba7, rim:0x7bcfc8, floor:'#47606a', tile:'#536f76', vein:'#c5a46c', glow:'#77eeed', sun:0xffdcac, leaves:['#c02a18','#9e1821','#f4511c','#ea801f'], wood:0x952f23, flame:0xff9a49 },
  { sky:0x6eb4a7, fog:0x639c91, rim:0xb3f4da, floor:'#3e605f', tile:'#506e68', vein:'#c5b589', glow:'#9fffc7', sun:0xfceed0, leaves:['#719535','#406c42','#9fa93a','#758a32'], wood:0x683628, flame:0xffab57 },
  { sky:0xd59a76, fog:0xad7469, rim:0xe5b595, floor:'#594d52', tile:'#6b5a53', vein:'#e1b375', glow:'#ffba72', sun:0xffcf9a, leaves:['#a71b17','#7e1929','#ea4d1d','#cc7b2b'], wood:0x9b3122, flame:0xff812a },
  { sky:0xabc8da, fog:0x96afca, rim:0xa2e1fd, floor:'#4a607b', tile:'#5a7390', vein:'#c8b693', glow:'#8ef4ff', sun:0xd1eeff, leaves:['#a7d2d8','#7199b3','#e3f1f7','#86b2b9'], wood:0x813335, flame:0xff9d60 },
  { sky:0x877fa8, fog:0x786e97, rim:0xc1c5ff, floor:'#49435e', tile:'#5d566f', vein:'#c0ab79', glow:'#e698ff', sun:0xffcbb7, leaves:['#cf5272','#a3305f','#ef9694','#eac7b7'], wood:0x6b2540, flame:0xff7c68 },
  { sky:0x913f50, fog:0x843e51, rim:0xec9f86, floor:'#3c384e', tile:'#484256', vein:'#da9756', glow:'#ff7146', sun:0xffb585, leaves:['#8f001d','#c31928','#ff3b1d','#f07222'], wood:0xb0222a, flame:0xff5633 }
]
export const enemyTypes = {
  shade: { name:'魇卒', hp:39, speed:2.48, radius:.43, damage:10, xp:2, size:1 },
  lantern: { name:'引魂灯', hp:38, speed:1.88, radius:.44, damage:10, xp:3, size:1 },
  wolf: { name:'影獒', hp:53, speed:3.35, radius:.5, damage:14, xp:3, size:1.02 },
  ogre: { name:'山魁', hp:124, speed:1.85, radius:.7, damage:17, xp:5, size:1.35 },
  scribe: { name:'咒纸师', hp:65, speed:2.14, radius:.49, damage:12, xp:4, size:1.11 },
  warden: { name:'赤面镇山将', hp:2910, speed:2.55, radius:1.03, damage:17, xp:16, size:2, boss:true },
  eclipse: { name:'蚀月尊者', hp:8470, speed:3.15, radius:1.04, damage:19, xp:20, size:2.05, boss:true }
}

export const paths = {
  dawn: { name:'清泉', desc:'饮泉疗伤，回复 30% 气血。', effect:'气血 +30%', icon:'lotus', hue:'jade' },
  jade: { name:'琼林', desc:'凝聚灵气，本关修为获取提高 55%。', effect:'修为 +55%', icon:'gem', hue:'jade' },
  gold: { name:'藏金', desc:'沿途收集散落的灵烬，额外获得 16 枚。', effect:'灵烬 +16', icon:'flame', hue:'gold' },
  wind: { name:'乘风', desc:'进入下一关时剑意全满，并获得 20 点护盾。', effect:'剑意充盈 · 护盾 +20', icon:'wind', hue:'cyan' },
  blood: { name:'修罗', desc:'领悟一门额外剑诀。本关敌人伤害提高 30%。', effect:'额外剑诀 · 敌伤 +30%', icon:'swords', hue:'red' },
  thorn: { name:'荆棘', desc:'失去现有气血的 18%，本轮飞剑伤害永久提高 18%。', effect:'献祭气血 · 剑伤 +18%', icon:'blade', hue:'red' },
  shrine: { name:'古祠', desc:'回复 15 点气血，获得 1 次剑诀重抽机会。', effect:'气血 +15 · 重抽 +1', icon:'gate', hue:'gold' }
}

export const arts = {
  power:{name:'破军',icon:'blade',type:'剑法',max:5,desc:'飞剑基础伤害提高 30%。',hue:'gold'},
  haste:{name:'流光',icon:'wind',type:'剑法',max:5,desc:'飞剑出招速度提高 24%。',hue:'cyan'},
  fork:{name:'分光',icon:'swords',type:'剑法',max:3,desc:'每次额外射出一柄飞剑，造成 62% 伤害。',hue:'gold',rare:true},
  pierce:{name:'贯虹',icon:'arrow',type:'剑法',max:3,desc:'飞剑额外穿透 2 个敌人，伤害提高 12%。',hue:'cyan'},
  frost:{name:'凝霜',icon:'snow',type:'灵术',max:3,desc:'飞剑使命中者减速 30%，持续 2 秒。每层增加 10% 剑伤。',hue:'cyan'},
  thunder:{name:'惊雷',icon:'bolt',type:'灵术',max:3,desc:'每三次出招引雷，跳跃至多 4 个目标。每层造成 24 点伤害。',hue:'violet',rare:true},
  burn:{name:'星火',icon:'flame',type:'灵术',max:4,desc:'击败敌人引发焰爆，每层对附近敌人造成 25 点伤害。',hue:'red'},
  orbit:{name:'剑轮',icon:'orbit',type:'灵术',max:4,desc:'增加一柄环绕身侧的灵剑，反复斩击靠近的敌人。',hue:'gold',rare:true},
  storm:{name:'天倾',icon:'rain',type:'灵术',max:3,desc:'每 4 秒降下剑雨，轰击一片区域。每层造成 45 点伤害。',hue:'violet',rare:true},
  crit:{name:'洞明',icon:'eye',type:'剑法',max:4,desc:'暴击率提高 15%，暴击伤害提高 25%。',hue:'red'},
  blood:{name:'饮露',icon:'drop',type:'心法',max:3,desc:'每击败 4 名敌人回复 4 点气血，每层额外增加 10 点气血上限。',hue:'jade'},
  life:{name:'长生',icon:'lotus',type:'心法',max:4,desc:'气血上限增加 30，立刻回复 40 点气血。',hue:'jade'},
  guard:{name:'金钟',icon:'shield',type:'心法',max:3,desc:'每 12 秒生成 12 点护盾，立刻获得一次。每层增加 12 点护盾上限。',hue:'gold'},
  dash:{name:'踏雪',icon:'feather',type:'身法',max:3,desc:'闪避冷却缩短 18%，移动速度提高 8%。',hue:'cyan'},
  spirit:{name:'归元',icon:'moon',type:'心法',max:3,desc:'剑意获取提高 35%，万剑归宗伤害提高 30%。',hue:'violet'},
  blaze:{name:'掠影',icon:'slash',type:'身法',max:3,desc:'闪避后向四周射出 8 柄飞剑，每层造成 65% 伤害。',hue:'red'}
}
export const combos=[
  {need:['frost','thunder'],name:'霜雷',desc:'惊雷对减速目标伤害翻倍。'},
  {need:['orbit','burn'],name:'赤轮',desc:'环绕灵剑附带焰爆。'},
  {need:['dash','blaze'],name:'追风',desc:'闪避后立即返还一半冷却。'},
  {need:['spirit','storm'],name:'天河',desc:'剑雨每次命中回复 5 点剑意。'},
  {need:['fork','pierce'],name:'万象',desc:'额外飞剑的伤害提高至 90%。'}
]

export const relics={
  mirror:{name:'照影镜',icon:'eye',hue:'cyan',desc:'每出招 4 次，镜中剑影从两侧夹击，额外射出 4 柄飞剑，各造成 70% 剑伤。'},
  phoenix:{name:'续命灯',icon:'flame',hue:'red',desc:'抵挡一次致命伤，立即恢复 45% 气血与全部剑意，获得 2 秒无敌。'},
  scale:{name:'逆鳞佩',icon:'bolt',hue:'violet',desc:'每次闪避落地后引雷，打击附近至多 5 名敌人，各造成 160% 剑伤。'},
  seal:{name:'镇岳印',icon:'shield',hue:'gold',desc:'对镇守者造成的伤害提高 30%，每关开始时额外获得 12 点护盾。'},
  chalice:{name:'饮月盏',icon:'moon',hue:'jade',desc:'施放万剑归宗时回复 15 点气血。剑阵结束后获得 20 点剑意。'},
  chime:{name:'落星铃',icon:'rain',hue:'gold',desc:'每 6 秒在敌群中唤下星陨，造成 3 倍剑伤，并使范围内的敌人减速 2 秒。'}
}

export const legacy={
  vitality:{name:'锻骨',icon:'lotus',max:5,cost:12,desc:'初始气血上限 +12'},
  blade:{name:'砺锋',icon:'blade',max:5,cost:16,desc:'基础剑伤 +8%'},
  insight:{name:'悟道',icon:'book',max:3,cost:20,desc:'每轮可重抽剑诀 +1 次'},
  soul:{name:'养神',icon:'moon',max:4,cost:14,desc:'剑意获取速度 +12%'},
  armor:{name:'护心',icon:'shield',max:4,cost:15,desc:'每关初始护盾 +6'},
  fortune:{name:'纳灵',icon:'gem',max:3,cost:18,desc:'拾取范围 +35%，修为 +6%'}
}

export const stances = {
  azure:{name:'青冥',icon:'blade',hue:'cyan',skill:'逐风',cd:6,skillDesc:'向目标连发两轮穿透剑气。',desc:'飞剑出招速度提高 12%。'},
  sun:{name:'赤霄',icon:'flame',hue:'red',skill:'焚心',cd:8,skillDesc:'在目标脚下唤出三次炎爆。',desc:'开局领悟「星火」，气血上限减 10。'},
  mist:{name:'素影',icon:'orbit',hue:'gold',skill:'拢月',cd:8,skillDesc:'聚拢近处群妖，给自己加护盾。',desc:'开局领悟「剑轮」，出招速度降低 10%。'}
}
export const costOf = (key,level) => legacy[key].cost * (level+1)
export const activeCombos = list => combos.filter(c=>c.need.every(key=>list[key]))
export const timeText = t => [Math.floor(t/60),Math.floor(t%60)].map(v=>String(v).padStart(2,'0')).join(':')
export const newProfile = ()=>({version:1,dust:0, legacy:{}, wins:0, runs:0, kills:0, best:0, fastest:0, history:[], stance:'azure', mode:'normal'})
export const newSettings = ()=>({music:38, sound:65, mute:false, quality:'high', shake:true, hits:true, auto:false, contrast:false})
