# Batch P3 — scope: More Everyday Verbs

*Scoped 2026-12-22 against v182 (commit 1b5835d), by `CONTENT_PLAYBOOK.md` steps
1–2, for `docs/PROPOSAL-beginner-path.md` §8 item 3, following P2's record.
Nothing here is drafted or built. **Status: step 2 done; §6's two decisions
settled by William, 2026-12-22. Drafting and review are recorded in
`2026-12-22-batch-p3-review.md`.***

| Piece | Kind | Playbook |
|---|---|---|
| More Everyday Verbs | New tier-1 lesson, opens Saying More (lesson 14) | Steps 1–11 |
| Saying More checkpoint chat | Rebuild (§6, decision 2) | Steps 3–11 |

---

## 1. Checking the plan against the code

Measured in a scratch copy with the lesson registered as a stub (words only).
**Two findings change the plan** (§6): 試 (si3) is the weakest word on the list,
and the checkpoint chat barely touches the new lesson.

| Check | Finding |
|---|---|
| Are the 12 already taught? | **None is a word of its own in any lesson.** Several sit inside a longer word or set phrase — §2 |
| Ceilings | **None applies.** `RAMP` in `content-report.js` covers stages 1, 2 and Talking About Time only, as spec §4.10 does. Drafting will aim for the stage before it, 35% / 45%, as a target and not a check |
| How hard the lesson is likely to be | A stub has no lines to measure, so the app's existing beginner lines that use the recommended words were measured at lesson 14: 31 sentences, 33% untaught; 33 chat lines, 31%. The target is reachable |
| Effect on later lessons | Untaught words in lessons after it fall from 578 to 531 with the proposal's 12, and to 522 with §2's swap (of about 2,720). Medians 18% / 26% → 15% / 22% either way. Modal Verbs, next in the path, eases from 39% / 27% to 33% / 24% |
| Registration | As P2: `topics/moreverbs.json`, `topics_index.json`, `categories.json` (`everyday`), `sw.js` `TOPIC_KEYS` (45 → 46, and its comment), stage `beginner-s5`'s `topics` and the path's `lessons` (44 → 45), both before `modals`. The path's "12 themed chapters" stays true |
| Standing checks over the stub | `validate.js`, `jyutping-check.js`, `wiring-check.js` and the nav, tier, sentence-pool, sentence-review and snapshot harnesses exit 0. `content-report.js --check` fails only on the stub's missing sentences and chat |
| P2's setup script as a template | Fits, and P3 is simpler: no word moves, no lesson is renamed, no sentence leaves. **The `remove` key and the kept-chat case in `packets.py` are not needed** |
| The checkpoint's Words activity | The stage goes from 37 words to 49; the checkpoint still reviews 25 |
| Saved progress | Stored by lesson and checkpoint id, so nothing moves. A learner past this point sees the new lesson as not done, as at P1 |
| `char-jyutping.json` | 話 (waa6) will become a two-reading character — the file has only waa2, from 電話 (din6 waa2) — and teng1 lines may tip the default of 聽 (teng1), now ting1. Rebuild before the review and read the diff |
| P2's audio | Landed: `audio_release_check.py --base c362a0b` reports that the audio matches the data. 39 clips made; the two old Days & Time clips show as changed because they were deleted |

## 2. Step 1 — the entry gate and the word list

**It passes all three tests** of spec §2: first-months words, one job (talking
and dealing with people), and each works in a short sentence.

**Evidence for each word.** *Later uses* counts untaught uses in the sentences
and chats of the lessons after this one that the word would cover, by the right
reading. *HKCanCor* is the spoken corpus.

| Word | Later uses | HKCanCor | Already inside |
|---|---|---|---|
| 講 (gong2) speak | 1 | 627 | 請講慢啲 (cing2 gong2 maan6 di1), Useful Phrases |
| 話 (waa6) say | 2 | 892 | 電話 (din6 waa2), Technology — a different reading |
| 叫 (giu3) call, ask to | 4 | 117 | 我叫… (ngo5 giu3) and 你叫咩名？ (nei5 giu3 me1 meng2?), Useful Phrases |
| 聽 (teng1) listen | 2 | 176 | 聽日 (ting1 jat6), When & How Long — a different reading; 聽歌 (teng1 go1), Hobbies |
| 見 (gin3) see, meet | 4 | 177 | 再見 (zoi3 gin3), Greetings |
| 等 (dang2) wait | 4 | 46 | 等位 (dang2 wai2), Restaurant tier 2 |
| 幫 (bong1) help | 4 | 90 | 幫手 (bong1 sau2), Modals tier 2 |
| 用 (jung6) use | 6 | 114 | 信用卡 (seon3 jung6 kaat1), Money |
| **試 (si3) try** | **0** | 63 | 考試 (haau2 si3), School |
| 搵 (wan2) look for | 3 | 227 | — |
| 記得 (gei3 dak1) remember | 6 | 30, plus 52 as 唔記得 (m4 gei3 dak1) | — |
| 開 (hoi1) open, turn on | 7 | 118 | 開心 (hoi1 sam1), Feelings; 開會 (hoi1 wui2), Office; and others |
| **畀 (bei2) give** | **9** | 475 | itself, but only in Modals tier 2 |
| 到 (dou3) arrive | 7 | 411 | — |

**How the measure counts a one-character word inside a longer one.** Two
different tests, two different risks:

- *The untaught measure* splits a line by the longest known word, so 聽日 (ting1
  jat6) and 電話 (din6 waa2) are not credited to 聽 (teng1) or 話 (waa6). It
  ignores readings, though: a word on no list is split into characters. That
  gives three false credits to 聽 (teng1), all from 聽朝 (ting1 ziu1), one to 話
  (waa6), from 廣東話 (gwong2 dung1 waa2), and **five of 12 to 到 (dou3)**, from
  搵到 (wan2 dou2) and its like. The table leaves them out; the totals in §1
  keep them.
- *The lesson rules' "every word used" test* is a plain text match. 聽日 (ting1
  jat6) would pass as 聽 (teng1), 再見 (zoi3 gin3) as 見 (gin3), 開心 (hoi1 sam1)
  as 開 (hoi1), and 電話 (din6 waa2) as 話 (waa6). **So word use in this lesson is
  counted by eye.**

**畀 (bei2) belongs; it should displace 試 (si3).** It covers more later uses
than any word on the list, the path uses it from lesson 5, and only the
Intermediate path teaches it. 試 (si3) covers none: its beginner lines are in
Numbers and Sentence Particles, both earlier, and in the checkpoint chat. The
cost: 試 (si3) is then taught nowhere, so it goes in BACKLOG. Teach 畀 (bei2) as
"give" only, in the frame the app already uses — 唔該，畀對筷子我。 (m4 goi1, bei2
deoi3 faai3 zi2 ngo5.) — with a note that the thing comes before the person.
"Let" stays in Modals tier 2.

**到 (dou3) does not belong here.** Corrected for the false credits it covers 7,
fewer than 畀 (bei2); it is a travel word; and the proposal already sends it to
Directions and Transport (decision 7).

**Recommended — 12:** 講 (gong2), 話 (waa6), 叫 (giu3), 聽 (teng1), 見 (gin3), 等
(dang2), 幫 (bong1), 用 (jung6), 搵 (wan2), 記得 (gei3 dak1), 開 (hoi1), 畀 (bei2).

**Found on the way, for BACKLOG:** 知 (zi1) "know" has 584 uses in HKCanCor and
is taught by no lesson. The app uses it in only five lines, none in a beginner
lesson after this one, so the measure gives no reason to add it now.

**Notes for drafting:**
- 講 (gong2) "speak" and 話 (waa6) "say that" are the pair a beginner could mix
  up (spec §3.6). The difference is concrete — you 講 (gong2) a language, and 話
  (waa6) introduces what someone said — so a note carries it, as P1 did for 去
  (heoi3) and 返 (faan1).
- 睇 (tai2) "look" is taught at lesson 3; 見 (gin3) is "see" or "meet". Its
  sentence should be plainly one of the two.
- 叫 (giu3) is known as "be called"; this lesson adds "ask someone to".

**Defaults, free to change until release:** key `moreverbs`; icon 🤝, which no
lesson uses.

## 3. Step 2 — the word check, run

15 words: the proposal's 12, 畀 (bei2), 到 (dou3) and 知 (zi1). Two fresh reviewer
sessions, each given one packet, plus HKCanCor.

| Signal | Result |
|---|---|
| Say the word — meanings only | The app's word first for 14 of 15. For "know" it put 知道 (zi1 dou3) first and 知 (zi1) second. Second choices: 傾 (king1) for "talk", 講 (gong2) for "say", 試吓 (si3 haa5), 幫手 (bong1 sau2), and 聽到 (teng1 dou2), 搵到 (wan2 dou2) and 見到 (gin3 dou2), which are the same verbs with an ending |
| Check the word — the app's words | 15 of 15 OK, no reading flagged |
| HKCanCor | Every word present; 畀 (bei2) and 搵 (wan2) under the corpus's own spellings, 俾 (bei2) and 揾 (wan2) |

**No candidates.** Every word on the recommended list is clear.

## 4. The Saying More checkpoint chat, *Choosing a coat*

| Check | Finding |
|---|---|
| Draws on the new lesson | One word of the proposal's 12, 試 (si3); **none if 試 (si3) leaves the list** |
| Draws on the rest of the stage | Modal Verbs 5 words, Common Adjectives 2, Comparisons 7 |
| Untaught at the end of the stage | 32% today, 30% with the proposal's 12 |
| Words from later | Three of its 10 lines turn on clothing: 外套 (ngoi6 tou3) and 褲 (fu3), taught five stages later, and 著 (zoek3), taught nowhere. An open defect in CONTENT.md §4 and BACKLOG |
| Against the tier-1 spec | Connectives in three lines — 不過 (bat1 gwo3), 而且 (ji4 ce2), 但係 (daan6 hai6) — where §5.5 allows two |

P1 rebuilt Building Sentences' chat because half its lines used words that came
after it. The case here is milder on that count, but there are three reasons
together: it would review nothing from the new lesson, its clothing nouns are a
logged defect, and it breaks a spec rule written after it. **Recommended:
rebuild it in P3**, on a new scene card that draws on all four lessons.

## 5. Release list, as far as it is known

- `data/topics/moreverbs.json` (new), `learning_paths.json`,
  `topics_index.json`, `categories.json`, `char-jyutping.json` (rebuilt), and
  `sw.js` (`TOPIC_KEYS`, its comment, the version).
- `path_convos.json`: the rebuilt chat, forced with `--force=beginner-s5`, and
  `AUDIO_CACHE` to v16. Ten lines replace ten, so no clip is left over.
- Audio check after the push: `audio_release_check.py --base 1b5835d`.
- For pass A2: if ChatGPT's reply comes back reordered, compare a copy put back
  in the packet's order, and file the reply as received.

## 6. Decisions — settled by William, 2026-12-22

1. **The word list is the proposal's 12 with 畀 (bei2) "give" in place of 試 (si3)
   "try"** — "a far more common and important beginner word". 試 (si3) and 知 (zi1)
   "know" go in BACKLOG.
2. **The Saying More checkpoint chat is rebuilt in P3**, for a more cohesive chat.
   The rejected alternative was keeping *Choosing a coat*: a smaller batch and no
   forced audio, but a checkpoint that reviews nothing from the new lesson.

## 7. Next

Step 3, the scene cards — the lesson's chat and the checkpoint's — then step 4, the
drafts.
