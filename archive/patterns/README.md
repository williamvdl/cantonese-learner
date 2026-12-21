# Archived: pattern drills

*Archived 2026-12-21, at v181. William: "I don't want to get rid of it completely
in case it gets revived, but I would like to ensure no checks take it into account
and it doesn't impact the core work."*

## What this is

`patterns.json` is the content of the old Patterns/Drills feature: **66 sentence
patterns in 25 groups (48 tier-1, 18 tier-2) and 150 fill-the-slot drills**, each
drill an answer and three distractors, so 600 drill items. Every drill has a
stable ID (`drill-001` …, high-water mark `_didSeq`), and every drill item points
at a live word by its word ID (`wid`), with that word's characters and jyutping
copied alongside.

The feature was removed from the app entirely (STATUS.md, *Confirmed live and
working*). The file stayed in `data/`, and its integrity checks stayed in
`tools/validate.js`, so every word a content batch moved or corrected failed the
validator until a drill was edited by hand — batch 3, batch 4 and batch 8 each
paid that. Nothing else read it except two checks that sweep all of `data/`.

## What was done on 2026-12-21

- `data/patterns.json` moved here unchanged. Being outside `data/`, it is no
  longer read by `tools/jyutping-check.js` §8 or `tools/asr-replay-harness.js` §7,
  which sweep that folder.
- The drill checks (link, wid, did) were lifted out of `tools/validate.js`
  unchanged into `validate-patterns.js`, here.
- `tools/note-pairs-measure.js` lost its DORMANT bucket, and
  `tools/asr-replay-harness.js` its one exception, which existed for a drill line.
- **Nothing runs anything in this folder.** No release check, no harness, no
  script in `tools/content-batch/`. The app has never loaded the file since the
  feature was removed: it is not in `data.js` and not in `sw.js`'s precache.

## What it will need before a revival

The drills were correct against the live words on the day they were archived,
and are frozen from then. The live words will keep moving, so:

1. **Re-link the drills.** Run `node archive/patterns/validate-patterns.js` from
   the repo root. Every failure is a drill item whose word has moved lesson,
   changed its characters or reading, or gone. Known already: P2 (Talking About
   Time) moves `time-001`, `-002`, `-003`, `-011` and `-012` into a new lesson,
   which drills 053–055 reference while tagged `"topics": ["time"]`.
2. **Fix 81 notes.** The patterns' `structure` and `note` fields break the
   rule that every Chinese term is its characters then its jyutping in brackets
   (CONTENT.md §3, *Writing Chinese in English text*). Measured on the day of
   archiving with the shared rule in `tools/note-pairs.js`: 78 readings with no
   characters (24 of the 66 `structure` lines are jyutping alone — nei5 hou2,
   zou2 san4), 2 characters with no reading, 1 reading not in brackets. The
   simplest re-measure is to bring the fields into `tools/jyutping-check.js`
   §10's scope.
3. **Fix two drills that teach what batch 5 corrected** (moved from BACKLOG.md,
   2026-11-30). Drill 085 answers 多謝 (do1 ze6) "thank you" with 唔緊要 (m4 gan2
   jiu3), which is the reply to "sorry", not to thanks. Drill 084's frame is
   Greetings 4 as it was, ▢，我遲到。 (▢, ngo5 ci4 dou3.), without 咗 (zo2).
4. **Put the checks back.** Move the file to `data/`, fold
   `validate-patterns.js`'s three sections back into `tools/validate.js`, and add
   the file to `sw.js` if the app loads it.
5. **Run the content playbook over it.** The drills predate the tier-1 spec,
   the house list and every AI review pass. Treat them as a draft, not as
   reviewed content.

One known limit becomes reachable again on revival: a list of numerals such as
七、八、九、十 (cat1, baat3, gau2, sap6) cannot be matched by Say it back
(BACKLOG.md, *Quality*). One drill example is such a list.

## Where this is recorded

CONTENT.md §4 (*Not a defect*) and STATUS.md point here, and BACKLOG.md
(*Features*) carries reviving the drills as an idea.
