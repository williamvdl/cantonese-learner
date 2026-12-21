# Batch P2 — scope: Talking About Time

*Scoped 2026-12-20 against v181, by `CONTENT_PLAYBOOK.md` steps 1–2, for
`docs/PROPOSAL-beginner-path.md` §8 item 2, following P1's record
(`2026-12-18-batch-p1-*`). Nothing here is drafted or built.
**Status: step 2 done; §6's four decisions settled by William on 2026-12-21. Drafting
and review are recorded in `2026-12-21-batch-p2-review.md`.***

P2 is three pieces of content, released together:

| Piece | Kind | Playbook |
|---|---|---|
| When & How Long | New tier-1 lesson, first in Talking About Time | Steps 1–11 |
| Days & Dates | Days & Time reshaped: five words and two sentences out, two sentences in, renamed | Steps 1, 3–11 (its 13 remaining words were audited 2026-11-13) |
| Talking About Time checkpoint chat | New, `beginner-s12` | Steps 3–11 |

---

## 1. Checking the plan against the code

Measured in a scratch copy with When & How Long as a stub (the proposal's 17
words, plus the two moved sentences) and Days & Time cut to 13 words and 8
sentences. **Two findings change the plan. Both are small** (§6, decisions 2
and 4). The rest confirm it.

| Check | Finding |
|---|---|
| **Moved words: new IDs or old** | **The proposal is silent; the corpus has a precedent.** Eight words that once moved out of `food` kept their IDs — `food-003` sits in Drinks, `food-006` in Meat & Seafood — and `validate.js` permits it: only a file's own-prefix IDs count against its `_idSeq`. Keeping `time-001`, `-002`, `-003`, `-011` and `-012` means no word audio regenerated (clips are `audio/words/{id}.mp3`) and the IDs stay stable, which is their purpose. New IDs would cost 5 clips and 5 deletions. Recommend keeping them (§6, decision 2) |
| Moved sentences | New sids, as the proposal settled — minted in lesson order, so `when-t1-s05` and `-s08`. A sid in another topic's file would tangle `_sidSeq`, which `validate.js` takes from every sid in the file whatever its prefix. 2 clips made on a plain run; `time-t1-s03` and `-s04` deleted |
| `patterns.json` | Drills 053–055 reference the moved words, and `validate.js` would have failed on the move. **No longer P2's concern:** the drills were archived on 2026-12-21 (`archive/patterns/`), outside every check, and their README lists these three for a revival |
| Saved progress | Lesson progress is `time-t1`; the key does not change, so Days & Dates keeps a learner's completion, as every retrofit has. Sentence-review progress is by sid: the two moved sentences start fresh. **A word-review bin entry for a moved word is dropped silently** — the bin stores the topic key, and `time` no longer holds the word. At most five entries for one learner; accepted, not fixed |
| The rename | `time.json` `meta.label` and `topics_index.json`. **`tools/asr-testset.json` stays as it is** — it is the generated, frozen input of the closed tone probe, and v157 left it alone for the same reason. IN_PROGRESS and P1's scope §1 listed it as a place the rename touches; it is not |
| `inject.py` | **Cannot remove a sentence** — it rewrites and appends only. Days & Dates loses two, so the draft format gains a `remove` key (a list of sids), read by `inject.py`, `verify.py` and `packets.py`; `audio_release_check.py` already lists a deleted clip. Tools only |
| A new lesson's words | `inject.py` writes sentences and the chat, never words, so the topic file is made by hand with its words first — as P1 did for `verbs` and `littlewords` |
| The checkpoint chat | A stage finds its chat through `checkpoint.convo` in `learning_paths.json` (`app.js` 130). `beginner-s12-cp` has none, so it gains `"convo": "beginner-s12"` alongside the draft's `CHECKPOINTS` entry, which `inject.py` writes to `path_convos.json` |
| Registration | `data/topics/<key>.json`, `topics_index.json` (both entries, and Days & Dates' count 18 → 13), `categories.json` (`everyday`), `sw.js` `TOPIC_KEYS` (44 → 45, and its comment), stage `beginner-s12`'s `topics` and the path's `lessons`. `content-report.js --check` enforces it all. Lessons 43 → 44 |
| **Days & Dates against the ceilings** | **Passes untouched: 24% / 22% untaught** (stage 3: 35% / 45%). Its 8 sentences and chat still carry a lesson word each, and every one of its 13 words is used. 13 words is a closed set (days and months, spec §3.2), so it needs 10 sentences — **the two new ones are for the count only.** The chat keeps 6 lesson words, the minimum; 夜晚 (je6 maan5) and 聽日 (ting1 jat6) in it are taught one lesson earlier |
| The two moved sentences in When & How Long | 14% untaught — only 見 (gin3), which More Everyday Verbs teaches in P3 |
| The checkpoint's Words activity | `wordCap` 25. With 17 + 13 words, 25 of 30 reviewed; with 12 + 13, all 25 |
| Standing checks over the stub | `content-report.js --check` fails only on the stub's missing sentences and chat, as expected |

## 2. Step 1 — When & How Long through the entry gate

**It passes all three tests.** A learner wants "now", "tonight" and "what
time?" in the first weeks; the words belong to one situation — fixing when;
and every one works in a four-character sentence.

**The proposal's 17 words break the spec's word count (§6, decision 1).** §3.2
allows 13–18 only for a naturally closed set, and P1 cut Little Words from 14
to 12 on exactly that rule. The time words are a closed set in parts — today,
tomorrow, yesterday; morning, afternoon, night — but not as a whole: 早 (zou2)
"early", 遲 (ci4) "late" and 聽朝 (ting1 ziu1) "tomorrow morning" are not part
of any set a learner would miss.

**How much the corpus leans on each** (lines in other lessons, then HKCanCor):

| Word | Lines | HKCanCor | Word | Lines | HKCanCor |
|---|---|---|---|---|---|
| 而家 (ji4 gaa1) | 16 | 390 | 早 (zou2) | 5, all 早啲 (zou2 di1) | 34 |
| 今日 (gam1 jat6) | 24 | 35 | 遲 (ci4) | 3 | 21 |
| 聽日 (ting1 jat6) | 17 | 15 | 點 (dim2) o'clock | 17 | (all senses) |
| 琴日 (kam4 jat6) | 3 | 13 | 幾點 (gei2 dim2) | 5 | 4 |
| 今晚 (gam1 maan5) | 19 | 11 | 半 (bun3) | 1, as "half" | 40 |
| 聽朝 (ting1 ziu1) | 3 | 1 | 分鐘 (fan1 zung1) | 2 | 30 |
| 朝早 (ziu1 zou2) | 1 | 5 | 鐘頭 (zung1 tau4) | 0 | 16 |
| 下晝 (haa6 zau3) | 0 | 0 | 幾耐 (gei2 noi6) | 2 | 11 |
| 夜晚 (je6 maan5) | 1 | 11 | | | |

Durations are rare in the corpus *because* no lesson teaches them — the gap the
proposal found — so the line counts rank the "when" words and say little about
the clock.

**Recommended: 12 words.** *When:* 而家 (ji4 gaa1), 今日 (gam1 jat6), 聽日 (ting1
jat6), 琴日 (kam4 jat6), 今晚 (gam1 maan5), 朝早 (ziu1 zou2), 夜晚 (je6 maan5).
*The clock:* 點 (dim2), 幾點 (gei2 dim2). *How long:* 分鐘 (fan1 zung1), 鐘頭
(zung1 tau4), 幾耐 (gei2 noi6). **Out:** 聽朝 (ting1 ziu1), which a learner with
聽日 (ting1 jat6) and 朝早 (ziu1 zou2) can work out — the proposal's own reason
for leaving out 聽晚 (ting1 maan5); 早 (zou2) and 遲 (ci4), which are adjectives
and used mostly as 早啲 (zou2 di1) and 遲到 (ci4 dou3); 半 (bun3), which a
sentence can carry in 三點半 (saam1 dim2 bun3) with a note; and 下晝 (haa6 zau3),
used nowhere. The five words from Days & Time all stay, so no taught word
leaves the path, and the stage totals 25 — what its checkpoint can review.

**The alternatives:** 13, adding 下晝 (haa6 zau3) so the parts of the day are
whole, as a closed set; or the proposal's 17, recorded as an exception to §3.2.

**Notes for drafting, not decisions:**
- 點 (dim2) "o'clock" shares its character with 點解 (dim2 gaai2) "why" and 點樣
  (dim2 joeng2) "how", which Questions teaches. Different words, not a pair a
  beginner confuses (§3.6), but the measure counts a one-character word inside a
  longer one, so check its use by eye.
- Teaching 點 (dim2) beside 鐘頭 (zung1 tau4) is the point: 三點 (saam1 dim2) is
  three o'clock, 三個鐘頭 (saam1 go3 zung1 tau4) three hours. The 鐘頭 note says
  一個鐘 (jat1 go3 zung1) is also heard (proposal §5).
- 鐘頭 (zung1 tau4) needs 個 (go3) — 三個鐘頭 (saam1 go3 zung1 tau4) — taught
  in Classifiers, lesson 11.

**Topic key, proposed: `when`.** Short, like `verbs`; free to change until
release, fixed after.

## 3. Step 2 — the word check, run

All 17 proposed words, by the 2026-11-13 audit's method: two fresh reviewer
sessions plus HKCanCor. The five from Days & Time were audited then and have not
changed; they went in for context.

| Signal | Result |
|---|---|
| Say the word — meanings only | The app's word first for 17 of 17. Second choices: 依家 (ji1 gaa1), 尋日 (cam4 jat6), 聽日朝早 (ting1 jat6 ziu1 zou2), 朝頭早 (ziu1 tau4 zou2), 晏晝 (aan3 zau3) for 下晝 (haa6 zau3), 晚黑 (maan5 hak1), 晏 (aan3) for "late in the day", 點鐘 (dim2 zung1), 幾點鐘 (gei2 dim2 zung1), and 個鐘 (go3 zung1) for 鐘頭 (zung1 tau4) |
| Check the word — the app's words | 17 of 17 OK, no reading flagged |
| HKCanCor | Every word present except 下晝 (haa6 zau3) — 0, against 晏晝 (aan3 zau3) 7 and 下午 (haa6 ng5) 1. 鐘頭 (zung1 tau4) 16 against 小時 (siu2 si4) 2; 而家 (ji4 gaa1) 390 against 依家 (ji1 gaa1) 2 |

**No candidates** under the two-signal rule, which needs the check pass to flag
the word. Recorded and not asked: 下晝 (haa6 zau3) has two signals that point
the same way — the say pass's second choice and the corpus both have 晏晝 (aan3
zau3) — but not the one the rule requires. It leaves the list under the
recommendation in §2 anyway; if William keeps 13 words, it is worth his ear.

## 4. Days & Dates — what changes

| | Now | After P2 |
|---|---|---|
| Words | 18 | 13: the seven days, 月 (jyut6), 號 (hou6), 年 (nin4), 上個月 (soeng6 go3 jyut6), 下個月 (haa6 go3 jyut6), 生日 (saang1 jat6) |
| Sentences | 10 | 8 kept as they are, 2 new — 10 |
| Out | — | 今日 (gam1 jat6), 聽日 (ting1 jat6), 琴日 (kam4 jat6), 朝早 (ziu1 zou2), 夜晚 (je6 maan5); s03 聽日朝早見。 (ting1 jat6 ziu1 zou2 gin3.) and s04 夜晚十點瞓覺。 (je6 maan5 sap6 dim2 fan3 gaau3.) |
| Chat, *Grandma's birthday* | 8 lines | Kept as it is: 6 of 13 lesson words, the minimum |
| Label | Days & Time | Days & Dates. The icon could become 📅 (calendar), with When & How Long taking 🕐 (clock) — §6, decision 3 |

Kept lines still go to the reviewers, unmarked, as in every batch. The two new
sentences are aimed at the words the 8 kept sentences use least — 星期五 (sing1
kei4 ng5) and 下個月 (haa6 go3 jyut6), now only in the chat.

## 5. Release list, as far as it is known

- `data/topics/when.json` (new) and `time.json` (words, sentences, label).
- `learning_paths.json`: `when` before `time` in `beginner-s12`'s `topics` and
  the path's `lessons`; `"convo": "beginner-s12"` on its checkpoint.
- `path_convos.json`: the new `beginner-s12` chat.
- `topics_index.json`, `categories.json`, `sw.js` (`TOPIC_KEYS`, its comment,
  the version).
- `app.js`: the comment in `getCheckpointWords()` that still compares the
  checkpoint's word pool with "DRILL validation". The drills are archived; a
  comment-only change rides here because P2 bumps the version anyway.
- `char-jyutping.json`, rebuilt.
- `tools/content-batch/`: the `remove` key.
- Audio: When & How Long's words other than the five kept IDs, all its
  sentences, the two Days & Dates sentences and both chats, on a plain run;
  nothing forced unless decision 4 adds Transport. `AUDIO_CACHE` unchanged
  unless something is forced. Delete `audio/sentences/time-t1-s03.mp3` and
  `-s04.mp3`.

## 6. Decisions — settled by William, 2026-12-21

1. **When & How Long has 14 words** — the 12 recommended in §2, with 下晝 (haa6
   zau3) "afternoon", so the parts of the day are whole, and 半 (bun3) "half past":
   no lesson teaches telling the time, so this is the first, and half past is how
   it is told. **A recorded exception to spec §3.2's 10–12:** the parts of the day
   and the clock are each a set where a missing word would feel like a gap. The
   stage then has 27 words and its checkpoint reviews 25; William noted that 12 of
   the 16 checkpoints already have more words than they review. Quarter past and
   quarter to, told in five-minute marks — 三點三 (saam1 dim2 saam1) "3:15" — are
   left for a later tier (BACKLOG).
2. **The five moved words keep their IDs** (`time-001` and the rest, in
   `when.json`), by the `food` precedent. No word audio changes for them.
3. **Icons:** Days & Dates 📅, When & How Long 🕐.
4. **Transport's 搭船大概一個鐘。 (daap3 syun4 daai6 koi3 jat1 go3 zung1.) takes
   鐘頭 (zung1 tau4) in P2** — proposal decision 7, with no batch named. Doing
   it when the word lands keeps one word, one spelling (spec §3.4), for one
   forced clip and an `AUDIO_CACHE` bump. **Done in P2.**

## 7. Next

Step 3, the scene cards — When & How Long, Days & Dates (kept), and the
checkpoint chat — then step 4, the drafts, measured line by line against the
stage-3 ceilings.
