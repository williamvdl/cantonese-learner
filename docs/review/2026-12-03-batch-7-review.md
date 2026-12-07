# Retrofit batch 7 — review document

*Sports & Exercise, Office & Work, Technology, Useful Phrases, Yes/No &
Politeness — tier 1. Run by `CONTENT_PLAYBOOK.md` against v177. Drafted and
settled 2026-12-03; approved by William 2026-12-07 with two rulings; released at v178. The second batch under the purpose rule, and the first in
which the bare-question exception to the filler rule came up.*

> **Status: APPROVED (William, 2026-12-07), released at v178.** All four
> passes ran: A, B and C by fresh Claude sessions, each given only its own
> packet; A2 by William on **ChatGPT, free tier** — the playbook's default record
> from now on — saved beside this file as `2026-12-03-batch-7-pass-a2-chatgpt.txt`
> and read by `compare.py` without a hand split. Flags were settled once, by §4
> of the playbook: **11 new lines and one author-rewritten sentence changed on
> two signals, three existing lines on three or more, and the Yes/No chat's
> ending rebuilt** on pass C's answer to Q3, then passed by a second round of
> fresh A, B and C on that lesson alone. **William's two rulings** — Yes/No 2
> becomes a real refusal with 唔係 (m4 hai6) moved to a new sentence 10, and
> Useful Phrases 4 takes a stock name — passed a third round (§5).

---

## 1. What changes in the five lessons

| | Sports | Office | Technology | Useful Phrases | Yes/No |
|---|---|---|---|---|---|
| Words | 10 | 10 | 10 | 10 | 10 |
| Sentences before → after | 5 → 9 | 5 → 9 | 5 → 9 | 5 → 8 | 5 → 10 |
| Kept as they were | 5 | 3 | 3 | 3 | 4 |
| Changed — at scoping, by the author | 0 | 1 (sentence 5) | 1 (sentence 1) | 0 | 0 |
| Changed — on review | 0 | 2 (sentences 1 and 5) | 1 (sentence 5) | 1 (sentence 5) | 0 |
| Changed — on William's ruling | 0 | 0 | 0 | 1 (sentence 4) | 1 (sentence 2) |
| New | 4 | 4 | 4 | 3 | 5 (sentence 10 on William's ruling) |
| Chat | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines; ending rebuilt again and re-reviewed |
| Lesson words in a sentence, before → after | 6 → 10 | 6 → 10 | 7 → 10 | 7 → 10 | 6 → 10 |
| Lesson words in the chat | 5, needs 5 | 5, needs 5 | 6, needs 5 | 5, needs 5 | 5 genuine (the report counts 6: 係 (hai6) inside 真係 (zan1 hai6)), needs 5 |
| Lesson rules | Meets all | Meets all | Meets all | Meets all | Meets all |

**20 new sentences, 7 existing ones changed, and five chats rebuilt — 40 chat lines.** Sentence IDs 455 → 475. No word-list changes.

**The scenes.** A friend whose football team is short of players, when you haven't exercised in ages; asking your boss to leave on time for your daughter's birthday, with a deadline on Monday; your mum's "broken" phone, which needs a WiFi password written on the fridge; 買二送一 (maai5 ji6 sung3 jat1) "buy two, get one free" at the bakery; offering your seat to an older woman on a bus. The old chats were an invitation to play, a catch-up with a colleague, a WiFi password at a café, directions (the Directions lesson has its own) and browsing in a shop (Shopping and Clothing have one each). None had a hitch.

**Changed by the author at scoping, before review.**
- **Office 5** put the time after the verb with 喺 (hai2) — 開會喺三點 (hoi1 wui2 hai2 saam1 dim2), English order, the shape batch 2 changed in Fruit & Vegetables. Rewritten to put the time first; review then added 要 (jiu3).
- **Technology 1** is the line BACKLOG named for the classifier convention: 我嘅電話 (ngo5 ge3 din6 waa2) → 我部電話 (ngo5 bou6 din6 waa2).

**Caught before review.**
- **The reading list worked as intended.** It listed 98 words in 84 purposes; 14 purposes and two scene cards were reworded where a listed synonym had a Cantonese word of its own — "go running" (去 (heoi3)), "take two" (攞 (lo2)), "it's nothing" (小事 (siu2 si6)), "job" (份工 (fan6 gung1)), and the Office card's "leave on time" (走 (zau2)) where the chat says 放工 (fong3 gung1). 77 words were left, 0.9 a line against batch 6's 1.2.
- **No spoken number failed the ASR harness.** Every price and time is written in full: 十二蚊 (sap6 ji6 man1), 二十四蚊 (ji6 sap6 sei3 man1), 七點 (cat1 dim2).
- **`verify.py` reports WiFi as a fault**: it counts "WiFi" as one syllable against no characters, as it did "party" in batch 6. The data has always written it this way; the check should skip Latin words (§6).

## 2. What the AI review picked up

| Pass | What came back | What it changed |
|---|---|---|
| **A — Say it yourself** | Differs from the draft on 34 of 84 lines; 2 of those filler only | Its point taken on 15 lines, each with another signal |
| **A2 — ChatGPT** | Differs on 43 of 84, plus particles on six bare questions; two versions over 12 characters; one line given to the wrong speaker (Technology chat 1) | Its point taken on 14 lines, each with another signal |
| **B — What does it say** | **One meaning flag:** Yes/No 2 — 唔係 (m4 hai6) is "it isn't", not "no thanks". **No prompt flag:** for every learner line its translation says what the lesson's English says. Twenty-three notes — register (工作 (gung1 zok3), 截止日期 (zit6 zi2 jat6 kei4), 請 (cing2), 你好嗎 (nei5 hou2 maa3)), words (程式 (cing4 sik1) and "app", 屏幕 (ping4 mok6) and 螢幕 (jing4 mok6), 尾站 (mei5 zaam6) and 總站 (zung2 zaam6)), and 唔該 (m4 goi1) against 多謝 (do1 ze6) | A third or fourth signal on Office 1, Phrases 5, Technology 5; a second on Office chat 6 and Yes/No chat 5 |
| **C — Rubric read** | Five flags: Office 1 (P — bare 我返工 (ngo5 faan1 gung1) reads as a habit), Technology 5 (W — 螢幕 (jing4 mok6), and 個 (go3)), Phrases 5 (W — 唔該 (m4 goi1)), Yes/No 2 (T — English mapped word for word), Yes/No chat 7 (W — 唔使客氣 (m4 sai2 haak3 hei3)). **Yes/No: "yes" to Q3** — 唔好 (m4 hou2) there for the lesson word. Phrases: "mostly" to Q3 — 早晨 (zou2 san4) is what a regular says in the morning | Three existing lines, a new one, and the Yes/No chat's ending |

**A and A2 both differed from the draft on 29 lines.** Read one by one:

| Outcome | Lines |
|---|---|
| **Changed** — same point, two signals (new lines) or three (existing) | 10 |
| **Kept — my purpose led them there** | 7 — "her team", "says you can", "at all", "but", "now", "if you buy two you get one free", "you get" |
| **Kept — over the length flag line, and partly led** ("it's") | 1 — Office chat 2 |
| **Kept — existing line, two signals where three are needed** | 1 — Office 4 |
| **Kept — the shared point is filler** | 4 — Sports 2, Office 8, Sports chat 1, Phrases chat 2 |
| **Changed on another point; the shared point filler** | 1 — Office chat 6 (搞掂 (gaau2 dim6), from A and pass B) |
| **Kept — the alternative drops the lesson word** | 1 — Yes/No 6 |
| **Kept — different points** | 1 — Yes/No chat 4 |
| **English and note changed** | 1 — Yes/No 2 |
| **Rebuilt with the scene** | 2 — Yes/No chat 6 and 7 |

*Outside the 29:* a particle on a bare question, which `compare.py` sets aside, came from both A and A2 on six lines — four new lines changed (Sports chat 6, Office chat 1 and 5, Technology chat 6), two existing ones held at two signals (Sports 4, Phrases 1).

**Purpose-led agreements: 11** — the seven above, Office chat 2's "it's", and a led point inside three lines where the change was taken on other signals: "heading" gave 去 (heoi3) in Office 1, the card's "in the morning" gave 早晨 (zou2 san4) in Phrases chat 1, and "thanks" gave 多謝 (do1 ze6) in Yes/No chat 6. **Batch 4 had 12, batch 5 had 15, batch 6 had 9.** §6 has why the count rose, and what kind of word did it.

## 3. Settling, line by line

The full record is in the lesson sections at the end: 17 lines changed on review
(two of them rebuilt with the scene), two on William's rulings and one added by
them; 65 of 85 stay. Every changed
line is listed with what it was.

**The Yes/No chat — the scene changed, not a line.** Four signals said the reply
to thanks is 唔使客氣 (m4 sai2 haak3 hei3), and pass C answered "yes" to Q3:
唔好客氣 (m4 hou2 haak3 hei3) was there to carry the lesson word. Taking it left
the chat with four genuine lesson words. Following the rule — change the scene
card, not a single line — the ending now has her thank you **and give you a
sweet**, so the learner thanks her with 多謝晒 (do1 ze6 saai3): 多謝 (do1 ze6) for
a gift, beside her 唔該晒 (m4 goi1 saai3) for a favour. 唔好 (m4 hou2) left the
chat; it still has its sentence, 唔好遲到呀 (m4 hou2 ci4 dou3 aa3). Fresh A, B and
C sessions then reviewed the Yes/No lesson alone. Pass C passed all 17 lines and
answered "no" to Q3, noting that 唔該 (m4 goi1) and 多謝 (do1 ze6) now sit "in
exactly the right places". Round two's A made only one-signal points, among them
putting 婆婆 (po4 po2) back into chat 1.

**Technology chat 5 took two points, each with two signals**, which no single
version carried together: 開咗 (hoi1 zo2) "it's on" as the answer to "have you
turned the WiFi on?", and 叫我入密碼 (giu3 ngo5 jap6 mat6 maa5), how a device
asks for a password.

## 4. The filler rule and the bare-question exception

The filler rule stopped **four** agreements, all cosmetic: a pronoun three times
(你 (nei5), 我 (ngo5) twice), and 啲 (di1) once.

**The bare-question exception came up for the first time, on six lines.** Every
time, A and A2 both added 呀 (aa3) to a question the draft had left without a final
particle. Four were new chat lines and changed; two were existing sentences and
held at two signals. Every one is a short question a learner says to someone
— 你今晚可唔可以加班呀？ (nei5 gam1 maan5 ho2 m4 ho2 ji5 gaa1 baan1 aa3?) — and
the six are consistent with batch 4's finding that a bare question reads as
blunt. *Worth carrying into authoring:* a chat question gets a final particle
unless there is a reason for it to sound curt.

## 5. For William — ruled 2026-12-07

1. **Approved**, with the two rulings below.
2. **Yes/No 2 — option (a).** 唔係，唔該。 (m4 hai6, m4 goi1.) did not mean "No,
   thank you" (passes B and C; a fresh pass B in round two still read it as a
   refusal and called it odd). Sentence 2 is now the refusal,
   唔使喇，唔該。 (m4 sai2 laa3, m4 goi1.) "No need, thanks.", and 唔係 (m4 hai6) has sentence 10,
   唔係，我唔係。 (m4 hai6, ngo5 m4 hai6.) "No, I'm not.", the mirror of sentence 1.
3. **Useful Phrases 4 — a stock name.** 
   我叫阿明，你呢？ (ngo5 giu3 aa3 ming4, nei5 ne1?) "I'm Ming — and you?" 阿明 (aa3 ming4) is the everyday Cantonese
   stand-in name, male like the sentence narrator. A Latin name would have kept
   BACKLOG's readback fault, where Say it back shows 呢 (ne1) as 呢 (ni1) on this very
   line; a Cantonese name clears it. **Greetings still says William**, in a
   sentence and a chat line — not part of this ruling, so listed in BACKLOG.
4. **A2 is ChatGPT, free tier** — and recorded that way by default from now on
   unless William says otherwise (in `CONTENT_PLAYBOOK.md`, step 6's pass A2).
5. **Round three** — fresh A, B and C on Useful Phrases and Yes/No, as rounds
   one and two were — **settled all three lines without change.** B's
   translations match the English; C passes all three, answers "no" to Q3 for
   both chats, and raised no flag on either lesson. A agrees on Phrases 4 and
   Yes/No 10; on Yes/No 2 its first choice is 多謝 (do1 ze6) and its second the
   draft — one signal, against round one's four for 唔該 (m4 goi1) on thanks for
   a service.
6. **Done at packaging, as listed:** Sports' intro note now says football is
   kicked, 踢足球 (tek3 zuk1 kau4), not 打足球 (daa2 zuk1 kau4).
7. **Readings, for your ear when you QA:** 唔好意思 (m4 hou2 ji3 si3) stays 思 (si3)
   (pass A read 思 (si1)); new to the app are 陳太 (can4 taai2), 粒糖 (nap1 tong2)
   — the dictionary's first reading is 糖 (tong4) "sugar" — 搞掂 (gaau2 dim6) and
   總站 (zung2 zaam6).
8. **程式 (cing4 sik1) "app"** — two signals that Hong Kong says "app"; a lesson
   word, so it stays, and goes to BACKLOG for the next word-list pass.

## 6. What this run says about the playbook

- **Purpose-led agreements rose, 9 → 11, and the reading list cannot see why.**
  Only one of the eleven ("heading") was a synonym the list showed, and I passed
  it. One came from a scene card ("in the morning" gave 早晨 (zou2 san4)). **The
  other nine were words the line's own English has** — "now", "but", "can", "at
  all", "it's", "thanks", "team", "you get", "buy two… get one" — and the list
  only shows words the English lacks. Most share a shape: the English says
  something the Cantonese carries with a particle or leaves implied. 喇 (laa3)
  carries "now", nothing carries "but", and 冇晒 (mou5 saai3) carries "at all".
  A purpose written from the English names it with a word that has a Cantonese
  word of its own, and both models write that word. **Proposal:** in step 4, a
  purpose follows the Cantonese, not the English: a word with no counterpart in
  the line's characters stays out of the purpose. And `verify.py` could list
  the small words that did this here — now, but, can, at all, also, already,
  really — whenever they appear in a purpose.
- **The bare-question exception earned its place** (§4): six lines, one point,
  all consistent.
- **The scene-card rule did what it was written for.** The forced lesson word
  was fixed in the scene, and the new ending teaches 唔該 (m4 goi1) and
  多謝 (do1 ze6) side by side.
- **`verify.py` should skip Latin words** when counting syllables against
  characters and comparing breakdowns, so WiFi and party stop showing as faults.
- **A2 gave one line to the wrong speaker.** The packet's speaker label was
  plain; it cost nothing here, as A2 alone is never a signal.

## 7. At release

`sw.js` to v178; `AUDIO_CACHE` to `cantonese-audio-v11`, because seven existing
sentences are regenerated under their old names. **One audio run, before
committing:**

```
node tools/generate-audio.js --force=topic-sports-r1,topic-work-r1,topic-tech-r1,topic-phrases-r1,topic-yesno-r1,work-t1-s01,work-t1-s05,tech-t1-s01,tech-t1-s05,phrases-t1-s04,phrases-t1-s05,yesno-t1-s02
```

67 clips: 40 chat lines, 20 new sentences and 7 changed ones (Office 1 and 5,
Technology 1 and 5, Useful Phrases 4 and 5, Yes/No 2). Each scope was checked
to match only its own files. After the push,
`audio_release_check.py --base af0d356` (the last commit before v178).

Files: `data/topics/sports.json`, `work.json`, `tech.json`, `phrases.json`,
`yesno.json`; `data/char-jyutping.json` (adds 份 (fan6), 尾 (mei5), 踢 (tek3); no
reading changes); `tools/content-report.js` (the five leave `RETROFIT_PENDING`);
`sw.js`; `docs/STATUS.md`, `IN_PROGRESS.md`, `BACKLOG.md`, `CONTENT.md`,
`CONTENT_PLAYBOOK.md`; this file, the draft, the A2 prompt and reply, and the
log.

---

## Sports & Exercise

*Scene:* You and a friend. On the phone, on Friday evening. Wants: Her football team is short of players, and she wants you to play tomorrow. Hitch: You haven't done any exercise in ages, and you play badly. Ends: Her team has no wins anyway, so you'll play: the pitch next to the school, at three. *Setting:* Everyday life.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 我鍾意打籃球。 (ngo5 zung1 ji3 daa2 laam4 kau4.) | I like playing basketball. | Agrees. |
| 2 · kept | 我每朝跑步。 (ngo5 mui5 ziu1 paau2 bou6.) | I run every morning. | Stays: A adds 都 (dou1), filler; A2 writes 每日朝早 (mui5 jat6 ziu1 zou2) — one signal. |
| 3 · kept | 我哋隊贏咗！ (ngo5 dei6 deoi6 jeng4 zo2!) | Our team won! | Agrees. |
| 4 · kept | 你去唔去健身？ (nei5 heoi3 m4 heoi3 gin6 san1?) | Are you going to the gym? | Stays: A and A2 both add 呀 (aa3) to a bare question — a register point under the §4 exception, so two signals; an existing line needs three. |
| 5 · kept | 球場喺嗰邊。 (kau4 coeng4 hai2 go2 bin1.) | The court is over there. | Agrees. Pass B: 球場 (kau4 coeng4) can be a court or a pitch — ambiguity, recorded. |
| 6 · new | 我好少做運動。 (ngo5 hou2 siu2 zou6 wan6 dung6.) | I hardly ever exercise. | Agrees. |
| 7 · new | 我唔識游水。 (ngo5 m4 sik1 jau4 seoi2.) | I can't swim. | Agrees. |
| 8 · new | 我個仔鍾意踢足球。 (ngo5 go3 zai2 zung1 ji3 tek3 zuk1 kau4.) | My son likes playing football. | Agrees. |
| 9 · new | 佢哋喺球場打波。 (keoi5 dei6 hai2 kau4 coeng4 daa2 bo1.) | They're playing ball on the court. | Agrees. Pass B: 打波 (daa2 bo1) leaves the sport unsaid — ambiguity, recorded. |

### Chat — One player short

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · Friend | 聽日踢唔踢足球呀？ (ting1 jat6 tek3 m4 tek3 zuk1 kau4 aa3?) | Are you playing football tomorrow? | Stays: A and A2 share only an added 你 (nei5), filler; A's 嚟唔嚟踢波 (lai4 m4 lai4 tek3 bo1) and A2's 會唔會 (wui5 m4 wui5) are different points. |
| 2 · You | 我好耐冇做運動喇。 (ngo5 hou2 noi6 mou5 zou6 wan6 dung6 laa3.) | I haven't done any exercise in ages. | Stays: one signal (A2 — 做過 (zou6 gwo3), 已經 (ji5 ging1)). |
| 3 · Friend | 我哋隊唔夠人呀。 (ngo5 dei6 deoi6 m4 gau3 jan4 aa3.) | Our team is short of players. | Agrees. |
| 4 · You | 我踢得好差㗎。 (ngo5 tek3 dak1 hou2 caa1 gaa3.) | I play really badly, you know. | Stays: one signal (A2 adds 不過 (bat1 gwo3)). |
| 5 · Friend | 唔緊要，我哋都未贏過。 (m4 gan2 jiu3, ngo5 dei6 dou1 mei6 jeng4 gwo3.) | Never mind — we've never won anyway. | Stays: A and A2 both add 隊 (deoi6) — led by the purpose's "her team": one signal. |
| 6 · You | 好啦，喺邊個球場呀？ (hou2 laa1, hai2 bin1 go3 kau4 coeng4 aa3?) | OK then — which pitch? | **Changed:** 呀 (aa3) on a bare question — A and A2. Was 好啦，喺邊個球場？ (hou2 laa1, hai2 bin1 go3 kau4 coeng4?) |
| 7 · Friend | 學校隔籬嗰個，三點。 (hok6 haau6 gaak3 lei4 go2 go3, saam1 dim2.) | The one next to the school, at three. | Stays: one signal (A2 — 球場 (kau4 coeng4), 三點鐘 (saam1 dim2 zung1)). |
| 8 · You | 好，聽日見！ (hou2, ting1 jat6 gin3!) | OK, see you tomorrow! | Stays: one signal (A2's 好呀 (hou2 aa3)). |

## Office & Work

*Scene:* You and your boss. At the office, on Friday at five. Wants: To finish work on time tonight: it's your daughter's birthday. Hitch: She wants you to work overtime — the deadline is Monday. Ends: You'll come in at seven on Monday and be done before the meeting, so you finish work on time. *Setting:* Work.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · rewritten | 我去返工。 (ngo5 heoi3 faan1 gung1.) | I'm going to work. | **Changed:** 去 (heoi3) — bare 我返工 (ngo5 faan1 gung1) reads as a habit, "I go to work" (pass B's note, pass C's flag), and A and A2 both wrote 去 (heoi3). The purpose's "heading" leads there, so A and A2 count once: three signals on an existing line. Was 我返工。 (ngo5 faan1 gung1.) |
| 2 · kept | 我哋公司好大。 (ngo5 dei6 gung1 si1 hou2 daai6.) | Our company is big. | Stays: one signal (A's 我間公司 (ngo5 gaan1 gung1 si1)). 我哋公司 (ngo5 dei6 gung1 si1) "our company" is where you work, not a thing owned, so the classifier convention does not reach it. |
| 3 · kept | 老闆叫我加班。 (lou5 baan2 giu3 ngo5 gaa1 baan1.) | The boss told me to do overtime. | Agrees. |
| 4 · kept | 幾時放工呀？ (gei2 si4 fong3 gung1 aa3?) | When do you finish work? | Stays: A and A2 both wrote 幾點 (gei2 dim2) for 幾時 (gei2 si4) — two signals; an existing line needs three. |
| 5 · rewritten | 我三點要開會。 (ngo5 saam1 dim2 jiu3 hoi1 wui2.) | I've got a meeting at three. | **Changed twice.** At scoping (author): the time had followed the verb with 喺 (hai2), English order — was 開會喺三點。 (hoi1 wui2 hai2 saam1 dim2.). On review: 要 (jiu3) "have to" added — A and A2; their 我 (ngo5) for 我哋 (ngo5 dei6) is filler, taken with it. The draft they saw was 我哋三點開會。 (ngo5 dei6 saam1 dim2 hoi1 wui2.) |
| 6 · new | 我同事人好好。 (ngo5 tung4 si6 jan4 hou2 hou2.) | My colleague is really nice. | **Changed:** 人好好 (jan4 hou2 hou2), "as a person, very nice" — A and A2. Was 我同事好好人。 (ngo5 tung4 si6 hou2 hou2 jan4.) |
| 7 · new | 你做咩工作㗎？ (nei5 zou6 me1 gung1 zok3 gaa3?) | What do you do for work? | Stays: pass B calls 工作 (gung1 zok3) slightly formal; A2's second version is 做邊行 (zou6 bin1 hong4). One signal each, and 工作 (gung1 zok3) is the lesson word. |
| 8 · new | 我哋月尾出糧。 (ngo5 dei6 jyut6 mei5 ceot1 loeng4.) | We get paid at the end of the month. | Stays: A drops 我哋 (ngo5 dei6), filler; A2's 月底 (jyut6 dai2) — one signal. |
| 9 · new | 截止日期係聽日。 (zit6 zi2 jat6 kei4 hai6 ting1 jat6.) | The deadline is tomorrow. | Stays: pass B calls 截止日期 (zit6 zi2 jat6 kei4) formal — the word audit marked it and "deadline" both fine, so it is not re-flagged. |

### Chat — Leaving on time

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · Boss | 你今晚可唔可以加班呀？ (nei5 gam1 maan5 ho2 m4 ho2 ji5 gaa1 baan1 aa3?) | Can you work overtime tonight? | **Changed:** 呀 (aa3) on a bare question — A and A2. Was 你今晚可唔可以加班？ (nei5 gam1 maan5 ho2 m4 ho2 ji5 gaa1 baan1?) |
| 2 · You | 今晚唔得呀，我個女生日。 (gam1 maan5 m4 dak1 aa3, ngo5 go3 neoi2 saang1 jat6.) | Not tonight — it's my daughter's birthday. | Stays: A and A2 both add 今日係 (gam1 jat6 hai6) "today is" — the 係 (hai6) partly led by the purpose's "it's", and the result is 13 characters, over tier 1's flag line. |
| 3 · Boss | 截止日期係星期一喎。 (zit6 zi2 jat6 kei4 hai6 sing1 kei4 jat1 wo3.) | But the deadline is Monday. | Stays: one signal (A2 adds 但係 (daan6 hai6)). Pass B: 喎 (wo3) gives a reminding tone, fine. |
| 4 · You | 我星期一七點返工啦。 (ngo5 sing1 kei4 jat1 cat1 dim2 faan1 gung1 laa1.) | I'll come in at seven on Monday, then. | Stays: A asks — 好唔好 (hou2 m4 hou2); A2 drops 啦 (laa1), filler. Different points. |
| 5 · Boss | 七點？咁早呀？ (cat1 dim2? gam3 zou2 aa3?) | Seven? That early? | **Changed:** 呀 (aa3) on a bare question — A and A2. Was 七點？咁早？ (cat1 dim2? gam3 zou2?) |
| 6 · You | 冇問題，開會之前搞掂。 (mou5 man6 tai4, hoi1 wui2 zi1 cin4 gaau2 dim6.) | No problem — I'll have it done before the meeting. | **Changed:** 搞掂 (gaau2 dim6) for 做完 (zou6 jyun4) — A, and pass B's note. The 我 (ngo5) both models added is filler, not taken. Was 冇問題，開會之前做完。 (mou5 man6 tai4, hoi1 wui2 zi1 cin4 zou6 jyun4.) |
| 7 · Boss | 好啦，你今日準時放工啦。 (hou2 laa1, nei5 gam1 jat6 zeon2 si4 fong3 gung1 laa1.) | All right — finish on time today, then. | Stays: A and A2 both add 可以 (ho2 ji5) "can" — led by the purpose's "says you can", which said more than the line: one signal. |
| 8 · You | 多謝晒！星期一見。 (do1 ze6 saai3! sing1 kei4 jat1 gin3.) | Thanks so much! See you Monday. | Stays: one signal (A2). |

## Technology

*Scene:* You and your mum. At her flat, at the weekend. Wants: To get her phone working again. Hitch: She thinks her phone is broken: there's no signal, and the WiFi wants a password she can't remember. Ends: It's written on the fridge, and she can get online. *Setting:* Home and family.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · rewritten | 我部電話冇電。 (ngo5 bou6 din6 waa2 mou5 din6.) | My phone has no battery. | Stays (author's rewrite at scoping, by the classifier convention — was 我嘅電話冇電。 (ngo5 ge3 din6 waa2 mou5 din6.)): one signal (A2). |
| 2 · kept | WiFi密碼係咩？ (WiFi mat6 maa5 hai6 me1?) | What's the WiFi password? | Stays: one signal (A2 adds 呀 (aa3) to a bare question). |
| 3 · kept | 個程式壞咗。 (go3 cing4 sik1 waai6 zo2.) | The app is broken. | Stays: pass B says Hong Kong mostly says "app", and A2's second version is 個App — two signals on a lesson word already in the app, where three are needed. Listed for William. |
| 4 · kept | 我要充電。 (ngo5 jiu3 cung1 din6.) | I need to charge. | Agrees. |
| 5 · rewritten | 個屏幕太細。 (go3 ping4 mok6 taai3 sai3.) | The screen is too small. | **Changed:** the classifier 個 (go3) — A, A2 and pass C: three signals on an existing line. 屏幕 (ping4 mok6) stays: passes B and C prefer 螢幕 (jing4 mok6), but the word audit marked both fine. Was 屏幕太細。 (ping4 mok6 taai3 sai3.) |
| 6 · new | 我部電腦好慢。 (ngo5 bou6 din6 nou5 hou2 maan6.) | My computer is really slow. | Agrees. |
| 7 · new | 我上網買嘢。 (ngo5 soeng5 mong5 maai5 je5.) | I shop online. | Agrees. Pass B: could also be "I'm going online to buy something" — ambiguity, recorded. |
| 8 · new | 呢度冇訊號。 (ni1 dou6 mou5 seon3 hou6.) | There's no signal here. | Agrees. |
| 9 · new | WiFi壞咗。 (WiFi waai6 zo2.) | The WiFi's down. | Agrees. |

### Chat — Mum's phone

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · Mum | 我部電話壞咗呀！ (ngo5 bou6 din6 waa2 waai6 zo2 aa3!) | My phone's broken! | Stays: A2 gave the line to the wrong speaker — "Mum, is your phone broken?" One signal. |
| 2 · You | 點壞法呀？ (dim2 waai6 faat3 aa3?) | Broken how? | Stays: one signal (A2's 邊度壞 (bin1 dou6 waai6)). |
| 3 · Mum | 冇晒訊號呀。 (mou5 saai3 seon3 hou6 aa3.) | There's no signal at all. | Stays: A and A2 both wrote 一啲訊號都冇 (jat1 di1 seon3 hou6 dou1 mou5) or 完全 (jyun4 cyun4) — led by the purpose's "at all": one signal. |
| 4 · You | 你有冇開WiFi呀？ (nei5 jau5 mou5 hoi1 WiFi aa3?) | Have you turned the WiFi on? | Agrees. Pass B notes a small gap, mobile signal then WiFi — "passable", recorded. |
| 5 · Mum | 開咗，佢叫我入密碼。 (hoi1 zo2, keoi5 giu3 ngo5 jap6 mat6 maa5.) | It's on — it wants me to enter a password. | **Changed, on two points with two signals each:** 開咗 (hoi1 zo2) "it's on" as the answer — A's second version and A2's first; and 叫我入密碼 (giu3 ngo5 jap6 mat6 maa5) "telling me to enter a password" — A's first and A2's second (輸入 (syu1 jap6)). Was 有呀，佢問我要密碼。 (jau5 aa3, keoi5 man6 ngo5 jiu3 mat6 maa5.) |
| 6 · You | 你記唔記得密碼呀？ (nei5 gei3 m4 gei3 dak1 mat6 maa5 aa3?) | Do you remember the password? | **Changed:** 呀 (aa3) on a bare question — A and A2. Was 你記唔記得密碼？ (nei5 gei3 m4 gei3 dak1 mat6 maa5?) |
| 7 · Mum | 唔記得，寫咗喺雪櫃度。 (m4 gei3 dak1, se2 zo2 hai2 syut3 gwai6 dou6.) | No — but it's written on the fridge. | Stays: A and A2 both add 不過 (bat1 gwo3) or 但係 (daan6 hai6) — led by the purpose's "but": one signal. Both versions run over 12 characters. |
| 8 · You | 搵到喇，你可以上網喇！ (wan2 dou2 laa3, nei5 ho2 ji5 soeng5 mong5 laa3!) | Found it — you can go online now! | Stays: A and A2 both add 而家 (ji4 gaa1) — led by the purpose's "now": one signal. |

## Useful Phrases

*Scene:* You and Mrs Chan, who runs the bakery near your flat. At the counter, in the morning. Wants: To buy the one you're pointing at. Hitch: She says "buy two, get one free", and you don't understand. Ends: She explains, and you buy two. *Setting:* Everyday life.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 唔該，洗手間喺邊度？ (m4 goi1, sai2 sau2 gaan1 hai2 bin1 dou6?) | Excuse me, where is the bathroom? | Stays: A's second version and A2's first add 呀 (aa3) to a bare question — two signals; an existing line needs three. A's 喺邊 (hai2 bin1): one signal. |
| 2 · kept | 我唔明，請講慢啲。 (ngo5 m4 ming4, cing2 gong2 maan6 di1.) | I don't understand, please speak slowly. | Stays: pass B calls 請 (cing2) textbook — 請講慢啲 (cing2 gong2 maan6 di1) is on the audit's both-fine list. A2's 可唔可以 (ho2 m4 ho2 ji5): one signal. |
| 3 · kept | 呢個幾錢？ (ni1 go3 gei2 cin2?) | How much is this? | Stays: one signal (A2 adds 呀 (aa3) to a bare question). |
| 4 · rewritten | 我叫阿明，你呢？ (ngo5 giu3 aa3 ming4, nei5 ne1?) | I'm Ming — and you? | Agreed in round one. **Changed on William's ruling** (2026-12-07): a stock name, 阿明 (aa3 ming4), not his own — which also clears BACKLOG's Latin-name readback fault on this line. Round three: A, B and C all agree. Was 我叫William，你呢？ (ngo5 giu3 William, nei5 ne1?) |
| 5 · rewritten | 我要呢個，唔該。 (ngo5 jiu3 ni1 go3, m4 goi1.) | I want this one, thanks. | **Changed:** 唔該 (m4 goi1) for 多謝 (do1 ze6) — thanks for being served. A, A2, pass B and pass C: four signals on an existing line. Was 我要呢個，多謝。 (ngo5 jiu3 ni1 go3, do1 ze6.) |
| 6 · new | 請問你叫咩名？ (cing2 man6 nei5 giu3 me1 meng2?) | May I ask your name? | Stays: one signal (A2 adds 呀 (aa3) to a bare question). |
| 7 · new | 好耐冇見，你好嗎？ (hou2 noi6 mou5 gin3, nei5 hou2 maa3?) | Long time no see — how are you? | Stays: pass B calls 你好嗎 (nei5 hou2 maa3) textbook, and A2's second version asks 最近點呀 (zeoi3 gan6 dim2 aa3) — a version that drops the lesson word is not a flag against it. |
| 8 · new | 我好好，多謝。 (ngo5 hou2 hou2, do1 ze6.) | I'm very well, thanks. | Stays: pass B and A2's second version prefer 幾好 (gei2 hou2) — drops the lesson word 我好好 (ngo5 hou2 hou2). |

### Chat — At the bakery

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 陳太，早晨！你好嗎？ (can4 taai2, zou2 san4! nei5 hou2 maa3?) | Morning, Mrs Chan! How are you? | **Changed:** 早晨 (zou2 san4) — A and A2 (led by the card's "in the morning", so one signal) and pass C's "mostly" to Q3: two signals. English now "Morning, Mrs Chan! How are you?" Was 陳太，你好嗎？ (can4 taai2, nei5 hou2 maa3?) |
| 2 · Baker | 我好好！今日要咩呀？ (ngo5 hou2 hou2! gam1 jat6 jiu3 me1 aa3?) | Very well! What would you like today? | Stays: both add 啲 (di1), filler; A adds 多謝 (do1 ze6), A2 想買 (soeng2 maai5) — different points. |
| 3 · You | 我要呢個，幾錢呀？ (ngo5 jiu3 ni1 go3, gei2 cin2 aa3?) | I'll have this one — how much is it? | Agrees. |
| 4 · Baker | 十二蚊，買二送一。 (sap6 ji6 man1, maai5 ji6 sung3 jat1.) | Twelve dollars — buy two, get one free. | Stays: A and A2 both wrote 買兩個送一個 (maai5 loeng5 go3 sung3 jat1 go3) — led by the purpose's "if you buy two you get one free": one signal. The scene turns on 買二送一 (maai5 ji6 sung3 jat1) being the shop-sign phrase she then explains. |
| 5 · You | 唔好意思，我唔明。 (m4 hou2 ji3 si3, ngo5 m4 ming4.) | Sorry, I don't understand. | Agrees. Pass A reads 思 (si1); the draft keeps si3 — listed for William. |
| 6 · Baker | 買兩個，送多一個。 (maai5 loeng5 go3, sung3 do1 jat1 go3.) | Buy two, and you get one more free. | Stays: A and A2 add 畀你 (bei2 nei5) "to you" — led by the purpose's "you get": one signal. |
| 7 · You | 咁我要兩個！ (gam2 ngo5 jiu3 loeng5 go3!) | Then I'll have two! | Agrees. |
| 8 · Baker | 好呀，二十四蚊。 (hou2 aa3, ji6 sap6 sei3 man1.) | Sure — twenty-four dollars. | Stays: one signal (A). |

## Yes/No & Politeness

*Scene:* You and an older woman you don't know. On a crowded bus. Wants: For her to have your seat. Hitch: She says no — she's getting off soon. Ends: She sits down, thanks you and gives you a sweet; you're going to the end of the line. *Setting:* Everyday life.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 係，我係。 (hai6, ngo5 hai6.) | Yes, I am. | Agrees. Pass B: needs a question for context — ambiguity, recorded. |
| 2 · rewritten | 唔使喇，唔該。 (m4 sai2 laa3, m4 goi1.) | No need, thanks. | **Changed on William's ruling** (2026-12-07, option (a) in §5). Round one: pass B read 唔係 (m4 hai6) as "it isn't", not a refusal; pass C flagged "No, thank you" as English mapped word for word; A and A2 wrote the refusal with 唔使 (m4 sai2). Settling first changed only the English and note, but round two's pass B, reading it cold, still took it as a refusal and called it odd. It is now the refusal itself; 唔係 (m4 hai6) moves to sentence 10. Round three: B and C agree; A's first choice is 多謝 (do1 ze6) — one signal, against round one's four for 唔該 (m4 goi1). Was 唔係，唔該。 (m4 hai6, m4 goi1.) |
| 3 · kept | 得，冇問題。 (dak1, mou5 man6 tai4.) | OK, no problem. | Stays: one signal (A2's 好呀 (hou2 aa3)). |
| 4 · kept | 請坐。 (cing2 co5.) | Please sit down. | Agrees. |
| 5 · kept | 歡迎你嚟。 (fun1 jing4 nei5 lai4.) | Welcome / glad you came. | Stays: one signal (A). Round two's pass B: can also read as an invitation, "you're welcome to come" — ambiguity, recorded. |
| 6 · new | 好呀，我去。 (hou2 aa3, ngo5 heoi3.) | Sure, I'll go. | Stays: both second versions use 得 (dak1) for 好 (hou2) — that drops the lesson word; A2's 會 (wui5): one signal. |
| 7 · new | 唔好遲到呀。 (m4 hou2 ci4 dou3 aa3.) | Don't be late. | Agrees. |
| 8 · new | 今日唔得，聽日得唔得？ (gam1 jat6 m4 dak1, ting1 jat6 dak1 m4 dak1?) | Not today — is tomorrow OK? | Stays: one signal (A2 adds 呀 (aa3) to a bare question). |
| 9 · new | 多謝你份禮物。 (do1 ze6 nei5 fan6 lai5 mat6.) | Thank you for the present. | Agrees. |
| 10 · new | 唔係，我唔係。 (m4 hai6, ngo5 m4 hai6.) | No, I'm not. | **Added on William's ruling** (2026-12-07), to carry 唔係 (m4 hai6) — the mirror of sentence 1. Round three: A, B and C all agree; pass B notes it needs an "are you…?" question for context, as sentence 1 does. |

### Chat — A seat on the bus

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 請坐。 (cing2 co5.) | Please, have a seat. | **Changed:** no address term — A and A2 both opened without 婆婆 (po4 po2). Round two's A put it back: one signal, and the line stays. Was 婆婆，請坐。 (po4 po2, cing2 co5.) |
| 2 · Woman | 唔使喇，我就快落車喇。 (m4 sai2 laa3, ngo5 zau6 faai3 lok6 ce1 laa3.) | No need — I'm getting off soon. | **Changed:** 就快 (zau6 faai3) "about to" for 好快 (hou2 faai3) — A and A2. Was 唔使喇，我好快落車。 (m4 sai2 laa3, ngo5 hou2 faai3 lok6 ce1.) |
| 3 · You | 唔緊要，你坐啦。 (m4 gan2 jiu3, nei5 co5 laa1.) | That's fine — you sit. | Stays: one signal (A2's second version). |
| 4 · Woman | 咁點得㗎？ (gam2 dim2 dak1 gaa3?) | Oh, I couldn't! | Stays: A's 點好意思 (dim2 hou2 ji3 si3) and A2's 點可以 (dim2 ho2 ji5) are different points; 得 (dak1) is the lesson word. |
| 5 · You | 得㗎，我坐到總站。 (dak1 gaa3, ngo5 co5 dou3 zung2 zaam6.) | It's fine — I'm going to the end of the line. | **Changed:** 總站 (zung2 zaam6) for 尾站 (mei5 zaam6) — A's and A2's second versions, and pass B. Their 唔緊要 (m4 gan2 jiu3) for 得㗎 (dak1 gaa3) drops the lesson word: not taken. Round two's pass B finds the reason weak (going to the end is no reason to give up a seat): one signal, recorded. Was 得㗎，我坐到尾站。 (dak1 gaa3, ngo5 co5 dou3 mei5 zaam6.) |
| 6 · Woman | 好，唔該晒你。食粒糖啦。 (hou2, m4 goi1 saai3 nei5. sik6 nap1 tong2 laa1.) | All right — thank you so much. Have a sweet. | **Rebuilt with the scene** (see §3): she now offers you a sweet. A and A2 both wrote 多謝 (do1 ze6) for her 唔該 (m4 goi1) — led by the purpose's "thanks": one signal; 唔該 (m4 goi1) stays, as giving up a seat is a favour. Was 好，唔該晒你。 (hou2, m4 goi1 saai3 nei5.) |
| 7 · You | 多謝晒！ (do1 ze6 saai3!) | Thanks very much! | **Rebuilt with the scene** (see §3). A, A2, pass B and pass C all said the reply to thanks is 唔使客氣 (m4 sai2 haak3 hei3), and pass C answered "yes" to Q3 — 唔好 (m4 hou2) was there for the lesson word. Was 唔好客氣。 (m4 hou2 haak3 hei3.) |
| 8 · Woman | 你真係好人。 (nei5 zan1 hai6 hou2 jan4.) | You're very kind. | Agrees. |
