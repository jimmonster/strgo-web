import { requestJSON } from '/shared/catalog.js';

const $ = id => document.getElementById(id);
const api = '/api/image/video', adminApi = '/api/image/admin/video';
const labels = {
  duration: '生成时长（秒）', audio_duration: '生成时长（秒）', video_duration: '生成时长（秒）',
  style_preset: '风格预设', prompt_text: '配音文本', emo_control_method: '情绪控制方式', emo_random: '随机情绪',
  emo_happy: '喜悦', emo_angry: '愤怒', emo_sad: '悲伤', emo_afraid: '恐惧', emo_disgusted: '厌恶', emo_melancholic: '低落', emo_surprised: '惊讶', emo_calm: '平静',
  resolution: '分辨率 / 画幅', seed: '随机种子', random_seed: '随机种子', noise_seed: '随机种子', mode: '生成模式',
};
const durationNames = ['duration', 'video_duration', 'audio_duration'];
const pendingGrants = new Map();
const statuses = { queued: '排队中', submitting: '提交中', running: '生成中', saving: '正在保存', complete: '已保存', failed: '失败', unknown: '结果待核实，请检查 AutoDL 任务' };
const references = { image: Array(9).fill(null), audio: Array(3).fill(null), video: Array(1).fill(null) };
const mediaLabels = { image: '参考图', audio: '参考音频', video: '参考视频' };
const fieldLabels = { first_frame: '首帧', last_frame: '尾帧', prompt_simple: '音色参考', emo_ref_audio: '情绪参考' };
let catalog = [], enabledWorkflows = [], catalogBusy = false;
let session, workflows = [], allowed = false, ready = false, pending, sending = false;
let offset = 0, latest = '', serial = 0, timer, keyRevision = 0;
let memberSearchRevision = 0, inputType = 'all';

function node(tag, text, attributes = {}) {
  const element = document.createElement(tag);
  if (text != null) element.textContent = text;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
}
function userText(tag, text, attributes = {}) { return node(tag, text, { ...attributes, 'data-strgo-user-content': '' }); }
function option(value, text) { return userText('option', text, { value }); }
async function request(path, method = 'GET', body) {
  if (!path.startsWith(adminApi + '/workflows') && path !== adminApi + '/catalog') return requestJSON(path, { method, body, csrf: session?.csrf });
  const response = await fetch(path, { method, credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(60000),
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session?.csrf || '' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  if (!(response.headers.get('content-type') || '').includes('application/json')) throw new Error('账号服务暂时不可用，请稍后重试。');
  const value = await response.json();
  if (!response.ok) { const error = new Error(typeof value.error === 'string' ? value.error : '工作流操作失败。'); error.status = response.status; throw error; }
  return value;
}
function notice(text) { $('notice').textContent = text; $('notice').hidden = !text; }
function activeWorkflow() { return workflows.find(workflow => workflow.id === $('workflow').value); }
function mediaField(kind, slot) { return activeWorkflow()?.fields.find(field => field.kind === kind && field.slot === slot); }
function preferenceKey() { return 'strgo:video:settings:' + session.user.id; }
function preferences() {
  try { const saved = JSON.parse(localStorage.getItem(preferenceKey()) || '{}'); return saved && typeof saved === 'object' ? saved : {}; } catch { return {}; }
}
function updatePromptCount() {
  $('prompt-count').textContent = $('prompt').value.length + ' / ' + $('prompt').maxLength;
  $('video-example').hidden = !!$('prompt').value || promptField()?.name !== 'prompt';
}
const inputTypes = { all: '全部', text: '只写文字', image: '用图片', video: '用视频', audio: '用音频' };
function supportsInput(workflow, kind) {
  if (kind === 'all') return true;
  if (kind === 'text') return workflow.fields.some(f => f.name === 'prompt' && f.kind === 'text')
    && !workflow.fields.some(f => f.required && Object.hasOwn(references, f.kind));
  return workflow.fields.some(f => f.kind === kind);
}
function renderInputTypes() {
  const kinds = Object.keys(inputTypes).filter(kind => workflows.some(w => supportsInput(w, kind)));
  if (!kinds.includes(inputType)) inputType = 'all';
  $('input-types').hidden = kinds.length < 3 || workflows.length < 2;
  if ($('input-types').hidden) inputType = 'all';
  $('input-types').replaceChildren(...kinds.map(kind => {
    const button = node('button', inputTypes[kind], { type: 'button', 'data-input-type': kind, 'aria-pressed': String(kind === inputType) });
    button.onclick = () => {
      saveParameterPreferences(); inputType = kind; $('workflow-search').value = '';
      renderWorkflowOptions(); pending = null; renderFields(); saveParameterPreferences();
    };
    return button;
  }));
}
function renderWorkflowOptions(selected = $('workflow').value) {
  renderInputTypes();
  const query = $('workflow-search').value.trim().toLowerCase();
  const matches = workflows.filter(item => supportsInput(item, inputType) && (item.title + ' ' + item.id).toLowerCase().includes(query));
  $('workflow').replaceChildren(...(matches.length ? matches.map(entry => option(entry.id, entry.title)) : [option('', '没有匹配的工作流')]));
  $('workflow').disabled = !matches.length;
  $('workflow').value = matches.some(item => item.id === selected) ? selected : matches[0]?.id || '';
  $('generate-button').disabled = !matches.length;
}
function integerChoices(field) {
  if (field.kind !== 'integer') return null;
  const min = Math.ceil(field.min), max = Math.floor(field.max);
  const count = max - min + 1;
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || count < 1 || count > 100) return null;
  return Array.from({ length: count }, (_, index) => min + index);
}
function control(field, title = labels[field.name] || field.name, range = null) {
  const label = node('label', title);
  let input;
  const choices = field.options || (field.kind === 'boolean' ? [true, false] : range);
  if (choices) {
    input = node('select');
    input.append(option('', field.required ? '请选择' : '使用默认值'));
    choices.forEach((value, index) => {
      const text = typeof value === 'number' && durationNames.includes(field.name) ? value + ' 秒' : String(value);
      input.append(option(range ? value : index, text));
    });
    if (choices.includes(field.default)) input.value = String(range ? field.default : choices.indexOf(field.default));
  } else if (field.kind === 'integer' || field.kind === 'number') {
    input = node('input', null, { type: 'number', step: field.kind === 'integer' ? '1' : 'any' });
    for (const name of ['min', 'max']) if (field[name] != null) input[name] = field[name];
    if (Number.isFinite(field.default)) input.value = field.default;
  } else {
    input = node('input', null, { type: 'text' });
    input.maxLength = Math.min(100000, field.max_length || 20000);
    if (typeof field.default === 'string') input.value = field.default;
  }
  input.required = field.required; input.name = field.name; input.setAttribute('form', 'generate');
  label.append(input); return label;
}
function promptField() { return activeWorkflow()?.fields.find(field => ['prompt', 'prompt_text'].includes(field.name) && field.kind === 'text'); }
function scalarFields() { return activeWorkflow()?.fields.filter(field => !Object.hasOwn(references, field.kind) && field.name !== promptField()?.name) || []; }
function parameterInputs() { return $('fields').querySelectorAll('input[name],select[name]'); }
function renderFields() {
  const workflow = activeWorkflow(), saved = preferences();
  const extra = scalarFields();
  const duration = durationNames.map(name => extra.find(field => field.name === name)).find(Boolean);
  const resolution = extra.find(field => field.name === 'resolution');
  for (const [id, title, field] of [['duration-choice', '生成时长', duration], ['resolution-choice', '视频分辨率', resolution]]) {
    $(id).hidden = !field;
    const range = field && !field.options ? integerChoices(field) : null;
    if (field && (field.options || range || field.kind === 'boolean')) {
      $(id).replaceChildren(control(field, title, range));
      extra.splice(extra.indexOf(field), 1);
    } else {
      const label = node('label', title);
      const select = node('select', null, { disabled: '' });
      select.append(option('', field ? '见下方参数' : '不适用'));
      label.append(select);
      $(id).replaceChildren(label);
    }
  }
  $('extra-fields').replaceChildren(...extra.map(field => control(field)));
  $('extra-options').hidden = !extra.length;
  $('extra-options').open = extra.some(field => field.required);
  const savedValues = saved.byWorkflow?.[workflow?.id] || (saved.workflowId === workflow?.id ? saved.values : null);
  if (savedValues && typeof savedValues === 'object') {
    for (const input of parameterInputs()) {
      const value = savedValues[input.name];
      if (typeof value === 'string' && (!input.options || [...input.options].some(option => option.value === value))) input.value = value;
    }
  }
  const prompt = promptField();
  $('input-feedback').textContent = '';
  $('prompt-section').hidden = !prompt;
  $('prompt').required = !!prompt?.required;
  $('prompt').maxLength = Math.min(100000, prompt?.max_length || 20000);
  $('prompt').minLength = prompt?.min_length || 0;
  $('prompt').name = prompt?.name || 'prompt';
  document.querySelector('.prompt-label').textContent = (prompt?.name === 'prompt_text' ? '配音文本' : '视频提示词') + (prompt?.required ? ' · 必填' : ' · 选填');
  $('prompt').value = saved.drafts?.[workflow?.id] || '';
  updatePromptCount();
  const counts = Object.entries(references).map(([kind]) => [kind, workflow?.fields.filter(field => field.kind === kind).length || 0]);
  const required = workflow?.fields.filter(field => field.required && Object.hasOwn(references, field.kind)) || [];
  $('media-hint').hidden = !counts.some(([,count]) => count);
  $('workflow-summary').textContent = !workflow ? (workflows.length ? '没有匹配的工作流' : '暂无可用视频工作流。')
    : required.length ? '必填素材 · ' + required.map(mediaLabel).join('、')
    : $('media-hint').hidden ? '纯文本生成，无需参考素材' : '参考素材可以不填。';
  $('workflow-source').hidden = !workflow;
  if (workflow) $('workflow-source').href = workflow.url;
  $('generate-button').textContent = workflow?.id.startsWith('indextts') ? '生成配音' : '开始生成';
  renderSlots();
}
function saveParameterPreferences() {
  if (!activeWorkflow()) return;
  try {
    const values = Object.fromEntries([...parameterInputs()].map(input => [input.name, input.value]));
    const saved = preferences(), workflowId = activeWorkflow()?.id;
    localStorage.setItem(preferenceKey(), JSON.stringify({ ...saved, workflowId, values, byWorkflow: { ...saved.byWorkflow, [workflowId]: values }, drafts: { ...saved.drafts, [workflowId]: $('prompt').value } }));
  } catch { /* Parameter settings remain active for this page. */ }
}
async function loadWorkflows() {
  const owner = session?.user?.id;
  const data = await request(api + '/workflows'), previous = activeWorkflow();
  if (session?.user?.id !== owner) return;
  workflows = data.workflows; allowed = data.allowed; ready = data.ready;
  $('create').hidden = !allowed;
  notice(!allowed ? '此账号尚未获得生成权限。已保存的视频仍可播放。' : !workflows.length || !ready ? setupMessage() : '');
  $('workflow').disabled = !workflows.length;
  renderWorkflowOptions(previous?.id || preferences().workflowId);
  const selected = previous?.id || preferences().workflowId;
  if ([...$('workflow').options].some(entry => entry.value === selected)) $('workflow').value = selected;
  if (JSON.stringify(previous) !== JSON.stringify(activeWorkflow()) || !$('image-slots').children.length) renderFields();
}
async function clearReference(kind, slot) {
  if (sending) return;
  const record = references[kind][slot];
  if (record?.uploading) { notice('素材仍在缓存，请稍候再删除。'); return; }
  if (!record) return;
  record.uploading = true; renderSlots();
  try {
    if (record.asset) await request(api + '/inputs/' + record.asset.id, 'DELETE', {});
    if (references[kind][slot] === record) references[kind][slot] = null;
    URL.revokeObjectURL(record.url);
    pending = null;
  } catch (error) { notice('删除未完成：' + error.message); }
  finally { record.uploading = null; renderSlots(); }
}
async function selectReference(kind, slot, file) {
  if (!file || sending) return;
  if (!file.size || file.size > (kind === 'video' ? 32 : 4) * 1024 * 1024 || file.name.length > 160) { notice('图片和音频最多 4 MiB，视频最多 32 MiB，文件名最多 160 字符。'); return; }
  const supported = kind === 'image' ? /\.(png|jpe?g|webp)$/i : kind === 'video' ? /\.(mp4|webm)$/i : /\.(mp3|wav|flac|m4a|mp4)$/i;
  if (!supported.test(file.name)) { notice('请选择当前工作流支持的图片、音频或视频文件。'); return; }
  const record = { file, name: file.name, url: URL.createObjectURL(file), requestId: crypto.randomUUID() };
  const old = references[kind][slot];
  if (old?.uploading) { URL.revokeObjectURL(record.url); notice('该素材位仍在缓存，请稍候再替换。'); return; }
  references[kind][slot] = record;
  pending = null; notice('');
  record.uploading = uploadReference({ kind, slot, record });
  renderSlots();
  try {
    await record.uploading;
    record.uploading = null;
    if (old) {
      URL.revokeObjectURL(old.url);
      if (old.asset) request(api + '/inputs/' + old.asset.id, 'DELETE', {}).catch(() => {});
    }
    if (references[kind][slot] === record) { notice('素材已加密缓存到服务器，下次进入会自动恢复。'); renderSlots(); }
  } catch (error) {
    URL.revokeObjectURL(record.url);
    if (references[kind][slot] === record) references[kind][slot] = old;
    notice(error.message); renderSlots();
  }
}
function mediaLabel(field) {
  return fieldLabels[field.name] || mediaLabels[field.kind] + ' ' + (field.slot + 1);
}
function setupMessage() {
  if (session.user.role !== 'admin') return '请联系管理员开通视频服务。';
  return workflows.length ? '请在设置中配置接口密钥。' : '请先在设置中启用工作流';
}
function renderSlots() {
  for (const [kind, records] of Object.entries(references)) {
    const fields = activeWorkflow()?.fields.filter(field => field.kind === kind) || [];
    $(kind + '-slots').closest('.' + kind + '-group').hidden = !fields.length;
    $(kind + '-limit').textContent = '（最多 ' + fields.length + ' 份）';
    const slots = fields.map(field => {
      const slot = field.slot, record = records[slot];
      const label = mediaLabel(field) + (field.required ? ' · 必填' : '');
      const container = node('div', null, { class: 'media-slot' + (record?.uploading ? ' uploading' : ''), 'data-kind': kind, 'data-slot': slot });
      const button = node('button', null, { type: 'button', class: 'slot-button' + (record ? ' has-file' : ''), 'aria-label': (record ? '预览' : '导入') + label });
      const input = node('input', null, { type: 'file', hidden: '', accept: field.accept?.join(',') || (kind === 'image' ? 'image/jpeg,image/png,image/webp' : kind === 'video' ? 'video/mp4,video/webm' : 'audio/mpeg,audio/wav,audio/flac,audio/mp4') });
      input.onchange = () => { selectReference(kind, slot, input.files[0]); input.value = ''; };
      if (record && kind === 'image') button.append(node('img', null, { src: record.url, alt: record.name }));
      else button.append(node('span', record ? (kind === 'video' ? '▶' : '♫') : '+', { class: 'slot-symbol', 'aria-hidden': 'true' }));
      button.append(userText('span', kind !== 'image' && record ? record.name : label, { class: 'slot-label' }));
      button.onclick = () => {
        if (record) previewReference(kind, slot, input);
        else input.click();
      };
      container.append(button, input);
      if (record) {
        const remove = node('button', '×', { type: 'button', class: 'slot-remove', 'aria-label': '删除' + label });
        remove.onclick = () => clearReference(kind, slot); container.append(remove);
      }
      return container;
    });
    $(kind + '-slots').replaceChildren(...slots);
  }
}
function closePreview() {
  for (const media of $('preview-content').querySelectorAll('video,audio')) { media.pause(); media.removeAttribute('src'); media.load(); }
  $('preview-content').replaceChildren(); $('preview-actions').replaceChildren();
}
function showPreview(title, content, actions) {
  if ($('preview').open) $('preview').close();
  closePreview();
  $('preview-title').textContent = title;
  $('preview-content').append(content); $('preview-actions').append(...actions);
  $('preview').showModal();
  if (content.play) content.play().catch(() => {});
}
function previewReference(kind, slot, input) {
  const record = references[kind][slot]; if (!record) return;
  const content = node(kind === 'image' ? 'img' : kind, null, { src: record.url, ...(kind === 'image' ? { alt: record.name } : { controls: '', playsinline: '' }) });
  const replace = node('button', '替换素材', { type: 'button' });
  replace.onclick = () => { $('preview').close(); input.click(); };
  const remove = node('button', '删除素材', { type: 'button' });
  remove.onclick = () => { $('preview').close(); clearReference(kind, slot); };
  showPreview(record.name, content, [replace, remove]);
}
function previewVideo(job, path) {
  const video = node(path.endsWith('.mp4') ? 'video' : 'audio', null, { src: path, controls: '', playsinline: '', preload: 'metadata' });
  showPreview(job.title, video, [node('a', '下载结果', { href: path + '?download=1', download: '' })]);
}
function jobCard(job, path) {
  const article = node('article', null, { class: 'job-card', 'data-job': job.id });
  if (path) {
    const open = node('button', null, { type: 'button', class: 'video-open', 'aria-label': '播放 ' + job.title });
    open.dataset.path = path;
    open.append(node('span', path.endsWith('.mp4') ? '▶' : '♫', { class: 'play-mark', 'aria-hidden': 'true' }));
    open.onclick = () => previewVideo(job, path); article.append(open);
  } else article.append(node('div', statuses[job.status] || job.status, { class: 'job-status' }));
  const body = node('div', null, { class: 'job-body' });
  body.append(userText('h3', job.title), userText('p', job.prompt), node('small', (statuses[job.status] || job.status) + ' · ' + new Date(job.created * 1000).toLocaleString()));
  if (job.error) body.append(node('p', job.error));
  article.append(body); return article;
}
async function loadJobs(append = false) {
  const ticket = ++serial;
  try {
    const data = await request(api + '/jobs?offset=' + (append ? offset + 20 : 0));
    if (ticket !== serial) return;
    const signature = JSON.stringify(data);
    if (!append && !offset && signature === latest) return;
    const cards = data.jobs.flatMap(job => job.videos.length ? job.videos.map(path => jobCard(job, path)) : [jobCard(job)]);
    if (append) { offset += 20; $('jobs').append(...cards); }
    else { offset = 0; latest = signature; $('jobs').replaceChildren(...cards); }
    $('more').hidden = !data.hasMore;
    $('archive-status').textContent = $('jobs').children.length ? '' : '生成的视频会保存在这里，点击即可播放。';
  } catch (error) {
    if (ticket !== serial) return;
    if (error.status === 401) { clearInterval(timer); clearPrivate(); signIn(); }
    else $('archive-status').textContent = error.message;
  }
}
function scalarValues() {
  const result = {};
  if (promptField() && $('prompt').value.trim()) result[promptField().name] = $('prompt').value.trim();
  for (const field of scalarFields()) {
    const value = $('fields').querySelector('[name="' + field.name + '"]').value;
    if (value === '') continue;
    if (field.options) result[field.name] = field.options[Number(value)];
    else if (field.kind === 'boolean') result[field.name] = value === '0';
    else if (['integer', 'number'].includes(field.kind)) result[field.name] = field.kind === 'integer' && !Number.isSafeInteger(Number(value)) ? value : Number(value);
    else result[field.name] = value;
  }
  return result;
}
function prepareJob() {
  const workflow = activeWorkflow();
  if (!allowed) return;
  if (!workflow) { notice(workflows.length ? '没有匹配的工作流' : setupMessage()); $('workflow-search').focus(); return; }
  if (!ready) {
    notice(setupMessage());
    if (session.user.role === 'admin') openSettings();
    return;
  }
  $('input-feedback').textContent = '';
  if (promptField()?.required && !$('prompt').value.trim()) {
    $('input-feedback').textContent = '请填写必填内容。'; $('prompt').focus(); return;
  }
  if (promptField() && !$('prompt').reportValidity()) return;
  for (const input of parameterInputs()) {
    if (!input.checkValidity()) { if (input.closest('details')) input.closest('details').open = true; input.reportValidity(); return; }
  }
  const picks = [];
  for (const [kind, records] of Object.entries(references)) {
    for (let slot = 0; slot < records.length; slot++) {
      const field = mediaField(kind, slot), record = records[slot];
      if (!field) continue;
      if (record?.uploading) { notice('请等参考素材完成服务器缓存后再生成。'); return; }
      if (!record && field.required) {
        const message = '请导入必填素材 · ' + mediaLabel(field);
        notice(message); $('input-feedback').textContent = message;
        $(kind + '-slots').querySelector(`[data-slot="${slot}"] .slot-button`)?.focus();
        return;
      }
      if (record) picks.push({ name: field.name, kind, slot, record });
    }
  }
  const fields = scalarValues();
  const same = pending && pending.workflowId === workflow.id
    && JSON.stringify(pending.fields) === JSON.stringify(fields)
    && pending.picks.length === picks.length
    && picks.every((pick, index) => pick.record === pending.picks[index].record && pick.name === pending.picks[index].name);
  if (!same) pending = { workflowId: workflow.id, fields, picks };
  const duration = fields.duration ?? fields.video_duration ?? fields.audio_duration;
  $('confirm-workflow').textContent = [workflow.title, duration ? duration + ' 秒' : '', picks.length + ' 份参考素材'].filter(Boolean).join(' · ');
  $('confirm-source').href = workflow.url;
  $('confirm').returnValue = ''; $('confirm').showModal();
}
async function uploadReference(pick) {
  const record = pick.record;
  if (record.asset) return record.asset.id;
  const buffer = await record.file.arrayBuffer();
  record.fingerprint ||= [...new Uint8Array(await crypto.subtle.digest('SHA-256', buffer))].map(byte => byte.toString(16).padStart(2, '0')).join('');
  const encoded = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(record.file);
  });
  const response = await fetch(api + '/inputs', {
    method: 'POST', credentials: 'same-origin', signal: AbortSignal.timeout(180000),
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session.csrf },
    body: JSON.stringify({ kind: pick.kind, slot: pick.slot, name: record.name, requestId: record.requestId, data: encoded }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || data.error || '参考素材上传失败。');
  record.asset = data; record.fingerprint = data.sha256; return data.id;
}
async function loadReferences() {
  const owner = session?.user?.id;
  const data = await request(api + '/inputs');
  if (session?.user?.id !== owner) return;
  for (const asset of data.inputs) {
    if (!references[asset.kind] || !Number.isInteger(asset.slot) || asset.slot < 0 || asset.slot >= references[asset.kind].length) continue;
    references[asset.kind][asset.slot] = {
      name: asset.name, mime: asset.mime, url: api + '/inputs/' + asset.id, asset, fingerprint: asset.sha256, requestId: null,
    };
  }
  renderSlots();
}
async function sendJob() {
  if (sending || !pending) return;
  sending = true; $('composer').disabled = true; $('open-settings').disabled = true;
  const body = pending, owner = session.user.id, key = 'strgo:video:submit:' + owner;
  try {
    const fields = { ...body.fields };
    for (const [index, pick] of body.picks.entries()) {
      notice('正在上传参考素材 ' + (index + 1) + ' / ' + body.picks.length + '…');
      fields[pick.name] = await uploadReference(pick);
    }
    const identity = JSON.stringify({ workflowId: body.workflowId, fields: body.fields, media: body.picks.map(pick => [pick.name, pick.record.fingerprint]) });
    if (!body.requestId) {
      const fingerprint = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(identity)))).join(',');
      body.requestId = crypto.randomUUID();
      try {
        const old = JSON.parse(sessionStorage.getItem(key) || 'null');
        if (old?.fingerprint === fingerprint) body.requestId = old.requestId;
        sessionStorage.setItem(key, JSON.stringify({ fingerprint, requestId: body.requestId }));
      } catch { /* Retained in this page when storage is unavailable. */ }
    }
    const fresh = await request('/api/image/session');
    if (fresh.user?.id !== owner) throw new Error('账号已变化，请重新登录后再提交。');
    session = fresh;
    await request(api + '/jobs', 'POST', { workflowId: body.workflowId, fields, requestId: body.requestId, acknowledged: true });
    try { sessionStorage.removeItem(key); } catch { /* Storage is optional. */ }
    pending = null; notice('任务已提交，完成后自动保存到下方列表。'); await loadJobs();
  } catch (error) { notice(error.message); }
  finally { sending = false; $('composer').disabled = false; $('open-settings').disabled = false; }
}
async function adminAction(button, callback) {
  button.disabled = true; $('admin-status').textContent = '处理中…';
  try { await callback(); $('admin-status').textContent = '已更新。'; }
  catch (error) { $('admin-status').textContent = error.message; }
  finally { button.disabled = false; }
}
function action(label, callback) {
  const button = node('button', label, { type: 'button' });
  button.onclick = () => adminAction(button, callback);
  return button;
}
async function loadAdmin() {
  const owner = session?.user?.id;
  const [current, config] = await Promise.all([request(adminApi + '/workflows'), request(adminApi + '/config')]);
  if (session?.user?.id !== owner || session?.user?.role !== 'admin') return;
  keyRevision = config.revision; $('key-status').textContent = config.configured ? '已配置密钥，留空保留现有密钥。' : '尚未配置密钥。';
  const active = current.workflows.filter(item => item.enabled);
  enabledWorkflows = current.workflows;
  $('enabled').replaceChildren(...active.map(item => {
    const article = node('article');
    article.append(
      userText('strong', item.title), node('p', item.id),
      node('a', '官方工作流 ↗', { href: item.url, target: '_blank', rel: 'noopener noreferrer' }),
      action('更新参数', async () => {
        await request(adminApi + '/workflows', 'POST', { workflow: item.id });
        await Promise.all([loadAdmin(), loadWorkflows()]);
      }), action('停用', async () => {
        if (!confirm('停用这个工作流？')) return;
        await request(adminApi + '/workflows/' + item.id, 'DELETE', {});
        await Promise.all([loadAdmin(), loadWorkflows()]);
      }),
    );
    return article;
  }));
  renderCatalog();
}
async function enableWorkflow(identifier) {
  await request(adminApi + '/workflows', 'POST', { workflow: identifier });
  await Promise.all([loadAdmin(), loadWorkflows()]);
}
function renderCatalog() {
  const query = $('catalog-search').value.trim().toLowerCase();
  const selected = new Set(enabledWorkflows.filter(item => item.enabled).map(item => item.id));
  $('catalog-list').replaceChildren(...catalog.filter(item => (item.title + ' ' + item.id).toLowerCase().includes(query)).map(item => {
    const article = node('article', null, { 'data-workflow-id': item.id });
    article.append(userText('strong', item.title), userText('p', item.description || item.id), node('a', '官方说明 ↗', { href: item.url, target: '_blank', rel: 'noopener noreferrer' }));
    const button = action(selected.has(item.id) ? '已启用 · 更新' : '启用', () => enableWorkflow(item.id));
    button.disabled = catalogBusy;
    article.append(button); return article;
  }));
}
$('load-catalog').onclick = () => adminAction($('load-catalog'), async () => {
  $('catalog-status').textContent = '正在加载官方目录…';
  const result = await request(adminApi + '/catalog');
  catalog = result.workflows;
  $('catalog-panel').hidden = false;
  $('catalog-status').textContent = '共 ' + catalog.length + ' 个官方工作流';
  renderCatalog();
});
$('catalog-search').oninput = renderCatalog;
$('add-workflow').onsubmit = event => {
  event.preventDefault();
  adminAction($('add-workflow').querySelector('button'), async () => {
    await enableWorkflow($('workflow-url').value.trim()); $('workflow-url').value = '';
  });
};
$('enable-all').onclick = () => adminAction($('enable-all'), async () => {
  if (catalogBusy) return;
  catalogBusy = true; renderCatalog();
  let succeeded = 0;
  const failed = [];
  try {
    for (const item of catalog) {
      $('catalog-status').textContent = '同步 ' + (succeeded + failed.length + 1) + ' / ' + catalog.length + '：' + item.title;
      try { await request(adminApi + '/workflows', 'POST', { workflow: item.id }); succeeded++; }
      catch (error) { failed.push(item.title + '：' + error.message); }
    }
  } finally {
    catalogBusy = false;
    await Promise.all([loadAdmin(), loadWorkflows()]);
    $('catalog-status').textContent = '已启用 ' + succeeded + ' 个工作流。' + (failed.length ? '未完成：' + failed.join('；') : '');
    renderCatalog();
  }
});
function updateGrantSelection() {
  $('member-selection').textContent = pendingGrants.size ? '待授权 ' + pendingGrants.size + ' 位成员' : '';
}
function clearMemberResults() {
  memberSearchRevision++;
  $('members').hidden = true;
  $('members').replaceChildren();
  $('member-status').textContent = '';
}
async function loadMembers() {
  clearMemberResults();
  const query = $('member-query').value.trim();
  if (!query) return;
  const revision = memberSearchRevision;
  $('member-status').textContent = '正在搜索…';
  const users = [];
  const getPage = offset => request('/api/image/admin/users?' + new URLSearchParams({ q: query, offset, limit: 100 }));
  let grants;
  try {
    let page;
    [page, grants] = await Promise.all([getPage(0), request(adminApi + '/grants')]);
    for (let offset = 100; revision === memberSearchRevision; offset += 100) {
      users.push(...page.items.filter(user => user.role !== 'admin' && user.status === 'active'));
      if (!page.hasMore) break;
      page = await getPage(offset);
    }
  } catch (error) {
    if (revision === memberSearchRevision) $('member-status').textContent = error.message;
    return;
  }
  if (revision !== memberSearchRevision) return;
  const granted = new Map(grants.members.map(member => [member.id, member]));
  $('members').replaceChildren(...users.map(member => {
    const currentGrant = granted.get(member.id);
    const row = node('div', null, { class: 'grant-member' });
    const label = node('label');
    const checkbox = node('input', null, { type: 'checkbox', value: member.username, 'data-user-id': member.id });
    if (currentGrant) pendingGrants.delete(member.id);
    checkbox.checked = !!currentGrant || pendingGrants.has(member.id);
    checkbox.disabled = !!currentGrant;
    checkbox.onchange = () => {
      if (checkbox.checked) pendingGrants.set(member.id, member.username);
      else pendingGrants.delete(member.id);
      updateGrantSelection();
    };
    label.append(checkbox, userText('span', member.username));
    row.append(label, node('small', currentGrant ? '已授权' : '未授权'));
    if (currentGrant) row.append(action('撤销', async () => {
      if (!confirm('撤销该成员的生成权限？')) return;
      await request(adminApi + '/grants/' + currentGrant.id, 'DELETE', {});
      if ($('members').contains(row)) await loadMembers();
    }));
    return row;
  }));
  $('members').hidden = !users.length;
  $('member-status').textContent = users.length ? '' : '找不到匹配的成员。';
  updateGrantSelection();
}
async function openSettings() {
  $('settings').showModal();
  if (session?.user?.role === 'admin') loadAdmin().catch(error => { $('admin-status').textContent = error.message; });
}
function clearPrivate() {
  ++serial; $('jobs').replaceChildren(); latest = ''; pending = null;
  $('archive-link').hidden = $('open-settings').hidden = true; inputType = 'all';
  session = null; allowed = ready = false; workflows = []; catalog = []; enabledWorkflows = [];
  $('admin').hidden = true; $('enabled').replaceChildren(); $('catalog-list').replaceChildren();
  $('catalog-panel').hidden = true; clearMemberResults(); pendingGrants.clear(); updateGrantSelection();
  if ($('preview').open) $('preview').close(); closePreview();
  if ($('settings').open) $('settings').close();
  $('api-key').value = ''; $('prompt').value = '';
  for (const records of Object.values(references)) {
    for (let index = 0; index < records.length; index++) {
      if (records[index]) URL.revokeObjectURL(records[index].url);
      records[index] = null;
    }
  }
  $('create').hidden = $('archive').hidden = true;
}
function signIn() { notice(''); $('notice').replaceChildren(node('a', '登录 STRGO', { href: '/ai/login/?next=%2Fvideo%2F' + (location.hash === '#archive' ? '%23archive' : '') })); $('notice').hidden = false; }
for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => $(button.dataset.close).close();
$('preview').addEventListener('close', () => {
  if (!$('preview').open) closePreview();
});
$('settings').addEventListener('close', () => {
  if ($('settings').open) return;
  $('member-search').reset();
  clearMemberResults();
  pendingGrants.clear();
  updateGrantSelection();
});
$('open-settings').onclick = openSettings;
$('workflow').onchange = () => { pending = null; renderFields(); saveParameterPreferences(); };
$('workflow-search').oninput = () => { saveParameterPreferences(); renderWorkflowOptions(); pending = null; renderFields(); };
$('video-example').onclick = () => {
  if ($('prompt').value || promptField()?.name !== 'prompt') return;
  const sample = '小船划过清晨的湖面，薄雾渐渐散开，镜头缓慢向前移动。';
  $('prompt').value = (window.strgoI18n?.translate(sample) || sample).slice(0, $('prompt').maxLength);
  $('prompt').oninput(); $('prompt').focus();
};
$('prompt').oninput = () => { updatePromptCount(); saveParameterPreferences(); };
$('fields').oninput = event => { if (event.target.name) saveParameterPreferences(); };
$('member-query').oninput = clearMemberResults;
$('member-search').onsubmit = event => { event.preventDefault(); loadMembers(); };
$('generate').onsubmit = event => { event.preventDefault(); if (!sending) prepareJob(); };
$('confirm').addEventListener('close', () => { if ($('confirm').returnValue === 'submit') sendJob(); });
$('refresh').onclick = () => loadJobs(); $('more').onclick = () => loadJobs(true);
$('save-settings').onclick = () => {
  const button = $('save-settings'); button.disabled = true;
  (async () => {
    try {
      if (session.user.role === 'admin') {
        const newGrants = [...pendingGrants];
        if (newGrants.length && !confirm('为选中的 ' + newGrants.length + ' 位用户开通付费视频生成权限？')) return;
        const apiKey = $('api-key').value;
        if (apiKey.trim()) {
          const result = await request(adminApi + '/config', 'PUT', { apiKey, revision: keyRevision });
          keyRevision = result.revision; $('api-key').value = '';
        }
        for (const [id, username] of newGrants) {
          await request(adminApi + '/grants', 'POST', { username });
          pendingGrants.delete(id);
          updateGrantSelection();
        }
        await loadWorkflows();
      }
      $('settings-status').textContent = '设置已保存。';
      $('settings').close();
    } catch (error) {
      $('settings-status').textContent = error.message;
      if (session.user.role === 'admin') $('admin-status').textContent = error.message;
    } finally { button.disabled = false; }
  })();
};
async function start() {
  try {
    session = await request('/api/image/session'); if (!session.user) { signIn(); return; }
    $('archive-link').hidden = $('archive').hidden = false; $('open-settings').hidden = $('admin').hidden = session.user.role !== 'admin';
    await Promise.all([loadWorkflows(), loadJobs(), loadReferences()]);
    if (location.hash === '#archive') { $('archive').scrollIntoView(); $('archive').focus({ preventScroll: true }); }
    if (location.hash === '#admin' && session.user.role === 'admin') openSettings();
    timer = setInterval(() => { if (!document.hidden && !offset) loadJobs(); }, 7000);
  } catch (error) { notice(error.message); }
}
start();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { ++serial; $('jobs').replaceChildren(); latest = ''; if ($('preview').open) $('preview').close(); return; }
  request('/api/image/session').then(fresh => {
    if (fresh.user?.id !== session?.user?.id || fresh.user?.role !== session?.user?.role) { clearPrivate(); location.reload(); return; }
    session = fresh; loadJobs(); loadWorkflows().catch(error => notice(error.message));
  }).catch(() => { clearPrivate(); signIn(); });
});
