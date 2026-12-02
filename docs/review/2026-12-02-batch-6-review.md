# Retrofit batch 6 — review document

*Friends & Social, Hobbies & Free Time, Meat & Seafood, Money & Banking,
School & Studying — tier 1. Run by `CONTENT_PLAYBOOK.md` against v176. Drafted
and settled 2026-12-02. The first batch under the purpose rule (step 4, a
purpose says what its line says and nothing more) and its reading list,
`verify.py --purposes`.*

> **Status: APPROVED by William 2026-12-02, released at v177**, as settled below, with one more existing line changed by his ear (Friends 4, §5). All four passes are in: A, B and C
> by fresh Claude sessions, each given only its own packet; A2 by William in
> ChatGPT (free tier), saved beside this file as
> `2026-12-02-batch-6-pass-a2-chatgpt.txt` — in five blocks this time, read by
> `compare.py` without a hand split. Flags were settled once, by §4 of the
> playbook: **17 new lines changed on two signals, two existing lines on three,
> one sentence's English on pass C's flag, and four Hobbies chat lines rebuilt**
> on pass C's answers to the chat questions, then reviewed in two rounds of
> their own.

---

## 1. What changes in the five lessons

| | Friends | Hobbies | Meat & Seafood | Money | School |
|---|---|---|---|---|---|
| Words | 10 | 10 | 11 | 10 | 10 |
| Sentences before → after | 5 → 9 | 5 → 9 | 5 → 9 | 5 → 9 | 5 → 9 |
| Kept as they were | 2, and one with new English | 4 | 5 | 5 | 5 |
| Changed on review | 2 — one by William's ear | 1 | 0 | 0 | 0 |
| New | 4 | 4 | 4 | 4 | 4 |
| Chat | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines, twice reviewed | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines | Rebuilt, 6 → 8 lines |
| Lesson words in a sentence, before → after | 6 → 10 | 6 → 10 | 7 → 11 | 6 → 10 | 6 → 10 |
| Lesson words in the chat | 5, needs 5 | 5, needs 5 | 6, needs 6 | 5, needs 5 | 5, needs 5 |
| Lesson rules | Meets all | Meets all | Meets all | Meets all | Meets all |

**20 new sentences, 3 changed, 1 with new English, and five chats rebuilt — 40 chat lines.** Sentence IDs 435 → 455. No word-list changes.

**The scenes.** Ringing a friend about a party for your new job, when she works till eight; a colleague talking you into karaoke when you can't sing, have a film booked and are hiking at dawn; a barbecue shopping list when one guest doesn't eat meat; a cash-only taxi and a $500 note; your son's teacher at the school gate about homework he hasn't handed in. The old chats were two "weekend plans" scenes (Time has a third), an exam (Feelings has one) and a market (three lessons have one).

**Caught before review, by the standing checks.**
- **A spoken number the app could not hear back.** The taxi chat's last line was 一百五 (jat1 baak3 ng5), the everyday short form of 150. `asr-replay-harness.js` — the corpus sweep added at v174 for exactly this — showed that if the recogniser writes "150", the fold reads it as 一百五十 (jat1 baak3 ng5 sap6) and the line fails: a learner saying it right would be marked wrong. It is now 一百五十蚊 (jat1 baak3 ng5 sap6 man1). The harness itself also read 一百五 (jat1 baak3 ng5) as 105. Both go to BACKLOG.
- **Two notes broke the Chinese-in-English rule** (`jyutping-check.js` §10): a reading for "party" with no characters, and 畫畫 (waak6 waa2)'s two readings standing alone. Fixed.

## 2. What the AI review picked up

| Pass | What came back | What it changed |
|---|---|---|
| **A — Say it yourself** | Differs from the draft on 45 of 85 lines | Its point taken on 18 lines, each with another signal |
| **A2 — ChatGPT** | Differs on 52 of 85; four versions over 12 characters | Its point taken on 18 lines, each with another signal |
| **B — What does it say** | No meaning flag. **No prompt flag:** for all 20 learner lines its translation says what the lesson's English says. Eleven notes — register (嗎 (maa3), 邀請 (jiu1 cing2), 關門 (gwaan1 mun4)), aspect (學過 (hok6 gwo3)), and 聽歌 (teng1 go1) at karaoke | A third signal on two existing lines, a second on 閂門 (saan1 mun4) |
| **C — Rubric read** | Three flags: Friends 1 (E — "lunch" says more than 食飯 (sik6 faan6)), and Money chat 1 and 8 (S — a driver says 百二 (baak3 ji6), 百五 (baak3 ng5)). **Hobbies: "yes" to Q3** — dancing and "my hobby" there only to be there — and "mostly" to Q1 | The English of Friends 1, and the Hobbies chat rebuilt |

**A and A2 both differed from the draft on 37 lines.** Read one by one:

| Outcome | Lines |
|---|---|
| **Changed** — same point, two signals (new lines) or three (existing) | 18 |
| **Kept — my purpose led them there** | 5 — "with someone", "come with her", "with them", "accepted", "the one note" |
| **Kept — existing line, two signals where three are needed** | 4 — Hobbies 3, Meat 3, Money 2 and 5 |
| **Changed by William's ear** as the third signal | 1 — Friends 4 |
| **Kept — filler under the trial** | 5 |
| **Kept — different points** | 2 |
| **Rebuilt** | 2 — Hobbies chat 6 and 7 |

*Outside the 37:* Money 6 changed on pass A, pass B and A2's first version; Friends 1's English on pass C.

**Purpose-led agreements: 9** — the five above, and a led point inside four more lines where another point was taken or held ("going out" gave 出去 (ceot1 heoi3), "children" 小朋友 (siu2 pang4 jau5), "shopping" 買餸 (maai5 sung3), "propose" 不如 (bat1 jyu4)). Batch 4 had 12 and batch 5 had 15. §6 has what the reading list did and did not catch.

## 3. Settling, line by line

The full record is in the lesson sections at the end: 19 lines changed on review,
4 chat lines rebuilt, 1 English line changed, and 1 changed by William's ear; 60 stay. Every changed line is listed
with what it was.

**The Hobbies chat, rebuilt twice.** Pass C answered "yes" to Q3: "I'm not
dancing!" came from nowhere at karaoke, and "singing is my hobby" was a slot for
興趣 (hing3 ceoi3). Lines 4 to 7 were rewritten and reviewed again by fresh A, B
and C sessions on the Hobbies lesson alone. That round's C said "yes" to Q3 once
more — the new film line, 我寧願去睇戲 (ngo5 ning4 jyun6 heoi3 tai2 hei3) "I'd
rather see a film", was on neither the card nor the hitch. So the film became a
plan you already have, she asks you to come after it, and they leave at eleven.
A third set of sessions passed it: C answered "no" to Q3, every lesson word doing
work; B's readings matched; A agreed with line 4 and made only one-signal points
on 5 to 7. *Lesson:* a chat that must carry five lesson words needs them in the
scene card, not added line by line.

## 4. The filler trial

The trial stopped **five** agreements in batch 6, all cosmetic — a pronoun
added three times, a 呀 (aa3), a 咁 (gam2) — and a sixth inside a chat line
later rebuilt. **The bare-question exception never came up.** Across batches 4,
5 and 6: thirteen stopped, twelve cosmetic, and the thirteenth is the case the
exception covers. Your decision on making it a rule is still open.

## 5. For William

1. **Approve the batch.**
2. **Friends 4 turned an invitation down with 對唔住 (deoi3 m4 zyu6).** Both models
   wrote 唔好意思 (m4 hou2 ji3 si3), and Greetings' own note says 對唔住 (deoi3 m4
   zyu6) is for a real wrong. **William ruled by ear (2026-12-02): change it** — now
   唔好意思，改日啦。 (m4 hou2 ji3 si3, goi2 jat6 laa1.). School chat 7 changed the
   same way on two signals, being new.
3. **The taxi fares keep their full forms** *(William: agreed, 2026-12-02)*, 一百二十蚊 (jat1 baak3 ji6 sap6 man1)
   and 一百五十蚊 (jat1 baak3 ng5 sap6 man1). Pass C is right that a driver says
   百二 (baak3 ji6), but Say it back cannot match the short forms yet; that goes
   to BACKLOG as an app fix, after which these lines can shorten.
4. **Readings new to the app:** 淨係 (zing6 hai6) "only" and 成個 (seng4 go3) "the
   whole" — the spoken readings; the dictionary's first choices are zeng6 and sing4.
   **BBQ** is written in letters, read (bi1 bi1 kiu1), as "party" is.
5. **Friends 5 no longer says 多謝你嘅邀請 (do1 ze6 nei5 ge3 jiu1 cing2)**, which the
   playbook's classifier convention cites as a set phrase where 嘅 (ge3) stays
   right. The example is still true of the phrase; three reviewers simply
   preferred the verb. No change to the convention.

## 6. What this run says about the playbook

- **The purpose rule helped, but did not close it.** Purpose-led agreements went
  12 → 15 → 9. The reading list listed 1.2 words a line against 2.2–2.4 before,
  and turned up one real leak in drafting (Hobbies' card, "with the team").
  **Of the nine that still leaked, four were listed and I passed them as
  synonyms** — "children" for a line that says 細路 (sai3 lou6), "shopping" for
  買 (maai5) — and **five were hidden by the list's own ignore words**: "someone",
  "one", "out", "them", "with". Proposal: take those five off the ignore list,
  and read a listed synonym as a leak whenever it has a Cantonese word of its own.
- **The standing checks earned their keep on content**, twice before review: the
  spoken number, and the two notes.
- **A2's reply in a new layout** (five blocks) went straight into `compare.py`.
- **Pass C's chat questions are the strongest check on a chat.** They drove two
  rebuild rounds, and each time the reason held.

## 7. At release

`sw.js` to v177; `AUDIO_CACHE` to `cantonese-audio-v10`, because three existing
sentences are regenerated under their old names. **One audio run, before
committing:**

```
node tools/generate-audio.js --force=topic-friends-r1,topic-hobbies-r1,topic-meatseafood-r1,topic-money-r1,topic-school-r1,friends-t1-s04,friends-t1-s05,hobbies-t1-s04
```

63 clips: 40 chat lines, 20 new sentences and 3 changed ones. Friends 1's
clip does not change — only its English did. After the push,
`audio_release_check.py --base d4b77c7` (the last commit before v177).

Files: `data/topics/friends.json`, `hobbies.json`, `meatseafood.json`,
`money.json`, `school.json`; `data/char-jyutping.json`;
`tools/content-report.js` (the five leave `RETROFIT_PENDING`); `sw.js`; this
file, the draft, the A2 prompt and reply, and the log.

---

## Friends & Social

*Scene:* You and a friend. On the phone, early in the week. Wants: To get her to your party on Saturday, for your new job. Hitch: She works until eight that night. Ends: She'll come late, with a friend. *Setting:* Everyday life.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 我哋約星期六食飯。 (ngo5 dei6 joek3 sing1 kei4 luk6 sik6 faan6.) | We're meeting for a meal on Saturday. | **English changed:** pass C's flag — 食飯 (sik6 faan6) is any meal, so "lunch" said more than the Cantonese. A and A2 both wrote 約咗 (joek3 zo2) with someone else in it, led by the purpose's "with someone": one signal, so the Chinese and its clip stay. Was "We're meeting for lunch on Saturday." |
| 2 · kept | 你今晚得閒嗎？ (nei5 gam1 maan5 dak1 haan4 maa3?) | Are you free tonight? | Stays: pass B calls 嗎 (maa3) written-style; the house list has 嗎 (maa3) questions as fine. |
| 3 · kept | 我哋一齊出街啦！ (ngo5 dei6 jat1 cai4 ceot1 gaai1 laa1!) | Let's go out together! | Stays: one signal (A). |
| 4 · rewritten | 唔好意思，改日啦。 (m4 hou2 ji3 si3, goi2 jat6 laa1.) | Sorry, another day. | **Changed by William's ear** (2026-12-02), the third signal after A and A2: 唔好意思 (m4 hou2 ji3 si3) for turning an invitation down. Was 對唔住，改日啦。 (deoi3 m4 zyu6, goi2 jat6 laa1.) |
| 5 · rewritten | 多謝你邀請我。 (do1 ze6 nei5 jiu1 cing2 ngo5.) | Thank you for inviting me. | **Changed:** the verb, 邀請我 (jiu1 cing2 ngo5) — A, A2 and pass B, which called the old line formal: three signals on an existing line. Was 多謝你嘅邀請。 (do1 ze6 nei5 ge3 jiu1 cing2.) |
| 6 · new | 佢係我嘅好朋友。 (keoi5 hai6 ngo5 ge3 hou2 pang4 jau5.) | She's my good friend. | Stays: one signal (A). |
| 7 · new | 今晚有個party。 (gam1 maan5 jau5 go3 paa1 ti4.) | There's a party tonight. | Agrees. |
| 8 · new | 嚟我屋企玩啦！ (lai4 ngo5 uk1 kei2 waan2 laa1!) | Come over to my place! | Stays: one signal (A2). |
| 9 · new | 我哋去食飯慶祝吓。 (ngo5 dei6 heoi3 sik6 faan6 hing3 zuk1 haa5.) | We're going for a meal to celebrate. | **Changed:** add 吓 (haa5), "celebrate a bit" — A and A2. Both also added 出去 (ceot1 heoi3), led by the purpose's "going out": not taken. Was 我哋去食飯慶祝。 (ngo5 dei6 heoi3 sik6 faan6 hing3 zuk1.) |

### Chat — A party for the new job

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 星期六得唔得閒呀？ (sing1 kei4 luk6 dak1 m4 dak1 haan4 aa3?) | Are you free on Saturday? | Stays: A and A2 both add 你 (nei5) — a pronoun, filler under the trial. |
| 2 · Friend | 得閒呀，做咩？ (dak1 haan4 aa3, zou6 me1?) | Yes, I'm free — why? | Stays: one signal (A2). |
| 3 · You | 我開party慶祝份新工。 (ngo5 hoi1 paa1 ti4 hing3 zuk1 fan6 san1 gung1.) | I'm having a party to celebrate my new job. | **Changed:** the job's classifier, 份 (fan6) — A, and A2 in a version over 12 characters. Was 我開party慶祝新工。 (ngo5 hoi1 paa1 ti4 hing3 zuk1 san1 gung1.) |
| 4 · Friend | 恭喜晒！幾點呀？ (gung1 hei2 saai3! gei2 dim2 aa3?) | Congratulations! What time? | Stays: one signal (A). |
| 5 · You | 七點，喺我屋企。 (cat1 dim2, hai2 ngo5 uk1 kei2.) | Seven o'clock, at my place. | Stays: one signal (A2). |
| 6 · Friend | 我要做到八點。 (ngo5 jiu3 zou6 dou3 baat3 dim2.) | I have to work until eight. | **Changed:** 要 (jiu3) "have to" — A and A2; the line no longer needs 但係 (daan6 hai6). Was 但係我做到八點。 (daan6 hai6 ngo5 zou6 dou3 baat3 dim2.) |
| 7 · You | 唔緊要，你遲啲嚟啦。 (m4 gan2 jiu3, nei5 ci4 di1 lai4 laa1.) | Never mind — come later. | **Changed:** 遲啲嚟 (ci4 di1 lai4) "come later", in the usual order — A and A2. Was 唔緊要，嚟晏啲啦。 (m4 gan2 jiu3, lai4 aan3 di1 laa1.) |
| 8 · Friend | 好呀，我帶埋朋友嚟玩！ (hou2 aa3, ngo5 daai3 maai4 pang4 jau5 lai4 waan2!) | Great — I'll come along with a friend! | Stays: A and A2 wrote the same line, 我會帶個朋友一齊嚟 (ngo5 wui5 daai3 go3 pang4 jau5 jat1 cai4 lai4) — led by the purpose's "a friend will come with her": one signal. |

## Hobbies & Free Time

*Scene:* You and a colleague. At the office, at the end of the day. Wants: She wants you to come out singing tonight. Hitch: You can't sing, you've arranged to see a film tonight, and you're going hiking in the morning. Ends: You'll come after the film and take the photos; they'll leave at eleven. *Setting:* Work.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 我嘅興趣係影相。 (ngo5 ge3 hing3 ceoi3 hai6 jing2 soeng2.) | My hobby is photography. | Agrees. |
| 2 · kept | 你鍾意睇咩戲？ (nei5 zung1 ji3 tai2 me1 hei3?) | What kind of movies do you like? | Agrees. |
| 3 · kept | 週末一齊行山啦。 (zau1 mut6 jat1 cai4 haang4 saan1 laa1.) | Let's go hiking this weekend. | Stays: an existing line; A and A2 both add 去 (heoi3) — two signals where three are needed. Their 不如 (bat1 jyu4) was led by the purpose's "propose". |
| 4 · rewritten | 我細個學過跳舞。 (ngo5 sai3 go3 hok6 gwo3 tiu3 mou5.) | I learned to dance as a child. | **Changed:** add 過 (gwo3), a past experience — A, A2 and pass B: three signals on an existing line. Was 我細個學跳舞。 (ngo5 sai3 go3 hok6 tiu3 mou5.) |
| 5 · kept | 佢成日打機。 (keoi5 sing4 jat6 daa2 gei1.) | He plays video games all the time. | Agrees. |
| 6 · new | 我好鍾意聽歌。 (ngo5 hou2 zung1 ji3 teng1 go1.) | I really like listening to music. | Agrees. |
| 7 · new | 我瞓覺之前會睇書。 (ngo5 fan3 gaau3 zi1 cin4 wui5 tai2 syu1.) | I read before bed. | **Changed:** A and A2 wrote it word for word — 之前 (zi1 cin4) and the habit 會 (wui5). Nine characters with one lesson word: over the aim, inside the flag line. Was 我瞓覺前睇書。 (ngo5 fan3 gaau3 cin4 tai2 syu1.) |
| 8 · new | 我個女鍾意畫畫。 (ngo5 go3 neoi2 zung1 ji3 waak6 waa2.) | My daughter likes drawing. | Agrees. |
| 9 · new | 佢唱歌好好聽。 (keoi5 coeng3 go1 hou2 hou2 teng1.) | She sings really well. | Stays: one signal (A2). |

### Chat — Karaoke after work

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · Colleague | 今晚去唱歌，嚟唔嚟呀？ (gam1 maan5 heoi3 coeng3 go1, lai4 m4 lai4 aa3?) | We're going singing tonight — coming? | Stays: both add 一齊 (jat1 cai4) "with us" — led by the purpose's "with them": one signal. |
| 2 · You | 我唔識唱歌㗎。 (ngo5 m4 sik1 coeng3 go1 gaa3.) | I can't sing! | Agrees. |
| 3 · Colleague | 唔緊要，你可以聽歌。 (m4 gan2 jiu3, nei5 ho2 ji5 teng1 go1.) | Never mind — you can listen. | Stays: pass A says just 聽 (teng1) "listen", and pass B notes 聽歌 (teng1 go1) is listening to music — but 聽歌 (teng1 go1) is one of the chat's five lesson words, which the rule needs, and pass B reads it as listening to the others sing. |
| 4 · You | 我約咗人睇戲喎。 (ngo5 joek3 zo2 jan4 tai2 hei3 wo3.) | But I've arranged to see a film. | **Rebuilt.** Was 你成日去唱歌㗎？ (nei5 sing4 jat6 heoi3 coeng3 go1 gaa3?). Pass C said the chat's dancing and hobby lines were there only to use their words; the first rebuild's film line failed the same test, so the film became a plan you already have. Round 2: pass A agrees, and B and C pass it. |
| 5 · Colleague | 睇完先嚟，幫我哋影相啦！ (tai2 jyun4 sin1 lai4, bong1 ngo5 dei6 jing2 soeng2 laa1!) | Come after it — and take our photos! | **Rebuilt.** Was 係呀，唱歌係我嘅興趣。 (hai6 aa3, coeng3 go1 hai6 ngo5 ge3 hing3 ceoi3.) Round 2: pass A adds 戲 (hei3) — one signal. Ends with 啦 (laa1), pass C's round-1 point about a bare request. |
| 6 · You | 好啦，不過我聽朝要行山。 (hou2 laa1, bat1 gwo3 ngo5 ting1 ziu1 jiu3 haang4 saan1.) | OK — but I'm going hiking tomorrow morning. | **Rebuilt.** Was 咁我去，不過我唔跳舞！ (gam2 ngo5 heoi3, bat1 gwo3 ngo5 m4 tiu3 mou5!) Both rounds' pass A adds 去 (heoi3) — the same pass twice, one signal. |
| 7 · Colleague | 放心，十一點就走。 (fong3 sam1, sap6 jat1 dim2 zau6 zau2.) | Don't worry — we'll leave at eleven. | **Rebuilt.** Was 哈哈，你負責影相啦！ (haa1 haa1, nei5 fu6 zaak3 jing2 soeng2 laa1!) Round 2: pass A adds 我哋 (ngo5 dei6) — filler. |
| 8 · You | 好，冇問題！ (hou2, mou5 man6 tai4!) | OK, no problem! | Stays: one signal (A2). |

## Meat & Seafood

*Scene:* You and a friend. At your flat, the evening before a barbecue. Wants: To decide what to buy for the barbecue. Hitch: Mei, one of the guests, doesn't eat meat. Ends: Tofu, and more prawns and fish, go on the list. *Setting:* Everyday life.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 我鍾意食雞。 (ngo5 zung1 ji3 sik6 gai1.) | I like eating chicken. | Agrees. |
| 2 · kept | 呢條魚好新鮮。 (ni1 tiu4 jyu2 hou2 san1 sin1.) | This fish is very fresh. | Agrees. |
| 3 · kept | 你想要牛肉定豬肉？ (nei5 soeng2 jiu3 ngau4 juk6 ding6 zyu1 juk6?) | Do you want beef or pork? | Stays: an existing line; A and A2 both have 想食 (soeng2 sik6) — two signals where three are needed, and 想要 (soeng2 jiu3) is on the house list as fine. |
| 4 · kept | 我唔食羊肉。 (ngo5 m4 sik6 joeng4 juk6.) | I don't eat lamb. | Agrees. |
| 5 · kept | 蝦同蟹都好貴。 (haa1 tung4 haai5 dou1 hou2 gwai3.) | Prawns and crab are both expensive. | Agrees. |
| 6 · new | 燒鴨好好食。 (siu1 aap3 hou2 hou2 sik6.) | Roast duck is delicious. | Stays: one signal (A2). |
| 7 · new | 呢度嘅豆腐好滑。 (ni1 dou6 ge3 dau6 fu6 hou2 waat6.) | The tofu here is very smooth. | Stays: one signal (A). |
| 8 · new | 我食咗兩隻雞蛋。 (ngo5 sik6 zo2 loeng5 zek3 gai1 daan2.) | I ate two eggs. | Agrees. |
| 9 · new | 細路好鍾意食香腸。 (sai3 lou6 hou2 zung1 ji3 sik6 hoeng1 coeng2.) | Kids love eating sausages. | **Changed:** add 食 (sik6) "eating" — A and A2. Their 小朋友 (siu2 pang4 jau5) for 細路 (sai3 lou6) was led by the purpose's "children": not taken. Was 細路好鍾意香腸。 (sai3 lou6 hou2 zung1 ji3 hoeng1 coeng2.) |

### Chat — Shopping for a barbecue

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · Friend | 聽日BBQ要買啲咩呀？ (ting1 jat6 bi1 bi1 kiu1 jiu3 maai5 di1 me1 aa3?) | What do we need to buy for the BBQ tomorrow? | **Changed:** BBQ, as Hong Kong says it, and 要買啲咩 (jiu3 maai5 di1 me1) — A and A2. Was 聽日燒烤，買啲咩好？ (ting1 jat6 siu1 haau1, maai5 di1 me1 hou2?) |
| 2 · You | 香腸、雞翼同牛肉。 (hoeng1 coeng2, gai1 jik6 tung4 ngau4 juk6.) | Sausages, chicken wings and beef. | Stays: one signal (A2). |
| 3 · Friend | 阿美唔食肉㗎。 (aa3 mei5 m4 sik6 juk6 gaa3.) | Mei doesn't eat meat, you know. | Stays: one signal (A2). |
| 4 · You | 咁買啲豆腐啦。 (gam2 maai5 di1 dau6 fu6 laa1.) | Then let's buy tofu. | Stays: one signal (A2). |
| 5 · Friend | 佢食唔食海鮮㗎？ (keoi5 sik6 m4 sik6 hoi2 sin1 gaa3?) | Does she eat seafood? | Stays: one signal (A2). |
| 6 · You | 食，佢好鍾意食蝦。 (sik6, keoi5 hou2 zung1 ji3 sik6 haa1.) | Yes — she loves prawns. | Stays: A and A2 add 呀 (aa3) after the answer — a particle, filler under the trial. |
| 7 · Friend | 好，買多啲蝦同魚。 (hou2, maai5 do1 di1 haa1 tung4 jyu2.) | OK, we'll buy extra prawns and fish. | Stays: A and A2 add 咁 (gam2) — filler under the trial. |
| 8 · You | 我聽朝去買。 (ngo5 ting1 ziu1 heoi3 maai5.) | I'll go and buy it tomorrow morning. | **Changed:** drop the opening 好 (hou2) — A and A2. Their 買餸 (maai5 sung3) was led by the purpose's "shopping": not taken. Was 好，我聽朝去買。 (hou2, ngo5 ting1 ziu1 heoi3 maai5.) |

## Money & Banking

*Scene:* You and a taxi driver. In a taxi, pulling up at the end of your ride. Wants: To pay the fare of 120 dollars. Hitch: She takes cash only, and your one note is a 500. Ends: You get cash from a machine nearby and pay her 150. *Setting:* Travel.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 提款機喺邊度？ (tai4 fun2 gei1 hai2 bin1 dou6?) | Where is the ATM? | Agrees. |
| 2 · kept | 我要用現金。 (ngo5 jiu3 jung6 jin6 gam1.) | I'll use cash. | Stays: an existing line; A and A2 both wrote 畀現金 (bei2 jin6 gam1) "pay cash" — two signals where three are needed. |
| 3 · kept | 有冇散紙？ (jau5 mou5 saan2 zi2?) | Got any small change? | Stays: one signal (A2). |
| 4 · kept | 信用卡得唔得？ (seon3 jung6 kaat1 dak1 m4 dak1?) | Can I use credit card? | Stays: an existing line; A and A2 both asked 收唔收 (sau1 m4 sau1) — led by the purpose's "accepted". Pass B's 碌卡 (luk1 kaat1) is a different point. |
| 5 · kept | 唔該找錢畀我。 (m4 goi1 zaau2 cin2 bei2 ngo5.) | Please give me my change. | Stays: an existing line; A and A2 both wrote 找返 (zaau2 faan1) — two signals where three are needed. |
| 6 · new | 銀行幾點閂門？ (ngan4 hong4 gei2 dim2 saan1 mun4?) | What time does the bank close? | **Changed:** 閂門 (saan1 mun4), the everyday "close" — pass A and pass B, and A2's first version. Was 銀行幾點關門？ (ngan4 hong4 gei2 dim2 gwaan1 mun4?) |
| 7 · new | 我想開個戶口。 (ngo5 soeng2 hoi1 go3 wu6 hau2.) | I'd like to open an account. | Agrees. |
| 8 · new | 我匯錢畀我阿媽。 (ngo5 wui6 cin2 bei2 ngo5 aa3 maa1.) | I send money to my mum. | **Changed:** 我阿媽 (ngo5 aa3 maa1) — A and A2. Was 我匯錢畀媽媽。 (ngo5 wui6 cin2 bei2 maa1 maa1.) |
| 9 · new | 去邊度唱錢好？ (heoi3 bin1 dou6 coeng3 cin2 hou2?) | Where's a good place to change money? | Stays: one signal (A). |

### Chat — Cash only

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · Driver | 到喇，一百二十蚊。 (dou3 laa3, jat1 baak3 ji6 sap6 man1.) | Here we are — a hundred and twenty dollars. | Stays: pass C would say 百二蚊 (baak3 ji6 man1), the short form — one signal, and the short form cannot yet be matched in Say it back (BACKLOG). For William (§5). |
| 2 · You | 可唔可以用信用卡畀錢呀？ (ho2 m4 ho2 ji5 jung6 seon3 jung6 kaat1 bei2 cin2 aa3?) | Can I pay by credit card? | **Changed:** 可唔可以 (ho2 m4 ho2 ji5) "can I" — A and A2; A2's version, which keeps 信用卡 (seon3 jung6 kaat1) and adds 畀錢 (bei2 cin2). Was 我用信用卡，得唔得？ (ngo5 jung6 seon3 jung6 kaat1, dak1 m4 dak1?) |
| 3 · Driver | 唔得呀，淨係收現金。 (m4 dak1 aa3, zing6 hai6 sau1 jin6 gam1.) | No — cash only. | Stays: A and A2 add 我 (ngo5) — a pronoun, filler under the trial. |
| 4 · You | 我淨係有五百蚊紙。 (ngo5 zing6 hai6 jau5 ng5 baak3 man1 zi2.) | I've only got a five-hundred note. | Stays: both add 一張 (jat1 zoeng1) — led by the purpose's "the one note": one signal. |
| 5 · Driver | 我冇散紙找畀你呀。 (ngo5 mou5 saan2 zi2 zaau2 bei2 nei5 aa3.) | I haven't got the change to give you. | **Changed:** 找畀你 (zaau2 bei2 nei5) "give you as change" — A and A2; pass C had called the old line packed. Was 冇散紙找錢喎。 (mou5 saan2 zi2 zaau2 cin2 wo3.) |
| 6 · You | 前面有部提款機，等我一陣。 (cin4 min6 jau5 bou6 tai4 fun2 gei1, dang2 ngo5 jat1 zan6.) | There's a cash machine ahead — wait for me. | **Changed:** the machine's classifier 部 (bou6) — A and A2. Their versions ran to 13 characters, so only the classifier was taken. Was 前面有提款機，等我一陣。 (cin4 min6 jau5 tai4 fun2 gei1, dang2 ngo5 jat1 zan6.) |
| 7 · Driver | 好，我等你。 (hou2, ngo5 dang2 nei5.) | OK, I'll wait for you. | **Changed:** drop 喺度 (hai2 dou6) — A and A2. Was 好，我喺度等你。 (hou2, ngo5 hai2 dou6 dang2 nei5.) |
| 8 · You | 一百五十蚊，唔使找喇。 (jat1 baak3 ng5 sap6 man1, m4 sai2 zaau2 laa3.) | A hundred and fifty dollars — keep the change. | Stays: pass C would say 百五蚊 (baak3 ng5 man1) — one signal; this is the line the speech check caught in drafting (§1). For William (§5). |

## School & Studying

*Scene:* You and your son's teacher, Ms Wong. At the school gate, at pick-up time. Wants: She wants a word with you about his homework. Hitch: He hasn't handed any in all week, though he says he does it at school. Ends: You'll talk to him tonight; she says he's a good student. *Setting:* Home and family.

### Sentences

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · kept | 我去學校。 (ngo5 heoi3 hok6 haau6.) | I go to school. | Stays: one signal (A2). |
| 2 · kept | 我做緊功課。 (ngo5 zou6 gan2 gung1 fo3.) | I'm doing homework. | Stays: one signal (A2). |
| 3 · kept | 聽日有考試。 (ting1 jat6 jau5 haau2 si3.) | There's an exam tomorrow. | Agrees. |
| 4 · kept | 我同學好聰明。 (ngo5 tung4 hok6 hou2 cung1 ming4.) | My classmate is very smart. | Agrees. |
| 5 · kept | 我唔識答呢題。 (ngo5 m4 sik1 daap3 ni1 tai4.) | I don't know the answer to this question. | Stays: an existing line; A and A2 make different points. |
| 6 · new | 佢係英文老師。 (keoi5 hai6 jing1 man2 lou5 si1.) | She's an English teacher. | Agrees. |
| 7 · new | 呢間學校有好多學生。 (ni1 gaan1 hok6 haau6 jau5 hou2 do1 hok6 saang1.) | This school has lots of students. | Agrees. |
| 8 · new | 我喺大學讀書。 (ngo5 hai2 daai6 hok6 duk6 syu1.) | I study at university. | Agrees. |
| 9 · new | 我九點上堂。 (ngo5 gau2 dim2 soeng5 tong4.) | I have class at nine. | Agrees. |

### Chat — A word with the teacher

| Line | Chinese | English | Settled |
|---|---|---|---|
| 1 · You | 黃老師，你好！ (wong4 lou5 si1, nei5 hou2!) | Hello, Ms Wong! | Stays: A and A2 both wrote 王 (wong4) for 黃 (wong4) — the same name; the purpose's "Wong" fits either: one signal. |
| 2 · Teacher | 你好！想同你傾吓功課。 (nei5 hou2! soeng2 tung4 nei5 king1 haa5 gung1 fo3.) | Hello! I'd like a word about homework. | Stays: A and A2 add 我 (ngo5) — filler under the trial. |
| 3 · You | 佢有冇交功課呀？ (keoi5 jau5 mou5 gaau1 gung1 fo3 aa3?) | Has he been handing in his homework? | Agrees. |
| 4 · Teacher | 成個星期都冇交。 (seng4 go3 sing1 kei4 dou1 mou5 gaau1.) | Not once all week. | Stays: A opens with 冇呀 (mou5 aa3); A2 adds 佢 (keoi5) and 功課 (gung1 fo3). Different points. |
| 5 · You | 佢話佢喺學校做晒功課喎。 (keoi5 waa6 keoi5 hai2 hok6 haau6 zou6 saai3 gung1 fo3 wo3.) | He says he finishes all his homework at school! | **Changed:** say what he finishes, 功課 (gung1 fo3) — A and A2. Was 佢話喺學校做晒喎。 (keoi5 waa6 hai2 hok6 haau6 zou6 saai3 wo3.) |
| 6 · Teacher | 佢上堂成日傾偈。 (keoi5 soeng5 tong4 sing4 jat6 king1 gai2.) | In class, he's always chatting. | **Changed:** drop 嗰陣 (go2 zan6), with 佢 (keoi5) first — A and A2. Was 上堂嗰陣佢成日傾偈。 (soeng5 tong4 go2 zan6 keoi5 sing4 jat6 king1 gai2.) |
| 7 · You | 唔好意思，我今晚同佢傾吓。 (m4 hou2 ji3 si3, ngo5 gam1 maan5 tung4 keoi5 king1 haa5.) | Sorry — I'll have a word with him tonight. | **Changed:** 唔好意思 (m4 hou2 ji3 si3) and 傾吓 (king1 haa5) "have a word" — A and A2. Was 對唔住，我今晚同佢講。 (deoi3 m4 zyu6, ngo5 gam1 maan5 tung4 keoi5 gong2.) |
| 8 · Teacher | 好，佢係個好學生嚟㗎。 (hou2, keoi5 hai6 go3 hou2 hok6 saang1 lai4 gaa3.) | OK — he's a good student, you know. | Stays: one signal (A2). |
