const copy = (text, element = 'span') => `<${element} data-strgo-ui-copy>${text}</${element}>`;

export function renderQuickChat(container, client, onError) {
  container.innerHTML = `<section class="panel quick-chat">
    <header><div>${copy('直连 API 对话', 'h1')}${copy('填地址和密钥，选好模型就可以聊天。', 'p')}</div><a class="text-button" href="/ai/chat/?connection=managed">${copy('站内模型与历史 ↗')}</a></header>
    <form id="quick-connect">
      <div class="form-columns">
        <label>${copy('API 地址')}<input name="endpoint" type="url" required placeholder="https://api.example.com/v1" maxlength="500" autocomplete="off" spellcheck="false"></label>
        <label>${copy('API 密钥')}<input name="api_key" type="password" autocomplete="new-password" maxlength="1000" spellcheck="false"></label>
      </div>
      <label>${copy('模型')}<input name="model" list="quick-models" required maxlength="200" placeholder="选择模型，也可手填模型 ID" autocomplete="off" spellcheck="false"><datalist id="quick-models"></datalist></label>
      <label class="checkbox"><input type="checkbox" name="remember">${copy('加密保存密钥到我的账号')}</label>
      <div class="button-row">
        <button type="button" hidden class="secondary quick-forget">${copy('删除已保存密钥')}</button>
        <button type="button" class="secondary quick-models">${copy('获取模型')}</button>
        <button type="submit" class="primary">${copy('开始对话')}</button>
      </div>
      <p class="form-help" data-strgo-ui-copy>仅管理员可用。对话不会保存；勾选后密钥加密保存在服务器。消息由所选服务商处理和计费。</p>
      <p class="quick-status form-help" role="status"></p>
    </form>
    <section class="quick-conversation" hidden>
      <div class="button-row quick-controls"><span class="quick-model"></span><button type="button" class="secondary quick-reset">${copy('断开连接')}</button></div>
      <div class="quick-messages" role="log" aria-live="polite" aria-label="直连对话"></div>
      <form id="quick-compose">
        <label>${copy('消息')}<textarea name="content" required maxlength="8000" rows="2"></textarea></label>
        <div class="button-row"><button type="submit" class="primary">${copy('发送')}</button><button type="button" class="secondary quick-clear">${copy('新对话')}</button></div>
        <p class="quick-status form-help" role="status"></p>
      </form>
    </section>
  </section>`;
  const find = (selector) => container.querySelector(selector);
  const form = find('#quick-connect'), composer = find('#quick-compose'), conversation = find('.quick-conversation');
  const models = find('#quick-models'), load = find('.quick-models'), endpoint = form.elements.endpoint, key = form.elements.api_key, model = form.elements.model;
  const status = (target, message = '') => { target.querySelector('.quick-status').textContent = message; };
  let generation = 0, discovery, timer, searched, connection, saved, saving = false, history = [], sending = false;
  const endpointValue = () => endpoint.value.trim().replace(/\/+$/, '');
  const current = () => {
    const address = endpointValue();
    if (!key.value.trim() && saved?.endpoint === address) return { connection_id: saved.id };
    return { endpoint: address, api_key: key.value.trim() };
  };
  const updateSaved = () => {
    find('.quick-forget').hidden = !saved;
    key.placeholder = saved?.endpoint === endpointValue() ? '已保存 · 留空使用' : '输入 API 密钥';
  };
  client.request('/quick-chat/connection').then(value => {
    saved = value;
    if (saved && !generation && !connection) {
      endpoint.value = saved.endpoint;
      model.value = saved.model;
      status(form, '密钥已保存，可以直接开始对话。');
    }
    updateSaved();
  }).catch(() => {});

  async function discover(force = false) {
    clearTimeout(timer);
    if (!endpoint.validity.valid || !(current().api_key || current().connection_id) || connection || (!force && searched === generation)) return;
    const version = generation;
    searched = generation;
    discovery?.abort();
    const controller = discovery = new AbortController();
    load.disabled = true;
    status(form, '正在获取模型…');
    try {
      const result = await client.request('/quick-chat/models', { method: 'POST', body: current(), signal: controller.signal });
      if (version !== generation || controller.signal.aborted) return;
      for (const id of result.models) { const option = document.createElement('option'); option.value = id; models.append(option); }
      status(form, result.models.length ? `已找到 ${result.models.length} 个模型，请选择或输入模型 ID。` : '服务未列出模型，可以手填模型 ID。');
      if (result.models.length === 1 && !model.value) model.value = result.models[0];
    } catch (error) {
      if (version === generation && !controller.signal.aborted) {
        status(form, (error.message || '未能获取模型。') + ' 如已知道模型 ID，可手填。');
        if (error.status === 401) onError(error);
      }
    } finally { if (discovery === controller) load.disabled = false; }
  }
  function resetDiscovery() {
    generation++;
    discovery?.abort();
    load.disabled = false;
    models.replaceChildren();
    model.value = '';
    updateSaved();
    status(form);
    clearTimeout(timer);
    timer = setTimeout(discover, 450);
  }
  endpoint.addEventListener('input', resetDiscovery);
  key.addEventListener('input', resetDiscovery);
  load.onclick = () => { if (endpoint.reportValidity() && key.reportValidity()) { models.replaceChildren(); return discover(true); } };
  const showMessage = ({ role, content }) => {
    const row = document.createElement('article'), label = document.createElement('strong'), body = document.createElement('p');
    label.textContent = role === 'user' ? '你' : '模型';
    label.setAttribute('data-strgo-ui-copy', '');
    body.textContent = content;
    body.setAttribute('data-strgo-user-content', '');
    row.append(label, body);
    const log = find('.quick-messages');
    log.append(row);
    log.scrollTop = log.scrollHeight;
  };
  const clearHistory = () => {
    history = [];
    find('.quick-messages').replaceChildren();
    composer.reset();
    status(composer);
  };
  const changeSaving = value => {
    saving = value;
    for (const item of form.elements) item.disabled = value;
  };
  find('.quick-forget').onclick = async () => {
    if (saving || !saved || !window.confirm('删除已保存的密钥？之后需要重新输入。')) return;
    changeSaving(true);
    try {
      await client.request('/quick-chat/connection', { method: 'DELETE', body: {} });
      saved = null;
      resetDiscovery();
      status(form, '已删除保存的密钥。');
    } catch (error) { status(form, error.message); } finally { changeSaving(false); }
  };
  form.onsubmit = async event => {
    event.preventDefault();
    if (saving) return;
    const fields = current(), modelID = model.value.trim();
    if (!(fields.api_key || fields.connection_id) || !modelID) { status(form, '请填写密钥和模型 ID。'); return; }
    if (form.elements.remember.checked && fields.api_key) {
      generation++;
      clearTimeout(timer);
      discovery?.abort();
      changeSaving(true);
      try {
        saved = await client.request('/quick-chat/connection', { method: 'PUT', body: { ...fields, model: modelID } });
      } catch (error) {
        status(form, error.message);
        return;
      } finally { changeSaving(false); }
      connection = { connection_id: saved.id, model: modelID };
    } else {
      connection = { ...fields, model: modelID };
    }
    form.elements.remember.checked = false;
    key.value = '';
    clearTimeout(timer);
    discovery?.abort();
    load.disabled = false;
    form.hidden = true;
    conversation.hidden = false;
    find('.quick-model').textContent = connection.model;
    composer.elements.content.focus();
  };
  find('.quick-clear').onclick = () => { if (!sending) { clearHistory(); composer.elements.content.focus(); } };
  find('.quick-reset').onclick = () => {
    if (sending) return;
    connection = null;
    clearHistory();
    resetDiscovery();
    if (saved?.endpoint === endpointValue()) {
      clearTimeout(timer);
      model.value = saved.model;
      status(form, '已断开，保存的密钥仍可使用。');
    }
    conversation.hidden = true;
    form.hidden = false;
    key.focus();
  };
  composer.onsubmit = async event => {
    event.preventDefault();
    if (!connection || sending) return;
    const input = composer.elements.content, content = input.value.trim();
    if (!content) return;
    const message = { role: 'user', content };
    const context = history.slice(-18);
    while (context.reduce((size, item) => size + Array.from(item.content).length, Array.from(content).length) > 32000) context.splice(0, 2);
    const buttons = [...conversation.querySelectorAll('button')];
    sending = true;
    buttons.forEach(button => { button.disabled = true; });
    input.readOnly = true;
    status(composer, '正在等待回复…');
    try {
      const reply = await client.request('/quick-chat/reply', { method: 'POST', body: { ...connection, messages: [...context, message] }, timeoutMs: 55000 });
      const answer = { role: 'assistant', content: reply.content };
      history = [...context, message, answer].slice(-18);
      showMessage(message);
      showMessage(answer);
      input.value = '';
      status(composer);
    } catch (error) {
      status(composer, error.name === 'TimeoutError' || !error.status ? '没有收到回复，系统未重试。请先核对第三方请求记录。' : error.message);
      if (error.status === 401) onError(error);
    } finally {
      sending = false;
      buttons.forEach(button => { button.disabled = false; });
      input.readOnly = false;
      input.focus();
    }
  };
}
