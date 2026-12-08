# Retrofit batch 8 — review document

*Asking Questions, Sentence Particles, Verb Tense — tier 1. Run by
`CONTENT_PLAYBOOK.md` against v178. Drafted and settled 2026-12-07. The first
grammar lessons, and so the first batch run as three (William, 2026-12-07):
Modal Verbs and Comparisons follow as batch 8b. The first batch with purposes
written from the Cantonese, on trial.*

> **Status: APPROVED by William, 2026-12-08 — released at v179.** All four
> passes ran: A, B and C by fresh Claude sessions, each given only its own
> packet; A2 by William on **ChatGPT, free tier**, saved beside this file as
> `2026-12-07-batch-8-pass-a2-chatgpt.txt`. Flags were settled once, by §4 of
> the playbook: **three new chat lines changed on two signals**, all in Asking
> Questions. **William's three rulings** (§5) changed four more lines and one
> word: Particles 5, Tense chat 6 and 8, and 啱啱 (ngaam1 ngaam1) for 剛剛 (gong1
> gong1) in the Tense word list, Tense 9 and Tense chat 2.

---

## 1. What changes in the three lessons

| | Asking Questions | Sentence Particles | Verb Tense |
|---|---|---|---|
| Words | 10 | 10 | 10 |
| Sentences before → after | 5 → 10 | 5 → 10 | 5 → 10 |
| Kept as they were | 4 | 5 | 5 |
| Changed — at scoping, by the author | 1 (sentence 5) | 0 | 0 |
| Changed — on review | 0 | 1 (sentence 5, William's ruling) | 1 (sentence 9, William's ruling) |
| New | 5 | 5 | 5 |
| Chat | Rebuilt, 6 → 8 lines; 3 lines changed on review | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines; 3 lines changed on William's rulings |
| Lesson words in a sentence, before → after | 5 → 10 | 5 → 10 | 5 → 10 |
| Lesson words in the chat, counted by eye | 5, needs 5 | 9, needs 5 | 8, needs 5 |
| Lesson rules | Meets all | Meets all | Meets all |

**15 new sentences, 2 existing ones changed, three chats rebuilt — 24 chat
lines.** Sentence IDs 475 → 490. **One word changed:** Tense's 剛剛 (gong1
gong1) becomes 啱啱 (ngaam1 ngaam1), keeping its ID `tense-009` (§5).

**The scenes.** Your son is an hour late home and not answering his phone; a
friend's first visit to your new flat, big and cheap but a long way out;
meeting a friend at airport arrivals while she waits for her luggage. The old
chats were meeting a stranger (with the Latin names David and Sarah, which Say
it back misreads), a flatmate choosing a film, and catching up over lunch. None
had a hitch. **No chat has a personal name.**

**Changed by the author at scoping, before review.**
- **Questions 5** was 你叫咩名？ (nei5 giu3 me1 meng2?), with none of the
  lesson's words (the one IN_PROGRESS named), and Useful Phrases now teaches the
  same question. It becomes 呢個係乜嘢？ (ni1 go3 hai6 mat1 je5?) "What's this?",
  carrying 乜嘢 (mat1 je5), the word the old note was explaining.

**Word use, confirmed by eye — `content-report.js` counts by substring.**
- **邊 (bin1) "which"** is genuinely used only in Questions 10, 邊架巴士
  (bin1 gaa3 baa1 si2), and chat 6, 邊間戲院 (bin1 gaan1 hei3 jyun2). The
  report's other hits are inside 邊個 (bin1 go3) and 邊度 (bin1 dou6).
- **呢 (ne1), the particle**, is in Questions 9 and chat 1. The report also
  counts 呢個 (ni1 go3) "this" in sentence 5, which is not the particle.
- **Every Particles line was checked for the particle's job, not its
  presence.** All ten words are used as the particle the lesson teaches; 咩
  (me1) in sentence 5 and chat 4 is the surprised-question particle, not "what".
- **Verb Tense:** 會 (wui5) in chat 6 is 唔會 (m4 wui5) "it won't" — a genuine
  use. 過 (gwo3) is in sentence 3 only.
- So the chats carry 5 (Questions: 呢, 幾時, 邊度, 邊, 點解), 9 (Particles) and
  8 (Tense) genuine lesson words. The report's figures happen to match.

**Caught before review.**
- **The reading list.** 60 words in 54 purposes, 1.1 a line. Every listed word
  was read against the line's Cantonese. One was a real leak, caught by the
  watch-list: Particles 1's "tell *everyone*" for 食飯喇！ (sik6 faan6 laa3!),
  which has no 大家 (daai6 gaa1). Four more watch-list purposes were reworded
  ("come back", "have to", "has to"). Four were cleared: "when" in two 幾時
  (gei2 si4) questions, and "already" in two lines whose lesson word is 已經
  (ji5 ging1) — in a grammar lesson the purpose has to carry the lesson word's
  meaning. Questions' card said "walks in the door", which no line says; it now
  ends "He's back."
- **Every number is in full** — 九點 (gau2 dim2), 十點 (sap6 dim2), 十蚊 (sap6
  man1), 八千蚊 (baat3 cin1 man1). The ASR harness's corpus sweep passes.
- **Every chat question has a final particle.**
- **The standing checks:** all twelve, run on the settled draft. Eleven exit 0;
  `dup-css.js` exits 1 on its four known rule-splits (Check B structural 142,
  unchanged). `content-report --check` and `build-char-jyutping --check` pass.
  `char-jyutping.json` gains 梗 (gang2) and 鏡 (geng2); no reading changes.

## 2. What the AI review picked up

| Pass | What came back | What it changed |
|---|---|---|
| **A — Say it yourself** | Differs from the draft on 15 of the 51 lines it shares with A2; 2 filler only. Of the three S2 lines A2 lacks, it agrees on two, and adds 我哋 (ngo5 dei6) and 呀 (aa3) to Questions 2. Adds 呀 (aa3) to every bare question sentence | Its point taken on 3 lines, each with A2 |
| **A2 — ChatGPT** | **51 of 54 lines**: each lesson's sentence 2 is missing, and no line has a second version — both probably lost when its tables were copied. Differs on 27; 6 filler only; two versions over 12 characters. Leaves most questions bare, dropping particles the draft had | Its point taken on 3 lines, each with A |
| **B — What does it say** | **No meaning flag, no prompt flag**: every translation matches its line's English, and for every learner line the English is a fair Recall prompt. Nine notes: 嗎 (maa3) as written-style (twice), 剛剛 (gong1 gong1) as written-style (twice), 邊架巴士 (bin1 gaa3 baa1 si2) as which vehicle rather than which route, and four ambiguities | None alone. A third signal on 剛剛 (gong1 gong1), which a native ruling outranks |
| **C — Rubric read** | **One flag:** Particles 5, 你係咩？ (nei5 hai6 me1?) (E — alone, it reads as "what are you?"). **Every chat question answered cleanly** — every reply follows, every card's goal, hitch and ending are there, and no lesson word is there only to be there | Nothing on its own — §5 lists Particles 5 for William |

**Particles, by hand.** `compare.py` sets a final particle aside before it
compares, and the filler rule does the same — but in Sentence Particles the
particle *is* the lesson word. So every Particles line was compared by hand
for the particle each pass chose. **No two passes chose the same different
particle on any line.** A2 put 㗎 (gaa3) for 喎 (wo3) in sentence 4, 啦 (laa1)
for 吖 (aa1) in sentence 10 and 呀 (aa3) for 喇 (laa3) in chat 8, and dropped
the particle from chats 4, 5 and 6; A put 㗎 (gaa3) in chat 4 and added it to
chat 7. One signal each, never the same point twice.

**A and A2 both differed from the draft on 14 lines.** Read one by one:

| Outcome | Lines |
|---|---|
| **Changed** — same point, two signals | 3 — Questions chat 2, 3 and 6 |
| **Kept — my purpose led them there** | 6 — "where" (Questions 9), "take" (Questions 10), "your son" and "where" (Questions chat 1), "worry" (Questions chat 8), "true" (Particles chat 4), "coming out" (Tense chat 6) |
| **Kept — the scene card led them there** | 1 — "on her way out" (Tense chat 8) |
| **Kept — the shared point is filler** | 2 — Questions 3, Tense chat 7 |
| **Kept — filler shared; pass C's meaning flag alone** | 1 — Particles 5 |
| **Kept — existing line, two signals where three are needed** | 1 — Tense 4 |

**Purpose-led agreements: 7** — six purposes and one scene card. **Batch 4
had 12, batch 5 had 15, batch 6 had 9, batch 7 had 11.** The count fell, but
the batch is smaller: 7 in 54 lines is 13%, the same share as batch 7's 11 in
84. §6 has what kind of word led them this time, and what the trial stopped.

## 3. Settling, line by line

The full record is in the lesson sections at the end: **3 lines changed on
review, all new chat lines in Asking Questions; 51 of 54 stay.** Every changed
line is listed with what it was.

**Questions chat — 返嚟 (faan1 lai4) twice, and 去咗 (heoi3 zo2).** Both
models said "come back" as 返嚟 (faan1 lai4), not bare 返 (faan1), in chat 2 and
chat 3 — the purposes said "be back" and "isn't back", which point at neither.
In chat 6 both had the son *gone* to a film — A's 去咗 (heoi3 zo2), A2's 去
(heoi3) — where the draft's 睇戲 (tai2 hei3) was a bare "seeing a film". Both
their versions ran to 15 and 16 characters, over tier 1's flag line, so the point
is taken inside it: 去咗睇戲，唔知邊間戲院。 (heoi3 zo2 tai2 hei3, m4 zi1 bin1
gaan1 hei3 jyun2.), 10 characters. Their added 佢 (keoi5) and 我 (ngo5) are
filler and are not taken.

## 4. The filler rule and the bare-question exception

The filler rule stopped **four** agreements: a pronoun twice (Questions 3,
Particles 5), a dropped 呀 (aa3) on a statement (Tense chat 4), and 好呀 (hou2
aa3) with 啦 (laa1) for 呀 (aa3) (Tense chat 7). Three are cosmetic. **The
fourth, Particles 5, is not**: pass C gives a meaning reason for the same
change, so it goes to William (§5).

**The bare-question exception came up on no line.** Pass A added 呀 (aa3) to
eight bare questions, all sentences; A2 added it to none, and this time left
most questions bare, including chat lines where the draft had a particle. One
signal each. The rule from batch 7 — a chat question gets a final particle —
was applied in drafting, and no chat question drew the point.

## 5. For William — and what he ruled (2026-12-08)

**Approved, with three rulings:**
- **Point 2 — yes:** Particles 5 becomes 係咩？ (hai6 me1?) "Really?". Its note
  now explains 咩 (me1) on 係咩 (hai6 me1).
- **Point 3 — take them:** Tense chat 6 is 唔會，啲行李已經出緊嚟。 (m4 wui5, di1
  hang4 lei5 ji5 ging1 ceot1 gan2 lai4.), chat 8 搵到喇！我出緊嚟。 (wan2 dou2
  laa3! ngo5 ceot1 gan2 lai4.) "Found it! I'm coming out."
- **Point 4 — use 啱啱 (ngaam1 ngaam1), "even though it's a coin flip":** the
  word itself changes, not just the two lines. `tense-009` keeps its ID; its
  three drill entries in the dormant `patterns.json` follow it, because
  `validate.js` holds every drill item to its word. Tense 9 is 我啱啱到。 (ngo5
  ngaam1 ngaam1 dou3.), with a note that names 剛剛 (gong1 gong1) as the written
  form; chat 2 is 到咗喇，我啱啱落機。 (dou3 zo2 laa3, ngo5 ngaam1 ngaam1 lok6
  gei1.). On the playbook's house list under *Set by William*.
  `char-jyutping.json` drops 剛 (gong1), which nothing else used.
  `tools/asr-testset.json` still has 剛剛 (gong1 gong1) and is left alone: it is
  the closed tone probe's frozen input, as at v157.

*What was put to him:*

1. **Approve the batch** — the three changes in §3.
2. **Particles 5, 你係咩？ (nei5 hai6 me1?) "Are you really?" — kept by rule,
   with a case for changing it.** Pass C: alone, it reads as "what are you?",
   with 咩 (me1) as "what" — and Asking Questions, the lesson before it on the
   path, teaches 咩 (me1) as exactly that. A and A2 both wrote 係咩？ (hai6
   me1?), the everyday "really?", but dropping a pronoun is filler, so theirs do
   not count; pass B read the draft as intended. One signal on an existing line.
   **My view: change it to 係咩？ (hai6 me1?) "Really?"** — the stock phrase,
   with no misreading, and chat 4 opens with it. One clip.
3. **Tense chat 6 and 8 — both models wrote 出(緊)嚟 (ceot1 (gan2) lai4)
   "coming out", and the rule kept the draft only because my wording led
   them.** Chat 6's purpose said "coming out", and the card's ending "on her way
   out". The draft's 出緊 (ceot1 gan2) and 嚟緊 (lai4 gan2) are clipped beside
   出緊嚟 (ceot1 gan2 lai4); in chat 8 it answers chat 7's 快啲出嚟 (faai3 di1
   ceot1 lai4) "come out quick", so 出緊嚟 also follows from the line before.
   If you want them: 唔會，啲行李已經出緊嚟。 (m4 wui5, di1 hang4 lei5 ji5 ging1
   ceot1 gan2 lai4.) and 搵到喇！我出緊嚟。 (wan2 dou2 laa3! ngo5 ceot1 gan2
   lai4.) — A's own versions, both keeping 緊 (gan2). New lines, so no extra
   audio.
4. **剛剛 (gong1 gong1) "just now" — three signals for 啱啱 (ngaam1 ngaam1),
   held by the native speaker's ruling.** A, A2 and pass B all say speech uses
   啱啱 (ngaam1 ngaam1) (Tense 9 and chat 2), and the spoken corpus has it 40
   times to 0. The 2026-11-13 audit's speaker marked the pair "both fine", which
   outranks any number of signals, so both lines stay. Swapping the lesson word
   would be a word-list decision, not a correction; it goes to BACKLOG unless you
   say otherwise.
5. **Readings, for your ear when you QA:** new to the app are 梗係 (gang2 hai6),
   眼鏡 (ngaan5 geng2), 嘩 (waa1) — A2 wrote waa3 — 租金 (zou1 gam1), 落機 (lok6
   gei1) and 戲院 (hei3 jyun2); 英文 (jing1 man2) keeps man2 (A2 wrote man4).
   A2's jyutping is never a signal.
6. **Not this batch:** Modal Verbs 3 and Sports 7 are the same sentence,
   我唔識游水。 (ngo5 m4 sik1 jau4 seoi2.) — batch 7 added the Sports copy.
   Settled in batch 8b with Modal Verbs.

## 6. What this run says about the playbook

- **The Cantonese-first trial worked on its own target.** Five lines' English
  carries one of the trial's words that their Cantonese leaves implied:
  "really" (Particles 5, chat 4), "now" (Particles chat 8, Tense 2), and "but"
  (Questions chat 6, whose English I wrote without it). On four, the purpose
  left the word out, and **neither model put it in** — three with both passes,
  Tense 2 with pass A alone (A2 has no line for it). On the fifth, Particles
  chat 4, I put "true" in place of "really", and both models wrote 真 (zan1)
  "for real": the synonym showed on the reading list and I passed it, batch 6's
  failure again. **So none of the seven led agreements was a trial word as
  such** — against nine of batch 7's eleven.
- **The leak moved to content words.** Five of the seven are words the line's
  English has, each with a Cantonese word of its own that is not the line's:
  "worry" for 驚 (geng1) (both wrote 擔心 (daam1 sam1)), "take" for 坐 (co5) (both
  wrote 搭 (daap3)), "your son" for 阿仔 (aa3 zai2) (both wrote 個仔 (go3 zai2)),
  "coming out" for 出緊 (ceot1 gan2), and the card's "out". The other two are
  "where" in 呢 (ne1) questions, where the lesson word *means* "where is it?"
  and the purpose cannot avoid saying so. **Proposal:** carry the trial's rule
  to content words — where the line does not use the English word's ordinary
  translation, describe what the line does instead ("she reassures you", "ask
  after the boy"). It is the same rule: say what the Cantonese says.
- **Grammar lessons break the matching rule.** `compare.py`'s set-aside of
  final particles, and the filler rule's, treat the Particles lesson's words
  as noise. They were compared by hand here (§2) and nothing turned on it, but
  batch 8b's Comparisons teaches 啲 (di1), which is on the filler list, and
  Questions teaches 呢 (ne1), which the matcher strips. **Proposal:** let
  `compare.py` keep a lesson's own words out of the set-aside and filler lists
  for that lesson.
- **A2's reply lost three lines and every second version.** It arrived as
  three tables with each lesson's sentence 2 missing, and an empty column where
  second versions go — probably the table's first row taken as its header in
  the copy. `compare.py` stopped on the missing ids, as built; it was run on the
  51 lines present, and no outcome could turn on the three. Worth asking
  ChatGPT for plain lines, not a table, in the A2 prompt's format section.
- **Particles' chat is the right shape for the lesson.** Nine of ten words in
  eight lines would be stuffing anywhere else; here every line ends in a
  particle because that is how speech ends, and pass C said no word was there
  only to be there.

## 7. At release

`sw.js` to v179; `AUDIO_CACHE` to `cantonese-audio-v12`, because Questions 5,
Particles 5 and the word `tense-009` are regenerated under their old names.
**One audio run, before committing:**

```
node tools/generate-audio.js --force=topic-questions-r1,topic-particles-r1,topic-tense-r1,questions-t1-s05,particles-t1-s05,tense-009
```

42 clips: 24 chat lines, 15 new sentences, 2 changed ones (Questions 5,
Particles 5) and 1 word (啱啱 (ngaam1 ngaam1)). After the push,
`audio_release_check.py --base d41e614` (the last commit before v179).

Files: `data/topics/questions.json`, `particles.json`, `tense.json`;
`data/patterns.json` (three drill entries for `tense-009`);
`data/char-jyutping.json` (adds 梗 (gang2) and 鏡 (geng2), drops 剛 (gong1); no
reading changes);
`tools/content-report.js` (the three leave `RETROFIT_PENDING`); `sw.js`;
`docs/STATUS.md`, `IN_PROGRESS.md`, `BACKLOG.md`, `CONTENT.md`,
`CONTENT_PLAYBOOK.md`; this file, the draft, the A2 prompt and reply, and the
log.

---

## Asking Questions

*Scene:* You and your wife. At home, at ten o'clock at night. Wants: To find out where your son is. Hitch: He said he'd be back at nine, and he isn't answering his phone. Ends: He's back. *Setting:* Home and family.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 你係邊個？ (nei5 hai6 bin1 go3?) | Who are you? | Stays: A adds 呀 (aa3) to a bare question — one signal; A2's 佢哋 (keoi5 dei6) is filler. |
| 2 · kept | 幾時走？ (gei2 si4 zau2?) | When are we leaving? | Stays: A adds 我哋 (ngo5 dei6), filler, and 呀 (aa3) — one signal; no A2 line. Pass B: the subject is unsaid — ambiguity, recorded. |
| 3 · kept | 點解唔嚟？ (dim2 gaai2 m4 lai4?) | Why aren't you coming? | Stays: A and A2 share only an added pronoun, filler; A's 呀 (aa3) — one signal. Pass B: could be "why didn't you come" — ambiguity, recorded. |
| 4 · kept | 你住喺邊度？ (nei5 zyu6 hai2 bin1 dou6?) | Where do you live? | Stays: one signal (A's 呀 (aa3)). |
| 5 · rewritten | 呢個係乜嘢？ (ni1 go3 hai6 mat1 je5?) | What's this? | Author's rewrite at scoping: the old line had no lesson word and repeats Useful Phrases. Review: A2 agrees; A's 呀 (aa3) — one signal. Was 你叫咩名？ (nei5 giu3 me1 meng2?) |
| 6 · new | 點樣去機場？ (dim2 joeng2 heoi3 gei1 coeng4?) | How do I get to the airport? | Agrees. A's 呀 (aa3) — one signal. |
| 7 · new | 幾多錢？ (gei2 do1 cin2?) | How much is it? | Stays: A adds 呀 (aa3), A2 adds 呢個 (ni1 go3) — different points, one signal each. |
| 8 · new | 你係香港人嗎？ (nei5 hai6 hoeng1 gong2 jan4 maa3?) | Are you from Hong Kong? | Agrees (A's second version, A2). Pass B calls 嗎 (maa3) written-style — a question ending in 嗎 (maa3) is on the house list as fine. |
| 9 · new | 我部電話呢？ (ngo5 bou6 din6 waa2 ne1?) | Where's my phone? | Stays: A and A2 both wrote 喺邊度 (hai2 bin1 dou6), which drops the lesson word 呢 (ne1) — and the purpose's "where" leads there. |
| 10 · new | 你坐邊架巴士？ (nei5 co5 bin1 gaa3 baa1 si2?) | Which bus do you take? | Stays: A and A2 both wrote 搭 (daap3) for 坐 (co5) — led by the purpose's "take": one signal; both verbs are everyday. Pass B and A's second version ask by number, 幾號巴士 (gei2 hou6 baa1 si2), which drops 邊 (bin1). |

### Chat — Not home yet

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 阿仔呢？ (aa3 zai2 ne1?) | Where's our son? | Stays: A and A2 both wrote 個仔 (go3 zai2) and 喺邊度 (hai2 bin1 dou6) — led by the purpose's "your son" and "where", and 喺邊度 (hai2 bin1 dou6) drops the lesson word: one signal. |
| 2 · Wife | 仲未返嚟呀。 (zung6 mei6 faan1 lai4 aa3.) | He's still not back. | **Changed:** 返嚟 (faan1 lai4) — A and A2. Their 佢 (keoi5) is filler, not taken. Was 仲未返呀。 (zung6 mei6 faan1 aa3.) |
| 3 · You | 佢話幾時返嚟呀？ (keoi5 waa6 gei2 si4 faan1 lai4 aa3?) | When did he say he'd be back? | **Changed:** 返嚟 (faan1 lai4) — A and A2. Was 佢話幾時返呀？ (keoi5 waa6 gei2 si4 faan1 aa3?) |
| 4 · Wife | 佢話九點。 (keoi5 waa6 gau2 dim2.) | He said nine. | Agrees (A). A2 adds 返嚟 (faan1 lai4) — one signal. |
| 5 · You | 而家十點喇！佢喺邊度呀？ (ji4 gaa1 sap6 dim2 laa3! keoi5 hai2 bin1 dou6 aa3?) | It's ten now! Where is he? | Agrees. |
| 6 · Wife | 去咗睇戲，唔知邊間戲院。 (heoi3 zo2 tai2 hei3, m4 zi1 bin1 gaan1 hei3 jyun2.) | He's gone to a film — I don't know which cinema. | **Changed:** 去咗 (heoi3 zo2) "has gone" — A's 去咗 (heoi3 zo2) and A2's 去 (heoi3), one point. Both versions were over 12 characters; taken inside the limit, without their pronouns. English was "At a film — I don't know which cinema." Was 睇戲，唔知邊間戲院。 (tai2 hei3, m4 zi1 bin1 gaan1 hei3 jyun2.) |
| 7 · You | 點解佢唔聽電話呀？ (dim2 gaai2 keoi5 m4 teng1 din6 waa2 aa3?) | Why isn't he answering his phone? | Agrees. |
| 8 · Wife | 唔使驚，佢返嚟喇！ (m4 sai2 geng1, keoi5 faan1 lai4 laa3!) | Don't worry — he's back! | Stays: A and A2 both wrote 唔使擔心 (m4 sai2 daam1 sam1) — led by the purpose's "worry": one signal. Pass B: could be "on his way back" — ambiguity, recorded. |

## Sentence Particles

*Scene:* You and a friend. At the flat you've just moved into, on her first visit. Wants: To show her your new flat. Hitch: It's big and the rent is cheap, but it's very far out. Ends: She doesn't mind it being far, and now she wants to move too. *Setting:* Everyday life.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 食飯喇！ (sik6 faan6 laa3!) | Time to eat! | Agrees — the same particle from A and A2. |
| 2 · kept | 一齊去啦。 (jat1 cai4 heoi3 laa1.) | Let's go together. | Agrees (A); no A2 line. |
| 3 · kept | 係呀！ (hai6 aa3!) | That's right! | Agrees (A's second version). A2 adds 啱呀 (ngaam1 aa3) — one signal. |
| 4 · kept | 咁貴喎！ (gam3 gwai3 wo3!) | That's so expensive! | Agrees (A). A2's particle is 㗎 (gaa3) — the script reads that as agreeing; by hand, one signal. |
| 5 · **changed** | 係咩？ (hai6 me1?) | Really? | **William's ruling (§5).** Pass C (E): alone, the old line read as "what are you?". A and A2 both wrote 係咩？ (hai6 me1?) — dropping a pronoun, filler by rule; one signal, so §4 kept it and listed it. Was 你係咩？ (nei5 hai6 me1?) "Are you really?" |
| 6 · new | 你識講英文嗎？ (nei5 sik1 gong2 jing1 man2 maa3?) | Do you speak English? | Agrees (A's second version, A2). Pass B: 嗎 (maa3) written-style — on the house list as fine. |
| 7 · new | 梗係囉！ (gang2 hai6 lo1!) | Of course! | Agrees (A's second version). A2's 係囉 (hai6 lo1) — one signal. |
| 8 · new | 好好食㗎！ (hou2 hou2 sik6 gaa3!) | It's really good, you know! | Agrees. |
| 9 · new | 十蚊咋。 (sap6 man1 zaa3.) | It's only ten dollars. | Agrees (A). A2 adds 只係 (zi2 hai6) "only" — one signal. |
| 10 · new | 試吓吖！ (si3 haa5 aa1!) | Go on, try it! | Agrees (A). A2's particle is 啦 (laa1) — by hand, one signal. |

### Chat — The new flat

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 入嚟坐吖。 (jap6 lai4 co5 aa1.) | Come in and sit down. | Agrees. |
| 2 · Friend | 嘩，好大喎！ (waa1, hou2 daai6 wo3!) | Wow, it's big! | Agrees (A2). A drops 嘩 (waa1) — one signal. |
| 3 · You | 租金八千蚊咋。 (zou1 gam1 baat3 cin1 man1 zaa3.) | The rent's only eight thousand dollars. | Agrees (A). A2 adds 只係 (zi2 hai6) — one signal. |
| 4 · Friend | 係咩？咁平呀？ (hai6 me1? gam3 peng4 aa3?) | Really? That cheap? | Stays: A and A2 both open with 真 (zan1) "for real" — led by the purpose's "true": one signal. Their particles differ from each other. |
| 5 · You | 係呀，不過好遠㗎。 (hai6 aa3, bat1 gwo3 hou2 jyun5 gaa3.) | Yes — but it's very far, you know. | Agrees (A). A2's 真係 (zan1 hai6) and dropped 㗎 (gaa3): filler. |
| 6 · Friend | 遠少少唔緊要啦。 (jyun5 siu2 siu2 m4 gan2 jiu3 laa1.) | A bit far doesn't matter. | Agrees (A). A2's 都 (dou1) and dropped 啦 (laa1): filler. |
| 7 · You | 係囉！我好鍾意呢度。 (hai6 lo1! ngo5 hou2 zung1 ji3 ni1 dou6.) | Exactly! I love it here. | Agrees. A adds 㗎 (gaa3), A2 呀 (aa3) — a different particle each, filler. |
| 8 · Friend | 我都想搬喇！ (ngo5 dou1 soeng2 bun1 laa3!) | Now I want to move too! | Agrees (A). A2's 搬過嚟呀 (bun1 gwo3 lai4 aa3) — one signal. |

## Verb Tense

*Scene:* You and a friend who is coming to visit. On the phone: you're at the airport exit, she has just landed. Wants: To meet her as she comes out. Hitch: She still has to wait for her luggage. Ends: She finds it and is on her way out. *Setting:* Travel.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 我食咗飯。 (ngo5 sik6 zo2 faan6.) | I have eaten. | Agrees. A adds 喇 (laa3), filler. |
| 2 · kept | 佢食緊飯。 (keoi5 sik6 gan2 faan6.) | He's eating now. | Agrees (A); no A2 line. |
| 3 · kept | 我去過香港。 (ngo5 heoi3 gwo3 hoeng1 gong2.) | I have been to Hong Kong. | Agrees. |
| 4 · kept | 我未食。 (ngo5 mei6 sik6.) | I haven't eaten yet. | Stays: 飯 (faan6) from A's first version and A2, and 仲 (zung6) from A's second and A2 — two signals each on an existing line, where three are needed. |
| 5 · kept | 我會去。 (ngo5 wui5 heoi3.) | I will go. | Agrees. |
| 6 · new | 佢戴住眼鏡。 (keoi5 daai3 zyu6 ngaan5 geng2.) | She's wearing glasses. | Agrees. |
| 7 · new | 我要走喇。 (ngo5 jiu3 zau2 laa3.) | I've got to go. | Agrees. |
| 8 · new | 佢已經走咗。 (keoi5 ji5 ging1 zau2 zo2.) | He's already left. | Agrees. A adds 喇 (laa3), filler. |
| 9 · new | 我啱啱到。 (ngo5 ngaam1 ngaam1 dou3.) | I've just arrived. | **William's ruling (§5): 啱啱 (ngaam1 ngaam1), as the lesson word.** A's first version, A2 and pass B all said it; the audit speaker's "both fine" held it under §4. Drafted as 我剛剛到。 (ngo5 gong1 gong1 dou3.) |
| 10 · new | 快啲嚟！ (faai3 di1 lai4!) | Come quickly! | Agrees. A adds 啦 (laa1), filler. |

### Chat — At arrivals

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 你到咗未呀？ (nei5 dou3 zo2 mei6 aa3?) | Have you arrived yet? | Agrees. |
| 2 · Friend | 到咗喇，我啱啱落機。 (dou3 zo2 laa3, ngo5 ngaam1 ngaam1 lok6 gei1.) | Yes — I've just got off the plane. | **William's ruling (§5): 啱啱 (ngaam1 ngaam1)**, as sentence 9 — A's first version, A2 and pass B. Drafted with 剛剛 (gong1 gong1). |
| 3 · You | 我喺出口等緊你。 (ngo5 hai2 ceot1 hau2 dang2 gan2 nei5.) | I'm waiting for you at the exit. | Agrees. |
| 4 · Friend | 我仲要等行李呀。 (ngo5 zung6 jiu3 dang2 hang4 lei5 aa3.) | I still have to wait for my luggage. | Agrees. Both drop 呀 (aa3): filler. |
| 5 · You | 會唔會好耐呀？ (wui5 m4 wui5 hou2 noi6 aa3?) | Will it take long? | Agrees (A). A2's 仲要等好耐嗎 (zung6 jiu3 dang2 hou2 noi6 maa3) — one signal. |
| 6 · Friend | 唔會，啲行李已經出緊嚟。 (m4 wui5, di1 hang4 lei5 ji5 ging1 ceot1 gan2 lai4.) | No — the luggage is already coming out. | **William's ruling (§5).** A and A2 both wrote 出緊嚟 (ceot1 gan2 lai4); the purpose's "coming out" led them, so §4 kept the draft and listed it. Their added 喇 (laa3) and dropped 啲 (di1) are filler, not taken. Was 唔會，啲行李已經出緊。 (m4 wui5, di1 hang4 lei5 ji5 ging1 ceot1 gan2.) |
| 7 · You | 好，快啲出嚟呀！ (hou2, faai3 di1 ceot1 lai4 aa3!) | OK — come out quick! | Stays: 好呀 (hou2 aa3) and 啦 (laa1) from both — final particles, filler. |
| 8 · Friend | 搵到喇！我出緊嚟。 (wan2 dou2 laa3! ngo5 ceot1 gan2 lai4.) | Found it! I'm coming out. | **William's ruling (§5): A's second version.** A and A2 both had her coming *out*; the card's "on her way out" led them, so §4 kept the draft and listed it. Their 而家 (ji4 gaa1) versions drop 緊 (gan2). Was 搵到喇！我嚟緊喇。 (wan2 dou2 laa3! ngo5 lai4 gan2 laa3.) "Found it! I'm on my way." |
