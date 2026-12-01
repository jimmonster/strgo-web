#!/usr/bin/env python3
"""Verify the SWARMERA entry in both supported STRGO homepage variants."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


class Homepage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.scripts = set()
        self.classic_link = False

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == 'script' and 'src' in attributes:
            url = urlsplit(attributes['src'])
            if not url.scheme and not url.netloc:
                self.scripts.add(url.path)
        if tag == 'a' and attributes.get('href') == '/swarmera/':
            self.classic_link |= 'portal-swarmera' in attributes.get('class', '').split()


def check_entry(registry):
    entries = [item for item in registry.get('entries', []) if item.get('id') == 'S07']
    if len(entries) != 1 or entries[0].get('route') != '/swarmera/' or entries[0].get('group') != '网页实验':
        raise ValueError('SWARMERA 入口缺失、重复或路径不正确')


def main():
    if len(sys.argv) != 4:
        raise ValueError('用法：verify-homepage.py 首页.html 门户注册表.js 共享注册表.json')
    page = Homepage()
    page.feed(Path(sys.argv[1]).read_text(encoding='utf-8'))
    script = Path(sys.argv[2]).read_text(encoding='utf-8')
    match = re.fullmatch(r'\s*window\.STRGO\s*=\s*(\{.*\})\s*;\s*', script, re.DOTALL)
    if not match:
        raise ValueError('门户注册表格式不正确')
    check_entry(json.loads(match.group(1)))
    check_entry(json.loads(Path(sys.argv[3]).read_text(encoding='utf-8')))
    if page.classic_link:
        print('经典首页 SWARMERA 入口及功能目录已验证。')
    elif {'/hub/registry.js', '/hub/app.js'} <= page.scripts:
        print('统一首页及其 SWARMERA 功能目录已验证。')
    else:
        raise ValueError('首页缺少 SWARMERA 入口或统一门户脚本')


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, TypeError, AttributeError) as error:
        raise SystemExit('首页入口校验失败：' + str(error))
