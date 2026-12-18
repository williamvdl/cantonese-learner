"""Playbook step 4/5 — check a draft's readings and breakdowns before it is injected.

    python3 tools/content-batch/verify.py --draft <draft.py> [--repo .]

Reads the draft's lessons (DRAFT) and its checkpoint chats (CHECKPOINTS, if it has any),
and gives both the same checks.

Prints one line per finding:
  COUNT        characters and jyutping syllables do not line up — always a fault
  BD-TEXT/BD-J the breakdown does not add up to the line — always a fault
  DIFF         a reading differs from the corpus dictionary — check it
  AMB          the character has more than one reading in the corpus — check it is the right one
  NOT-IN-DICT  a character the app has not used before — a new surrounding word; is it plain enough?
--purposes   instead of the checks, a reading list for step 4: each line's English beside its
             purpose, with the purpose's words the English does not contain, and each chat's card
             (goal, hitch, ending) with its words no chat line's English contains. A purpose may
             say only what its line says; a detail it adds, both review passes add too (batches 4
             and 5: 22 of 23 led agreements). About one listed word in twenty is such a detail;
             read each and ask "does the line say this?" Nothing here is a fault.

  PURPOSE      a purpose uses a word that led both pass A and A2 to one wording before (_common.py
               PURPOSE_WATCH). Not a fault here, but packets.py will stop on it: reword the purpose
               to say what the line does, or clear the line with --purpose-ok if the word is harmless
"""
import argparse, json, os
from _common import (load_draft, load_checkpoints, han, syllables, purpose_flags, draft_purposes,
                     checkpoint_purposes, extra_words, read_topic)

ap = argparse.ArgumentParser(); ap.add_argument('--draft', required=True); ap.add_argument('--repo', default='.')
ap.add_argument('--purposes', action='store_true', help='print the step-4 purpose reading list instead of the checks')
a = ap.parse_args()

if a.purposes:   # step 4's reading list — see the header
    total = n = 0
    for key, D in load_draft(a.draft).items():
        old = {s.get('sid'): s for s in read_topic(a.repo, key)[1]['rounds']['1']['sentences']}
        eng = {}
        for sid in D['keepP']: eng[sid] = old[sid]['e']
        for sid, v in D['rewrite'].items(): eng[sid] = v[0]['e']
        lines = [l for l in D['new']] + D.get('chat', [])
        print(f"== {D['name']}")
        for lid, p in draft_purposes(a.repo, key, D):
            e = next((l['e'] for l in lines if l['p'] == p), None)
            if e is None: e = next(eng[sid] for sid in eng if (D['rewrite'][sid][0]['p'] if sid in D['rewrite'] else D['keepP'][sid]) == p)
            x = extra_words(p, e); total += len(x); n += 1
            print(f"{lid:7} {', '.join(x) if x else '—':32} | {e}\n{'':7} {'':32} | P: {p}")
        if D.get('chat'):
            ce = ' '.join(l['e'] for l in D['chat']); c = D['card']
            x = extra_words(' '.join(c[f] for f in ('goal', 'hitch', 'end')), ce)
            print(f"CARD    {', '.join(x) if x else '—'}  (goal, hitch and ending words no chat line's English has)")
    for cpid, C in load_checkpoints(a.draft).items():
        print(f"== {C['name']} ({cpid})")
        for (lid, p), l in zip(checkpoint_purposes(C), C['chat']):
            x = extra_words(p, l['e']); total += len(x); n += 1
            print(f"{lid:7} {', '.join(x) if x else '—':32} | {l['e']}\n{'':7} {'':32} | P: {p}")
        c = C['card']; x = extra_words(' '.join(c[f] for f in ('goal', 'hitch', 'end')), ' '.join(l['e'] for l in C['chat']))
        print(f"CARD    {', '.join(x) if x else '—'}  (goal, hitch and ending words no chat line's English has)")
    print(f"== {n} purposes, {total} words listed — read each: does the line say this?")
    raise SystemExit(0)
d = json.load(open(os.path.join(a.repo, 'data', 'char-jyutping.json'), encoding='utf-8'))
issues = []
def chk(tag, c, j):
    h, s = han(c), syllables(j)
    if len(h) != len(s): issues.append((tag, 'COUNT', c, j)); return
    for ch, r in zip(h, s):
        e = d.get(ch)
        if not e: issues.append((tag, 'NOT-IN-DICT', ch, r))
        elif e['j'] != r: issues.append((tag, 'AMB' if e.get('amb') else 'DIFF', ch, r, e['j']))
def chk_lines(name, lines, purposes):
    # Lessons and checkpoint chats get the same checks.
    for i, l in enumerate(lines):
        tag = f'{name}:{i}'
        chk(tag, l['c'], l['j'])
        if ''.join(b['c'] for b in l['bd']) != ''.join(han(l['c'])): issues.append((tag, 'BD-TEXT', l['c']))
        if ' '.join(b['j'] for b in l['bd']).split() != syllables(l['j']): issues.append((tag, 'BD-J', l['c']))
        for b in l['bd']: chk(tag + ':bd', b['c'], b['j'])
    for lid, p in purposes:
        for w, leads, b in purpose_flags(p): issues.append((lid, 'PURPOSE', f'"{w}" led to {leads} in batch {b}', p))
for key, D in load_draft(a.draft).items():
    chk_lines(key, D['new'] + [v[0] for v in D['rewrite'].values()] + D.get('chat', []), draft_purposes(a.repo, key, D))
for cpid, C in load_checkpoints(a.draft).items():
    chk_lines(cpid, C['chat'], checkpoint_purposes(C))
for x in issues: print(x)
hard = [x for x in issues if x[1] in ('COUNT', 'BD-TEXT', 'BD-J')]
np = len({x[0] for x in issues if x[1] == 'PURPOSE'})
print(f'{len(issues)} findings, {len(hard)} of them faults; {np} purposes on the watch-list — packets.py stops on them until reworded or cleared')
raise SystemExit(1 if hard else 0)
