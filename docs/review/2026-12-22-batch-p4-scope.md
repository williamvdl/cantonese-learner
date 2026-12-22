# Batch P4 — scope: the ramp retrofit

*Scoped 2026-12-22 against v183 (commit d7be3e0), by `CONTENT_PLAYBOOK.md` steps
1–3, for `docs/PROPOSAL-beginner-path.md` §8 item 4. **Status: every decision
settled (William, 2026-12-22), §2. The round 1 scene cards are in §7. Both rounds
reviewed and approved the same day, and released at v184.***

| Piece | Kind |
|---|---|
| Me You & Them, Yes/No & Politeness, Numbers, Useful Phrases | Retrofit to stage 1's ramp |
| First Words checkpoint chat, *At the market* | Rebuild on a new scene card |
| Asking Questions, Sentence Particles, Classifiers & Demonstratives | Retrofit to stage 2's ramp |
| Greetings, Everyday Verbs, Verb Tense | One or two lines each, for the new-words limit |

---

## 1. What scoping found

1. **The untaught measure broke up a lesson's own phrases.** In Useful Phrases sentence
   2, 我唔明 (ngo5 m4 ming4) counted two untaught words, in the lesson that teaches it.
   Counted properly, its sentences are 15% untaught, not 49%. Fixed in
   `content-report.js`.
2. **The ramp was too thin.** It was only a share per lesson, so a line that was nearly
   all new could pass, and nothing covered length. William asked for early lines to be
   short, sharp and easy to take in, for a learner starting from nothing. The fuller
   rule is tier-1 spec §4.10, and this scope is marked against it.
3. **唔好意思 (m4 hou2 ji3 si1) has two readings in the app.** Four lines and a note end it
   in si3; the market chat and Greetings' note have si1. Both word reviewers and all 7
   uses in the spoken corpus say si1. P4 corrects Useful Phrases chat 5, Family chat 5,
   Friends sentence 4 and its note, and School chat 7. Text only: the audio is made from
   the characters.

## 2. Decisions — settled by William, 2026-12-22

1. **A lesson's phrases count as taught,** however the breakdown splits them.
2. **冇問題 (mou5 man6 tai4) joins Yes/No & Politeness; 唔好意思 (m4 hou2 ji3 si1) joins
   Useful Phrases.** 11 words each.
3. **The first three stages' checkpoint chats are held to the ramp** in `--check`.
4. **The fuller ramp** (spec §4.10): new words per line, length aims, easiest sentence
   first, for sentences and chats alike.
5. **呀 (aa3) is taught in Greetings and 個 (go3) in Numbers,** and both stay in Sentence
   Particles and Classifiers. Greetings has 11 words. Numbers has 13, which spec §3.2
   allows for a closed set; at 13 its chat needs 40% of the words, not half.
6. **間 (gaan1) takes 呢個 (ni1 go3)'s place in Classifiers,** which stays at 12.
7. **Long notes are trimmed** to about 20 English words, one point each (spec §6.4), and
   stay open by default.
8. **Two review rounds, one release,** v184.

**The notes, by lesson.** 45 of the 108 in stages 1 and 2 are over 20 words. 26 are in the
seven retrofit lessons. The other 19 are in Greetings (8), Everyday Verbs (5), Verb Tense
(4) and Little Words (2); three of those four are open in P4 anyway, so **all 45 are in
scope**. Stage 3 on is not: 62 of 292 there run longer (BACKLOG).

## 3. The questions in the brief

**間 (gaan1) for 呢個 (ni1 go3) in Classifiers.**

| Check | Finding |
|---|---|
| Taught elsewhere | 呢個 (ni1 go3) is word 14 of Me You & Them, so nothing on the path becomes less taught |
| What 間 (gaan1) gains | Lessons after stage 2 drop 12 untaught uses; Common Adjectives' chat eases most, 40% to 29% |
| IDs | 間 (gaan1) is `classifiers-013`. `classifiers-010` is retired, never reused; nothing outside the lesson file refers to it |
| Audio | One new word clip; `classifiers-010.mp3` is deleted |
| Saved progress | Completion is stored by lesson, so it is kept. If the old word is in a learner's Word Review, the app drops it silently at the next session |
| Its sentence | 呢個好平。 (ni1 go3 hou2 peng4.) stays, still carrying 個 (go3), beside "that one" in the next |

**Final particles in stage 1.** 呀 (aa3) is now taught in lesson 1, so the particle a chat
question needs costs nothing. Any other particle still counts as a new word.

**Me You & Them's chat: 14 words, 40% needed, in 4–6 lines.** Six words are needed, and
lines 1 to 5 alone use ten. They stay. Only line 6 is rewritten.

**The Building Sentences checkpoint chat, *A book to borrow*, still fits.** 23% untaught,
inside every limit, and it uses none of the words that move. No edits, no audio.

## 4. Line by line

Measured with the word lists in §2 in place. *New* is the new words in the line; the limit
is 1 in stage 1 (2 for the other speaker) and 2 in stage 2. *Syll* is its length.

### Stage 1 — round 1

**Me You & Them**

Sentences 9%, limit 25%. Chat 32%, limit 35%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 我係阿明。 (ngo5 hai6 aa3 ming4.) — I am Ah Ming. | 1 | 4 | Keep, but not first |
| s02 | 你係我嘅朋友。 (nei5 hai6 ngo5 ge3 pang4 jau5.) — You are my friend. | 0 | 6 | Keep |
| s03 | 佢係我嘅朋友。 (keoi5 hai6 ngo5 ge3 pang4 jau5.) — He / she is my friend. | 0 | 6 | Keep |
| s04 | 我哋係朋友。 (ngo5 dei6 hai6 pang4 jau5.) — We are friends. | 0 | 5 | Keep |
| s05 | 佢哋係我嘅朋友。 (keoi5 dei6 hai6 ngo5 ge3 pang4 jau5.) — They are my friends. | 0 | 7 | Keep |
| s06 | 呢個係我嘅。 (ni1 go3 hai6 ngo5 ge3.) — This one is mine. | 0 | 5 | Keep |
| s07 | 呢個係你嘅。 (ni1 go3 hai6 nei5 ge3.) — This one is yours. | 0 | 5 | Keep |
| s08 | 佢哋係你嘅朋友。 (keoi5 dei6 hai6 nei5 ge3 pang4 jau5.) — They are your friends. | 0 | 7 | Keep |
| s09 | 呢個係佢嘅。 (ni1 go3 hai6 keoi5 ge3.) — This one is his. | 0 | 5 | Keep |
| s10 | 你哋好！ (nei5 dei6 hou2!) — Hi, all of you! | 1 | 3 | Keep |
| c1 Them | 呢個袋係唔係你嘅呀？ (ni1 go3 doi2 hai6 m4 hai6 nei5 ge3 aa3?) — Is this bag yours? | 1 | 9 | Keep |
| c2 You | 唔係。係唔係你嘅呀？ (m4 hai6. hai6 m4 hai6 nei5 ge3 aa3?) — No. Is it yours? | 0 | 8 | Keep |
| c3 Them | 都唔係我嘅。 (dou1 m4 hai6 ngo5 ge3.) — It's not mine either. | 1 | 5 | Keep |
| c4 You | 係唔係佢哋嘅呀？ (hai6 m4 hai6 keoi5 dei6 ge3 aa3?) — Is it theirs? | 0 | 7 | Keep |
| c5 Them | 係喎！係佢哋嘅。 (hai6 wo3! hai6 keoi5 dei6 ge3.) — Oh, yes! It's theirs. | 1 | 6 | Keep |
| c6 You | 佢哋走咗喇！ (keoi5 dei6 zau2 zo2 laa3!) — They've gone! | 3 | 5 | **Rewrite** |
| c7 Them | 我哋快啲追佢哋吖！ (ngo5 dei6 faai3 di1 zeoi1 keoi5 dei6 aa1!) — Quick — let's go after them! | 3 | 8 | **Cut** |
| c8 You | 好！佢哋喺嗰度。 (hou2! keoi5 dei6 hai2 go2 dou6.) — OK! There they are. | 3 | 6 | **Cut** |

**Yes/No & Politeness**

Sentences 25%, limit 25%. Chat 56%, limit 35%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 係，我係。 (hai6, ngo5 hai6.) — Yes, I am. | 0 | 3 | Keep |
| s02 | 唔使喇，唔該。 (m4 sai2 laa3, m4 goi1.) — No need, thanks. | 2 | 5 | **Rewrite** |
| s03 | 得，冇問題。 (dak1, mou5 man6 tai4.) — OK, no problem. | 0 | 4 | Keep |
| s04 | 請坐。 (cing2 co5.) — Please sit down. | 0 | 2 | Keep |
| s05 | 歡迎你嚟。 (fun1 jing4 nei5 lai4.) — Welcome / glad you came. | 0 | 4 | Keep |
| s06 | 好呀，我去。 (hou2 aa3, ngo5 heoi3.) — Sure, I'll go. | 0 | 4 | Keep |
| s07 | 唔好遲到呀。 (m4 hou2 ci4 dou3 aa3.) — Don't be late. | 1 | 5 | Keep |
| s08 | 今日唔得，聽日得唔得？ (gam1 jat6 m4 dak1, ting1 jat6 dak1 m4 dak1?) — Not today — is tomorrow OK? | 2 | 9 | **Rewrite** |
| s09 | 多謝你份禮物。 (do1 ze6 nei5 fan6 lai5 mat6.) — Thank you for the present. | 2 | 6 | **Rewrite** |
| s10 | 唔係，我唔係。 (m4 hai6, ngo5 m4 hai6.) — No, I'm not. | 0 | 5 | Keep |
| c1 You | 請坐。 (cing2 co5.) — Please, have a seat. | 0 | 2 | Keep |
| c2 Them | 唔使喇，我就快落車喇。 (m4 sai2 laa3, ngo5 zau6 faai3 lok6 ce1 laa3.) — No need — I'm getting off soon. | 5 | 9 | **Rewrite** |
| c3 You | 唔緊要，你坐啦。 (m4 gan2 jiu3, nei5 co5 laa1.) — That's fine — you sit. | 1 | 6 | Keep |
| c4 Them | 咁點得㗎？ (gam2 dim2 dak1 gaa3?) — Oh, I couldn't! | 3 | 4 | **Rewrite** |
| c5 You | 得㗎，我坐到總站。 (dak1 gaa3, ngo5 co5 dou3 zung2 zaam6.) — It's fine — I'm going to the end of the line. | 3 | 7 | **Rewrite** |
| c6 Them | 好，唔該晒你。食粒糖啦。 (hou2, m4 goi1 saai3 nei5. sik6 nap1 tong2 laa1.) — All right — thank you so much. Have a sweet. | 3 | 9 | **Rewrite** — she thanks you here |
| c7 You | 多謝晒！ (do1 ze6 saai3!) — Thanks very much! | 1 | 3 | **Cut** |
| c8 Them | 你真係好人。 (nei5 zan1 hai6 hou2 jan4.) — You're very kind. | 2 | 5 | **Cut** |

Its chat must use 6 of 11 words. Count them by eye: the script credits 係 (hai6) inside
真係 (zan1 hai6).

**Numbers**

Sentences 34%, limit 25%. Chat 32%, limit 35%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 我有三個蘋果。 (ngo5 jau5 saam1 go3 ping4 gwo2.) — I have three apples. | 1 | 6 | Keep |
| s02 | 呢度有十個人。 (ni1 dou6 jau5 sap6 go3 jan4.) — There are ten people here. | 2 | 6 | **Rewrite** |
| s03 | 一加二係三。 (jat1 gaa1 ji6 hai6 saam1.) — One plus two is three. | 1 | 5 | Keep |
| s04 | 佢今年九歲。 (keoi5 gam1 nin4 gau2 seoi3.) — He's nine this year. | 2 | 5 | **Rewrite** |
| s05 | 佢有五個朋友。 (keoi5 jau5 ng5 go3 pang4 jau5.) — He has five friends. | 0 | 6 | Keep |
| s11 | 我屋企有四個人。 (ngo5 uk1 kei2 jau5 sei3 go3 jan4.) — There are four people in my family. | 2 | 7 | **Rewrite** |
| s12 | 而家七點。 (ji4 gaa1 cat1 dim2.) — It's seven o'clock. | 2 | 4 | **Rewrite** |
| s13 | 呢個八蚊。 (ni1 go3 baat3 man1.) — This one is eight dollars. | 1 | 4 | Keep |
| s14 | 我住六零八號房。 (ngo5 zyu6 luk6 ling4 baat3 hou6 fong2.) — I'm in room 608. | 3 | 7 | **Rewrite** |
| s15 | 我有兩個細路。 (ngo5 jau5 loeng5 go3 sai3 lou6.) — I have two kids. | 1 | 6 | Keep |
| c1 Them | 你電話幾多號呀？ (nei5 din6 waa2 gei2 do1 hou6 aa3?) — What's your phone number? | 3 | 7 | **Rewrite** |
| c2 You | 九四六八，零七三二。 (gau2 sei3 luk6 baat3, ling4 cat1 saam1 ji6.) — 9468 0732. | 0 | 8 | Keep |
| c3 Them | 係咪零一三二呀？ (hai6 mai6 ling4 jat1 saam1 ji6 aa3?) — Is that 0132? | 1 | 7 | Keep |
| c4 You | 唔係，係零七三二。 (m4 hai6, hai6 ling4 cat1 saam1 ji6.) — No, it's 0732. | 0 | 7 | Keep |
| c5 Them | 好，我打畀你試下。 (hou2, ngo5 daa2 bei2 nei5 si3 haa5.) — OK, I'll call you to check. | 2 | 7 | Keep |
| c6 You | 響喇，啱喇！ (hoeng2 laa3, ngaam1 laa3!) — It's ringing — that's right! | 3 | 4 | **Rewrite** |

The five rewrites must between them carry 零 (ling4), 四 (sei3), 六 (luk6), 七 (cat1), 九
(gau2) and 十 (sap6).

**Useful Phrases**

Sentences 15%, limit 25%. Chat 30%, limit 35%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 唔該，洗手間喺邊度？ (m4 goi1, sai2 sau2 gaan1 hai2 bin1 dou6?) — Excuse me, where is the bathroom? | 0 | 8 | Keep |
| s02 | 我唔明，請講慢啲。 (ngo5 m4 ming4, cing2 gong2 maan6 di1.) — I don't understand, please speak slowly. | 0 | 7 | Keep |
| s03 | 呢個幾錢？ (ni1 go3 gei2 cin2?) — How much is this? | 0 | 4 | Keep |
| s04 | 我叫阿明，你呢？ (ngo5 giu3 aa3 ming4, nei5 ne1?) — I'm Ming — and you? | 2 | 6 | **Rewrite** |
| s05 | 我要呢個，唔該。 (ngo5 jiu3 ni1 go3, m4 goi1.) — I want this one, thanks. | 0 | 6 | Keep |
| s06 | 請問你叫咩名？ (cing2 man6 nei5 giu3 me1 meng2?) — May I ask your name? | 1 | 6 | Keep |
| s07 | 好耐冇見，你好嗎？ (hou2 noi6 mou5 gin3, nei5 hou2 maa3?) — Long time no see — how are you? | 2 | 7 | **Rewrite** |
| s08 | 我好好，多謝。 (ngo5 hou2 hou2, do1 ze6.) — I'm very well, thanks. | 0 | 5 | Keep |
| c1 You | 陳太，早晨！你好嗎？ (can4 taai2, zou2 san4! nei5 hou2 maa3?) — Morning, Mrs Chan! How are you? | 1 | 7 | Keep |
| c2 Them | 我好好！今日要咩呀？ (ngo5 hou2 hou2! gam1 jat6 jiu3 me1 aa3?) — Very well! What would you like today? | 3 | 8 | **Rewrite** |
| c3 You | 我要呢個，幾錢呀？ (ngo5 jiu3 ni1 go3, gei2 cin2 aa3?) — I'll have this one — how much is it? | 0 | 7 | Keep |
| c4 Them | 十二蚊，買二送一。 (sap6 ji6 man1, maai5 ji6 sung3 jat1.) — Twelve dollars — buy two, get one free. | 3 | 7 | **Rewrite** |
| c5 You | 唔好意思，我唔明。 (m4 hou2 ji3 si1, ngo5 m4 ming4.) — Sorry, I don't understand. | 0 | 7 | Keep, reading corrected |
| c6 Them | 買兩個，送多一個。 (maai5 loeng5 go3, sung3 do1 jat1 go3.) — Buy two, and you get one more free. | 3 | 7 | **Rewrite** |
| c7 You | 咁我要兩個！ (gam2 ngo5 jiu3 loeng5 go3!) — Then I'll have two! | 2 | 5 | **Cut** |
| c8 Them | 好呀，二十四蚊。 (hou2 aa3, ji6 sap6 sei3 man1.) — Sure — twenty-four dollars. | 1 | 6 | **Cut** |

Plus **one new sentence** for 唔好意思 (m4 hou2 ji3 si1).

**Greetings** gains **one new sentence** for 呀 (aa3); nothing else changes. **Everyday
Verbs** has one line over:

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s09 | 過嚟坐啦。 (gwo3 lai4 co5 laa1.) — Come over and sit down. | 2 | 4 | **Rewrite** |

**First Words checkpoint chat, *At the market*.** All ten lines are replaced: 47% untaught
even with the new words taught, six lines over the limit, two of 12 and 16 syllables. The
new chat runs 8 lines, draws on all six lessons, and is not set in a shop, since Useful
Phrases' chat just before it is.

### Stage 2 — round 2

**Asking Questions**

Sentences 36%, limit 35%. Chat 49%, limit 45%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 你係邊個？ (nei5 hai6 bin1 go3?) — Who are you? | 0 | 4 | Keep |
| s02 | 幾時走？ (gei2 si4 zau2?) — When are we leaving? | 1 | 3 | Keep |
| s03 | 點解唔嚟？ (dim2 gaai2 m4 lai4?) — Why aren't you coming? | 1 | 4 | Keep |
| s04 | 你住喺邊度？ (nei5 zyu6 hai2 bin1 dou6?) — Where do you live? | 1 | 5 | Keep |
| s05 | 呢個係乜嘢？ (ni1 go3 hai6 mat1 je5?) — What's this? | 0 | 5 | Keep |
| s06 | 點樣去機場？ (dim2 joeng2 heoi3 gei1 coeng4?) — How do I get to the airport? | 1 | 5 | Keep |
| s07 | 幾多錢？ (gei2 do1 cin2?) — How much is it? | 1 | 3 | Keep |
| s08 | 你係香港人嗎？ (nei5 hai6 hoeng1 gong2 jan4 maa3?) — Are you from Hong Kong? | 1 | 6 | **Rewrite**, for the lesson's share |
| s09 | 我部電話呢？ (ngo5 bou6 din6 waa2 ne1?) — Where's my phone? | 2 | 5 | Keep |
| s10 | 你坐邊架巴士？ (nei5 co5 bin1 gaa3 baa1 si2?) — Which bus do you take? | 2 | 6 | Keep |
| c1 You | 阿仔呢？ (aa3 zai2 ne1?) — Where's our son? | 1 | 3 | Keep |
| c2 Them | 仲未返嚟呀。 (zung6 mei6 faan1 lai4 aa3.) — He's still not back. | 2 | 5 | Keep |
| c3 You | 佢話幾時返嚟呀？ (keoi5 waa6 gei2 si4 faan1 lai4 aa3?) — When did he say he'd be back? | 1 | 7 | Keep |
| c4 Them | 佢話九點。 (keoi5 waa6 gau2 dim2.) — He said nine. | 2 | 4 | Keep |
| c5 You | 而家十點喇！佢喺邊度呀？ (ji4 gaa1 sap6 dim2 laa3! keoi5 hai2 bin1 dou6 aa3?) — It's ten now! Where is he? | 3 | 10 | **Rewrite** |
| c6 Them | 去咗睇戲，唔知邊間戲院。 (heoi3 zo2 tai2 hei3, m4 zi1 bin1 gaan1 hei3 jyun2.) — He's gone to a film — I don't know which cinema. | 5 | 10 | **Rewrite** |
| c7 You | 點解佢唔聽電話呀？ (dim2 gaai2 keoi5 m4 teng1 din6 waa2 aa3?) — Why isn't he answering his phone? | 3 | 8 | **Rewrite** |
| c8 Them | 唔使驚，佢返嚟喇！ (m4 sai2 geng1, keoi5 faan1 lai4 laa3!) — Don't worry — he's back! | 3 | 7 | **Rewrite** |

With four of eight lines going, this is close to a rebuild. The chat needs five of the
lesson's words.

**Sentence Particles**

Sentences 39%, limit 35%. Chat 45%, limit 45%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 食飯喇！ (sik6 faan6 laa3!) — Time to eat! | 1 | 3 | Keep |
| s02 | 一齊去啦。 (jat1 cai4 heoi3 laa1.) — Let's go together. | 1 | 4 | Keep |
| s03 | 係呀！ (hai6 aa3!) — That's right! | 0 | 2 | Keep |
| s04 | 咁貴喎！ (gam3 gwai3 wo3!) — That's so expensive! | 2 | 3 | Keep |
| s05 | 係咩？ (hai6 me1?) — Really? | 0 | 2 | Keep |
| s06 | 你識講英文嗎？ (nei5 sik1 gong2 jing1 man2 maa3?) — Do you speak English? | 3 | 6 | **Rewrite** |
| s07 | 梗係囉！ (gang2 hai6 lo1!) — Of course! | 1 | 3 | Keep |
| s08 | 好好食㗎！ (hou2 hou2 sik6 gaa3!) — It's really good, you know! | 0 | 4 | Keep |
| s09 | 十蚊咋。 (sap6 man1 zaa3.) — It's only ten dollars. | 1 | 3 | Keep |
| s10 | 試吓吖！ (si3 haa5 aa1!) — Go on, try it! | 1 | 3 | Keep |
| c1 You | 入嚟坐吖。 (jap6 lai4 co5 aa1.) — Come in and sit down. | 1 | 4 | Keep |
| c2 Them | 嘩，好大喎！ (waa1, hou2 daai6 wo3!) — Wow, it's big! | 2 | 4 | Keep |
| c3 You | 租金八千蚊咋。 (zou1 gam1 baat3 cin1 man1 zaa3.) — The rent's only eight thousand dollars. | 2 | 6 | Keep |
| c4 Them | 係咩？咁平呀？ (hai6 me1? gam3 peng4 aa3?) — Really? That cheap? | 2 | 5 | Keep |
| c5 You | 係呀，不過好遠㗎。 (hai6 aa3, bat1 gwo3 hou2 jyun5 gaa3.) — Yes — but it's very far, you know. | 2 | 7 | Keep |
| c6 Them | 遠少少唔緊要啦。 (jyun5 siu2 siu2 m4 gan2 jiu3 laa1.) — A bit far doesn't matter. | 2 | 7 | Keep |
| c7 You | 係囉！我好鍾意呢度。 (hai6 lo1! ngo5 hou2 zung1 ji3 ni1 dou6.) — Exactly! I love it here. | 2 | 8 | Keep |
| c8 Them | 我都想搬喇！ (ngo5 dou1 soeng2 bun1 laa3!) — Now I want to move too! | 3 | 5 | **Rewrite** |

**Classifiers & Demonstratives**

Sentences 33%, limit 35%. Chat 51%, limit 45%.

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| s01 | 我要一杯咖啡。 (ngo5 jiu3 jat1 bui1 gaa3 fe1.) — I want a cup of coffee. | 1 | 6 | Keep |
| s02 | 呢本書好好睇。 (ni1 bun2 syu1 hou2 hou2 tai2.) — This book is very good. | 1 | 6 | Keep |
| s03 | 嗰隻狗係邊個㗎？ (go2 zek3 gau2 hai6 bin1 go3 gaa3?) — Whose dog is that? | 2 | 7 | Keep |
| s04 | 我買咗兩件衫。 (ngo5 maai5 zo2 loeng5 gin6 saam1.) — I bought two tops. | 2 | 6 | Keep |
| s05 | 呢啲生果幾錢呀？ (ni1 di1 saang1 gwo2 gei2 cin2 aa3?) — How much is this fruit? | 1 | 7 | Keep |
| s06 | 我買咗條魚。 (ngo5 maai5 zo2 tiu4 jyu2.) — I bought a fish. | 2 | 5 | Keep |
| s07 | 呢張相好靚。 (ni1 zoeng1 soeng2 hou2 leng3.) — This photo is lovely. | 2 | 5 | Keep |
| s08 | 唔該，畀對筷子我。 (m4 goi1, bei2 deoi3 faai3 zi2 ngo5.) — A pair of chopsticks, please. | 2 | 7 | Keep |
| s09 | 我部電話壞咗。 (ngo5 bou6 din6 waa2 waai6 zo2.) — My phone is broken. | 2 | 6 | Keep |
| s10 | 呢個好平。 (ni1 go3 hou2 peng4.) — This one is cheap. | 1 | 4 | Keep |
| s11 | 我想要嗰個。 (ngo5 soeng2 jiu3 go2 go3.) — I'd like that one. | 1 | 5 | Keep |
| c1 Them | 你帶幾多件衫呀？ (nei5 daai3 gei2 do1 gin6 saam1 aa3?) — How many tops are you taking? | 2 | 7 | Keep |
| c2 You | 三件衫，兩條褲。 (saam1 gin6 saam1, loeng5 tiu4 fu3.) — Three tops and two pairs of trousers. | 2 | 6 | Keep |
| c3 Them | 帶埋對波鞋啦。 (daai3 maai4 deoi3 bo1 haai4 laa1.) — Take your trainers too. | 2 | 6 | Keep |
| c4 You | 放唔落喇，呢個袋太細。 (fong3 m4 lok6 laa3, ni1 go3 doi2 taai3 sai3.) — They won't fit — this bag's too small. | 4 | 9 | **Rewrite** |
| c5 Them | 用嗰個袋啦，大啲。 (jung6 go2 go3 doi2 laa1, daai6 di1.) — Use that bag — it's bigger. | 4 | 7 | **Rewrite** |
| c6 You | 好呀，咁我可以帶埋本書。 (hou2 aa3, gam2 ngo5 ho2 ji5 daai3 maai4 bun2 syu1.) — Great — so I can take a book as well. | 4 | 10 | **Rewrite** |

Plus **one new sentence** for 間 (gaan1).

**Verb Tense** has two chat lines over:

| | Line | New | Syll | Mark |
|---|---|---|---|---|
| c4 Them | 我仲要等行李呀。 (ngo5 zung6 jiu3 dang2 hang4 lei5 aa3.) — I still have to wait for my luggage. | 3 | 7 | **Rewrite** |
| c6 Them | 唔會，啲行李已經出緊嚟。 (m4 wui5, di1 hang4 lei5 ji5 ging1 ceot1 gan2 lai4.) — No — the luggage is already coming out. | 3 | 10 | **Rewrite** |

## 5. The word check (step 2)

Run on the three words new to any list: two fresh reviewer sessions, plus HKCanCor. 呀 (aa3)
and 個 (go3) were already covered, in Sentence Particles and Classifiers.

| Word | Say the word | Check the word | HKCanCor |
|---|---|---|---|
| 冇問題 (mou5 man6 tai4) | Same word | OK | 7 |
| 唔好意思 (m4 hou2 ji3 si1) | Same word | OK | 7, all si1 |
| 間 (gaan1) | Same word | OK | 145, most often before company, school and room |

**No candidates.** Two near-pairs get a note: 唔好意思 (m4 hou2 ji3 si1) is lighter than 對唔住
(deoi3 m4 zyu6), and 冇問題 (mou5 man6 tai4) agrees to a request where 唔緊要 (m4 gan2 jiu3)
answers an apology.

## 6. Size and split

| Round | Contents | To write | To review | ChatGPT packets |
|---|---|---|---|---|
| 1 | Stage 1 and its checkpoint chat | 31 | about 73 | Me You & Them with Yes/No; Numbers, Useful Phrases and the rest — both under 45 lines |
| 2 | Stage 2 | 13 | about 62 | Asking Questions with Sentence Particles; Classifiers with Verb Tense's chat — both under 45 |

Round 1 is settled before round 2 is drafted, because its words feed stage 2's measure, and
waits out of `data/` until round 2 is approved. In Greetings and Everyday Verbs only the
new or rewritten line goes to the reviewers; Verb Tense sends its whole chat.

## 7. Scene cards — round 1

Greetings' and Everyday Verbs' chats do not change. Each card was tried with throwaway lines
in a scratch copy, to be sure the taught words can carry it: the five chats came out at 10–27%
untaught, every line inside its limit.

**Me You & Them, *Whose bag?*** — kept, with a new ending.
*Scene:* You and a friend. At a café, after lunch with two other friends, who have just left.
Wants: To find out whose bag is on the chair. Hitch: It isn't yours or hers. Ends: It's the
other two's, and you call out to them that it's theirs. *Setting:* Everyday life.
*Why changed:* going after them took two lines of verbs and tense from later lessons.

**Yes/No & Politeness, *A seat on the bus*** — kept, simpler.
*Scene:* You and an older woman you don't know. On a crowded bus. Wants: For her to have your
seat. Hitch: She won't take it at first. Ends: You reassure her, and she sits down and thanks
you. *Setting:* Everyday life.
*Why changed:* her stop, your stop and the sweet were where the new words were.

**Numbers, *Swapping numbers*** — kept.
*Scene:* You and a colleague. At the office. Wants: To give her your phone number. Hitch: She
gets the second half wrong. Ends: She has it right, and tries it to be sure. *Setting:* Work.

**Useful Phrases, *At the bakery*** — kept, with an easier hitch.
*Scene:* You and Mrs Chan, who runs the bakery near your flat. At the counter, in the morning.
Wants: To buy the one you're pointing at. Hitch: She gives you two prices, for one and for
three, and you don't understand. Ends: She says it again, more simply. *Setting:* Everyday life.
*Why changed:* "buy two, get one free" needs three new words in a line, twice.

**First Words checkpoint, *Visiting a neighbour*** — new, 8 lines.
*Scene:* You and your neighbour, the one you met in the lift. At her flat, one evening; she has
asked you over. Wants: To be a good guest: greet her, and give her something you've brought.
Hitch: She offers you tea, but there isn't any. Ends: You say that's fine; she gives you
something she has made, and you ask for two. *Setting:* Home and family.
*Why this scene:* the learner met her in lesson 1's chat, so stage 1 opens and closes with the
same person and they can hear how far they have come. It uses words from all six lessons, and
brings back 晚上好 (maan5 soeng6 hou2), 歡迎 (fun1 jing4), 你嘅 (nei5 ge3) and 做 (zou6), which
stage 1 teaches and then drops. The near misses: Drinks' chat is also out of something, at home
with a partner; Sentence Particles' friend is visiting a new flat.

## 8. The release list, as far as it is known

- **Audio:** force the rewritten sentences, eight lesson chats (Me You & Them, Yes/No, Numbers,
  Useful Phrases, Asking Questions, Sentence Particles, Classifiers, Verb Tense) and
  `beginner-s1`; `AUDIO_CACHE` to v17. New clips for five words and three sentences.
- **Delete:** lines 7 and 8 of three chats (Me You & Them, Yes/No, Useful Phrases), lines 9 and
  10 of `beginner-s1`, and `classifiers-010.mp3`.
- **Data:** `topics_index.json` word counts; `char-jyutping.json` rebuilt **before** the review,
  since 思 (si1) changes its reading; sentences reordered, easiest first.
- **Checks:** `RAMP_PENDING` emptied.
- **Tools, before the round 1 packets:** `inject.py` and `packets.py` need two small additions:
  a sentence order, and a lesson that sends only its changed lines.
- **Audio check:** `audio_release_check.py --base` the last commit before the release. d7be3e0
  still works: only docs and tools have changed since.
- **Docs:** the block-closing items in William's brief.
