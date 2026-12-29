#!/usr/bin/env python3
"""Keeps the lessons' JSON and all-modules.csv the same.   Run:  python3 packages/content/sync.py

Add a video link in EITHER place, then run this: it is copied to the other one.
  JSON: change  "video": "upcoming"  to  "video": "https://youtu.be/..."
  CSV:  change  upcoming  in the "Video link" column to the link
Everything else, such as a story or a tool's numbers, is changed in the JSON only; the CSV is written again each time.
It changes nothing if it finds a mistake."""
import csv, json, pathlib, re, sys

HERE = pathlib.Path(__file__).parent
SHEET = HERE / 'all-modules.csv'
HEAD = ['Order', 'Level', 'Module', 'Lesson no.', 'Lesson name', 'Roadmap title', 'Step', 'Type', 'Content', 'Details or answer', 'Video link', 'Required', 'Release date', 'Status', 'From', 'Module ID', 'Item ID']
FROM = {'roadmap': 'Roadmap', 'script': 'Video script', 'plan': 'Module 1.1 plan', 'claude': 'Written by Claude'}
LINK = re.compile(r'https://(youtu\.be/|(www\.)?youtube\.com/)\S+$')
stop = lambda text: sys.exit('Nothing was changed. ' + text)

files = {}
for p in sorted((HERE / 'src/modules').glob('*.json')):
    try: files[p] = json.loads(p.read_text('utf-8'))
    except json.JSONDecodeError as e: stop(f'{p.name} has a typing mistake at line {e.lineno}: {e.msg}')
road = json.loads((HERE / 'src/road.json').read_text('utf-8'))

def videos(m):
    """Every video of a module, with the ID it has in the CSV."""
    for t in m['topics']:
        for s in t['stages']:
            if s['type'] == 'watch':
                for x in s['items']: yield f"{t['id']}/{x['id']}", x
    for v in m['supportingVideos']: yield f"extra-{v['number']}", v

# 1. links typed in the CSV
if SHEET.exists():
    try: rows = list(csv.DictReader(SHEET.open(encoding='utf-8-sig', newline='')))
    except UnicodeDecodeError: stop('Save the CSV as "CSV UTF-8" in Excel, then try again.')
    if not rows or not {'Module ID', 'Item ID', 'Video link'} <= set(rows[0]): stop('The CSV lost its Module ID, Item ID or Video link column.')
    typed = {(r['Module ID'], r['Item ID']): (r['Video link'] or '').strip() for r in rows if r['Type'] in ('Video', 'Supporting video')}
    for d in files.values():
        for id, v in videos(d['module']):
            new = typed.get((d['module']['id'], id), '')
            if new in ('', 'upcoming', v['video']): continue
            if v['video'] != 'upcoming': stop(f"\"{v['title']}\" has two different links:\n  JSON {v['video']}\n  CSV  {new}\nMake them the same, then try again.")
            v['video'] = new

# 2. checks
seen, order = set(), [(l['number'], m['number']) for l, m in ((d['level'], d['module']) for d in files.values())]
if sorted(order) != [(l, m) for l in range(1, 7) for m in range(1, 9)]: stop('There should be 6 levels with 8 modules each.')
for p, d in files.items():
    lv, m = d['level'], d['module']; r = road[lv['number'] - 1]; rm = r['modules'][m['number'] - 1]
    if (lv['name'], lv['title'], m['title'], [t['title'] for t in m['topics']]) != (r['name'], r['title'], rm['title'], rm['topics']): stop(f'The titles in {p.name} do not match road.json.')
    for id in [m['id']] + [t['id'] for t in m['topics']]:
        if id in seen: stop(f'The ID "{id}" is used twice.')
        seen.add(id)
    for t in m['topics']:
        items = [x for s in t['stages'] for x in s['items']]
        if len({x['id'] for x in items}) != len(items): stop(f"An item ID is used twice in \"{t['title']}\".")
        if sum(x['required'] for s in t['stages'] if s['type'] == 'play' for x in s['items']) > 1: stop(f"\"{t['title']}\" has more than one required playground.")
    for id, v in videos(m):
        if v['video'] != 'upcoming' and not LINK.match(v['video']): stop(f"This is not a YouTube link: \"{v['video']}\" ({v['title']})")

# 3. write both
def answer(q):
    if q['type'] == 'sort': return '; '.join(f"{x['text']} = {q['choices'][x['answer']]}" for x in q['items'])
    if q['type'] == 'open': return 'Answer: ' + q['answer']
    return f"Options: {' / '.join(q['options'])}. Answer: {q['options'][q['answer']]}. {q['why']}"

out = []
for p, d in files.items():
    lv, m = d['level'], d['module']
    def add(t, step, kind, id, text, detail='', video='', required=True, release='', status='', source='roadmap'):
        out.append([len(out) + 1, f"{lv['number']}. {lv['name']}: {lv['title']}", f"{lv['number']}.{m['number']} {m['title']}", *((t['number'], t['shortTitle'] or t['title'], t['title']) if t else ('', '', '')),
                    step, kind, text, detail, video, 'Yes' if required else 'Optional', release, status.capitalize(), FROM[source], m['id'], id])
    for t in m['topics']:
        for n, s in enumerate(t['stages'], 1):
            step = f"{n}. {s['type'].capitalize()}"
            for c in s.get('concepts', []): add(t, step, 'Concept', f"{t['id']}/{c['id']}", c['name'], c['explanation'], status='ready')
            for x in s['items']:
                id = f"{t['id']}/{x['id']}"
                if s['type'] == 'watch': add(t, step, 'Video', id, x['title'], f"Script: {x['script']}", x['video'], x['required'], status='upcoming' if x['video'] == 'upcoming' else 'ready')
                elif s['type'] == 'quiz': add(t, step, 'Sorting question' if x['type'] == 'sort' else 'Question', id, x['question'], answer(x), '', x['required'], '', x['status'], x['source'])
                else: add(t, step, 'Playground', id, x['title'], x['goal'] or '', '', x['required'], '', x['status'], x['source'])
    c = m['completion']; a = c['assessment']
    for k, name in (('challenge', 'Challenge'), ('realWorld', 'Real-world reference')): add(None, 'Finish', name, k, c[k]['text'], required=c[k]['required'])
    for q in a['questions']: add(None, 'Module test', 'Question', f"{a['id']}/{q['id']}", q['question'], answer(q), status=q['status'], source=q['source'])
    if not a['questions']: add(None, 'Module test', 'Question', a['id'], 'Questions not written yet', status='to write')
    by = {t['id']: t for t in m['topics']}
    for v in m['supportingVideos']: add(by.get(v['topic']), 'Watch more', 'Supporting video', f"extra-{v['number']}", v['title'], v['covers'], v['video'], False, v['release'], 'upcoming' if v['video'] == 'upcoming' else 'ready')
for p, d in files.items(): p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n', 'utf-8')
with SHEET.open('w', encoding='utf-8-sig', newline='') as f: csv.writer(f).writerows([HEAD, *out])  # utf-8-sig, so Excel shows ₹
every = [v for d in files.values() for _, v in videos(d['module'])]
print(f"{len(files)} modules, {sum(len(d['module']['topics']) for d in files.values())} lessons, {len(out)} rows. Video links added: {sum(v['video'] != 'upcoming' for v in every)} of {len(every)}")
