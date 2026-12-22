# IN_PROGRESS — Tea House Cantonese Learner

*Only what's actively being worked on right now, with the reasoning and open
questions behind it. Meant to be short-lived — when a piece ships, fold its
outcome into STATUS.md and clear this file back down for the next thing.*

Last updated: 2026-12-22 · sw.js at v184

## Nothing being built

**The beginner path is complete.** `docs/PROPOSAL-beginner-path.md` shipped in four
parts: P1 at v181, P2 at v182, P3 at v183 and P4, the ramp retrofit, at v184. Outcomes
are in STATUS.md; each part's record is in `docs/review/`.

## Waiting on William

**1. v184's audio, before the commit.** One command and nine deletions, both in
STATUS's v184 row. After the push, check it with
`python3 tools/content-batch/audio_release_check.py --base d7be3e0`. Expect 58 clips
changed, and the nine deletions listed below them.

**2. One phone QA for the whole block, v181 to v184.** In path order. It replaces the
separate lists for v181, v182 and v183.

*Screens that changed:*
- **The path:** 45 lessons in 12 stages. First Words opens with Greetings, Talking
  About Time is third, and Saying More opens with More Everyday Verbs.
- **1 Greetings:** the new word 呀 (aa3), and 係唔係呀？ (hai6 m4 hai6 aa3?) "Is it?".
- **2 Me You & Them:** the chat is now 6 lines and ends 呢個係你哋嘅！ (ni1 go3 hai6 nei5
  dei6 ge3!).
- **3 Everyday Verbs:** 嚟，坐啦！ (lai4, co5 laa1!) plays its new clip.
- **4 Yes/No & Politeness:** the new word 冇問題 (mou5 man6 tai4), three rewritten
  sentences, and the bus-seat chat at 6 lines.
- **5 Numbers:** the new word 個 (go3), five rewritten sentences, and chat lines 1, 3, 5
  and 6.
- **6 Useful Phrases:** the new word 唔好意思 (m4 hou2 ji3 si1), three new or rewritten
  sentences, and the bakery chat at 6 lines.
- **First Words checkpoint:** the *Visiting a neighbour* chat, 8 lines. None should
  play the old market.
- **7 Asking Questions:** the note at the top, sentences 3 and 5, and the last four
  chat lines, where he comes home.
- **8 Sentence Particles:** 係囉！ (hai6 lo1!), 你係陳太嗎？ (nei5 hai6 can4 taai2 maa3?) and
  好貴喎！ (hou2 gwai3 wo3!); chat lines 5 and 8.
- **9 Little Words:** the whole lesson, new at v181.
- **10 Verb Tense:** chat lines 4, 6 and 7.
- **11 Classifiers:** the new word 間 (gaan1) where 呢個 (ni1 go3) was, the restaurant
  sentence, and chat lines 3 to 6.
- **12 When & How Long:** the whole lesson and *TV before dinner*, new at v182.
- **13 Days & Dates:** the name, the 📅 icon, and the Friday and next-month sentences.
- **Talking About Time checkpoint:** the *Booking a haircut* chat.
- **14 More Everyday Verbs:** the whole lesson and *Someone was looking for you*, new at
  v183.
- **Saying More checkpoint:** the *Which photo?* chat. None should play the old coat.
- **36 Transport:** chat line 4, "one hour".

*Screens sharing the changed code or data — confirm only:*
- One changed chat in Read, Speak and Recall, and with *Play whole chat*.
- One changed lesson's quiz, and the First Words and Building Sentences checkpoints'
  Words and Sentences.
- Days & Dates still shows complete if Days & Time was.
- Topics: the four new lessons sit in Everyday Essentials.
- Text only, no new audio: 唔好意思 (m4 hou2 ji3 si1) in Family, Friends and School, and
  嘩 (waa3) in Food's last chat line.

**3. Older QA, v170 to v180.** *Replaced by the list above:* all of v172 (the Read ·
Speak · Recall selector) and v179; Classifiers and Numbers from v173; Greetings and
唔緊要 (m4 gan2 jiu3) from v176; Useful Phrases and Yes/No from v178; and Me You & Them
and Days & Time from v180. v174 was done on 2026-11-27. *Still standing — a listen
through each lesson and its chat, whenever it comes up in use:*
- **15 to 17:** Modal Verbs, Adjectives, Comparisons.
- **18 to 24:** Food & Dishes, Meat & Seafood, Fruit & Vegetables, Drinks, Restaurant,
  Cooking, Shopping.
- **25, 27, 29 to 31:** Colors, Weather, Friends, Feelings, and Body Parts (sentence 5
  and chat line 3 only).
- **32 to 38:** Home, Clothing, Location, Directions, Transport, Attractions, Hotels.
- **39 to 45:** Office, School, Technology, Money, Hobbies, Sports, Emergencies.

## What could come next — William's call

Everything here is in BACKLOG.md with its detail.
- **The small app release:** Slow at 85% (DES-68), the speed remembered, and perhaps new
  words marked "just listen".
- **Easier first steps:** lessons split into bites, and a two-minute starter. Mockups
  first.
- **Three people with no Cantonese try lessons 1 and 2.**
- **The three tier-2 rounds** still on `RETROFIT_PENDING`: `feelings`, `greetings` and
  `numbers` — 5 sentences and 4 words, by CONTENT_SPEC_TIER2.md.

**Open questions:**
- A rewritten sentence keeps its ID, so a learner's saved progress follows it onto a
  different sentence. Accepted each time so far; v184 did it 16 times (BACKLOG, Content).
- Whether pass A2 is right more often than Claude, or only different (BACKLOG, Content).

## Standing checks — twelve: eleven exit 0, `dup-css.js` exits 1 on four known

1. `validate.js` · `jyutping-check.js` · `wiring-check.js` · `nav-harness.js` ·
   `tier-harness.js` · `sentence-pool-harness.js` · `sentence-review-harness.js` ·
   `snapshot-harness.js` · `asr-replay-harness.js` · `speech-silence-harness.js` ·
   `dead-css.js` — all exit 0 at v184.
2. `dup-css.js` exits 1, as it has since v152: its Check A gates on any same-selector
   duplicate, and the four it finds are the known rule-splits in BACKLOG. Check B is
   informational: structural 142 at v184, unchanged since v172.

For content, run `content-report.js --check` and `build-char-jyutping.js --check` too.
Both pass at v184.
