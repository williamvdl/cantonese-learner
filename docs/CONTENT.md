# CONTENT — Tea House Cantonese Learner

*The register of the teaching corpus: what has been authored, how it is shaped,
and what is planned. Content only — the app that renders it lives in STATUS.md,
the visual rules in DESIGN_SYSTEM.md, the UX decisions in DESIGN_DECISIONS.md,
the authoring rules in CONTENT_SPEC_TIER1.md and CONTENT_SPEC_TIER2.md, and the
procedure in CONTENT_PLAYBOOK.md, which serves every tier.*

Last updated: 2026-12-17 · sw.js at v180 · inventory derived from
`node tools/content-report.js` (§2 not re-run since v156, except *Tier-2 spec compliance* and *Lesson rules*, run 2026-11-11; §3, §4, §6, §7 updated at v165–v166; lesson rules added to §2–§6 on 2026-11-11)

---

## 0. What belongs here, and what does not

This file exists because the corpus had no register. Content state was scattered
across BACKLOG.md (three items), STATUS.md (one line about the removed Patterns
slot), two session handover documents held outside the repo, and the data files
themselves — so *"is Intermediate half built or nearly done?"* could only be
answered by reading JSON and hoping the handovers were current. They were not.

| Question | Lives in |
|---|---|
| What words, sentences and conversations exist? | **Here** (§2) |
| What is the Intermediate path's full planned shape? | **Here** (§5) |
| How do I author a tier-2 round? | CONTENT_SPEC_TIER2.md |
| Is a feature built? Did a deploy ship? | STATUS.md |
| Was a visual/UX decision approved, and is it built? | DESIGN_DECISIONS.md |
| What does a component look like? | DESIGN_SYSTEM.md |
| Everything else not yet done | BACKLOG.md |

**BACKLOG.md keeps a one-line pointer per content item; the detail lives here.**
Detail in both is how the doc set drifted before.

**The numbers in §2 are generated, not typed.** `tools/content-report.js` prints
them and `--md` prints them as pasteable tables. Re-run and re-paste rather than
hand-editing a table, and update the date line above. A hand-maintained inventory
is stale the moment a word is authored, and a stale count reads as authoritative
— the exact failure the 2026-08-01 doc audit found in four places.

---

## 1. The content model

Five nouns, two of which share a name with something else in the codebase.

**Topic** — a themed vocabulary unit, one file at `data/topics/<key>.json`.
42 exist.

**Tier** — a difficulty level *within* a topic. **In the data this is a `round`;
in the UI and in every document since v121 it is a tier.** The rename never
reached the JSON keys or `state.currentRound`, so both words are live and mean
the same thing. Tier 1 is the beginner treatment; tier 2 revisits the topic with
harder vocabulary, longer sentences and a longer conversation — see
CONTENT_SPEC_TIER2.md for what "harder" means precisely.

**Lesson** — one (topic, tier) pair. This is what a learner opens and what
completion is recorded against. 52 exist.

**Stage** (learner-facing: *chapter*) — a themed group of 1–5 lessons ending in
a checkpoint. Declared in `learning_paths.json`. Intermediate stages are also
referred to as **I-1** … **I-6** in the plan (§5); `I-2` is `intermediate-s2`.

**Path** — an ordered curriculum: Beginner, Intermediate, Advanced. A path
declares both a flat `lessons` array (the timeline) and a `stages` array (the
grouping). **These are two descriptions of the same thing and nothing enforces
that they agree.**

> **Flat vs staged rendering.** A path with an empty `stages` array renders
> flat — every lesson in `lessons`, no checkpoints. As soon as one stage exists
> it renders **staged**, and *only lessons inside a stage are visible*. This is
> not a bug and it is the reason `numbers` (sou3 zi6) tier 2 is currently
> invisible (§4). It also means a stage must never be wired ahead of its
> content: there is no locked or coming-soon step state, so a stage pointing at
> content that does not exist renders a broken step.

### File layout

```
data/
  topics_index.json     42 entries: key, label, icon, which tiers exist, word counts
  categories.json       7 categories + a topic → category map (Topics screen grouping)
  learning_paths.json   3 paths, their stages, their checkpoints
  path_convos.json      15 checkpoint conversations
  topics/<key>.json     the corpus — words, sentences, per-tier conversation
  patterns.json         66 patterns, 150 drills — DORMANT, see §4
audio/
  words/ 586    sentences/ 490    convos/ 533
```

`topics_index.json` is a **hand-maintained summary** of the topic files, loaded
at boot so the Topics grid and the tier ladder render without fetching 42 files.
Derived data maintained by hand can disagree with its source, and it currently
does in four places (§4).

**Adding or removing a word changes `wordCounts` here too.** `content-report.js
--check` fails on the drift (`index drift: …`); v173's added 兩 (loeng5) needed
it, and the drift was nearly missed (STATUS, notes).

### Topic JSON schema

```
{ meta: {label, icon, color},
  _idSeq, _sidSeq,
  rounds: { "1": { note,
                   words:     [{id, c, j, e}],
                   sentences: [{sid, c, j, e, note?, bd:[{c,j,e}]}],
                   convo:     {title, speakers:[], lines:[{u, c, j, e, bd}]} } } }
```

- Word IDs `topickey-NNN`; sentence IDs `topickey-tROUND-sNN`; drill IDs
  `drill-NNN`. Mint with `tools/mint-ids.js` / `tools/mint-sentence-ids.js`.
  Never by hand, never reuse a retired ID.
- **Every conversation line carries `e` and `bd`.** Chat's Recall mode (v172,
  DES-66) shows a learner turn's `e` as the prompt and its `bd` after the reveal,
  and the cue line above it with its own `e`. All 173 learner turns had both when
  it shipped. Learner turns no longer carry `opts`/`optsJ`: Fill-the-Gap was
  retired at v172 and its 390 option arrays were removed from the data.

---

## 2. What exists today

*Generated by `node tools/content-report.js --md`; totals refreshed 2026-12-17 at v180.*

### Corpus totals

| Measure | Count |
|---|---|
| Topics | 42 |
| Topic-tiers (a topic at one tier = one lesson) | 52 |
| Words | 586 |
| Sentences | 505 |
| Sentences with a teaching note | 416 (82%) |
| Sentences with a word breakdown | 505 (100%) |
| Topic conversations | 52 |
| Topic conversation lines | 398 |
| Checkpoint conversations | 15 |
| Checkpoint conversation lines | 145 |

> **586 words, not 600.** The project instructions record "600/600 words" from
> the ID-minting work. That is the count of `wid` references inside
> `patterns.json`'s 150 drills — 600 drill *items*, four per drill. The word
> corpus is 586 (585 until v173 added 兩 (loeng5) to Numbers), which is what the validator reports on its `ids assigned` line
> and what `audio/words/` holds. Two correct numbers about two different things.

### Paths

| Path | Stages | Lessons | Checkpoints | Checkpoint convos |
|---|---|---|---|---|
| Beginner | 12 | 43 | 12 | 11 |
| Intermediate | 4 | 11 | 4 | 4 |
| Advanced (shell only) | 0 | 0 | 0 | 0 |

**Beginner is complete.** 43 lessons across 12 stages, every stage with a
checkpoint, every topic at tier 1. Every checkpoint but Talking About Time's has
a conversation: that stage was made at v181 to hold Days & Time, and gets its
lessons and its chat at the path's P2 (`docs/PROPOSAL-beginner-path.md`).

| Stage | Name | Topics |
|---|---|---|
| beginner-s1 | First Words | greetings, pronouns, verbs, yesno, numbers, phrases |
| beginner-s2 | Building Sentences | questions, particles, littlewords, tense, classifiers |
| beginner-s12 | Talking About Time | time |
| beginner-s5 | Saying More | modals, adjectives, comparisons |
| beginner-s3 | Food & Drink | food, meatseafood, fruitveg, drinks |
| beginner-s4 | Eating Out & Shopping | restaurant, cooking, shopping |
| beginner-s6 | Describing the World | colors, animals, weather |
| beginner-s7 | Me & My People | family, friends, feelings, body |
| beginner-s8 | Home & Surroundings | home, clothing, location |
| beginner-s9 | Out & About | directions, transport, attractions, hotels |
| beginner-s10 | Daily Life & Work | work, school, tech, money |
| beginner-s11 | Activity & Safety | hobbies, sports, emergencies |

**Rows are in walking order, and since v156 that is not id order.** Saying More
(`beginner-s5`) moved from fifth to third, ahead of Food & Drink and Eating Out &
Shopping. The ids were kept rather than renumbered: checkpoint completion is
stored against the checkpoint id and lesson completion against `topic-tN`, so
renumbering would have orphaned learners' progress, while a reorder loses none.
v181 did the same for the new opening: lessons moved and joined stages 1 and 2,
and the new stage took the next free id, `beginner-s12`.
**Read a stage's position from `learning_paths.json`, never from its id.**

*Why it moved.* Saying More teaches the sentence frames the two food stages are
practised in — 想 (soeng2, want to), 鍾意 (zung1 ji3, like), 可以 (ho2 ji5, can),
識 (sik1, know how to), 好 (hou2) + adjective, 啲 (di1, a bit more), 最 (zeoi3,
most) — and the old order taught the food words first. Measured by counting the
practice sentences and checkpoint-conversation lines that use a word the learner
has not yet been taught (substring match against each later-taught word;
同 (tung4) and 水 (seoi2) excluded as false hits):

| Stage | Items | Forward references, old order | After v156 |
|---|---|---|---|
| Food & Drink | 30 | 20 | 7 |
| Eating Out & Shopping | 25 | 13 | 1 |
| Saying More | 25 | 6 | 9 |
| **Whole path** | | **83** | **61** |

Saying More's own sentences are nearly food-free, which is why it loses little by
going first; its three new forward references are 咖啡 (gaa3 fe1, coffee),
凍 (dung3, cold) and 買 (maai5, buy). Intermediate already ran Saying More (I-3)
before Food, Dining & Shopping (I-4), so the two paths now agree. A side effect:
貴 (gwai3, expensive) and 平 (peng4, cheap) are taught in both `comparisons` and
`shopping`, and Comparisons now teaches them first.

*The cost, accepted rather than measured:* the first food lesson moves from 11th
to 14th, after eight consecutive function-word topics (questions through
comparisons). That is a pacing risk to watch in use, not one the counts can see.

**Intermediate is four chapters of six**, tracked against the plan in §5.

| Chapter | Stage | Name | Status |
|---|---|---|---|
| I-1 | intermediate-s1 | Connectives | ✅ Built |
| I-2 | *(unbuilt)* | Sentence Grammar | Not started — 4 lessons |
| I-3 | intermediate-s3 | Saying More | ✅ Built |
| I-4 | intermediate-s4 | Food, Dining & Shopping | ✅ Built |
| I-5 | intermediate-s5 | Me & My People | ✅ Built |
| I-6 | *(unbuilt)* | Out, Work & Safety | Not started — 3 lessons |

Ten of the seventeen planned v1 lessons are built: `connectives` at tier 1, plus
tier 2 of `greetings`, `feelings`, `body` (san1 tai2), `friends`, `food`,
`restaurant`, `shopping`, `modals` (mou4 taai3 dung6 ci4) and `comparisons`.
`numbers` (sou3 zi6) tier 2 exists but is pre-spec and unstaged (§4).

**Advanced is a shell** — `comingSoon: true`, a description committing to natural
register, idioms and family-context conversation, and an empty `lessons` array.

### Tier-2 spec compliance

Measured against CONTENT_SPEC_TIER2.md. Full per-target table in the script
output; the summary:

| Verdict | Rounds |
|---|---|
| **spec v2** — clean on all six countable targets | body, comparisons, food, friends, modals, restaurant, shopping (7) |
| **review** — one miss | feelings (1) |
| **PRE-SPEC** — two or more misses | greetings, numbers (2) |

*Re-run 2026-11-11, after the sentence target changed from 7–8 to **8 or more**
(§3, Lesson rules). That change alone moved two rounds: `feelings` and
`greetings` have 7 sentences each and were clean on the old band.*

`feelings` misses only on that one sentence.

`greetings` misses on the sentence, and on connective density at 43% against a
50% target — a substring match against a fixed list, which cannot see a
two-clause sentence built without one of those words. Two misses reads
*PRE-SPEC*, but the label overstates it: it needs one sentence and a read, not a
rewrite.

`numbers` (sou3 zi6) tier 2 misses on four of six: 5 sentences against 8 or more,
averaging 5.8 characters against 8–16, no connectives, a 6-line conversation
against 8–10, and no notes at all. It is the last un-retrofitted survivor of the
six pre-spec tier-2 rounds.

### Lesson rules

Measured 2026-12-17 at v180, after retrofit batches 8b and 9, against the four rules in
§3, *Lesson rules*. (On 2026-11-11, before any retrofit: 8 of 52, 135 sentences
short, 217 words unused.) Full per-lesson
table in the script output; `--worklist` lists what each lesson lacks.

| Measure | Count |
|---|---|
| Lessons meeting every rule | **49 of 52** — every tier-1 lesson |
| Lessons pending retrofit | 3 — `feelings`, `greetings` and `numbers` tier 2 |
| Sentences short of the minimum | 5, across 3 lessons |
| Words not yet used where the rule needs them | 4 of 586 |
| Sentences containing none of their topic's words | 0 — Asking Questions 5, rewritten in batch 8 |
| Lessons marked *long* | 1 — `connectives`, 20 sentences, deliberate (§3) |

**Meeting every rule:** `connectives`; tier 1 of `animals`, `body` and `family`
(retrofit batch 1, v169) and of `adjectives`, `clothing`, `fruitveg`, `home`
and `location` (batch 2, v170) and of `attractions`, `classifiers`, `drinks`,
`numbers` and `restaurant` (batch 3, v173) and of `colors`, `cooking`,
`directions`, `emergencies` and `feelings` (batch 4, v175) and of `greetings`, `hotels`, `shopping`, `transport` and `weather` (batch 5, v176) and of `friends`, `hobbies`, `meatseafood`, `money` and `school` (batch 6, v177) and of `sports`, `work`, `tech`, `phrases` and `yesno` (batch 7, v178) and of `questions`, `particles` and `tense` (batch 8, v179) and of `modals`, `comparisons`, `pronouns`, `food` and `time` (batches 8b and 9, v180); and tier 2 of `body`, `comparisons`, `food`,
`friends`, `modals`, `restaurant` and `shopping`.

**Tier 1 was authored to a different shape** — 5 sentences and a 6-line
conversation — so the 44 lessons that failed on 2026-11-11 were not 44 defects.
It was one decision to raise the shape, and the retrofit that followed from it
(§5.9), complete for tier 1 at v180.

### Tier-1 shape

How simple tier 1 is, against the guide in CONTENT_SPEC_TIER1.md §4–§5.
**Reported, never enforced** — the guide has exceptions by design. Length is in
Chinese characters; `connectives` is exempt. Run 2026-12-17 at v180.

| Measure | Count |
|---|---|
| Tier-1 lessons measured | 41 |
| Sentences of up to 8 characters | 401 of 410 (98%) |
| Sentences of 9–12, carrying two lesson words (allowed) | 7 |
| Sentences of 9–12, no second lesson word (listed) | 2 — Clothing, Drinks |
| Sentences over 12 (flagged) | 0 — Days & Time's 19-character sentence was split at v180 |
| Sentences carrying a listed connective | 1 — Hobbies, 之前 (zi1 cin4) |
| Chat lines of up to 9 characters | 274 of 306 (90%) |
| Chat lines of 10–12 | 32 |
| Chat lines over 12 (flagged) | 0 — Modal Verbs' 15-character line went with its chat at v180 |
| Chat lines carrying a listed connective | 14 |
| Chats with a connective in more than two lines (listed) | 0 — Adjectives' chat was rebuilt at v170 |

### Note coverage

273 of 362 sentences (75%), well past the original 15–25% target. The share
fell with the retrofit because a new sentence gets a note only when it has
something to teach. Worst first, at v170:

| Topic | Tier | Notes | Coverage |
|---|---|---|---|
| numbers | 2 | 0/5 | 0% |
| animals | 1 | 3/10 | 30% |
| connectives | 1 | 9/20 | 45% |
| body, location | 1 | 6/12 each | 50% |
| attractions, colors, work | 1 | 3/5 each | 60% |
| body, food, friends, restaurant, shopping | 2 | 5/8 each | 63% |
| pronouns | 1 | 5/8 | 63% |
| adjectives | 1 | 8/12 | 67% |
| feelings | 2 | 5/7 | 71% |
| home | 1 | 10/14 | 71% |
| family | 1 | 8/11 | 73% |
| clothing, fruitveg | 1 | 9/12 each | 75% |

> **Two of these are not gaps.** Under spec §5.2, a tier-2 sentence whose only
> teaching point is a connective **gets no note by design** — that is why six
> spec-compliant rounds sit at 5/8 and it would be wrong to "fix" them. Likewise
> `connectives` at 9/20 is correct: its notes are deliberately **grouped**, one
> per function cluster plus near-synonym distinctions, rather than one per
> sentence. The genuine gaps are the tier-1 rounds at 60–80% and `numbers` tier 2
> at zero.

### Fill-the-Gap coverage — retired at v172

Fill-the-Gap was removed at v172 (DES-66), replaced by Chat's Recall mode, which
needs no authored options. Coverage had reached 168/168 topic user turns at v146;
the table that tracked it is gone with the activity.

---

## 3. Authoring conventions

Both tiers have a written spec — **CONTENT_SPEC_TIER1.md**, approved 2026-11-12,
and **CONTENT_SPEC_TIER2.md**. Author to those. What follows describes tier 1
*as built*, derived from what 42 tier-1 lessons look like before the retrofit;
where it and the tier-1 spec differ, the spec is the rule and this is the
starting point.

**A tier-1 lesson:** 10–18 words (median 10; the 17–18 outliers are `time`,
`family`, `body`, `animals` and `home`, where a smaller set would be arbitrary —
you cannot teach half the days of the week). 5 sentences, each with `sid`,
Chinese, jyutping, English, a `bd` breakdown and ideally a `note`. Three run
longer: `connectives` (20 — a deliberate exception, see below), `time` (9),
`pronouns` (8). A 6–7 line conversation embedded at `rounds.1.convo`. A tier note
at `rounds.1.note` giving the grammar framing — present on 27 of 42, and the 15
without are a soft gap rather than a defect.

**The 5-sentence shape is now below the minimum.** The lesson rules below ask
for 8 or more, and tier 1 is being retrofitted to them (§5.9). CONTENT_SPEC_TIER1.md
is what the retrofitted lessons are written to.

**`connectives` breaks the shape on purpose.** A connective is meaningless
alone, so it is sentence-led rather than vocab-led: 16 words, 20 sentences,
grouped notes. Spec §6 explains why, and why it must be authored first.

**A checkpoint** lives at `stage.checkpoint` with its conversation in
`path_convos.json`: an `id` (`<path>-s<n>-cp`, without which completion cannot be
recorded), a `wordCap` for how many stage words the quiz draws (25 throughout
Beginner; Intermediate escalates 25 → 30 → 35 as stages grow), and a `convo` key.
Checkpoint conversations run 8–10 lines with roughly half the turns the
learner's.

**Audio is pre-generated, never synthesised live.** Any new word, sentence or
conversation line needs a `tools/generate-audio.js` run and the files committed.
Authoring without generating ships a silent lesson. The provider is **Azure AI
Speech, `zh-HK` Neural**, since v123 — `zh-HK-WanLungNeural` for words, sentences
and **the learner's own lines**, `zh-HK-HiuGaaiNeural` for the other speaker.
(The two conversation roles were the other way round until v142; see DES-51.)
**A conversation line that names a speaker inherits that casting**, so a name
written into a script is a gender commitment: the other speaker is female and
the learner is male. Four existing lines — in `greetings.json` and
`questions.json` — carry names and were written before this was true of the
audio. Check any new one against it.
Google Chirp3-HD (`yue-HK`) remains selectable as `--provider=google` but only as
a labelled reference: it cannot produce a bare syllabic nasal, so 唔 (m4) and
五 (ng5) come back with a vowel inserted. **That is a content-facing constraint,
not just a pipeline one** — it affected 207 of 1,376 files and would silently
mispronounce any new sentence containing either character.

**Fill-the-Gap distractors — retired at v172.** The four distractor rules that
stood here went with the activity (DES-66). The finding that ended it is worth
keeping: across the 141 turns authored before the rules, the correct answer was
strictly the longest option in 128 (91%), so a learner who read no Chinese
scored about nine in ten by tapping the longest. Fixing it meant rewriting 141
turns, and keeping it meant a distractor step in every batch, for an exercise
that tested recognition rather than recall. **If a choose-the-reply exercise ever
returns, start from that number:** any distractor set has to survive a
length-only guesser before it measures anything.

**One word, one spelling — 畀 (bei2), not 俾 (bei2).** Standardised at v148 across
46 occurrences in ten files. Until then the corpus taught the same word both
ways: Meatseafood, Shopping and the checkpoint conversations wrote "give" as
畀 (bei2) while Attractions, Food, Hotels and Modals wrote it as 俾 (bei2), and
nothing told a learner they were the same word. **That was a content fault in its
own right**, and it surfaced only because the recogniser writes 畀 (bei2) and so
disagreed with half the corpus. 畀 (bei2) is the orthodox written form and what
the recogniser produces, which is why it won. The same applies to the "let /
allow" sense — 唔畀我 (m4 bei2 ngo5) — which is the same word and takes the same
spelling.

**The general rule this is an instance of: where Cantonese admits two written
forms of one word, the corpus picks one and uses it everywhere.** A variant that
appears in some lessons and not others cannot be learned, and it makes every
speak-back attempt on the minority spelling look like a mistake. Before
introducing a character that already has a variant in the corpus, grep for the
other form.

**Conversation titles are not unique.** `beginner-s2` and `intermediate-s1` are
both "Making weekend plans"; `body` tier 1 and tier 2 are both "At the doctor";
`colors` and `clothing` are both "Shopping for clothes". Harmless while titles
are never listed side by side — worth knowing before a screen does.

### Lesson rules

**This is the canonical statement.** Decided by William on 2026-11-11.
`tools/content-report.js` enforces it, and CONTENT_SPEC_TIER2.md points here
rather than restating the values. The measurements behind each value are in
`PROPOSAL-content-playbook.md` §4.

Four rules, the same at tier 1 and tier 2:

| Rule | Lessons of up to 12 words | Lessons of 13 or more |
|---|---|---|
| **Sentences** | At least 8 | At least 10 |
| **Word use** | Every word appears in a sentence | Every word appears in a sentence or the conversation |
| **On topic** | Every sentence contains at least one of the lesson's words | The same |
| **Conversation** | Uses at least 50% of the lesson's words | Uses at least 40%, and runs to at least 8 lines |

- **The sentence count is a minimum, not a target.** If covering the vocabulary
  naturally takes a ninth or an eleventh sentence, write it — a richer lesson
  beats two words forced into one sentence. Above 12 sentences (14 for 13+
  words) the report marks the lesson *long*: a prompt to confirm the length is
  deliberate, never a fail. If a lesson needs far more than that, its word list
  is probably too big or too mixed, and the fix is to split the topic.
- **For a tier-2 round, the topic's tier-1 words count as on topic.** Putting
  known words into longer sentences is what tier 2 is for.
- **Why the 13+ band differs.** A flat 50% of an 18-word lesson is nine words in
  a six-line conversation, which is the stuffing that makes dialogue unnatural.
  The two bands hold the *density* about level — roughly one lesson word a line.

**What the rules do not say, and the tier-1 spec does.** The four rules are the
same at both tiers, so by themselves they do not keep tier 1 simple — and more
sentences plus fuller conversations could quietly make it harder. William's
steer (2026-11-11): tier 1 is simple sentences and simple chats; tier 2 belongs
to the Intermediate path and gets progressively longer and harder. As built, the
tiers are already far apart, which is the baseline CONTENT_SPEC_TIER1.md holds:

| Measured 2026-11-11, `connectives` excluded | Tier 1 | Tier 2 |
|---|---|---|
| Sentence length, median (characters) | 5 | 12 |
| Sentence length, nine in ten are at most | 7 | 15 |
| Sentences carrying a listed connective | 0% | 58% |
| Chat line length, median (characters) | 7 | 11 |
| Chat line length, nine in ten are at most | 9 | 17 |

**"Appears" is a substring match, and has two known limits.** A one-character
word can match inside a longer, unrelated word, so a pass on a one-character
word is a ceiling rather than a proof. And a verb-object word said with
something between its halves — 排幾耐隊 (paai4 gei2 noi6 deoi2) for 排隊
(paai4 deoi2) — is not a substring: the script lists these as *possibly split*
and counts them as not yet used until a reader confirms the use and records it
in `SPLIT_ACCEPTED`. Two are recorded, in Attractions and Hobbies.

**Existing lessons are held by a ratchet.** The 44 that do not meet the rules
are named in `RETROFIT_PENDING` in the script. Any lesson *not* on that list
must pass — so every new lesson is held from the day it lands — and a listed
lesson that starts passing fails the check until its entry is deleted. The list
only gets shorter.

**Two additions for the early beginner path, enforced since v181** (decided by
William on 2026-12-18; the reasoning is CONTENT_SPEC_TIER1.md §4.10 and
`docs/PROPOSAL-beginner-path.md`):

- **The opening ramp.** In the beginner path's first three stages, a tier-1
  lesson's sentences and chat may hold only so many words the learner has not
  been taught yet at that point in the path:

  | Stage | Sentences | Chat |
  |---|---|---|
  | 1 · First Words | ≤ 25% untaught | ≤ 35% untaught |
  | 2 · Building Sentences, 3 · Talking About Time | ≤ 35% | ≤ 45% |

  "Untaught" is measured as `content-report.js --untaught` does: the line split
  into words by its breakdown and the corpus word lists, a word counting as
  taught once a lesson at or before this one has it, or each of its characters,
  as a word. A lesson's own words count as taught, so they help a line pass.
  Latin letters are not counted, and a word in no word list is counted one
  character at a time.
- **Stage-1 chats may run 4–6 lines,** with the hitch optional — so a stage-1
  lesson of 13 or more words needs 4 lines, not 8. The other rules do not
  change: in a lesson of 13 or more words a word may still be carried by a
  sentence instead of the chat.

The ramp has a ratchet of its own, `RAMP_PENDING`: the seven lessons over their
ceiling at v181 (Me You & Them, Yes/No & Politeness, Numbers, Useful Phrases,
Asking Questions, Sentence Particles, Classifiers & Demonstratives), brought
under in the path's P4. It works as `RETROFIT_PENDING` does.

### Writing Chinese in English text

**This is the canonical statement of the rule.** CONTENT_SPEC_TIER2.md §5 points
here rather than restating it, and the project instructions summarise it in one
line. It was a one-line rule until v165, and it was broken more than 250 times
— 80 terms reading-first, 28 intro-note terms and 70 sentence-note terms missing
half their pair, and 24 dormant pattern lines in jyutping alone — because the
line said what to do and nothing said what going wrong looks like, or how to find
out.

**The rule: every Chinese term is written as its characters, then its jyutping
in brackets.** 有冇散紙？ (jau5 mou5 saan3 zi2?). Never the reading alone, never
the characters alone. It applies to every string a learner can see — sentences,
breakdowns, sentence notes, topic intro notes, conversations, and
`patterns.json` if it is ever revived. It applies to the docs too.

**How the pair is written:**
- **Where the gloss goes depends on the kind of note, and each kind is
  consistent.** Topic intro notes put it inside the bracket, after the reading —
  好 (hou2, very). Sentence notes put it after the bracket, in quotes — 心
  (sam1) "heart". Measured at v166: intro notes 57 to 0 inside, sentence notes
  393 to 5 after. Match the note you are writing in. Never the gloss first —
  "very" (好).
- **Emphasis sits on the characters.** <strong>煮</strong> (zyu2), not 煮
  (<strong>zyu2</strong>). Jyutping is not italicised (DES-64).
- **`<strong>` is reserved for the single key term** of a note. Fourteen intro
  notes break this today; see BACKLOG.
- **Chinese punctuation inside the characters is full-width** — 返工呀？ (faan1
  gung1 aa3?), not 返工呀? — and stays with the characters, before the bracket.

**Four compact forms are accepted**, because each gives every character its
reading in one place:
- a pattern with a gap — 同…一樣 (tung4…jat1 joeng6);
- alternatives sharing one bracket, one reading each, in the same order —
  呢/嗰 (ni1/go2), 對唔住，改日啦 (deoi3 m4 zyu6, goi2 jat6 laa1);
- digits with their reading — 999 (gau2 gau2 gau2);
- an optional syllable marked on both sides — 定(係) (ding6 (hai6)).

**The five ways it has gone wrong — each found in the corpus, each a real
example:**

| Failure | Wrong | Right |
|---|---|---|
| Reading first | <strong>zyu2</strong> (煮) | <strong>煮</strong> (zyu2) |
| Reading alone | you'll be asked *jau5 mou5 saan3 zi2?* | 有冇散紙？ (jau5 mou5 saan3 zi2?) |
| Characters alone | 開心 happy | 開心 (hoi1 sam1) happy |
| Reading not in brackets | Same 條 tiu4 as for fish | Same 條 (tiu4) as for fish |
| A find-and-replace that hit the text explaining the change | 畀 (bei2) "give" (also written 畀) | 畀 (bei2) "give" (also written 俾 (bei2)) |

The last one is v148's: standardising 俾 (bei2) to 畀 (bei2) everywhere also
replaced the 俾 (bei2) in the two notes that existed to say the spellings differ.
**A spelling change by find-and-replace must exclude any text that names the
variant** — grep for the old form in notes first and read each hit.

**Characters you cannot read, you can still check.** An author who does not read
characters — or a reviewer who checks by ear — can confirm a pair mechanically:
every character's reading in `data/char-jyutping.json`, the corpus's own taught
readings, should agree with the bracket. That is how v165's 28 intro-note terms
were verified. Where the general dictionary disagrees, it is usually giving the
literary reading — 訂 (ding3) for the taught 訂 (deng6); the corpus table wins.

**How it is checked.** `node tools/jyutping-check.js` after any data change:
§8 fails on a reading written before its characters, anywhere in `data/`; §10
fails on an unpaired term in any topic intro note or sentence note, and accepts
the four compact forms above. The rule itself lives in `tools/note-pairs.js`, so
a new accepted form is added there once. `patterns.json` is dormant and outside
§10; measure it with `node tools/note-pairs-measure.js` before any revival.

---

## 4. Content defects

Measured by `node tools/content-report.js --check`. **All eight checks pass as of
v127**, and all nine since the lesson rules joined on 2026-11-11 (§6). What follows is the record of what was found and closed, kept because the
*shapes* recur — plus the two findings that remain open by design.

### Closed

**Sentence notes broke the character-and-reading rule 70 times. Fixed at v166.**
Measured at v165 by `tools/note-pairs-measure.js` over all 246 sentence notes:
50 readings out of brackets (Same 條 tiu4), 19 characters with no reading — most
of them the notes' Mandarin comparisons, (Mandarin 找) — and 1 reading with no
characters. 46 were bracketed mechanically from the measurement's own findings;
the other 24 were written by hand, every reading checked against
`char-jyutping.json` and the dictionary. A Mandarin comparison is now phrased
"— Mandarin uses 找 (zaau2)" rather than nesting brackets. Three accepted compact
forms the rule misread — shared brackets, digits, an optional syllable — were
taught to `tools/note-pairs.js` under the measurement's decision rule, and two
stray forms, 返工呀? and 同 … 一樣, were normalised in the content instead.
Sentence notes joined `jyutping-check.js` §10 at zero.

**v148's find-and-replace had broken two notes. Fixed at v166.** Restaurant
`restaurant-t1-s01` said 畀 (bei2) is "also written 畀", and Comparisons
`comparisons-t1-s01` said 比 (bei2) sounds like "畀/畀". Restaurant, whose point
is the spelling, now says "also written 俾 (bei2)". Comparisons, whose point is
that 比 (bei2) and 畀 (bei2) sound alike, now names 畀 (bei2) alone — the variant
spelling added nothing there. §3 records the rule this taught.

**`connectives` and `pronouns` were missing from `sw.js`'s `TOPIC_KEYS` precache
list** — 40 keys listed against 42 topic files. Both were added during the
Intermediate expansion and neither reached the list. They still worked online,
because the runtime handler caches a topic on first fetch, so the omission was
invisible on a connected device and showed only as a broken lesson offline from a
fresh install — and `pronouns` is Beginner lesson #1. **Fixed at v122**, found by
device QA rather than by any check; check 8 exists so it cannot recur silently.
This is the only content invariant that lives in a code file rather than a data
file, which is exactly why authoring a topic misses it.

**`topics_index.json` disagreed with the topic files in four places.** Fixed at
v127.

| Drift | Effect |
|---|---|
| `comparisons` listed tiers `[1]`, file has `[1,2]` | Live defect — below |
| `modals` listed tiers `[1]`, file has `[1,2]` | Live defect — below |
| `shopping` r2 said 10 words, file has 9 | Wrong count on a ladder rung |
| `modals` r1 said 12 words, file has 13 | Same |

> **The tier ladder could not see `modals` (mou4 taai3 dung6 ci4) tier 2 or
> `comparisons` tier 2.** `getTierLadder()` calls `getAvailableRounds()`, which
> reads the index, not the topic file. For these two it returned `[1]`, so
> `total <= 1` and the function returned no rungs. Opening either from Topics
> offered no tier 2; opening it inside the Intermediate path rendered no
> cross-reference row. Both are spec-compliant, fully authored, audio-generated
> lessons — the whole of chapter I-3 — and for five deploys they were reachable
> only by walking the path to `intermediate-s3`.

**`intermediate-s3` had no checkpoint `id` and no `wordCap`** — the only one of
15 missing either, so its completion could not be recorded and its quiz had no
cap. Fixed at v127 with `intermediate-s3-cp` and a cap of 25, which is where the
Intermediate ladder starts (25 → 30 → 35 as stages grow) and comfortably above
the stage's 19 words.

All three of the above were authored in the same session that shipped I-3, and
all three are the *last* step of a sequence. See §7.

### Open

**The Saying More checkpoint conversation is set in a clothes shop the learner
has not reached.** `beginner-s5`, *Choosing a coat*, is built around 外套 (ngoi6
tou3, coat) and 褲 (fu3, trousers), both taught in `clothing` — five stages later
since v156, three before it. The move widened the gap; it did not create it. The
scene's grammar is right for the stage: it exercises 想 (soeng2), 可以 (ho2 ji5),
應該 (jing1 goi1), comparison with 過 (gwo3) and 啲 (di1), and 最 (zeoi3). Only its
nouns are early. The rest of its untaught chunks, such as 不過 (bat1 gwo3, but) and
而且 (ji4 ce2, and also), are ordinary glossed conversation vocabulary and not
the issue. **Fix:** re-set the same ten-line exchange around things taught by
stage 3, keeping its grammar, then regenerate its audio with
`node tools/generate-audio.js --convo=beginner-s5` — conversation-voice files
only, so the DES-51 voice casting applies.

**Attractions' intro note tells learners to watch for 唔可以拍照 (m4 ho2 ji5
paak3 ziu3, 'photos not allowed') signs.** That is the spoken phrase; signs are
written in standard Chinese, typically 請勿拍照 (cing2 mat6 paak3 ziu3, 'please do
not take photos'). v165 wrote the characters in and kept the wording. A one-line
rewording if a native reader agrees.

**`patterns.json` would bring 81 more if revived.** 24 of its 66 `structure`
lines are jyutping alone — nei5 hou2 / zou2 san4 / zoi3 gin3 — and the file is
dormant (§4 *Not a defect*), so no learner sees them. Measured into a separate
bucket by the same tool. Fix before any revival, not now.

### Open by design

**`numbers` (sou3 zi6) tier 2 is unstaged.** It sits in the Intermediate
`lessons` array but in no stage, so under staged rendering it is invisible. This
is the documented consequence of flipping the path from flat to staged: the
pre-spec tier-2 rounds dropped off the visible path until their chapters were
built. Five have since been staged with I-4 and I-5; `numbers` belongs to I-2,
which is not built. **It resolves when I-2 lands**, and needs a spec retrofit at
the same time.

**`intermediate-s2` does not exist** — I-2 Sentence Grammar is a reserved slot,
not an accident. This answers the question BACKLOG.md carried open from
2026-07-25.

Both sit in an `EXPECTED` allowlist in the script, printed as *expected* rather
than hidden, each with a comment naming what removes it.

**44 of 52 lessons do not meet the lesson rules.** Not a defect in the content
as authored — the rules postdate it. Counts are in §2, the rules in §3, the
plan in §5.9. They sit in `RETROFIT_PENDING`, reported on every `--check` run as
*retrofit pending* rather than hidden.

### Not a defect, but worth knowing

**`data/patterns.json` is dormant.** 66 patterns in 25 groups (48 tier-1, 18
tier-2), 150 drills, 600 drill items, 198 KB, fully ID-minted, still validated on
every `validate.js` run. **Nothing loads it** — not fetched by `data.js`, not in
`sw.js`'s precache, not referenced outside the validator. Patterns/Drills were
removed from the app entirely rather than soft-hidden; the file survived. It is a
real asset: if the Stage 3 checkpoint activity (§5.5) ever wants drills, this is a
large head start, and the spec already flags connectives as a natural fit for it.
Keep it and keep validating it, but **it is not part of the live corpus and should
not be counted as content a learner can reach.**

**Topic and category icons are live data.** `meta.icon` in each topic file and
the icons in `categories.json` are still emitted — on the Topics grid, its
category headers and its filter. The v124 emoji sweep counted pictographic
codepoints in strings emitted *by `render.js`*, and DESIGN_SYSTEM §3.6 grants the
Topics category grid its exception, so these were correctly out of scope. **A new
topic still needs an icon chosen.** `meta.color` is a different story — it is
overridden by `BRAND_ACCENT` in `data.js` and is dead data kept for reference.

---

## 5. The plan

The Intermediate path's shape is **decided, not open**. Six theme-stable chapters,
built and wired one at a time. Learner-facing order is fixed by the table below;
build order is free.

### 5.1 The six chapters

**v1** = build in the first pass. **v2 reserved** = a permanent home kept in the
same chapter, built *only if* that topic later passes the genuine-depth gate
(spec §2) — otherwise it stays tier-1 forever. The point of reserving homes now
is that adding a topic later never forces a re-grouping.

| Ch | Stage | Name | v1 lessons | v2 reserved |
|---|---|---|---|---|
| I-1 | `intermediate-s1` | Connectives | connectives ✅ | — |
| I-2 | *unbuilt* | Sentence Grammar | particles R2, questions R2, tense R2, numbers R2 | classifiers R2 |
| I-3 | `intermediate-s3` | Saying More | modals R2 ✅, comparisons R2 ✅ | adjectives R2, time R2 |
| I-4 | `intermediate-s4` | Food, Dining & Shopping | food R2 ✅, restaurant R2 ✅, shopping R2 ✅ | cooking R2, clothing R2, money R2 |
| I-5 | `intermediate-s5` | Me & My People | greetings R2 ✅, feelings R2 ✅, body R2 ✅, friends R2 ✅ | family R2 |
| I-6 | *unbuilt* | Out, Work & Safety | transport R2, work R2, emergencies R2 | directions R2, hotels R2, tech R2, school R2 |

**v1 is 17 lessons** — connectives plus 16 tier-2 rounds, roughly half the depth
of Beginner's 41. Ten are built. Seven remain: six fresh (`particles`,
`questions`, `tense`, `transport`, `work`, `emergencies`) and one retrofit
(`numbers`).

`greetings` tier 2 sits in I-5 as the social-register piece rather than with the
grammar chapters. `modals` and `comparisons` were promoted out of the v2 pool
into v1, which is what keeps I-2 and I-3 sized right instead of forcing a
re-group later.

**Likely to stay tier-1 permanently, no slot reserved:** `yesno`, `phrases`,
`meatseafood`, `fruitveg`, `drinks`, `colors`, `animals`, `weather`, `hobbies`,
`home`, `location`, `attractions`, `sports`. Vocabulary sets already complete in
one register — the "ten more nouns" trap.

> **The v2 reservations are homes, not a backlog.** If every one were built,
> Intermediate would balloon to ~29 lessons and stop being distinct from
> Beginner. Each must pass the genuine-depth gate on its own merits, and most are
> expected to stay tier-1.

### 5.2 Building a chapter

Three pieces, in order: **content** (author or retrofit each topic's tier-2 round
to spec, proposed as a review `.md` first), **checkpoint conversation** in
`path_convos.json`, then **wire the stage** into `learning_paths.json` with its
topics in `lessons` at the right tier. Full step list in spec §11 — and note
steps 4, 8 and 9, which are the three that have been missed before.

**One chapter is roughly:** 2–4 × (10 words + 8 sentences + notes + a 9-line
conversation) + a checkpoint conversation + an audio run + the wiring. That is
the unit to estimate against.

### 5.3 Remaining v1 work

**I-2 Sentence Grammar** — four lessons, three fresh and one retrofit. Directions
already sketched: `particles` R2 takes 喇 (laa3) / 㗎 (gaa3) / 囉 (lo3) / 咋
(zaa3) / 添 (tim1) / 喎 (wo3) in nuanced use; `questions` R2 takes indirect
questions, tag questions (係咪 hai6 mai6) and softened requests; `tense` R2 takes
aspect stacking (食緊 (sik6 gan2) + 喇 (laa3)), experiential 過 (gwo3) and
reversive 返 (faan1); `numbers` R2 takes hundreds and thousands, fractions and
approximate counts (幾 (gei2), 成 (sing4)). **Building I-2 also clears both
allowlisted findings in §4** — it stages `numbers` tier 2 and closes the
numbering gap.

**I-6 Out, Work & Safety** — three lessons, all fresh: `transport`, `work`,
`emergencies` at tier 2.

> **`transport` has no tier-2 round.** One handover recorded it as "already has a
> pre-spec R2 draft, needs retrofit"; the build plan recorded it as fresh. The
> repo settles it — `transport` has tier 1 only. Treat it as a fresh build. This
> is worth keeping as a shape: two handover documents disagreed and neither
> flagged it, because neither was checked against the data.

### 5.4 Queued behind the chapters

**`clothing` tier 2** — the sizing vocabulary displaced when `shopping` tier 2
was refocused onto bargaining: 試吓 (si3 haa5), 尺碼 (cek3 maa5), 緊 (gan2), 鬆
(sung1), 大碼 (daai6 maa5), 細碼 (sai3 maa5). It has a reserved home in I-4.

**Fill-the-Gap `opts`** — done at v146, then removed with the activity at v172
(DES-66). Nothing queued.

**Note-authoring** — the genuine gaps from §2, once the design-by-omission cases
are excluded. `numbers` tier 2 (0/5) resolves with its I-2 retrofit; the tier-1
rounds at 60% are the rest.

### 5.5 Stage 3 checkpoint activity

A third checkpoint activity alongside Words and Conversation, replacing the
removed Patterns slot. The hub already accommodates it without layout changes —
the activities are numbered and the diamond progress ring scales to three
segments. **If it is designed as a sentence-recall activity it needs no new
authoring and is a pure feature; if it is designed as pattern drills it revives
`patterns.json` and becomes a content decision.** That fork is why it appears
here as well as in BACKLOG.md. Sentence audio is now pre-generated, which opens
listening-based designs that were not available when the slot was emptied.

### 5.6 Advanced path

A shell committing to three things — natural register, idioms, family-context
conversation — none of which the tier model supports well: a tier 3 of an
existing topic is a different proposition from an idiom lesson with no topic
parent. **The model question comes before any authoring.** One piece is already
specified: spec §6 parks a tier-2 connectives round of written and formal forms —
無論…都 (mou4 leon4…dou1), 既然 (gei3 jin4), 否則 (fau2 zak1), 與其…不如
(jyu5 kei4…bat1 jyu4) — at the start of Advanced. The tier ladder and
`tier-harness.js` already handle three tiers, so rendering is not the constraint.

### 5.7 Immersion / Pimsleur-style audio dialogues

The largest unbuilt content idea and the least specified. Two candidate shapes —
pure immersion (native-speed scripted Cantonese, 2–4 distinct voices) or
structured drill (English cues alternating with Cantonese, response pauses,
spaced revisits). **They need different script formats, so the direction must be
chosen before a line is authored** — the one item here where starting early is
actively wasteful. Technically unblocked either way: fixed scripts fit the
existing offline audio pipeline exactly as checkpoint conversations do. Playback
and nav placement stay in BACKLOG.md as feature questions.

### 5.8 Per-stage checkpoint watermark

15 authored characters plus a field in `learning_paths.json` — 句 (geoi3) for
Building Sentences, 家 (gaa1) for Home & Surroundings, 人 (jan4) for Me & My
People. Authored content, but the decision is a design one and lives in
BACKLOG.md against DESIGN_SYSTEM §Watermark. **Adopt only if checkpoint heroes
start feeling samey** — the fixed 站 (zaam6) is the deliberate default.

### 5.9 Retrofitting to the lesson rules

Approved 2026-11-11. It began with 44 lessons, 135 sentences short of the
minimum and 217 words not yet used where the rules need them.

**Batch 1 shipped at v169 (2026-11-13): Family, Body Parts, Animals & Pets.**
18 new sentences, one rewritten, and all three chats rebuilt on a scene card —
`docs/review/2026-11-12-batch-1-review.md` has every line and every flag. It
was the playbook's pilot; what it found is in CONTENT_PLAYBOOK.md §6.

**Batch 2 shipped at v170 (2026-11-17): Home & Rooms, Common Adjectives,
Clothing, Fruit & Vegetables, Location & Position.** 37 new sentences, 2
changed, five chats rebuilt — `docs/review/2026-11-14-batch-2-review.md`. It
was the first batch to use a second AI model on one review pass, and two Body
Parts lines held over from batch 1 changed with it.

**Batches 3 to 9 shipped at v173, v175 to v179, and v180** — the last, 8b and
9 together (2026-12-17): Modal Verbs, Comparisons, Me You & Them, Food & Dishes,
Days & Time. Each has its review document in `docs/review/`. **Every tier-1
lesson now meets the lesson rules and the tier-1 spec.** Left: the tier-2 rounds
of `feelings`, `greetings` and `numbers` — 5 sentences and 4 words — held to
CONTENT_SPEC_TIER2.md; `node tools/content-report.js --worklist` lists them.

**The procedure is `CONTENT_PLAYBOOK.md`**, revised on William's review and
confirmed by him on 2026-11-14. **It has no native-speaker review step**
(William, 2026-11-14): the independent AI review and his own approval carry
each batch, and anything a native speaker has ever ruled on is held in the
playbook's house list. An earlier version of this section said nothing blocked
the retrofit before the procedure had been written or run; that was wrong, and
batch 1 was the run that settled it.

The native-speaker checks that did happen, in November 2026, are the evidence
the playbook's rules rest on: the review sheet of 2026-11-12
(`docs/review/…-RESULTS.md`) — 好的 (hou2 dik1) as a reply is out, 好呀
(hou2 aa3) is in, and the 14 random lines were all marked fine — and the
word-list audit of 2026-11-13.

**Quality first, not least disturbance** (William, 2026-11-12). The aim is that
every tier-1 lesson meets the spec as if authored new. A sentence that meets it
stays; one that does not is rewritten; a chat is rebuilt where that makes it
better, and its audio regenerated whole. So the 135 sentences and 217 words
above are the floor of the work, not the size of it — how many existing lines
get rewritten is not known until each lesson is read against the spec. The
method is CONTENT_SPEC_TIER1.md §10.

**How it runs:** by `CONTENT_PLAYBOOK.md`, in batches of three to five
lessons — each drafted, put through the AI review passes (three by Claude, one
by a second model that William runs by hand), settled by the
playbook's flag rule, written up in a review document and approved by William,
with every flag and every change logged. Each batch deletes its lessons from `RETROFIT_PENDING`.

The big lessons need more than sentences: the seven tier-1 lessons of 13 or
more words — Animals, Body, Family, Home, Time, Modal Verbs and Pronouns — also
need their conversation taken from 6 lines to 8, which means new conversation audio
in both voices (DES-51).

---

## 6. Checks

**`tools/jyutping-check.js`** — a standing check, and the one that holds the
rule in §3 *Writing Chinese in English text*. Its content sections: §8 fails on a
reading written before its characters, in any string in `data/`; §9 fails if a
sentence or chat line, said perfectly, would read back differently from its
lesson; §10 fails on an unpaired term in a topic intro note or sentence note.
Each carries a
self-test of planted right and wrong forms, so a loosened pattern fails on its
own fixtures instead of passing an empty scan. Run it after any data change,
with `validate.js`.

**`tools/note-pairs-measure.js`** — a **diagnostic**, closed at v166. It
measured the same rule (`tools/note-pairs.js`, shared with §10) over sentence
notes, classified every hit, and found the 70 gaps v166 fixed; sentence notes
then joined §10 at zero. It stays in `tools/` because `patterns.json` would need
the same measurement before any revival — it still reports that file's 81 gaps
in a separate DORMANT bucket. Exits 0; `--list` for every finding in context.

**`tools/gap-opts-check.js`** — deleted at v172 with Fill-the-Gap (DES-66).

`node tools/content-report.js --check` asserts nine properties and exits 1 on
failure. It is **standing check 9**, joining the eight in IN_PROGRESS.md, and is
the first of them that reads content rather than CSS, JS or navigation. Run it
with `tools/validate.js` after any data change; the two do not overlap.
`validate.js` checks IDs, references and file integrity — whether the data is
well-formed. `content-report.js` checks whether the curriculum the data describes
is coherent.

1. **Every lesson in `lessons[]` belongs to one of the path's stages.** The two
   arrays describe the same curriculum and nothing else makes them agree.
2. **Every (topic, tier) pair belongs to at most one path.** The ladder's
   cross-reference names a path; two owners makes it name the wrong one. Also
   asserted by `tier-harness.js` — duplicated deliberately, because a content
   author is likelier to run this script than that one.
3. **Every lesson's (topic, tier) exists in the topic file.**
4. **Every checkpoint has an `id`, and any conversation it names exists.**
5. **Stage numbering is contiguous.**
6. **Every topic is mapped to a category and every mapping points at a topic.**
7. **`topics_index.json`'s tier lists and word counts match the topic files.**
8. **Every topic file is in `sw.js`'s `TOPIC_KEYS`.**
9. **Every lesson meets the lesson rules of §3, or is named in
   `RETROFIT_PENDING`.** Added 2026-11-11. A ratchet: an unlisted lesson that
   breaks a rule fails, and so does a listed lesson that now passes, until its
   entry is deleted. A `SPLIT_ACCEPTED` entry whose line has since changed
   fails too. The word matcher carries a self-test of planted right and wrong
   forms and exits 2 if it breaks. `--worklist` prints what each pending lesson
   lacks; add `--md` for a pasteable document.

Checks 1 and 5 currently report against I-2's reserved slot. Rather than let them
report a known-benign finding on every run — which trains you to skim the output,
the lesson STATUS.md already records about standing check 3 — both sit in an
`EXPECTED` allowlist at the top of the script, printed as *expected* rather than
hidden, each with a comment naming what removes it. **Delete the entries when I-2
is built and the checks start failing again.**

The script also prints one thing it does **not** enforce: tier-2 spec compliance,
which is content debt rather than a data defect. (Its Fill-the-Gap coverage table
went with the activity at v172.) And
it marks a lesson *long* past 12 sentences (14 for 13+ words) without failing
it — only a person can say whether a thirteenth sentence earns its place. The
**Tier-1 shape** table is the same kind of thing: it lists long sentences and
chat lines by name and can never fail the check.

---

## 7. Notes worth carrying forward

**A rule stated in one line and checked nowhere was broken more than 250 times.**
"Every Chinese character is immediately followed by jyutping in brackets" sat in
§3 and in the tier-2 spec throughout, and the corpus broke it in five distinct
ways (§3). Every author read the rule; none of the five shapes was named, and
no check ran on notes until v162. **A content rule is not in force until a check
holds it** — and the check is not trustworthy until it has failed on a planted
example of each shape it claims to catch.

**Derived data maintained by hand will drift, and the drift is invisible.**
`topics_index.json` summarises the topic files so the app can boot without 42
fetches. Nothing regenerated it when `modals` and `comparisons` gained a tier 2,
so the app has been unable to see chapter I-3's content ever since. Every check
passed throughout, because each file was individually valid. **The long-term fix
is to generate `topics_index.json` from the topic files rather than edit it** —
check 7 closes the hole; a build step would remove it.

**The same session authored the content, missed the index, and missed the
checkpoint `id`.** Three omissions, one session, all of them the *last* step of a
sequence. That is not carelessness so much as a workflow with no terminal check,
which is what spec §11 and `--check` now provide.

**A handover is a snapshot, and two snapshots will disagree.** The recovered
handovers said `transport` had a pre-spec tier-2 draft; the build plan said it
was fresh; the repo has neither. Nobody noticed because handovers were written
from memory of the session, not measured against the data. **This file replaces
them — and it earns that only if its numbers stay generated.**

**A count can be correct about the wrong thing.** "600/600 words" was carried in
the project instructions for months. It was never wrong — it was the drill-item
count, correctly reported by a validator line about drill items, read as a word
count. **When a number is quoted in a doc, quote what produced it.**

**Content and code defects hide in each other's blind spots.** The `modals` tier
ladder defect is a content defect with a code symptom: the JS is correct, the CSS
is correct, every file parses, and a learner never sees a lesson that exists. The
`sw.js` precache omission is the mirror image — a content change whose only
evidence is in a code file, and whose symptom appears only offline.
