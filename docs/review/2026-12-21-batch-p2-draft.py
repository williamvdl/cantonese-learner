# Batch P2 draft — Talking About Time. Tier 1, stage 3 (ceilings: <= 35% untaught words in
# sentences, <= 45% in the chat — CONTENT_SPEC_TIER1.md §4.10). Run after
# 2026-12-21-batch-p2-setup.py, which makes when.json with its 14 words and moves five words
# out of Days & Time (scope §6, William 2026-12-21).
# When & How Long, lesson 12: 14 words, so >= 10 sentences, an 8-line chat with >= 6 of them.
#   Two sentences move from Days & Time with their notes (new sids and audio, scope §1).
#   Taught by now: lessons 1-11, so numbers, 幾 (gei2) in 幾時 and 幾多, 咗 (zo2), 要 (jiu3),
#   返 (faan1), 嚟 (lai4), 個 (go3) and 兩 (loeng5) all cost nothing.
# Days & Dates, lesson 13: 13 words, 8 kept sentences + 2 new, aimed at the two words the kept
#   sentences no longer use: 星期五 (sing1 kei4 ng5) and 下個月 (haa6 go3 jyut6). Its chat is
#   kept unchanged and is not re-sent: it was reviewed in batch 8b-9 on 2026-12-17, as were
#   the kept sentences, whose purposes are that batch's.
# Talking About Time checkpoint chat, beginner-s12: new.
# Settled after review (2026-12-21-batch-p2-review.md §3): W-S9, W-C6 and K-C2 take the
# reviewers' version on two signals; every other flag keeps the draft. W-S8's English is
# William's ruling at approval (review §4): "Sleep at 10pm." -> "Bed at ten at night."
# Each line: c, j, e, bd as "chars|jyutping|gloss" items; p = purpose (pass A sees this, not e).
def L(c,j,e,bd,p,note=None,**k):
    d=dict(c=c,j=j,e=e,p=p,bd=[dict(zip(('c','j','e'),x.split('|'))) for x in bd])
    if note: d['note']=note
    d.update(k); return d
def U(c,j,e,bd,p):
    d=L(c,j,e,bd,p); d['u']=True
    return d
DRAFT={
'when':dict(
  name='When & How Long', pre='W',
  card=dict(who="You and your young daughter.",where="At home, early in the evening.",
            goal="To keep her time in front of the TV short.",hitch="She wants to watch for an hour.",
            end="She agrees to half an hour, and dinner is at seven.",setting="Home and family"),
  title="TV before dinner", speakers=['Daughter','You'],
  keepP={}, rewrite={},
  new=[
   L("而家幾點？","ji4 gaa1 gei2 dim2?","What time is it now?",
     ["而家|ji4 gaa1|now","幾點|gei2 dim2|what time"],
     "Ask what time it is now.",
     note="<strong>幾點</strong> (gei2 dim2), \"how many o'clock\", asks the time. <strong>而家</strong> (ji4 gaa1) is \"now\"; put first, it makes the question \"what time is it now?\"."),
   L("而家三點半。","ji4 gaa1 saam1 dim2 bun3.","It's half past three now.",
     ["而家|ji4 gaa1|now","三點|saam1 dim2|three o'clock","半|bun3|half"],
     "Say it is half past three now.",
     note="<strong>半</strong> (bun3) \"half\" goes after the hour: 三點半 (saam1 dim2 bun3) \"half past three\". 點 (dim2) is \"o'clock\" — 三點 (saam1 dim2) \"three o'clock\". No word for \"it is\" is needed."),
   L("我今日冇時間。","ngo5 gam1 jat6 mou5 si4 gaan3.","I don't have time today.",
     ["我|ngo5|I","今日|gam1 jat6|today","冇|mou5|don't have","時間|si4 gaan3|time"],
     "Say you don't have time today.",
     note="<strong>今日</strong> (gam1 jat6) is \"today\". It sits after 我 (ngo5) \"I\" and before the rest: in Cantonese the time word goes near the front, never at the end as in English."),
   L("佢琴日嚟咗。","keoi5 kam4 jat6 lai4 zo2.","She came yesterday.",
     ["佢|keoi5|she","琴日|kam4 jat6|yesterday","嚟咗|lai4 zo2|came"],
     "Say she came yesterday.",
     note="<strong>琴日</strong> (kam4 jat6) is \"yesterday\" — one of a trio with 今日 (gam1 jat6) \"today\" and 聽日 (ting1 jat6) \"tomorrow\". 咗 (zo2) after 嚟 (lai4) marks the coming as done."),
   L("聽日朝早見。","ting1 jat6 ziu1 zou2 gin3.","See you tomorrow morning.",
     ["聽日|ting1 jat6|tomorrow","朝早|ziu1 zou2|morning","見|gin3|see / meet"],
     "Say you'll see them tomorrow morning.",
     note="聽日 (ting1 jat6) is \"tomorrow\" and 朝早 (ziu1 zou2) is \"(in the) morning\" — stacked at the front as \"tomorrow morning\". 見 (gin3) \"see / meet\" on its own can mean \"see you\", with the subject left unsaid.",
     moved='time-t1-s03'),
   L("我下晝返嚟。","ngo5 haa6 zau3 faan1 lai4.","I'll be back in the afternoon.",
     ["我|ngo5|I","下晝|haa6 zau3|in the afternoon","返嚟|faan1 lai4|come back"],
     "Say you'll be back in the afternoon.",
     note="<strong>下晝</strong> (haa6 zau3) is \"afternoon\". The day runs 朝早 (ziu1 zou2) \"morning\", 下晝 (haa6 zau3), then 夜晚 (je6 maan5) \"night\". 返嚟 (faan1 lai4) is \"come back\"."),
   L("今晚食乜嘢呀？","gam1 maan5 sik6 mat1 je5 aa3?","What are we eating tonight?",
     ["今晚|gam1 maan5|tonight","食|sik6|eat","乜嘢|mat1 je5|what","呀|aa3|(question)"],
     "Ask what you're eating tonight.",
     note="<strong>今晚</strong> (gam1 maan5) is \"tonight\": 今 (gam1) \"this\", as in 今日 (gam1 jat6) \"today\", and 晚 (maan5) \"evening\". Nobody needs saying here — 食乜嘢 (sik6 mat1 je5) \"eat what?\" is enough."),
   L("夜晚十點瞓覺。","je6 maan5 sap6 dim2 fan3 gaau3.","Bed at ten at night.",
     ["夜晚|je6 maan5|night","十點|sap6 dim2|10 o'clock","瞓覺|fan3 gaau3|to sleep"],
     "Say bedtime is ten at night.",
     note="點 (dim2) is \"o'clock\" — 十點 (sap6 dim2) \"ten o'clock\", and 幾點？(gei2 dim2?) asks \"what time?\". 夜晚 (je6 maan5) is \"night / evening\". 瞓覺 (fan3 gaau3) \"to sleep\" is distinctively Cantonese (not the Mandarin word).",
     moved='time-t1-s04'),
   L("行路五分鐘。","haang4 lou6 ng5 fan1 zung1.","It's a five-minute walk.",
     ["行路|haang4 lou6|walk","五|ng5|five","分鐘|fan1 zung1|minutes"],
     "Say it's five minutes on foot.",
     note="<strong>分鐘</strong> (fan1 zung1) is \"minute\", counted straight after a number: 五分鐘 (ng5 fan1 zung1) \"five minutes\", with no 個 (go3) between. 行路 (haang4 lou6) \"walk\" in front makes it five minutes on foot."),
   L("要幾耐呀？","jiu3 gei2 noi6 aa3?","How long does it take?",
     ["要|jiu3|take","幾耐|gei2 noi6|how long","呀|aa3|(question)"],
     "Ask how long it takes.",
     note="<strong>幾耐</strong> (gei2 noi6) asks \"how long?\". 要 (jiu3) in front means \"it takes\": 要幾耐 (jiu3 gei2 noi6) \"how long does it take?\"."),
   L("要兩個鐘頭。","jiu3 loeng5 go3 zung1 tau4.","It takes two hours.",
     ["要|jiu3|takes","兩個|loeng5 go3|two","鐘頭|zung1 tau4|hours"],
     "Say it takes two hours.",
     note="<strong>鐘頭</strong> (zung1 tau4) is \"hour\" and, unlike 分鐘 (fan1 zung1), takes 個 (go3): 兩個鐘頭 (loeng5 go3 zung1 tau4) \"two hours\". You will also hear 一個鐘 (jat1 go3 zung1) for \"an hour\". Mind the pair: 兩點 (loeng5 dim2) is two o'clock, 兩個鐘頭 (loeng5 go3 zung1 tau4) two hours."),
  ],
  chat=[
   L("而家幾點呀？","ji4 gaa1 gei2 dim2 aa3?","What time is it now?",["而家|ji4 gaa1|now","幾點|gei2 dim2|what time","呀|aa3|(question)"],
     "She asks what time it is now."),
   U("六點半。","luk6 dim2 bun3.","Half past six.",["六點|luk6 dim2|six o'clock","半|bun3|half"],
     "You tell her it's half past six."),
   L("我睇電視，好唔好呀？","ngo5 tai2 din6 si6, hou2 m4 hou2 aa3?","Can I watch TV?",["我|ngo5|I","睇|tai2|watch","電視|din6 si6|TV","好唔好|hou2 m4 hou2|OK or not","呀|aa3|(question)"],
     "She asks if she can watch TV."),
   U("睇幾耐呀？","tai2 gei2 noi6 aa3?","For how long?",["睇|tai2|watch","幾耐|gei2 noi6|how long","呀|aa3|(question)"],
     "You ask how long for."),
   L("一個鐘頭。","jat1 go3 zung1 tau4.","An hour.",["一個|jat1 go3|one","鐘頭|zung1 tau4|hour"],
     "She says an hour."),
   U("太耐喇，睇半個鐘頭啦。","taai3 noi6 laa3, tai2 bun3 go3 zung1 tau4 laa1.","That's too long — watch for half an hour.",["太耐|taai3 noi6|too long","喇|laa3|(that's that)","睇|tai2|watch","半個|bun3 go3|half (an)","鐘頭|zung1 tau4|hour","啦|laa1|(suggestion)"],
     "You say that's too long, and offer half an hour."),
   L("好啦。今晚幾點食飯呀？","hou2 laa1. gam1 maan5 gei2 dim2 sik6 faan6 aa3?","OK. What time's dinner tonight?",["好啦|hou2 laa1|OK","今晚|gam1 maan5|tonight","幾點|gei2 dim2|what time","食飯|sik6 faan6|eat dinner","呀|aa3|(question)"],
     "She agrees, and asks what time dinner is tonight."),
   U("七點食飯。","cat1 dim2 sik6 faan6.","Dinner's at seven.",["七點|cat1 dim2|seven o'clock","食飯|sik6 faan6|eat dinner"],
     "You tell her dinner is at seven."),
  ]),
'time':dict(
  name='Days & Dates', pre='D',
  keepP={'time-t1-s01':"Say today is Monday.",
         'time-t1-s02':"Say yesterday was Saturday.",
         'time-t1-s05':"Say Sunday is for resting.",
         'time-t1-s06':"Say your birthday is the tenth of March.",
         'time-t1-s07':"Say you've lived in Hong Kong for three years.",
         'time-t1-s08':"Say last month was very busy.",
         'time-t1-s09':"Say you work on Tuesdays and Wednesdays.",
         'time-t1-s10':"Say you'll see them on Thursday."},
  rewrite={},
  remove=['time-t1-s03','time-t1-s04'],   # to When & How Long, with their notes
  new=[
   L("我星期五唔得。","ngo5 sing1 kei4 ng5 m4 dak1.","Friday's no good for me.",
     ["我|ngo5|I","星期五|sing1 kei4 ng5|Friday","唔得|m4 dak1|can't"],
     "Say Friday is no good for you.",
     note="<strong>星期五</strong> (sing1 kei4 ng5) is Friday — week-five. 唔得 (m4 dak1) \"not OK\" is how you turn down a day someone suggests."),
   L("下個月係五月。","haa6 go3 jyut6 hai6 ng5 jyut6.","Next month is May.",
     ["下個月|haa6 go3 jyut6|next month","係|hai6|is","五月|ng5 jyut6|May"],
     "Say next month is May.",
     note="<strong>下個月</strong> (haa6 go3 jyut6) is \"next month\", the partner of 上個月 (soeng6 go3 jyut6) \"last month\". Months are numbered like the days: 五月 (ng5 jyut6), \"month five\", is May."),
  ]),
}

# The batch scripts read it alongside DRAFT (tools/content-batch/README.md). Same line format.
CHECKPOINTS={
'beginner-s12':dict(
  name='Talking About Time checkpoint', pre='K',
  card=dict(who="You and the receptionist at a hair salon.",where="At the salon's front desk.",
            goal="To get an appointment.",hitch="Today is full, and tomorrow you're working.",
            end="You take Saturday morning at half past ten.",setting="Everyday life"),
  title="Booking a haircut", speakers=['Receptionist','You'],
  chat=[
   U("你好，今日有冇位呀？","nei5 hou2, gam1 jat6 jau5 mou5 wai2 aa3?","Hi — have you got a free slot today?",["你好|nei5 hou2|hi","今日|gam1 jat6|today","有冇|jau5 mou5|have or not","位|wai2|a free slot","呀|aa3|(question)"],
     "You say hi and ask if there's a free slot today."),
   L("今日冇位喇，聽日下晝得唔得？","gam1 jat6 mou5 wai2 laa3, ting1 jat6 haa6 zau3 dak1 m4 dak1?","No slots left today. How about tomorrow afternoon?",["今日|gam1 jat6|today","冇位|mou5 wai2|no slots","喇|laa3|(now)","聽日|ting1 jat6|tomorrow","下晝|haa6 zau3|afternoon","得唔得|dak1 m4 dak1|OK or not"],
     "She says there's nothing left today, and offers tomorrow afternoon."),
   U("聽日要返工。星期六有冇呀？","ting1 jat6 jiu3 faan1 gung1. sing1 kei4 luk6 jau5 mou5 aa3?","I'm working tomorrow. Have you got anything on Saturday?",["聽日|ting1 jat6|tomorrow","要|jiu3|have to","返工|faan1 gung1|go to work","星期六|sing1 kei4 luk6|Saturday","有冇|jau5 mou5|have or not","呀|aa3|(question)"],
     "You say you're working tomorrow, and ask about Saturday."),
   L("有，朝早十點半。","jau5, ziu1 zou2 sap6 dim2 bun3.","Yes — half past ten in the morning.",["有|jau5|yes, there is","朝早|ziu1 zou2|in the morning","十點|sap6 dim2|ten o'clock","半|bun3|half"],
     "She says yes, at half past ten in the morning."),
   U("好。要幾耐呀？","hou2. jiu3 gei2 noi6 aa3?","Great. How long does it take?",["好|hou2|great","要|jiu3|take","幾耐|gei2 noi6|how long","呀|aa3|(question)"],
     "You agree, and ask how long it takes."),
   L("大概一個鐘頭。","daai6 koi3 jat1 go3 zung1 tau4.","About an hour.",["大概|daai6 koi3|about","一個|jat1 go3|one","鐘頭|zung1 tau4|hour"],
     "She says about an hour."),
   U("好，唔該晒！","hou2, m4 goi1 saai3!","Great, thanks so much!",["好|hou2|great","唔該晒|m4 goi1 saai3|thanks so much"],
     "You say great, and thank her very much."),
   L("星期六見！","sing1 kei4 luk6 gin3!","See you on Saturday!",["星期六|sing1 kei4 luk6|Saturday","見|gin3|see you"],
     "She says see you on Saturday."),
  ]),
}
