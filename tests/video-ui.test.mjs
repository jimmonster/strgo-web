import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';

const source = readFileSync(new URL('../src/video/app.js', import.meta.url), 'utf8').replace(/^import .*;\r?\n/gm, '').replace(/^start\(\);\r?$/m, '');
const html = readFileSync(new URL('../src/video/index.html', import.meta.url), 'utf8');
const workflows = [
  { id: 'int8', title: 'H3 极速', url: 'https://www.autodl.art/large-model/comfyui/int8', fields: [
    { name: 'prompt', kind: 'text', required: true, max_length: 15000 },
    { name: 'duration', kind: 'integer', required: false, min: 1, max: 15, default: 5 },
    { name: 'resolution', kind: 'text', required: false, options: ['768p竖', '768p横'], default: '768p竖' },
    { name: 'seed', kind: 'integer', required: false, min: 0, max: 100000000000000000 },
    ...Array.from({ length: 6 }, (_, slot) => ({ name: 'ref_image_' + slot, kind: 'image', slot, required: slot === 0 })),
    ...Array.from({ length: 3 }, (_, slot) => ({ name: 'ref_audio_' + slot, kind: 'audio', slot, required: false })),
  ] },
  { id: 'text', title: '文生视频', url: 'https://www.autodl.art/large-model/comfyui/text', fields: [{ name: 'prompt', kind: 'text', required: true }] },
  { id: 'motion', title: '动作迁移', url: 'https://www.autodl.art/large-model/comfyui/motion', fields: [
    { name: 'ref_image', kind: 'image', slot: 0, required: true }, { name: 'ref_video', kind: 'video', slot: 0, required: true, accept: ['video/mp4'] },
  ] },
  { id: 'indextts2-v1', title: 'IndexTTS2', url: 'https://www.autodl.art/large-model/comfyui/indextts2-v1', fields: [
    { name: 'prompt_text', kind: 'text', required: true, max_length: 2048 },
    { name: 'emo_ref_audio', kind: 'audio', slot: 0, required: false }, { name: 'prompt_simple', kind: 'audio', slot: 1, required: true },
    { name: 'emo_control_method', kind: 'text', required: true, options: ['音色相同', '情感向量'], default: '音色相同' },
  ] },
];
function fixture({ failDelete = false, deferInputs = false } = {}) {
  const { document, window } = parseHTML(html);
  Object.defineProperty(window.HTMLSelectElement.prototype, 'value', { configurable: true,
    get() { return this.getAttribute('data-value') ?? this.querySelector('option[selected]')?.getAttribute('value') ?? this.querySelector('option')?.getAttribute('value') ?? ''; },
    set(value) { this.setAttribute('data-value', String(value)); } });
  for (const element of document.querySelectorAll('dialog')) {
    element.showModal = () => { element.open = true; };
    element.close = () => { element.open = false; element.dispatchEvent(new window.Event('close')); };
  }
  window.HTMLElement.prototype.checkValidity = () => true;
  window.HTMLElement.prototype.reportValidity = () => true;
  const storage = new Map(), requests = [];
  let resolveInputs;
  const requestJSON = async (path, options = {}) => {
    requests.push({ path, ...options });
    if (failDelete && options.method === 'DELETE') throw new Error('Connection lost');
    if (deferInputs && path.endsWith('/inputs')) return new Promise(resolve => { resolveInputs = resolve; });
    return {};
  };
  const build = new Function('document', 'localStorage', 'requestJSON', 'setInterval', 'fixtureWorkflows', `${source}\nsession={user:{id:'owner',role:'admin'},csrf:'test'};workflows=fixtureWorkflows;allowed=true;ready=true;renderWorkflowOptions('int8');renderFields();return { references, prepareJob, scalarValues, jobCard, previewVideo, clearReference, clearPrivate, loadReferences };`);
  const app = build(document, { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) }, requestJSON, () => 1, structuredClone(workflows));
  const select = id => { document.querySelector('#workflow').value = id; document.querySelector('#workflow').onchange(); };
  return { document, app, select, requests, resolveInputs: value => resolveInputs(value) };
}

test('selecting a workflow renders its exact reference count, constraints and defaults', () => {
  const { document, app } = fixture();
  assert.equal(document.querySelectorAll('#image-slots .media-slot').length, 6);
  assert.equal(document.querySelectorAll('#audio-slots .media-slot').length, 3);
  assert.equal(document.querySelector('.video-group').hidden, true);
  assert.equal(document.querySelector('#prompt').maxLength, 15000);
  assert.equal(document.querySelector('[name=duration]').value, '5');
  assert.equal(document.querySelector('[name=resolution]').value, '0');
  document.querySelector('[name=seed]').value = '99999999999999999';
  assert.equal(app.scalarValues().seed, '99999999999999999');
});

test('cached references survive switching and are omitted from text-only jobs', () => {
  const { document, app, select } = fixture();
  app.references.image[0] = { name: 'cached.png', url: '/private/image', asset: { id: 'a'.repeat(32) } };
  select('text');
  assert.equal(document.querySelector('.image-group').hidden, true);
  document.querySelector('#prompt').value = 'A garden';
  app.prepareJob();
  assert.equal(document.querySelector('#confirm').open, true);
  assert.match(document.querySelector('#confirm-workflow').textContent, /0 份参考素材/);
  select('int8');
  assert.equal(document.querySelectorAll('#image-slots .has-file').length, 1);
});

test('motion workflows require their video and image without adding an unsupported prompt', () => {
  const { document, app, select } = fixture();
  select('motion');
  assert.equal(document.querySelector('#prompt-section').hidden, true);
  assert.equal(document.querySelectorAll('#video-slots input').length, 1);
  assert.equal(document.querySelector('#video-slots input').getAttribute('accept'), 'video/mp4');
  assert.deepEqual(app.scalarValues(), {});
  app.prepareJob();
  assert.equal(document.querySelector('#confirm').open, undefined);
  assert.match(document.querySelector('#notice').textContent, /必填素材/);
});

test('IndexTTS uses the text and named audio roles from its contract', () => {
  const { document, app, select } = fixture();
  select('indextts2-v1');
  assert.equal(document.querySelector('#prompt').name, 'prompt_text');
  assert.equal(document.querySelector('#prompt').maxLength, 2048);
  assert.match(document.querySelector('#audio-slots').textContent, /音色参考/);
  assert.equal(document.querySelectorAll('#image-slots .media-slot').length, 0);
  document.querySelector('#prompt').value = '你好';
  assert.deepEqual(app.scalarValues(), { prompt_text: '你好', emo_control_method: '音色相同' });
});

test('workflow parameter values and text drafts restore independently', () => {
  const { document, select } = fixture();
  document.querySelector('[name=duration]').value = '12';
  document.querySelector('#prompt').value = 'Saved prompt';
  document.querySelector('#prompt').oninput();
  select('text');
  document.querySelector('#prompt').value = 'Another prompt';
  document.querySelector('#prompt').oninput();
  select('int8');
  assert.equal(document.querySelector('[name=duration]').value, '12');
  assert.equal(document.querySelector('#prompt').value, 'Saved prompt');
  select('text');
  assert.equal(document.querySelector('#prompt').value, 'Another prompt');
});

test('result lists request no media; opening creates the correct player', () => {
  const { document, app } = fixture();
  const job = { id: 'b'.repeat(32), title: 'Saved result', prompt: '', created: 1, status: 'complete' };
  const card = app.jobCard(job, '/api/image/video/jobs/example/0.wav');
  assert.equal(card.querySelectorAll('video,audio,source').length, 0);
  app.previewVideo(job, '/api/image/video/jobs/example/0.wav');
  assert.ok(document.querySelector('#preview audio'));
  document.querySelector('#preview audio').pause = () => {};
  document.querySelector('#preview audio').load = () => {};
  document.querySelector('[data-close=preview]').onclick();
  assert.equal(document.querySelectorAll('#preview audio').length, 0);
});

test('failed cache deletion preserves the selected reference', async () => {
  const { document, app } = fixture({ failDelete: true });
  const reference = { name: 'reference.png', url: '/private/image', asset: { id: 'a'.repeat(32) } };
  app.references.image[0] = reference;
  await app.clearReference('image', 0);
  assert.equal(app.references.image[0], reference);
  assert.equal(document.querySelectorAll('#image-slots .has-file').length, 1);
  assert.match(document.querySelector('#notice').textContent, /删除未完成/);
});

test('clearing a session removes admin data and rejects delayed reference restoration', async () => {
  const env = fixture({ deferInputs: true });
  env.document.querySelector('#admin').hidden = false;
  env.document.querySelector('#enabled').textContent = 'Private configuration';
  const pending = env.app.loadReferences();
  env.app.clearPrivate();
  env.resolveInputs({ inputs: [{ kind: 'image', slot: 0, name: 'old-account.png', id: 'a'.repeat(32), mime: 'image/png', sha256: 'hash' }] });
  await pending;
  assert.equal(env.document.querySelector('#admin').hidden, true);
  assert.equal(env.document.querySelector('#enabled').textContent, '');
  assert.equal(env.app.references.image[0], null);
});

test('input type shortcuts keep drafts, exclude incompatible templates and never create jobs', () => {
  const { document, requests } = fixture();
  const prompt = document.querySelector('#prompt');
  prompt.value = '保留原描述'; prompt.oninput();
  document.querySelector('[data-input-type="text"]').click();
  assert.equal(document.querySelector('#workflow').value, 'text');
  assert.equal(document.querySelectorAll('#workflow option').length, 1);
  assert.equal(document.querySelector('#media-hint').hidden, true);
  document.querySelector('[data-input-type="image"]').click();
  assert.equal(prompt.value, '保留原描述');
  document.querySelector('[data-input-type="video"]').click();
  assert.equal(document.querySelector('#workflow').value, 'motion');
  assert.equal(requests.length, 0);
});

test('missing video is identified as a video, not an audio reference', () => {
  const { document, app, select } = fixture();
  select('motion'); app.references.image[0] = { name:'a', url:'/image' }; app.prepareJob();
  assert.match(document.querySelector('#input-feedback').textContent, /参考视频 1/);
  assert.equal(document.querySelector('#confirm').open, undefined);
});
