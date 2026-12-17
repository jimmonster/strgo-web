import { ORIGINAL_DOWNLOAD_TIMEOUT_MS, DEFAULT_VIEW, MIN_FOV, MAX_FOV, normalizeView, dragView, pinchView, validateFile, validateDimensions, aspectRatio, requestedImage, assetPath, assetThumbnailPath, SelectionVersion } from './core.js';
import { requestJSON } from '../shared/catalog.js';
import { setupI18n, translate as t } from '../shared/i18n.js';
import { icon } from '../shared/icons.js';
import { setupItems } from './items.js';
import { setupGeneration } from './generation.js';
import { setupFixedTours } from './fixed.js';
import { setupMotion } from './motion.js';

setupI18n();
const $ = selector => document.querySelector(selector);
const viewport = $('#viewport'), viewer = $('#viewer'), dialog = $('#ai-dialog');
const gallery = $('#gallery'), viewerPage = $('#viewer-page'), fullscreenButton = $('#fullscreen');
$('#fullscreen-icon').innerHTML = icon('fullscreen');
const campus = { url: '/assets/panoramas/campus.webp', name: '阳光下的大学校园广场', kind: 'campus' };
const version = new SelectionVersion();
let view = { ...DEFAULT_VIEW }, engine, initializing, current, sourceSize, loadController, ready = false, disposed = false;
let feedback = '正在载入全景…', feedbackError = false, retrySource = campus, immersive = false, fullscreenPending = false, previousFocus;
let libraryController, librarySerial = 0, libraryOwner, nextCursor = null, libraryBusy = false, privateOwner;
const pointers = new Map();
let fullscreenTap;
const motion = setupMotion({
  feedback: $('#motion-feedback'), getView: () => view, setView,
  isOpen: () => !viewerPage.hidden, isFullscreen,
  canTrack: () => ready && isFullscreen() && !viewerPage.hidden,
  isDragging: () => pointers.size > 0
});
const savedItems = setupItems({
  open: openPanorama,
  updated: item => {
    if (current?.itemId === item.id) { current.name = item.name; current.content = item.content; updateLabels(); }
  },
  removed: item => {
    if (current?.itemId === item.id || retrySource?.itemId === item.id) {
      current = null; retrySource = campus; privateOwner = null; engine?.clear(); setReady(false);
    }
  }
});
const generationViewer = {
  captureSelection: () => version.value,
  showResult: async (source, selection) => {
    if (selection !== undefined && selection !== version.value) return false;
    return openPanorama(source);
  }
};
setupGeneration({
  async saveResult(source, signal) {
    const response = await fetch(assetThumbnailPath(source.assetId), {
      credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.any([signal, AbortSignal.timeout(30000)])
    });
    if (!response.ok) throw new Error('作品无法读取，请确认登录状态和访问权限。');
    const width = Number(response.headers.get('X-Image-Width'));
    const height = Number(response.headers.get('X-Image-Height'));
    await response.blob();
    validateDimensions(width, height);
    const session = await requestJSON('/api/image/session', { signal });
    if (session.user?.id !== source.owner) throw new Error('账号已变化，请重新选择作品。');
    if (document.hidden) throw new DOMException('Aborted', 'AbortError');
    await savedItems.remember(source, { width, height, owner: source.owner }, signal);
    return { width, height };
  },
  showGallery() { $('#items-heading').scrollIntoView({ block: 'start' }); $('#items-heading').focus({ preventScroll: true }); }
});
const fixedTours = setupFixedTours({ ...generationViewer, readCurrent: async () => {
  if (!current || !ready) throw new Error('请先打开一张全景。');
  const source = current, ticket = version.value;
  const verify = async () => {
    if (source.kind === 'ai' && (await requestJSON('/api/image/session')).user?.id !== privateOwner) throw new Error('账号已变化，请重新选择作品。');
    if (document.hidden || ticket !== version.value) throw new DOMException('Aborted', 'AbortError');
  };
  await verify();
  const response = source.file ? null : await fetch(source.url, { credentials: 'same-origin', cache: 'no-store' });
  if (response && !response.ok) throw new Error('作品无法读取，请确认登录状态和访问权限。');
  const blob = source.file || await response.blob();
  await verify();
  return { blob, name: source.name };
} });

async function openPanorama(source) {
  if (viewerPage.hidden) {
    previousFocus = document.activeElement;
    gallery.hidden = true; viewerPage.hidden = false;
    viewerPage.scrollIntoView({ block: 'start' });
    viewport.focus({ preventScroll: true });
  }
  return load(source);
}
function closeViewer() {
  version.next(); loadController?.abort(); retrySource = current || campus;
  viewerPage.hidden = true; gallery.hidden = false; motion.stop();
  if (previousFocus && gallery.contains(previousFocus) && previousFocus.isConnected) previousFocus.focus();
  else $('#items-heading').focus();
}
$('#try-campus').addEventListener('click', () => openPanorama(campus));
$('#back-to-gallery').addEventListener('click', closeViewer);

function status(text, error = false) {
  feedback = text; feedbackError = error;
  $('#feedback').textContent = t(text); $('#feedback').classList.toggle('error', error);
}
function updateLabels() {
  if (current) {
    $('#source-name').textContent = current.kind === 'campus' ? t(campus.name) : current.name;
    $('#source-kind').textContent = t(current.tourId ? '固定机位全景' : { campus: '校园全景', local: '本地图片', ai: 'AI 生图作品' }[current.kind]);
    $('#source-content').textContent = current.content || '';
    $('#source-content').hidden = !current.content;
  }
  if (sourceSize) {
    const { width, height } = sourceSize;
    $('#source-info').textContent = `${width} × ${height} · ${aspectRatio(width, height)}`;
    $('#source-coverage').hidden = width === height * 2;
    $('#source-coverage').textContent = t('图片保留原比例，未覆盖的全景区域以背景填充。');
  }
  $('#feedback').textContent = t(feedback);
  $('#feedback').classList.toggle('error', feedbackError);
  $('[data-fullscreen-label]').textContent = t(isFullscreen() ? '退出全屏' : '全屏浏览');
  motion.render();
}
function updateZoomButtons() {
  $('#zoom-in').disabled = !ready || view.fov <= MIN_FOV;
  $('#zoom-out').disabled = !ready || view.fov >= MAX_FOV;
}
function setReady(value) {
  ready = value;
  viewport.dataset.ready = String(value);
  document.querySelectorAll('[data-view-control]').forEach(button => { button.disabled = !value; });
  updateZoomButtons();
  if (!value) motion.stop();
  else if (isFullscreen()) motion.start();
}
function setView(next) {
  view = normalizeView(next); engine?.setView(view);
  viewport.dataset.yaw = view.yaw.toFixed(2); viewport.dataset.pitch = view.pitch.toFixed(2); viewport.dataset.fov = view.fov.toFixed(2);
  $('#view-readout').value = `${Math.round(view.fov)}°`; updateZoomButtons();
}
function aimView(next) {
  setView(next); motion.rebase();
}
function zoom(amount) { if (ready) setView({ ...view, fov: view.fov + amount }); }
async function initialize() {
  if (engine) return engine;
  if (!initializing) initializing = import('./renderer.js').then(({ createPanoramaRenderer }) => {
    if (disposed) throw new Error();
    engine = createPanoramaRenderer(viewport, restored => {
      setReady(restored && !!current);
      status(restored ? '全景已就绪。' : '图形连接中断，正在等待恢复。', !restored);
    });
    return engine;
  }).catch(() => { throw new Error('浏览器无法启动 3D，请启用硬件加速或更换浏览器。'); }).finally(() => { initializing = null; });
  return initializing;
}
function decodeImage(blob, signal) {
  return new Promise((resolve, reject) => {
    const image = new Image(), url = URL.createObjectURL(blob);
    const finish = error => {
      clearTimeout(timer); signal.removeEventListener('abort', abort); image.onload = null; image.onerror = null;
      URL.revokeObjectURL(url);
      if (error) { image.src = ''; reject(error); } else resolve(image);
    };
    const abort = () => finish(new DOMException('Aborted', 'AbortError'));
    const timer = setTimeout(() => finish(new Error('图片加载超时，请重试。')), 30000);
    image.onload = () => finish(); image.onerror = () => finish(new Error('图片无法读取，请换一张图片。'));
    signal.addEventListener('abort', abort, { once: true });
    if (signal.aborted) abort(); else image.src = url;
  });
}
async function readSource(source, signal) {
  if (source.readFile) {
    const file = await source.readFile();
    if (!file) throw new Error('条目不存在，请刷新列表。');
    source.file = file;
  }
  signal.throwIfAborted();
  let owner;
  if (source.kind === 'ai') {
    const session = await requestJSON('/api/image/session', { signal });
    if (!session.user) throw new Error('请先登录，再导入 AI 生图作品。');
    owner = session.user.id;
    if (source.owner && source.owner !== owner) throw new Error('账号已变化，请重新选择作品。');
    if (document.hidden) throw new DOMException('Aborted', 'AbortError');
  }
  let blob = source.file;
  if (!blob) {
    const response = await fetch(source.url, { credentials: 'same-origin', cache: source.kind === 'ai' ? 'no-store' : 'default', signal: AbortSignal.any([signal, AbortSignal.timeout(ORIGINAL_DOWNLOAD_TIMEOUT_MS)]) });
    if (!response.ok) throw new Error(source.kind === 'ai' ? '作品无法读取，请确认登录状态和访问权限。' : '校园全景加载失败，请重试。');
    if (Number(response.headers.get('content-length')) > 40 * 1024 * 1024) throw new Error('图片需小于 40 MB。');
    blob = await response.blob();
  }
  validateFile(blob);
  const image = await decodeImage(blob, signal);
  validateDimensions(image.naturalWidth, image.naturalHeight);
  if (owner) {
    const session = await requestJSON('/api/image/session', { signal });
    if (session.user?.id !== owner) throw new Error('账号已变化，请重新选择作品。');
    if (document.hidden) throw new DOMException('Aborted', 'AbortError');
  }
  signal.throwIfAborted();
  return { image, owner };
}
async function load(source) {
  const ticket = version.next(); loadController?.abort();
  const controller = new AbortController(); loadController = controller;
  retrySource = source;
  $('#save-current').hidden = true;
  viewport.setAttribute('aria-busy', 'true'); $('#retry').hidden = true; status('正在载入全景…');
  try {
    const renderer = await initialize();
    const { image, owner } = await readSource(source, controller.signal);
    if (!version.isCurrent(ticket) || disposed) return;
    renderer.setImage(image); current = source; privateOwner = owner;
    $('#fallback').hidden = true;
    sourceSize = { width: image.naturalWidth, height: image.naturalHeight };
    setReady(true); aimView(source.preserveView ? view : DEFAULT_VIEW); updateLabels(); status('全景已就绪。');
    fixedTours.selectionChanged(source);
    viewport.dataset.source = source.kind;
    if (source.kind !== 'campus' && !source.itemId && !source.skipSave) {
      try {
        await savedItems.remember(source, { width: image.naturalWidth, height: image.naturalHeight, image, owner }, controller.signal);
        if (version.isCurrent(ticket)) updateLabels();
      }
      catch (error) {
        if (error.name === 'AbortError') throw error;
        if (version.isCurrent(ticket)) {
          status('图片已打开，但尚未保存。可重试保存。', true);
          $('#save-current').hidden = false;
        }
      }
    }
    return version.isCurrent(ticket);
  } catch (error) {
    if (!version.isCurrent(ticket) || disposed || error.name === 'AbortError') return;
    status(error.name === 'TimeoutError' ? '图片加载超时，请重试。' : error.message, true);
    $('#retry').hidden = false;
  } finally {
    if (version.isCurrent(ticket)) viewport.setAttribute('aria-busy', 'false');
  }
}

$('#panorama-file').addEventListener('change', event => {
  const file = event.target.files?.[0]; event.target.value = '';
  if (!file) return;
  try { validateFile(file); openPanorama({ file, name: file.name, kind: 'local' }); }
  catch (error) { savedItems.status(error.message, true); }
});
$('#campus').addEventListener('click', () => openPanorama(campus));
$('#retry').addEventListener('click', () => load(retrySource));
$('#save-current').addEventListener('click', () => { if (current && !current.itemId) load(current); });
$('#reset').addEventListener('click', () => aimView(DEFAULT_VIEW));
$('#zoom-in').addEventListener('click', () => zoom(-5));
$('#zoom-out').addEventListener('click', () => zoom(5));

const distance = () => { const [a, b] = [...pointers.values()]; return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0; };
viewport.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  if (isFullscreen()) fullscreenTap = event.isPrimary && !pointers.size
    ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  if (!ready) return;
  event.preventDefault(); viewport.focus({ preventScroll: true }); viewport.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY }); viewport.classList.add('dragging');
});
function withinTapDistance(event) {
  return Math.hypot(event.clientX - fullscreenTap.x, event.clientY - fullscreenTap.y) <= 8;
}
viewport.addEventListener('pointermove', event => {
  if (fullscreenTap?.id === event.pointerId && !withinTapDistance(event)) fullscreenTap = null;
  const previous = pointers.get(event.pointerId);
  if (!previous || !ready) return;
  const before = distance(); pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointers.size === 1) aimView(dragView(view, event.clientX - previous.x, event.clientY - previous.y, viewport.clientHeight));
  else if (pointers.size === 2) setView(pinchView(view, before, distance()));
});
const release = event => {
  if (pointers.delete(event.pointerId) && !pointers.size) {
    viewport.classList.remove('dragging');
    motion.rebase();
  }
  if (fullscreenTap?.id === event.pointerId) {
    if (event.type === 'pointerup' && isFullscreen() && withinTapDistance(event)) {
      viewer.classList.toggle('fullscreen-controls-visible');
    }
    fullscreenTap = null;
  }
};
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) viewport.addEventListener(name, release);
viewport.addEventListener('wheel', event => {
  if (!ready) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
  zoom(Math.max(-100, Math.min(100, event.deltaY * unit)) * 0.05);
}, { passive: false });
viewport.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
  if (isFullscreen() && event.key === 'Tab') viewer.classList.add('fullscreen-controls-visible');
  if (isFullscreen() && ['Enter', ' '].includes(event.key)) {
    event.preventDefault(); viewer.classList.toggle('fullscreen-controls-visible'); return;
  }
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '_', 'r', 'R', 'f', 'F'];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  if (event.key.toLowerCase() === 'f') { toggleFullscreen(); return; }
  if (!ready) return;
  if (event.key.toLowerCase() === 'r') aimView(DEFAULT_VIEW);
  else if (['+', '='].includes(event.key)) zoom(-5);
  else if (['-', '_'].includes(event.key)) zoom(5);
  else aimView({ ...view, yaw: view.yaw + (event.key === 'ArrowLeft' ? 5 : event.key === 'ArrowRight' ? -5 : 0), pitch: view.pitch + (event.key === 'ArrowUp' ? 5 : event.key === 'ArrowDown' ? -5 : 0) });
});

function isFullscreen() { return document.fullscreenElement === viewer || immersive; }
function fallbackFullscreen(enabled) {
  immersive = enabled; viewer.classList.toggle('is-immersive', enabled); document.body.classList.toggle('immersive-open', enabled);
  syncFullscreen();
}
function syncFullscreen() {
  const fullscreen = isFullscreen();
  if (fullscreen !== (fullscreenButton.getAttribute('aria-pressed') === 'true')) {
    fullscreenTap = null;
    viewer.classList.remove('fullscreen-controls-visible');
    if (fullscreen) viewport.focus({ preventScroll: true });
  }
  if (!fullscreen) motion.stop();
  fullscreenButton.setAttribute('aria-pressed', String(fullscreen)); updateLabels(); engine?.resize();
}
async function toggleFullscreen() {
  if (fullscreenPending) return;
  if (document.fullscreenElement === viewer) {
    await document.exitFullscreen().catch(() => {});
    syncFullscreen();
    return;
  }
  if (immersive) { fallbackFullscreen(false); return; }
  // Request iOS sensor access with the same user gesture, before awaiting Web Fullscreen.
  motion.start(true);
  if (!viewer.requestFullscreen) { fallbackFullscreen(true); return; }
  fullscreenPending = true;
  try { await viewer.requestFullscreen(); }
  catch { if (!viewerPage.hidden) fallbackFullscreen(true); }
  finally { fullscreenPending = false; syncFullscreen(); }
}
fullscreenButton.addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', syncFullscreen);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && immersive && !event.defaultPrevented) { fallbackFullscreen(false); fullscreenButton.focus(); } });

function clearLibrary() {
  libraryController?.abort(); librarySerial++; libraryOwner = null; nextCursor = null; libraryBusy = false;
  $('#ai-items').replaceChildren(); $('#ai-more').hidden = true; $('#ai-more').disabled = false;
}
function libraryMessage(text) { $('#ai-feedback').textContent = t(text); }
async function fetchLibrary(append = false) {
  if (libraryBusy) return;
  libraryBusy = true; $('#ai-more').disabled = true;
  libraryController?.abort(); const controller = new AbortController(); libraryController = controller;
  const serial = ++librarySerial;
  $('#ai-login').hidden = true; libraryMessage('正在读取 AI 作品…');
  try {
    const session = await requestJSON('/api/image/session', { signal: controller.signal });
    if (!session.user) { clearLibrary(); $('#ai-login').hidden = false; libraryMessage('请先登录，再导入 AI 生图作品。'); return; }
    if (append && libraryOwner !== session.user.id) { clearLibrary(); libraryMessage('账号已变化，请重新选择作品。'); return; }
    libraryOwner = session.user.id;
    const params = new URLSearchParams({ source: 'image', limit: '18' });
    if (append && nextCursor) params.set('cursor', nextCursor);
    const result = await requestJSON('/api/image/hub/assets?' + params, { signal: controller.signal });
    if (controller.signal.aborted || serial !== librarySerial || !dialog.open) return;
    if (result.user_id !== libraryOwner) { clearLibrary(); libraryMessage('账号已变化，请重新选择作品。'); return; }
    if (result.partial || result.sources?.some(source => source.status !== 'ok')) throw new Error('AI 作品暂时无法读取，请稍后重试。');
    if (!append) $('#ai-items').replaceChildren();
    for (const item of result.items) {
      if (item.source !== 'image' || !/^[a-f0-9]{32}$/.test(item.id)) continue;
      const button = document.createElement('button'); button.type = 'button'; button.className = 'ai-item';
      const image = document.createElement('img'); image.alt = ''; image.loading = 'lazy'; image.decoding = 'async';
      image.src = assetThumbnailPath(item.id); image.addEventListener('error', () => image.remove(), { once: true });
      const title = document.createElement('span'); title.textContent = item.title || t('未命名作品'); title.setAttribute('data-strgo-user-content', '');
      button.append(image, title);
      button.addEventListener('click', () => {
        const source = { kind: 'ai', assetId: item.id, url: assetPath(item.id), name: item.title || t('AI 生图作品'), content: '', owner: libraryOwner };
        dialog.close(); openPanorama(source);
      });
      $('#ai-items').append(button);
    }
    nextCursor = result.next_cursor; $('#ai-more').hidden = !nextCursor;
    libraryMessage($('#ai-items').childElementCount ? '支持不同宽高比，图片会保留原比例。' : '还没有作品，先去 AI 生图创作一张全景。');
  } catch (error) {
    if (!controller.signal.aborted && serial === librarySerial) {
      $('#ai-items').replaceChildren(); $('#ai-more').hidden = true; nextCursor = null;
      if (error.status === 401) $('#ai-login').hidden = false;
      libraryMessage(error.status === 401 ? '请先登录，再导入 AI 生图作品。' : error.message);
    }
  } finally {
    if (serial === librarySerial) { libraryBusy = false; $('#ai-more').disabled = false; }
  }
}
$('#open-ai').addEventListener('click', () => { clearLibrary(); dialog.showModal(); fetchLibrary(); });
$('#close-ai').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { clearLibrary(); $('#open-ai').focus(); });
$('#ai-more').addEventListener('click', () => fetchLibrary(true));

function clearPrivate() {
  if (privateOwner || retrySource?.kind === 'ai') {
    version.next(); loadController?.abort(); privateOwner = null; current = null;
    engine?.clear(); setReady(false); $('#fallback').hidden = false; viewport.dataset.source = 'campus';
    sourceSize = { width: 1774, height: 887 }; $('#source-coverage').hidden = true;
    $('#source-name').textContent = t(campus.name); $('#source-kind').textContent = t('校园全景'); $('#source-info').textContent = '1774 × 887 · 2:1';
    $('#source-content').textContent = ''; $('#source-content').hidden = true; $('#save-current').hidden = true;
    retrySource = campus; status('正在载入全景…'); return true;
  }
  return false;
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { fullscreenTap = null; motion.stop(); if (dialog.open) dialog.close(); clearPrivate(); savedItems.clearPrivate(); pointers.clear(); viewport.classList.remove('dragging'); }
  else {
    if (!viewerPage.hidden && !current) load(campus);
    if (ready && isFullscreen()) motion.start();
    engine?.resize(); savedItems.refreshAccount();
  }
});
window.addEventListener('focus', async () => {
  savedItems.refreshAccount();
  if (!privateOwner && !dialog.open) return;
  const owner = privateOwner || libraryOwner;
  try {
    const session = await requestJSON('/api/image/session');
    if (session.user?.id !== owner) { if (dialog.open) dialog.close(); if (clearPrivate() && !viewerPage.hidden) load(campus); }
  } catch { if (dialog.open) dialog.close(); if (clearPrivate() && !viewerPage.hidden) load(campus); }
});
window.addEventListener('pagehide', event => {
  motion.stop();
  if (dialog.open) dialog.close(); clearPrivate(); savedItems.clearPrivate();
  if (!event.persisted) { disposed = true; version.next(); loadController?.abort(); engine?.dispose(); savedItems.dispose(); }
});
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  if (!viewerPage.hidden && !current) load(campus);
  if (ready && isFullscreen()) motion.start();
  savedItems.refreshAccount();
});
window.addEventListener('strgo:localechange', updateLabels);
setReady(false); setView(DEFAULT_VIEW);
const imageId = requestedImage(location.search);
if (imageId) {
  // URLs carry an opaque ID only. No arbitrary remote URLs or signed assets.
  openPanorama({ kind: 'ai', assetId: imageId, url: assetPath(imageId), name: t('AI 生图作品') });
}
