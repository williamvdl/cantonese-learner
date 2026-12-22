"""Shared helpers for the content-batch scripts. Run by the authoring AI session,
not by the app and not on William's PC. See README.md."""
import importlib.util, json, re, os

HAN = re.compile(r'[㐀-鿿]')

def han(s):
    return [c for c in s if HAN.match(c)]

def syllables(j):
    return re.sub(r'[,.!?]', ' ', j).split()

def _draft_module(path):
    spec = importlib.util.spec_from_file_location('draft', path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

def load_draft(path):
    return _draft_module(path).DRAFT

def load_checkpoints(path):
    """The draft's checkpoint chats — CHECKPOINTS, keyed by the checkpoint chat's id in
    data/path_convos.json (e.g. 'beginner-s2'). Optional: a draft without one has none.
    Each entry: name, pre, card, title, speakers, chat — the chat keys of a lesson, no sentences."""
    return getattr(_draft_module(path), 'CHECKPOINTS', {})

def convos_path(repo):
    return os.path.join(repo, 'data', 'path_convos.json')

def read_convos(repo):
    raw = open(convos_path(repo), encoding='utf-8').read()
    return raw, json.loads(raw)

def write_convos(repo, raw, data):
    # As write_topic: the file's own indent and trailing newline, so the diff is only the content.
    m = re.search(r'\n( +)"', raw)
    out = json.dumps(data, ensure_ascii=False, indent=len(m.group(1)) if m else None)
    open(convos_path(repo), 'w', encoding='utf-8').write(out + ('\n' if raw.endswith('\n') else ''))

def topic_path(repo, key):
    return os.path.join(repo, 'data', 'topics', key + '.json')

def read_topic(repo, key):
    raw = open(topic_path(repo, key), encoding='utf-8').read()
    return raw, json.loads(raw)

def write_topic(repo, key, raw, data):
    # Keep the file's own indent and trailing newline, so the diff is only the content.
    m = re.search(r'\n( +)"', raw)
    out = json.dumps(data, ensure_ascii=False, indent=len(m.group(1)) if m else None)
    open(topic_path(repo, key), 'w', encoding='utf-8').write(out + ('\n' if raw.endswith('\n') else ''))

# The matching rule of CONTENT_PLAYBOOK.md §3: a reviewer's version agrees with the
# draft once punctuation, spelling variants and a sentence-final particle are set aside.
FINAL_PARTICLES = '呀啊啦喇喎㗎嘅呢吖囉咋噃添'
VARIANTS = (('凳', '櫈'), ('噉', '咁'), ('俾', '畀'), ('檯', '枱'), ('着', '著'), ('吓', '下'))

def norm(s):
    s = re.sub(r'[，。！？、,.!?\s～~…—\-]', '', s)
    for a, b in VARIANTS:
        s = s.replace(a, b)
    while s and s[-1] in FINAL_PARTICLES:
        s = s[:-1]
    return s

# The batch-4 trial list (IN_PROGRESS.md, William 2026-11-26), fixed before the review.
# Longest first, so 我哋 goes before 我. Used by compare.py's filler rule (playbook §4).
FILLER = ('唔該', '真係', '我哋', '你哋', '佢哋', '我', '你', '佢', '啲', '咁', '都')

def filler_norm(s):
    # Drop a final particle from EVERY clause (not just the last), then the listed words.
    clauses = re.split(r'[，。！？、,.!?\s～~…—\-]+', s)
    out = []
    for c in clauses:
        while c and c[-1] in FINAL_PARTICLES:
            c = c[:-1]
        out.append(c)
    s = ''.join(out)
    for a, b in VARIANTS:
        s = s.replace(a, b)
    for w in FILLER:
        s = s.replace(w, '')
    return s

# Playbook step 4 — a purpose must not hand over the wording. Written guidance failed two
# batches running (batch 3 lost ten agreements to it, batch 4 twelve), so this list flags a
# purpose that uses an English word which, in those batches, led BOTH pass A and pass A2 to
# the same Cantonese word. Each entry is one that actually did; grow it from each batch's
# review §6, never from guesswork. Measured on the drafts it was built from (in-sample, so
# a fit, not a prediction): it flags 6 of batch 3's 8 worded cases and 7 of batch 4's 11,
# at 10-13 flags a batch. Batch 5 added the last six entries: its purposes were written with the
# list in view and raised no flag, yet 15 agreements were still led — by these words and by
# scene phrases ("food shopping", "electric fans", "the big fan"). What it cannot see is a scene phrase that names the answer —
# "train station", "eaten so much", "mind going blank" — so the author still reads every
# purpose. Considered and left out because none led an agreement in either batch, and
# together they added 5-7 flags a batch: still, first, next, then, enough, really.
# A flag is a warning: verify.py lists it, packets.py stops until the purpose is reworded
# or the line is cleared by id with --purpose-ok.
PURPOSE_WATCH = (   # (pattern, the Cantonese it led to, the batch where it did)
    (r'\bsome\b', '啲 (di1)', 3),
    (r'\ba (?:little|bit)\b', '少少 (siu2 siu2) / 啲 (di1)', 3),
    (r'\bsuggest', '不如 (bat1 jyu4)', 3),
    (r'\bwhen\b', '嗰陣 (go2 zan6)', 3),
    (r'\bcom(?:e|es|ing) over\b', '過嚟 (gwo3 lai4)', 3),
    (r'\bpop(?:s|ping)? (?:out|down)\b', '出去 (ceot1 heoi3)', 3),
    (r'\balready\b', '已經 (ji5 ging1)', 4),
    (r'\bevery(?:one|body)\b', '大家 (daai6 gaa1)', 4),
    (r'\bmust\b|\bha(?:s|ve) to\b', '一定 (jat1 ding6)', 4),
    (r'\bmix', '溝 (kau1) / 撈 (lou1)', 4),
    (r'\bjust\b', '就得 (zau6 dak1)', 4),
    (r'\bkeep (?:going|walking)\b', '一直 (jat1 zik6)', 4),
    (r'\bfurther\b', '再…啲 (zoi3…di1)', 4),
    (r'\btoday\b', '今日 (gam1 jat6)', 5),
    (r'\bonly\b', '淨係 (zing6 hai6)', 5),
    (r'\beverything\b', '全場 (cyun4 coeng4) / 全部 (cyun4 bou6)', 5),
    (r'\bnever\b|\bever\b', '從來 (cung4 loi4)', 5),
    (r'\bbring', '帶嚟 (daai3 lai4)', 5),
    (r'\bcom(?:e|es|ing) back\b', '返嚟 (faan1 lai4)', 5),
    (r'\ba moment ago\b', '頭先 (tau4 sin1)', 'P3'),   # written to avoid "just" — a synonym can name another word
)

def purpose_flags(p):
    """[(the word as written, what it led to, batch)] for each watch-list hit in a purpose."""
    out = []
    for pat, leads, b in PURPOSE_WATCH:
        m = re.search(pat, p, re.I)
        if m: out.append((m.group(0), leads, b))
    return out

def draft_purposes(repo, key, D, rnd='1'):
    """(line id, purpose) for every line of one lesson, with the ids packets.py will give
    them: kept and rewritten sentences in their data order, new ones after, then the chat.
    Works before or after inject.py, and after the draft has changed since it was injected:
    an existing sentence is one the draft names in keepP or rewrite, so lines from an older
    injection are never mistaken for kept ones. (A kept line missing from keepP is caught by
    packets.py, which stops on it.)"""
    if D.get('order'):   # the order names every sentence, so it gives the ids outright
        out = []
        for i, x in enumerate(D['order'], 1):
            p = (D['new'][int(x[3:]) - 1]['p'] if x.startswith('new') else
                 D['rewrite'][x][0]['p'] if x in D['rewrite'] else D['keepP'].get(x))
            if p: out.append((f"{D['pre']}-S{i}", p))
            elif not D.get('only'): raise SystemExit(f'{key}: kept sentence {x} has no purpose in keepP')
        return out + [(f"{D['pre']}-C{i}", l['p']) for i, l in enumerate(D.get('chat', []), 1)]
    known = set(D['keepP']) | set(D['rewrite'])
    old = [s for s in read_topic(repo, key)[1]['rounds'][rnd]['sentences'] if s.get('sid') in known]
    out = []
    for i, s in enumerate(old, 1):
        p = D['rewrite'][s['sid']][0]['p'] if s['sid'] in D['rewrite'] else D['keepP'][s['sid']]
        out.append((f"{D['pre']}-S{i}", p))
    out += [(f"{D['pre']}-S{len(old) + i}", l['p']) for i, l in enumerate(D['new'], 1)]
    out += [(f"{D['pre']}-C{i}", l['p']) for i, l in enumerate(D.get('chat', []), 1)]
    return out

def checkpoint_purposes(C):
    """(line id, purpose) for a checkpoint chat — the ids packets.py gives it."""
    return [(f"{C['pre']}-C{i}", l['p']) for i, l in enumerate(C['chat'], 1)]

# Playbook step 4 — a purpose says what its line says, and no more. Measured 2026-12-02 on
# batches 4 and 5: in 22 of the 23 agreements a purpose led, the purpose named something the
# line does not say ("already", "everyone", "electric fans", "today", "food shopping"), and
# both passes faithfully put it in. Only one was the English word for a word the line has.
# extra_words() lists the words of a purpose that its line's English does not contain, for
# the author to read: does the line say this? If not, take it out of the purpose. Measured
# in-sample: it lists 14 of batch 5's 15 led cases and all 8 of batch 4's, at about 2.3
# words a line — and about one listed word in twenty is a real leak; the rest is ordinary
# paraphrase. A reading aid, therefore, never a stop. The pass bar (12 of 14, 7 of 8, at
# most 3 a line) was set before measuring; "must" and "just" were taken off the ignore list
# after the first run, as known leaks wrongly ignored. 2026-12-02, after batch 6 (9 led, after
# 12 and 15): five of the nine came through ignored words, so "someone", "one", "out", "them"
# and "with" came off the list. Re-measured: 8 of batch 6's 9 led lines now show a listed word
# (the ninth's word was in its line's English too); 2.4, 2.6 and 1.3 words a line on batches 4,
# 5 and 6 — still under the bar of 3. Removing ignore words can only add to what is listed.
EXTRA_IGNORE = set("""a an the and or but if then so to of in on at by for from into up down off over about as
is are was were be been being am do does did done have has had having it its it's this that these those there here
what which who whom whose where when how why you your yours he him his she her hers they their we us our i me my
mine not no yes say says said tell tells told ask asks asked ones some any all very too also still more most much
many can could will would shall should may might let lets let's somebody something thing things person people
line agree agrees decide decides offer offers mention mentions admit admits reply replies answer answers respond
responds greet greets apologise apologises thank thanks explain explains add adds confirm confirms realise realises
check checks""".split())

def _stem(w):
    w = w.lower().strip("'")
    for suf in ('ing', 'ies', 'es', 'ed', 's', 'ly'):
        if len(w) > 4 and w.endswith(suf): return w[:-len(suf)]
    return w

def extra_words(text, english):
    """Words of `text` (a purpose, or a card's goal, hitch and ending) that `english` lacks."""
    have = {_stem(w) for w in re.findall(r"[A-Za-z']+", english)}
    return [w for w in re.findall(r"[A-Za-z']+", text) if w.lower() not in EXTRA_IGNORE and _stem(w) not in have]
