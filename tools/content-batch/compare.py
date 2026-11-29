"""Playbook step 7 — set pass A's and pass A2's versions beside the draft.

    python3 tools/content-batch/compare.py --items <dir>/items.json [--a <A answers.json>] [--a2 <A2 reply.txt>] [--filler-trial]

--a   pass A's answers as JSON: {"H-S1": [{"c": "...", "j": "..."}, ...], ...}
--a2  the second model's reply as pasted: one "ID | characters | jyutping | ..." line each

A line AGREES when any version matches the draft once punctuation, spelling variants
and a sentence-final particle are set aside. Everything else is listed as a phrasing
flag — ONE signal, and only where it makes a point about the line. Before counting
two passes that agree with each other as two signals, read the line's purpose: if a
word in it leads straight to that wording, it is one signal (CONTENT_PLAYBOOK.md §4).
A second model's jyutping is never a signal.

--filler-trial  ON TRIAL (William: set 2026-11-26 for batch 4, kept 2026-11-29 with one
exception). Marks a difference whose sole point is adding or dropping words on a fixed
list — 唔該 (m4 goi1), a pronoun, 啲 (di1), 咁 (gam3), 都 (dou1), 真係 (zan1 hai6), a final
particle — as FILLER: logged, not counted as a signal. EXCEPTION: a question with no final
particle at all. Adding one there is a register point, not filler — batch 4's bare
點解你嬲？ (dim2 gaai2 nei5 nau1?) read as confrontational. The flag only labels; it
changes nothing about what agrees, and CONTENT_PLAYBOOK.md §4 is unchanged until
William makes the trial a rule.
"""
import argparse, json
import re
from _common import norm, han, filler_norm, FINAL_PARTICLES

ap = argparse.ArgumentParser(); ap.add_argument('--items', required=True); ap.add_argument('--a'); ap.add_argument('--a2')
ap.add_argument('--filler-trial', action='store_true')
a = ap.parse_args()
def bare_question(s):
    # A question whose last clause ends with no final particle: 點解你嬲？
    t = re.sub(r'[？?！!。.\s]+$', '', s)
    return bool(re.search(r'[？?]\s*$', s)) and bool(t) and t[-1] not in FINAL_PARTICLES
def adds_final_particle(draft, v):
    t = re.sub(r'[？?！!。.\s]+$', '', v)
    return bool(t) and t[-1] in FINAL_PARTICLES
def tag(x, vs):
    # Under the trial: FILLER when every differing version is the draft give or take listed
    # words — unless the draft is a bare question and a version gives it a final particle.
    if not a.filler_trial: return ''
    if bare_question(x['c']) and any(adds_final_particle(x['c'], v) for v in vs): return ''
    return '  [FILLER — logged, not a signal]' if all(filler_norm(v) == filler_norm(x['c']) for v in vs) else ''
fill = {}
items = json.load(open(a.items, encoding='utf-8'))
V = {}
if a.a:
    V['A'] = {k: [v['c'] for v in vs] for k, vs in json.load(open(a.a, encoding='utf-8')).items()}
if a.a2:
    g = {}
    for l in open(a.a2, encoding='utf-8'):
        p = [x.strip() for x in l.strip().split('|')]
        if len(p) >= 3:
            g[p[0]] = [p[1]] + ([p[3]] if len(p) > 4 and p[3] else [])
    V['A2'] = g
for name, ans in V.items():
    missing = [x['id'] for x in items if x['id'] not in ans]
    diff = [x for x in items if x['id'] in ans and not any(norm(v) == norm(x['c']) for v in ans[x['id']])]
    first = sum(1 for x in items if x['id'] in ans and norm(ans[x['id']][0]) != norm(x['c']))
    over = [x['id'] for x in items if x['id'] in ans and len(han(ans[x['id']][0])) > 12]
    print(f"== pass {name}: differs on {len(diff)} of {len(items)} (first choice only: {first}); missing {missing}; over 12 characters: {over}")
    for x in diff:
        t = tag(x, ans[x['id']]); fill.setdefault(name, set())
        if t: fill[name].add(x['id'])
        print(f"{x['id']:7} {x['status'][:4]:4} DRAFT {x['c']}  ||  {name}: " + '  /  '.join(ans[x['id']]) + t)
    if a.filler_trial: print(f"== pass {name}: {len(fill[name])} of its {len(diff)} differences are filler only")
if len(V) == 2:
    both = [x['id'] for x in items if all(x['id'] in V[n] and not any(norm(v) == norm(x['c']) for v in V[n][x['id']]) for n in V)]
    print(f"== both passes differ from the draft on {len(both)} lines — read each: same point, or two different ones?\n{' '.join(both)}")
    if a.filler_trial:
        f = [i for i in both if any(i in fill.get(n, ()) for n in V)]
        print(f"== of those, {len(f)} have a filler-only difference in at least one pass — under the trial that pass is not a signal:\n{' '.join(f)}")
