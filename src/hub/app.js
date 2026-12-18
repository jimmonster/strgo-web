import { icon } from '../shared/icons.js';
import { EXPERIMENT_GROUP, escapeHTML as esc, readPreferences, writePreferences, filterEntries, sortEntries, siteOrder, moveEntryOrder, requestJSON, allowedAction } from './core.js';
import { art, startOrbit } from './visuals.js';

const D = window.STRGO, E = D.entries;
// The experiments directory is a navigational group, not a new registry app.
const experimentGroup = { id: 'G01', name: '网页实验', type: 'spaces' };
const orderEntries = [...E, experimentGroup];
let storage;
try { storage = window.localStorage; } catch { /* Private browsing can disable storage. */ }
const $ = selector => document.querySelector(selector), $$ = selector => [...document.querySelectorAll(selector)];
const main = $('#main'), modal = $('#modal');
const searchTrigger = $('#searchOpen');
searchTrigger.querySelector('kbd').textContent = /Mac|iPhone|iPad/i.test(window.navigator?.platform || '') ? '⌘ K' : 'Ctrl K';
const get = id => E.find(e => e.id === id || e.type === id);
const isExperiment = entry => entry.group === EXPERIMENT_GROUP;
const pageDefault = location.pathname.startsWith('/ai/tasks') ? 'tasks' : location.pathname.startsWith('/ai/assets') ? 'assets' : 'hub';
const view = () => location.hash.slice(1).split('?')[0] || pageDefault;
let state = { ...readPreferences(storage, null, E), user: null, csrf: '', role: 'guest' };
let filter = '全部', query = '', checked = false, sessionError = '', sessionSerial = 0;
let homeTab = 'common', sorting = false, draggedId = null;
let serverOrder = [], draftOrder = [], orderRevision = null, orderError = false, orderSerial = 0, savingOrder = false;
let stopOrbit = () => {}, collectionRequest, collection = null, listSource = 'all', listState = 'all';
const available = e => state.role === 'admin' || e.group !== '管理';
$('#classicLink').href = D.classicRoute;

function persist() {
  try { writePreferences(storage, state.user?.id, state, E); return true; }
  catch { toast('此浏览器无法保存偏好，本次操作仍可继续。'); }
}
function toast(text) { $('#toast').textContent = window.strgoI18n?.translate(text) || text; $('#toast').classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => $('#toast').classList.remove('show'), 4000); }
let dialogReturnFocus, actionPending = false, actionRefresh = '';
function dialog(html, focus = 'input,button,a') {
  if (!modal.open) dialogReturnFocus = document.activeElement;
  $('#modalBody').innerHTML = html;
  if (!modal.open) modal.showModal();
  $('#modalBody').querySelector(focus)?.focus();
}
modal.addEventListener('close', () => {
  if (modal.open) return;
  if (dialogReturnFocus?.isConnected) dialogReturnFocus.focus();
  if (actionRefresh) {
    const kind = actionRefresh;
    actionRefresh = '';
    if (view() === kind) loadCollection(kind);
  }
});
modal.addEventListener('cancel', event => {
  if (actionPending) event.preventDefault();
});
function go(name) { if (view() === name) render(); else location.hash = name; }
function remember(e) { state.recent = [e.id, ...state.recent.filter(id => id !== e.id)].slice(0, 8); persist(); }
function heading(id, title, subtitle) { return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div></div>`; }
function ext(e, label = '进入功能 ↗') { return `<a class="primary entry-link" data-entry="${e.id}" href="${esc(e.route)}" ${e.route.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`; }
function loginLink() { return '/ai/login/?next=' + encodeURIComponent(location.pathname + location.hash); }
function openEntry(id) {
  const e = get(id);
  if (!e || !available(e)) return;
  remember(e);
  if (isExperiment(e)) return go('space-' + e.type);
  if (e.id === 'C05') window.open(e.route, '_blank', 'noopener,noreferrer');
  else location.assign(e.route);
}
function restartOrbit() { stopOrbit(); stopOrbit = view() === 'hub' && !document.hidden ? startOrbit($('#orbital'), state.motion) : () => {}; }

function favoriteButton(entry) {
  const active = state.favs.includes(entry.id);
  return `<button type="button" class="fav ${active ? 'on' : ''}" aria-pressed="${active}" aria-label="${active ? '取消收藏' : '收藏'}${esc(entry.name)}" data-fav="${entry.id}">${icon('star')}</button>`;
}
function accessLabel(entry) {
  if (state.user && entry.access === '需登录') return '';
  return `<span class="tool-access">${esc(entry.access)}</span>`;
}
function toolCard(entry) {
  const label = entry.action || entry.name;
  return `<a class="tool-card" data-entry="${entry.id}" href="${esc(entry.route)}" ${entry.id === 'C05' ? 'target="_blank" rel="noopener noreferrer"' : ''}>
    <span class="symbol">${icon(entry.type)}</span><span class="tool-copy"><strong>${esc(label)}</strong><small>${esc(entry.description)}</small>${accessLabel(entry)}</span>
  </a>${sorting ? '' : favoriteButton(entry)}`;
}
function spaceCard(e) {
  return `<article class="space-choice"><button class="space-card" data-open="${e.id}"><div class="space-art">${art(e.type)}</div><div class="space-title"><small>${esc(e.en)}</small><h3>${esc(e.name)}</h3><p>${esc(e.description)}</p></div></button>
    ${sorting ? '' : `<div class="space-choices"><a href="${esc(e.route)}" data-entry="${e.id}">直接进入 ${icon('arrow')}</a>${favoriteButton(e)}</div>`}</article>`;
}
function homeShortcuts(ids) {
  return ids.map(get).filter(entry => entry && available(entry));
}
function sortToggle() {
  if (state.role !== 'admin') return '';
  return sorting
    ? `<button class="sort-toggle" data-sort-save ${savingOrder ? 'disabled' : ''}>${savingOrder ? '正在保存…' : '保存排序'}</button><button class="sort-toggle" data-sort-cancel ${savingOrder ? 'disabled' : ''}>取消</button>`
    : `<button class="sort-toggle" data-sort-toggle ${orderRevision === null ? 'disabled' : ''}>调整顺序</button>`;
}
function orderNotice() { return orderError && state.role === 'admin' ? '<p class="notice">无法读取管理员排序，暂按默认顺序显示。<button data-reload-order>重试</button></p>' : ''; }
function sortItem(entry, html, index, total) {
  const controls = sorting ? `<div class="sort-controls"><button data-move="up" data-move-id="${esc(entry.id)}" ${index === 0 ? 'disabled' : ''}><span>上移</span><span class="sr-only"> ${esc(entry.name)}</span></button><button data-move="down" data-move-id="${esc(entry.id)}" ${index === total - 1 ? 'disabled' : ''}><span>下移</span><span class="sr-only"> ${esc(entry.name)}</span></button></div>` : '';
  return `<div class="sort-item ${sorting ? 'is-sorting' : ''}" data-sort-item="${esc(entry.id)}" ${sorting ? 'draggable="true"' : ''}>${html}${controls}</div>`;
}
function sortedItems(entries, renderEntry) {
  const chronological = view() === 'hub' && homeTab === 'recent' && !sorting;
  const ordered = chronological ? entries : sortEntries(entries, sorting ? draftOrder : siteOrder(orderEntries, serverOrder));
  return ordered.map((entry, index) => sortItem(entry, renderEntry(entry), index, ordered.length)).join('');
}
function hub() {
  const mainTools = ['C01', 'C02', 'C03', 'C07', 'C04', 'S09', 'N01'].map(get).filter(Boolean);
  const entries = homeTab === 'favorites' ? homeShortcuts(state.favs) : homeTab === 'recent' ? homeShortcuts(state.recent) : mainTools;
  const content = [experimentGroup, ...['N02', 'N03', 'N04', 'N05', 'N06'].map(get).filter(Boolean)];
  const workspace = (state.user ? ['C06', 'U03'] : ['C06']).map(get).filter(Boolean);
  const management = state.role === 'admin' ? ['C05', 'A01', 'A02'].map(get).filter(Boolean) : [];
  const quickLink = e => `<a data-entry="${esc(e.id)}" href="${esc(e.route)}" ${e.id === 'C05' ? 'target="_blank" rel="noopener noreferrer"' : ''}>${icon(e.type)}<span>${esc(e.name)}${e.group === '管理' ? `<small>${esc(e.access)}</small>` : ''}</span></a>`;
  main.innerHTML = `
    <section class="hero home-hero">
      <div class="orbit" aria-hidden="true"><canvas id="orbital"></canvas></div>
      <div class="hero-copy">
        <p class="home-kicker">STRGO <span aria-hidden="true">✦</span> STUDIO</p>
        <h1>今天想做什么？</h1>
        <div class="home-links start-links" data-sort-list>
          ${state.user ? sortedItems(['U02','U01'].map(get), quickLink) : `
            ${checked && !sessionError ? `<a class="workspace-login" href="${esc(loginLink())}">${icon('login')}<span>登录 STRGO</span></a>` : ''}
            <a href="#spaces">${icon('spaces')}<span>免登录体验</span></a>`}
          ${sessionError ? '<button data-refresh-session>重新检查</button>' : ''}
        </div>
      </div>
    </section>
    <section class="section home-tools" aria-label="功能入口">
      ${orderNotice()}
      <div class="home-toolbar"><div class="home-filters" role="group" aria-label="功能入口">
        ${[['common', '常用功能'], ['favorites', '我的收藏'], ['recent', '最近访问']].map(([id, label]) => `<button data-home-tab="${id}" aria-pressed="${homeTab === id}" class="${homeTab === id ? 'active' : ''}">${label}</button>`).join('')}
      </div><div class="home-toolbar-actions">${homeTab === 'favorites' ? '<button class="link-button" data-go="catalog" data-catalog-favorites>管理收藏</button>' : ''}${homeTab === 'common' ? sortToggle() : ''}</div></div>
      ${sorting ? '<p class="sort-hint">拖动卡片或使用上移、下移调整顺序。</p>' : ''}
      ${entries.length ? `<div class="tool-grid" data-sort-list>${sortedItems(entries, toolCard)}${homeTab === 'common' && !sorting ? `<a class="tool-card all-tools" href="#catalog">${icon('catalog')}<span class="tool-copy"><strong>全部功能</strong><small>搜索功能与空间</small></span></a>` : ''}</div>` : `<div class="panel empty home-empty"><h3>${homeTab === 'favorites' ? '还没有收藏功能' : '暂无最近访问'}</h3><p>${homeTab === 'favorites' ? '点功能卡片上的星标，就能在这里找到它。' : '打开功能后，最近访问会显示在这里。'}</p>${homeTab === 'favorites' ? '<button data-go="catalog">浏览全部功能</button>' : ''}</div>`}
    </section>
    ${homeTab === 'common' ? `
    <section class="section">
      <div class="section-head"><h2>我的工作区</h2></div>
      <div class="home-links" data-sort-list>${sortedItems(workspace, quickLink)}<a href="/video/#archive">${icon('video')}<span>视频记录</span></a><a href="#settings">${icon('settings')}<span>账号与偏好</span></a></div>
      ${management.length ? `<details class="home-management" ${sorting ? 'open' : ''}><summary>管理员工具</summary><div class="home-links" data-sort-list>${sortedItems(management, quickLink)}</div></details>` : ''}
    </section>
    <section class="section">
      <div class="section-head"><h2>社区内容</h2></div>
      <div class="home-links" data-sort-list>${sortedItems(content, entry => entry.id === experimentGroup.id ? `<a href="#spaces" data-entry="${entry.id}">${icon(entry.type)}<span>${esc(entry.name)}</span></a>` : `<button data-open="${esc(entry.id)}">${icon(entry.type)}<span>${esc(entry.name)}</span></button>`)}</div>
    </section>` : ''}`;
  document.body.classList.toggle('immersive', state.mode === 'immersive');
  restartOrbit();
}
function catalog(){main.innerHTML=heading('P02','全部功能','点功能卡片上的星标，就能在主页找到它。')+orderNotice()+`<input id="catalogSearch" class="wide-search" placeholder="试试“画图”“写歌”“查进度”" value="${esc(query)}" aria-label="搜索全部功能"><div class="chips">${D.groups.filter(g=>g!=='管理'||state.role==='admin').concat(['我的收藏']).map(g=>`<button data-filter="${g}" aria-pressed="${filter===g}" class="${filter===g?'active':''}">${g}</button>`).join('')}</div><div class="list-toolbar"><p id="resultCount" class="fine"></p><div>${sortToggle()}</div></div>${sorting ? '<p class="sort-hint">拖动卡片或使用上移、下移调整顺序。</p>' : ''}<div class="catalog-list" id="catalogResults" data-sort-list></div>`;catalogResults()}
function catalogResults() {
  const all = filter === '全部' && !query.trim();
  const entries = E.filter(entry => (!all || !isExperiment(entry)) && (!state.user || entry.id !== 'U04'));
  const matches = filterEntries(entries, { role: state.role, query, group: filter, favorites: state.favs });
  $('#resultCount').textContent = `${matches.length} 个匹配入口`;
  $('#catalogResults').innerHTML = sortedItems(matches, e => `<article class="catalog-card">
    ${sorting ? '' : favoriteButton(e)}<span class="symbol">${icon(e.type)}</span><h3>${esc(e.name)}</h3><p>${esc(e.description)}</p>
    <div class="catalog-bottom">${accessLabel(e)}<button data-open="${e.id}">${esc(e.action || '打开 ↗')}</button></div>
  </article>`) || '<div class="empty"><h3>没有找到匹配功能</h3><p>试试“生图”“音乐”或清除筛选。</p><button data-reset-search>清除筛选</button></div>';
}
function spaces() {
  main.innerHTML = heading('P08', '网页实验', '交互场景、小游戏与网页原型。')
    + orderNotice() + `<div class="list-toolbar"><div>${sortToggle()}</div></div>${sorting ? '<p class="sort-hint">拖动卡片或使用上移、下移调整顺序。</p>' : ''}<div class="space-grid" data-sort-list>${sortedItems(E.filter(isExperiment), spaceCard)}</div>`;
}
function space(t) {
  const e = get(t);
  if (!e) { go('spaces'); return; }
  const details = t === 'ember-moon'
    ? `<h3>操作指南</h3><p class="prompt-note">WASD 移动，空格闪避，E 放绝技，Q 放剑阵。触屏可左手拖动、右手点按技能。</p><p class="fine">游戏为简体中文，进度保存在当前浏览器。可在游戏设置中导入或导出存档。</p>`
    : `<h3>继续探索</h3><p class="prompt-note">从此处切换世界。各场景保留原有视角、动效与性能控制。</p>${t==='dreams'?'<div class="subroutes">'+Array.from({length:8},(_,i)=>`<a href="/dreams/0${i+1}/" >梦境 0${i+1} ↗</a>`).join('')+'</div>':''}<p class="fine">${['meow','swarmera'].includes(t)?'商品、购物清单、社区草稿与意向预约为本地体验，不代表真实交易或在线社区。':'支持原有独立路由；新导航不覆盖当前空间页面。'}</p>`;
  main.innerHTML = heading('P08', e.name, e.description) + `
    <div class="space-card large-space"><div class="space-art">${art(t, 'large')}</div></div>
    <div class="section two-col">
      <div class="panel"><h2>开始体验</h2><div class="row-actions">
        ${ext(e, '直接进入 ↗')}
        <button data-fav="${e.id}">${state.favs.includes(e.id) ? '已收藏' : '收藏空间'}</button>
        <a href="${isExperiment(e) ? '#spaces' : '#hub'}">${isExperiment(e) ? '返回网页实验' : '返回主页'}</a>
      </div></div>
      <div class="panel">${details}</div>
    </div>`;
}
function search(){dialog('<h2 id="dialogTitle">今天想做什么？</h2><input id="globalSearch" class="wide-search" placeholder="试试“画图”“写歌”“查进度”" aria-label="快捷搜索"><div id="searchResults" class="modal-results"></div><p class="fine">↑ ↓ 选择 · Enter 打开 · Esc 关闭</p>');searchResults('')}
function searchResults(q) {
  q = q.normalize('NFKC').trim();
  const list = filterEntries(E, {role: state.role, query: q}).filter(e => e.id !== 'U04' || !state.user);
  const ordered = sortEntries(list, siteOrder(orderEntries, serverOrder));
  const quick = [...new Set([...state.recent, ...state.favs, 'C01', 'S09', 'C07', 'N01', 'C04', 'C02', 'C03'])];
  const needle = q.toLocaleLowerCase();
  const text = value => (value || '').normalize('NFKC').toLocaleLowerCase();
  const route = value => text(value).replace(/\/$/, '');
  function rank(e) {
    const names = [e.name, e.action, e.en, window.strgoI18n?.translate(e.name)].map(text);
    if (q.startsWith('/') && route(e.route) === route(q)) return 0;
    if (names.includes(needle)) return 1;
    if (names.some(name => name.startsWith(needle))) return 2;
    return 3;
  }
  const results = q ? ordered.sort((a,b) => rank(a) - rank(b)) : quick.map(id => ordered.find(e => e.id === id)).filter(Boolean);
  $('#searchResults').innerHTML = results.slice(0,12).map(e => `<button data-open="${esc(e.id)}" data-search-result><span class="accent">${icon(e.type)}</span><span class="search-item-name">${esc(e.name)}<small>${esc(e.description)}</small></span>${accessLabel(e)}</button>`).join('') || '<p class="empty">没有结果，试试其他关键词。</p><button data-clear-query>全部功能</button>';
}


function settings() {
  main.innerHTML = heading('P06', '账号与偏好', '管理主页偏好、共享账号与创作权限。') + `<div class="two-col">
    <section class="panel"><h2 ${state.user ? 'data-strgo-user-content' : ''}>${esc(state.user?.username || (sessionError ? '账号状态暂不可用' : '欢迎来到 STRGO'))}</h2>
    <p class="prompt-note">${state.user ? (state.role === 'admin' ? '管理员' : '创作成员') + ' · 与生图、AI、终端和社区共用账号' : sessionError ? esc(sessionError) : '登录后查看属于自己的任务、作品和权限。'}</p>
    <div class="row-actions"><a class="primary" href="${state.user ? '/ai/settings/' : loginLink()}">${state.user ? '账号、权限与额度 ↗' : '登录 / 邀请注册 ↗'}</a>${state.user ? '<button id="logout">退出账号</button>' : ''}<button data-refresh-session>重新检查</button></div>
    ${state.role === 'admin' ? '<p class="fine">Workflow 使用独立登录。管理员身份不自动取得 AI 模型使用权限。</p>' : ''}</section>
    <section class="panel"><h2>主页设置</h2>
    <label class="field">主页模式<select id="modePreference"><option value="console" ${state.mode === 'console' ? 'selected' : ''}>控制台</option><option value="immersive" ${state.mode === 'immersive' ? 'selected' : ''}>沉浸模式</option></select></label>
    <label class="field">动态效果<select id="motionPreference"><option value="auto" ${state.motion === 'auto' ? 'selected' : ''}>跟随系统偏好</option><option value="off" ${state.motion === 'off' ? 'selected' : ''}>关闭动态效果</option></select></label>
    <p class="fine">偏好保存在此浏览器，并按账号隔离。主页切换不会更改网站默认根地址。</p>
    <div class="row-actions"><a href="${esc(D.classicRoute)}">打开经典主页 ↗</a><button id="clearRecent">清空最近访问</button></div></section></div>`;
}

function privateGate() {
  if (!checked) return '<section class="panel empty" role="status">正在确认登录状态…</section>';
  if (sessionError) return `<section class="panel empty"><h2>暂时无法确认账号</h2><p>${esc(sessionError)}</p><button data-refresh-session>重试</button></section>`;
  return `<section class="panel empty"><h2>登录后，继续你的创作。</h2><p>任务与作品仅对当前账号可见。</p><a class="primary" href="${loginLink()}">登录 STRGO</a></section>`;
}
const sourceNames = { image: '生图', music: '音乐', chat: '对话', ai: 'AI 创作' };
const statusOptions = [['all', '全部状态'], ['queued', '排队中'], ['running', '执行中'], ['saving', '保存中'], ['save_failed', '保存失败'], ['unknown', '待核实'], ['complete', '已完成'], ['partial', '部分完成'], ['failed', '生成失败'], ['cancelled', '已取消'], ['cancelling', '取消中'], ['interrupted', '已中断']];
const date = seconds => seconds ? new Date(seconds * 1000).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }) : '—';
function collectionPage(kind) {
  collectionRequest?.abort(); collection = null;
  main.innerHTML = heading(kind === 'tasks' ? 'P04' : 'P05', kind === 'tasks' ? '任务中心' : '我的作品', get(kind).description)
    + `<nav class="collection-tabs"><a href="/ai/tasks/" ${kind === 'tasks' ? 'aria-current="page"' : ''}>${icon('tasks')}任务中心</a>
      <a href="/ai/assets/" ${kind === 'assets' ? 'aria-current="page"' : ''}>${icon('assets')}我的作品</a>
      <a href="/video/#archive">${icon('video')}视频记录</a></nav>`;
  if (!state.user || sessionError || !checked) { main.insertAdjacentHTML('beforeend', privateGate()); return; }
  main.insertAdjacentHTML('beforeend', `<div class="collection-controls"><label>来源<select id="listSource">${[['all', '全部来源'], ['image', '生图'], ['music', '音乐'], ...(kind === 'tasks' ? [['chat', '对话']] : [])].map(([id, name]) => `<option value="${id}" ${id === listSource ? 'selected' : ''}>${name}</option>`).join('')}</select></label><label>状态<select id="listState">${statusOptions.map(([id, name]) => `<option value="${id}" ${id === listState ? 'selected' : ''}>${name}</option>`).join('')}</select></label><button id="refreshList">刷新</button></div>
    <div id="sourceNotice"></div><div id="collectionResults" aria-live="polite"></div><div id="pagination"></div>
    <p class="fine">按创建时间排序 · 时间为北京时间。${kind === 'assets' ? '音乐保存 90 天，请及时下载。' : '结果待核实时，先查看原任务；不会自动重新生成。'} ${state.role === 'admin' ? `<a href="${esc(D.workflowOrigin)}" target="_blank" rel="noopener noreferrer">Workflow 独立工作台 ↗</a>` : ''}</p>`);
  loadCollection(kind);
}

function taskRow(item) {
  const hints = {
    queued: '可以离开页面，稍后回来查看。', running: '可以离开页面，稍后回来查看。',
    saving: '正在保存结果，请稍等。', save_failed: '只需重试保存，不会重新生成。',
    unknown: '请先查看原任务，避免重复生成。', interrupted: '请先查看原任务，避免重复生成。',
    failed: '打开原任务查看原因。', partial: '部分结果已完成，请先查看原任务。'
  };
  const actions = item.actions.filter(action => allowedAction(action, item));
  const hint = item.status === 'save_failed' && !actions.some(a => a.type === 'retry_save')
    ? '请先查看原任务，避免重复生成。' : hints[item.status];
  return `<article class="task-row" data-task-id="${esc(item.id)}">
    <div class="task-copy"><h3 data-strgo-user-content>${esc(item.title || '未命名创作')}</h3>
      <small><span>${esc(sourceNames[item.source])}</span> · ${date(item.created)}</small></div>
    <div class="task-state"><span class="badge">${esc(item.status_label)}</span>${hint ? `<p>${hint}</p>` : ''}
      ${item.error ? `<details><summary>查看原因</summary><p data-strgo-user-content>${esc(item.error)}</p></details>` : ''}</div>
    <div class="row-actions"><a href="${esc(item.href)}">查看原任务 ↗</a>
      ${actions.map(a => `<button data-action-key="${esc(item.key)}" data-action-type="${esc(a.type)}">${esc(a.label)}</button>`).join('')}</div>
  </article>`;
}

async function loadCollection(kind, cursor = '') {
  collectionRequest?.abort(); const controller = new AbortController(); collectionRequest = controller;
  const owner = state.user?.id; if (!owner) return;
  const container = $('#collectionResults'); if (!container) return;
  container.innerHTML = '<div class="panel empty" role="status">正在读取你的记录…</div>'; $('#pagination').innerHTML = '';
  const params = new URLSearchParams({ source: listSource, status: listState, limit: '24' }); if (cursor) params.set('cursor', cursor);
  try {
    const data = await requestJSON('/api/image/hub/' + kind + '?' + params, { signal: controller.signal });
    if (controller.signal.aborted || view() !== kind || state.user?.id !== owner) return;
    if (data.user_id !== owner) { await refreshSession(); return; }
    collection = data;
    $('#sourceNotice').innerHTML = data.sources.filter(s => s.status !== 'ok').map(s => `<div class="notice">${sourceNames[s.id]}：${s.status === 'permission_required' ? '尚未授权或授权已到期。<a href="/ai/settings/">查看权限 ↗</a>' : '暂时读取失败，其他来源仍可查看。请稍后刷新。'}</div>`).join('');
    if (!data.items.length) {
      const filtered = listSource !== 'all' || listState !== 'all';
      const title = data.partial ? '部分来源暂时不可用' : filtered ? '没有符合筛选的记录' : '从一次创作开始。';
      const actions = data.partial ? '<button data-refresh-list>重试</button>' : filtered ? '<button data-reset-list>清除筛选</button>'
        : `<a class="primary" href="/image-playground/">画一张图</a><a href="/ai/music/">做音乐</a>`;
      container.innerHTML = `<section class="panel empty"><h2>${title}</h2><div class="row-actions">${actions}</div></section>`;
    } else if (kind === 'tasks') container.innerHTML = `<div class="task-list">${data.items.map(taskRow).join('')}</div>`;
    else container.innerHTML = `<div class="asset-grid">${data.items.map(item => `<article class="space-card asset-item">${item.source === 'image' ? `<a href="${esc(item.preview_url)}" target="_blank" rel="noopener"><img class="asset-cover" src="${esc(item.preview_url)}" loading="lazy" alt="${esc(item.title || '我的图像')}"></a>` : `<div class="music-art">≋<span>PRIVATE AUDIO</span></div>`}<div class="asset-body"><span class="badge">${sourceNames[item.source]} · ${esc(item.status_label)}</span><h3 data-strgo-user-content>${esc(item.title || '未命名作品')}</h3><p class="fine">${date(item.created)} · 仅自己可见${item.expires_at ? '<br>保留至 ' + date(item.expires_at) : ''}</p>${item.source === 'music' ? `<audio controls preload="none" src="${esc(item.preview_url)}" aria-label="播放 ${esc(item.title)}"></audio>` : ''}<div class="asset-actions"><a href="${esc(item.download_url)}" download>下载</a><a href="${esc(item.reuse_href)}">${item.source === 'image' ? '复用参数' : '打开音乐草稿'} ↗</a>${item.actions.filter(a => allowedAction(a, item)).map(a => `<button data-action-key="${esc(item.key)}" data-action-type="${esc(a.type)}">${esc(a.label)}</button>`).join('')}</div></div></article>`).join('')}</div>`;
    $('#pagination').innerHTML = `<div class="row-actions">${cursor ? '<button id="firstPage">返回最新</button>' : ''}${data.next_cursor ? '<button id="nextPage">下一页 →</button>' : ''}</div>`;
  } catch (error) {
    if (controller.signal.aborted || view() !== kind || state.user?.id !== owner) return;
    if (error.status === 401) { await refreshSession(); return; }
    container.innerHTML = `<div class="panel empty" role="alert"><h2>暂时无法读取记录</h2><p>${esc(error.message)}</p><button data-refresh-list>重试</button></div>`;
  }
}

async function confirmAction(key, type) {
  const item = collection?.items.find(i => i.key === key), action = item?.actions.find(a => a.type === type);
  if (actionPending || actionRefresh || !state.user || !item || !allowedAction(action, item)) return;
  const owner = state.user.id, kind = view();
  const copy = {
    retry_save: ['重试保存现有结果', '只同步已生成的图片，不会再次调用模型。'],
    cancel: ['取消这个任务', '取消结果以原模块返回的最终状态为准，已执行的请求可能已产生消耗。'],
    delete_asset: ['删除这件作品？', '将删除私有作品文件。此操作不能撤销，已消耗的生成额度不会返还。'],
    reuse_music: ['使用原始参数创建音乐草稿', '将复制这次任务的原始参数；编辑并确认生成后才会调用模型。']
  }[type];
  const warning = type === 'delete_asset';
  dialog(`<h2 id="dialogTitle">${copy[0]}</h2>${item.title ? `<p><strong data-strgo-user-content>${esc(item.title)}</strong></p>` : ''}<p>${copy[1]}</p><div class="row-actions confirm-actions"><button type="button" id="dismissConfirm">返回</button><button type="button" id="confirmAction" class="${warning ? 'danger-confirm' : 'primary'}">确认${esc(action.label)}</button></div><p id="actionFeedback" role="alert"></p>`, '#dismissConfirm');
  const dismiss = $('#dismissConfirm'), submit = $('#confirmAction'), feedback = $('#actionFeedback');
  const close = modal.querySelector('.close');
  const current = () => modal.open && submit.isConnected && view() === kind && state.user?.id === owner;
  dismiss.onclick = () => modal.close();
  submit.onclick = async () => {
    if (actionPending || !current()) return;
    actionPending = true;
    submit.disabled = dismiss.disabled = close.disabled = true;
    modal.setAttribute('aria-busy', 'true');
    feedback.textContent = '';
    let mutationSent = false, uncertain = false;
    try {
      const session = await requestJSON('/api/image/session');
      if (session.user?.id !== owner) { modal.close(); await refreshSession(); toast('账号已变化，请重新选择任务。'); return; }
      if (!current()) return;
      if (type === 'reuse_music') {
        const task = await requestJSON(action.endpoint);
        if (!current()) return;
        if (!task.parameters) throw new Error('原始参数已超过保留期限，无法复用。');
        mutationSent = true;
        const draft = await requestJSON('/api/ai/v1/forms', {method:'POST', body:{kind:'music', fields:task.parameters}, csrf:session.csrf});
        modal.close(); location.assign('/ai/music/?form=' + encodeURIComponent(draft.id)); return;
      }
      mutationSent = true;
      await requestJSON(action.endpoint, {method:type === 'delete_asset' ? 'DELETE' : 'POST', body:{}, csrf:session.csrf});
      modal.close(); toast('请求已提交，正在读取最终状态。');
      if (view() === kind && state.user?.id === owner) await loadCollection(kind);
    } catch (error) {
      uncertain = mutationSent && (!error.status || error.status >= 500);
      if (current()) {
        feedback.textContent = error.message;
        if (uncertain) {
          const note = document.createElement('p');
          note.textContent = window.strgoI18n?.translate('结果待核实，请先刷新列表。') || '结果待核实，请先刷新列表。';
          feedback.append(note);
          dismiss.textContent = window.strgoI18n?.translate('刷新列表') || '刷新列表';
          actionRefresh = kind;
        }
      }
    } finally {
      actionPending = false;
      modal.removeAttribute('aria-busy');
      submit.disabled = uncertain;
      dismiss.disabled = close.disabled = false;
      if (current()) dismiss.focus();
    }
  };
}

function render() {
  stopOrbit(); collectionRequest?.abort(); document.body.classList.remove('immersive'); document.body.classList.toggle('reduced', state.motion === 'off');
  const v = view();
  const preview = v.startsWith('space-') ? get(v.slice(6)) : null;
  const spaceEntry = preview && (isExperiment(preview) || preview.id === 'S09') ? preview : null;
  const navView = preview && isExperiment(preview) ? 'spaces' : v;
  $('#railNav').innerHTML = [['hub','主页'],['catalog','功能'],['spaces','网页实验']].map(([r,n]) => `<a href="#${r}" class="${navView === r ? 'active' : ''}" ${navView === r ? 'aria-current="page"' : ''} aria-label="${n}">${icon(r)}<span>${n}</span></a>`).join('');
  $$('.mobile-nav a').forEach(a => { a.classList.toggle('active', a.hash === '#' + navView); if (a.hash === '#' + navView) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $('#accountStatus').innerHTML = !checked ? '正在确认账号…' : sessionError ? '账号连接暂不可用' : state.user ? `<span data-strgo-user-content>${esc(state.user.username)}</span> · <span>${state.role === 'admin' ? '管理员' : '创作成员'}</span>` : '访客 · 登录后继续创作';
  $('#profile').textContent = state.user?.username?.[0]?.toUpperCase() || 'S';
  if (spaceEntry) space(spaceEntry.type);
  else if (v === 'tasks' || v === 'assets') collectionPage(v);
  else if (v === 'studio' || v === 'admin') location.assign(v === 'studio' ? '/ai/' : '/admin/');
  else ({hub, catalog, spaces, settings}[v] || hub)();
  document.title = `STRGO · ${D.screens.find(s => s[2] === v)?.[1] || spaceEntry?.name || '统一主页'}`;
}

async function loadOrder() {
  const serial = ++orderSerial;
  try {
    const result = await requestJSON('/api/image/hub/order');
    if (serial !== orderSerial || sorting) return;
    if (!Array.isArray(result.order) || !Number.isSafeInteger(result.revision) || result.revision < 0) throw new Error('Invalid order');
    serverOrder = result.order; orderRevision = result.revision; orderError = false;
  } catch {
    if (serial !== orderSerial || sorting) return;
    serverOrder = []; orderRevision = null; orderError = true;
  }
  if (['hub', 'catalog', 'spaces'].includes(view())) render();
}

async function saveOrder() {
  if (!sorting || savingOrder || state.role !== 'admin' || orderRevision === null) return;
  const pending = [...draftOrder], revision = orderRevision;
  savingOrder = true; render();
  try {
    const result = await requestJSON('/api/image/admin/hub-order', { method: 'PUT', body: { order: pending, revision }, csrf: state.csrf });
    serverOrder = result.order; orderRevision = result.revision; orderError = false; sorting = false;
    toast('排序已保存，所有访客均可见。');
  } catch (error) {
    if (error.status === 409) {
      sorting = false;
      await loadOrder();
      toast('排序已被其他管理员更新，请重新加载后再调整。');
    } else {
      // A lost response may still mean the server committed the change.
      try {
        const current = await requestJSON('/api/image/hub/order');
        if (current.revision === revision + 1 && JSON.stringify(current.order) === JSON.stringify(pending)) {
          serverOrder = current.order; orderRevision = current.revision; orderError = false; sorting = false;
          toast('排序已保存，所有访客均可见。');
        } else toast(error.message || '保存失败，请重试。');
      } catch { toast(error.message || '保存失败，请重试。'); }
    }
  } finally { savingOrder = false; render(); }
}

async function refreshSession() {
  const serial = ++sessionSerial;
  if (['tasks', 'assets'].includes(view())) {
    collectionRequest?.abort(); collection = null; checked = false;
    main.innerHTML = privateGate();
  }
  try {
    const session = await requestJSON('/api/image/session');
    if (serial !== sessionSerial) return;
    const previous = state.user?.id, next = session.user?.id;
    sessionError = ''; checked = true;
    if (previous !== next) { collectionRequest?.abort(); collection = null; sorting = false; filter = '全部'; listSource = listState = 'all'; if (modal.open) modal.close(); }
    state = { ...readPreferences(storage, next, E), user: session.user, csrf: session.csrf || '', role: session.user?.role || 'guest' };
    render();
  } catch (error) {
    if (serial !== sessionSerial) return;
    sessionError = error.name === 'TimeoutError' ? '账号服务连接超时。' : error.message; checked = true;
    collectionRequest?.abort(); collection = null; sorting = false; state = { ...readPreferences(storage, null, E), user: null, csrf: '', role: 'guest' };
    if (modal.open) modal.close(); render();
  }
}

document.addEventListener('click', event => {
  const b = event.target.closest('button,[data-entry]'); if (!b) return;
  if (sorting && (b.dataset.entry || b.dataset.open) && b.closest('[data-sort-item]')) { event.preventDefault(); return; }
  if (b.id === 'themeToggle') window.STRGO_HUB_THEME?.toggle();
  if (b.dataset.homeTab) { homeTab = b.dataset.homeTab; sorting = false; hub(); $(`[data-home-tab="${homeTab}"]`).focus({ preventScroll:true }); return; }
  if (b.hasAttribute('data-reload-order')) { loadOrder(); return; }
  if (b.hasAttribute('data-sort-toggle') && state.role === 'admin' && orderRevision !== null) { ++orderSerial; sorting = true; draftOrder = siteOrder(orderEntries, serverOrder); render(); return; }
  if (b.hasAttribute('data-sort-cancel') && !savingOrder) { sorting = false; render(); loadOrder(); return; }
  if (b.hasAttribute('data-sort-save')) { saveOrder(); return; }
  if (b.dataset.move) {
    const list = b.closest('[data-sort-list]');
    const ids = [...list.querySelectorAll('[data-sort-item]')].map(item => item.dataset.sortItem);
    const index = ids.indexOf(b.dataset.moveId), next = index + (b.dataset.move === 'up' ? -1 : 1);
    if (index >= 0 && next >= 0 && next < ids.length) {
      draftOrder = moveEntryOrder(orderEntries, draftOrder, ids[index], ids[next], next > index);
      render();
      $(`[data-sort-item="${ids[index]}"] .sort-controls button:not([disabled])`)?.focus();
    }
    return;
  }
  if (b.dataset.entry) { const e = get(b.dataset.entry); if (e) remember(e); }
  if (b.hasAttribute('data-catalog-favorites')) { filter = '我的收藏'; query = ''; }
  if (b.dataset.go) go(b.dataset.go);
  if (b.dataset.open) { modal.close(); openEntry(b.dataset.open); }
  if (b.dataset.fav) {
    const e = get(b.dataset.fav); if (!e || !available(e) || sorting) return;
    const add = !state.favs.includes(e.id);
    state.favs = add ? [...state.favs, e.id] : state.favs.filter(id => id !== e.id);
    if (persist()) toast(add ? '已收藏到主页快捷入口' : '已取消收藏');
    const removed = !add && (view() === 'catalog' && filter === '我的收藏' || view() === 'hub' && homeTab === 'favorites');
    if (removed || !b.classList.contains('fav')) {
      view() === 'catalog' ? catalogResults() : render();
      ($('[data-fav]') || $('.home-filters .active') || $('#catalogSearch'))?.focus({ preventScroll:true });
    } else {
      b.classList.toggle('on', add); b.setAttribute('aria-pressed', String(add));
      b.setAttribute('aria-label', (add ? '取消收藏' : '收藏') + e.name);
    }
  }
  if (b.hasAttribute('data-clear-query')) { $('#globalSearch').value = ''; searchResults(''); $('#globalSearch').focus(); }
  if (b.dataset.filter) { filter = b.dataset.filter; catalog(); $(`[data-filter="${filter}"]`).focus({ preventScroll:true }); }
  if (b.hasAttribute('data-reset-search')) { filter = '全部'; query = ''; catalog(); }
  if (b.dataset.mode) { state.mode = b.dataset.mode; persist(); render(); }
  if (b.id === 'motionQuick') { state.motion = state.motion === 'off' ? 'auto' : 'off'; persist(); render(); }
  if (b.id === 'searchOpen') search();
  if (b.id === 'profile') go('settings');
  if (b.id === 'clearRecent') { state.recent = []; if (persist()) toast('已清空当前账号的本机访问记录'); }
  if (b.classList.contains('close') && !actionPending) modal.close();
  if (b.hasAttribute('data-refresh-session')) refreshSession();
  if (b.hasAttribute('data-reset-list')) { listSource = listState = 'all'; collectionPage(view()); return; }
  if (b.hasAttribute('data-refresh-list') || b.id === 'refreshList' || b.id === 'firstPage') loadCollection(view());
  if (b.id === 'nextPage' && collection?.next_cursor) loadCollection(view(), collection.next_cursor);
  if (b.dataset.actionKey) confirmAction(b.dataset.actionKey, b.dataset.actionType);
  if (b.id === 'logout') { b.disabled = true; requestJSON('/api/image/logout', {method:'POST',body:{},csrf:state.csrf}).then(refreshSession).catch(error => { b.disabled = false; toast(error.message); }); }
});
document.addEventListener('input', event => { if (event.target.id === 'catalogSearch') { query = event.target.value; catalogResults(); } if (event.target.id === 'globalSearch') searchResults(event.target.value); });
document.addEventListener('change', event => {
  const {id,value} = event.target;
  if (id === 'modePreference' || id === 'motionPreference') { state[id === 'modePreference' ? 'mode' : 'motion'] = value; persist(); document.body.classList.toggle('reduced',state.motion === 'off'); toast('偏好已保存到此浏览器'); }
  if (id === 'listSource' || id === 'listState') { if (id === 'listSource') listSource = value; else listState = value; loadCollection(view()); }
});
document.addEventListener('keydown', event => {
  if (event.isComposing || event.keyCode === 229 || event.defaultPrevented) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    if (modal.open && !$('#globalSearch')) return;
    event.preventDefault();
    modal.open ? modal.close() : search();
  }
  if (!modal.open || !$('#globalSearch')) return;
  const results = $$('[data-search-result]'), current = results.indexOf(document.activeElement);
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); const index = current < 0 ? (event.key === 'ArrowDown' ? 0 : results.length - 1) : (current + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length; results[index]?.focus(); }
  if (event.key === 'Enter' && document.activeElement.id === 'globalSearch') { event.preventDefault(); results[0]?.click(); }
});
$('.skip').addEventListener('click', event => { event.preventDefault(); main.focus(); });
modal.addEventListener('click', event => { if (event.target === modal && !actionPending) modal.close(); });
window.addEventListener('hashchange', () => { if (redirectLegacyRoot()) return; sorting = false; listSource = listState = 'all'; render(); window.scrollTo(0,0); main.focus({preventScroll:true}); });
main.addEventListener('dragstart', event => {
  const item = event.target.closest('[data-sort-item]');
  if (!sorting || !item) return;
  draggedId = item.dataset.sortItem; item.classList.add('dragging');
  event.dataTransfer?.setData('text/plain', draggedId);
});
main.addEventListener('dragover', event => {
  const item = event.target.closest('[data-sort-item]');
  if (sorting && draggedId && item && item.dataset.sortItem !== draggedId) event.preventDefault();
});
main.addEventListener('drop', event => {
  const target = event.target.closest('[data-sort-item]');
  const source = draggedId && $(`[data-sort-item="${draggedId}"]`);
  if (!sorting || !source || !target || source.closest('[data-sort-list]') !== target.closest('[data-sort-list]')) return;
  event.preventDefault();
  const ids = [...target.closest('[data-sort-list]').querySelectorAll('[data-sort-item]')].map(item => item.dataset.sortItem);
  draftOrder = moveEntryOrder(orderEntries, draftOrder, draggedId, target.dataset.sortItem, ids.indexOf(draggedId) < ids.indexOf(target.dataset.sortItem));
  draggedId = null; render();
});
main.addEventListener('dragend', event => { draggedId = null; event.target.closest('[data-sort-item]')?.classList.remove('dragging'); });
window.addEventListener('resize', restartOrbit);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', restartOrbit);
document.addEventListener('visibilitychange', () => {
  stopOrbit();
  if (document.hidden && ['tasks', 'assets'].includes(view())) { collectionRequest?.abort(); collection = null; main.replaceChildren(); }
  if (!document.hidden) { refreshSession(); if (!sorting) loadOrder(); }
});
window.addEventListener('focus', () => { if (!document.hidden && ['tasks', 'assets'].includes(view())) refreshSession(); });
window.addEventListener('pagehide', () => { stopOrbit(); collectionRequest?.abort(); collection = null; if (['tasks','assets'].includes(view())) main.replaceChildren(); });
window.addEventListener('pageshow', event => { if (event.persisted) refreshSession(); });
window.addEventListener('storage', event => { if (event.key === 'strgo:hub:v1:' + (state.user?.id || 'guest')) { Object.assign(state, readPreferences(storage,state.user?.id,E)); render(); } });
// Legacy root hash links must be handled client-side: fragments never reach Nginx.
function redirectLegacyRoot() {
  if (location.pathname !== '/' || D.homeVariant !== 'hub' || !['home','projects','stack','lab','contact'].includes(location.hash.slice(1))) return false;
  location.replace(D.classicRoute + location.hash);
  return true;
}
if (!redirectLegacyRoot()) { render(); refreshSession(); loadOrder(); }
