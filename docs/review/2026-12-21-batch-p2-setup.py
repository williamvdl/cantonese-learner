# Batch P2 setup — the structural half of Talking About Time, run before inject.py.
#
#     python3 docs/review/2026-12-21-batch-p2-setup.py [--repo .]
#
# inject.py writes sentences and chats, never words or registration, so a new lesson's
# file and a word moving between lessons are made here (P1 did the same by hand). This
# applies the decisions in 2026-12-20-batch-p2-scope.md §6, all William's, 2026-12-21:
#   1. When & How Long has 14 words — the 12 recommended, with 下晝 (haa6 zau3) and 半 (bun3).
#   2. The five words moving from Days & Time keep their IDs (time-001, -002, -003, -011,
#      -012), as eight Food words did before them. No word audio changes for them.
#   3. Icons: 🕐 for When & How Long, 📅 for Days & Dates.
#   4. Transport's chat line 搭船大概一個鐘。 takes 鐘頭 (zung1 tau4), the word this lesson
#      teaches, so "hour" has one form across the app.
# Not here: the two moved sentences, which are lines in the draft (new sids, new audio),
# and their removal from Days & Time, which is the draft's `remove` key.
# Run on a clean copy: it refuses to run twice.
import argparse, json, os, re, sys

ap = argparse.ArgumentParser(); ap.add_argument('--repo', default='.')
R = ap.parse_args().repo
def path(*p): return os.path.join(R, *p)
def read(p):
    raw = open(path(p), encoding='utf-8').read(); return raw, json.loads(raw)
def write(p, raw, data):
    m = re.search(r'\n( +)"', raw)
    out = json.dumps(data, ensure_ascii=False, indent=len(m.group(1)) if m else 2)
    open(path(p), 'w', encoding='utf-8').write(out + ('\n' if raw.endswith('\n') else ''))

if os.path.exists(path('data/topics/when.json')): sys.exit('when.json exists — run on a clean copy')

# ── Days & Time → Days & Dates: five words out, renamed, new icon ──
raw, t = read('data/topics/time.json')
r = t['rounds']['1']
MOVE = ['time-001', 'time-002', 'time-003', 'time-011', 'time-012']
moved = {w['id']: w for w in r['words'] if w['id'] in MOVE}
assert len(moved) == 5, 'a moving word is missing'
r['words'] = [w for w in r['words'] if w['id'] not in MOVE]
t['meta'].update(label='Days & Dates', icon='📅')
write('data/topics/time.json', raw, t)

# ── When & How Long: a new file. Moved words keep their IDs; new ones are when-NNN ──
def new(n, c, j, e): return dict(id=f'when-{n:03d}', c=c, j=j, e=e)
words = [
    new(1, '而家', 'ji4 gaa1', 'Now'),
    moved['time-001'],                                   # 今日 today
    moved['time-002'],                                   # 聽日 tomorrow
    moved['time-003'],                                   # 琴日 yesterday
    new(2, '今晚', 'gam1 maan5', 'Tonight'),
    moved['time-011'],                                   # 朝早 morning
    new(3, '下晝', 'haa6 zau3', 'Afternoon'),
    moved['time-012'],                                   # 夜晚 night
    new(4, '點', 'dim2', "O'clock"),
    new(5, '幾點', 'gei2 dim2', 'What time?'),
    new(6, '半', 'bun3', 'Half past'),
    new(7, '分鐘', 'fan1 zung1', 'Minute'),
    new(8, '鐘頭', 'zung1 tau4', 'Hour'),
    new(9, '幾耐', 'gei2 noi6', 'How long?'),
]
# The intro note: inject.py does not write one, so it is made here with the file.
NOTE = ("Time words go near the front of a sentence, before the action: 我聽日返嚟 (ngo5 ting1 jat6 "
        "faan1 lai4) \"I'll be back tomorrow\". Two words for the clock are easy to mix up. "
        "<strong>點</strong> (dim2) tells the time — 三點 (saam1 dim2) \"three o'clock\" — and "
        "<strong>鐘頭</strong> (zung1 tau4) measures it — 三個鐘頭 (saam1 go3 zung1 tau4) \"three hours\".")
when = dict(meta=dict(label='When & How Long', icon='🕐', color='#6C3483'),
            rounds={'1': dict(note=NOTE, words=words, sentences=[], convo=None)},
            _idSeq=9, _sidSeq=0)
write('data/topics/when.json', raw, when)

# ── Registration ──
raw, ix = read('data/topics_index.json')
i = next(k for k, x in enumerate(ix['topics']) if x['key'] == 'time')
ix['topics'][i].update(label='Days & Dates', icon='📅', wordCounts={'1': len(r['words'])})
ix['topics'].insert(i, dict(key='when', label='When & How Long', icon='🕐', color='#6C3483',
                            rounds=[1], wordCounts={'1': len(words)}))
write('data/topics_index.json', raw, ix)

raw, cats = read('data/categories.json')
m = {}
for k_, v in cats['topic_map'].items():               # beside `time`, as the map groups by path order
    if k_ == 'time': m['when'] = 'everyday'
    m[k_] = v
cats['topic_map'] = m
write('data/categories.json', raw, cats)

raw, lp = read('data/learning_paths.json')
b = next(p for p in lp['paths'] if p['key'] == 'beginner')
st = next(s for s in b['stages'] if s['id'] == 'beginner-s12')
st['topics'] = ['when', 'time']
st['checkpoint']['convo'] = 'beginner-s12'           # how a stage finds its chat (app.js)
k = next(n for n, l in enumerate(b['lessons']) if l['topic'] == 'time')
b['lessons'].insert(k, dict(topic='when', round=1))
write('data/learning_paths.json', raw, lp)

sw = open(path('sw.js'), encoding='utf-8').read()
assert "'tense', 'time'," in sw and '// 44 keys' in sw
sw = sw.replace("'transport', 'verbs', 'weather',", "'transport', 'verbs', 'weather', 'when',")
sw = sw.replace('// 44 keys', '// 45 keys').replace("`verbs` and `littlewords` joined at v181.", "`verbs` and `littlewords` joined at v181, `when` at P2.")
open(path('sw.js'), 'w', encoding='utf-8').write(sw)

# ── Transport: one word in one chat line (decision 4) ──
raw, tr = read('data/topics/transport.json')
hit = 0
for R_ in tr['rounds'].values():
    for l in (R_.get('convo') or {}).get('lines', []):
        if l['c'] == '搭船大概一個鐘。':
            l['c'] = '搭船大概一個鐘頭。'; l['j'] = 'daap3 syun4 daai6 koi3 jat1 go3 zung1 tau4.'
            for x in l['bd']:
                if x['c'] == '一個鐘': x.update(c='一個鐘頭', j='jat1 go3 zung1 tau4', e='an hour')
            hit += 1
assert hit == 1, f'Transport line found {hit} times'
write('data/topics/transport.json', raw, tr)
print('setup done: when.json made (14 words), Days & Dates 13 words, registration, Transport line')
