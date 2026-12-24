"""Build a self-contained, bilingual catalogue from the two Markdown lists."""
import base64
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = HERE / 'dist'
BADGE = re.compile(r'\[!\[([^\]]+)\]\([^)]+\)\]\(([^)]+)\)')
LINK = re.compile(r'\[([^\]]+)\]\(([^)]+)\)')


def parse(path):
    rows = []
    headings = []
    active = False
    for line in path.read_text(encoding='utf8').splitlines():
        if line == '## Code as Policy':
            active = True
        if not active:
            continue
        if line.startswith('##'):
            level, name = line.split(' ', 1)
            headings[len(level)-2:] = [name]
        if not line.startswith('- '):
            continue
        # An escaped star can sit immediately before the closing bold marker.
        title, desc = re.split(r'(?<!\\)\*\*', line, maxsplit=2)[1:]
        title = title.replace(r'\*', '*')
        desc = desc.replace(r'\*', '*')
        links = BADGE.findall(desc)
        desc = BADGE.sub('', desc)
        links.extend((label, url) for label, url in LINK.findall(desc) if url.startswith('https://'))
        desc = LINK.sub(r'\1', desc).strip().lstrip(':：,， ').replace('**', '').replace('`', '')
        if not links or any(not url.startswith(('https://', 'http://')) for _, url in links):
            raise ValueError(f'Invalid link in {title}')
        rows.append(dict(title=title, desc=desc, links=links, star='⭐' in line[:10],
                         section=headings[0], sub=headings[-1] if len(headings)>1 else ''))
    return rows


def build():
    files = [ROOT / f for f in ('README.md', 'README.zh.md')]
    en, zh = map(parse, files)
    pattern = re.compile(r'^\*\*(Code as [A-Za-z]+)\.\*\* (.+)$', re.M)
    definitions = [dict(pattern.findall(f.read_text(encoding='utf8'))) for f in files]
    topics = {e['section'] for e in en if e['section'].startswith('Code as ')}
    if any(d.keys() != topics for d in definitions):
        raise ValueError('Each Code as X section needs a definition in both languages')
    glossary = json.dumps(definitions, ensure_ascii=False).replace('<', r'\u003c')
    if not en or len(en) != len(zh):
        raise ValueError('Different or empty README lists')
    entries = []
    for a, b in zip(en, zh):
        if [x[1] for x in a['links']] != [x[1] for x in b['links']] or a['star'] != b['star']:
            raise ValueError(f"Unaligned translations at {a['title']}")
        row = {key: [a[key], b[key]] for key in ('title', 'desc', 'section', 'sub')}
        entries.append(dict(row, links=a['links'], star=a['star']))
    data = json.dumps(entries, ensure_ascii=False).replace('<', r'\u003c')
    page = (HERE / 'index.html').read_text(encoding='utf8')
    page = page.replace('/*DEFINITIONS*/', glossary)
    for marker, source in [('/*STYLE*/','style.css'), ('/*APP*/','app.js')]:
        page = page.replace(marker, (HERE / source).read_text(encoding='utf8'))
    hero = base64.b64encode((HERE / 'assets/hero.png').read_bytes()).decode('ascii')
    page = page.replace('assets/hero.png', 'data:image/png;base64,' + hero)
    OUT.mkdir(exist_ok=True)
    (OUT / 'index.html').write_text(page.replace('/*DATA*/', data), encoding='utf8')
    print(f'Generated {len(entries)} entries in {OUT}')


if __name__ == '__main__':
    build()
