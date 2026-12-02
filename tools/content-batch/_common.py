"""Shared helpers for the content-batch scripts. Run by the authoring AI session,
not by the app and not on William's PC. See README.md."""
import importlib.util, json, re, os

HAN = re.compile(r'[㐀-鿿]')

def han(s):
    return [c for c in s if HAN.match(c)]

def syllables(j):
    return re.sub(r'[,.!?]', ' ', j).split()

def load_draft(path):
    spec = importlib.util.spec_from_file_location('draft', path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.DRAFT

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
# Longest first, so 我哋 goes before 我. Used only by compare.py --filler-trial.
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
    known = set(D['keepP']) | set(D['rewrite'])
    old = [s for s in read_topic(repo, key)[1]['rounds'][rnd]['sentences'] if s.get('sid') in known]
    out = []
    for i, s in enumerate(old, 1):
        p = D['rewrite'][s['sid']][0]['p'] if s['sid'] in D['rewrite'] else D['keepP'][s['sid']]
        out.append((f"{D['pre']}-S{i}", p))
    out += [(f"{D['pre']}-S{len(old) + i}", l['p']) for i, l in enumerate(D['new'], 1)]
    out += [(f"{D['pre']}-C{i}", l['p']) for i, l in enumerate(D.get('chat', []), 1)]
    return out
