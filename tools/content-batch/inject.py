"""Playbook step 5 — put a draft into a working copy of the data so the scripts can read it.

    python3 tools/content-batch/inject.py --draft <draft.py> [--repo .] [--round 1]

Then: node tools/mint-sentence-ids.js   (and revert any topic file it touched that
is not in the batch — it rewrites unrelated files), node tools/build-char-jyutping.js,
and the checks. Re-running needs a clean copy first: git checkout -- data/topics/<key>.json

A lesson's `remove` list takes those sentences out first (re-running needs a clean copy).
Its `notes` replace the note of a kept sentence, by sid; its `order` sets the sentences' order
(both added for P4, 2026-12-22: shorter notes, and easiest sentence first).

A draft's checkpoint chats (CHECKPOINTS) go into data/path_convos.json, each replacing the
chat of that id whole — so re-running needs no clean copy for them. Checkpoint lines keep
that file's form: "u" is written on every line, false for the other speaker.
"""
import argparse
from _common import load_draft, load_checkpoints, read_topic, write_topic, read_convos, write_convos

def sent(l, sid=None):
    o = {}
    if sid: o['sid'] = sid
    o.update(c=l['c'], j=l['j'], e=l['e'])
    if l.get('note'): o['note'] = l['note']
    o['bd'] = l['bd']
    return o

def line(l):
    o = {}
    if l.get('u'): o['u'] = True
    o.update(c=l['c'], j=l['j'], e=l['e'])
    o['bd'] = l['bd']
    return o

ap = argparse.ArgumentParser()
ap.add_argument('--draft', required=True); ap.add_argument('--repo', default='.'); ap.add_argument('--round', default='1')
a = ap.parse_args()
for key, D in load_draft(a.draft).items():
    raw, d = read_topic(a.repo, key)
    r = d['rounds'][a.round]
    # `remove`: sids that leave the lesson — a sentence moving to another lesson goes in that
    # lesson's `new` and takes a new sid there. Added for P2 (2026-12-21); its clip is deleted
    # at release, which audio_release_check.py lists.
    gone = set(D.get('remove', []))
    missing = gone - {s.get('sid') for s in r['sentences']}
    if missing: raise SystemExit(f'{key}: remove names no sentence: {sorted(missing)}')
    r['sentences'] = [s for s in r['sentences'] if s.get('sid') not in gone]
    for i, s in enumerate(r['sentences']):
        if s.get('sid') in D['rewrite']:
            r['sentences'][i] = sent(D['rewrite'][s['sid']][0], s['sid'])   # a rewrite keeps its ID
    for sid, note in D.get('notes', {}).items():
        s = next((s for s in r['sentences'] if s.get('sid') == sid and sid not in D['rewrite']), None)
        if not s: raise SystemExit(f'{key}: notes names no kept sentence: {sid}')
        s['note'] = note
        if 'bd' in s: s['bd'] = s.pop('bd')        # keep the file's key order: note, then bd
    new = [sent(l) for l in D['new']]
    r['sentences'] += new
    if D.get('order'):
        by = {**{s['sid']: s for s in r['sentences'] if s.get('sid')}, **{f'new{i}': s for i, s in enumerate(new, 1)}}
        if sorted(by) != sorted(D['order']):
            raise SystemExit(f"{key}: order must name every sentence once; differs on {sorted(set(by) ^ set(D['order']))}")
        r['sentences'] = [by[x] for x in D['order']]
    if D.get('chat'):
        r['convo'] = dict(title=D['title'], speakers=D['speakers'], lines=[line(l) for l in D['chat']])
    write_topic(a.repo, key, raw, d)
    print('injected', key)
CP = load_checkpoints(a.draft)
if CP:
    raw, d = read_convos(a.repo)
    for cpid, C in CP.items():
        cv = d['convos'].setdefault(cpid, {})   # keeps any other field the chat has
        cv.update(title=C['title'], speakers=C['speakers'],
                  lines=[dict(u=bool(l.get('u')), c=l['c'], j=l['j'], e=l['e'], bd=l['bd']) for l in C['chat']])
        print('injected checkpoint', cpid)
    write_convos(a.repo, raw, d)
