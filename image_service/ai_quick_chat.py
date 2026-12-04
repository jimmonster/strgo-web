"""Administrator's OpenAI-compatible connection; credentials are never returned to clients."""
from urllib.parse import urlsplit

from .ai_providers import UnknownOutcome, request_json, validate_base
from .ai_security import fail, text


def credentials(payload):
    endpoint = text(payload.get('endpoint'), 'API 地址', 500, True).rstrip('/')
    key = text(payload.get('api_key'), 'API Key', 1000, True)
    if any(not 33 <= ord(char) <= 126 for char in key):
        fail(422, 'QUICK_CHAT_KEY', 'API Key 不能包含空格或控制字符。')
    return {'endpoint': endpoint, 'api_key': key}


def bind(payload):
    if set(payload) != {'endpoint', 'api_key', 'model'}:
        fail(422, 'QUICK_CHAT_FIELDS', '请检查服务地址、密钥和模型。')
    config = credentials(payload)
    validate_base(config['endpoint'], 'cloud')
    model = text(payload.get('model'), '模型 ID', 200, True)
    if len(config['api_key']) >= 16 and (config['api_key'] in config['endpoint'] or config['api_key'] in model):
        fail(422, 'QUICK_CHAT_KEY_IN_FIELD', '请只在密钥字段填写 API Key。')
    return {**config, 'model': model}


def run(path, payload):
    discover = path == '/quick-chat/models'
    if set(payload) != ({'endpoint', 'api_key'} if discover else {'endpoint', 'api_key', 'model', 'messages'}):
        fail(422, 'QUICK_CHAT_FIELDS', '请检查服务地址、密钥和模型。')
    credential = credentials(payload)
    endpoint, key = credential['endpoint'], credential['api_key']
    config = {'endpoint': endpoint, 'api_key': key, 'adapter': 'openai', 'locality': 'cloud', 'quick_chat': True}
    # Bare service roots default to /v1. An explicit API prefix is kept intact.
    try:
        prefix = '' if urlsplit(endpoint).path else '/v1'
    except ValueError:
        fail(422, 'INVALID_ENDPOINT', '模型服务地址无效。')
    try:
        if discover:
            data = request_json(config, prefix + '/models', timeout=10)
            rows = data.get('data') if isinstance(data, dict) else None
            if not isinstance(rows, list):
                fail(502, 'QUICK_CHAT_NO_MODELS', '服务没有返回可用的模型列表，可以手填模型 ID。')
            ids = set()
            for row in rows:
                identifier = row.get('id') if isinstance(row, dict) else None
                if isinstance(identifier, str) and 0 < len(identifier) <= 200 and identifier == identifier.strip() and key not in identifier and all(ord(c) >= 32 and ord(c) != 127 for c in identifier):
                    ids.add(identifier)
            return {'models': sorted(ids, key=lambda identifier: (identifier.casefold(), identifier))[:500]}
        model = text(payload.get('model'), '模型 ID', 200, True)
        messages = payload.get('messages')
        if not isinstance(messages, list) or not 1 <= len(messages) <= 19 or len(messages) % 2 != 1:
            fail(422, 'QUICK_CHAT_HISTORY', '对话历史无效，请尝试新建对话。')
        clean = []
        for index, message in enumerate(messages):
            role = 'assistant' if index % 2 else 'user'
            if not isinstance(message, dict) or set(message) != {'role', 'content'} or message['role'] != role:
                fail(422, 'QUICK_CHAT_HISTORY', '对话历史无效，请尝试新建对话。')
            clean.append({'role': role, 'content': text(message['content'], '消息内容', 8000, True)})
        if sum(len(message['content']) for message in clean) > 32000:
            fail(422, 'QUICK_CHAT_HISTORY', '对话上下文过长，请尝试新建对话。')
        data = request_json(config, prefix + '/chat/completions', {
            'model': model, 'messages': clean, 'stream': False, 'max_tokens': 2048
        }, timeout=45)
    except UnknownOutcome:
        fail(504, 'QUICK_CHAT_TIMEOUT', '服务未及时返回。系统没有自动重试，请先核对第三方请求记录。' if not discover else '获取模型超时，可以重试或手填模型 ID。')
    choices = data.get('choices') if isinstance(data, dict) else None
    first = choices[0] if isinstance(choices, list) and choices else None
    message = first.get('message') if isinstance(first, dict) else None
    content = message.get('content') if isinstance(message, dict) else None
    if not isinstance(content, str) or not content.strip():
        fail(502, 'QUICK_CHAT_NO_REPLY', '没有收到文本回复，请确认所选模型支持文本对话。')
    return {'content': content.replace(key, '[已隐藏]').strip()[:8000]}
