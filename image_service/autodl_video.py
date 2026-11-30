"""AutoDL workflow metadata, paid submissions and bounded MP4 downloads."""
import http.client
import json
import os
import re
from urllib.parse import urlsplit, urlunsplit

from .security import PinnedHTTPSConnection, Problem, UpstreamHTTPError, https_request, public_addresses

ORIGIN = 'https://www.autodl.art'
API = ORIGIN + '/api/v1/comfyui'
CATALOG = ORIGIN + '/large-model/comfyui'
IDENTIFIER = re.compile(r'[A-Za-z0-9][A-Za-z0-9_.-]{0,95}')
MAX_VIDEO_BYTES = 128 * 1024 * 1024
MEDIA_LIMITS = {'image': 9, 'audio': 3, 'video': 1}
OUTPUT_MIMES = {'mp4': 'video/mp4', 'wav': 'audio/wav', 'mp3': 'audio/mpeg', 'flac': 'audio/flac'}
TYPES = {'prompt': 'text', 'string': 'text', 'str': 'text', 'text': 'text', 'int': 'integer',
         'integer': 'integer', 'float': 'number', 'number': 'number',
         'bool': 'boolean', 'boolean': 'boolean', 'enum': 'text'}


class AutoDLRejected(Problem):
    """An explicit authentication rejection, rather than an uncertain submission."""


def workflow_id(value):
    if isinstance(value, str) and IDENTIFIER.fullmatch(value):
        return value
    if isinstance(value, str):
        match = re.fullmatch(r'https://(?:www\.)?autodl\.art/(?:large-model/comfyui|api/v1/comfyui/comfyui_workflow)/([A-Za-z0-9][A-Za-z0-9_.-]{0,95})(?:/[^?#]*)?/?', value.strip())
        if match:
            return match[1]
    raise Problem(400, '请输入 AutoDL 工作流详情 URL 或工作流 ID。')


def links(identifier):
    return {'url': CATALOG + '/' + identifier, 'submitUrl': API + '/comfyui_workflow/' + identifier}


def decode(value):
    return json.loads(value) if isinstance(value, str) else value


def is_mp4(item):
    return isinstance(item, dict) and (
        str(item.get('file_type', '')).lower() in ('mp4', 'video/mp4')
        or str(item.get('type', '')).lower() == 'video'
        and urlsplit(str(item.get('url', ''))).path.lower().endswith('.mp4'))


def output_extension(item):
    if is_mp4(item):
        return 'mp4'
    if isinstance(item, dict) and item.get('type') == 'audio':
        extension = str(item.get('file_type', '')).lower()
        if extension in ('wav', 'mp3', 'flac'):
            return extension
    return None


def normalize(identifier, detail):
    """Keep official names and map reference fields to fixed image/audio slots."""
    try:
        title = detail.get('name') or detail.get('title')
        rules = decode(detail.get('input_rules'))
        example = decode(detail.get('output_example')) or {}
        outputs = (example.get('data') or example).get('results') or []
        if isinstance(rules, list):
            rules = {rule['name']: rule for rule in rules}
        if not isinstance(title, str) or not title.strip() or len(title) > 180:
            raise ValueError()
        if not isinstance(rules, dict) or not 1 <= len(rules) <= 40 or not any(map(output_extension, outputs)):
            raise ValueError()
        fields = []
        occupied = {kind: set() for kind in MEDIA_LIMITS}
        for name, rule in rules.items():
            if not re.fullmatch(r'[A-Za-z_][A-Za-z0-9_]{0,63}', name):
                raise ValueError()
            rule = {'type': rule} if isinstance(rule, str) else rule
            kind = TYPES.get(str(rule.get('type', '')).lower())
            reference = re.fullmatch(r'ref_(image|audio|video)_(\d+)', name)
            slot = None
            if reference:
                kind, slot = reference[1], int(reference[2])
            elif name in ('first_frame', 'last_frame'):
                kind, slot = 'image', int(name == 'last_frame')
            elif rule.get('type') in MEDIA_LIMITS:
                kind = rule['type']
                slot = next((index for index in range(MEDIA_LIMITS[kind]) if index not in occupied[kind]), None)
            if kind in occupied:
                if slot is None or slot >= MEDIA_LIMITS[kind] or slot in occupied[kind]:
                    raise ValueError()
                occupied[kind].add(slot)
            if not kind:
                if rule.get('required'):
                    raise ValueError()
                continue
            field = {'name': name, 'kind': kind, 'required': bool(rule.get('required'))}
            accepted = rule.get('accept_types')
            if kind in occupied and isinstance(accepted, list):
                field['accept'] = [mime for mime in accepted if isinstance(mime, str) and mime.startswith(kind + '/')]
            if slot is not None:
                field['slot'] = slot
            for key in ('min', 'max', 'min_length', 'max_length'):
                if type(rule.get(key)) in (int, float):
                    field[key] = rule[key]
            if kind not in occupied and type(rule.get('default')) in (str, int, float, bool):
                field['default'] = rule['default']
            for key in ('options', 'choices', 'enum'):
                options = rule.get(key)
                if isinstance(options, list) and options:
                    values = [item.get('value', item.get('label')) if isinstance(item, dict) else item for item in options]
                    if len(values) > 100 or any(type(value) not in (str, int, float, bool) for value in values):
                        raise ValueError()
                    field['options'] = values
                    break
            fields.append(field)
        return {'id': identifier, 'title': title.strip(), 'fields': fields, **links(identifier)}
    except (AttributeError, KeyError, TypeError, ValueError) as error:
        raise Problem(422, '该工作流的参数或音视频输出无法识别，或超出 9 图 / 3 音频 / 1 视频范围。') from error


def validate_fields(schema, values):
    if not isinstance(values, dict) or set(values) - {field['name'] for field in schema}:
        raise Problem(400, '参数与工作流不匹配。')
    result = {}
    for field in schema:
        name, kind = field['name'], field['kind']
        if name not in values or values[name] == '':
            if field['required']:
                raise Problem(400, f'请填写 {name}。')
            if 'default' not in field:
                continue
            value = field['default']
        else:
            value = values[name]
        if kind == 'integer' and isinstance(value, str) and re.fullmatch(r'-?\d{1,20}', value):
            value = int(value)
        valid = (kind == 'text' and isinstance(value, str)
                 or kind in MEDIA_LIMITS and isinstance(value, str) and re.fullmatch(r'[a-f0-9]{32}', value)
                 or kind == 'integer' and type(value) is int
                 or kind == 'number' and type(value) in (int, float)
                 or kind == 'boolean' and type(value) is bool)
        if not valid or 'options' in field and value not in field['options']:
            raise Problem(400, f'{name} 的值无效。')
        if kind == 'text':
            value = value.strip()
            if not value and not field['required']:
                continue
            if not int(field.get('min_length', int(field['required']))) <= len(value) <= min(100000, int(field.get('max_length', 20000))):
                raise Problem(400, f'{name} 的文字长度无效。')
        if kind in ('integer', 'number') and not field.get('min', -2**53) <= value <= field.get('max', 2**53):
            raise Problem(400, f'{name} 超出可用范围。')
        result[name] = value
    return result


class AutoDL:
    def __init__(self, token):
        self.token = token

    def call(self, path, method='GET', body=None):
        headers = {'Accept': 'application/json'}
        if self.token:
            headers['Authorization'] = self.token
        if body is not None:
            headers['Content-Type'] = 'application/json'
        try:
            raw = https_request(API + path, method, json.dumps(body).encode() if body is not None else None,
                                headers, max_bytes=4_000_000, timeout=20)
        except UpstreamHTTPError as error:
            if error.upstream_status in (401, 403):
                raise AutoDLRejected(502, 'AutoDL 拒绝访问：令牌无效或没有 ComfyUI API 权限。请在 AutoDL 令牌管理中选择 ComfyUI 分组后保存密钥。') from error
            raise
        data = json.loads(raw)
        if isinstance(data, dict):
            if 'code' not in data:
                return data
            if str(data['code']).lower() in ('success', 'ok', '200') and isinstance(data.get('data'), dict):
                return data['data']
        raise Problem(502, 'AutoDL 响应无效，请检查工作流、令牌及余额。')

    def catalog(self):
        result = {}
        for page in range(1, 21):
            data = self.call('/workflows', 'POST', {'page': page, 'page_index': page, 'page_size': 100})
            for item in data.get('list', []):
                if not isinstance(item, dict):
                    continue
                identifier, title = item.get('uuid'), item.get('name')
                if isinstance(identifier, str) and IDENTIFIER.fullmatch(identifier) and isinstance(title, str) and title.strip():
                    result[identifier] = {'id': identifier, 'title': title, 'description': str(item.get('description') or '')[:2000], **links(identifier)}
            if page >= int(data.get('max_page', 1)):
                break
        else:
            raise Problem(502, 'AutoDL 工作流目录过大，请按工作流链接添加。')
        return list(result.values())

    def workflow(self, identifier):
        return normalize(identifier, self.call('/workflows/' + identifier))

    def submit(self, identifier, fields):
        task = self.call('/comfyui_workflow/' + identifier, 'POST', fields).get('task_id')
        if not isinstance(task, str) or not IDENTIFIER.fullmatch(task):
            raise Problem(502, 'AutoDL 未返回任务编号。')
        return task

    def result(self, task_id):
        return self.call('/comfyui_workflow/result/' + task_id)

    def download(self, url, destination, extension='mp4'):
        try:
            parsed = urlsplit(url)
            if not (parsed.scheme == 'https' and parsed.hostname and parsed.port in (None, 443)
                    and not (parsed.username or parsed.password or parsed.fragment)):
                raise ValueError()
            address = public_addresses(parsed.hostname, 443)[0]
            connection = PinnedHTTPSConnection(parsed.hostname, address, 25)
            try:
                connection.request('GET', urlunsplit(('', '', parsed.path or '/', parsed.query, '')))
                response = connection.getresponse()
                length = response.getheader('Content-Length')
                if response.status != 200 or length and not 8 <= int(length) <= MAX_VIDEO_BYTES:
                    raise ValueError()
                first = response.read(12)
                valid = (extension == 'mp4' and first[4:8] == b'ftyp'
                         or extension == 'wav' and first[:4] == b'RIFF' and first[8:12] == b'WAVE'
                         or extension == 'flac' and first[:4] == b'fLaC'
                         or extension == 'mp3' and (first[:3] == b'ID3' or len(first) > 1 and first[0] == 255 and first[1] & 224 == 224))
                if len(first) != 12 or not valid:
                    raise ValueError()
                size = len(first)
                with destination.open('wb') as output:
                    output.write(first)
                    while chunk := response.read(128 * 1024):
                        size += len(chunk)
                        if size > MAX_VIDEO_BYTES:
                            raise ValueError()
                        output.write(chunk)
                    if length and size != int(length):
                        raise ValueError()
                    output.flush()
                    os.fsync(output.fileno())
            finally:
                connection.close()
        except (ValueError, OSError, http.client.HTTPException) as error:
            raise Problem(502, 'AutoDL 视频暂时无法保存到硬盘。') from error
