# Batch P3 setup — the structural half of More Everyday Verbs, run before inject.py.
#
#     python3 docs/review/2026-12-22-batch-p3-setup.py [--repo .]
#
# inject.py writes sentences and chats, never words or registration, so the new lesson's
# file and its registration are made here, as P2's setup did. Applies the decisions in
# 2026-12-22-batch-p3-scope.md §6 (William, 2026-12-22): 12 words, with 畀 (bei2) "give" in
# place of the proposal's 試 (si3) "try". Icon and key are the scope's defaults.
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

KEY, LABEL, ICON, COLOR = 'moreverbs', 'More Everyday Verbs', '🤝', '#3E7C6B'
if os.path.exists(path(f'data/topics/{KEY}.json')): sys.exit(f'{KEY}.json exists — run on a clean copy')

WORDS = [
    ('聽', 'teng1', 'Listen / Hear'),
    ('講', 'gong2', 'Speak / Talk'),
    ('話', 'waa6', 'Say (that…)'),
    ('叫', 'giu3', 'Ask (someone to) / Call'),
    ('見', 'gin3', 'See / Meet'),
    ('等', 'dang2', 'Wait'),
    ('幫', 'bong1', 'Help'),
    ('畀', 'bei2', 'Give'),
    ('搵', 'wan2', 'Look for / Find'),
    ('用', 'jung6', 'Use'),
    ('開', 'hoi1', 'Open / Turn on'),
    ('記得', 'gei3 dak1', 'Remember'),
]
words = [dict(id=f'{KEY}-{i:03d}', c=c, j=j, e=e) for i, (c, j, e) in enumerate(WORDS, 1)]
NOTE = ("Two of these verbs are both \"say\" in English. <strong>講</strong> (gong2) is to speak or talk — "
        "a language, or about something. 話 (waa6) comes before what someone said: 佢話佢唔嚟 "
        "(keoi5 waa6 keoi5 m4 lai4) \"she says she's not coming\".")
raw, _ = read('data/topics/verbs.json')              # for the file's own indent and final newline
write(f'data/topics/{KEY}.json', raw,
      dict(meta=dict(label=LABEL, icon=ICON, color=COLOR),
           rounds={'1': dict(note=NOTE, words=words, sentences=[], convo=None)}, _idSeq=len(words), _sidSeq=0))

# ── Registration: before Modal Verbs everywhere ──
raw, ix = read('data/topics_index.json')
i = next(k for k, x in enumerate(ix['topics']) if x['key'] == 'modals')
ix['topics'].insert(i, dict(key=KEY, label=LABEL, icon=ICON, color=COLOR, rounds=[1], wordCounts={'1': len(words)}))
write('data/topics_index.json', raw, ix)

raw, cats = read('data/categories.json')
m = {}
for k, v in cats['topic_map'].items():
    m[k] = v
    if k == 'verbs': m[KEY] = 'everyday'             # beside Everyday Verbs
assert KEY in m
cats['topic_map'] = m
write('data/categories.json', raw, cats)

raw, lp = read('data/learning_paths.json')
b = next(p for p in lp['paths'] if p['key'] == 'beginner')
next(s for s in b['stages'] if s['id'] == 'beginner-s5')['topics'].insert(0, KEY)
b['lessons'].insert(next(n for n, l in enumerate(b['lessons']) if l['topic'] == 'modals'), dict(topic=KEY, round=1))
write('data/learning_paths.json', raw, lp)

sw = open(path('sw.js'), encoding='utf-8').read()
for old, new in (("'modals', 'money',", "'modals', 'money', 'moreverbs',"), ('// 45 keys', '// 46 keys'),
                 ('`when` at P2.', '`when` at P2, `moreverbs` at P3.')):
    assert sw.count(old) == 1, f'sw.js: {old!r} not found once'
    sw = sw.replace(old, new)
open(path('sw.js'), 'w', encoding='utf-8').write(sw)
print('setup done: moreverbs.json made (12 words), registration')
