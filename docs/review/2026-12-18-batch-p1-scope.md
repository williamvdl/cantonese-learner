# Batch P1 — scope: the new opening

*Scoped 2026-12-18 against v180, by `CONTENT_PLAYBOOK.md` steps 1–3, for
`docs/PROPOSAL-beginner-path.md` §8 item 1. Nothing here is drafted or built.
**Status: done — drafted, reviewed, approved and released at v181. The record
is `2026-12-18-batch-p1-review.md`.***

P1 is four pieces of content and one path change, released together:

| Piece | Kind | Playbook |
|---|---|---|
| Everyday Verbs | New tier-1 lesson | Steps 1–11 |
| Little Words | New tier-1 lesson | Steps 1–11 |
| Greetings | Retrofit, for lesson 1 | Steps 1, 3–11 (words audited 2026-11-13) |
| Building Sentences checkpoint chat | Rebuild — §4 | Steps 3–11 |
| The path change | Data and tooling | §5 |

---

## 1. §8's code checks — what the path change does

Measured in a scratch copy with the path change applied and both new lessons
as stubs (words only). **Nothing found changes the plan**; two small edits join
the release list (§5).

| Check | Finding |
|---|---|
| Registration | A topic file, `topics_index.json`, `categories.json` (`topic_map`, both to `everyday`), `sw.js` `TOPIC_KEYS`, the stage's `topics` and the path's `lessons`. **`content-report.js --check` already enforces all of it** (its invariants 1–8: orphan lessons, index drift, category map, precache list, stage numbering). `validate.js` checks none of it |
| Saved progress | Lessons are stored by topic and tier (`pronouns-t1`), checkpoints by id (`cp:beginner-s2-cp:words`) — never by position, so moving and inserting lessons loses nothing. **Nothing is locked** (the path screen says so), so no learner loses access. A learner past stage 1 sees Everyday Verbs as Home's "Next up"; a learner who finished the Building Sentences checkpoint keeps it finished, though the stage gains Little Words. The sentence-review cursor is a position, and the order is rebuilt from the pool each time, so a changed pool costs at most a repeat or a skip |
| "Lesson N of 41" | Counted from `path.lessons.length` — becomes 43 at P1 and 45 at P3 on its own. **But the path's `desc` hard-codes "across 11 themed chapters"** — to 12 |
| New stage id | `beginner-s12` — next free, contiguous, so no numbering warning |
| A checkpoint with no chat | Supported: it offers Words and Sentences. Talking About Time's Sentences pool is Days & Time's 10 — fills a run of 8 |
| Renaming Days & Time (P2) | The label lives in `time.json` `meta.label`, `topics_index.json`, and the fixture `tools/asr-testset.json` (`topicLabel`). Progress and audio hang on the key `time`, which does not change. Safe |
| Standing checks over the new path | All eleven exit 0. `sentence-pool-harness.js` walks 16 stages (was 15), smallest pool 10 — the new stage. `content-report.js --check` fails only on the two stubs' missing sentences, as expected |
| A DESIGN_DECISIONS row | **Recommend none.** v156's reorder (Saying More moved third) got none; the register is UX and visual design, and the path order is content |

## 2. Step 1 — the two new lessons through the entry gate

Both pass spec §2's three tests. Gate 2 — *the words belong together* — is met
by scene rather than domain, as for Me You & Them and Sentence Particles: a
friend visiting your flat uses most of Everyday Verbs (come in, sit, eat,
drink, have, watch); finding seats somewhere uses most of Little Words (here,
there, too, first, again, not).

**Everyday Verbs — 12, as proposed.** 有 (jau5), 冇 (mou5), 去 (heoi3), 嚟
(lai4), 食 (sik6), 飲 (jam2), 睇 (tai2), 做 (zou6), 返 (faan1), 坐 (co5), 行
(haang4), 瞓覺 (fan3 gaau3). Within the 10–12 default. No clash with any word
list. 去 (heoi3) and 返 (faan1) are a classic beginner pair, but the difference
is concrete — 返 (faan1) is going back somewhere you belong, 返工 (faan1 gung1)
not 去工 (heoi3 gung1) — so a sentence note carries it (spec §3.6 is about pairs a beginner
cannot tell apart). **Not added:** 到 (dou3) goes to Directions and Transport
(proposal §2C); 畀 (bei2) is for More Everyday Verbs' scoping in P3.

**Little Words — 14 proposed; two problems, one fix (§6, decision 1).**
- **14 is over the spec.** §3.2 allows 13–18 only for a naturally closed set;
  this is not one. 12 is the ceiling.
- **咁 (gam3) "so" is the wrong one of its two readings.** The corpus uses 咁 (gam2) "then, well"
  29 times and 咁 (gam3) 11. Teaching gam3 leaves the real gap open — and the
  measure, which counts by character, would then credit every gam2 as taught.
  Teaching gam2 instead does not work: it is a connective, sentences may not
  carry one (§4.5), and a 12-word lesson must use every word in a sentence.
  It is also on the filler list, and step 2's first reviewer chose 好 (hou2)
  for "so".
- **The fix: drop 咁 (gam3) and 一陣 (jat1 zan6)** — the least used of the
  rest (2 lessons, 3 lines). That leaves 12: 唔 (m4), 都 (dou1), 太 (taai3), 晒
  (saai3), 先 (sin1), 再 (zoi3), 真係 (zan1 hai6), 成日 (seng4 jat6), 少少
  (siu2 siu2), 喺 (hai2), 呢度 (ni1 dou6), 嗰度 (go2 dou6).

Two notes for drafting, not decisions: 喺 (hai2), 呢度 (ni1 dou6) and 嗰度 (go2
dou6) stay in Location's word list too — a word taught twice already happens
(唔該 (m4 goi1) is in three lists). And 都 (dou1) and 真係 (zan1 hai6) are on
the filler list: in this lesson they are the point, so compare them by hand at
review, as batch 8 did its particles.

**Topic keys, proposed:** `verbs` and `littlewords` — short, like
`meatseafood`; P3 would be `moreverbs`. Free to change until release, fixed
after (progress and audio filenames hang on them).

## 3. Step 2 — the word check, run

Both new lists, all 26 words (the two to drop included), by the 2026-11-13
audit's method: two fresh reviewer sessions plus HKCanCor.

| Signal | Result |
|---|---|
| Say the word — meanings only | The app's word first for 25 of 26. "So" → 好 (hou2). Second choices: 瞓 (fan3), 又 (jau6), 有啲 (jau5 di1) |
| Check the word — the app's words | 26 of 26 ok, no reading flagged |
| HKCanCor | Every word present, in the corpus's own spellings: 嚟 (lai4) as 來 (lai4), 呢度 (ni1 dou6) as 哩度 (li1 dou6) |

**No candidates** under the two-signal rule. 咁 (gam3) had one signal, recorded
and not asked — and leaves the list anyway under §2.

## 4. Step 1 — the Greetings retrofit and the checkpoint chat

**Greetings at lesson 1 against the stage-1 ceilings** (≤ 25% untaught in
sentences, ≤ 35% in the chat). With only its own ten words taught, today it is
**67% and 81%**.

| Line | Untaught now | Mark |
|---|---|---|
| s01 你好！我叫William。 (nei5 hou2! ngo5 giu3 William.) | 67% | Rewrite — also the William line |
| s02 早晨！你好嗎？ (zou2 san4! nei5 hou2 maa3?) | 75% | Rewrite |
| s03 多謝，再見！ (do1 ze6, zoi3 gin3!) | 0% | **Keep** |
| s04 對唔住，我遲到咗。 (deoi3 m4 zyu6, ngo5 ci4 dou3 zo2.) | 80% | Rewrite |
| s05 你好！好高興認識你！ (nei5 hou2! hou2 gou1 hing3 jing6 sik1 nei5!) | 86% | Rewrite |
| s13 各位，晚上好！ (gok3 wai2, maan5 soeng6 hou2!) | 67% | Rewrite |
| s14 唔該借借。 (m4 goi1 ze3 ze3.) | 67% | Rewrite |
| s15 唔緊要，慢慢嚟。 (m4 gan2 jiu3, maan6 maan6 lai4.) | 75% | Rewrite |
| s16 係，我就係。 (hai6, ngo5 zau6 hai6.) | 50% | Rewrite |
| s17 唔係，我唔係老師。 (m4 hai6, ngo5 m4 hai6 lou5 si1.) | 50% | Rewrite |
| Chat, 8 lines, a new neighbour in the lift | 81% | Rebuild to 4–6 lines; its opening two, 對唔住！ (deoi3 m4 zyu6!) and 唔緊要。早晨！ (m4 gan2 jiu3. zou2 san4!), pass at 0% and can stay. The William line goes with the rest |

**What the ceiling means at lesson 1.** Nine of ten sentences go. Ten
sentences of about four words leave room for roughly one helper word in each —
so Greetings becomes lines built from greetings themselves (a greeting and a
reply, a thanks and a goodbye), with a little room for a name or one more word.
Two measuring quirks to write around honestly, not to exploit: a word in no
word list is counted one character at a time (借借 (ze3 ze3) costs two), and
Latin letters are not counted at all, so an English stock name is free.

**The Building Sentences checkpoint chat needs a rebuild, not a trim.** It is
a scene about arranging to meet, and **5 of its 10 lines carry time words
that now come after it**: 星期六 (sing1 kei4 luk6) and 朝早 (ziu1 zou2) from
Days & Time, and 而家 (ji4 gaa1) and 十點 (sap6 dim2), which go to When & How
Long in P2. It also draws on nothing from Little Words. So it gets a new scene
card covering the new five lessons, and goes through review with the batch
(§6, decision 2).

## 5. The path change — the release list

- `learning_paths.json`: the lesson order Greetings, Me You & Them, Everyday
  Verbs, Yes/No, Numbers, Useful Phrases · Questions, Particles, Little Words,
  Tense, Classifiers · Days & Time; stage 1 and 2 `topics` to match; a new
  stage `beginner-s12`, *Talking About Time*, after stage 2, holding `time`,
  checkpoint `beginner-s12-cp` with `wordCap` 25 and no chat; the path's
  `desc` to "12 themed chapters".
- `topics_index.json`, `categories.json`, `sw.js` `TOPIC_KEYS` (and its
  comment, 42 → 44 keys), `sw.js` version bump.
- `path_convos.json`: the rebuilt `beginner-s2` chat.
- `content-report.js`: the ceilings in `--check`, read from the stage each
  lesson sits in, and the 4–6 line exception for stage-1 chats.
  **Seven existing lessons will be over the ceilings at P1 and are not fixed
  until P4:** Me You & Them (chat 41%), Yes/No (36% / 56%), Numbers (45% /
  38%), Useful Phrases (49% / 54%), Asking Questions (39% / 60%), Sentence
  Particles (sentences 39%) and Classifiers (chat 51% — 49% when
  measured with 14 Little Words; dropping 咁 (gam3) put it back in its count). So `--check` carries
  them in a `RAMP_PENDING` list — the same shape as `RETROFIT_PENDING`,
  reported, failing when a listed lesson starts to pass — while the three P1
  lessons must pass outright. Verb Tense (27% / 35%) and Days & Time (24% /
  20%) already pass.
- CONTENT.md §3 and spec §4.10: the wording, and the pending list.

## 6. Decisions — settled by William, 2026-12-18

1. **Little Words is 12 words: 咁 (gam3) and 一陣 (jat1 zan6) are dropped** —
   §2. The rejected alternative was keeping 14 as a recorded exception to
   §3.2, which would have left the wrong 咁 (gam3) in.
2. **The Building Sentences checkpoint chat is rebuilt in P1** — §4, on a new
   scene card (§9). The rejected alternative was leaving it until P2, with the
   checkpoint testing five lines of words the learner has not met.

## 7. A correction to the proposal

**唔該 (m4 goi1) is already taught at the start of the path.** It is a word in
Greetings (`greetings-005`) and Yes/No (`yesno-007`) as well as Modal Verbs,
and `--untaught` counts it taught from Greetings. The proposal's §2B row, its
decision 7 and P4 ("Yes/No's 唔該 (m4 goi1) move"), and the BACKLOG line say it is first
taught at lesson 11 and needs moving to Yes/No. It does not; at most, P4 drops
the duplicate from Modal Verbs' word list.

## 8. Next

Step 4, the drafts — sentences first, each aimed at a word not yet used, then
the chat — measured line by line against the ceilings as they are written,
each line with its purpose.

## 9. Step 3 — the scene cards

Written to the ceilings: a stage-1 chat runs 4–6 lines with the hitch
optional, so the two stage-1 cards keep the hitch small. Each card names
things the way its chat will, since both review passes read it (playbook
step 4). None repeats a scene in the app; the near misses were Yes/No's seat
on the bus, Sentence Particles' friend visiting a new flat, the café scene of
batch 8b, and "Making weekend plans", which the intermediate
path's first checkpoint also uses.

**Greetings** — retrofit, lesson 1, keeps today's scene, cut to 4–6 lines.
*Scene:* You and a neighbour you haven't met. In the lift of your building,
one morning. Wants: To say hello. Hitch: You bump into her as you step in.
Ends: You say goodbye when the lift reaches her floor. *Setting:* Everyday
life.
*Why kept:* its opening two lines already pass at 0%, and bumping into
someone is what sorry and it's-OK are for. The mistaken name and the "I've
just moved in" line go — they are where the untaught words were.

**Everyday Verbs** — new, lesson 3.
*Scene:* You and your young daughter. At home, one evening. Wants: To get her
to bed. Hitch: She says she wants to eat something first. Ends: She has a drink
and goes to sleep.
*Setting:* Home and family.
*Changed at review:* the hitch is now "She asks for something to drink first"
(review document, *Review*). *Changed at drafting from "your young son":* the other speaker in a chat is
always voiced female (CONTENT.md §3, the voice casting), so a son would be read
by a woman's voice. Colors' chat already has a daughter, in another scene.
*Why this scene:* bedtime asks for 瞓覺 (fan3 gaau3), 食 (sik6), 飲 (jam2),
睇 (tai2) and 做 (zou6) without bending, in short commands a parent really
gives.

**Little Words** — new, lesson 9.
*Scene:* You and your partner. At home, about to go out. Wants: To find the
keys. Hitch: They're not on the table, and not in your bag either. Ends:
They've been in your pocket all along. *Setting:* Home and family.
*Why this scene:* looking for something is made of 喺 (hai2), 呢度 (ni1
dou6), 嗰度 (go2 dou6), 唔 (m4) and 都 (dou1), and a partner's exasperation
brings 成日 (seng4 jat6) and 真係 (zan1 hai6). Not the stage-8 checkpoint's
"Getting ready to go out", which is about dressing, nor Location's phone call.

**Building Sentences checkpoint chat** — rebuilt, after lesson 11.
*Scene:* You and a friend. In a bookshop, one afternoon. Wants: To buy a book.
Hitch: She has read the one you pick up. Ends: She'll lend you hers, so you
don't buy it. *Setting:* Everyday life.
*Why this scene:* it reviews the stage's five lessons with no time words —
asking why (Asking Questions), 過 (gwo3) for having read it (Verb Tense), 本
(bun2) in 呢本 (ni1 bun2) "this one" (Classifiers), 呀 (aa3) and 喇 (laa3)
(Sentence Particles), and 唔 (m4) and 晒 (saai3) (Little Words). 10 lines, the
learner taking half, as today.
*Changed at drafting:* the hitch said she had "already" read it — a watch-list
word that led reviewers to 已經 (ji5 ging1) in batch 4, and the card goes to
them too.
