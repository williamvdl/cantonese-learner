# Batch P3 draft — More Everyday Verbs, and the Saying More checkpoint chat. Tier 1, stage 4: no
# enforced ceiling; aimed at stage 3's, 35% / 45% untaught (scope §1). Run after
# 2026-12-22-batch-p3-setup.py, which makes moreverbs.json with its 12 words.
# More Everyday Verbs, lesson 14: 12 words, so every word in a sentence and >= 6 in the chat —
#   counted by eye, since 聽日, 再見 and 電話 would pass the text match (scope §2).
# Saying More checkpoint chat, beginner-s5: replaces "Choosing a coat" (scope §6, decision 2).
#   Ten lines, as before, so every clip is replaced and none is left over.
# Settled after review (2026-12-22-batch-p3-review.md §3): M-S7, K-C9 and K-C10 take the
# reviewers' version; every other flag keeps the draft. M-S12 takes 咗 (zo2) for 喇 (laa3) by
# William's ruling at approval (review §4).
# Each line: c, j, e, bd as "chars|jyutping|gloss" items; p = purpose (pass A sees this, not e).
def L(c,j,e,bd,p,note=None,**k):
    d=dict(c=c,j=j,e=e,p=p,bd=[dict(zip(('c','j','e'),x.split('|'))) for x in bd])
    if note: d['note']=note
    d.update(k); return d
def U(c,j,e,bd,p):
    d=L(c,j,e,bd,p); d['u']=True
    return d
DRAFT={
'moreverbs':dict(
  name='More Everyday Verbs', pre='M',
  card=dict(who="You and a colleague.",where="At the office, after lunch.",
            goal="To find out who was looking for you.",hitch="Your colleague doesn't remember her name.",
            end="She left your book for you, so you know who it was.",setting="Work"),
  title="Someone was looking for you", speakers=['Colleague','You'],
  keepP={}, rewrite={},
  new=[
   L("你聽我講啦。","nei5 teng1 ngo5 gong2 laa1.","Listen to me.",
     ["你|nei5|you","聽|teng1|listen","我|ngo5|I / me","講|gong2|speak","啦|laa1|(urging)"],
     "Tell your friend to listen to what you're saying.",
     note="<strong>聽</strong> (teng1) is \"to listen\" or \"to hear\". 聽我講 (teng1 ngo5 gong2), \"listen to me speak\", is the everyday \"listen to me\". 聽日 (ting1 jat6) \"tomorrow\" shares the character but not the sound."),
   L("佢講緊電話。","keoi5 gong2 gan2 din6 waa2.","She's on the phone.",
     ["佢|keoi5|she","講緊|gong2 gan2|talking","電話|din6 waa2|phone"],
     "Say she's on the phone at the moment.",
     note="<strong>講</strong> (gong2) is \"to speak\" or \"to talk\". 講電話 (gong2 din6 waa2), \"talk phone\", is to be on a call, and 緊 (gan2) says it is going on now."),
   L("佢話佢唔嚟。","keoi5 waa6 keoi5 m4 lai4.","She says she's not coming.",
     ["佢|keoi5|she","話|waa6|says","佢|keoi5|she","唔嚟|m4 lai4|not come"],
     "Pass on that she says she's not coming.",
     note="<strong>話</strong> (waa6) \"say\" goes straight before what was said, with no word for \"that\". In 電話 (din6 waa2) \"phone\" the same character has a different tone."),
   L("佢叫我等佢。","keoi5 giu3 ngo5 dang2 keoi5.","He asked me to wait for him.",
     ["佢|keoi5|he","叫|giu3|asked","我|ngo5|me","等|dang2|wait for","佢|keoi5|him"],
     "Say he asked you to wait for him.",
     note="<strong>叫</strong> (giu3) is the \"be called\" of 我叫阿明 (ngo5 giu3 aa3 ming4) \"my name is Ming\". Before a person and a verb, it means asking or telling them to do it."),
   L("我琴日見過佢。","ngo5 kam4 jat6 gin3 gwo3 keoi5.","I saw her yesterday.",
     ["我|ngo5|I","琴日|kam4 jat6|yesterday","見過|gin3 gwo3|saw","佢|keoi5|her"],
     "Say you saw her yesterday.",
     note="<strong>見</strong> (gin3) is \"to see\" someone or \"to meet\" them — the 見 (gin3) of 再見 (zoi3 gin3) \"goodbye\". 睇 (tai2) is for looking at something on purpose."),
   L("等我一陣。","dang2 ngo5 jat1 zan6.","Wait for me a moment.",
     ["等|dang2|wait for","我|ngo5|me","一陣|jat1 zan6|a moment"],
     "Ask your friend to wait a moment for you.",
     note="<strong>等</strong> (dang2) is \"to wait\", and \"to wait for\": the person comes straight after, with no word for \"for\". 一陣 (jat1 zan6) is \"a moment\"."),
   L("我幫你吖。","ngo5 bong1 nei5 aa1.","Let me help you.",
     ["我|ngo5|I","幫|bong1|help","你|nei5|you","吖|aa1|(go on)"],
     "Offer to help.",
     note="<strong>幫</strong> (bong1) is \"to help\". 吖 (aa1) at the end turns \"I help you\" into a friendly offer."),
   L("唔該，畀呢個我。","m4 goi1, bei2 ni1 go3 ngo5.","Give me this one, please.",
     ["唔該|m4 goi1|please","畀|bei2|give","呢個|ni1 go3|this one","我|ngo5|me"],
     "Politely ask to be given this one.",
     note="<strong>畀</strong> (bei2) is \"to give\". The thing comes first and the person after: 畀呢個我 (bei2 ni1 go3 ngo5), \"give this one me\" — the other way round from English."),
   L("你搵邊個呀？","nei5 wan2 bin1 go3 aa3?","Who are you looking for?",
     ["你|nei5|you","搵|wan2|look for","邊個|bin1 go3|who","呀|aa3|(question)"],
     "Ask someone who they're looking for.",
     note="<strong>搵</strong> (wan2) is \"to look for\". The question word stays where the answer would go: 搵邊個 (wan2 bin1 go3) \"look for who?\"."),
   L("呢個點用呀？","ni1 go3 dim2 jung6 aa3?","How do you use this?",
     ["呢個|ni1 go3|this","點|dim2|how","用|jung6|use","呀|aa3|(question)"],
     "Ask how to use this.",
     note="<strong>用</strong> (jung6) is \"to use\". 點 (dim2) here is \"how\", short for 點樣 (dim2 joeng2) — not the \"o'clock\" of 三點 (saam1 dim2)."),
   L("我去開門。","ngo5 heoi3 hoi1 mun4.","I'll get the door.",
     ["我|ngo5|I","去|heoi3|go","開|hoi1|open","門|mun4|door"],
     "Say you'll go and open the door.",
     note="<strong>開</strong> (hoi1) is \"to open\" a door or a window — and \"to turn on\" a light or the TV."),
   L("我唔記得咗。","ngo5 m4 gei3 dak1 zo2.","I've forgotten.",
     ["我|ngo5|I","唔記得|m4 gei3 dak1|not remember","咗|zo2|(completed)"],
     "Say it has slipped your mind.",
     note="<strong>記得</strong> (gei3 dak1) is \"to remember\". Cantonese says \"forget\" as \"not remember\": 唔記得 (m4 gei3 dak1). 咗 (zo2) after it says it has happened: \"I've forgotten\"."),
  ],
  chat=[
   L("啱啱有人搵你。","ngaam1 ngaam1 jau5 jan4 wan2 nei5.","Someone was just looking for you.",["啱啱|ngaam1 ngaam1|just now","有人|jau5 jan4|someone","搵|wan2|look for","你|nei5|you"],
     "She tells you someone was looking for you a moment ago."),
   U("邊個呀？","bin1 go3 aa3?","Who was it?",["邊個|bin1 go3|who","呀|aa3|(question)"],
     "You ask who."),
   L("我唔記得佢叫咩名。","ngo5 m4 gei3 dak1 keoi5 giu3 me1 meng2.","I don't remember her name.",["我|ngo5|I","唔記得|m4 gei3 dak1|don't remember","佢|keoi5|she","叫|giu3|be called","咩名|me1 meng2|what name"],
     "She says she doesn't remember her name."),
   U("佢講咗咩呀？","keoi5 gong2 zo2 me1 aa3?","What did she say?",["佢|keoi5|she","講咗|gong2 zo2|said","咩|me1|what","呀|aa3|(question)"],
     "You ask what she said."),
   L("佢話聽日再嚟。","keoi5 waa6 ting1 jat6 zoi3 lai4.","She said she'd come again tomorrow.",["佢|keoi5|she","話|waa6|say","聽日|ting1 jat6|tomorrow","再|zoi3|again","嚟|lai4|come"],
     "She says the person will come again tomorrow."),
   U("好，我等佢。幾點呀？","hou2, ngo5 dang2 keoi5. gei2 dim2 aa3?","OK, I'll wait for her. What time?",["好|hou2|OK","我|ngo5|I","等|dang2|wait for","佢|keoi5|her","幾點|gei2 dim2|what time","呀|aa3|(question)"],
     "You say OK, you'll wait for her, and ask what time."),
   L("冇講喎。佢叫我畀呢個你。","mou5 gong2 wo3. keoi5 giu3 ngo5 bei2 ni1 go3 nei5.","She didn't say. She asked me to give you this.",["冇講|mou5 gong2|didn't say","喎|wo3|(it turns out)","佢|keoi5|she","叫|giu3|asked","我|ngo5|me","畀|bei2|give","呢個|ni1 go3|this","你|nei5|you"],
     "She says the person didn't say, and asked her to give you this."),
   U("我本書！我知係邊個喇！","ngo5 bun2 syu1! ngo5 zi1 hai6 bin1 go3 laa3!","My book! Now I know who it was!",["我|ngo5|my","本書|bun2 syu1|book","我|ngo5|I","知|zi1|know","係|hai6|is","邊個|bin1 go3|who","喇|laa3|(now)"],
     "You see it's your book, and say you know who it was now."),
  ]),
}

# The batch scripts read it alongside DRAFT (tools/content-batch/README.md). Same line format.
CHECKPOINTS={
'beginner-s5':dict(
  name='Saying More checkpoint', pre='K',
  card=dict(who="You and a friend.",where="At a café, looking at photos of her on her phone.",
            goal="To help her choose which photo to use.",hitch="The nice one is old, and she doesn't like the new one.",
            end="You offer to take a new one of her.",setting="Everyday life"),
  title="Which photo?", speakers=['Friend','You'],
  chat=[
   L("我應該用邊張相呀？","ngo5 jing1 goi1 jung6 bin1 zoeng1 soeng2 aa3?","Which photo should I use?",["我|ngo5|I","應該|jing1 goi1|should","用|jung6|use","邊張|bin1 zoeng1|which","相|soeng2|photo","呀|aa3|(question)"],
     "She asks which photo she should use."),
   U("畀我睇下。呢張好靚喎！","bei2 ngo5 tai2 haa5. ni1 zoeng1 hou2 leng3 wo3!","Let me have a look. This one's lovely!",["畀|bei2|give / let","我|ngo5|me","睇下|tai2 haa5|have a look","呢張|ni1 zoeng1|this one","好靚|hou2 leng3|lovely","喎|wo3|(surprise)"],
     "You ask to have a look, and say this one is lovely."),
   L("呢張好舊喇。","ni1 zoeng1 hou2 gau6 laa3.","This one's really old.",["呢張|ni1 zoeng1|this one","好舊|hou2 gau6|really old","喇|laa3|(by now)"],
     "She says this one is really old."),
   U("係咩？你同而家一樣喎！","hai6 me1? nei5 tung4 ji4 gaa1 jat1 joeng6 wo3!","Really? You look the same as now!",["係咩|hai6 me1|really?","你|nei5|you","同|tung4|as","而家|ji4 gaa1|now","一樣|jat1 joeng6|the same","喎|wo3|(surprise)"],
     "You're surprised, and say she looks the same as now."),
   L("唔同呀，而家頭髮短好多。","m4 tung4 aa3, ji4 gaa1 tau4 faat3 dyun2 hou2 do1.","No, it's different — my hair's much shorter now.",["唔同|m4 tung4|different","呀|aa3|(softener)","而家|ji4 gaa1|now","頭髮|tau4 faat3|hair","短|dyun2|short","好多|hou2 do1|much"],
     "She says it's different, and her hair is much shorter now."),
   U("咁用新嗰張啦。","gam2 jung6 san1 go2 zoeng1 laa1.","Use the new one, then.",["咁|gam2|then","用|jung6|use","新|san1|new","嗰張|go2 zoeng1|that one","啦|laa1|(suggestion)"],
     "You tell her to use the new one, then."),
   L("我唔鍾意新嗰張。","ngo5 m4 zung1 ji3 san1 go2 zoeng1.","I don't like the new one.",["我|ngo5|I","唔鍾意|m4 zung1 ji3|don't like","新|san1|new","嗰張|go2 zoeng1|that one"],
     "She says she doesn't like the new one."),
   U("我可以幫你影張新嘅。","ngo5 ho2 ji5 bong1 nei5 jing2 zoeng1 san1 ge3.","I can take a new one for you.",["我|ngo5|I","可以|ho2 ji5|can","幫|bong1|help","你|nei5|you","影|jing2|take (a photo)","張|zoeng1|one","新嘅|san1 ge3|new"],
     "You say you can take a new one for her."),
   L("好呀！影張靚啲嘅！","hou2 aa3! jing2 zoeng1 leng3 di1 ge3!","OK! Take a nicer one!",["好呀|hou2 aa3|OK","影|jing2|take (a photo)","張|zoeng1|one","靚啲|leng3 di1|nicer","嘅|ge3|(one)"],
     "She agrees, and asks for a nicer one."),
   U("得！呢張一定最靚！","dak1! ni1 zoeng1 jat1 ding6 zeoi3 leng3!","Sure! This one will definitely be the nicest!",["得|dak1|sure","呢張|ni1 zoeng1|this one","一定|jat1 ding6|definitely","最靚|zeoi3 leng3|nicest"],
     "You say sure, this will be the nicest one."),
  ]),
}
