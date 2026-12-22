# Batch P4 setup — the word-list half of the ramp retrofit, run before inject.py.
#
#     python3 docs/review/2026-12-22-batch-p4-setup.py --stage 1|2 [--repo .]
#
# inject.py writes sentences, notes and chats, never words, so the decisions about words in
# 2026-12-22-batch-p4-scope.md §2 (William, 2026-12-22) are applied here. Stage 1 is round 1's,
# stage 2 round 2's; the release runs both. It refuses to run twice.
import argparse, json, os, re, sys

ap = argparse.ArgumentParser(); ap.add_argument('--repo', default='.'); ap.add_argument('--stage', required=True, choices='12')
a = ap.parse_args()
def path(*p): return os.path.join(a.repo, *p)
def read(p):
    raw = open(path(p), encoding='utf-8').read(); return raw, json.loads(raw)
def write(p, raw, data):
    m = re.search(r'\n( +)"', raw)
    out = json.dumps(data, ensure_ascii=False, indent=len(m.group(1)) if m else 2)
    open(path(p), 'w', encoding='utf-8').write(out + ('\n' if raw.endswith('\n') else ''))

# key, word that leaves, word that joins
WORDS = {
  '1': [
    ('greetings', None, ('呀', 'aa3', '(friendly ending)')),
    ('yesno',     None, ('冇問題', 'mou5 man6 tai4', 'No problem')),
    ('numbers',   None, ('個', 'go3', '(counts people or things)')),
    ('phrases',   None, ('唔好意思', 'm4 hou2 ji3 si1', 'Sorry / Excuse me')),
  ],
  '2': [('classifiers', '呢個', ('間', 'gaan1', 'Classifier: rooms / shops'))],
}[a.stage]
rawi, ix = read('data/topics_index.json')
for key, out, (c, j, e) in WORDS:
    p = f'data/topics/{key}.json'
    raw, d = read(p); ws = d['rounds']['1']['words']
    if any(w['c'] == c for w in ws): sys.exit(f'{key} already has {c} ({j}) — run on a clean copy')
    d['_idSeq'] += 1                                     # a retired id is never reused
    new = dict(id=f"{key}-{d['_idSeq']:03d}", c=c, j=j, e=e)
    if out:
        i = next(i for i, w in enumerate(ws) if w['c'] == out); ws[i] = new
    else:
        ws.append(new)
    write(p, raw, d)
    next(t for t in ix['topics'] if t['key'] == key)['wordCounts']['1'] = len(ws)
write('data/topics_index.json', rawi, ix)

# 唔好意思 ends in si1 (scope §1.3). Four lines and a note had si3. Useful Phrases chat 5 is
# rewritten whole by inject.py; the others are corrected here. Text only — no clip changes.
if a.stage == '1':
    n = 0
    for key in ('family', 'friends', 'school'):
        p = f'data/topics/{key}.json'
        s = open(path(p), encoding='utf-8').read()
        n += s.count('m4 hou2 ji3 si3')
        open(path(p), 'w', encoding='utf-8').write(s.replace('m4 hou2 ji3 si3', 'm4 hou2 ji3 si1'))
    # Family and School: the line and its breakdown. Friends: those and two in the note.
    assert n == 8, f'expected 8 readings of si3 outside Useful Phrases, found {n}'
# 嘩 "wow" is waa3 (round 2's review: pass A, and all 239 uses in HKCanCor). Six other lines have it;
# Food's had waa1. The other, Sentence Particles', is rewritten whole by inject.py. Text only.
if a.stage == '2':
    s = open(path('data/topics/food.json'), encoding='utf-8').read()
    assert s.count('"waa1') == 2, 'expected the line and its breakdown in Food'
    open(path('data/topics/food.json'), 'w', encoding='utf-8').write(s.replace('"waa1', '"waa3'))
print('setup done: stage', a.stage, '—', ', '.join(f'{k} +{w[0]} ({w[1]})' for k, _, w in WORDS))

# Asking Questions' intro note said 點解 "why" goes at the start. Since the review, both lines that
# use it put it after the person (你點解唔嚟？), which is just as right, so the note says both. Text only.
if a.stage == '2':
    s = open(path('data/topics/questions.json'), encoding='utf-8').read()
    was = "To ask 'why', put <strong>點解</strong> (dim2 gaai2) at the start."
    assert s.count(was) == 1, 'questions intro note: not as expected'
    s = s.replace(was, "To ask 'why', put <strong>點解</strong> (dim2 gaai2) at the start, or straight after the person.")
    open(path('data/topics/questions.json'), 'w', encoding='utf-8').write(s)
