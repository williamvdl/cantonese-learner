# IN_PROGRESS — Tea House Cantonese Learner

*Only what's actively being worked on right now, with the reasoning and open
questions behind it. Meant to be short-lived — when a piece ships, fold its
outcome into STATUS.md and clear this file back down for the next thing.*

Last updated: 2026-12-20 · sw.js at v181

## Now — the opening ramp: P1 shipped at v181, P2 next

**Why (William, 2026-12-18):** reviewing Me You & Them on a device — then the
path's first lesson — its chat felt like a jump: tense and words a first-day
learner has never met. `content-report.js --untaught` confirmed it: the early
lessons were the *least* taught, because everyday verbs and glue words were in
no word list. **The plan is `docs/PROPOSAL-beginner-path.md` — every decision
settled (William, 2026-12-18). Read it first.** The path it builds:
- **Stage 1 · First Words:** Greetings, Me You & Them, **Everyday Verbs**,
  Yes/No & Politeness, Numbers, Useful Phrases.
- **Stage 2 · Building Sentences:** Asking Questions, Sentence Particles,
  **Little Words**, Verb Tense, Classifiers & Demonstratives.
- **Stage 3 · Talking About Time:** **When & How Long** (new — when, the clock,
  minutes and hours, how long; "hour" is 鐘頭 (zung1 tau4)), and **Days &
  Dates** — Days & Time reshaped to the calendar.
- **Stage 4 · Saying More:** **More Everyday Verbs** (new), then as today.
- **The ramp's ceilings** (spec §4.10): stage 1 ≤ 25% / 35% untaught words in
  sentences / chats; stages 2–3 ≤ 35% / 45%; stage-1 chats 4–6 lines.

**P1 shipped at v181 (2026-12-18), deployed, its audio checked 81 of 81. Device QA under way — good so far (William, 2026-12-20).**
Greetings rewritten for lesson 1; Everyday Verbs (lesson 3) and Little Words
(lesson 9) new; the Talking About Time stage made, holding Days & Time until
P2; the Building Sentences checkpoint chat rebuilt; `content-report.js
--check` enforces the ceilings, with seven lessons on `RAMP_PENDING` for P4.
Outcome in STATUS.md; the record is `docs/review/2026-12-18-batch-p1-review.md`.

**Device QA for v181** —
*screens that changed:*
- The Beginner path: the new order, 43 lessons, "12 themed chapters", and a
  new stage, Talking About Time, after Building Sentences.
- Greetings, Everyday Verbs and Little Words: words, sentences and chat, with
  audio on every line.
- The Building Sentences checkpoint chat (the bookshop), in Read and Speak.
- The Talking About Time checkpoint: Words and Sentences, and no chat — check
  the checkpoint screen looks right without one.
- Topics: Everyday Verbs and Little Words at the end of Everyday Essentials.
- Home's "Next up" for a learner already past stage 1: Everyday Verbs.

*screens sharing the changed code — confirm only:*
- Any other checkpoint's Words and Sentences; another lesson's Chat in Read,
  Speak and Recall; sentence review.

**Next: P2** (proposal §8) — When & How Long and Days & Dates, with the
Talking About Time checkpoint chat. **Scoped 2026-12-20**
(`docs/review/2026-12-20-batch-p2-scope.md`): the word check is done with no
candidates, and four decisions are open in its §6 — the new lesson's size (12
words recommended, against the proposal's 17), the moved words' IDs, the icons,
and Transport's 一個鐘 (jat1 go3 zung1). Days & Time's rename touches its own
file and `topics_index.json` only, since progress and audio hang on the key
`time`; `tools/asr-testset.json` is a frozen probe fixture and stays as it is
(corrected 2026-12-20). The batch scripts read checkpoint chats now, so the new
stage's chat goes in the draft's `CHECKPOINTS`. Then P3, More Everyday Verbs;
then P4, the ramp retrofit of the seven pending lessons, Me You & Them's chat
first.

## The tier-1 retrofit is complete (v180); the tier-2 rounds come after the ramp

**The aim (William, 2026-11-06 and 2026-11-11):** new topics that are natural
and relevant, QA'd by rules, needing minimal human review — content as the
app's point of difference.

**The process is `CONTENT_PLAYBOOK.md`**, confirmed 2026-11-14: every tier,
each held to its own spec, no native-speaker review step, William approving
each batch. Since 2026-11-17 it has a fourth review pass, **A2 — the same
packet run through a second company's AI by William, by hand** — on trial.
Since v172 pass B also checks each learner line's English as a Recall prompt
(tier-1 spec rule 8).

**Batches 8b and 9 are released at v180** (approved 2026-12-17, as settled,
no rulings): Modal Verbs, Comparisons, Me You & Them, Food & Dishes and Days &
Time — the last five tier-1 lessons, run as one batch. 15 new sentences, 5
changed at scoping (Modals 3, Food 5, Days & Time 7, 8 and 9), five chats
rebuilt; on review, seven new chat lines and one English gloss changed.
Record: `docs/review/2026-12-17-batch-8b-9-review.md`.
**v180 audio check done 2026-12-17: 60 of 60.** One clip more changed:
`meatseafood-t1-s05`, re-voiced with its text unchanged, because the scope
`food-t1-s05` matched it as a substring. Harmless — same text, same voice — and
`generate-audio.js` matches whole name parts since (tools only, no deploy).

Batch 8 (v179): audio check done 2026-12-08, 42 of 42 clips.
Batch 7 (v178): audio check done 2026-12-07, 67 of 67 clips.

**49 of 52 lessons meet the lesson rules — every tier-1 lesson. 3 remain: the
tier-2 rounds of `feelings`, `greetings` and `numbers`.**

**v174 is QA'd on the device** (William, 2026-11-27): 兩 (loeng5), the room
number and the phone numbers all pass in Say it back.

**Waiting on William — none of it blocks the tier-2 rounds:**
- **Device QA of v180** — the five lessons, and Modals 3, Food 5 and Days & Time
  7, 8 and 9 with their new audio.
- **Device QA of v179** — the three lessons; Questions 5 and Particles 5 with
  their new audio; and the word 啱啱 (ngaam1 ngaam1) with its new clip, in the
  Tense word list and its quiz.
- **Device QA of v178** — the five lessons, and Office 1 and 5, Technology 1
  and 5, Useful Phrases 4 and 5 and Yes/No 2 with their new audio.
- **Device QA of v177** — the five lessons, and Friends 4 and 5 and Hobbies 4
  with their new audio.
- **Device QA of v176** — the five lessons, Greetings 4, Hotels 3 and Shopping 5
  with their new audio, and the words 幾錢 (gei2 cin2) and 唔緊要 (m4 gan2 jiu3).
- **Device QA of v175** — the five lessons, and Cooking 1, Feelings 5 and
  Feelings 9 with their new audio, and the word 悶 (mun6).
- **Device QA of v173** — the five lessons, and Home sentence 4, Location
  sentence 3, Drinks sentence 5 and Restaurant sentence 2 with their new audio.
- **Device QA of v172** — Chat's Read · Speak · Recall selector, *Play whole
  chat*, the new Recall mode, and Fill-the-Gap gone (DES-66, MOCK-41).
- **QA of v170 and v171** in the app — the five lessons, and Body Parts
  sentence 5 and chat line 3.

**The remaining tier-1 batches** (proposed 2026-11-27; the order is not a
decision):

| Batch | Lessons | Worth knowing |
|---|---|---|
| 5 — released v176 | Greetings, Hotels & Accommodation, Shopping, Transport, Weather | Done |
| 6 — released v177 | Friends & Social, Hobbies & Free Time, Meat & Seafood, Money & Banking, School & Studying | Done |
| 7 — released v178 | Sports & Exercise, Office & Work, Technology, Useful Phrases, Yes/No & Politeness | Done |
| 8 — released v179 | Asking Questions, Sentence Particles, Verb Tense | Done — the first grammar lessons, run as three |
| 8b — released v180 | Modal Verbs, Comparisons | Modals needs 10 sentences and an 8-line chat, has a 15-character chat line, and shares 要 (jiu3) and 會 (wui5) with Tense — keep its lines distinct from Tense's. **Modals 3 and Sports 7 are the same sentence**, 我唔識游水。 (ngo5 m4 sik1 jau4 seoi2.) — settle it there. Comparisons teaches 啲 (di1), which the filler rule treats as noise: compare it by hand, as batch 8 did its particles |
| 9 — released v180 | Me, You & Them, Food & Dishes, Days & Time | Done — run with 8b as one batch of five |

**The filler rule is permanent (William, 2026-12-02)** — playbook §4. An
agreement whose only point is adding or dropping 唔該 (m4 goi1), a pronoun, 啲
(di1), 咁 (gam3), 都 (dou1), 真係 (zan1 hai6) or a final particle is not a signal;
a question with no final particle at all is the exception. Trialled in batches 4
to 6: thirteen stopped, twelve cosmetic. `compare.py` marks it always.

**The scripts are in `tools/content-batch/`** — read its README first.
What batches 2 to 4 taught, now in the playbook or the backlog:
- **Write each line's purpose so it does not hand over the wording** (step 4).
  It failed two batches running — batch 3 lost ten agreements to it, batch 4
  twelve. **Since 2026-11-29 `packets.py` stops on it**: a watch-list of the
  words that led both passes, cleared per line with `--purpose-ok`. Batch 5
  raised no flag and still lost 15. **The cause, measured 2026-12-02:** in 22
  of the 23 led agreements across batches 4 and 5 the purpose said more than
  its line. **A purpose says what its line says, and nothing more** — write it
  from the line's English, and read `verify.py --purposes` before the packets.
  **Batch 6, its first use: 9 led** (batch 4: 12, batch 5: 15). Four were words
  the list showed and the author passed as synonyms — read a listed synonym as a
  leak whenever it has a Cantonese word of its own; five were hidden by the
  list's ignore words, which came off it the same day (William's go-ahead).
  **Batch 7: 11 led.** One was a synonym the list showed; one came from a scene
  card ("in the morning" gave 早晨 (zou2 san4)); **nine were words the line's own
  English has but its Cantonese leaves implied** — "now", "but", "can", "at
  all" — which the list cannot show. Write the purpose from the Cantonese, not
  its English (STATUS § Notes; BACKLOG has a proposal for `verify.py`).
  **Batch 8, the first written from the Cantonese: 7 led** — the same share of
  lines as batch 7, but none of them a trial word: on four lines the implied
  word stayed out and neither model added it. One was a synonym the list showed
  ("true" for "really"); five were content words with a Cantonese word of their
  own — "worry", "take", "your son", "coming out", and a card's "out". The same
  rule covers them: describe what the line does when its word is not the English
  word's ordinary translation (BACKLOG).
- **When a chat is short a lesson word, change the scene card, not a line** —
  batch 6's karaoke chat took two rebuilds to learn it.
- **Fix in the card any detail the chat turns on** — batch 4's directions hitch
  was left-for-right, and both models built the mirror image.
- **A chat question gets a final particle** unless it is meant to sound curt —
  batch 7's six bare questions all drew 呀 (aa3) from both models.
- **A2 is one standard ChatGPT run, recorded as free tier** unless William says
  otherwise (2026-12-07). A second run with "think deeper" on
  matched pass A no better and swung three outcomes (review §6).
- **The A2 reply may arrive as one line**; `compare.py` reads it either way
  (since v176). **Batch 8's came as tables and lost each lesson's first row and
  every second version** — check the line count before comparing (BACKLOG).
- **In a grammar lesson, compare its own small words by hand.** `compare.py`
  and the filler rule set final particles and 啲 (di1) aside; in Sentence
  Particles they are the lesson (batch 8 review §2). Its particle list also
  holds 嘅 (ge3), and the filler list 唔該 (m4 goi1) — in batches 8b and 9 the
  hand reading changed three outcomes (review §2).
- **Batches 8b and 9: 4 purpose-led agreements in 87 lines**, from 13% in
  batches 7 and 8. Describing the act, where the line's word is not the English
  word's ordinary translation, held on both thanks lines it was used on. Two
  limits (review §6, BACKLOG): the description must not use a content word of
  its own ("helping" gave 幫手 (bong1 sau2)), and in a pronoun lesson the
  purpose names the owner plainly — "your" and "his" were read both ways.
- **A2 as plain lines in one code block worked** (playbook §3, `packets.py`
  since v180). Batch 9's half 2 still skipped a whole chat: count the lines.
- Check each learner line's English as a Recall prompt before the review
  (rule 8), and read pass B's literal translation against it after.
- Read every failure line of `content-report.js --check`, not only the count.
- The release's audio is one `--force=a,b,c` command (since v173); a changed
  word's clip is forced by its ID, e.g. `feelings-009`.
- House list additions set by William: the classifier for "my" and "your"
  (2026-11-26), 悶 (mun6) for "bored" (2026-11-29), and 啱啱 (ngaam1 ngaam1) for
  "just now" (2026-12-08).

**Open questions:**
- A rewritten sentence keeps its ID, so a learner's saved progress follows it
  onto a different sentence. Accepted before; the retrofit does it at scale.
- Whether pass A2 is right more often than Claude, as opposed to merely
  different (BACKLOG, Content).

**Next candidate work (everything else):** the opening ramp above comes first; then the tier-2 rounds of `feelings`, `greetings` and `numbers` (5 sentences, 4 words — CONTENT_SPEC_TIER2.md), and Greetings tier 1's two William lines with them; saving every audio clip for offline ahead of time and, once a few real failures have been read, removing v161's temporary speech-failure line (both new at v161); styling the styleguide's speak demos, an aggregating runner
for the standing checks, the 142 Check B structural candidates from
`dup-css.js` (needs William's judgement), the 4 remaining Check A rule-splits,
the open particle-rule question, and the `char-jyutping.json` coverage
measurement. All in BACKLOG.md.

### Standing checks — twelve: eleven exit 0, `dup-css.js` exits 1 on four known

`validate.js` (now also asserting the chrome colours), `jyutping-check.js`,
`wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `dead-css.js`,
`sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`,
`gap-opts-check.js` and `asr-replay-harness.js` all exit 0 at v155, and all
of them plus `tools/speech-silence-harness.js` (new at v160: the silence guard,
pinned against eleven real recordings) exit 0 at v160. **`dup-css.js`
exits 1**, and did at v152 too: its Check A gates on any same-selector duplicate,
and the four it finds are the known rule-splits in BACKLOG. The count is still 4
at v155; Check B structural is 169 — up from 164 with v154's four contextual
`.cp-convo` recolours and v155's `.lesson-note > .eyebrow`, all the same shape
as rules already accepted. **At v160 Check A is still 4; Check B structural is
179**: the ten new ones are `.mic-btn.checking` refining `.mic-btn`, the same
state-modifier shape as `.mic-btn.listening`, and `.key-row .apikey-input`, one
contextual margin. **At v161 all thirteen were re-run: twelve exit 0, Check A
4, Check B structural 179 — unchanged. At v163 the same: all thirteen re-run,
twelve exit 0, `dup-css.js` output identical to v161.** This section used to say *"all green"*, which was wrong; see
STATUS § Notes worth carrying forward. Check B is informational and never gates.
**At v172 `gap-opts-check.js` was deleted with Fill-the-Gap, leaving twelve.**
All twelve re-run, plus `content-report.js --check` and
`build-char-jyutping.js --check`: eleven exit 0, Check A 4, Check B structural
142 — down from 179 with the gap and control-row rules gone.
**At v173 all twelve re-run, plus `content-report.js --check` and
`build-char-jyutping.js --check`: eleven exit 0, Check A 4, Check B structural
142 — unchanged.**
**At v174 the same: all twelve re-run, plus the two `--check` runs; eleven exit
0, Check A 4.** `asr-replay-harness.js` gains §7 (DES-67) and `jyutping-check.js`
one assertion, so a fold without a target now fails the checks.
**At v175 the same: all twelve, plus the two `--check` runs; eleven exit 0,
Check A 4, Check B structural 142.** Batch 4 is content only, and the ASR
harness's corpus sweep passes with the new lines.

## Previously

**v164, v165 and v166 shipped and device QA is done (2026-11-06).** Body's doctor chat line reads 係咪 (hai6 mai6) (v164); every term in the topic intro notes has its characters and its reading (v165); every sentence note does too, the two notes v148's find-and-replace broke are mended, and `jyutping-check.js` §10 holds intro and sentence notes at zero (v166). CONTENT.md §3 now states the character-and-reading rule in full. `tools/note-pairs-measure.js` is a **closed diagnostic**: it answered its question and stays in `tools/` for `patterns.json` before any revival. Confirmed on the Pixel. Outcomes and bug-pattern notes are in STATUS.md; the open follow-ups — the Attractions sign wording, multi-bold intro notes, the dormant patterns file — are in BACKLOG.md and CONTENT.md §4.

**v155 to v159 device QA is done (confirmed 2026-11-06).** Larger tabs and labels (v155), Saying More moved ahead of Food & Drink on the Beginner path (v156), the Adjectives sentence 佢哋好高 (keoi5 dei6 hou2 gou1) and the rewritten Modal Verbs chat (v157), the checkpoint Words quiz playing its own listen prompts (v158), and the full word under "You chose" in quiz results (DES-60, v159). All confirmed on the Pixel. v156's "watch in use" note, on the first food lesson now coming 14th, moved to BACKLOG § Content beside the Saying More follow-up.

**v154 shipped and device QA is done (2026-09-23)** — the replay buttons, and the new icon after an uninstall and reinstall.

**v162 and v163 shipped together and device QA is done (2026-11-06).** Topic intro notes put the character first — 80 reversals across 15 topics, now caught by `jyutping-check.js` §8 (DES-64) — and a correctly said sentence reads back exactly as its lesson on every "You said" line, 哥哥 (go4 go1) included, with one shared punctuation list that now covers ； (DES-65). Confirmed on the Pixel, including the screens sharing the changed code. Outcomes and four bug-pattern notes are in STATUS.md; the follow-ups found on the way are in BACKLOG.md.

**v160 and v161 shipped and device QA is done (2026-11-04).** Speaking keeps
listening through pauses, via Azure, on all four speak surfaces (DES-61, DES-62,
MOCK-40-B), then the two follow-ups from QA: a retry with a temporary failure
line, and audio failure messages plus offline audio (DES-63). Outcomes, the
probe results and two new bug-pattern notes are in STATUS.md. The three
listening probes are closed and stay in `tools/` with the other diagnostics.

**v153 shipped (2026-09-23)** — the product named *Jyut*, its nameplate, icon and
status bar. Confirmed on the device; the icon needed v154 and a reinstall.

**v152 shipped and device QA is done (2026-09-20).** The DES-57 same-sound rule
is closed out across three deploys, all confirmed on the Pixel: v150 the rule
itself, v151 readings resolved per whole string, v152 a fold no longer blocked by
the four-character floor. The notes are in STATUS.md. If a fourth defect surfaces
on this rule, instrument the matcher end to end rather than patch the next symptom.

**v138 and v139 shipped and this file is cleared down again.** A
commercial-readiness review was written up as `docs/PRODUCTISATION_REVIEW.md` —
standalone, deliberately not yet referenced from BACKLOG.md — and its Part C
work is complete: `tools/wiring-check.js` (v138), the four dead controls it
found, the `snapshot-harness.js` `NAV_FIELDS` drift, and then the delegation
refactor itself with DES-47 (v139). Nothing from that arc is open.

**v139 device QA is done** — confirmed on the Pixel, nothing to carry.

**v140 shipped and its device QA is done.**

**v141 shipped and device QA is done** — speak-back on the Translate screen
(DES-49, MOCK-30-A) plus the CJK Extension A jyutping fix that building it
uncovered. Confirmed on the Pixel, including the three screens sharing the
changed code.

**The Gemini model trial ran and is closed.** Result and reasoning are in
STATUS.md; the follow-up candidate is in BACKLOG.md. Nothing from it is open.

## Nothing in progress

**v144, v145 and v146 shipped and device QA is done** — the forgiven-particle
display fix and the 架 (gaa3) variant (DES-53), the sentence-review summary row
(DES-54, MOCK-31-B), and Fill-the-Gap options for the last nine topic
conversations. All three confirmed on the Pixel 2026-09-12. Nothing from them is
open; the reasoning, and the one limit on what the v144 tick actually proves,
are in the STATUS rows.

This file is cleared down. **Next candidate work:** the cross-rule
duplicate-declaration script, and the open question about extending the particle
rule beyond the final position. Both are in BACKLOG.md with their measurements.

**Two things carried in BACKLOG.md rather than here, because nothing waits on
them:** a clean rerun of the Translate false-reject probe with the disposition
asked before the verdict is shown (DES-50), and the orthographic variant fold
(`docs/PROPOSAL-variant-fold.md`), deferred pending recurrence in ordinary use.
