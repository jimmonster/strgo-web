import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DEFAULT_VIEW, normalizeView, dragView, pinchView, viewDirection, panoramaCameraFov, validateFile, validateDimensions, textureDimensions, panoramaTextureLayout, aspectRatio, requestedImage, assetPath, SelectionVersion } from '../src/panorama/core.js';
import { panoramaDraft, panoramaPath } from '../src/image-playground/hub-links.js';
import { panoramaCopy } from '../src/shared/panorama-copy.js';
import { filterEntries } from '../src/shared/catalog.js';
import { translate } from '../src/shared/i18n.js';
import { itemText, MAX_TITLE_LENGTH, MAX_CONTENT_LENGTH } from '../src/panorama/store.js';
import { matchesPanorama } from '../src/panorama/items.js';
import { panoramaPrompt } from '../src/panorama/generation.js';
import { deviceLook } from '../src/panorama/motion.js';

test('phone orientation tracks heading and tilt in portrait and landscape', () => {
  const check = (angles, yaw, pitch) => {
    const look = deviceLook(angles);
    assert.ok(Math.abs(look.yaw - yaw) < 1e-8);
    assert.ok(Math.abs(look.pitch - pitch) < 1e-8);
  };
  check({ alpha: 0, beta: 90, gamma: 0 }, 0, 0);
  check({ alpha: 270, beta: 0, gamma: 90 }, 0, 0);
  check({ alpha: 90, beta: 0, gamma: -90 }, 0, 0);
  check({ alpha: 10, beta: 110, gamma: 0 }, 10, 20);
  check({ alpha: 100, beta: 180, gamma: -70 }, 10, 20);
  check({ alpha: 350, beta: 60, gamma: 0 }, -10, -30);
  assert.deepEqual(deviceLook({ alpha: 20, beta: 0, gamma: 0 }), { yaw: null, pitch: -90 });
  assert.equal(deviceLook({ alpha: null, beta: 90, gamma: 0 }), null);
  assert.equal(deviceLook({ alpha: 0, beta: Infinity, gamma: 0 }), null);
});

test('panorama generation appends the selected server template and validates the combined prompt', () => {
  assert.equal(panoramaPrompt('  校园喷泉  ', '  360° panorama, equirectangular  '), '校园喷泉\n\n360° panorama, equirectangular');
  for (const [scene, template] of [['', 'template'], ['x'.repeat(4001), 'template'], ['scene', ''], ['scene', 'x'.repeat(8000)]]) {
    assert.throws(() => panoramaPrompt(scene, template));
  }
});

test('fixed viewpoint rendering has a narrowly scoped production frame and WASM policy', async () => {
  const deploy = await readFile(new URL('../deploy.sh', import.meta.url), 'utf8');
  const policies = [...deploy.matchAll(/add_header Content-Security-Policy "([^"]+)"/g)].map(match => match[1]);
  assert.equal(policies.length, 2);
  assert.match(policies[0], /frame-src 'self'/);
  assert.doesNotMatch(policies[0], /wasm-unsafe-eval|unsafe-inline/);
  assert.match(policies[1], /worker-src 'self' blob:/);
  assert.match(policies[1], /connect-src 'self' data:/);
  assert.match(policies[1], /frame-ancestors 'self'/);
  assert.match(policies[1], /script-src 'self' 'wasm-unsafe-eval'/);
  assert.doesNotMatch(policies[1], /'unsafe-eval'|'unsafe-inline'/);
  assert.match(deploy, /location = \/360\/fixed-render\.html/);
});

test('saved panorama titles and content validate without interpreting user text', () => {
  assert.deepEqual(itemText('  <script>my title</script>  ', ' hello\n世界 '), { name: '<script>my title</script>', content: 'hello\n世界' });
  assert.deepEqual(itemText('a'.repeat(MAX_TITLE_LENGTH), 'x'.repeat(MAX_CONTENT_LENGTH)), { name: 'a'.repeat(MAX_TITLE_LENGTH), content: 'x'.repeat(MAX_CONTENT_LENGTH) });
  for (const name of ['', '  ', 'a'.repeat(MAX_TITLE_LENGTH + 1)]) assert.throws(() => itemText(name));
  assert.throws(() => itemText('title', 'x'.repeat(MAX_CONTENT_LENGTH + 1)));
});

test('the gallery searches title and multiline descriptions with Unicode normalization', () => {
  const item = { name: 'Ｃａｍｐｕｓ 全景', content: '第一行\n山谷和 Lake' };
  for (const query of ['  CAMPUS  ', '全景', '山谷', 'lake', '']) assert.ok(matchesPanorama(item, query));
  assert.equal(matchesPanorama(item, '不存在'), false);
  assert.equal(matchesPanorama({ name: '只有标题' }, '描述'), false);
});

test('panorama angles wrap continuously, clamp at poles and reject nonfinite inputs', () => {
  assert.deepEqual(normalizeView({ yaw: -721, pitch: 100, fov: 0 }), { yaw: 359, pitch: 85, fov: 35 });
  assert.deepEqual(normalizeView({ yaw: Infinity, pitch: NaN, fov: undefined }), DEFAULT_VIEW);
  assert.equal(normalizeView({ ...DEFAULT_VIEW, yaw: 720 }).yaw, 0);
  assert.equal(normalizeView({ ...DEFAULT_VIEW, pitch: -900, fov: 900 }).pitch, -85);
});
test('mouse and touch gestures scale to the viewport, pinch zoom is bounded', () => {
  assert.deepEqual(dragView(DEFAULT_VIEW, 100, 50, 500), { yaw: 15, pitch: 7.5, fov: 75 });
  assert.equal(pinchView(DEFAULT_VIEW, 100, 200).fov, 37.5);
  assert.equal(pinchView(DEFAULT_VIEW, 200, 1).fov, 100);
  assert.equal(pinchView(DEFAULT_VIEW, 1, 200).fov, 35);
  assert.deepEqual(pinchView(DEFAULT_VIEW, 0, 0), DEFAULT_VIEW);
});
test('spherical camera directions face the texture center and stay normalized', () => {
  assert.deepEqual(viewDirection(DEFAULT_VIEW), [-1, 0, 0]);
  for (const yaw of [0, 90, 180, 359]) for (const pitch of [-85, 0, 85]) {
    assert.ok(Math.abs(Math.hypot(...viewDirection({ yaw, pitch })) - 1) < 1e-12);
  }
});
test('imports accept different aspect ratios while enforcing format and size limits', () => {
  for (const type of ['image/jpeg', 'image/png', 'image/webp']) validateFile({ size: 100, type });
  validateFile({ size: 100, type: '', name: '校园.WEBP' });
  for (const file of [{size:0,type:'image/png'}, {size:41*1024*1024,type:'image/png'}, {size:100,type:'image/svg+xml'}, {size:100,type:'',name:'bad.html'}]) assert.throws(() => validateFile(file));
  for (const size of [[1774,887], [2048,1024], [16384,8192], [8192,16384], [2001,1000], [1000,1000], [1920,1080], [1080,1920]]) validateDimensions(...size);
  for (const size of [[0,0], [16386,8193], [16384,8193], [NaN,1], [1024,-1]]) assert.throws(() => validateDimensions(...size));
});
test('GPU texture sizes honor hardware limits without upscaling', () => {
  assert.deepEqual(textureDimensions(8192,4096,2048), {width:2048,height:1024});
  assert.deepEqual(textureDimensions(1774,887,4096), {width:1774,height:887});
});
test('panorama layouts preserve source proportions and center uncovered angles within GPU limits', () => {
  assert.deepEqual(panoramaTextureLayout(2048,1024,8192), {width:2048,height:1024,x:0,y:0,drawWidth:2048,drawHeight:1024});
  assert.deepEqual(panoramaTextureLayout(1000,1000,8192), {width:2000,height:1000,x:500,y:0,drawWidth:1000,drawHeight:1000});
  assert.deepEqual(panoramaTextureLayout(4000,1000,8192), {width:4000,height:2000,x:0,y:500,drawWidth:4000,drawHeight:1000});
  for (const [width,height] of [[1920,1080], [1080,1920], [16384,8192], [8192,16384], [2,16384]]) {
    const layout=panoramaTextureLayout(width,height,2048);
    assert.equal(layout.width,layout.height*2);
    assert.ok(layout.width<=2048 && layout.drawWidth<=width && layout.drawHeight<=height);
    assert.ok(Math.abs(layout.drawWidth/layout.drawHeight-width/height)<1e-10);
    assert.ok(layout.x>=0 && layout.y>=0);
  }
  assert.equal(aspectRatio(1774,887),'2:1');
  assert.equal(aspectRatio(1920,1080),'16:9');
  assert.equal(aspectRatio(1080,1920),'9:16');
});
test('AI links accept opaque IDs only, panorama drafts never override job reuse', () => {
  const id='a'.repeat(32);
  assert.equal(panoramaPath(id),'/360/?image='+id);
  assert.equal(requestedImage('?image='+id),id);
  assert.equal(assetPath(id),'/api/image/assets/'+id);
  for (const bad of ['https://evil.test/x','../session','<img>',id+'/x','']) {
    assert.equal(panoramaPath(bad),null); assert.equal(requestedImage('?image='+encodeURIComponent(bad)),null); assert.throws(()=>assetPath(bad));
  }
  assert.equal(panoramaDraft('?panorama=1').size,'2048x1024');
  assert.match(panoramaDraft('?panorama=1').prompt,/等距柱状投影/);
  assert.equal(panoramaDraft('?panorama=0'),null);
  assert.equal(panoramaDraft('?panorama=1&reuse='+id),null);
});
test('a newer selection invalidates both stale success and stale failure', async () => {
  const selection=new SelectionVersion(); const old=selection.next(); const latest=selection.next();
  await Promise.resolve(); assert.equal(selection.isCurrent(old),false); assert.equal(selection.isCurrent(latest),true);
  selection.next(); assert.equal(selection.isCurrent(latest),false);
});
test('panorama UI and catalog entries cover the five site languages', async () => {
  const registry=JSON.parse(await readFile(new URL('../content/app-registry.json',import.meta.url),'utf8'));
  const keys=Object.keys(panoramaCopy.en);
  for (const locale of ['zh-TW','en','ja','ko']) {
    assert.deepEqual(Object.keys(panoramaCopy[locale]),keys);
    for (const key of keys) assert.ok(panoramaCopy[locale][key]);
    const name=translate('360° 全景',locale);
    assert.ok(filterEntries(registry.entries,{query:name}).some(entry=>entry.id==='S09'));
  }
});


test('panorama perspective is narrower at both poles and on ultrawide screens', () => {
  const fov = (pitch, aspect = 16/9) => panoramaCameraFov({ pitch, fov: 75 }, aspect);
  assert.equal(fov(0), 75);
  assert.ok(fov(60) < fov(45) && fov(80) < fov(60));
  assert.equal(fov(80), fov(-80));
  assert.ok(fov(0, 3) < fov(0));
  assert.ok(fov(80, .5) <= 58);
  assert.equal(panoramaCameraFov({pitch: 80, fov: 35}, 16/9), 35);
});
