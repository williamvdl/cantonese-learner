# Batch 3: William's rulings of 2026-11-25 and 2026-11-26 that are not draft lines. Run after
# tools/content-batch/inject.py on 2026-11-17-batch-3-draft.py, then mint-ids.js.
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'tools', 'content-batch'))
from _common import read_topic, write_topic
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# 1. 兩 (loeng5) joins the Numbers word list, after 二 (ji6). mint-ids.js gives it an id.
raw, d = read_topic(REPO, 'numbers')
W = d['rounds']['1']['words']
assert not any(w['c'] == '兩' for w in W)
i = next(k for k, w in enumerate(W) if w['c'] == '二')
W.insert(i + 1, {'c': '兩', 'j': 'loeng5', 'e': 'Two (of something)'})
write_topic(REPO, 'numbers', raw, d)

# 1b. topics_index.json summarises each round's word count; Numbers round 1 is now 12.
ip = f'{REPO}/data/topics_index.json'
iraw = open(ip, encoding='utf-8').read()
I = json.loads(iraw)
e = next(e for e in (I['topics'] if isinstance(I, dict) else I) if e['key'] == 'numbers')
assert e['wordCounts']['1'] == 11
e['wordCounts']['1'] = 12
m = re.search(r'\n( +)"', iraw)
open(ip, 'w', encoding='utf-8').write(json.dumps(I, ensure_ascii=False, indent=len(m.group(1))) + ('\n' if iraw.endswith('\n') else ''))

# 2. 開幾點 (hoi1 gei2 dim2) becomes 幾點開門 (gei2 dim2 hoi1 mun4): same word id,
#    so its saved progress follows it. Word list, intro note, and the dormant drill's copy.
raw, d = read_topic(REPO, 'attractions')
r = d['rounds']['1']
w = next(w for w in r['words'] if w['id'] == 'attractions-009')
assert w['c'] == '開幾點'
w.update(c='幾點開門', j='gei2 dim2 hoi1 mun4', e='What time does it open')
old = "<strong>開幾點</strong> (hoi1 gei2 dim2) = 'opens at what time'"
assert old in r['note']
r['note'] = r['note'].replace(old, "<strong>幾點開門</strong> (gei2 dim2 hoi1 mun4) = 'what time does it open'")
write_topic(REPO, 'attractions', raw, d)

p = f'{REPO}/data/patterns.json'
praw = open(p, encoding='utf-8').read()
n = 0
for pat in (P := json.loads(praw))['patterns']:
    for dr in pat.get('drills', []):
        for it in [dr['answer']] + dr['distractors']:
            if it['wid'] == 'attractions-009':
                it.update(c='幾點開門', j='gei2 dim2 hoi1 mun4', e='what time does it open'); n += 1
m = re.search(r'\n( +)"', praw)
open(p, 'w', encoding='utf-8').write(json.dumps(P, ensure_ascii=False, indent=len(m.group(1))) + ('\n' if praw.endswith('\n') else ''))
print('drill copies updated:', n)

# 3. Restaurant sentence 1's note had the word order backwards.
raw, d = read_topic(REPO, 'restaurant')
s = next(s for s in d['rounds']['1']['sentences'] if s['sid'] == 'restaurant-t1-s01')
old = 'the order is give + thing + person: 畀我個餐牌 (bei2 ngo5 go3 caan1 paai2) "give me the menu".'
assert old in s['note']
s['note'] = s['note'].replace(old, 'here the order is give + person + thing: 畀我個餐牌 (bei2 ngo5 go3 caan1 paai2) "give me the menu". People also say 畀個餐牌我 (bei2 go3 caan1 paai2 ngo5), with the person last.')
write_topic(REPO, 'restaurant', raw, d)

# --- 2026-11-26: existing lines both models flagged in both rounds, and the
# 嘅 (ge3) question open since batch 2. William: the classifier for "my" and
# "your"; 走糖 (zau2 tong4); 要 (jiu3).
def B(*xs): return [dict(zip(('c', 'j', 'e'), x.split('|'))) for x in xs]
def resent(key, sid, old_c, **new):
    raw, d = read_topic(REPO, key)
    s = next(s for s in d['rounds']['1']['sentences'] if s['sid'] == sid)
    assert s['c'] == old_c, (sid, s['c'])
    s.update(new)
    write_topic(REPO, key, raw, d)

resent('home', 'home-t1-s04', '我嘅房好細。',
       c='我間房好細。', j='ngo5 gaan1 fong2 hou2 sai3.',
       bd=B('我|ngo5|my', '間|gaan1|(classifier: rooms)', '房|fong2|room', '好細|hou2 sai3|very small'),
       note='<strong>間</strong> (gaan1) is the classifier for rooms and buildings. Put between 我 (ngo5) and the noun, it makes \"my\": 我間房 (ngo5 gaan1 fong2) \"my room\" — the everyday way to say it. 我嘅房 (ngo5 ge3 fong2) is also correct.')
resent('location', 'location-t1-s03', '你嘅銀包喺袋入面。',
       c='你個銀包喺袋入面。', j='nei5 go3 ngan4 baau1 hai2 doi2 jap6 min6.',
       bd=B('你|nei5|your', '個|go3|(classifier)', '銀包|ngan4 baau1|wallet', '喺|hai2|is in', '袋|doi2|bag', '入面|jap6 min6|inside'))
resent('drinks', 'drinks-t1-s05', '我杯奶茶走甜。',
       c='我杯奶茶走糖。', j='ngo5 bui1 naai5 caa4 zau2 tong4.',
       bd=B('我|ngo5|my', '杯|bui1|cup of', '奶茶|naai5 caa4|milk tea', '走糖|zau2 tong4|no sugar'),
       note='走 (zau2) in ordering means \"hold / leave out\" — 走糖 (zau2 tong4) \"no sugar\", 走冰 (zau2 bing1) \"no ice\". So 奶茶走糖 (naai5 caa4 zau2 tong4) is \"milk tea, no sugar\" — essential cha chaan teng shorthand.')
resent('restaurant', 'restaurant-t1-s02', '我想叫凍檸茶。',
       c='我想要凍檸茶。', j='ngo5 soeng2 jiu3 dung3 ning4 caa4.', e="I'd like an iced lemon tea.",
       bd=B('我|ngo5|I', '想要|soeng2 jiu3|would like', '凍|dung3|cold / iced', '檸茶|ning4 caa4|lemon tea'),
       note='<strong>想要</strong> (soeng2 jiu3) \"would like\" is the plain way to ask for something. To order more, people use 叫 (giu3) \"to order\": 再叫多啲 (zoi3 giu3 do1 di1) \"order some more\".')
# Restaurant tier 2's 走青 (zau2 ceng1) note named 走甜 (zau2 tim4); keep it in step. Note only.
raw, d = read_topic(REPO, 'restaurant')
s2 = next(s for s in d['rounds']['2']['sentences'] if s['sid'] == 'restaurant-t2-s11')
assert '走甜 (zau2 tim4) "no sugar"' in s2['note']
s2['note'] = s2['note'].replace('走甜 (zau2 tim4) "no sugar"', '走糖 (zau2 tong4) "no sugar"')
write_topic(REPO, 'restaurant', raw, d)
print('ok')
