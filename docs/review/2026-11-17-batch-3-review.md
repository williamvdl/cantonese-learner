# Retrofit batch 3 — review document

*Classifiers & Demonstratives, Drinks, Numbers, Restaurant & Ordering, Tourist
Attractions — tier 1. Run by `CONTENT_PLAYBOOK.md`, steps 1 to 9. Drafted
2026-11-17 against v171; **redone 2026-11-26 against v172**, after Fill-the-Gap
was retired (DES-66): the draft has no options, every learner line's English
was checked as a Recall prompt (tier-1 spec rule 8), and all four review passes
were run again from scratch.*

> **Status: RELEASED AT v173**, built on William's instruction of 2026-11-26. All four passes are in, for the
> main round and for the follow-up round on the Restaurant chat's rewritten
> lines (§4). Passes A, B and C by fresh Claude sessions; pass A2 by William in
> ChatGPT (GPT-5, the free model), saved beside this file as
> `2026-11-17-batch-3-pass-a2-chatgpt.txt` and
> `2026-11-17-batch-3-pass-a2-chatgpt-restaurant-chat.txt`. Flags were settled
> once, by §4 of the playbook: **6 new lines changed, the Restaurant chat's last
> four lines rewritten — one of them changed again in the follow-up — and no
> existing line changed by the review.** William then ruled on 2026-11-26 to
> change four existing lines (§9). The
> tables show each line as the redo's reviewers saw it, with the outcome in the
> last column. **Nothing is in the app's data.**

---

## 1. What changes in the five lessons

| | Classifiers | Drinks | Numbers | Restaurant | Attractions |
|---|---|---|---|---|---|
| Words | 12 | 12 | 11 → 12 | 10 | 10 |
| Sentences before → after | 5 → 11 | 5 → 11 | 5 → 10 | 5 → 10 | 5 → 10 |
| Kept as they were | 5 | 5 | 4 | 4 | 5 |
| Changed | 0 | 0 | 1 | 1 | 0 |
| New | 6 | 6 | 5 | 5 | 5 |
| Chat | Rebuilt, 6 lines | Rebuilt, 6 lines | Rebuilt, 6 lines | Rebuilt, 6 → 8 lines | Rebuilt, 6 lines |
| Lesson words in a sentence, before → after | 6 of 12 → 12 | 6 of 12 → 12 | 5 of 11 → 12 of 12 | 4 of 10 → 10 | 5 of 10 → 10 |
| Lesson words in the chat (counted by eye) | 7, needs 6 | 6, needs 6 | 9, needs 6 | 5, needs 5 | 5, needs 5 |
| Lesson rules | Meets all | Meets all | Meets all | Meets all | Meets all |

**27 new sentences, 2 changed, and five chats rebuilt — 32 chat lines.**
Numbers' twelfth word and its sentence came from William's rulings (§8).

**Why every chat was rebuilt.** None used enough of its lesson's words, and
each had a second problem:

- **Classifiers** — a shop, the scene of Shopping, Yes & No and
  Colors. Its learner line 要兩個，同埋嗰張枱。 (jiu3 loeng5 go3, tung4 maai4
  go2 zoeng1 toi2.) "Two, and that table" never says two of what, and the
  table arrives from nowhere.
- **Drinks** — ordering from a waiter, the same scene as Restaurant's.
- **Numbers** — a fruit stall, which Numbers tier 2, Meat & Seafood and
  Shopping already are.
- **Restaurant** — lunch with no hitch, using 2 of the 5 words it needs.
- **Attractions** — a ticket desk with no hitch, using 1 of the 5.

The new scenes — packing for a weekend away, breakfast with no milk, swapping
numbers with a new colleague, yum cha on a busy Sunday, no photos inside a
museum — differ from each other and from the rest of tier 1. Directions'
chat also has a museum, but as somewhere to find, not to go into.

**The two changed sentences** both had none of the lesson's words:

- **Numbers sentence 4:** 我兩歲。 (ngo5 loeng5 seoi3.) "I'm two years old"
  becomes 佢今年九歲。 (keoi5 gam1 nin4 gau2 seoi3.) "He's nine this year". The
  old line used 兩 (loeng5), which is not on the list, and is not something a
  learner says of himself. Its note on 兩 (loeng5) and 二 (ji6) moves across.
- **Restaurant sentence 3:** 我好餓呀！ (ngo5 hou2 ngo6 aa3!) "I'm so hungry!"
  becomes 我好飽呀！ (ngo5 hou2 baau2 aa3!) "I'm so full!" — the same shape,
  with the lesson's 飽 (baau2).

**Step 2, the word-list check, was skipped** as the playbook allows: all five
word lists went through the 2026-11-13 audit and have not changed since.

**The scripted checks pass on the settled draft, at v172:** `validate.js`,
`jyutping-check.js` and `build-char-jyutping.js --check` (after rebuilding
`char-jyutping.json` — four characters new to the app, 筷 (faai3), 支 (zi1), 博
(bok3) and 館 (gun2), and no existing reading moved), and `content-report.js`,
which reads *meets rules* for all five. The tier-1 shape report lists one new
line: Drinks sentence 11, 啲細路想飲熱朱古力。 (di1 sai3 lou6 soeng2 jam2 jit6
zyu1 gu1 lik1.), is 9 characters with one lesson word — over the aim, inside the
limit. No line uses anything on the house list.

---

## 2. Classifiers and Numbers against the spec

*Asked by William: these two teach function words, so does batch 2's pattern
fit?* **It fits, and I used it** — new sentences aimed at the unused words,
each in a frame the app already has, and a chat rebuilt on a scene card. But
four things behave differently in these two lessons:

1. **The word-use count is weaker.** A one-character word matches inside
   other words, so the script's pass is a ceiling. Before this batch,
   Classifiers' 個 (go3) counted as used only because 邊個 (bin1 go3) "who"
   contains it — no sentence used it as a classifier. Every word in both
   lessons was checked by eye.
2. **A numbers chat meets its share in one line.** A phone number carries
   eight digits, so the 50% rule is met without trying, and its purpose —
   about one lesson word a line — does not apply. The scene was chosen for
   what a beginner needs: giving a number and catching a misheard digit. Pass
   C was asked whether any word is there only to be there, and said no.
3. **Numbers has no 兩 (loeng5).** "Two of something" is always 兩 (loeng5) —
   兩個 (loeng5 go3), 兩杯 (loeng5 bui1), 兩歲 (loeng5 seoi3) — and 二 (ji6) is
   only for counting and inside bigger numbers. The spec keeps easily confused
   pairs for tier 2 (§3.6), but a beginner meets 兩 (loeng5) in Classifiers,
   Drinks and Restaurant whether it is taught or not. The old sentence 4 taught
   it in a note while breaking the on-topic rule. **William added 兩 (loeng5)
   to the word list on 2026-11-25** (§8).
4. **A classifier lesson has to write the classifier for "my".** New sentence
   9 is 我部電話壞咗。 (ngo5 bou6 din6 waa2 waai6 zo2.) "My phone is broken" —
   the form both models preferred in batch 2, and the form of Home's shipped
   我張床好舒服。 (ngo5 zoeng1 cong4 hou2 syu1 fuk6.) It fits either answer to
   the open question: if the classifier becomes the rule, this is an example;
   if 嘅 (ge3) does, a classifier lesson is still where the classifier form
   belongs.

**One kept line was weighed and left.** Numbers sentence 3, 一加二係三。 (jat1
gaa1 ji6 hai6 saam1.) "One plus two is three", is arithmetic, which the spec's
§10.3 would call a frame a beginner may not need. It stays: it is the plainest
place for 二 (ji6) as a bare number, and rewriting it costs a clip.

---

## 3. What the v172 redo changed in the draft

The draft was converted, not rewritten. **No Cantonese changed in the
conversion.**

- **Fill-the-Gap's options are gone.** The 16 learner lines no longer carry
  distractors, and the 14 stock turns borrowed from other lessons to make them
  are deleted.
- **Four learner lines got a fairer English prompt** (rule 8), each now saying
  what its Cantonese says:

| Line | Cantonese | Was | Now |
|---|---|---|---|
| Drinks chat 6 | 我落街買奶啦。 (ngo5 lok6 gaai1 maai5 naai5 laa1.) | I'll pop out and buy milk. | I'll pop downstairs and buy milk. |
| Numbers chat 6 | 響喇，啱喇！ (hoeng2 laa3, ngaam1 laa3!) | It's ringing — that's it! | It's ringing — that's right! |
| Restaurant chat 6 | 係呀，我食飽喇。 (hai6 aa3, ngo5 sik6 baau2 laa3.) | Yes — and I'm full now. | Yes — I'm full now. |
| Attractions chat 4 | 入面唔可以拍照喎。 (jap6 min6 m4 ho2 ji5 paak3 ziu3 wo3.) | No photos inside, though. | You can't take photos inside, you know. |

- **A fault from 2026-11-25 is fixed.** Adding 兩 (loeng5) left
  `data/topics_index.json` saying Numbers round 1 had 11 words.
  `content-report.js` reported the drift and I did not read that line. The
  rulings script now sets it to 12.

The earlier review — the 2026-11-17 round and its fourteen changes — is
superseded. Its record was never committed; this document replaces it.

---

## 4. What the AI review picked up

84 lines went to each pass, kept ones included and unmarked: 59 new, 23 kept,
2 changed at scoping.

| Pass | What it returned | Acted on |
|---|---|---|
| **A — Say it yourself** | Differed from the draft on **40 of 84** (45 on first choice) | 6, each with A2 making the same point |
| **A2 — Say it yourself, ChatGPT** | Differed on **50 of 84** (56 on first choice); four versions over 12 characters | The same 6 |
| **B — What does it say** | No meaning gap. **No prompt flag:** for all 16 learner lines its literal translation says what the lesson's English says. Three written-leaning notes, one ambiguity note | None — each note is one signal, and two are on lesson words |
| **C — Rubric read** | No line flagged. **One chat question answered against its chat:** the Restaurant chat jumps from calling out an order to eating, with no line where the food arrives | The chat's last four lines rewritten |

**A and A2 both differed from the draft on 33 lines.** Read one by one:

| Outcome | Lines | |
|---|---|---|
| **Changed** — new content, same point, two signals | **6** | Classifiers chat 6; Restaurant sentences 8, 9 and 10; Attractions chat 2 and 3 |
| **Kept — my purpose led them there** | **10** | "Some" → 啲 (di1), "a little" → 少少 (siu2 siu2), "pop out" → 出去 (ceot1 heoi3), "suggest" → 不如 (bat1 jyu4), "coming over" → 過嚟 (gwo3 lai4), "when" → 嗰陣 (go2 zan6), and four more |
| **Kept — existing line, two signals where three are needed** | **9** | Recorded |
| **Kept — different points** | **8** | |

**The six changes** are small: 帶埋 (daai3 maai4) "take as well" in place of
仲 (zung6) "also" in Classifiers chat 6, which also takes a connective out of the
chat; 唔該 (m4 goi1) first and no 要 (jiu3) in two drink orders; 唔使驚 (m4 sai2
geng1) for 唔怕 (m4 paa3) "don't worry"; 我哋 (ngo5 dei6) "we" added to
Attractions chat 3; and 啲 (di1) back in Restaurant sentence 8.

**The prompt check passed every learner line.** That includes Restaurant chat 4,
唔該！我哋落單呀！ (m4 goi1! ngo5 dei6 lok6 daan1 aa3!), the one I doubted: its
English is "We'd like to order!", which suggests 想 (soeng2), but pass B,
translating blind, gave the same English.

**The Restaurant chat's last four lines are rewritten.** The playbook says a
"no" to a chat question means fixing the chat. Lines 5 to 8 now run: the
dumplings arrive and smell good; you agree they are delicious; your friend
offers to order more; you are full. Paying drops out of the scene, so the
scene card's ending changes, and 埋單 (maai4 daan1) "the bill" is now only in
sentence 4. The chat still uses 5 of its 10 words, as it must.

| # | Who | Line | English |
|---|---|---|---|
| R-C5 | Friend | 蝦餃嚟喇！好香呀！ (haa1 gaau2 lai4 laa3! hou2 hoeng1 aa3!) | Here come the har gow! They smell great! |
| R-C6 | You | 係呀，好好食！ (hai6 aa3, hou2 hou2 sik6!) | Yes — they're delicious! |
| R-C7 | Friend | 要唔要再叫多啲？ (jiu3 m4 jiu3 zoi3 giu3 do1 di1?) | Shall we order some more? |
| R-C8 | You | 唔使喇，我食飽喇。 (m4 sai2 laa3, ngo5 sik6 baau2 laa3.) | No need — I'm full. |

The table shows them as settled. They went through all four passes in a round
of their own, with lines 1 to 4 as context:

- **Pass C** flagged none and answered all three chat questions in the chat's
  favour.
- **Pass B**'s translations match, so both learner lines pass the prompt check.
  It noted that line 7 as drafted, 再叫多啲呀？ (zoi3 giu3 do1 di1 aa3?), could
  read as a suggestion rather than a question.
- **Line 7 changed.** Pass A and ChatGPT both made it a plain either-or
  question, 要唔要再叫多啲 (jiu3 m4 jiu3 zoi3 giu3 do1 di1) "shall we order more
  or not" — the point pass B had raised without seeing either. Two signals,
  same point.
- **Line 5 stays.** Pass A left out the arrival, 嘩，好香呀！ (waa3, hou2 hoeng1
  aa3!); ChatGPT said 點心 (dim2 sam1) "dim sum" for 蝦餃 (haa1 gaau2) "har
  gow". Two different points.
- **Lines 6 and 8 stay.** Both passes wrote line 6 as drafted; line 8 drew
  ChatGPT alone.

### Two models agreeing is not stable from one run to the next

This batch was reviewed twice, by fresh sessions each time, on nearly the
same lines. Of the 14 lines the first round changed on two agreeing signals,
the second round's two passes **both accepted the new wording on only 3**. On
5, one pass accepted it. On 6, both passes wrote something else again — and on
one of those, Restaurant sentence 8, both went back to the original wording,
啲 (di1) where the first round had put 嘅 (ge3).

The two-signal rule gives the same answer only when the point is strong. On
filler — a 唔該 (m4 goi1) here, a pronoun there — the two models agree by
chance as often as by judgement, and a second run finds a different chance
agreement. **Nothing in this batch is worse for it**, because every change is
between two acceptable versions. But it means the number of lines a review
changes says little about the draft. §6 suggests a fix.

### Existing lines

Nine kept lines drew the same point from both models; by the rule each stays.
Two were also flagged in the first round, by both models both times:

- **Drinks sentence 5**, 我杯奶茶走甜。 (ngo5 bui1 naai5 caa4 zau2 tim4.) — both
  wrote 走糖 (zau2 tong4) or 唔要糖 (m4 jiu3 tong4), "sugar" for 走甜 (zau2
  tim4).
- **Restaurant sentence 2**, 我想叫凍檸茶。 (ngo5 soeng2 giu3 dung3 ning4 caa4.)
  — both wrote 要 (jiu3) "want" for 叫 (giu3) "order".

Numbers sentence 3, 一加二係三。 (jat1 gaa1 ji6 hai6 saam1.), had both models
writing 等於 (dang2 jyu1) "equals" in the first round; this time ChatGPT gave
係 (hai6) as its second version, so it is one signal.

---

## 5. For William

**The batch as a whole:** approve, change or reject.

**Answered on 2026-11-26** — what each changed is in §9: 嘅 (ge3) or a
classifier, the classifier; Drinks sentence 5, 走糖 (zau2 tong4); Restaurant
sentence 2, 要 (jiu3).

| # | Item | What I did | Your call |
|---|---|---|---|
| 1 | **Whether `generate-audio.js` should take a list in `--force`**, open since batch 2 | **Done at v173**, on William's instruction: one command, and a scope that matches no file stops the run | — |

---

## 6. What this run says about the playbook

1. **The two-signal rule is not stable on small points** (§4). One fix, for
   William to decide: a change on two signals goes ahead only when the point is
   about meaning, register or a word choice — not a particle, a 唔該 (m4 goi1)
   or an added pronoun, where the line was already acceptable.
2. **Purposes still give words away.** Ten of 33 agreements this time, seven
   last time, after step 4 was written for exactly this. "Suggest" leads to 不如
   (bat1 jyu4) and "when" to 嗰陣 (go2 zan6) as surely as "some" leads to 啲
   (di1).
3. **The prompt check worked as designed and found nothing.** I had already
   rewritten four prompts before the review; pass B's translations then
   matched all sixteen, including the one I doubted.
4. **Pass C's chat questions earned their place again** — the same Restaurant
   jump it passed with a comment in the first round, it called a fault in the
   second.

---

## 7. At release

*After approval.* **The release is v173** — v172 is live. The package: the five
topic files, and Home and Location (§9); `data/char-jyutping.json` rebuilt; `data/topics_index.json`
(Numbers' word count); `data/patterns.json` (the dormant drills' copy of the
renamed word); `tools/content-report.js` with the five lessons deleted from
`RETROFIT_PENDING`; `tools/generate-audio.js`, whose `--force` now takes a list;
`sw.js` at v173 with `AUDIO_CACHE` at `cantonese-audio-v7`;
and the docs.

**Audio — 67 clips, 37 of them regenerated under their old names:** 27 new
sentences, 6 changed sentences (two from scoping, four from §9), 32 chat lines
(30 replacing old clips, 2 new), the new word 兩 (loeng5), and the renamed word
幾點開門 (gei2 dim2 hoi1 mun4). **One run**, since v173's `--force` takes a
list; it also writes every clip that is missing:

```
node tools/generate-audio.js --force=topic-classifiers-r1,topic-drinks-r1,topic-numbers-r1,topic-restaurant-r1,topic-attractions-r1,numbers-t1-s04,restaurant-t1-s03,attractions-009,home-t1-s04,location-t1-s03,drinks-t1-s05,restaurant-t1-s02
```

A dry run of it against the release's data plans exactly 67 clips.

After the push: `python3 tools/content-batch/audio_release_check.py --base
<the commit before the release>`.

---

## 8. William's rulings, 2026-11-25

| Ruling | What changed |
|---|---|
| **兩 (loeng5) joins the Numbers word list** | A twelfth word, `numbers-022`, listed after 二 (ji6), and `topics_index.json`'s word count for the round moves from 11 to 12. A new sentence carries it: 我有兩個細路。 (ngo5 jau5 loeng5 go3 sai3 lou6.) "I have two kids" — sentence 10, with the note on 兩 (loeng5) and 二 (ji6). Sentence 4's note is cut to its point about 歲 (seoi3). No drill: `patterns.json`'s drills are dormant (CONTENT.md §4), so the drill I offered was not needed |
| **開幾點 (hoi1 gei2 dim2) becomes 幾點開門 (gei2 dim2 hoi1 mun4)** | The word keeps its id, `attractions-009`, so saved progress follows it. Changed with it: the word list, the lesson's intro note, sentence 6 — now 博物館幾點開門呀？ (bok3 mat6 gun2 gei2 dim2 hoi1 mun4 aa3?) — and the dormant drill-065's copy. The word's clip is regenerated. Nothing else in the app used the word: the old chat line that did is gone with the rebuild |
| **Restaurant sentence 1's note corrected** | Now: "here the order is give + person + thing: 畀我個餐牌 (bei2 ngo5 go3 caan1 paai2) … People also say 畀個餐牌我 (bei2 go3 caan1 paai2 ngo5), with the person last." No pass sees notes, and no clip changes |
| **The three new words stay** | 筷子 (faai3 zi2), 支 (zi1) and 博物館 (bok3 mat6 gun2) stay in their lines. None is added to a word list |

**The two new lines** — the 兩 (loeng5) sentence and Attractions sentence 6 —
were reviewed in a round of their own on 2026-11-25, and again with everything
else in the v172 redo. In the redo, ChatGPT wrote 我有兩個小朋友。 (ngo5 jau5
loeng5 go3 siu2 pang4 jau5.), with 小朋友 (siu2 pang4 jau5) "children" — one
signal — and every pass agreed with sentence 6.

---

## 9. William's rulings, 2026-11-26

Each is a third signal on an existing line, by ear, where both models had made
the same point. **The classifier for "my" and "your" is now a house
convention**, recorded in CONTENT_PLAYBOOK.md §5 apart from the native-speaker
list: a particular thing someone owns takes the classifier — 我間房 (ngo5 gaan1
fong2) "my room" — while 嘅 (ge3) stays right for relationships, abstract things
and "mine" with no noun. Three more lines in the corpus fit the pattern and are
listed in BACKLOG; they are not part of this release.

| Line | Was | Now |
|---|---|---|
| **Home sentence 4** | 我嘅房好細。 (ngo5 ge3 fong2 hou2 sai3.) | 我間房好細。 (ngo5 gaan1 fong2 hou2 sai3.) "My room is very small" — with a new note on 間 (gaan1), the classifier for rooms, standing in for 嘅 (ge3) |
| **Location sentence 3** | 你嘅銀包喺袋入面。 (nei5 ge3 ngan4 baau1 hai2 doi2 jap6 min6.) | 你個銀包喺袋入面。 (nei5 go3 ngan4 baau1 hai2 doi2 jap6 min6.) "Your wallet is inside the bag" |
| **Drinks sentence 5** | 我杯奶茶走甜。 (ngo5 bui1 naai5 caa4 zau2 tim4.) | 我杯奶茶走糖。 (ngo5 bui1 naai5 caa4 zau2 tong4.) "My milk tea, no sugar" — its note follows. So does the note on Restaurant tier 2's 走青 (zau2 ceng1), which named 走甜 (zau2 tim4); note only, no clip |
| **Restaurant sentence 2** | 我想叫凍檸茶。 (ngo5 soeng2 giu3 dung3 ning4 caa4.) | 我想要凍檸茶。 (ngo5 soeng2 jiu3 dung3 ning4 caa4.) "I'd like an iced lemon tea" — its note, which taught 叫 (giu3) "order", now teaches 想要 (soeng2 jiu3) and points to 叫 (giu3) in the chat's 再叫多啲 (zoi3 giu3 do1 di1) |

Four clips are regenerated. The scripted checks pass with the changes in.

## Classifiers & Demonstratives

**Scene card — "Packing for the weekend".** *Who:* You and your partner. *Where:* At home, the night before a weekend away. *The learner wants:* To get your bag packed. *Hitch:* Your bag is too small for everything you want to take. *Ending:* You switch to the bigger bag, and there is room for a book as well. *Setting:* Home and family

*The chat it replaces was "Choosing at a shop", 6 lines.*

### Sentences

| # | Status | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| K-S1 | kept | 我要一杯咖啡。 (ngo5 jiu3 jat1 bui1 gaa3 fe1.) | I want a cup of coffee. | **A·differs** 唔該，一杯咖啡。 (m4 goi1, jat1 bui1 gaa3 fe1.) / 我要杯咖啡。 (ngo5 jiu3 bui1 gaa3 fe1.)<br>**A2·differs** 唔該，我想要一杯咖啡。 (m4 goi1, ngo5 soeng2 jiu3 jat1 bui1 gaa3 fe1) / 唔該，畀杯咖啡我。 (m4 goi1, bei2 bui1 gaa3 fe1 ngo5) | Kept — an existing line. A and A2 make the same point (唔該 (m4 goi1) first): two signals where three are needed. |
| K-S2 | kept | 呢本書好好睇。 (ni1 bun2 syu1 hou2 hou2 tai2.) | This book is very good. | **A2·differs** 呢本書真係好好睇。 (ni1 bun2 syu1 zan1 hai6 hou2 hou2 tai2) / 呢本書真係好值得睇。 (ni1 bun2 syu1 zan1 hai6 hou2 zik6 dak1 tai2) | Kept — an existing line; needs three signals. |
| K-S3 | kept | 嗰隻狗係邊個㗎？ (go2 zek3 gau2 hai6 bin1 go3 gaa3?) | Whose dog is that? | — | — |
| K-S4 | kept | 我買咗兩件衫。 (ngo5 maai5 zo2 loeng5 gin6 saam1.) | I bought two tops. | — | — |
| K-S5 | kept | 呢啲生果幾錢呀？ (ni1 di1 saang1 gwo2 gei2 cin2 aa3?) | How much is this fruit? | **A·differs** 呢個生果幾多錢？ (ni1 go3 saang1 gwo2 gei2 do1 cin2?) / 呢啲生果幾多錢？ (ni1 di1 saang1 gwo2 gei2 do1 cin2?)<br>**A2·differs** 呢個水果幾多錢？ (ni1 go3 seoi2 gwo2 gei2 do1 cin2) / 呢個生果幾多錢？ (ni1 go3 saang1 gwo2 gei2 do1 cin2) | Kept — an existing line. Both wrote 呢個 (ni1 go3), but the purpose said "this fruit", and 呢啲 (ni1 di1) is the lesson word. One signal. |
| K-S6 | new | 我買咗條魚。 (ngo5 maai5 zo2 tiu4 jyu2.) | I bought a fish. | — | — |
| K-S7 | new | 呢張相好靚。 (ni1 zoeng1 soeng2 hou2 leng3.) | This photo is lovely. | — | — |
| K-S8 | new | 唔該，畀對筷子我。 (m4 goi1, bei2 deoi3 faai3 zi2 ngo5.) | A pair of chopsticks, please. | — | — |
| K-S9 | new | 我部電話壞咗。 (ngo5 bou6 din6 waa2 waai6 zo2.) | My phone is broken. | **A·differs** 我部手機壞咗。 (ngo5 bou6 sau2 gei1 waai6 zo2.) | Kept — one signal. |
| K-S10 | new | 呢個好平。 (ni1 go3 hou2 peng4.) | This one is cheap. | — | — |
| K-S11 | new | 我想要嗰個。 (ngo5 soeng2 jiu3 go2 go3.) | I'd like that one. | — | — |

### Chat

| # | Who | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| K-C1 | Partner | 你帶幾多件衫呀？ (nei5 daai3 gei2 do1 gin6 saam1 aa3?) | How many tops are you taking? | **A2·differs** 你帶幾多件上衣呀？ (nei5 daai3 gei2 do1 gin6 soeng6 ji1 aa3) / 你會帶幾多件衫呀？ (nei5 wui5 daai3 gei2 do1 gin6 saam1 aa3) | Kept — one signal. |
| K-C2 | You | 三件衫，兩條褲。 (saam1 gin6 saam1, loeng5 tiu4 fu3.) | Three tops and two pairs of trousers. | **A2·differs** 三件上衣同兩條褲。 (saam1 gin6 soeng6 ji1 tung4 loeng5 tiu4 fu3) / 我帶三件衫同兩條褲。 (ngo5 daai3 saam1 gin6 saam1 tung4 loeng5 tiu4 fu3) | Kept — one signal. |
| K-C3 | Partner | 帶埋對波鞋啦。 (daai3 maai4 deoi3 bo1 haai4 laa1.) | Take your trainers too. | **A2·differs** 記得帶埋對波鞋呀。 (gei3 dak1 daai3 maai4 deoi3 bo1 haai4 aa3) / 你都要帶埋對波鞋呀。 (nei5 dou1 jiu3 daai3 maai4 deoi3 bo1 haai4 aa3) | Kept — one signal. |
| K-C4 | You | 放唔落喇，呢個袋太細。 (fong3 m4 lok6 laa3, ni1 go3 doi2 taai3 sai3.) | They won't fit — this bag's too small. | **A·differs** 放唔落，呢個袋太細。 (fong3 m4 lok6, ni1 go3 doi2 taai3 sai3.)<br>**A2·differs** 放唔落呀，呢個袋太細喇。 (fong3 m4 lok6 aa3, ni1 go3 doi2 taai3 sai3 laa3) / 呢個袋太細，裝唔晒。 (ni1 go3 doi2 taai3 sai3, zong1 m4 saai3) | Kept — the signals make different points. |
| K-C5 | Partner | 用嗰個袋啦，大啲。 (jung6 go2 go3 doi2 laa1, daai6 di1.) | Use that bag — it's bigger. | **A·differs** 用嗰個袋啦，嗰個大啲。 (jung6 go2 go3 doi2 laa1, go2 go3 daai6 di1.) | Kept — one signal. |
| K-C6 | You | 好呀，咁我仲可以帶本書。 (hou2 aa3, gam2 ngo5 zung6 ho2 ji5 daai3 bun2 syu1.) | Great — so I can take a book too. | **A·differs** 好呀，咁我可以帶埋本書。 (hou2 aa3, gam2 ngo5 ho2 ji5 daai3 maai4 bun2 syu1.)<br>**A2·differs** 好呀，而家可以帶埋本書喇。 (hou2 aa3, ji4 gaa1 ho2 ji5 daai3 maai4 bun2 syu1 laa3) / 好呀，咁就可以帶多本書喇。 (hou2 aa3, gam2 zau6 ho2 ji5 daai3 do1 bun2 syu1 laa3) | **Changed** to 好呀，咁我可以帶埋本書。 (hou2 aa3, gam2 ngo5 ho2 ji5 daai3 maai4 bun2 syu1.) "Great — so I can take a book as well" — both wrote 帶埋 (daai3 maai4) "take as well" in place of 仲 (zung6)…帶 (daai3). Two signals, same point. It also takes a connective out of the chat. |


## Drinks

**Scene card — "Out of milk".** *Who:* You and your partner. *Where:* In the kitchen at home, at breakfast on a weekend. *The learner wants:* To make everyone a drink. *Hitch:* There is no milk left — and the children want hot chocolate. *Ending:* You pop out to buy milk. *Setting:* Home and family

*The chat it replaces was "Ordering a drink", 6 lines.*

### Sentences

| # | Status | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| D-S1 | kept | 我想飲杯咖啡。 (ngo5 soeng2 jam2 bui1 gaa3 fe1.) | I want to drink a coffee. | **A·differs** 我想要杯咖啡。 (ngo5 soeng2 jiu3 bui1 gaa3 fe1.) / 我要一杯咖啡。 (ngo5 jiu3 jat1 bui1 gaa3 fe1.) | Kept — an existing line; needs three signals. |
| D-S2 | kept | 凍檸茶唔該！ (dung3 ning4 caa4 m4 goi1!) | Iced lemon tea, please! | **A·differs** 唔該，一杯凍檸茶。 (m4 goi1, jat1 bui1 dung3 ning4 caa4.) / 唔該，凍檸茶。 (m4 goi1, dung3 ning4 caa4.)<br>**A2·differs** 唔該，一杯凍檸茶。 (m4 goi1, jat1 bui1 dung3 ning4 caa4) / 我要一杯凍檸茶。 (ngo5 jiu3 jat1 bui1 dung3 ning4 caa4) | Kept — an existing line. A and A2 make the same point (唔該 (m4 goi1) first, with a cup): two signals where three are needed. |
| D-S3 | kept | 你想飲茶定咖啡？ (nei5 soeng2 jam2 caa4 ding6 gaa3 fe1?) | Do you want tea or coffee? | **A·differs** 你飲茶定咖啡？ (nei5 jam2 caa4 ding6 gaa3 fe1?) / 你要茶定咖啡呀？ (nei5 jiu3 caa4 ding6 gaa3 fe1 aa3?) | Kept — an existing line; needs three signals. |
| D-S4 | kept | 細路唔可以飲啤酒。 (sai3 lou6 m4 ho2 ji5 jam2 be1 zau2.) | Children can't drink beer. | **A2·differs** 小朋友唔可以飲啤酒。 (siu2 pang4 jau5 m4 ho2 ji5 jam2 be1 zau2) / 細路仔唔可以飲啤酒。 (sai3 lou6 zai2 m4 ho2 ji5 jam2 be1 zau2) | Kept — an existing line; needs three signals. |
| D-S5 | kept | 我杯奶茶走甜。 (ngo5 bui1 naai5 caa4 zau2 tim4.) | My milk tea, no sugar. | **A·differs** 唔該，奶茶走甜。 (m4 goi1, naai5 caa4 zau2 tim4.) / 唔該，奶茶唔要糖。 (m4 goi1, naai5 caa4 m4 jiu3 tong4.)<br>**A2·differs** 唔該，一杯奶茶，走糖。 (m4 goi1, jat1 bui1 naai5 caa4, zau2 tong2) / 我要杯奶茶，唔要糖。 (ngo5 jiu3 bui1 naai5 caa4, m4 jiu3 tong2) | Kept — an existing line. A and A2 make the same point (糖 (tong4) "sugar" for 走甜 (zau2 tim4)): two signals where three are needed. |
| D-S6 | new | 我想飲杯水。 (ngo5 soeng2 jam2 bui1 seoi2.) | I'd like a glass of water. | **A·differs** 我想飲啲水。 (ngo5 soeng2 jam2 di1 seoi2.) / 唔該俾杯水我。 (m4 goi1 bei2 bui1 seoi2 ngo5.)<br>**A2·differs** 我想飲啲水。 (ngo5 soeng2 jam2 di1 seoi2) / 我想要杯水。 (ngo5 soeng2 jiu3 bui1 seoi2) | Kept — A and A2 agree, but the purpose's "some" leads straight to 啲 (di1). One signal. |
| D-S7 | new | 雪櫃有冇果汁呀？ (syut3 gwai6 jau5 mou5 gwo2 zap1 aa3?) | Is there any juice in the fridge? | — | — |
| D-S8 | new | 我唔飲汽水。 (ngo5 m4 jam2 hei3 seoi2.) | I don't drink soft drinks. | — | — |
| D-S9 | new | 我朝早飲豆漿。 (ngo5 ziu1 zou2 jam2 dau6 zoeng1.) | I drink soy milk in the morning. | — | — |
| D-S10 | new | 我哋開支紅酒啦。 (ngo5 dei6 hoi1 zi1 hung4 zau2 laa1.) | Let's open a bottle of red wine. | **A·differs** 不如開支紅酒啦。 (bat1 jyu4 hoi1 zi1 hung4 zau2 laa1.) / 開支紅酒吖？ (hoi1 zi1 hung4 zau2 aa1?)<br>**A2·differs** 不如開支紅酒啦。 (bat1 jyu4 hoi1 zi1 hung4 zau2 laa1) / 我哋開支紅酒飲吓啦。 (ngo5 dei6 hoi1 zi1 hung4 zau2 jam2 haa5 laa1) | Kept — A and A2 agree, but the purpose's "suggest" leads straight to 不如 (bat1 jyu4) "how about" — a connective, too. One signal. |
| D-S11 | new | 啲細路想飲熱朱古力。 (di1 sai3 lou6 soeng2 jam2 jit6 zyu1 gu1 lik1.) | The kids want hot chocolate. | **A2·differs** 啲小朋友想飲熱朱古力。 (di1 siu2 pang4 jau5 soeng2 jam2 jit6 zyu1 gu1 lik1) / 啲細路仔想飲熱朱古力。 (di1 sai3 lou6 zai2 soeng2 jam2 jit6 zyu1 gu1 lik1) | Kept — one signal. |

### Chat

| # | Who | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| D-C1 | Partner | 你飲咖啡定茶呀？ (nei5 jam2 gaa3 fe1 ding6 caa4 aa3?) | Coffee or tea? | **A2·differs** 你想飲咖啡定茶呀？ (nei5 soeng2 jam2 gaa3 fe1 ding6 caa4 aa3) / 你想飲茶定咖啡呀？ (nei5 soeng2 jam2 caa4 ding6 gaa3 fe1 aa3) | Kept — one signal. |
| D-C2 | You | 咖啡啦，加啲奶。 (gaa3 fe1 laa1, gaa1 di1 naai5.) | Coffee — with a bit of milk. | **A·differs** 咖啡，加少少奶。 (gaa3 fe1, gaa1 siu2 siu2 naai5.)<br>**A2·differs** 我要咖啡，加少少奶。 (ngo5 jiu3 gaa3 fe1, gaa1 siu2 siu2 naai5) / 我要杯咖啡，落少少奶。 (ngo5 jiu3 bui1 gaa3 fe1, lok6 siu2 siu2 naai5) | Kept — A and A2 agree, but the purpose's "a little" leads straight to 少少 (siu2 siu2). One signal. |
| D-C3 | Partner | 冇奶喇，得豆漿。 (mou5 naai5 laa3, dak1 dau6 zoeng1.) | We're out of milk — there's only soy milk. | **A·differs** 冇晒奶喇，得豆漿咋。 (mou5 saai3 naai5 laa3, dak1 dau6 zoeng1 zaa3.)<br>**A2·differs** 冇奶喇，淨係有豆漿。 (mou5 naai5 laa3, zing6 hai6 jau5 dau6 zoeng1) / 啲奶飲晒喇，而家得豆漿。 (di1 naai5 jam2 saai3 laa3, ji4 gaa1 dak1 dau6 zoeng1) | Kept — the signals make different points. |
| D-C4 | You | 咁我飲果汁啦。 (gam2 ngo5 jam2 gwo2 zap1 laa1.) | Then I'll have juice. | — | — |
| D-C5 | Partner | 啲細路想飲熱朱古力喎。 (di1 sai3 lou6 soeng2 jam2 jit6 zyu1 gu1 lik1 wo3.) | But the kids want hot chocolate. | **A·differs** 啲細路要飲熱朱古力㗎。 (di1 sai3 lou6 jiu3 jam2 jit6 zyu1 gu1 lik1 gaa3.)<br>**A2·differs** 啲小朋友想飲熱朱古力喎。 (di1 siu2 pang4 jau5 soeng2 jam2 jit6 zyu1 gu1 lik1 wo3) / 小朋友話想飲熱朱古力喎。 (siu2 pang4 jau5 waa6 soeng2 jam2 jit6 zyu1 gu1 lik1 wo3) | Kept — the signals make different points. |
| D-C6 | You | 我落街買奶啦。 (ngo5 lok6 gaai1 maai5 naai5 laa1.) | I'll pop downstairs and buy milk. | **A·differs** 我出去買奶。 (ngo5 ceot1 heoi3 maai5 naai5.) / 我落去買啲奶。 (ngo5 lok6 heoi3 maai5 di1 naai5.)<br>**A2·differs** 咁我出去買啲奶啦。 (gam2 ngo5 ceot1 heoi3 maai5 di1 naai5 laa1) / 咁我出去買盒奶先。 (gam2 ngo5 ceot1 heoi3 maai5 hap6 naai5 sin1) | Kept — A and A2 agree, but the purpose's "pop out" leads straight to 出去 (ceot1 heoi3). One signal. |


## Numbers

**Scene card — "Swapping numbers".** *Who:* You and a new colleague. *Where:* At work, on her first day. *The learner wants:* To swap phone numbers. *Hitch:* She hears your 7 as a 1. *Ending:* She rings you to check, and your phone rings. *Setting:* Work

*The chat it replaces was "Buying fruit at the market", 6 lines.*

**Changed at scoping — numbers-t1-s04.** The old line, 我兩歲。 (ngo5 loeng5 seoi3.) "I'm two years old", had none of the lesson's words — 兩 (loeng5) was not on the list then — and is not something a learner says of himself.

### Sentences

| # | Status | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| N-S1 | kept | 我有三個蘋果。 (ngo5 jau5 saam1 go3 ping4 gwo2.) | I have three apples. | — | — |
| N-S2 | kept | 呢度有十個人。 (ni1 dou6 jau5 sap6 go3 jan4.) | There are ten people here. | — | — |
| N-S3 | kept | 一加二係三。 (jat1 gaa1 ji6 hai6 saam1.) | One plus two is three. | **A·differs** 一加二等於三。 (jat1 gaa1 ji6 dang2 jyu1 saam1.) | Kept — an existing line; needs three signals. |
| N-S4 | rewritten | 佢今年九歲。 (keoi5 gam1 nin4 gau2 seoi3.) | He's nine this year. | **A·differs** 佢九歲。 (keoi5 gau2 seoi3.) | Kept — one signal. |
| N-S5 | kept | 佢有五個朋友。 (keoi5 jau5 ng5 go3 pang4 jau5.) | He has five friends. | — | — |
| N-S6 | new | 我屋企有四個人。 (ngo5 uk1 kei2 jau5 sei3 go3 jan4.) | There are four people in my family. | — | — |
| N-S7 | new | 而家七點。 (ji4 gaa1 cat1 dim2.) | It's seven o'clock. | — | — |
| N-S8 | new | 呢個八蚊。 (ni1 go3 baat3 man1.) | This one is eight dollars. | — | — |
| N-S9 | new | 我住六零八號房。 (ngo5 zyu6 luk6 ling4 baat3 hou6 fong2.) | I'm in room 608. | — | — |
| N-S10 | new | 我有兩個細路。 (ngo5 jau5 loeng5 go3 sai3 lou6.) | I have two kids. | **A2·differs** 我有兩個小朋友。 (ngo5 jau5 loeng5 go3 siu2 pang4 jau5) / 我有兩個小朋友仔。 (ngo5 jau5 loeng5 go3 siu2 pang4 jau5 zai2) | Kept — one signal. |

### Chat

| # | Who | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| N-C1 | Colleague | 你電話幾多號呀？ (nei5 din6 waa2 gei2 do1 hou6 aa3?) | What's your phone number? | **A2·differs** 可唔可以畀你個電話號碼我呀？ (ho2 m4 ho2 ji5 bei2 nei5 go3 din6 waa2 hou6 maa5 ngo5 aa3) / 你個電話號碼係幾多呀？ (nei5 go3 din6 waa2 hou6 maa5 hai6 gei2 do1 aa3) | Kept — one signal. |
| N-C2 | You | 九四六八，零七三二。 (gau2 sei3 luk6 baat3, ling4 cat1 saam1 ji6.) | 9468 0732. | — | — |
| N-C3 | Colleague | 係咪零一三二呀？ (hai6 mai6 ling4 jat1 saam1 ji6 aa3?) | Is that 0132? | **A·differs** 零一三二？ (ling4 jat1 saam1 ji6?)<br>**A2·differs** 後面嗰四個數字係零一三二，係咪呀？ (hau6 min6 go2 sei3 go3 sou3 zi6 hai6 ling4 jat1 saam1 ji6, hai6 mai6 aa3) / 你後面嗰四個數字係零一三二？ (nei5 hau6 min6 go2 sei3 go3 sou3 zi6 hai6 ling4 jat1 saam1 ji6) | Kept — the signals make different points. |
| N-C4 | You | 唔係，係零七三二。 (m4 hai6, hai6 ling4 cat1 saam1 ji6.) | No, it's 0732. | **A2·differs** 唔係呀，係零七三二。 (m4 hai6 aa3, hai6 ling4 cat1 saam1 ji6) / 係零七三二，唔係零一三二。 (hai6 ling4 cat1 saam1 ji6, m4 hai6 ling4 jat1 saam1 ji6) | Kept — one signal. |
| N-C5 | Colleague | 好，我打畀你試下。 (hou2, ngo5 daa2 bei2 nei5 si3 haa5.) | OK, I'll call you to check. | **A·differs** 我打俾你試吓。 (ngo5 daa2 bei2 nei5 si3 haa5.)<br>**A2·differs** 等我打畀你確認吓。 (dang2 ngo5 daa2 bei2 nei5 koek3 jing6 haa5) / 我打個電話畀你確認吓。 (ngo5 daa2 go3 din6 waa2 bei2 nei5 koek3 jing6 haa5) | Kept — the signals make different points. |
| N-C6 | You | 響喇，啱喇！ (hoeng2 laa3, ngaam1 laa3!) | It's ringing — that's right! | **A2·differs** 你打啱喇，我部電話響喇。 (nei5 daa2 ngaam1 laa3, ngo5 bou6 din6 waa2 hoeng2 laa3) / 係呀，冇錯，我部電話響緊。 (hai6 aa3, mou5 co3, ngo5 bou6 din6 waa2 hoeng2 gan2) | Kept — one signal. |


## Restaurant & Ordering

**Scene card — "Yum cha on a busy Sunday".** *Who:* You and a friend. *Where:* At a busy dim sum restaurant on a Sunday. *The learner wants:* To get your dim sum ordered. *Hitch:* The staff are so busy that nobody comes to take your order. *Ending:* You call out to order, the food arrives, and you eat until you are full. *Setting:* Everyday life

*The chat it replaces was "Lunch at a cha chaan teng", 6 lines.*

**Changed at scoping — restaurant-t1-s03.** The old line, 我好餓呀！ (ngo5 hou2 ngo6 aa3!) "I'm so hungry!", has none of the lesson's words. The new one keeps its shape and swaps in the lesson's 飽 (baau2) "full".

### Sentences

| # | Status | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| R-S1 | kept | 唔該，畀我個餐牌。 (m4 goi1, bei2 ngo5 go3 caan1 paai2.) | Excuse me, please give me the menu. | **A·differs** 唔該，俾個餐牌我。 (m4 goi1, bei2 go3 caan1 paai2 ngo5.)<br>**A2·differs** 唔該，畀份餐牌我。 (m4 goi1, bei2 fan6 caan1 paai2 ngo5) / 唔該，想睇吓餐牌。 (m4 goi1, soeng2 tai2 haa5 caan1 paai2) | Kept — an existing line. A and A2 make the same point (the person last, 畀份餐牌我 (bei2 fan6 caan1 paai2 ngo5)): two signals where three are needed. Its note is corrected (§8). |
| R-S2 | kept | 我想叫凍檸茶。 (ngo5 soeng2 giu3 dung3 ning4 caa4.) | I'd like to order iced lemon tea. | **A·differs** 我想要杯凍檸茶。 (ngo5 soeng2 jiu3 bui1 dung3 ning4 caa4.)<br>**A2·differs** 我要一杯凍檸茶。 (ngo5 jiu3 jat1 bui1 dung3 ning4 caa4) / 唔該，一杯凍檸茶。 (m4 goi1, jat1 bui1 dung3 ning4 caa4) | Kept — an existing line. A and A2 make the same point (要 (jiu3) for 叫 (giu3)): two signals where three are needed. |
| R-S3 | rewritten | 我好飽呀！ (ngo5 hou2 baau2 aa3!) | I'm so full! | **A·differs** 我食到好飽。 (ngo5 sik6 dou3 hou2 baau2.) / 好飽呀！ (hou2 baau2 aa3!)<br>**A2·differs** 我食到好飽呀。 (ngo5 sik6 dou3 hou2 baau2 aa3) / 我真係食到好飽。 (ngo5 zan1 hai6 sik6 dou3 hou2 baau2) | Kept — A and A2 agree, but the purpose's "eaten so much" leads straight to 食到 (sik6 dou3). One signal. |
| R-S4 | kept | 唔該，埋單。 (m4 goi1, maai4 daan1.) | Excuse me, the bill please. | — | — |
| R-S5 | kept | 呢個好食！ (ni1 go3 hou2 sik6!) | This is delicious! | **A·differs** 呢個好好食。 (ni1 go3 hou2 hou2 sik6.)<br>**A2·differs** 呢個好好食。 (ni1 go3 hou2 hou2 sik6) / 呢個真係好好食。 (ni1 go3 zan1 hai6 hou2 hou2 sik6) | Kept — an existing line. A and A2 make the same point (好好食 (hou2 hou2 sik6)): two signals where three are needed. |
| R-S6 | new | 唔該，我哋想落單。 (m4 goi1, ngo5 dei6 soeng2 lok6 daan1.) | Excuse me, we'd like to order. | — | — |
| R-S7 | new | 嗰個侍應好好人。 (go2 go3 si6 jing3 hou2 hou2 jan4.) | That waiter is really nice. | **A2·differs** 嗰個侍應真係好好人。 (go2 go3 si6 jing3 zan1 hai6 hou2 hou2 jan4) / 嗰個侍應好有禮貌。 (go2 go3 si6 jing3 hou2 jau5 lai5 maau6) | Kept — one signal. |
| R-S8 | new | 呢度嘅點心好好食。 (ni1 dou6 ge3 dim2 sam1 hou2 hou2 sik6.) | The dim sum here is really good. | **A·differs** 呢度啲點心好好食。 (ni1 dou6 di1 dim2 sam1 hou2 hou2 sik6.)<br>**A2·differs** 呢度啲點心真係好食。 (ni1 dou6 di1 dim2 sam1 zan1 hai6 hou2 sik6) / 呢間舖頭啲點心好好食。 (ni1 gaan1 pou3 tau2 di1 dim2 sam1 hou2 hou2 sik6) | **Changed** to 呢度啲點心好好食。 (ni1 dou6 di1 dim2 sam1 hou2 hou2 sik6.) — both wrote 啲 (di1) for 嘅 (ge3). Two signals. **This undoes a change the first round made the other way** (§4). |
| R-S9 | new | 唔該，要杯熱奶茶。 (m4 goi1, jiu3 bui1 jit6 naai5 caa4.) | A hot milk tea, please. | **A·differs** 唔該，熱奶茶。 (m4 goi1, jit6 naai5 caa4.) / 一杯熱奶茶，唔該。 (jat1 bui1 jit6 naai5 caa4, m4 goi1.)<br>**A2·differs** 唔該，一杯熱奶茶。 (m4 goi1, jat1 bui1 jit6 naai5 caa4) / 我要一杯熱奶茶。 (ngo5 jiu3 jat1 bui1 jit6 naai5 caa4) | **Changed** to 唔該，一杯熱奶茶。 (m4 goi1, jat1 bui1 jit6 naai5 caa4.) — both left out 要 (jiu3) "want". Two signals, same point. |
| R-S10 | new | 凍奶茶，少冰唔該。 (dung3 naai5 caa4, siu2 bing1 m4 goi1.) | Iced milk tea, less ice please. | **A·differs** 唔該，凍奶茶少冰。 (m4 goi1, dung3 naai5 caa4 siu2 bing1.)<br>**A2·differs** 唔該，一杯凍奶茶，少冰。 (m4 goi1, jat1 bui1 dung3 naai5 caa4, siu2 bing1) / 我要凍奶茶，少冰。 (ngo5 jiu3 dung3 naai5 caa4, siu2 bing1) | **Changed** to 唔該，凍奶茶少冰。 (m4 goi1, dung3 naai5 caa4 siu2 bing1.) — both put 唔該 (m4 goi1) first. Two signals, same point. |

### Chat

| # | Who | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| R-C1 | Friend | 你想食咩點心呀？ (nei5 soeng2 sik6 me1 dim2 sam1 aa3?) | Which dim sum do you fancy? | **A2·differs** 你想食啲咩點心呀？ (nei5 soeng2 sik6 di1 me1 dim2 sam1 aa3) / 你想叫啲咩點心呀？ (nei5 soeng2 giu3 di1 me1 dim2 sam1 aa3) | Kept — one signal. |
| R-C2 | You | 蝦餃同燒賣。 (haa1 gaau2 tung4 siu1 maai2.) | Har gow and siu mai. | **A2·differs** 我要蝦餃同燒賣。 (ngo5 jiu3 haa1 gaau2 tung4 siu1 maai6) / 我想食蝦餃同燒賣。 (ngo5 soeng2 sik6 haa1 gaau2 tung4 siu1 maai6) | Kept — one signal. |
| R-C3 | Friend | 啲侍應好忙，冇人嚟。 (di1 si6 jing3 hou2 mong4, mou5 jan4 lai4.) | The waiters are so busy — nobody's coming. | **A·differs** 佢哋太忙喇，冇人過嚟。 (keoi5 dei6 taai3 mong4 laa3, mou5 jan4 gwo3 lei4.)<br>**A2·differs** 啲侍應好忙，冇人過嚟。 (di1 si6 jing3 hou2 mong4, mou5 jan4 gwo3 lai4) / 啲職員太忙喇，冇人理我哋。 (di1 zik1 jyun4 taai3 mong4 laa3, mou5 jan4 lei5 ngo5 dei6) | Kept — A and A2 agree, but the purpose's "coming over" leads straight to 過嚟 (gwo3 lai4). One signal. |
| R-C4 | You | 唔該！我哋落單呀！ (m4 goi1! ngo5 dei6 lok6 daan1 aa3!) | Excuse me! We'd like to order! | **A·differs** 唔該，落單！ (m4 goi1, lok6 daan1!)<br>**A2·differs** 唔該，我哋想落單呀！ (m4 goi1, ngo5 dei6 soeng2 lok6 daan1 aa3) / 侍應，唔該過嚟落單呀！ (si6 jing3, m4 goi1 gwo3 lai4 lok6 daan1 aa3) | Kept — the signals make different points. |
| R-C5 | Friend | 啲蝦餃好好食呀！ (di1 haa1 gaau2 hou2 hou2 sik6 aa3!) | The har gow are delicious! | **A2·differs** 啲蝦餃真係好好食！ (di1 haa1 gaau2 zan1 hai6 hou2 hou2 sik6) / 呢啲蝦餃真係好食！ (ni1 di1 haa1 gaau2 zan1 hai6 hou2 sik6) | **Replaced** by the chat fix — pass C answered "no" to its first chat question (§4). |
| R-C6 | You | 係呀，我食飽喇。 (hai6 aa3, ngo5 sik6 baau2 laa3.) | Yes — I'm full now. | **A·differs** 係呀，我好飽喇。 (hai6 aa3, ngo5 hou2 baau2 laa3.)<br>**A2·differs** 係呀，我都食飽喇。 (hai6 aa3, ngo5 dou1 sik6 baau2 laa3) / 係呀，我已經好飽喇。 (hai6 aa3, ngo5 ji5 ging1 hou2 baau2 laa3) | **Replaced** by the chat fix — pass C answered "no" to its first chat question (§4). |
| R-C7 | Friend | 咁埋單啦。 (gam2 maai4 daan1 laa1.) | Let's get the bill, then. | **A·differs** 埋單啦。 (maai4 daan1 laa1.) / 不如埋單啦。 (bat1 jyu4 maai4 daan1 laa1.)<br>**A2·differs** 不如我哋埋單啦。 (bat1 jyu4 ngo5 dei6 maai4 daan1 laa1) / 我哋係咪應該埋單喇？ (ngo5 dei6 hai6 mai6 jing1 goi1 maai4 daan1 laa3) | **Replaced** by the chat fix — pass C answered "no" to its first chat question (§4). |
| R-C8 | You | 今次我請。 (gam1 ci3 ngo5 ceng2.) | My treat this time. | **A2·differs** 今次我埋單啦。 (gam1 ci3 ngo5 maai4 daan1 laa1) / 今次由我畀錢啦。 (gam1 ci3 jau4 ngo5 bei2 cin2 laa1) | **Replaced** by the chat fix — pass C answered "no" to its first chat question (§4). |

*Lines 5 to 8 of this chat were replaced after the review, and the new ones reviewed in a round of their own: §4.*


## Tourist Attractions

**Scene card — "No photos inside".** *Who:* You and a friend visiting Hong Kong, whom you are showing round. *Where:* Outside a museum on a Saturday morning. *The learner wants:* To get your friend into the museum without a long wait. *Hitch:* Photos are not allowed inside, and your friend wanted pictures. *Ending:* You will buy souvenirs on the way out instead. *Setting:* Travel

*The chat it replaces was "Buying tickets at a tourist spot", 6 lines.*

### Sentences

| # | Status | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| T-S1 | kept | 呢個景點幾時開？ (ni1 go3 ging2 dim2 gei2 si4 hoi1?) | When does this attraction open? | **A·differs** 呢個景點幾點開門？ (ni1 go3 ging2 dim2 gei2 dim2 hoi1 mun4?)<br>**A2·differs** 呢個景點幾點開門呀？ (ni1 go3 ging2 dim2 gei2 dim2 hoi1 mun4 aa3) / 呢個景點幾時開放呀？ (ni1 go3 ging2 dim2 gei2 si4 hoi1 fong3 aa3)<br>**B·W** 幾時開 (gei2 si4 hoi1) could mean what time or what day; 景點 (ging2 dim2) "slightly formal but common". | Kept — an existing line. A and A2 make the same point (幾點開門 (gei2 dim2 hoi1 mun4) for 幾時開 (gei2 si4 hoi1)): two signals where three are needed. |
| T-S2 | kept | 一張門票幾錢？ (jat1 zoeng1 mun4 piu3 gei2 cin2?) | How much is one ticket? | **A·differs** 一張門票幾多錢？ (jat1 zoeng1 mun4 piu3 gei2 do1 cin2?)<br>**A2·differs** 一張門票幾多錢？ (jat1 zoeng1 mun4 piu3 gei2 do1 cin2) / 門票一張幾多錢？ (mun4 piu3 jat1 zoeng1 gei2 do1 cin2) | Kept — an existing line. A and A2 make the same point (幾多錢 (gei2 do1 cin2) for 幾錢 (gei2 cin2)): two signals where three are needed. |
| T-S3 | kept | 我哋去拍照啦！ (ngo5 dei6 heoi3 paak3 ziu3 laa1!) | Let's go take photos! | **A2·differs** 不如去影吓相啦。 (bat1 jyu4 heoi3 jing2 haa5 soeng2 laa1) / 不如去拍吓照啦。 (bat1 jyu4 heoi3 paak3 haa5 ziu3 laa1) | Kept — an existing line; needs three signals. |
| T-S4 | kept | 要排幾耐隊？ (jiu3 paai4 gei2 noi6 deoi2?) | How long is the queue? | — | — |
| T-S5 | kept | 你有冇地圖？ (nei5 jau5 mou5 dei6 tou4?) | Do you have a map? | **A·differs** 有冇地圖？ (jau5 mou5 dei6 tou4?)<br>**A2·differs** 請問有冇地圖呀？ (cing2 man6 jau5 mou5 dei6 tou4 aa3) / 唔該，有冇地圖可以攞？ (m4 goi1, jau5 mou5 dei6 tou4 ho2 ji5 lo2) | Kept — an existing line. A and A2 make the same point (dropping 你 (nei5)): two signals where three are needed. |
| T-S6 | new | 博物館幾點開門呀？ (bok3 mat6 gun2 gei2 dim2 hoi1 mun4 aa3?) | What time does the museum open? | — | — |
| T-S7 | new | 呢度今日唔開放。 (ni1 dou6 gam1 jat6 m4 hoi1 fong3.) | It's not open to visitors today. | **B·W** 開放 (hoi1 fong3) "a bit formal, signage-like; speech often just 唔開 (m4 hoi1)". | Kept — one signal. |
| T-S8 | new | 入場要排隊。 (jap6 coeng4 jiu3 paai4 deoi2.) | You have to queue to get in. | **A·differs** 要排隊入場。 (jiu3 paai4 deoi2 jap6 coeng4.)<br>**B·W** "Reads a little like a sign, though acceptable in speech." | Kept — the signals make different points. |
| T-S9 | new | 我想買啲紀念品。 (ngo5 soeng2 maai5 di1 gei2 nim6 ban2.) | I'd like to buy some souvenirs. | — | — |
| T-S10 | new | 導遊幾點到？ (dou6 jau4 gei2 dim2 dou3?) | What time does the guide arrive? | — | — |

### Chat

| # | Who | Line | English | Flags | What was done |
|---|---|---|---|---|---|
| T-C1 | Friend | 嘩，咁多人排隊！ (waa3, gam3 do1 jan4 paai4 deoi2!) | Wow, so many people queuing! | — | — |
| T-C2 | You | 唔怕，我網上買咗門票。 (m4 paa3, ngo5 mong5 soeng6 maai5 zo2 mun4 piu3.) | Don't worry — I bought tickets online. | **A·differs** 唔使驚，我喺網上買咗門票。 (m4 sai2 geng1, ngo5 hai2 mong5 soeng6 maai5 zo2 mun4 piu3.)<br>**A2·differs** 唔使擔心，我哋已經上網買咗門票。 (m4 sai2 daam1 sam1, ngo5 dei6 ji5 ging1 soeng5 mong5 maai5 zo2 mun4 piu3) / 我哋之前已經上網買咗門票喇。 (ngo5 dei6 zi1 cin4 ji5 ging1 soeng5 mong5 maai5 zo2 mun4 piu3 laa3) | **Changed** to 唔使驚，我網上買咗門票。 (m4 sai2 geng1, ngo5 mong5 soeng6 maai5 zo2 mun4 piu3.) — both replaced 唔怕 (m4 paa3), with 唔使驚 (m4 sai2 geng1) and 唔使擔心 (m4 sai2 daam1 sam1). Two signals, same point; the shorter is taken. |
| T-C3 | Friend | 咁可以直接入場啦！ (gam2 ho2 ji5 zik6 zip3 jap6 coeng4 laa1!) | So we can go straight in! | **A·differs** 咁我哋可以直接入場。 (gam2 ngo5 dei6 ho2 ji5 zik6 zip3 jap6 coeng4.) / 咁我哋直入得喇。 (gam2 ngo5 dei6 zik6 jap6 dak1 laa3.)<br>**A2·differs** 咁我哋可以直接入場喇。 (gam2 ngo5 dei6 ho2 ji5 zik6 zip3 jap6 coeng4 laa3) / 咁就唔使排隊，可以直接入去喇。 (gam2 zau6 m4 sai2 paai4 deoi2, ho2 ji5 zik6 zip3 jap6 heoi3 laa3) | **Changed** to 咁我哋可以直接入場啦！ (gam2 ngo5 dei6 ho2 ji5 zik6 zip3 jap6 coeng4 laa1!) — both added 我哋 (ngo5 dei6) "we". Two signals, same point. |
| T-C4 | You | 入面唔可以拍照喎。 (jap6 min6 m4 ho2 ji5 paak3 ziu3 wo3.) | You can't take photos inside, you know. | **A·differs** 你睇，入面唔准拍照。 (nei5 tai2, jap6 min6 m4 zeon2 paak3 ziu3.)<br>**A2·differs** 你睇，個牌寫住入面唔准拍照。 (nei5 tai2, go2 paai4 se2 zyu6 jap6 min6 m4 zeon2 paak3 ziu3) / 你睇吓，入面唔可以影相。 (nei5 tai2 haa5, jap6 min6 m4 ho2 ji5 jing2 soeng2) | Kept — A and A2 agree, but the purpose's "point out a sign" leads straight to 你睇 (nei5 tai2) "look" and sign wording, 唔准 (m4 zeon2). One signal. |
| T-C5 | Friend | 吓？咁點算呀？ (haa2? gam2 dim2 syun3 aa3?) | What? So what do we do? | **A·differs** 唉，咁點算呀？ (aai1, gam2 dim2 syun3 aa3?)<br>**A2·differs** 吓？咁而家點算好呀？ (haa5, gam2 ji4 gaa1 dim2 syun3 hou2 aa3) / 咁我哋而家可以做啲咩呀？ (gam2 ngo5 dei6 ji4 gaa1 ho2 ji5 zou6 di1 me1 aa3) | Kept — the signals make different points. |
| T-C6 | You | 出嚟先買啲紀念品啦。 (ceot1 lai4 sin1 maai5 di1 gei2 nim6 ban2 laa1.) | Let's buy some souvenirs when we come out. | **A·differs** 出嚟嗰陣買啲紀念品啦。 (ceot1 lei4 go2 zan6 maai5 di1 gei2 nim6 ban2 laa1.)<br>**A2·differs** 不如出嚟嗰陣買啲紀念品啦。 (bat1 jyu4 ceot1 lai4 go2 zan6 maai5 di1 gei2 nim6 ban2 laa1) / 我哋參觀完出嚟先買紀念品啦。 (ngo5 dei6 caam1 gun1 jyun4 ceot1 lai4 sin1 maai5 gei2 nim6 ban2 laa1)<br>**B·ambiguity** 先 (sin1) "then, only after" could momentarily read as "first". | Kept — A and A2 agree, but the purpose's "when" leads straight to 嗰陣 (go2 zan6) "when". One signal. Pass B's note on 先 (sin1) is an ambiguity note. |

