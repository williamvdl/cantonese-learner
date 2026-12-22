"""Playbook step 6 — build the review packets. Run after the draft is injected and
sentence IDs are minted, because line order and IDs are read back from the data.

    python3 tools/content-batch/packets.py --draft <draft.py> --out <dir> [--repo .] [--round 1] [--purpose-ok ID,ID]

STOPS, writing nothing, while any purpose uses a word on the watch-list (_common.py
PURPOSE_WATCH): words that, in earlier batches, led pass A and pass A2 to the same Cantonese
and so turned two signals into one. Reword the purpose to say what the line does without the
word, or — when the word is harmless in context, e.g. "when" in "ask when it opens", which
does not lead to 嗰陣 (go2 zan6) — clear that line by id: --purpose-ok T-S1,D-C4. Clearing is
per line, never for the whole batch, and an id that is not flagged is an error, so a typo
cannot clear nothing quietly. Cleared lines are marked purpose_ok in items.json, for the review.

A draft's checkpoint chats (CHECKPOINTS) go into every packet after the lessons, read back
from data/path_convos.json, so inject them first too. A checkpoint chat has no sentences
and no word list of its own: its packets list the words of the lessons its stage reviews,
found from learning_paths.json — the stage whose checkpoint opens this chat.

Writes into <dir>:
  items.json        every line of every lesson in the batch, kept ones included, with its line id
                    (a checkpoint chat's lines carry the chat's id as their "lesson")
  A/packet.txt      pass A  — scene card, words, each line's purpose. No draft, no English.
  A2/prompt.txt     pass A2 — pass A's packet plus the answer format, for William to paste
                    into a fresh chat with a non-Claude AI
  B/packet.txt      pass B  — the Cantonese only
  C/packet.txt      pass C  — everything, plus the tier's limits and the house list

Each pass goes to a separate, fresh reviewer session that is told to read only its
own packet. The instruction texts below are the fixed texts of CONTENT_PLAYBOOK.md §3:
change them there first, then here.

THE TIER LIMITS AND HOUSE LIST BELOW ARE TIER 1'S, AND A COPY of CONTENT_SPEC_TIER1.md §4-5
and CONTENT_PLAYBOOK.md §5. Update this file whenever either changes, and write a
tier-2 block before using it on tier-2 content.
"""
import argparse, json, os
from _common import load_draft, load_checkpoints, read_topic, read_convos, purpose_flags

IA = """You are writing Cantonese lesson content as spoken in Hong Kong, for the
level stated. For each numbered line, write how a Hong Kong speaker would
naturally say it in everyday speech, in traditional characters with
jyutping. Give two versions where there are two natural ways. Use the
lesson's words where the line calls for them. Keep each line as short and
simple as the level needs. Do not explain."""
IB = """Translate each numbered Cantonese line into plain English, as literally as
stays natural. If a line is ambiguous, odd, or reads as written Chinese
rather than speech, say so after the translation in one short note."""
IC = """Check each numbered line against the list. For each line answer PASS, or
FLAG with one code and one sentence of reason. Do not rewrite any line. Only
flag a real fault; do not flag to be safe. Then answer the three chat
questions."""
A2_FORMAT = """
## How to answer

Answer every numbered line ({n} in all), in order. Reply with plain text lines inside one code block — not a table, no columns. One line per numbered item, in this exact form and nothing else:

ID | first version in traditional characters | its jyutping | second version (or leave blank) | its jyutping

Example:
X-S0 | 早晨！ | zou2 san4 | |   (an example of the form only; X-S0 is not one of the lines)

Do not add explanations, headings or comments.
"""
LIMITS = """THE LIST

Level limits (beginner tier):
- A sentence aims for 4-8 Chinese characters. Up to 12 is allowed when it carries two of the lesson's words. Over 12 is a fault.
- A chat line aims for up to 9 characters. Over 12 is a fault.
- One idea per sentence. A short pair of clauses (a set phrase and a request, or two very short clauses side by side) is allowed sparingly.
- No connective words in a stand-alone sentence. In a chat, a plain connective may appear in at most two lines.
- The words around the lesson word must be common, everyday and plain.
- Register: neutral, everyday, spoken Hong Kong Cantonese. No written-Chinese forms, no slang, no formal register.
- A lesson or chat marked OPENING RAMP is for someone who starts with no Cantonese at all. Flag H for a line that person could not say back after hearing it twice, for a line with two ideas, or for a new word that is grammar (a tense marker, a linking word) and not a thing you can picture or a final particle. How many new words a line has is already checked; do not count them.

House list (already ruled on by a native speaker):
- Never use -> use instead: 好的 as an agreeing reply -> 好呀; 兒子 -> 仔; 女兒 -> 女; 嬰兒 -> BB; 鳥 -> 雀仔; 外公/外婆 -> 公公/婆婆; 激動 for "excited" -> 興奮; 派對 -> party; 圍巾 -> 頸巾; 棕色 -> 啡色; 找換 for "change money" -> 唱錢.
- Readings, as said: 弟弟 dai4 dai2; 嫲嫲 maa4 maa4; 藥房 joek6 fong4; 餐牌 caan1 paai2; 扮 baan6; 散紙 saan2 zi2; 聽歌 teng1 go1; 囉 lo1; 鴨 aap3; 凍檸茶 dung3 ning4 caa4.
- Fine as they are, do not flag: a question ending in 嗎; 想要; 提款機; 晚上好; and either word of these pairs: 旁邊/側邊 (beside), 椅/櫈 (chair), 蔬菜/菜 (vegetables).

House convention (set by the course owner):
- A particular thing someone owns takes a classifier for "my"/"your", not 嘅: 我間房, 你個銀包, 我部電話. 嘅 stays right for a relationship after 係 (佢係我嘅朋友), something abstract (我嘅興趣), "mine" with no noun (呢個係我嘅), and set phrases (多謝你嘅邀請).
- "Bored" is 悶, not 無聊 (which can be heard as "silly" or "boring" about yourself).
- "Exactly" is 係囉 and "of course" is 梗係啦, not 梗係囉. 嘩 "wow" is read waa3.

Codes:
W  A written-Chinese or Mandarin-style word where speech uses another
P  A sentence-final particle missing, or the wrong one for the tone
C  The wrong classifier
S  Stiff: a full textbook sentence where a speaker would drop words
R  Wrong register for the scene
T  An English idiom translated word for word
H  Too hard for the tier: over length, two ideas, an uncommon surrounding word
J  Jyutping does not match the characters
E  The English does not match the Cantonese

The three chat questions (answer for each lesson's chat):
Q1  Does every reply follow from the line before it?
Q2  Does the chat have the goal, hitch and ending its scene card promises?
Q3  Is any lesson word there only to be there?"""

ap = argparse.ArgumentParser()
ap.add_argument('--draft', required=True); ap.add_argument('--out', required=True)
ap.add_argument('--repo', default='.'); ap.add_argument('--round', default='1')
ap.add_argument('--purpose-ok', default='', help='comma-separated line ids whose watch-list word is harmless')
a = ap.parse_args()
DRAFT = load_draft(a.draft)
CPS = load_checkpoints(a.draft)
items, words = [], {}
for k, D in DRAFT.items():
    r = read_topic(a.repo, k)[1]['rounds'][a.round]
    words[k] = r['words']
    newp = {l['c']: l['p'] for l in D['new']}
    rwp = {v[0]['c']: v[0]['p'] for v in D['rewrite'].values()}
    for i, s in enumerate(r['sentences'], 1):
        status = 'new' if s['c'] in newp else 'rewritten' if s['c'] in rwp else 'kept'
        # `only`: a finished lesson where a line or two changed sends just those (P4, 2026-12-22).
        if D.get('only') and status == 'kept': continue
        p = newp.get(s['c']) or rwp.get(s['c']) or D['keepP'][s['sid']]     # every kept line needs a purpose too
        items.append(dict(id=f"{D['pre']}-S{i}", lesson=k, kind='sent', status=status, sp=None, c=s['c'], j=s['j'], e=s['e'], p=p, sid=s['sid']))
    # A lesson whose chat is kept and not re-reviewed has no `chat` in the draft (P2's Days &
    # Dates, reviewed four days earlier): its packets carry its sentences only.
    for i, (l, dl) in enumerate(zip(r['convo']['lines'], D.get('chat') or []), 1):
        assert l['c'] == dl['c'], f'{k} chat line {i}: the data is not this draft — inject first'
        items.append(dict(id=f"{D['pre']}-C{i}", lesson=k, kind='chat', status='new', sp='You' if l.get('u') else D['speakers'][0], c=l['c'], j=l['j'], e=l['e'], p=dl['p']))
convos = read_convos(a.repo)[1]['convos'] if CPS else {}
paths = json.load(open(os.path.join(a.repo, 'data', 'learning_paths.json'), encoding='utf-8'))['paths']
# The opening ramp (CONTENT_SPEC_TIER1.md §4.10): the beginner path's first three stages, and
# the length its lines aim for. The level line tells passes A and A2; the mark tells pass C.
RAMP_LEN = [('beginner-s1', 6, 8), ('beginner-s2', 8, 9), ('beginner-s12', 8, 9)]
def ramp(k):   # a lesson key or a checkpoint chat id -> (syllables, syllables for the other speaker), or None
    for p in paths:
        for s in p.get('stages', []):
            for sid, n, m in RAMP_LEN:
                if s['id'] == sid and a.round == '1' and (k in s['topics'] or (s.get('checkpoint') or {}).get('convo') == k): return n, m
def level(k):
    r = ramp(k)
    return "Level: beginner (the first tier of a Cantonese course)." + (
        f" This is one of the course's first lessons, for someone starting with no Cantonese: keep each line to about {r[0]} syllables"
        + (f", or {r[1]} for the other speaker in the chat" if r[1] != r[0] else '') + ", with very common words." if r else '')
def mark(k): return ' — OPENING RAMP' if ramp(k) else ''
reviews = {}   # checkpoint chat id -> the lesson keys its stage reviews
for cpid, Q in CPS.items():
    st = next((s for p in paths for s in p.get('stages', []) if (s.get('checkpoint') or {}).get('convo') == cpid), None)
    assert st, f'{cpid}: no stage has this checkpoint chat in learning_paths.json'
    reviews[cpid] = st['topics']
    words[cpid] = [w for k in st['topics'] for w in read_topic(a.repo, k)[1]['rounds'][a.round]['words']]
    lines = convos[cpid]['lines']
    assert len(lines) == len(Q['chat']), f'{cpid}: the data is not this draft — inject first'
    for i, (l, dl) in enumerate(zip(lines, Q['chat']), 1):
        assert l['c'] == dl['c'], f'{cpid} line {i}: the data is not this draft — inject first'
        items.append(dict(id=f"{Q['pre']}-C{i}", lesson=cpid, kind='chat', status='new', sp='You' if l.get('u') else Q['speakers'][0], c=l['c'], j=l['j'], e=l['e'], p=dl['p']))
# The purpose watch-list (CONTENT_PLAYBOOK.md step 4): stop before writing anything.
ok = {x.strip() for x in a.purpose_ok.split(',') if x.strip()}
flagged = {x['id']: purpose_flags(x['p']) for x in items if purpose_flags(x['p'])}
stray = sorted(ok - set(flagged))
if stray:
    raise SystemExit(f"--purpose-ok names lines that are not flagged: {', '.join(stray)} — check the ids; nothing written")
open_ = [i for i in flagged if i not in ok]
if open_:
    print(f"{len(open_)} purposes use a word that has led both passes to the same wording before:")
    for x in items:
        if x['id'] in open_:
            print(f"  {x['id']:7} {x['p']}\n          " + '; '.join(f'"{w}" led to {l} in batch {b}' for w, l, b in flagged[x['id']]))
    raise SystemExit("Reword each to say what the line does without the word, or clear a harmless one with "
                     "--purpose-ok <id,id>. Nothing written.")
for x in items:
    if x['id'] in ok: x['purpose_ok'] = True
if ok: print(f"{len(ok)} watch-list purposes cleared as harmless: {', '.join(sorted(ok))}")
def card(k):
    c = (DRAFT.get(k) or CPS[k]).get('card')
    if not c: return ''
    return f"Scene for the chat — Who: {c['who']} Where: {c['where']} The learner wants: {c['goal']} Hitch: {c['hitch']} Ending: {c['end']}"
def wl(k): return '; '.join(f"{w['c']} ({w['j']}) {w['e']}" for w in words[k])
A, B, C = [], [], []
for k, D in DRAFT.items():
    it = [x for x in items if x['lesson'] == k]
    if not it: continue          # an `only` lesson whose notes alone changed has nothing to review
    S = [x for x in it if x['kind'] == 'sent']; H = [x for x in it if x['kind'] == 'chat']
    A.append(f"## Lesson: {D['name']}\n{level(k)}\nLesson words: {wl(k)}\n{card(k)}\n\n" +
             ("Sentences (each stands alone; what each one has to do):\n" + '\n'.join(f"{x['id']}. {x['p']}" for x in S) if S else '') +
             ("\n\nChat (in order; speaker in brackets; what each line has to do):\n" + '\n'.join(f"{x['id']}. [{x['sp']}] {x['p']}" for x in H) if H else ''))
    B.append(f"## Set {D['pre']}\n" + ("Sentences (each stands alone):\n" + '\n'.join(f"{x['id']}. {x['c']}" for x in S) if S else '') +
             ("\n\nA conversation (in order; speaker in brackets):\n" + '\n'.join(f"{x['id']}. [{'B' if x['sp'] == 'You' else 'A'}] {x['c']}" for x in H) if H else ''))
    C.append(f"## Lesson: {D['name']}{mark(k)}\nLesson words: {wl(k)}\n{card(k)}\n\n" + ("Sentences (each stands alone):\n" +
             '\n'.join(f"{x['id']}. {x['c']} ({x['j']}) — \"{x['e']}\"" for x in S) if S else '') +
             ("\n\nChat (in order):\n" + '\n'.join(f"{x['id']}. [{x['sp']}] {x['c']} ({x['j']}) — \"{x['e']}\"" for x in H) if H else ''))
for cpid, Q in CPS.items():   # Q, not C: C is pass C's packet
    H = [x for x in items if x['lesson'] == cpid]
    names = ', '.join(read_topic(a.repo, k)[1]['meta']['label'] for k in reviews[cpid])
    head = f"It reviews the lessons {names}. Their words: {wl(cpid)}\n{card(cpid)}\n\n"
    A.append(f"## Review chat: {Q['name']}\n{level(cpid)}\n" + head +
             "Chat (in order; speaker in brackets; what each line has to do):\n" + '\n'.join(f"{x['id']}. [{x['sp']}] {x['p']}" for x in H))
    B.append(f"## Set {Q['pre']}\nA conversation (in order; speaker in brackets):\n" +
             '\n'.join(f"{x['id']}. [{'B' if x['sp'] == 'You' else 'A'}] {x['c']}" for x in H))
    C.append(f"## Review chat: {Q['name']}{mark(cpid)}\n" + head + "Chat (in order):\n" +
             '\n'.join(f"{x['id']}. [{x['sp']}] {x['c']} ({x['j']}) — \"{x['e']}\"" for x in H))
def put(sub, name, text):
    os.makedirs(os.path.join(a.out, sub), exist_ok=True)
    open(os.path.join(a.out, sub, name), 'w', encoding='utf-8').write(text)
pa = IA + "\n\n" + '\n\n'.join(A) + "\n"
put('A', 'packet.txt', pa)
put('A2', 'prompt.txt', pa + A2_FORMAT.format(n=len(items)))
put('B', 'packet.txt', IB + "\n\n" + '\n\n'.join(B) + "\n")
put('C', 'packet.txt', IC + "\n\n" + LIMITS + "\n\n" + '\n\n'.join(C) + "\n")
put('', 'items.json', json.dumps(items, ensure_ascii=False, indent=1))
print(len(items), 'lines →', a.out)
