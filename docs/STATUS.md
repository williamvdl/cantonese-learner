# STATUS — Tea House Cantonese Learner

*Edit this file in place as things ship. It reflects the app as it stands today —
not a history log. Approved design decisions and whether they were built live in
`DESIGN_DECISIONS.md`.*

> **This file used to say the commit history was the history log. It isn't.**
> Checked 2026-08-01: 22 of the last 25 commits are titled *"Add files via
> upload"*, GitHub Desktop's default. The **diffs** are intact, so *what* changed
> between any two deploys is fully recoverable — but nothing in the repo says
> *why*, which means the deploy table below is the only changelog there is. That
> raises the stakes on it being right, and it is worth adopting a one-line commit
> convention (`v121 — <what changed>`) so this file stops being load-bearing on
> its own.

Last updated: 2026-12-22 · sw.js at v184

## Confirmed live and working
- **Every note writes every Chinese term as characters, then jyutping in brackets** (v165–v166) — all 34 topic intro notes and 246 sentence notes, held at zero by `jyutping-check.js` §10 using the one rule in `tools/note-pairs.js`; the full rule is CONTENT.md §3. Body's doctor chat line spells 係咪 as hai6 mai6 (v164). Confirmed on the Pixel 2026-11-06.
- **Five smaller deploys, v155 to v159** — confirmed on the Pixel 2026-11-06: larger Learn / Chat / Quiz tabs and small-caps labels (v155); Saying More third on the Beginner path (v156); the corrected Adjectives sentence and Modal Verbs chat, with new audio (v157); the checkpoint Words quiz auto-playing listen prompts like the topic quiz (v158); "You chose" showing the picked word's Chinese, jyutping and English (DES-60, v159). Each has its row in the deploy table.
- **"You said" reads back as the lesson when the learner gets it right** (v163, DES-65). On all four speak surfaces, a heard character that is the same as the lesson's takes the lesson's syllable, so 哥哥 (go4 go1) no longer reads go1 go1; anything said differently keeps its own reading. Lines with a Latin name or 999 keep the old reading (BACKLOG). Confirmed on the Pixel 2026-11-06.
- **Topic intro notes put the character first** (v162, DES-64): 煮 (zyu2), never zyu2 (煮), with any gloss in the same bracket, enforced by `jyutping-check.js` §8. Confirmed on the Pixel 2026-11-06.
- **Speaking keeps listening through pauses** (v160–v161, DES-61/62/63,
  MOCK-40-B). With an Azure speech key saved in Settings, all four speak
  surfaces (the Learn *Say it back* sheet, Chat's Speak mode, the checkpoint
  sentence review, Translate's speak-back) record until the learner taps Stop,
  then send the clip to Azure fast transcription. With no key, the browser's
  listener is unchanged. Cost guards: leaving discards the recording, a silent
  clip is never sent, silence either side is trimmed, and recording stops by
  itself at 30 seconds. A momentary failure is retried once. **Personal use
  only until the A2 proxy exists** — the key is William's. Confirmed on the
  Pixel 2026-11-04.
- **Checkpoint sentence review** (v134, DES-44/45). Third checkpoint activity:
  8 sentences per run from a seeded ring over the stage's pool, in listen,
  produce, or mixed mode. Grades like Speak but never blocks — "Next" is always
  enabled, every item has an escape hatch that marks it revealed rather than
  failed, and "Mark sentences reviewed" completes the activity regardless. A
  produce mismatch states no verdict either way. Completing a full pass of the
  pool shows a milestone; the ring never exhausts.
- **Speak feedback on sentences — complete, DES-38 through DES-42** (v130–132).
  A mic button on a sentence card in Learn opens a "Say it back" sheet —
  reuses the `.sheet` host built for Settings, and the
  `.speak-card`/`renderSpeakBreakdown()` markup Chat's conversation Speak mode
  already had. Chat's own screen is unchanged (DES-40): the two are
  different-shaped problems, so reuse is at the content layer, not the
  surface. A listen-again control sits in the sheet head (disabled while the
  mic is live, to avoid the played-back audio feeding back into the
  recogniser), and "You said" carries jyutping derived from the corpus
  itself — no API call — via `tools/build-char-jyutping.js`, with honest
  markers for characters outside the corpus or with more than one reading in
  it. **A forgiven near-miss gets its own neutral "Close" panel** (DES-42),
  distinct from both a correct match and a genuine reject — the differing
  syllable is a `--brand` accent, not `--feedback-bad`, so an accepted attempt
  never looks like an error. Nothing from this line of work remains open.
- **Speak mode accepts near-misses** (v129). `fuzzyMatch()` was strict equality
  after punctuation stripping, which produced a **~25% false-reject rate on
  sentences** in the ASR probe — correct speech marked wrong. Two rules now, both
  sized from the probe's captured cases rather than picked: a **differing
  sentence-final particle is free** (喇 (laa3) / 啦 (laa1) are a real minimal pair,
  but particles are acoustically reduced and variable in running speech, so a swap
  is not evidence of an error — `tools/asr-testset.js` excludes them as probe
  targets for the same reason), and **one edit per four target characters, exact
  below four.** The scaling is the point: one substitution in an eight-character
  sentence is almost always a recogniser homophone, whereas one substitution in a
  two-character word *is* the word — 媽媽 (maa1 maa1) heard as 嫲嫲 (maa4 maa4) is a
  different word, not a glitch. Verified against all 13 cases from the probe runs:
  both real false rejects now pass, all six genuine detections still fail.
  **`SPEAK_FINAL_PARTICLES` in `app.js` is asserted against `particles.json` by
  `tools/validate.js`** — `app.js` cannot read a topic file at load time, so the
  set is a literal, and a hand-copied list that drifts silently is the root cause
  of several past defects. The check was verified to fail in both directions.
- **Patterns/Drills removed** from the app entirely (not soft-hidden). Its
  content, `patterns.json`, was **archived on 2026-12-21** to `archive/patterns/`
  with its own checker, which nothing runs; no release check reads it any more
  (CONTENT.md §4, and the folder's README for what a revival needs).
- **TTS replaces the browser's Web Speech API** for all pre-generatable content
  (words, sentences, topic Chat conversations, checkpoint conversations). Full
  audio generation run complete, not just a test batch.
  - **Azure AI Speech, `zh-HK` Neural** (v123 onward). `zh-HK-WanLungNeural`
    (male) narrates words and sentences and plays **the learner's own lines**;
    `zh-HK-HiuGaaiNeural` (female) plays the other speaker. Only three
    `zh-HK` voices exist — WanLung, HiuMaan, HiuGaai — confirmed against the live
    `voices/list` endpoint rather than the documentation. All three were
    auditioned and HiuGaai was picked as the female voice. **The two conversation
    roles were the other way round until v142** — see DES-51.
  - *Was, until v123:* Google Cloud Chirp3-HD, `yue-HK` voice. Default **Puck** (male) for
    words/sentences. Conversations use two voices picked per line by speaker.
    **Superseded at v123 — see the Azure entry below.**
  - Generated via `tools/generate-audio.js` (vanilla Node, no npm deps, auth via
    the `SPEECH_KEY` / `SPEECH_REGION` environment variables). Incremental — safe
    to re-run. **After any `--force` run, bump `AUDIO_CACHE` in `sw.js`** (v161):
    phones keep every clip they have played, so a file regenerated under an old
    name is otherwise never fetched again. Carries a `--provider=google` backend as the A/B reference only;
    that path still authenticates through `gcloud auth print-access-token`.
  - **`docs/PROBE_METHOD.md`** (2026-08-22) carries how to run an investigation
    at a cost proportionate to the answer — read the shipped handler a probe
    mirrors, stop and instrument at the second consecutive fault, pre-register
    the pass bar, derive the test set, version-stamp anything run on a phone.
    Written after two investigations whose findings did not justify their cost.
  - `tools/tts-probe.js` (v123) answers "which voices does a provider offer, and
    how does each handle a given sound" by calling `voices/list` and synthesising
    a fixed six-phrase set through every one. Not a standing check — it asserts
    no invariant — but the thing to reach for before any future voice question.
  - Six diagnostics from the 2026-08-15 and 2026-08-17 pronunciation
    investigations, all non-standing, none in the `sw.js` precache list, and all
    kept because the questions will be asked again:
    `tools/pron-probe.html` (Azure Pronunciation Assessment — answered: browser
    transport works, zh-HK scoring is tone-blind), `tools/tone-probe.html`
    (two-speaker F0 contour probe — answered: tone is measurable in-browser
    *from deliberate citation forms*, and established the noise floor and the
    four confident classes), `tools/tone-reference.html` (builds tone references
    from the existing TTS corpus — answered: good height anchor, unusable shape
    anchor; build R2 downloads the result so it can be committed rather than
    pasted), `tools/segment-probe.html` (can a multi-syllable word be split from
    its pitch track — answered: no, across a pre-registered seven-run grid),
    `tools/align-check.html` (does Azure return usable syllable times for zh-HK —
    answered: yes, from word entries, if the reference text is sent with the
    characters spaced apart), and `tools/tone-prototype.html` (all three
    candidate feedback designs over one recording — answered: none of them is
    usable against a synthetic reference). See DES-37.
    Three more from the 2026-11-03 listening investigation, closed and kept on
    the same terms: `tools/azure-pause-check.js` (does Azure stop at a pause —
    answered: no, both endpoints, up to 8 s; its `--only=gemini` arm is built and
    unrun, kept for the Gemini fallback in BACKLOG), `tools/azure-corpus-check.js`
    (does the matcher accept Azure's spellings — answered: yes, 1.0% and 1.6%
    false rejects against a 10% bar), and `tools/listen-probe.html` (a native
    speaker on the Pixel — answered: 10 of 10 on fast transcription). Raw results
    in `tools/runs/`; one native export there is a standing check's input.
  - Playback goes through `speakItem()` / `speakConvoLine()`. Web Speech API is
    kept, deliberately, only for the Translate tab (no stable ID to pre-generate).
  - No fallback on missing audio by design — a toast shows instead of a silent
    synthetic-voice substitute. Since v161 (DES-63) the toast says why: offline,
    unreachable, or — only on a real 404 — not generated yet.
  - **Works offline once played** (v161). `sw.js` keeps every clip in its own
    cache, `cantonese-audio-v1`, which deploys don't clear. A clip never played
    online still can't play offline; saving all 24MB ahead of time is in BACKLOG.
- **Stable IDs** fully in place — 635/635 words, 553/553 sentences (v184).
  Validator passes clean. The archived pattern drills keep their own IDs and are
  not counted here.

## Design system — phases 1–6 complete, rollout closed

**The app now renders entirely from the token and primitive layers.** No colour
is injected from JavaScript anywhere. Established 2026-07-25, applying from
sw.js v95 onward; phase 2 shipped across v96–v103, phase 3 across v104–v107,
phase 4 across v108–v112, phase 5 at v113, phase 6 across v114–v120.

**The rollout is complete.** Phase 6 was the last, and it closed at v119 with the
`state.homeView` → `state.topicsView` rename (P6-6), followed by the v120
dead-CSS sweep. Every approved decision in `DESIGN_DECISIONS.md` is built and
there are no *Not built* rows left.

> **v121 is post-rollout convergence, not a seventh phase.** It came from looking
> at the finished app on a device rather than from a plan, and everything it
> fixed was drift *from decisions already made* — mockup 10's separator that was
> never built, mockup 10's standalone shell that was never built, and §1's and
> §3.6's rules about type and emoji that eight and seven call sites respectively
> did not follow. **The rollout closing did not mean the app matched the spec; it
> meant every mockup had been through a phase.** Those are different claims, and
> only the second one was true at v120.

Phase 6 shipped four things that had been approved and silently never
implemented, which is more than any other phase: MOCK-17-fill, the subtab
treatment, at v114; DES-20, the centred header, at v115 — nobody had noticed it
was unbuilt at all; DES-18, the nameplate as a route home, at v116; and
MOCK-11-bar, the docked completion bar, at v118 after four phases of waiting.
Building the bar brought DES-12's collision into existence for the first time,
answered by slimming the bar rather than hiding the tabs (DES-21 stands).

`DESIGN_SYSTEM.md` and `docs/design/styleguide.html` are the source of truth. Read
`DESIGN_SYSTEM.md` before touching `styles.css`, `render.js`, or designing a new
screen.

### Measured state

| | Before phase 2 | Now |
|---|---|---|
| Colour-injection sites in `render.js` | 37 | **0** |
| Render functions taking a `color` param | 8 | **0** |
| Colourless borders (relying on injection) | 12 | **0** |
| Six-digit orphan hexes in `render.js` | 14 | **0** |
| Raw hex in `styles.css` outside `:root` | 68 | **`#fff` only** |
| Border widths in play | 1 / 1.5 / 2 / 2.5 / 3px | **1px + 2px** |
| `border-radius` values | 78 raw px + 19 `50%` | **all on the scale** |
| Competing content columns | 5 | **1 (`--measure`)** |
| `styles.css` | 1292 lines | **1403 lines** (1160 after phase 3; phase 4 added the path-context components, phase 5 three, phase 6 the subtab primitive, the tab bar, the settings sheet and the docked bar, less the v120 sweep) |
| Rules redeclaring the card surface | 12 | **0 (`.card` only)** |
| Painted sizes of the circular play control | 7 (28–44px) | **2 (32 / 44px)** |
| Interactive controls declaring `min-height` under `--tap-min` | 9 | **0** |

`styles.css` declares 428 classes and `tools/dead-css.js` finds an emitter for
every one bar the two known interpolation artefacts. *(This line used to assert
"all 390 classes emitted in `render.js` resolve" — a figure in the direction
nothing measures. `dead-css.js` checks declared → emitter, so that is the
direction the claim is now made in.)*

**The tap-target figure above is narrower than it looks.** It counts rules that
*declare* `min-height` below 44px, and it reached zero at v117 when the drawer
took `.hamburger` and `.drawer-speed-btn` with it. A target built from padding
alone is invisible to that check — which is how the stage stepper shipped at 42px
in v109 and read clean. The stricter check (in IN_PROGRESS.md) still finds two
definite misses, `.path-complete-btn` at 28px and `.translate-dir-swap` at 38px,
plus **11** padding-built targets that need judging individually. Both are in
BACKLOG.md.

### Retired
`CP_GOLD`, `GOLD_HERO`, `BRAND_HERO`, `BRAND_ACCENT` (was in `data.js`), `THEME`
(was in `data.js`), `--gold`, `--gold-tint`, `--gold-text`, `--topic-accent`,
`--font-cjk` (never existed), `.progress-bar` / `.progress-fill`,
`.lesson-header-stacked`, `--jade-shadow`, `.node--sm`, and the whole path banner —
`renderPathBanner()`, `.path-banner*`, `.path-bar*`, `.path-btn*`,
`.path-action-zone`, `.path-next-row`, `.path-tick-badge`, `.path-final-*`,
`.path-step-node`, `.cp-node`, `.path-step-icon`, `.path-banner-action` — and the
orphan hues `#B7861E`, `#e4d4ad`, `#8a6716`,
`#2D5040`, `#8B3A4E`, `#922B21`, `#2A2422`, `#f4f0eb`, `#f8d7da`, `#d4edda`,
`rgba(201,191,160,.6)`, `rgba(231,76,60,.6)`.

### What each phase did

| Phase | sw.js | Outcome |
|---|---|---|
| 1 | v95 | Token layer. `:root` holds every token in §1. |
| 2a | v96 | Six invalid `var(--token)XX` values fixed (five via `color-mix`, so 2d stayed a plain swap). `--font-cjk` → `--font-serif`. **Next-up step emphasis rendered for the first time** — its glow and card shadow had never displayed. |
| 2b | v96 | All radii onto the scale. Five columns → `--measure`. Two fixed grids → `auto-fill minmax()`. |
| 2c | v97 | 67 cold greys collapsed onto `--ink-soft` / `--muted-dark` / `--muted`; 15 border greys onto `--parchment-border`; two cold-black shadows warmed. |
| 2d | v97 | `--gold` split across 43 declarations into milestone / current / header-chrome / neutral, then retired. |
| 2e-i | v98 | **Primitive layer introduced** (`.card`, `.list`, `.section-label`, `.eyebrow`, `.track`, `.btn`, `.wm`). Dashboard converged onto it as its first consumer. |
| 2e-ii | v99 | Shared quiz core — quiz, Word Review and Checkpoint Words together. `.choices` → vertical stack. |
| 2e-iii | v100 | Topic/Learn. Word-card reveal became a tint wash. |
| — | v101 | Fix: duplicate `border` declarations on `.word-card` and `.sentence-play` (see below). |
| 2e-iv | v102 | Conversation and speak mode. Bubble colour is side-driven. `THEME` retired. |
| 2e-v/vi | v103 | Path, checkpoint, header, Topics grid, boot screens, border widths, shadow scale. |
| 3a | v104 | Card-surface collapse. 47 duplicate declarations removed from 12 rules; `.card` is the sole declarer. `.cp-card`'s hand-rolled left edge became `.card--milestone`. Retired `darkenHex()` and the dead `attachEvents(lesson, color)` chain. |
| 3b-i | v105 | `renderHomeScreen()` → `renderTopicsScreen()`, `.home-wrap` → `.topics-wrap`. |
| 3b-ii | v106 | Circular control vocabulary. `.btn-icon` gained `--compact` / `--brand` / `--header`; seven controls at seven sizes became two. Translate's mic emoji became an icon. |
| 3b-iii | v107 | `.pill`, `.tag`, `.btn-listen` ported from `styleguide.html`; five components migrated, four classes retired. Quiz tap-target fix. |
| 4 · 1 | v108 | The `.node` primitive, then the three path fixes expressed on it: the completed-checkpoint retreat (MOCK-05-retreat), next-up emphasis (MOCK-06-C), emoji off the step rows (DES-09). Completed lesson nodes went from a solid jade fill to the primitive's tint + edge, which is what mockup 05 always drew. |
| 4 · 2 | v109 | Path context split by job (MOCK-10-B + MOCK-10-cont). Contextual row and stage stepper above the lesson; the action moved to a continuation card at the foot. `renderPathBanner` and its second progress bar retired — 30 rules. `openPathLesson()` extracted from three copies of one state reset. |
| 4 · 3 | v110 | Fixes off device QA: the stepper's 42px tap target, and the checkpoint hub's hero `◆`, which declared no `color` and so painted near-black on oxblood. |
| 4 · 4 | v111 | Diamond progress (MOCK-07-Asoft) — the `.mk` and `.segs` primitives, ring on the rail diamond, pips, the three-state count line and three-state badge. |
| 4 · 5 | v112 | Stepper to the base 28px node (MOCK-16-S28) and stage context on the checkpoint hub (MOCK-16-H2), with `.node--cp.node--current` for the current diamond. `buildStageInfo()` extracted so the topic screen and hub share one path. `styleguide.html` updated in the same deploy. |
| 5 | v113 | Completion on the Quiz subtab. The continuation card is now present on all three subtabs; while a question is live it takes a reduced form (completion confirmed, forward action dropped) and on the result screen the forward action returns. `isQuizQuestionLive()` is the single source of that distinction. Per-question button relabelled "Next question" (MOCK-12). `.cont-done:last-child` added — the reduced form exposed a divider with nothing under it. Mark-complete's final-step auto-return gated so it can't fire mid-question. `styleguide.html` gained the Continuation section it never had. |
| 6 · 1 | v114 | The subtab treatment (MOCK-17-fill) as the `.tabs` / `.tab` primitive, shared in design with the phase 6 tab bar. Three bordered boxes with a solid brand fill on the active one became one hairline rail with muted labels and a 2px brand underline (DES-19). Retired the four `.subtabs` / `.subtab-btn` rules; `.subtab-btn`'s 42px tap target went with them. `.tabs--top` deliberately **not** ported while it has no consumer. The build corrected a claim that had propagated through three documents — see the note on docs drifting against themselves below. |
| 6 · 2 | v115 | The centred header (DES-20). Nameplate to the centre, info button to the left corner, hamburger stays right, each corner control in a fixed `--tap-min` slot. `.header-actions` retired. Builds a §2 paragraph that had been specified and unbuilt since the design system was written — found because a mockup frame in conversation did not match the app. A dead `letter-spacing: 0.22em` on `.header-title .en` went in the same rule; the grouped meta-label block 586 lines later sets 0.16em and had been winning on source order. |
| 6 · 3 | v116 | The nameplate as a route Home (DES-18, MOCK-18-Thug + N1/N2). `.header-title` gains a `.nameplate` button that hugs its text; nothing marks it at rest, pressing drops its opacity. The state reset behind it is extracted to `goToDestination()` in `app.js`, now shared with the drawer's five menu items so the two cannot drift — the same consolidation `openPathLesson()` got. The history call is the only difference between callers and is a parameter: the drawer replaces (overwriting its own open entry), the nameplate pushes. Repeat taps on Home no-op rather than stacking identical history entries. |
| 6 · 4 | v117 | **The tab bar replaces the drawer** (MOCK-13-tabs), and settings moves behind the header cog as a bottom sheet (MOCK-19-sheet). `renderDrawer()` is gone; `renderTabBar()` and `renderSettingsSheet()` replace it, mounted through one `renderChrome()` helper rather than five copies of the pair. Six navigation icons transcribed into `ICON_PATHS` — the drawer's emoji could not take `currentColor`, so an active destination could not have turned brand. §3.10 reversed: the bar shows on every screen (DES-21). Five dead-CSS pockets and the six `--drawer-*` tokens retired. `goToDestination()`'s `replace` option dropped to zero call sites with the drawer and was removed. |
| 6 · 5 | v118 | **The docked completion bar** (DES-22, MOCK-20-B2, and MOCK-11-bar built at last — approved in phase 4, unbuilt for four phases). `.bar` / `.bar-inner` existed as a §2 entry marked *Not built* since the design system was written; it now exists. Three of the continuation's four states dock; path-complete stays in flow. `--bar-h` gets its first call site since being declared. **`--tabbar-h` corrected from 58px to 46px** — it was taken from a mockup, while the built bar computes to `--tap-min` plus a 2px rule, so all four wrapper clearances had been over-reserving by 12px. |
| 6 · 6 | v119 | **`state.homeView` → `state.topicsView`** — the last item in phase 6, and invisible: no screen changes. The name predated the Dashboard, when Topics *was* Home; since v105 it has pointed at the wrong screen. 16 call sites. The real work was the migration: `history.state` outlives a deploy, so entries written by v118 arrive carrying the old key, and `applyNavSnapshot()`'s `f in snap` guard skips absent fields **silently** — backing out of a topic into a pre-deploy entry would have restored `nav: 'topics'` while leaving `topicsView` false, showing the topic you just left and making BACK look broken. `migrateNavSnapshot()` maps the old key forward at the read boundary. |
| — | v120 | **Dead-CSS sweep, driven by measurement rather than memory.** Removed 16 classes with no emitter (`.mode-btn`, `.conv-mode-pill(s)`, `.mode-row`, `.home-header/title/subtitle`, `.translate-header` + descendants, `.translate-dir-label.muted`, `.speed-row`, `.speed-label`, `.choices-zh`, `.convo-meta`, `.nav-subitem`, `.btn--disabled`, `.tag--brand`, `.tag--milestone`) and the `--ink-drawer` token, whose own comment said *legacy*. Nine hardcoded greys in `render.js` replaced: four by existing primitives (`.section-label`, `.boot-msg` ×3), five by tokens. **No hardcoded colour remains in the JS.** Invisible except one loading state, which gains 20px of padding by adopting `.boot-msg`. The sweep enumerated CSS classes only, so two dead JS handlers survived it — see the note on sweeps below. |

| — | v121 | **Post-rollout convergence, then the tier ladder — one deploy.** Two bodies of work, both off device QA, shipped together because v121 was never deployed on its own. *Convergence (mockups 21, DES-23 to DES-27):* the topic context block is closed with a hairline above and below the stepper and the stage progress hairline is retired; a standalone topic uses the same `.ctx` shell instead of `.back-home-btn`; eight Latin title sites and two score values move from `--font-serif` to `--font-display` at `--fw-semi`; `renderPageHeader()`'s emoji parameter is removed and the path landing loses its card icons. *Tier ladder (mockups 22–24, DES-28 to DES-30):* `.round-selector` retired for `.tierline` / `.ladder` / `.rung`, which state the tier and offer only the adjacent rungs; inside a path the rungs are absent and `.xref` offers the crossing at the foot, one row per adjacent tier, each naming its path; a tier change routes through `goToTier()` → `openPathLesson()`, fixing a defect where switching tier inside a path left the chrome describing the tier just left and wrote completion to the wrong lesson. Also swept: the dead duplicate declarations on the three path-title selectors, and `index.html`'s font comment, which credited Source Serif 4 while the stylesheet loaded Fraunces. New standing check: `tools/tier-harness.js`. |

| — | v122 | **QA fixes off device — six changes, no design decisions.** *Cold-start next-up:* `checkpointProgress()` decided whether a checkpoint offered a Words activity by counting `getCheckpointWords()`, which reads the lazy-loaded topic cache; on a cold start that is always 0, so a checkpoint whose Conversation was already done computed 1 of 1 and `complete: true`, and the dashboard's next-up skipped past it. Availability now comes from `learning_paths.json` — a stage offers Words when it has topics — which is answerable before any topic JSON loads. *Bubble action row* gains a gap; the two controls were flush. *The playing state on a user-side bubble inside a checkpoint conversation* got its own rule: `.bubble-row.right .bubble-play.is-playing` and `.cp-convo .bubble-row.right .bubble-play` tie at 0,4,0 and the later won on `color`, giving a white icon on a white circle. *Back to Lesson* from a quiz now clears `state.flipped` — every other route into a topic already did. *The audio-only quiz direction* reveals the characters and jyutping on a **correct** answer; it was the one path through a quiz where the learner never saw what they heard. *`sw.js` precaches 42 topics, not 40* — `connectives` and `pronouns` were missing, so neither worked offline, and `pronouns` is Beginner lesson one. |
| — | v123 | **TTS migrated from Google to Azure — all 1,376 audio files regenerated.** Not a design change; see the architecture note below and the header of `tools/generate-audio.js` for the full diagnosis. Google's Chirp3-HD `yue-HK` voice cannot produce a bare syllabic nasal, so 唔 (m4) and 五 (ng5) both came back with a vowel inserted, affecting 207 files. Azure's `zh-HK` Neural voices say both correctly at comparable naturalness. Casting mirrors what it replaced: `zh-HK-WanLungNeural` for words, sentences and the non-user speaker, `zh-HK-HiuGaaiNeural` for the learner's own lines. |
| — | v124 | **The emoji sweep (DES-31, DES-32).** 33 pictographic sites in `render.js` reduced to one. Roughly half were removed outright, the rest replaced with `ICON_PATHS` entries or a disclosure chevron. `.result-emoji` and `.review-empty-emoji` collapse into `.result-mark` / `.result-mark--good` (DES-32). The survivor is `📚 All Categories` inside the category filter's native `<select>`, which cannot hold an SVG. `renderCheckpointDone()`'s `emoji` parameter is removed rather than passed empty — the same move DES-27 made on `renderPageHeader()`. |
| MOCK-25-B, MOCK-26-C+ | v125 | **The last two device-QA issues (3, 4, 10a, 10b).** *Contextual row (DES-33, DES-34):* the back control becomes an up control — always to the path timeline, labelled with the path — and the meta slot names the stage beside its own stage-scoped count. Supersedes the backlog's `history.back()` note; the hardware-key divergence is accepted and documented. *Conversation (DES-35, DES-36):* the user bubble goes from a saturated fill to `--brand-tint` / `--milestone-tint`, the `!important` forcing user-side jyutping to white is retired, and a 3px outer edge plus a small-caps name carries the speaker distinction. Tone colour on the learner's own lines goes from absent to 2.19–5.27:1, level with the rest of the app. **Found while re-checking the bubble states against a light ground:** `.bubble--gap`, `.bubble--correct` and `.bubble--wrong` are emitted on the user side at 0,1,0 against `.bubble-row.right .bubble` at 0,2,0, so their background and border have never applied — pre-existing, exposed by the redesign, requalified to 0,3,0. |
| — | v126 | **DES-33 applied to the rest of the app — the sweep v125 should have been.** v125 changed only the contextual row, and the identical fault was live on three more controls, found on device: *Back to Learning Paths* on the path timeline (two emit sites) and both checkpoint-hub controls, including the one reading **"✓ Checkpoint complete — back to path"**, which from the dashboard went to the dashboard. They survived because each screen had grown its own back handler — four of them, three routing through `history.back()` — so there was no single place to enforce the rule. All four collapse into one `[data-up]` handler over a three-value vocabulary (`paths`, `path:<key>`, `topics`); an unrecognised value warns rather than guessing a default. **The activity screens are deliberately left on `history.back()`**: `state.checkpointAct` is only ever set from a hub card, so with one parent the label cannot lie, and converting them would push a third entry onto the stack and leave the hardware key pointing at a finished quiz. |
| — | v127 | **The content register, and the three data defects it found.** `docs/CONTENT.md` (corpus inventory, Intermediate chapter plan) and `docs/CONTENT_SPEC_TIER2.md` (tier-2 authoring rules, previously held outside the repo) join `docs/`; `tools/content-report.js` becomes **standing check 9**, the first that reads content rather than CSS, JS or navigation, and generates every count in the register so none is hand-typed. Its eight assertions found three defects on first run. *`topics_index.json` declared `modals` and `comparisons` as tier-1-only* while both topic files carry a tier 2 — and `getAvailableRounds()` reads the index, not the file, so `getTierLadder()` returned no rungs and the whole of chapter I-3 was reachable only by walking the Intermediate path. Two word counts on the same file were also wrong. *`intermediate-s3` had no checkpoint `id` or `wordCap`* — now `intermediate-s3-cp` at 25. All three, plus the `sw.js` precache omission fixed at v122, were the last step of the session that shipped I-3. |
| — | v129 | **Speak mode stopped marking correct speech wrong.** `fuzzyMatch()` gains two leniency rules sized from the ASR probe's captured near-misses (see *Confirmed live and working* above and the note below). Measured false rejects on sentences were ~25%: 我食咗飯，仲飲咗茶 (ngo5 sik6 zo2 faan6, zung6 jam2 zo2 caa4) came back with 中 (zung1) for 仲 (zung6), and 我部電話太舊喇 (ngo5 bou6 din6 waa2 taai3 gau6 laa3) with 夠 (gau3) for 舊 (gau6). `tools/validate.js` gains an agreement check tying `SPEAK_FINAL_PARTICLES` to `particles.json`. **One deliberate trade:** 要排幾耐隊 (jiu3 paai4 gei2 noi6 deoi2) said with 腰 (jiu1) for 要 (jiu3) now passes — a genuine tone error accepted, at one substitution in five characters. That follows from the stated asymmetry (a false reject costs trust; a missed error costs nothing the app was catching) and from tone detection being abandoned as a feature regardless. |
| MOCK-27-sheet | v130 | **Speak feedback on sentences (DES-38/40).** A sentence card's new mic button opens a "Say it back" sheet — the second consumer of the `.sheet-wrap`/`.sheet-scrim`/`.sheet` host built for Settings at v117, reusing it unchanged. Content is `.speak-card`, the same markup Chat's conversation Speak mode already renders — `renderSpeakBreakdown()` is untouched; this is placement and reuse. Chat's own dedicated screen is **not** replaced (DES-40): a standalone sentence is one bounded action a sheet suits, a Chat walk is sequential and already owns the shape for that. The Android speech-recognition handler (`startListening()`) is refactored into a shared `startSpeechRecognition()` core used by both Chat and the new sheet, rather than a second hand-written copy of the cumulative-finals/dedup handling that took five probe builds to get right the first time (see *Notes worth carrying forward*). Matched has one action, "Done" — no next line to advance into, unlike Chat's "Next"/"Restart"; mismatch's second action is "Close," not Chat's "Skip," for the same reason. `state.sentSpeakOpen` joins `NAV_FIELDS` (phone BACK closes the sheet, same as Settings); `goToDestination()` force-closes it and aborts any live recognition on navigation, mirroring the existing `settingsOpen` handling. Verified with a Node harness (`renderSentSpeakSheet()`/`renderSentences()` run against real corpus data across idle/listening/matched/mismatch/stale-index) rather than read alone. `DESIGN_SYSTEM.md` §2 and `docs/design/styleguide.html` gain the component in the same commit, per DES-38. **Not yet built:** the forgiven-near-miss "Close" colour state (§3 of MOCK-27) — still open, tracked in `BACKLOG.md`. |
| — | v131 | **Two additions to the sentence speak sheet (DES-41), raised while reviewing v130.** *Listen again:* a control in the sheet head, left of close, plays the target sentence without leaving the sheet — disabled while the mic is listening, since played-back audio would otherwise feed back into the live recogniser as a trivially "correct" match; `closeSentSpeak()` and `goToDestination()` both stop any in-flight playback the same way they already stopped in-flight recognition. *"You said" now shows jyutping, without an API call:* `tools/build-char-jyutping.js` derives a single-character lookup **from the corpus itself** — every word's and every sentence's `bd`-chunk's existing Chinese/jyutping pairing — rather than adding a dependency. **644 characters covered**, generated by the script and never hand-typed, so it can't drift; tested against six realistic heard strings including genuine mismatches, full coverage on all six. Two honesty markers, following DES-38's own "never overclaim" instinct: `.jp-unknown` (a boxed "?") for a character outside the corpus, `.jp-ambiguous` (dotted underline) for one of the **35 characters (5.4%) with more than one reading in the corpus** — majority reading shown, marked rather than presented as certain. `charsToJyutping()` in `app.js`; `data/char-jyutping.json` loads the same optional, resilient way as `path_convos.json` — missing or failed just means the sub-line doesn't render. Verified: 6 new smoke checks (all three honesty cases, plus the listen-button's enabled/disabled states) added to the existing harness, 16/16 pass; all nine standing checks re-run clean. |
| DES-42 | v132 | **The forgiven-near-miss "Close" state (MOCK-27 §3) — the last open item on speak feedback, confirmed by William.** `renderSpeakBreakdown()` gains a `variant` parameter ('bad', the existing default, or 'close') and now returns `{ html, hasDiff }` instead of a bare string — `hasDiff` comes off the same alignment pass already being done, so telling an exact match from a forgiven one costs nothing extra. **The mockup's own proposal needed correcting once checked against the live CSS, not just applied as drawn**: MOCK-27 §3 called for `--brand` on the whole result panel, assuming the colour was unclaimed — it wasn't. `.speak-result-bad` (genuine mismatch) already uses `--brand-tint`/`--brand`/`--brand-text-dark`, so reusing it for "Close" would have made an accepted near-miss look identical to a rejected one. New `.speak-result-close` uses `--parchment-warm`/`--parchment-border`/`--ink-soft` instead — neutral, and visually distinct from both siblings; `--brand`/`--brand-text-dark` still carry the fix, but scoped to just the differing syllable, a local accent rather than a full-panel claim. Applied at the content layer per DES-40, so both surfaces get it from one change — the sentence sheet and Chat's conversation Speak mode. Verified: 3 new smoke checks, including one asserting the fixed HTML never contains `var(--feedback-bad)` on a forgiven match — the specific bug this closes; 19/19 pass, all standing checks re-run clean. **This closes the Speak-feedback-on-sentences line of work — nothing from DES-38 through DES-42 remains open.** |
| DES-43 | v133 | **Jyutping is now available for any recognised speech, not just taught vocabulary.** Raised by William: the app's audience is assumed not to read Chinese, so recogniser output shown as bare characters is not degraded information but *no* information — and DES-41's corpus-derived table only covered the 644 characters the lessons teach. Measured against the three real ASR substitutions captured in the v129 probe, 夠 resolved to nothing. Vendored `to-jyutping` v3.1.1 (CanCLID, BSD-2-Clause) at `vendor/to-jyutping.js`: ~27,500 characters, UMD so it loads via a plain `<script>` with no build step, 273KB gzipped against an existing 24MB audio payload. Queried at word level so context disambiguates (三樓 → lau2). **The corpus stays authoritative and the dictionary is fallback only** — they disagree on 44 of 644 characters, almost all colloquial-vs-literary, and inverting the layering would print `maa1` beside a lesson teaching `maa3`. New standing check `tools/jyutping-check.js` asserts coverage, layering direction, and positional alignment. **Found and fixed while validating: 知 was glossed `ji1` instead of `zi1` in two files** (`modals.json`, `comparisons.json`) — a real content bug that had been invisible until a second source existed to disagree with it; the check now catches this whole class automatically (see *Notes worth carrying forward*). |
| DES-44/45 | v134 | **Checkpoint sentence review — the third activity.** One hub card (tag SAY, between Words and Conversation) opening a mode picker: listen-and-say-back, say-it-in-Cantonese, or a mix. 8 sentences per run drawn from a seeded ring over the stage's 4+ character pool, round-robin across topics so a run spans the stage. Built in two stages: the sampler first, with no UI, proved by `tools/sentence-pool-harness.js` — **which immediately found a real defect the design had recorded as an acceptable caveat**: a run straddling a cycle boundary could show the same sentence twice within one run of eight, on 10 of 15 stages. Fixed by deduping within the run and returning `consumed` (positions walked) separately from `items`; DES-45 corrected rather than quietly patched. Stage 2 added the three screens, reusing `renderSpeakBreakdown()`, the result panels and `startSpeechRecognition()` unchanged — B and C differ only in the prompt block, which is why they were built together rather than staged apart. `tools/sentence-review-harness.js` renders every screen in every state across all 15 stages (240 renders), asserts availability stays cache-independent (the v122 trap), that listen mode withholds the target, that a produce mismatch states no verdict while a listen mismatch still does, and that every emitted control has a handler. Five new primitives with `DESIGN_SYSTEM.md` §2 and styleguide entries in the same commit. |
| DES-46 | v135 | **Two speech-matching fixes, both evidence-led.** `resolveHeard()` accepts a recogniser *revision*: when the accumulation fails, individual final segments are tried, so a corrected reading that arrived as a separate segment is no longer destroyed by appending. Accumulation is still tried first, so long conversation lines are unaffected. `normalizeChinese()` folds Arabic digits to Chinese numerals, because the recogniser returns 3 where 三 (saam1) was said. Measured on a real 13-attempt probe run, now committed as `tools/fixtures/tail-probe-numbers-t1-s03.json` and replayed by the new `tools/asr-replay-harness.js` — the first harness here whose inputs are recorded device output rather than constructed. Pass rate 2/13 → 3/13. **Two other hypotheses were tested and falsified first** (stop timing, discarded interims); see DES-46 and *Notes worth carrying forward*. |
| — | v137 | **Two fixes on the speak surfaces, shipped together.** *Spacing:* the sentence review's run progress bar sat flush against the speak card, and the summary's "run more" sat 2px under the Mark-reviewed button. Both were inline margins in MOCK-28 that never got a modifier class in the build — `.segs` and `.sr-skip` are bare primitives carrying no margins by design. Added `.sr-segs` (bottom margin only; `.speak-nav` above already supplies the top gap) and `.cp-finish + .sr-skip`, scoped to that adjacency so the per-item escape hatch stays tight. *Chat's "You said" line:* it had been rendering bare characters since DES-41 landed at v131 — the Learn sheet and the checkpoint review got jyutping, Chat renders the same line from its own code a thousand lines away and was missed. For an audience assumed not to read Chinese, that line was carrying no information at all. `charsToJyutping()` applied, handling the recogniser's stray punctuation and embedded Latin (我*弟兄你呢 → ngo5 dai6 hing1 nei5 ni1) without markers. `tools/jyutping-check.js` gains a source-level assertion that all three "You said" renderers emit a `speak-heard-jp` sub-line, mutation-tested. Both patterns are in *Notes worth carrying forward*. |
| — | v128 | **The standalone tier ladder was a one-way door into a path.** Found on device after v127. `goToTier()` entered the destination tier's owning path whenever *any* path owned it — correct inside a path (DES-30), wrong from Topics. Opening `modals` standalone and tapping the Tier 2 rung produced the Intermediate lesson's chrome: an up control reading *Intermediate*, a Mark Complete button, and no rung back down, because `renderTierLine()` correctly degrades to a statement inside a path. The escape, the DES-29 cross-reference, routed back through the same function into the *Beginner* path — so once used, the standalone ladder could not return you to standalone. The path branch is now gated on `state.fromPath`; the standalone branch that already existed as a fallback becomes the standalone route. **Live for all ten two-tier topics since v121** — it only became reachable on `modals` and `comparisons` at v127, which is why it surfaced then. `tools/tier-harness.js` gains a section asserting what the rung *does* in all four origin/direction combinations, plus a sweep of every two-tier topic; verified to fail against the v127 file before being committed against the fix. |

| — | v138 | **Four pieces of dead code removed, and the check that should have found them years earlier.** New standing check `tools/wiring-check.js` asserts both directions of the markup-to-handler agreement — *no stranded handler* (bound to something no render function emits) and *no unwired control* (rendered but nothing binds it) — over `render.js`, `app.js` and `index.html`. It is the backlog item *"give `dead-css.js` a JS direction, or write it a sibling"*, built to the candidate approach that item specified. **Two of its four findings were already known and logged**: the `getElementById('speed-' + s)` loop and the `[data-drawer-speed]` handler, both retired-drawer remnants found by the 2026-08-01 doc audit and carried in BACKLOG.md ever since. **Two were not**: the `[data-cat-jump]` handler and the `id="cat-anchor-${cat.key}"` markup at `renderTopicsScreen()`, the two halves of a removed category-jump feature, each invisible to every existing check and to the audit that found the other pair. All four unreachable, so the deploy is behaviourally identical — the only source change with any effect is a corrected comment. Also fixed: `tools/snapshot-harness.js` held a hand-written copy of `NAV_FIELDS` with 14 entries against `app.js`'s 15, missing `sentSpeakOpen` since v130, so for seven deploys it passed while testing a stale list; it now reads the array out of `app.js` and throws if the extraction misses. **Ten standing checks, all green.** |

| DES-47 | v139 | **Event delegation — `attachEvents()` is gone.** One listener on `#app` instead of 100 re-bound on every render. `attachEvents()` was 1,188 lines, 36% of `render.js`, and its length was architectural rather than neglect: rendering sets `app.innerHTML`, destroying every listener, so the function had to be the union of every screen's wiring in one scope with all 52 lookups guarded by `if (el)`. **That guard is why a broken control was silent** — rename an id and the guard steps over it and the button does nothing, with no error and no failing check. `#app` is emptied but never replaced, so the three delegated listeners are attached once and survive every render. **No markup changed**: the dispatch table is keyed on the id and data-attribute names that already exist, rather than on a new `data-action` attribute, which was the design first proposed and dropped after measuring — rewriting 39 attributes across every screen would have been the larger and far less verifiable half of the job. **DES-47 (innermost tapped control wins) is the behavioural half**, and it retires twelve local defences; see the register row and the note below. Also folded in: `freshConvoState()` replaces four hand-written copies of the conversation reset literal, and the two listen-mode auto-play blocks move into `afterRender()`, which is where everything that must happen once per render but is not a handler now lives — the easiest thing to lose in this refactor, since they only ran before because `attachEvents()` did. Verified: every control preserved one-for-one (55 ids and 47 attributes before, 55 and 47 after, none lost, none added, checked by script against the pre-refactor file); a purpose-built dispatch test proved innermost-wins, one-action-per-tap, no-op on unregistered controls, and correct resolution of all four declared nested pairs against the real table. `wiring-check.js` now reads the dispatch table — the one function it was designed to have to change — and gained a fourth assertion that neither retired convention can reappear. `sentence-review-harness.js`'s wiring assertion was updated for the same reason and re-verified to fail on a removed dispatch entry. **Ten standing checks, all green.** **Confirmed on device 2026-09-03** (Pixel/Chrome): all four nested pairs resolve to the inner control, the re-derived closures in Quiz, Word Review and Checkpoint Words follow the current word, listen-mode prompts play once per question, the Translate field keeps its caret, and the path diamonds draw on first load. |
| DES-48 | v140 | **Two device-reported defects on the speak surfaces, one root each, shipped together.** *The Chat play button was invisible during playback, on the learner's own bubbles only.* Not missing — brand-orange drawn on a brand-orange circle; sampling the reported screenshot showed the circle a uniform `#C2410C` with no glyph in it at all. `.bubble-row.right .bubble-play` was 0,3,0 and `.bubble-play.is-playing` below it 0,2,0, so the right side took the playing *background* and kept the resting *colour*. The deleted rule set `border-color: var(--brand-edge); color: var(--brand)`, which is declaration-for-declaration what `.btn-icon--brand` already gives that button at its only call site — a duplicate whose sole effect was to outrank the state below it, so **resting appearance is unchanged and the fix is invisible until you press play**. The `.cp-convo` pair has the opposite specificity ordering and was never affected, checked rather than assumed. The v125 comment claiming this bug class was retired is corrected in place: it was not, it survived in the one rule v125 left behind. *A correctly spoken sentence was accused of an error* — see DES-48. The recogniser wrote spoken numbers as digits, the per-digit fold from DES-46 turned `10` into 一零 rather than 十 (sap6), and `charsToJyutping()` silently dropped the digits so six syllables printed under eight spoken ones. `foldAsrNumerals()` is now value-aware for 1–4 digit runs and shared by matching *and* display, and all three "You said" renderers fold before printing. Verified end-to-end on the reported sentence: 8 of 8 ticks, green panel, no red mark. **Ten standing checks green**; `asr-replay-harness.js` gains the 24-form fold table, the reported case pinned by value, and an assertion that the fold never alters an authored target; `jyutping-check.js` gains a source-level assertion that no renderer prints raw heard state. Both mutation-tested. Fixture pass rate unchanged at 3/13, as expected — the fold was never what those attempts failed on. |
| DES-49, DES-50 | v141 | **Speak-back on the Translate screen — the fourth consumer of `startSpeechRecognition()`.** A "Say it" button paired with Listen expands the speak panel inside the result card (MOCK-30-A); the verdict furniture is the Learn sheet's, reused unchanged, so this added two CSS declarations and no new primitives. Audio for this screen now routes through one `speakTranslateTarget()` resolver — it still calls the browser's `speechSynthesis`, because a translation has no stable ID and therefore no pre-generated file, but the swap to a runtime Azure call becomes a one-function change once the A2 proxy exists. **Two things fell out of building it that were not in the plan.** *The target jyutping had to be derived rather than taken from the model's `jp` field*, because `renderSpeakBreakdown()` refuses to align unless the target holds one syllable per character and free-form model output cannot guarantee that; `charJyutpingSyllables()` was split out of `charsToJyutping()` so both consumers share one derivation. *That surfaced a live defect on every speak surface*: the Han test was `[\u4e00-\u9fff]`, which excludes CJK Extension A, where the sentence-final particle read gaa3 lives — so the "You said" line had been silently dropping its jyutping on any sentence ending in one, and the breakdown grid refused to align on them entirely. Fixed at the source, so Learn, Chat and the checkpoint review all gain it. **Invisible on those three screens unless a sentence contains such a character.** The refactor broke `jyutping-check.js` and `sentence-review-harness.js`, both of which lift functions from `app.js` by name — caught by the checks, which is what they are for. **Eleven standing checks green.** Alignment verified on out-of-corpus targets including the particle case; the Latin-word case falls back to the target's jyutping line by design rather than printing a bare verdict. |
| DES-51 | v142 + v143 | **Conversation voices swapped — You is male, the other speaker is female.** Reported from use: the learner's own lines were `zh-HK-HiuGaaiNeural` (female) and every other character was `zh-HK-WanLungNeural` (male), which is backwards for this learner. **The casting was also contradicting the scripts.** Four conversation lines carry personal names and all four were voiced by the opposite gender: Greetings has the other speaker introduce herself as 阿梅 (aa3 mui4) "Mei" and the learner answer as "William"; Questions has the learner as "David" and the other speaker as "Sarah". Measured before changing anything — every name-bearing line in the corpus was enumerated, not sampled: those four, plus 姓Chan (sing3 Chan) in Hotels, which is a surname with no gender attached, plus two 我叫William (ngo5 giu3 William) lines that are *sentences* rather than conversation lines and so carry the narrator voice regardless. **The swap fixes all four with no content edit**, which is why no authoring pass was run. Conversation lines were also swept for gendered address terms — 先生 (sin1 saang1), 小姐 (siu2 ze2), 太太 (taai3 taai2), 女士 (neoi5 si6) — and none is aimed at either speaker; the only gendered words in the corpus are third-person family references such as 哥哥 (go1 go1) and 妹妹 (mui6 mui6), which no casting affects. **Scope is 484 files, not 1,376**: the narrator voice did not move, so words (585) and sentences (307) are untouched, and `--force=convos` already matched exactly the conversation path segment — no new flag was needed for it. **Shipped as two deploys rather than one, and the second one is the point:** the code and docs went up as v142 before the regenerated audio existed, so any device that opened the app in that window and played a conversation line cached the OLD audio under the NEW cache name — runtime caching keys on `CACHE_VERSION`, so a later push of the correct files would not have displaced it. v143 ships the audio with a fresh cache name. That is the rule this file already carried — *the version bump must land with or after the audio, never before it* — arriving as a real incident rather than a caution, and the reason it is easy to trip is that copying files into the clone and deploying them are one step in GitHub Desktop. Cost was one extra version number; unnoticed, the symptom would have been the old voices persisting on exactly the device used to check the fix. |
| DES-53 | v144 | **Two speak-back fixes from device screenshots, one invisible until you hit it and one genuinely invisible.** (a) The Speak breakdown marked a differing sentence-final particle as an error even though `fuzzyMatch()` forgives it, so a passing attempt read as a failure — 唔使喇，呢個就夠喇 (m4 sai2 laa3, ni1 go3 zau6 gau3 laa3.) came back with 啦 (laa1) for both 喇 (laa3), scored as close, and showed two red marks. The final one is now a tick. **The rule moved into `isForgivenParticleSwap()`, called by both the matcher and the panel**, since the drift existed only because one owned it. (b) 架 (gaa3) is now forgiven for 㗎 (gaa3) — 㗎 was already in `SPEAK_FINAL_PARTICLES` but its ASR spelling was not, which is why 嗰隻狗係邊個㗎 (go2 zek3 gau2 hai6 bin1 go3 gaa3?) heard as 架 (gaa3) cost an edit. **It could not simply be added to that set, and the validator is the reason it was caught rather than shipped.** `validate.js` asserts that `SPEAK_FINAL_PARTICLES` mirrors the particles actually taught in `particles.json`, in both directions — so adding 架 failed the run, correctly: the only ways to satisfy that check would have been to weaken it or to teach 架 as a vocabulary word, putting a spelling the corpus uses zero times into a lesson. Instead there is now a second, separate map, `SPEAK_PARTICLE_VARIANTS`, holding ASR spellings that are deliberately *not* taught, and the agreement check was extended to assert exactly that: a variant must be absent from `particles.json` and must map to a particle that is present. **The check did its job by refusing the first version of this fix**, which is the case for keeping agreement assertions even when they feel pedantic. **Both reported by William and his wife**, which is worth recording: two speakers producing the same substitution is the evidence class the variant-fold proposal keeps asking for. Measured while scoping: 83 of 791 spoken items contain 喇 or 啦, and in 28 of those the particles alone would consume the whole edit allowance. **Mid-sentence particles are NOT covered** — that is an open backlog question, not an oversight. **Device QA 2026-09-12: confirmed on the Pixel, the 㗎 (gaa3) case now shows a tick.** One honest limit on that confirmation, recorded so nobody over-reads it later: once the swap is forgiven the panel shows a tick and stops displaying the heard character, so a tick cannot distinguish "the recogniser returned 架 (gaa3) and we forgave it" from "the recogniser returned 㗎 (gaa3) and there was nothing to forgive". Both look identical by design. The fix is verified by the unit-level exercise of `fuzzyMatch()` and `renderSpeakBreakdown()` against both screenshots plus negative controls; the device pass confirms nothing regressed rather than proving the variant path fired. |
| DES-54 | v145 | **The checkpoint sentence-review summary now shows jyutping and English, not Chinese alone** (MOCK-31-B). Reported from use. The row was built exactly as MOCK-28 drew it, so this is a design gap rather than a regression — worth separating, because the instinct on a report like this is to look for the bug that caused it and there isn't one. Reuses the Learn screen's sentence classes rather than restyling; the only CSS change is the row aligning to the top for a three-line block. `styleguide.html` updated in the same commit, and MOCK-31 is committed alongside. **Device QA 2026-09-12: confirmed on the Pixel.** The three-line row was the open risk — eight of them turn the summary into a scroll rather than a glance — and it reads fine in use, so the fallback of dropping the English line back out (MOCK-31-A) is not being taken. |
| DES-55, DES-56 | v147 | **The tier line became a run naming every tier, and a path lesson stopped advertising a course the learner has not reached.** Reported as a navigation defect; it was not one — DES-28 and DES-29 were both working as recorded, and the tier ladder in Topics was present and functional. **The real fault was that `.tierline--split` put the tier state and the tier it offered at opposite edges of the screen**, so they read as unrelated. Three mockup passes: MOCK-32 treated it as type size and was rejected; MOCK-33 fixed the grouping; MOCK-34 stress-tested the two front runners at three tiers; MOCK-35 fixed an inversion William spotted, where the brand-coloured link outranked the tier you were actually on. **The retired `.tierline--split`, `.ladder` and `.rung` rules were deleted rather than left in place** — `dead-css` would have caught them, and did not need to. `tier-harness.js` gained coverage for both new rules, including a settable `pathCompleteCount` stub: a constant stub would have suppressed every upward row and made DES-56 pass while asserting nothing. **Device QA 2026-09-17: confirmed on the Pixel.** Both questions the build left open came back fine — the run reads as a statement rather than a chooser, so DES-28's objection did not land and the MOCK-33-E fallback is not needed; and the links still read as tappable with brand cut to the chevron, so the correction did not overshoot. |
| — | v148 | **The corpus was teaching one word two ways; standardised on 畀 (bei2) across 46 occurrences in ten files.** Reported as a recognition failure by two speakers — 俾 (bei2) coming back as 畀 (bei2) — and it was not one. 畀 is the orthodox written form and what the recogniser produces; the corpus used **both**, 畀 in 12 items and 俾 in 22, split by topic rather than by sense, so "give" was 畀 in Shopping and 俾 in Food with nothing connecting them for a learner. **The reported symptom was the cheapest part of the problem** — ten spoken items contain the word and none is short enough for one substituted character to exceed its edit allowance, so every one of them already passed while marking red. The content inconsistency was the real defect and it had gone unreported because nothing in the app puts the two spellings side by side. No audio regeneration: the pronunciation is identical and files are keyed by id, so existing audio stays correct. No code change either — standardising on the spelling the recogniser already writes removed the mismatch without a fold. `char-jyutping.json` rebuilt (644 entries, 俾 out and 畀 in, nothing else moved). CONTENT.md gains the general rule: where Cantonese admits two written forms of one word, the corpus picks one and uses it everywhere. **Device QA 2026-09-17: confirmed on the Pixel.** |
| — | v146 | **Fill-the-Gap options authored for the last nine topic conversations — coverage is now 168/168 topic user turns.** `adjectives`, `classifiers`, `clothing`, `comparisons`, `drinks`, `fruitveg`, `location`, `meatseafood`, `modals`; three user turns each, 81 strings with parallel jyutping. **Authored against the new distractor rule in CONTENT.md §3, and the rule is the substance of this change, not the count.** Every distractor is a whole grammatical turn that is wrong at the level of the conversation rather than the sentence, at least one in each turn is at least as long as the correct answer, and no turn uses more than one house fallback. **Two checks were run before the data was written, not after:** all 27 turns against rules 3 and 4 — one draft failed and was rewritten — and every Han character against the existing corpus, confirming the distractors introduce no vocabulary the app never teaches. **The older 141 turns still fail the rule** (`gap-opts-check.js` flags 120 of them) and are a separate backlog item; that is why rules 3 and 4 report rather than exit non-zero. No audio: options are tapped, never spoken. **Device QA 2026-09-12: confirmed on the Pixel** — Fill-the-Gap now appears on all nine. || DES-57 | v150 | **The speak matcher stopped grading on characters and started grading on sound, plus a CSS dead-declaration sweep.** Reported from use with two screenshots of the same sentence: 好，要粥同餃子。我好餓㗎！(hou2, jiu3 zuk1 tung4 gaau2 zi2. ngo5 hou2 ngo6 gaa3!) came back marked wrong on characters the learner had pronounced correctly. **The recogniser returns a character, not a sound**, and for a syllable with several homophones the character it picks varies between attempts on the same utterance — 粥 (zuk1) arrived as 竹 (zuk1), then 捉 (zuk1), then 祝 (zuk1) on the device QA run, and 同 (tung4) arrived as 筒 (tung4). Every substitute was a real word identical in sound and tone to the target, so the app was manufacturing false rejects out of recogniser noise and then, for an audience assumed not to read Chinese, offering as proof a character the learner could not read. `isSameSound()` resolves one reading per character and compares those; `speakCharsEqual()` wraps it and `fuzzyMatch()`, `editDistance()` and `alignChars()` all route through it, so the matcher and the panel cannot drift — DES-53's lesson applied before the drift rather than after. **Tone still counts**: 我 (ngo5) against 餓 (ngo6) stays a mismatch, confirmed on device against a real learner slip. Measured before building: of 733 corpus sentences exactly one pair shares a jyutping string, and that pair is the same sentence with different punctuation, so the rule costs essentially nothing at sentence level. **An earlier "any reading matches" draft was measured and rejected** — it folded 心 (sam1) into 新 (san1) and 係 (hai6) into 喺 (hai2), destroying distinctions the corpus teaches. Shipped alongside: 47 of 51 dead CSS declarations removed from `styles.css`, found by the new `tools/dup-css.js`, all of them already overridden so the change is invisible; the remaining 4 sit in rules shared with other selectors and need a split rather than a deletion, tracked in BACKLOG.md. **Two standing checks were found dead and repaired** — see the notes below. `resolveHeard()` now picks the closest matching candidate rather than the first, because freeing the edit budget let a truncated transcript win over an exact segment. **Twelve standing checks green** — `dup-css.js` joins the set at v150. **Device QA 2026-09-19: confirmed on the Pixel.** |
| — | v151 | **DES-57 resolved readings one character at a time; it had to read the whole string.** Reported from use one day after v150: the recogniser returned 蕃茄 (faan1 ke2) for the corpus's 番茄 (faan1 ke2) — a real variant spelling of "tomato", correctly pronounced — and it was marked wrong. **`charJyutpingSyllables()` exists to ask the dictionary for the whole string at once so it can segment words and read each character IN CONTEXT**, and the v150 `charReading()` handed it one character, discarding exactly that. In the word 蕃茄 the dictionary reads 蕃 as faan1; alone it reads faan4, a different word. So the matcher compared faan1 against faan4 and drew a cross. **The screenshot showed both halves disagreeing in one view**: the "You said" line printed faan1 under 蕃, because that line resolves the whole sentence, while the grid beside it marked the character wrong — the v140 and v144 drift shape, reached for a third time by the change meant to apply its lesson. Not a variant-spelling edge case: **355 of 7,506 corpus characters (4.7%) read differently alone than in their word**, including 呢 (ni1 / ne1), 生 (sang1 / saang1) and 坐 (co5 / zo6). Readings are now resolved per string, once, and compared by POSITION: `speakEqFor(heard, target)` returns an `(i, j, a, b)` test that `editDistance()` and `alignChars()` both take, built from the strings as they are at the moment of comparison — after normalisation and after any particle slice, since an eq built from the raw arguments would have every index shifted by whatever those steps removed. Both default to identity, so a caller that does not opt in compares exactly as it did before DES-57. **The v150 harness section passed throughout, because it tested isolated character pairs — the same wrong assumption as the code.** Rewritten to test whole sentences, with the reported case pinned, the tone pairs asserted against the predicate directly rather than through a verdict, and a guard that fails loudly if a test's position index makes its assertion vacuous. **Twelve standing checks green. Device QA 2026-09-20: confirmed on the Pixel.** |
| — | v152 | **A homophone fold was being blocked by the edit budget on short targets.** Reported the same evening as v151: 唔該晒！(m4 goi1 saai3!) heard as 唔該曬 (m4 goi1 saai3) — a true homophone, correctly said — came back "Hmm, that didn't quite match" **while the grid beneath it drew three green ticks**. `fuzzyMatch()` bailed at `if (!allowance) return false` before the comparison ran, because a three-character target gets an allowance of 0; `alignChars()` had no such gate and applied the fold. So the learner was told the attempt failed while being shown every character was right. **The fourth instance of the matcher and the panel disagreeing** (v140, v144, v151, this). The fix is one line and rests on a distinction that was implicit and should not have been: **the four-character floor exists to stop EDITS being forgiven in short strings, and a fold is not an edit.** Letting the comparison run costs no strictness — with an allowance of 0 only a distance of zero passes, so every character must either match outright or fold, and a real substitution still scores 1 and still fails: 媽媽 (maa1 maa1) heard as 嫲嫲 (maa4 maa4) is rejected exactly as before, and so is 好彩 (hou2 coi2) heard as 好菜 (hou2 coi3). **Eleven corpus conversation lines sit under the floor**, including both 唔該晒 variants, so this was reachable content rather than a theoretical edge — see the note below, because it had been dismissed as theoretical in the same session. **Twelve standing checks green. Device QA 2026-09-20: confirmed on the Pixel.** |
| DES-58, MOCK-36-pair, MOCK-36-plain, MOCK-37-deep | v153 | **The product is named Jyut, and the header, icon and status bar now come from the design system.** The name replaces the placeholder 廣東話 (gwong2 dung1 waa2) / *Cantonese Learner*: the nameplate is 粵 (jyut6) beside *Jyut* with *Learn Cantonese* beneath (`.nameplate-mark`, which retires `.header-title .zh`), the manifest `short_name` is *Jyut*, so the home-screen label is readable English, and the page title follows. The icon is 粵 (jyut6) in `--header-text` on `--header-bg`, replacing a navy-and-gold 廣 (gwong2) whose frame the Pixel's circle mask cut into four stray lines; it is exported from an outlined SVG master (`docs/design/app-icon.svg`) by a new zero-dependency page, `tools/build-icons.html`, and an `apple-touch-icon.png` is added because iOS ignores manifest icons. The status bar becomes `#481925`, a darker oxblood, because a bar matching the header merged into one block and left the nameplate reading 12px low. **Three chrome colours had drifted three ways** — `theme-color` `#1A1815`, manifest `#1a1a2e`, header oxblood — and `validate.js` now asserts the manifest against `index.html` and `--header-bg`, mutation-tested in both directions. **Invisible on screen:** nothing below the header changes. Clearance for the name is recorded in DES-58. |
| MOCK-38-corner, DES-59 | v154 | **The line can be replayed while speaking, in the checkpoint and in Chat.** Reported from the device: neither the checkpoint's *Say it in Cantonese* nor a conversation's *your turn* step could play the line, which the Say it back sheet always could. A play button now sits top-right of the speak card in a slim head row (`.speak-card-head`), disabled while the mic listens and showing the speaker icon while playing. Both screens already had a playback path, so this is a button and guards, not new audio code: the checkpoint reuses `data-sr-play` and now tracks `state.speaking`; Chat's Listen button and the new one share `playSpeakStep()`. **In the checkpoint it appears only after an attempt or a reveal** (DES-59), so the learner still has to have a go first. **Two things fixed on the way:** Chat's mic never stopped a replay in flight before opening — the other speak surfaces did — so a replay would have reached the recogniser; and a tapped oxblood checkpoint button kept an orange hover wash on Android, which the bubble play button had shown all along. **Also, the v153 icon:** the *Jyut* label reached the phone and the old icon did not, because Chrome treats a manifest icon URL as immutable. The PNGs are renamed `icon-jyut-192/512.png` so the new icon has a URL Chrome hasn't seen. Verified in a browser against the live renderers: before and after an attempt, before and after a reveal, while listening, on both kinds of conversation line. |
| MOCK-39-t17, MOCK-39-r3, MOCK-39-semi, MOCK-39-l12 | v155 | **The Learn / Chat / Quiz switch and the small-caps labels are larger.** William found the switch understated and *About this lesson* small. Subtab labels go from 14px to `--fs-lead` (17px) with 19px icons, semibold when active; the active rule goes from 2px to `--edge-emph` (3px) on both the subtabs and the bottom tab bar, whose active label stays medium. The label family, *Next up*, *To review*, *Word-by-word breakdown* and the rest, eight sites on Home, Translate and a lesson, goes from an off-scale 10.5px to `--fs-meta` (12px); *About this lesson* was a hand copy of `.eyebrow` and is now one, retiring `.lesson-note-title`. **`--tabbar-h` corrected from 46px to 51px.** Measured, the bar was 49px before this change, not the 46 the token claimed, so the docked action bar sat 3px down behind it; the label line-height is now fixed so the bar is an exact sum, measured at 51px in a browser. Screens that clear the bar gain 5px of bottom padding, which reads as nothing. |
| — | v156 | **Saying More moved ahead of Food & Drink in the Beginner path — data only, no code changed.** Raised by William walking the path: Food & Drink and Eating Out & Shopping are practised in the frames Saying More teaches, 想 (soeng2), 鍾意 (zung1 ji3), 可以 (ho2 ji5), 啲 (di1) and 最 (zeoi3), and the path taught the food words first. Measured before moving: practice items using a not-yet-taught word fall from 20/30 to 7/30 in Food & Drink and 13/25 to 1/25 in Eating Out, rise from 6/25 to 9/25 in Saying More, and drop from 83 to 61 across the path. Method and table in CONTENT.md §2 *Paths*. `learning_paths.json` reorders both the `stages` array and the flat `lessons` array, since the stage stepper reads one and the *Step N / 41* counter reads the other. **Ids kept, not renumbered:** `beginner-s5` now walks third. Completion is keyed by checkpoint id and `topic-tN`, so no learner's progress moves. Verified by lifting `buildPathSequence()` and `nextPathPosition()` from `app.js` against the new data: the order walks correctly, no lesson or checkpoint is lost (41 and 11), a fresh learner still starts at `pronouns`, and a learner who finished Food & Drink under the old order keeps it and gets `modals` as next up. All twelve standing checks, plus `content-report.js`, produce byte-identical output before and after. **Visible on the path timeline and in Home's next-up only.** |
| — | v157 | **One Adjectives sentence replaced: 今日人好多 (gam1 jat6 jan4 hou2 do1) becomes 佢哋好高 (keoi5 dei6 hou2 gou1), "They're very tall."** Reported by William's wife, a fluent speaker, who has never heard the old phrasing. People say 今日好多人 (gam1 jat6 hou2 do1 jan4), and the corpus agreed with her six to one: 好多人 (hou2 do1 jan4) appears six times across Restaurant, Shopping and two checkpoint conversations, and 人好多 (jan4 hou2 do1) only here. The structure was grammatical but a poor model for a beginner to copy. The replacement keeps the sentence's teaching point, an adjective as the whole predicate with 好 (hou2) and no 係 (hai6), and keeps its id `adjectives-t1-s04`, which is used only to name the audio file and to avoid repeats, so no learner state moves. **Four characters, not three:** 佢好高 (keoi5 hou2 gou1) was the first suggestion, but `SENT_REVIEW_MIN_CHARS` (DES-44) drops anything under four from the checkpoint sentence review, which would have cost the Saying More pool a sentence. `tools/asr-testset.json` still holds the old sentence and was deliberately left alone: it is the frozen input of the closed tone probe, nothing live reads it, and it already predates v148. Checks: all twelve standing checks and `content-report.js` produce output identical to v156, except `jyutping-check.js` counting 3,292 corpus characters instead of 3,293; `char-jyutping.json` rebuilds byte for byte the same. **The audio must be regenerated before this deploys** (see IN_PROGRESS). **Also in v157: the Modal Verbs chat (*Learning to swim*) rewritten, lines 2, 4, 5 and 6.** Reported by William: the learner said "I want to learn to swim, but I don't know how", a 但係 (daan6 hai6, but) with nothing to contrast, then answered the friend's offer to teach with surprise, 你會游咩 (nei5 wui5 jau4 me1, you can swim?). That line also used 會 (wui5) for a learned skill, which Cantonese marks with 識 (sik1); the lesson's own note says so. The new chat accepts the offer and fixes a time — 你聽日可唔可以教我 (nei5 ting1 jat6 ho2 m4 ho2 ji5 gaau3 ngo5, could you teach me tomorrow?) — and lines 5 and 6 were rewritten too so the chat still carries 應該 (jing1 goi1, should) and now uses 會 (wui5) correctly, as "will". Without that, 會 (wui5) would have appeared nowhere in the lesson, since none of its five sentences uses it. **One of the old wrong answers was a better reply than the right one:** 幾時教呀？聽日得唔得？ (gei2 si4 gaau3 aa3? ting1 jat6 dak1 m4 dak1?) was replaced, since under the new line 4 it is also correct. Two distractors are new, both written to the CONTENT.md §3 rules; `gap-opts-check.js` output is unchanged. Every breakdown was asserted to rebuild its line in both characters and jyutping. New untaught word: 瞓 (fan3, sleep), glossed. Approved by William. |
| — | v158 | **The checkpoint's Words activity now plays its listen prompts by itself, as a topic's Quiz and Word Review always have.** Reported by William: in the audio-only direction the checkpoint waited for a tap on every word. `renderQuizCore()` draws three quizzes — the topic Quiz, Word Review and the checkpoint's Words activity (`state.checkpointQuiz`) — but builds markup only, so each caller wires its own behaviour. `autoPlayListenPrompts()` held one copy of the auto-play block per quiz and had copies for the first two only; the third consumer has never auto-played since the checkpoint was built. **Consolidated rather than given a third copy:** one rule over a table of the three sessions, kept inside the function so it can be lifted whole, with a comment that a new caller of `renderQuizCore()` needs a row. The checkpoint row is gated on `state.checkpointAct === 'words'`, matching its own choice handler, so a leftover quiz cannot play under another activity. Verified by lifting the function verbatim against stubbed audio and timers, ten cases: v158 passes all ten, and v157 fails exactly the four checkpoint auto-play cases while passing the topic Quiz and Word Review ones, so those two behave as before. All twelve standing checks and `content-report.js` give output identical to v157. **Pre-existing, unchanged and unreachable by hand:** leaving a question inside the 900ms delay lets both timers fire on the current word, so it plays twice; it never plays the old word. |
| DES-60 | v159 | **Two fixes on the quiz results screens, one reported and one found while checking the checkpoint as asked.** *Reported by William, from a screenshot:* the topic Quiz's "Words to review" list showed only the character of the word picked — "You chose: 羊 (joeng4)" for 養 (joeng5), with no jyutping or meaning, so the tone confusion behind the miss was invisible. The line was deliberately direction-aware and showed the English alone in the other two directions. It now shows Chinese, jyutping and English in all three (DES-60). *Found:* the checkpoint Words summary's *Worth another look* rows have never played. `renderCheckpointWords()` mapped missed words to `{ c, j, e }` and dropped `id`, which the row's play button interpolates, so every button carried `data-cp-say="undefined"` and asked for `audio/words/undefined.mp3` — the toast "Audio not generated for this yet" instead of the word. `id` is now carried. Neither screen is in DESIGN_SYSTEM.md or the styleguide, so neither needed updating. Verified by lifting `renderQuiz()`, `renderCheckpointWords()`, `renderCheckpointDone()` and `colorJyutping()` verbatim: v159 passes all eight cases and v158 fails six, reproducing both defects. Rendered with the real stylesheet at phone width to check wrapping. All twelve standing checks and `content-report.js` give output identical to v158. |
| DES-61, DES-62, MOCK-40-B | v160 | **Speaking no longer cuts out at a pause: with a speech key saved, every speak surface records until the learner taps Stop, and Azure checks the clip.** The Learn *Say it back* sheet, Chat's Speak mode, the checkpoint sentence review and Translate's speak-back all switch together (DES-61), because they share `startSpeechRecognition()` — which keeps its name and contract and now hands off to a new Azure recorder when a key is saved; the browser path below it is byte-for-byte unchanged and is the fallback with no key. **Measured before it was built** (the three listening probes, results in `tools/runs/`): Azure's fast transcription returned both halves of every sentence through pauses up to 8 s; across the whole corpus in two voices the app's own matcher rejected it 1.0% of the time against a 10% bar; a native speaker on the Pixel scored 10 of 10; the wait after Stop was a median 0.83 s. **What the learner sees** (mockup 40): a running timer and a five-bar input level under the mic while recording (MOCK-40-B — the level moves only when sound arrives, the honest "it can hear you" that live text used to give); a new *checking* state, a neutral mic with three dots, for the under-a-second wait, drawn as the recording layout held invisible so the card's height does not change; and two new neutral panels, *I didn't catch anything* and *Couldn't check that one*, never graded and never in the error red. **Three cost guards**, agreed with William: leaving the screen, the back button, locking the phone or switching apps discards a recording and sends nothing; a clip with no speech in it is never sent (`analyseSpeech()`, calibrated on the eleven native recordings); and silence either side of the speech is trimmed before sending. Plus a **30-second safety stop**, after which the clip is checked as normal with one muted line saying why it ended. The key is entered in Settings as a second row (DES-62), checked before it is saved, and stored on the phone only in a new `speechKey` storage area. **Personal use only until the A2 proxy exists.** Verified: all four surfaces end to end in a headless browser with a real recording as the microphone and Azure scripted, including the lock-screen and tab-away discards, the silent mic (no request made), a refused key, Remove, and the safety stop; the recording and checking cards measured identical in height. **Thirteen standing checks**: `tools/speech-silence-harness.js` joins, pinning the silence guard against the real recordings in both directions, mutation-tested; `sentence-review-harness.js` now renders 690 states including the three new statuses under both engines, and its new section 8 was mutation-tested; `nav-harness.js` stubs the new discard. Short-audio REST also passed every bar and is the named fallback if fast transcription stops being reachable or free. **Device QA 2026-11-04: confirmed on the Pixel.** |
| DES-63 | v161 | **Two failure messages from v160 QA that now say what went wrong.** *Speech checking:* one attempt on the Pixel came back *Couldn't check that one* with no way to tell why. A failure that may be momentary (no response, a timeout, 429, 5xx) is now retried once with the same recording after one second; a refused key or other 4xx is shown at once. Azure's `Retry-After` was in the proposal and is deliberately not used: Azure doesn't expose it cross-origin, so the browser can't read it — found when the test showed the wait never changed. A **temporary** grey line under the panel says what the failure was, to be removed before anyone else uses the app (BACKLOG § Quality). *Pre-generated audio:* the *Audio not generated for this yet* toast fired for every playback failure, and two causes were not a missing file. **No clip had ever been available offline**: `<audio>` fetches by Range, GitHub Pages answers 206, and the service worker cached only 200s — and cleared its cache on every deploy anyway. And **a quick second tap** aborted the first clip's `play()`, which reported as an error. Audio now has its own cache, stored whole on first play and sliced locally for Range requests; a superseded clip is silent; the toast says offline, unreachable, or (on a real 404) not generated. The no-fallback rule stands (DES-63). Verified in headless Chromium against a local server answering Range requests as Pages does, including an app restart with the server down and a version bump with the cache surviving it; `sentence-review-harness.js` asserts the detail line, mutation-tested. Twelve standing checks exit 0; `dup-css.js` unchanged. **Device QA 2026-11-04: confirmed on the Pixel.** |
| DES-64 | v162 | **Topic intro notes put the character first.** 80 terms across the *About this lesson* notes of 15 topics (work, animals, school, hotels, emergencies, numbers, friends, restaurant, attractions, tech, money, cooking, hobbies, home, sports) were written reading-first — "zyu2 (煮)" — the reverse of the house rule. Each now reads 煮 (zyu2); a gloss moves into the same bracket, 炒菜 (caau2 coi3, stir-fried vegetables), matching the 9 other intro notes that use Chinese and already had it right. **The backlog said 36; it was 80** — the 36 was a search for the bold form, and 43 italic ones and one comma form, "(wok6, 鑊)", sat outside it. Formatting: a bold key term keeps its bold, now on the character; the italic on reading-first jyutping is dropped (DES-64). Only the 15 note lines changed; every other string, the character table and all other check output are byte-identical to v161. `jyutping-check.js` gains section 8, an order assertion over every string in `data/`, with a built-in self-test; it failed on all 80 before the fix, and on each of four planted reversals (bold, italic, comma, and a plain one in a sentence note) one at a time. No audio: notes are not voiced. |
| DES-65 | v163 | **A correctly said sentence now reads back exactly as its lesson.** Reported by William from a device screenshot: 我有一個哥哥 (ngo5 jau5 jat1 go3 go4 go1), said correctly and marked correct, showed *You said … go1 go1*. The recogniser was right, and so was the verdict. The recogniser returns characters, never sounds, so the jyutping under "You said" has always been worked out from the characters afterwards, one at a time, and 哥 alone is most often go1. **It was not one sentence: 128 of 776 speakable lines read back wrong when said perfectly**, chat lines most of all — 醫生 (ji1 sang1) as saang1, 時間 (si4 gaan3) as gaan1, every doubled family word. `heardJyutping()` now lines the heard text up against the target with the same `alignChars()` and same-sound test the breakdown grid uses, and a heard character that is the same character as the one it lined up with takes the lesson's syllable. A different character, a homophone the matcher forgave or a swapped particle keeps its own reading. One call, on all four "You said" surfaces. **Found on the way:** the speak code's punctuation list was written out five times and every copy missed the full-width semicolon ；, which one Greetings sentence uses (介紹下；失禮喇) — its grid never drew and the ； cost the learner one of their allowed edits. Now one list, `SPEAK_PUNCT`, plus one target split, `speakTargetParts()`, shared by the grid and the new line. **Matching changes on that one sentence only**: every other check, including `asr-replay-harness.js`'s fixtures and fold table, produces output identical to v162. `jyutping-check.js` §9 runs all 776 lines through the real functions as perfect attempts, plus four pinned cases; mutation-tested four ways. 15 lines with a Latin name, 999, or a content mismatch cannot be lined up and keep the old reading. |
| — | v164 | **Body's doctor chat line now spells 係咪 as hai6 mai6.** 要唔要食藥？係咪要去醫院？ carried jyutping for 係唔係 (hai6 m4 hai6) — 11 characters, 12 syllables — in its line, its first answer option and its 係咪要 breakdown chunk. Found by `jyutping-check.js` §9 at v163, which skipped the line because it could not be lined up; it is now compared (777 lines, 14 skipped) and passes. The characters were kept because the recording was voiced from them and the same topic teaches 你係咪有發燒？ (nei5 hai6 mai6 jau5 faat3 siu1?); no audio change. `char-jyutping.json` rebuilds byte-identical. |
| — | v165 | **Every Chinese term in the topic intro notes now has both its characters and its reading.** The backlog counted 16 jyutping-only phrases; there were 28 terms across 13 notes — the 16 italic phrases, 9 bold particles the italic search missed (Questions' 嗎 (maa3), 點解 (dim2 gaai2), 呢 (ne1); Tense's 咗 (zo2), 緊 (gan2), 過 (gwo3), 住 (zyu6), 會 (wui5), 要 (jiu3)), and 3 characters with no reading (Comparisons' 高啲 (gou1 di1) and 最高 (zeoi3 gou1), Home's 家 (gaa1)). William asked for the characters to be written in rather than waiting on a native check, since the person checking by ear does not read characters. Each was then checked mechanically: all 31 character-and-reading pairs agree with `char-jyutping.json`, the corpus's own taught readings, and every spelling matches one the course already uses — 嗎 (maa3), 喇 (laa3), 要點嘢 (jiu3 dim2 je5). Format per DES-64: characters first, gloss in the bracket, bold on the characters. `jyutping-check.js` §10 asserts the rule for intro notes, with a self-test; it fails 30 lines on v164's notes and passes on v165's. Every other check, and the character table, is identical to v164. |
| — | v166 | **Every sentence note now writes every Chinese term as characters, then jyutping in brackets — and the check holds it.** 70 gaps across 30 topics, measured at v165 by a new diagnostic, `tools/note-pairs-measure.js`, which runs the shipped rule (now `tools/note-pairs.js`, shared with `jyutping-check.js` §10) and classifies every hit: 50 readings out of brackets, 19 characters with no reading — mostly Mandarin comparisons, now "— Mandarin uses 找 (zaau2)" — and 1 reading with no characters. 46 bracketed mechanically from the measurement's own findings, 24 written by hand, every reading checked against `char-jyutping.json` and the dictionary. Also fixed: the two notes v148's find-and-replace of 俾 (bei2) with 畀 (bei2) had broken. Three correct compact forms — shared brackets 呢/嗰 (ni1/go2), digits 999 (gau2 gau2 gau2), optional syllables 定(係) (ding6 (hai6)) — were taught to the rule under the measurement's pre-declared decision rule, which held: every planted gap still flagged, intro notes still passing, real counts unchanged. **§10 now covers all 34 intro notes and 246 sentence notes at zero**; on live v165 it fails 123 lines, and each of four planted gaps fails on its own. CONTENT.md §3 now states the character-and-reading rule in full and the tier-2 spec points there — **these, the shared rule module and the diagnostic were meant for v165 but reached the repo only now** (see notes). Every other check and the character table are identical to v165. |
| — | no deploy — tools and docs, 2026-11-11 | **The lesson rules: four countable rules every lesson is held to, and a check that holds them.** Raised by William as the app's long-term point of difference — a content library that grows by rule and needs minimal native review. The rules, decided the same day: at least 8 sentences (10 for a lesson of 13+ words), as a minimum and not a target; every word used in a sentence (or, for 13+, the conversation); every sentence carrying a lesson word; the conversation using 50% of the words (40%, in 8 lines, for 13+). Canonical statement in CONTENT.md §3. `tools/content-report.js` gained them as its ninth `--check` property, a `--worklist` mode and a *Lesson rules* table; the tier-2 sentence target moved from 7–8 to 8 or more. **Measured on the corpus: 8 of 52 lessons meet the rules; 135 sentences are short and 217 of 585 words are not yet used where the rules need them.** The 44 failing lessons are named in `RETROFIT_PENDING`, a ratchet: an unlisted lesson that breaks a rule fails the check, and a listed one that now passes fails it until its entry is deleted — both proved by editing the list and watching the exit code. The retrofit is approved and not started; it waits on a tier-1 spec and on the native-ear sheet in `docs/review/`. **Nothing a learner sees has changed.** Checks: `content-report.js --check`, `validate.js` and `jyutping-check.js` exit 0. The same day, a first written spec for tier 1 was drafted — `CONTENT_SPEC_TIER1.md`, approved by William on 2026-11-12 with three changes — and the script gained a **Tier-1 shape** table that reports sentence and chat-line length against it without enforcing anything: 96% of tier-1 sentences are 8 characters or under, and one is over the 12-character flag line. **A native speaker marked a 28-line review sheet on 2026-11-12:** all 14 random lines fine, and 3 of the 14 lines a register scan had flagged confirmed off — results and the three corrections in `docs/review/`. Those three lines were fixed at v167. Plan and reasoning: `PROPOSAL-content-playbook.md`. |
| — | v167 | **Three chat lines a native speaker marked off, corrected.** The 2026-11-11 native-ear sheet (28 lines, marked 2026-11-12) found three: in Days & Time's chat, 朝早十點見，好嗎？ (ziu1 zou2 sap6 dim2 gin3, hou2 maa3?) became 得唔得朝早十點見？ (dak1 m4 dak1 ziu1 zou2 sap6 dim2 gin3?) and 好的！聽日朝早見！ (hou2 dik1! ting1 jat6 ziu1 zou2 gin3!) became 好呀！聽日朝早見！ (hou2 aa3! ting1 jat6 ziu1 zou2 gin3!); in Numbers' chat, 好的，多謝！ (hou2 dik1, do1 ze6!) became 好呀，多謝！ (hou2 aa3, do1 ze6!). All three are learner turns, so each change covers the line, its jyutping, its breakdown and its first Fill-the-Gap option. `data/topics/time.json`, `data/topics/numbers.json`, `sw.js`. **`AUDIO_CACHE` is bumped to `cantonese-audio-v2`** because three clips are regenerated under their old names — the first bump since the cache was split off at v161; every learner's kept clips are refetched as they are next played. **The audio is William's step, before deploying:** `node tools/generate-audio.js --force=topic-time-r1-line04`, then `--force=topic-time-r1-line06`, then `--force=topic-numbers-r1-line06` — each confirmed with `--dry` to select exactly one file. The characters of the first correction were written from the reviewer's jyutping and want her glance. No 好的 (hou2 dik1) remains anywhere in `data/`. Checks: `validate.js`, `jyutping-check.js`, `gap-opts-check.js`, `content-report.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` not re-run (no CSS touched). The same delivery adds `CONTENT_PLAYBOOK.md`, a draft of the step-by-step authoring and review procedure. |
| — | v168 | **Eight readings corrected and ten written-style words replaced, all on a native speaker's answers.** Batch 1's AI review flagged written-style words in the Family and Animals word lists; the native speaker confirmed every one and gave the rule — *always the spoken word, never the written one, because the app teaches people to speak*. That prompted an audit of all 585 words (`docs/review/2026-11-13-word-list-audit.md`): two independent AI passes and the spoken corpus, a candidate only where two signals agreed, 32 questions answered on a tappable sheet. **Readings fixed, everywhere each appears — 71 places across 12 files:** 弟弟 (dai4 dai2), 嫲嫲 (maa4 maa4), 藥房 (joek6 fong4), 餐牌 (caan1 paai2), 扮 (baan6), 散紙 (saan2 zi2), 聽歌 (teng1 go1), 囉 (lo1). 扮 had been ban6, which is not a reading of the character. **Words replaced:** 兒子 (ji4 zi2) by 仔 (zai2); 女兒 (neoi5 ji4) by 女 (neoi2); 嬰兒 (jing1 ji4) by BB (bi4 bi1); 鳥 (niu5) by 雀仔 (zoek3 zai2); 外公 (ngoi6 gung1) and 外婆 (ngoi6 po4) by 公公 (gung4 gung1) and 婆婆 (po4 po2); 激動 (gik1 dung6) by 興奮 (hing1 fan5); 派對 (paai3 deoi3) by the English word party; 圍巾 (wai4 gan1) by 頸巾 (geng2 gan1); 棕色 (zung1 sik1) by 啡色 (fe1 sik1). None of the ten was used in any sentence or chat — each was a word entry and up to three drill copies, 11 drill entries in all, plus two Family notes and the *Family relationships* pattern. `data/char-jyutping.json` was rebuilt. **`AUDIO_CACHE` is bumped to `cantonese-audio-v3`**: ten word clips are regenerated under their old names. **The audio is William's step, before deploying** — `node tools/generate-audio.js --force=<id>` once for each of `family-009`, `family-010`, `family-011`, `family-012`, `family-018`, `animals-003`, `feelings-007`, `friends-005`, `clothing-011`, `colors-010`. **Two words are now in English letters, BB and party, and the speaking practice has not been tried on either** — test both on a phone. Not changed: eleven candidates the native speaker called *both fine*, and 找換 (zaau2 wun6), whose replacement the Money lesson already teaches. Checks: `validate.js`, `jyutping-check.js`, `gap-opts-check.js`, `content-report.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0. |
| — | v169 | **Retrofit batch 1: Family, Body Parts and Animals & Pets brought up to the lesson rules and the tier-1 spec.** The first run of `CONTENT_PLAYBOOK.md`. Each lesson went from 5 sentences to 10–12, and every one of its 18 words is now used — up from 5, 6 and 7. **18 new sentences, one rewritten** (Body Parts' 洗手要用水。 (sai2 sau2 jiu3 jung6 seoi2.) "washing hands requires water" became 食飯前要洗手。 (sik6 faan6 cin4 jiu3 sai2 sau2.) "wash your hands before eating"), **and all three chats rebuilt** from six lines to eight, each on a scene card with a goal and a hitch: a friend guessing wrong over a family photo; sore all over the morning after moving house; a day at the zoo. The old chats were one speaker asking three questions; Body Parts' shared its scene with its own tier 2, and Animals' had the learner say two pet names in English letters. The draft went through three independent AI review passes before release, which changed five lines and raised the word-list question v168 answered — `docs/review/2026-11-12-batch-1-review.md`. `data/topics/family.json`, `body.json`, `animals.json`; `data/char-jyutping.json` rebuilt; `tools/content-report.js` — the three lessons leave `RETROFIT_PENDING`; `sw.js`. Sentence IDs: 18 minted, 307 → 325. **`AUDIO_CACHE` is `cantonese-audio-v4`**: 18 chat lines and one sentence are regenerated under their old names. **The audio is William's step, before committing:** `--force=topic-family-r1`, `--force=topic-body-r1`, `--force=topic-animals-r1`, `--force=body-t1-s03` — 43 clips in all, 24 of them new. **Released live first, before any native review**, by William's decision as the only user; the review of its 43 new lines is owed (BACKLOG). **11 of 52 lessons now meet the lesson rules; 41 remain, 120 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `gap-opts-check.js`, `content-report.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0. |
| — | no deploy — docs, 2026-11-14 | **The content playbook revised on William's review: for every tier, and with no native-speaker review step.** William's decision: the people who could review do not have the time, and a step nobody can staff only blocks content; he approves each batch and the independent AI review carries naturalness. `CONTENT_PLAYBOOK.md` is rewritten around that — eleven steps where there were twelve, a word-list check as step 2, approval moved to after the AI review, a rule for settling flags without a native speaker (§4), a house list of everything a native speaker has ruled on (§5), the pilot's findings (§6), and a plain statement of what the process no longer covers (§7). Applying the new rule to batch 1's ten open phrasing pairs keeps eight and proposes two changes, both in Body Parts, not yet made. The tier-1 spec, CONTENT.md §5.9, BACKLOG and IN_PROGRESS follow. **Nothing in the app changed.** **Confirmed by William the same evening**, along with a test the v168 row left open: BB (bi4 bi1) and party (paa1 ti4), the two words written in English letters, work in speaking practice. |
| — | v170 | **Retrofit batch 2: Home & Rooms, Common Adjectives, Clothing, Fruit & Vegetables and Location & Position brought up to the lesson rules and the tier-1 spec** — the first batch run by the confirmed playbook. Each lesson went from 5 sentences to 12–14 and every one of its words is now used; before, 5 or 6 were. **37 new sentences, 2 changed, and all five chats rebuilt** on a scene card: a new flat whose sofa has not arrived; choosing between two lunch queues; dressing for a wedding dinner; fruit after dinner at a friend's; finding each other outside a station. The old chats each used too few lesson words, and three shared a scene with another lesson. The two changed sentences are both in Fruit & Vegetables: sentence 3 now asks about 生果 (saang1 gwo2), a lesson word, and sentence 5, 西瓜喺夏天最好食。 (sai1 gwaa1 hai2 haa6 tin1 zeoi3 hou2 sik6.), lost its 喺 (hai2) — English grammar that all three review passes pointed at, in a note that taught it as a rule. **A second AI model was tried on the "say it yourself" pass**, run by William by hand in ChatGPT: it differed from the draft on 56 of 95 lines to Claude's 43, landed on every open question, and seven more lines changed on two agreeing signals. It is now pass A2 in `CONTENT_PLAYBOOK.md`, on trial. **Two Body Parts lines left over from batch 1 changed too**, approved by William: sentence 5 is 佢隻腳受咗傷。 (keoi5 zek3 goek3 sau6 zo2 soeng1.) and chat line 3 is 點解呀？你琴日做咗啲咩呀？ (dim2 gaai2 aa3? nei5 kam4 jat6 zou6 zo2 di1 me1 aa3?). Record: `docs/review/2026-11-14-batch-2-review.md`. `data/topics/home.json`, `adjectives.json`, `clothing.json`, `fruitveg.json`, `location.json`, `body.json`; `data/char-jyutping.json` rebuilt; `tools/content-report.js` — the five lessons leave `RETROFIT_PENDING`; `sw.js`. Sentence IDs: 37 minted, 325 → 362. **`AUDIO_CACHE` is `cantonese-audio-v5`**: 30 chat lines and 4 sentences are regenerated under their old names. **The audio is William's step, before committing** — nine runs of `node tools/generate-audio.js`, one each with `--force=topic-home-r1`, `--force=topic-adjectives-r1`, `--force=topic-clothing-r1`, `--force=topic-fruitveg-r1`, `--force=topic-location-r1`, `--force=topic-body-r1-line03`, `--force=fruitveg-t1-s03`, `--force=fruitveg-t1-s05` and `--force=body-t1-s05`; 75 clips in all, 41 of them new. **One question is open:** two existing lines use 嘅 (ge3) where both models wrote a classifier (BACKLOG, Content). **16 of 52 lessons now meet the lesson rules; 36 remain, 103 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `gap-opts-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0. |
| — | v171 | **One audio clip from v170 regenerated: Body Parts sentence 5.** v170 changed the sentence to 佢隻腳受咗傷。 (keoi5 zek3 goek3 sau6 zo2 soeng1.), but the last of its nine audio commands did not land, so the app showed the new sentence and played the old one. Found by comparing the 75 clips the release expected against the files the audio commit actually changed: 74 matched, and `audio/sentences/body-t1-s05.mp3` was byte-identical to the v169 file. Everything else in v170 — data, docs, the other 74 clips — matched the package exactly. **`AUDIO_CACHE` is `cantonese-audio-v6`**, because a device that played the sentence under v170 holds the old clip in the v5 cache and would keep it. **The audio is William's step, before committing:** `node tools/generate-audio.js --force=body-t1-s05`. `sw.js` only; no data or code changed. |
| — | no deploy — docs and tools, 2026-11-17 | **The batch-authoring scripts are in the repo, and three stray files leave its root.** `tools/content-batch/` holds the scripts the authoring session uses to follow `CONTENT_PLAYBOOK.md` — verify a draft, inject it, build the four review packets, compare a reviewer's versions with the draft, and check a release's audio against its data — with a README and batch 2's draft as the format to copy. Batches 1 and 2 were made with scripts that lived only in a chat and would have been rebuilt, differently, by the next one. Tested by rebuilding batch 2 from its draft on the pre-v170 data: the five topic files came out byte-identical to what is live. `audio_release_check.py` reports v170's missed clip when pointed at v170 and passes at v171. Python, run by the AI session only; not part of the app and not cached, so **no `sw.js` bump**. The playbook gains the four procedural lessons of batch 2 at the steps they belong to. **Also:** v171's three docs were uploaded to the repo root, not `docs/`, so `docs/STATUS.md` still read v170 beside a v171 `sw.js` — the mismatch the start-of-chat check exists to catch. The root copies are deleted and `docs/` carries the current files. |
| DES-66, MOCK-41-card, MOCK-41-nomark, MOCK-41-play-link | v172 | **Chat gets Read · Speak · Recall on one selector, and Fill-the-Gap is retired.** *Why:* Fill-the-Gap tested recognition, not recall, and as authored it measured nothing — the right answer was strictly the longest option in 128 of 141 older turns. *The selector* (William's suggestion): one of three pills always on, Read the default, the quiz's direction pills reused — `.quiz-dir-toggle` renamed `.pill-row` rather than copied. Before, Speak and Fill-the-Gap were buttons that switched a mode on, Read had no control, and an active mode was a brand fill against §3.1. *Play whole chat* left the row for the scene line as borderless text, Read only (new primitive `.btn-text`). *Recall:* the checkpoint's *Say it in Cantonese* card in Chat — the learner's turns only, the English as the prompt, the other speaker's line in view above as the cue (`.recall-cue`), playing once as each card opens. Say it, or tap *Show me the answer*; nothing is recorded either way. A mismatch states no verdict (DES-44): 太太 (taai3 taai2) for 老婆 (lou5 po4) is good Cantonese. Replay of your own line only after an attempt (DES-59). Works with no speech recognition at all — the mic is absent and the reveal is the path. A chat that opens with your line shows its title as the cue (2 of 52). The checkpoint conversation gets Read · Speak (DES-52). *Removed:* 390 `opts`/`optsJ` arrays from 43 data files (173 topic learner turns, plus 22 checkpoint lines nothing ever read) — deletions only; the gap renderer and handler; `.bubble--gap/--correct/--wrong`, `.gap-*`, `.convo-controls`, `.convo-ctrl-btn`; `tools/gap-opts-check.js`; the distractor rules in CONTENT.md, both tier specs and the playbook; option handling in `tools/content-batch/` (the batch-2 example draft still matches the live chats line for line). *Also:* `renderConversation()` split into one function per mode, Speak's markup moved unchanged; `resetLessonViewState()` now uses `freshConvoState()` instead of a fourth hand-written copy; the dead `speakAutoPlayed` field (set in three places, read in none) removed. `render.js`, `app.js`, `styles.css`, `sw.js`, 43 files in `data/`, `tools/content-report.js`, `tools/generate-audio.js` (comment), `tools/content-batch/`, styleguide, docs. **No audio changes.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` Check A 4 (the known four), Check B structural 142, down from 179. Checked in headless Chrome at phone width: all three modes, the reveal, a match, a mismatch, nothing heard, the walk wrapping to Restart, a chat that opens with your line, no speech support, the checkpoint conversation, and the quiz on the renamed row. **Not yet on the Pixel.** |
| — | no deploy — docs, 2026-11-26 | **Tier-1 spec rule 8 confirmed, and the review now checks it.** William confirmed rule 8 — a learner turn's English must be a fair prompt for its line, now that Recall shows it as one — and the tier-2 spec's rule 4, which defers to it. The playbook's pass B gains a second comparison for learner chat lines: pass B's literal translation against the lesson's English, the other way round, raising a **prompt flag** when the English is looser than the Cantonese or gives its wording away; it is settled by rewriting the English. Author-side only: the pass B reviewer's instruction is unchanged, so `tools/content-batch/packets.py` is too. `CONTENT_PLAYBOOK.md`, `CONTENT_SPEC_TIER1.md`. |
| — | v173 | **Retrofit batch 3: Classifiers & Demonstratives, Drinks, Numbers, Restaurant & Ordering and Tourist Attractions brought up to the lesson rules and the tier-1 spec.** Each lesson went from 5 sentences to 10 or 11, and every one of its words is now used; before, 4 to 6 were. **27 new sentences, 2 changed, and all five chats rebuilt** on a scene card: packing for a weekend away; breakfast with no milk; swapping phone numbers with a new colleague, who hears your 7 as a 1; yum cha on a busy Sunday; no photos inside a museum. The old chats used too few lesson words, and three shared a scene with another lesson. The two changed sentences used none of their lesson's words: Numbers sentence 4 is 佢今年九歲。 (keoi5 gam1 nin4 gau2 seoi3.) and Restaurant sentence 3 is 我好飽呀！ (ngo5 hou2 baau2 aa3!). **Classifiers and Numbers teach function words, and the pattern held** — with the word-use count checked by eye, because a one-character word like 個 (go3) matches inside 邊個 (bin1 go3). **William's rulings:** 兩 (loeng5) joins the Numbers word list (`numbers-022`, with a sentence, and `topics_index.json`'s count); 開幾點 (hoi1 gei2 dim2) becomes 幾點開門 (gei2 dim2 hoi1 mun4) under the same word id; Restaurant sentence 1's note had the word order backwards. **Four existing lines changed on his ear**, each where both AI models had made the same point: Home sentence 4, 我間房好細。 (ngo5 gaan1 fong2 hou2 sai3.), and Location sentence 3, 你個銀包喺袋入面。 (nei5 go3 ngan4 baau1 hai2 doi2 jap6 min6.) — the classifier for "my" and "your", now a convention in CONTENT_PLAYBOOK.md §5 — and Drinks sentence 5, 我杯奶茶走糖。 (ngo5 bui1 naai5 caa4 zau2 tong4.), and Restaurant sentence 2, 我想要凍檸茶。 (ngo5 soeng2 jiu3 dung3 ning4 caa4.). **The review was run twice**: drafted at v171, then redone from scratch at v172 against the Recall prompt rule (tier-1 spec rule 8) with no Fill-the-Gap options. Four learner prompts were rewritten before review; pass B's prompt check then passed all sixteen. Pass C's "no" to a chat question rewrote the Restaurant chat's last four lines, reviewed in a round of their own. **`generate-audio.js`'s `--force` takes a list** (`--force=a,b,c`), and a scope that matches no file stops the run before anything is generated — so a release is one command, and v170's silent miss cannot recur by typo. Record: `docs/review/2026-11-17-batch-3-review.md`, with the draft and the rulings script beside it, which rebuild the batch from a clean checkout. `data/topics/classifiers.json`, `drinks.json`, `numbers.json`, `restaurant.json`, `attractions.json`, `home.json`, `location.json`; `data/char-jyutping.json` rebuilt; `data/topics_index.json`; `data/patterns.json` (the dormant drill-065's copy of the renamed word); `tools/content-report.js` — the five lessons leave `RETROFIT_PENDING`; `tools/generate-audio.js`; `tools/content-batch/packets.py` (the convention, in pass C's list); `sw.js`. Words 585 → 586; sentence IDs: 27 minted, 362 → 389. **`AUDIO_CACHE` is `cantonese-audio-v7`**: 37 clips are regenerated under their old names. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=topic-classifiers-r1,topic-drinks-r1,topic-numbers-r1,topic-restaurant-r1,topic-attractions-r1,numbers-t1-s04,restaurant-t1-s03,attractions-009,home-t1-s04,location-t1-s03,drinks-t1-s05,restaurant-t1-s02` — 67 clips, 30 of them new; **checked after the push with `audio_release_check.py`: 67 expected, 67 changed.** **21 of 52 lessons now meet the lesson rules; 31 remain, 88 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates, Check B structural 142, unchanged. |
| DES-67 | v174 | **Say it back no longer marks a correctly spoken 兩 (loeng5) or a room or phone number wrong.** *Reported by William from a device:* 我有兩個細路 (ngo5 jau5 loeng5 go3 sai3 lou6), said correctly, came back from the recogniser as `我有2個細路`, and the numeral fold turned the 2 into 二 (ji6). DES-48 had left this open until a device showed it. *And batch 3 broke DES-48's premise* that no lesson reads a number digit by digit: Numbers sentence 9, 我住六零八號房 (ngo5 zyu6 luk6 ling4 baat3 hou6 fong2), and chat line 4, 唔係，係零七三二 (m4 hai6, hai6 ling4 cat1 saam1 ji6), could not pass if the recogniser wrote digits, and chat line 2 passed but its "You said" line read 九千四百六十八 (gau2 cin1 sei3 baak3 luk6 sap6 baat3). *The fix:* `foldAsrNumerals()` takes the target and reads each digit run the way the target does — value form, then digit by digit, either with 二 (ji6) allowed as 兩 (loeng5) — falling back to the value form when the target has none of them. Only digits the recogniser wrote; a recognised 二 (ji6) is never rewritten, and a different number is never rescued. Matching, the grid, the heard-line readings and all four "You said" renderers pass the target, so the line and the grid still agree (DES-48). **Invisible except on lines with a number:** there, the "You said" line may now print 兩 (loeng5) or a digit-by-digit reading where it printed 二 (ji6) or a value. `app.js` (the fold, `normalizeChinese()` and four callers), `render.js` (four renderers), `tools/asr-replay-harness.js` (§7: 17 fold cases, 6 verdicts, display-versus-matching agreement, and a sweep of all 220 corpus lines with a numeral — 21 with 兩 (loeng5), 5 read digit by digit), `tools/jyutping-check.js` (fails any render.js fold without a target), `tools/azure-corpus-check.js` (passes the target, so it measures what the app does), `sw.js`. **Found and left:** a list of numbers said with pauses folds as one run, because matching strips punctuation before folding — reachable by no screen today (BACKLOG, Quality). No data or audio changes. Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates. Checked in headless Chrome against the live page: the reported attempt, 608 and 0732 each pass and read back as the lesson writes them. **Not yet on the Pixel.** |
| — | v175 | **Retrofit batch 4: Colors, Cooking & Kitchen, Asking Directions, Emergencies and Feelings & Emotions brought up to the lesson rules and the tier-1 spec.** Each lesson went from 5 sentences to 10, with every lesson word in a sentence; all five chats rebuilt on scene cards — painting a pink fish with your daughter, nearly salting fried rice with sugar, mishearing left and right on the way to the MTR, a 999 call about a fire next door, and nerves before an exam. 25 new sentences, three changed: Colors 2, 天空係藍色。 (tin1 hung1 hai6 laam4 sik1.), leaned on a written word and became 我架車係藍色嘅。 (ngo5 gaa3 ce1 hai6 laam4 sik1 ge3.); Cooking 1 became 我煮緊飯。 (ngo5 zyu2 gan2 faan6.) and Feelings 5 became 點解你嬲呀？ (dim2 gaai2 nei5 nau1 aa3?), both by William's ear as the third signal. **One word changed:** the Feelings word 無聊 (mou4 liu4) "bored" is now 悶 (mun6), William's ruling, with Feelings 9 and drill 21's distractor; it joins the playbook's house list. **A reading fixed:** Feelings 5 had 點解 (dim2 gaai3); the corpus and dictionary say 點解 (dim2 gaai2). Review: four passes, A2 by ChatGPT; 11 new lines changed on two signals — the best catch, thanking a stranger for directions with 多謝晒 (do1 ze6 saai3) where help takes 唔該晒 (m4 goi1 saai3). **The filler trial** (agreements that only add or drop listed filler do not count) stopped five changes, four cosmetic; William kept it for batch 5 with one exception — a question with no final particle at all — now carried by `compare.py --filler-trial`. `docs/review/2026-11-28-batch-4-review.md` has every line; the log has 84 entries. 26 of 52 lessons now meet the lesson rules. Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates. Audio: 63 clips, one `generate-audio.js` run with nine `--force` scopes; `AUDIO_CACHE` v8. |
| — | v176 | **Retrofit batch 5: Greetings, Hotels & Accommodation, Shopping, Transport and Weather brought up to the lesson rules and the tier-1 spec.** Each lesson went from 5 sentences to 8–10, with every lesson word in a sentence; all five chats rebuilt on scene cards — bumping a neighbour's bag in the lift and taking her for someone else, arriving at a hotel before the room is ready, buying a fan when the small ones are sold out, a ferry to Cheung Chau with a friend who can't ride a bike, and a beach day called off for a typhoon. Greetings' old chat shared its scene with Questions, and Shopping's with its own tier 2. **21 new sentences, 6 changed:** Greetings 5 and Hotels 1 had no lesson word as written; Transport 4, 飛機聽日去。 (fei1 gei1 ting1 jat6 heoi3.), was not something a speaker says and is 我聽日搭飛機。 (ngo5 ting1 jat6 daap3 fei1 gei1.); and three existing lines changed on three review signals — Greetings 4 gained 咗 (zo2), 對唔住，我遲到咗。 (deoi3 m4 zyu6, ngo5 ci4 dou3 zo2.), and Hotels 3 and Shopping 5 gained their classifiers, 畀條鎖匙我 (bei2 tiu4 so2 si4 ngo5) and 畀張收據我 (bei2 zoeng1 sau1 geoi3 ngo5). **Two word-list changes, William's:** `shopping-007` 找換 (zaau2 wun6) "change money" became 幾錢 (gei2 cin2) "How much?" — the house list rules 找換 out and Money already teaches its spoken word; and `greetings-007` 唔緊要 (m4 gan2 jiu3) is glossed "It's OK / Never mind", not "You're welcome". Review: four passes, A2 by ChatGPT; 11 new lines changed on two signals, one English line on pass B's meaning flag. **The purpose watch-list's first batch raised no flag, yet 15 agreements were still led by a purpose** — by other words and by scene phrases; six words joined the list. The filler trial stopped three agreements, all cosmetic. `compare.py --a2` now reads a reply pasted as one line, splitting it on the line ids and stopping if any is missing, repeated or out of order. `docs/review/2026-11-30-batch-5-review.md` has every line; the log has 84 entries. `data/topics/greetings.json`, `hotels.json`, `shopping.json`, `transport.json`, `weather.json`; `data/patterns.json` (the dormant drills' copies of the two words); `data/char-jyutping.json`; `tools/content-report.js`; `tools/content-batch/` (`_common.py`, `verify.py`, `packets.py`, `compare.py`, README); `sw.js`. Sentence IDs: 21 minted, 414 → 435. **31 of 52 lessons now meet the lesson rules; 21 remain, 58 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates. Audio: 66 clips, one `generate-audio.js` run with twelve `--force` scopes; `AUDIO_CACHE` v9. |
| — | no deploy — tools and docs, 2026-12-02 | **A purpose says what its line says, and nothing more.** Measured on batches 4 and 5: 22 of the 23 agreements a purpose led came from the purpose adding a detail its line does not carry; one was an English word mapping onto the line's own word. Playbook step 4 now says so, with batch 4's and 5's examples, and the scene card is held to it too. `verify.py --purposes` prints each line's English beside its purpose, with the purpose's words the English lacks, and the card's goal, hitch and ending words no chat line has — a reading list, never a stop: it lists 14 of batch 5's 15 led cases and all 8 of batch 4's at about 2.3 words a line, about one word in twenty a real leak. Its pass bar was set before measuring. The watch-list stays as the stop. `tools/content-batch/_common.py`, `verify.py`, README; `docs/CONTENT_PLAYBOOK.md`. **Nothing a learner sees has changed.** Also recorded: **v176's audio check passed** — 66 of 66 clips (`audio_release_check.py --base 13d3bd7`). |
| — | v177 | **Retrofit batch 6: Friends & Social, Hobbies & Free Time, Meat & Seafood, Money & Banking and School & Studying brought up to the lesson rules and the tier-1 spec.** Each lesson went from 5 sentences to 9, with every lesson word in a sentence; all five chats rebuilt on scene cards — a party for a new job when your friend works till eight, being talked into karaoke with a film booked and a hike at dawn, a barbecue list when one guest doesn't eat meat, a cash-only taxi and a $500 note, and your son's teacher at the school gate about missing homework. The old chats were two "weekend plans" scenes, an exam and a market, each shared with another lesson. **20 new sentences, 3 changed:** Friends 5 and Hobbies 4 on three review signals — 多謝你邀請我。 (do1 ze6 nei5 jiu1 cing2 ngo5.) and 我細個學過跳舞。 (ngo5 sai3 go3 hok6 gwo3 tiu3 mou5.) — and Friends 4 by William's ear as the third signal, 唔好意思，改日啦。 (m4 hou2 ji3 si3, goi2 jat6 laa1.), the light "sorry" for turning an invitation down. Friends 1's English became "a meal", not "lunch". Review: four passes, A2 by ChatGPT read straight from five blocks; 17 new lines changed on two signals. **Pass C's chat questions rebuilt the Hobbies chat twice**, each rebuild reviewed by fresh A, B and C sessions; the third passed. **The purpose rule's first batch: 9 agreements led by a purpose, after 12 and 15** — of the nine, four were words the reading list listed and the author passed, five hidden by its ignore list. The filler trial stopped five, all cosmetic. **Caught in drafting by the standing checks:** the taxi line 一百五 (jat1 baak3 ng5), the spoken short form of 150, which Say it back cannot match if the recogniser writes "150" — now 一百五十蚊 (jat1 baak3 ng5 sap6 man1), with the short forms in BACKLOG — and two notes breaking the Chinese-in-English rule. `docs/review/2026-12-02-batch-6-review.md` has every line; the log has 85 entries. `data/topics/friends.json`, `hobbies.json`, `meatseafood.json`, `money.json`, `school.json`; `data/char-jyutping.json`; `tools/content-report.js`; `sw.js`. Sentence IDs: 20 minted, 435 → 455. **36 of 52 lessons now meet the lesson rules; 16 remain, 43 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates. Audio: 63 clips, one `generate-audio.js` run with eight `--force` scopes; `AUDIO_CACHE` v10. |
| — | no deploy — tools and docs, 2026-12-02 | **The filler rule is permanent, and the purpose reading list ignores fewer words** (William, 2026-12-02). *Filler:* an agreement between two passes whose only point is adding or dropping 唔該 (m4 goi1), a pronoun, 啲 (di1), 咁 (gam3), 都 (dou1), 真係 (zan1 hai6) or a final particle is not a signal — except a question with no final particle at all. Trialled in batches 4 to 6: thirteen stopped, twelve cosmetic, the thirteenth the case the exception covers. Now in playbook §4; `compare.py` marks it always, and `--filler-trial` is accepted and does nothing more. *Reading list:* five of batch 6's nine purpose-led agreements came through words `verify.py --purposes` ignored, so "someone", "one", "out", "them" and "with" are listed now — 8 of batch 6's 9 led lines show a word, at 2.4, 2.6 and 1.3 words a line on batches 4 to 6, under the bar of 3. `docs/CONTENT_PLAYBOOK.md`, `tools/content-batch/compare.py`, `_common.py`. **Nothing a learner sees has changed.** Also recorded: **v177's audio check passed** — 63 of 63 clips (`audio_release_check.py --base d4b77c7`). |
| — | v178 | **Retrofit batch 7: Sports & Exercise, Office & Work, Technology, Useful Phrases and Yes/No & Politeness brought up to the lesson rules and the tier-1 spec.** Each lesson went from 5 sentences to 9 (Useful Phrases to 8, Yes/No to 10), with every lesson word in a sentence; **20 new sentences, 7 changed, and all five chats rebuilt** on scene cards — a friend's football team one player short when you haven't exercised in ages; asking your boss to leave on time for your daughter's birthday, with a deadline on Monday; your mum's "broken" phone and a WiFi password on the fridge; 買二送一 (maai5 ji6 sung3 jat1) "buy two, get one free" at the bakery; giving your seat to an older woman on a bus. **Changed on review:** Office 1, 我去返工。 (ngo5 heoi3 faan1 gung1.) — bare 我返工 read as a habit; Office 5, 我三點要開會。 (ngo5 saam1 dim2 jiu3 hoi1 wui2.), first rewritten at scoping for English word order; Technology 5, 個屏幕太細。 (go3 ping4 mok6 taai3 sai3.); Useful Phrases 5, 我要呢個，唔該。 (ngo5 jiu3 ni1 go3, m4 goi1.) — 唔該 (m4 goi1) for being served, on four signals. Technology 1 took the "my" classifier, 我部電話 (ngo5 bou6 din6 waa2). **William's rulings (2026-12-07):** Yes/No 2 becomes the refusal it was meant to be, 唔使喇，唔該。 (m4 sai2 laa3, m4 goi1.), as 唔係 (m4 hai6) only denies a fact, and 唔係 (m4 hai6) gets sentence 10, 唔係，我唔係。 (m4 hai6, ngo5 m4 hai6.); Useful Phrases 4 uses a stock name, 我叫阿明，你呢？ (ngo5 giu3 aa3 ming4, nei5 ne1?), not his own — which also clears BACKLOG's Latin-name readback fault on that line. **The Yes/No chat's ending changed as a scene, not a line:** the natural reply to thanks, 唔使客氣 (m4 sai2 haak3 hei3), left the chat four lesson words, so she now gives you a sweet and you thank her with 多謝晒 (do1 ze6 saai3) — 多謝 (do1 ze6) for a gift beside her 唔該晒 (m4 goi1 saai3) for a favour. Reviewed in two extra rounds of fresh A, B and C, the second on William's rulings; both passed. Sports' intro note no longer says football takes 打 (daa2). **The bare-question exception came up for the first time**, on six lines; purpose-led agreements were 11 (batch 6: 9) — see Notes. Record: `docs/review/2026-12-03-batch-7-review.md`, with the draft, the A2 prompt and reply (ChatGPT free tier, now the playbook's default record). `data/topics/sports.json`, `work.json`, `tech.json`, `phrases.json`, `yesno.json`; `data/char-jyutping.json` (adds 份 (fan6), 尾 (mei5), 踢 (tek3); no reading changes); `tools/content-report.js` — the five leave `RETROFIT_PENDING`; `docs/CONTENT_PLAYBOOK.md` (the A2 default); `sw.js`. Sentence IDs 455 → 475. **`AUDIO_CACHE` is `cantonese-audio-v11`**: 7 sentences are regenerated under their old names. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=topic-sports-r1,topic-work-r1,topic-tech-r1,topic-phrases-r1,topic-yesno-r1,work-t1-s01,work-t1-s05,tech-t1-s01,tech-t1-s05,phrases-t1-s04,phrases-t1-s05,yesno-t1-s02` — 67 clips: 40 chat lines, 20 new sentences, 7 changed; **checked after the push with `audio_release_check.py --base af0d356`: 67 expected, 67 changed** (2026-12-07). **41 of 52 lessons now meet the lesson rules; 11 remain, 28 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates, Check B structural 142, unchanged. |
| — | v179 | **Retrofit batch 8: Asking Questions, Sentence Particles and Verb Tense brought up to the lesson rules and the tier-1 spec** — the first grammar lessons, run as three (William, 2026-12-07); Modal Verbs and Comparisons follow as batch 8b. Each lesson went from 5 sentences to 10, with every lesson word in a sentence; **15 new sentences, 2 changed, and all three chats rebuilt** on scene cards, 8 lines each — your son an hour late home and not answering his phone; a friend's first visit to your big, cheap, far-out flat; meeting a friend at airport arrivals while she waits for her luggage. **The Latin names David and Sarah are gone** with the old Questions chat, and with them the one line BACKLOG listed as visibly reading back wrong (我叫David。你呢？ showed 呢 (ne1) as 呢 (ni1)); no new chat has a personal name. **Changed:** Questions 5, 呢個係乜嘢？ (ni1 go3 hai6 mat1 je5?) "What's this?" — the old 你叫咩名？ (nei5 giu3 me1 meng2?) had no lesson word and repeats Useful Phrases; three Questions chat lines on review, 返嚟 (faan1 lai4) twice and 去咗睇戲 (heoi3 zo2 tai2 hei3). **William's rulings (2026-12-08):** Particles 5 becomes 係咩？ (hai6 me1?) "Really?" — alone, 你係咩？ (nei5 hai6 me1?) read as "what are you?", and the lesson before teaches 咩 (me1) as "what"; Tense chat 6 and 8 take 出緊嚟 (ceot1 gan2 lai4) "coming out", which both models wrote; and **the Tense word 剛剛 (gong1 gong1) becomes 啱啱 (ngaam1 ngaam1)**, the spoken form — three signals against the audit speaker's "both fine", William's call by ear. The word keeps its ID, `tense-009`; its three drill entries in the dormant `patterns.json` follow it, as `validate.js` requires. **Particles compared by hand:** `compare.py` and the filler rule set final particles aside, and in this lesson they are the words; no two passes chose the same different particle anywhere. **Purposes written from the Cantonese, on trial: 7 led agreements** (batch 7: 11), the same share of lines — but none was a trial word, and five were content words such as "worry" and "take" (see Notes). A2's reply lost three lines and every second version in copying; no outcome could turn on them. Record: `docs/review/2026-12-07-batch-8-review.md`, with the draft, the A2 prompt and reply (ChatGPT free tier). `data/topics/questions.json`, `particles.json`, `tense.json`; `data/patterns.json` (three drill entries); `data/char-jyutping.json` (adds 梗 (gang2) and 鏡 (geng2), drops 剛 (gong1), whose only use was 剛剛); `tools/content-report.js` — the three leave `RETROFIT_PENDING`; `docs/CONTENT_PLAYBOOK.md` (house list); `sw.js`. Sentence IDs 475 → 490. **`AUDIO_CACHE` is `cantonese-audio-v12`**: 2 sentences and 1 word are regenerated under their old names. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=topic-questions-r1,topic-particles-r1,topic-tense-r1,questions-t1-s05,particles-t1-s05,tense-009` — 42 clips: 24 chat lines, 15 new sentences, 2 changed and the word; check after the push with `audio_release_check.py --base d41e614`. **44 of 52 lessons now meet the lesson rules; 8 remain, 19 sentences short.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates, Check B structural 142, unchanged. |
| — | v180 | **Retrofit batches 8b and 9: Modal Verbs, Comparisons, Me You & Them, Food & Dishes and Days & Time brought up to the lesson rules and the tier-1 spec — the last five tier-1 lessons, so every tier-1 lesson now meets them.** Run as one batch of five (William, 2026-12-17). **15 new sentences, 5 changed, and all five chats rebuilt** on scene cards, 8 lines each — carrying an older neighbour's bags up six floors with no lift; choosing between two bags when the nicer one is $500 dearer; a bag left on a café chair after lunch; dropping in on your mum after dinner when only congee is left; fixing a night for Grandma's birthday dinner. No chat has a personal name; Me You & Them's old chat had the learner, voiced male, call himself 阿玲 (aa3 ling4). **Changed at scoping:** Modal Verbs 3, 我唔識揸車。 (ngo5 m4 sik1 zaa1 ce1.) — it was word for word Sports 7, 我唔識游水。 (ngo5 m4 sik1 jau4 seoi2.), and 游水 (jau4 seoi2) is a Sports word, so Sports keeps it; Food 5, 我最鍾意食麵包。 (ngo5 zeoi3 zung1 ji3 sik6 min6 baau1.), for the translated 小食同麵包係我嘅最愛。 (siu2 sik6 tung4 min6 baau1 hai6 ngo5 ge3 zeoi3 oi3.); and Days & Time 7, 8 and 9 — sentence 9 was the corpus's only sentence over the flag line (19 characters, with 上班 (soeng5 baan1) where speech says 返工 (faan1 gung1)) and splits in two, sentence 8 keeps the first of its two ideas, sentence 7 becomes 我喺香港住咗三年。 (ngo5 hai2 hoeng1 gong2 zyu6 zo2 saam1 nin4.). **On review: seven new chat lines changed and one new sentence's English** — among them Modals chat 4's 唔緊要 (m4 gan2 jiu3) on three signals, and Me You & Them 10's English, "Hi, all of you!", since 你哋 (nei5 dei6) has no number. **Compared by hand:** 嘅 (ge3), the pronouns, 啲 (di1) and 唔該 (m4 goi1) are lesson words here and set aside by `compare.py`; reading them changed three outcomes, all toward keeping the draft. **Purpose-led agreements: 4 of 87 lines (5%)**, from 13% in batches 7 and 8; the trial — describe the act where the line's word is not the English word's ordinary translation — held on both thanks lines it was used on, and leaked where a description used a word of its own ("helping") and on two lines it was not applied to (see Notes). A2 ran in two halves asking for plain lines in a code block: no table losses, but half 2 skipped the Food chat, caught by the line count and recovered with a follow-up. Record: `docs/review/2026-12-17-batch-8b-9-review.md`, with the draft, the two A2 prompts and the reply (ChatGPT free tier). `data/topics/modals.json`, `comparisons.json`, `pronouns.json`, `food.json`, `time.json`; `data/char-jyutping.json` (adds 揸 (zaa1) and 煙 (jin1), drops 假 (gaa3); the default of 下 (haa6) flips to haa5 by majority, marked two-reading either way); `tools/content-report.js` — the five leave `RETROFIT_PENDING`; `tools/content-batch/packets.py` (A2 answer format: plain lines in a code block); `sw.js`. Sentence IDs 490 → 505. **`AUDIO_CACHE` is `cantonese-audio-v13`**: 5 sentences are regenerated under their old names. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=topic-modals-r1,topic-comparisons-r1,topic-pronouns-r1,topic-food-r1,topic-time-r1,modals-t1-s03,food-t1-s05,time-t1-s07,time-t1-s08,time-t1-s09` — 60 clips: 40 chat lines, 15 new sentences, 5 changed; check after the push with `audio_release_check.py --base 58b8099` — **done 2026-12-17, 60 of 60**, plus `meatseafood-t1-s05` re-voiced with its text unchanged: `--force` matched any substring, and `meatseafood-t1-s05` contains `food-t1-s05`. Fixed the same day in `tools/generate-audio.js`, which now matches a scope only as whole name parts (no deploy; dry runs of every broad scope match as before, and `food` drops the 25 Meat & Seafood files it used to catch). **49 of 52 lessons now meet the lesson rules; the 3 left are tier-2 rounds.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates, Check B structural 142, unchanged. |
| — | v181 | **The beginner path gets a new opening — P1 of `docs/PROPOSAL-beginner-path.md`: Greetings is lesson 1, two new lessons, a new stage, and the opening ramp enforced.** *Why:* reviewing Me You & Them on a device, William found its chat a jump for a first lesson; `content-report.js --untaught` showed the early lessons were the *least* taught, because everyday verbs and glue words were in no word list. **The path:** stage 1, First Words, is Greetings, Me You & Them, **Everyday Verbs** (new), Yes/No & Politeness, Numbers, Useful Phrases; stage 2, Building Sentences, is Asking Questions, Sentence Particles, **Little Words** (new), Verb Tense, Classifiers & Demonstratives; **Days & Time moves into a new stage, Talking About Time** (`beginner-s12`, the next free id), with Words and Sentences and no chat until P2. 43 lessons, 12 stages; the path says "12 themed chapters". Progress is stored by lesson and checkpoint id, so nothing a learner has done moves, and nothing is locked. **Greetings rewritten for lesson 1** — 7 of its 10 sentences and its chat, cut to six lines in the lift (bump, good morning, which floor, goodbye): sentences 67% → 24% untaught, chat 81% → 33%. The William line is gone (BACKLOG). **Everyday Verbs** — 有 (jau5), 冇 (mou5), 去 (heoi3), 嚟 (lai4), 食 (sik6), 飲 (jam2), 睇 (tai2), 做 (zou6), 返 (faan1), 坐 (co5), 行 (haang4), 瞓覺 (fan3 gaau3); 11 sentences; a bedtime chat with your daughter. **Little Words** — 唔 (m4), 都 (dou1), 太 (taai3), 晒 (saai3), 先 (sin1), 再 (zoi3), 真係 (zan1 hai6), 成日 (seng4 jat6), 少少 (siu2 siu2), 喺 (hai2), 呢度 (ni1 dou6), 嗰度 (go2 dou6) — 12, not the proposal's 14: 咁 (gam3) and 一陣 (jat1 zan6) dropped (William), since the corpus uses 咁 (gam2) "then" nearly three times as often as 咁 (gam3) "so", and 14 is over the spec for a set that is not closed; 11 sentences; a hunt for the keys. **The Building Sentences checkpoint chat rebuilt** (William): 5 of its 10 lines used time words that now come after it; now a bookshop and a book to borrow, reviewing the stage's five lessons with no time words. **Reviewed** by the playbook, 62 lines, A2 by ChatGPT: six lines changed and two English lines — among them the bedtime chat's hitch, now a drink, after passes B and C found the drink an abrupt answer to "I want something to eat". Every line within its ceiling: Greetings 24% / 33%, Everyday Verbs 24% / 30%, Little Words 8% / 36%. Record: `docs/review/2026-12-18-batch-p1-review.md`, with the scope, the draft and 62 entries in the log. **The ramp is enforced:** `content-report.js --check` holds the lessons of stages 1, 2 and Talking About Time to their ceilings (stage 1 ≤ 25% / 35% untaught words in sentences / chats; the others ≤ 35% / 45%), with the seven over them on a new ratchet, `RAMP_PENDING`, for P4; stage-1 chats may run 4–6 lines. The measure is one function, `measureUntaught()`, shared with `--untaught`, whose output is unchanged but for one fix (see Notes). Both new checks proved by breaking them on purpose. **The batch scripts read checkpoint chats** (William): `verify.py`, `inject.py`, `packets.py` and `audio_release_check.py`; on a draft without one, output identical to before. `data/learning_paths.json`, `topics/verbs.json`, `topics/littlewords.json`, `topics/greetings.json`, `path_convos.json`, `topics_index.json`, `categories.json` (both new lessons at the end of Everyday Essentials on Topics), `char-jyutping.json` (成 (sing4) now marked two-reading, for 成日 (seng4 jat6); 原來 (jyun4 loi4), in a chat line only, gets no entry — the builder reads words and sentences); `tools/content-report.js`; `tools/content-batch/`; `app.js` (comments only — three counts of checkpoint stages and pool sizes that v181 made stale; no behaviour change); `sw.js` (44 topic keys). Words 586 → 610; sentence IDs 505 → 527. **`AUDIO_CACHE` is `cantonese-audio-v14`**: Greetings' 7 rewritten sentences, its chat, and the checkpoint chat are regenerated under their old names. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=topic-greetings-r1,greetings-t1-s01,greetings-t1-s02,greetings-t1-s04,greetings-t1-s05,greetings-t1-s15,greetings-t1-s16,greetings-t1-s17,beginner-s2` — 83 clips: 24 words, 22 new sentences and 7 changed, 30 chat lines; then delete `audio/convos/topic-greetings-r1-line07.mp3` and `-line08.mp3`, which no line uses now; check after the push with `audio_release_check.py --base 565ce74` — **done 2026-12-18, 81 of 81**: 60 clips added, 21 regenerated, the two leftover Greetings clips deleted (listed as "changed, text unchanged", since a deletion is a change). Greetings chat lines 1 and 2 kept their text and came out byte-identical, so git saw nothing to commit — the forecast that the check would list them as re-voiced was wrong. **Deployed:** the live `sw.js` served v181, checked 2026-12-20. **51 of 54 lessons meet the lesson rules; the 3 left are tier-2 rounds.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates, Check B structural 142, unchanged. **On the Pixel: good so far** (William, 2026-12-20) — QA list in IN_PROGRESS. |
| — | no deploy — tools and docs, 2026-12-18 | **Measuring how much of each lesson is not yet taught, and the opening ramp approved in principle.** `node tools/content-report.js --untaught` splits every sentence and chat line into words — breakdown chunks, then the longest word from any lesson's list — and counts those not taught at that point in the path; `--order=a,b,c` measures a proposed beginner order, `--upto=N` limits its frequency list. It found the path hardest where the learner knows least: median 51% of sentence words and 54% of chat words untaught in lessons 1–5, against 28% and 37% in lessons 11–41, mostly because everyday verbs — 嚟 (lai4), 去 (heoi3), 坐 (co5), 有 (jau5), 食 (sik6) — are taught by no lesson. Tier-1 spec §4.10 and §5.11: a subtle ramp over stages 1–2, ceilings set once the core-verbs question is decided. Greetings as lesson 1 was agreed, and then measured: as written it gets harder moved first (67% and 81% untaught), so it goes with a rewrite. `tools/content-report.js`, `docs/CONTENT_SPEC_TIER1.md`; `--check` unchanged. |
| — | no deploy — docs, 2026-12-18 | **A measured plan for the beginner path: `docs/PROPOSAL-beginner-path.md`.** Across the corpus, 314 word types are used and taught by no lesson; ranked by spread they form four missing lessons — Core verbs 1 (有 (jau5) in 30 lessons, 冇 (mou5) 29, 去 (heoi3) 25), Little words (唔 (m4) before a verb, 29), Core verbs 2 and Clock time — and some glue arrives late, worst 喺 (hai2), used from lesson 1 and taught at 30. Five paths measured with stub lessons in a scratch copy: with all four new lessons, the lessons after stage 2 drop from 28% / 36% untaught to 15% / 20%, while stage 1 stays at 44% / 54% — only rewriting fixes it. Recommended path V5, proposed ramp ceilings, and a build plan of three batches for a new chat. **All decided the same day (William):** four new lessons — Everyday Verbs, Little Words, When & How Long (when, the clock, minutes, hours; "hour" is 鐘頭 (zung1 tau4)) and More Everyday Verbs; stage 2 splits off a new stage, Talking About Time, with Days & Time reshaped as Days & Dates; Greetings to lesson 1, rewritten for it; and the ramp's ceilings, written into the tier-1 spec §4.10 — stage 1 ≤ 25% / 35% untaught, stages 2–3 ≤ 35% / 45%, stage-1 chats 4–6 lines — enforced from the path release. |
| — | no deploy — tools and docs, 2026-12-21 | **The pattern drills archived** to `archive/patterns/` (William): `patterns.json` out of `data/`, unchanged; its checks lifted out of `validate.js` into the folder's own `validate-patterns.js`, which nothing runs; the drill-only exception in `asr-replay-harness.js` §7 and `note-pairs-measure.js`'s DORMANT bucket gone. Nothing in the app read the file. The folder's README says what a revival needs. Commit `c362a0b`. |
| — | v182 | **Talking About Time gets its lessons and its chat — P2 of `docs/PROPOSAL-beginner-path.md`.** **When & How Long** (new, lesson 12) — the first lesson to teach the clock: 而家 (ji4 gaa1), 今日 (gam1 jat6), 聽日 (ting1 jat6), 琴日 (kam4 jat6), 今晚 (gam1 maan5), 朝早 (ziu1 zou2), 下晝 (haa6 zau3), 夜晚 (je6 maan5), 點 (dim2), 幾點 (gei2 dim2), 半 (bun3), 分鐘 (fan1 zung1), 鐘頭 (zung1 tau4), 幾耐 (gei2 noi6). **14 words** (William): the proposal's 17 broke spec §3.2's 10–12 default; 聽朝 (ting1 ziu1), 早 (zou2) and 遲 (ci4) dropped, and the 14 recorded as an exception — the parts of the day and the clock are each a closed set. Quarter hours left for a later tier (BACKLOG). An intro note on 點 (dim2) against 鐘頭 (zung1 tau4); 11 sentences; a chat, *TV before dinner*, with your daughter. **Days & Time became Days & Dates** (📅): its five "when" words moved to When & How Long **keeping their IDs** (`time-001`, `-002`, `-003`, `-011`, `-012`, as eight Food words did before them), and with them two sentences, which took new sids and audio there; two new sentences, 星期五 (sing1 kei4 ng5) and 下個月 (haa6 go3 jyut6); its chat kept. **The Talking About Time checkpoint chat**, *Booking a haircut* — every checkpoint now has one. **Transport's chat line 4** now says 一個鐘頭 (jat1 go3 zung1 tau4), so "hour" has one form (William). **Reviewed** by the playbook, 37 lines, A2 by ChatGPT (its reply came reordered and was compared by id): three lines changed on two signals — 行路五分鐘。 (haang4 lou6 ng5 fan1 zung1.), 睇半個鐘頭啦 (tai2 bun3 go3 zung1 tau4 laa1), 今日冇位喇 (gam1 jat6 mou5 wai2 laa3) — and one English line by William at approval. Untaught: When & How Long 10% / 11%, Days & Dates 20% / 22% (stage 3: 35% / 45%). Record: `docs/review/2026-12-21-batch-p2-review.md`, with the scope, the setup script, the draft and 37 entries in the log. **Tools:** `inject.py` takes a `remove` key; `packets.py` handles a lesson whose chat is kept and not re-sent. `data/topics/when.json` (new), `topics/time.json`, `topics/transport.json`, `learning_paths.json` (44 lessons; the checkpoint's `convo`), `path_convos.json`, `topics_index.json`, `categories.json` (When & How Long beside Days & Dates in Everyday Essentials), `char-jyutping.json` (晝 (zau3) new); `app.js` (a comment that still mentioned drill validation — no behaviour change); `sw.js` (45 topic keys). Words 610 → 619; sentence IDs 527 → 538. **`AUDIO_CACHE` is `cantonese-audio-v15`** for the one regenerated Transport clip. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=topic-transport-r1-line04` — 39 clips: 9 words, 13 sentences, 8 lesson-chat lines, 8 checkpoint-chat lines and the Transport line; then delete `audio/sentences/time-t1-s03.mp3` and `time-t1-s04.mp3`; check after the push with `audio_release_check.py --base c362a0b` — **done 2026-12-22, 39 of 39**, and the two old Days & Time clips deleted (listed as "changed, text unchanged", since a deletion is a change). **52 of 55 lessons meet the lesson rules; the 3 left are tier-2 rounds.** |
| — | v183 | **Saying More opens with a new lesson, More Everyday Verbs, and gets a new checkpoint chat — P3 of `docs/PROPOSAL-beginner-path.md`, the last of its four new lessons.** **More Everyday Verbs** (new, lesson 14, key `moreverbs`, 🤝) — talking and dealing with people: 聽 (teng1), 講 (gong2), 話 (waa6), 叫 (giu3), 見 (gin3), 等 (dang2), 幫 (bong1), 畀 (bei2), 搵 (wan2), 用 (jung6), 開 (hoi1), 記得 (gei3 dak1). **畀 (bei2) "give" took the place of the proposal's 試 (si3) "try"** (William): it covers nine later uses no beginner lesson taught, more than any other word on the list, and 試 (si3) covered none; 試 (si3) and 知 (zi1) "know" are in BACKLOG. 到 (dou3) stays with Directions and Transport. An intro note on 講 (gong2) against 話 (waa6); 12 sentences, each with a note; a chat, *Someone was looking for you*, with a colleague. **The Saying More checkpoint chat rebuilt** (William): *Which photo?*, for *Choosing a coat*, which leaned on clothing words taught five stages later, had connectives in three lines where the spec allows two, and reviewed nothing from the new lesson. It draws on all four lessons and goes from 32% untaught words to 13%. **Reviewed** by the playbook, 30 lines, A2 by ChatGPT: three lines changed on the reviewers' version — 我幫你吖。 (ngo5 bong1 nei5 aa1.), 好呀！影張靚啲嘅！ (hou2 aa3! jing2 zoeng1 leng3 di1 ge3!), 得！呢張一定最靚！ (dak1! ni1 zoeng1 jat1 ding6 zeoi3 leng3!) — and 我唔記得咗。 (ngo5 m4 gei3 dak1 zo2.) by William at approval. Untaught: 6% / 9% (no ceiling at stage 4); Modal Verbs, next in the path, eases from 39% / 27% to 33% / 24%. Record: `docs/review/2026-12-22-batch-p3-review.md`, with the scope, the setup script, the draft and 30 entries in the log. `data/topics/moreverbs.json` (new), `learning_paths.json` (45 lessons), `path_convos.json`, `topics_index.json`, `categories.json` (beside Everyday Verbs in Everyday Essentials), `char-jyutping.json` (話 (waa6) now marked two-reading); `tools/content-batch/_common.py` ("a moment ago" on the purpose watch-list); `sw.js` (46 topic keys). Words 619 → 631; sentence IDs 538 → 550. **`AUDIO_CACHE` is `cantonese-audio-v16`** for the ten regenerated checkpoint clips. **The audio is William's step, before committing — one run:** `node tools/generate-audio.js --force=beginner-s5` — 42 clips: 12 words, 12 sentences, 8 lesson-chat lines and the checkpoint's 10; nothing to delete; check after the push with `audio_release_check.py --base 1b5835d`. **53 of 56 lessons meet the lesson rules; the 3 left are tier-2 rounds.** Checks: `validate.js`, `jyutping-check.js`, `content-report.js --check`, `build-char-jyutping.js --check`, `wiring-check.js`, `nav-harness.js`, `tier-harness.js`, `sentence-pool-harness.js`, `sentence-review-harness.js`, `snapshot-harness.js`, `asr-replay-harness.js`, `speech-silence-harness.js` and `dead-css.js` exit 0; `dup-css.js` exits 1 on its four known duplicates, Check B structural 142, unchanged. The path, the lesson, its chat and the checkpoint chat were opened in a browser with no errors. |
| — | no deploy — tools and docs, 2026-12-22 | **The opening ramp widened, and P4 scoped.** The rule was a share of untaught words per lesson; it now also limits the new words in any one sentence or chat line, holds the stage checkpoint chats, sets length aims by stage and carries four writing rules (tier-1 spec §4.10; decided by William). `content-report.js` enforces the counts in `--check`, lists them line by line with the new `--ramp`, and counts a taught phrase as taught however its breakdown splits it. `RAMP_PENDING` goes from 7 entries to 11, all for P4. `packets.py` tells the reviewers which lessons are in the ramp. Scope: `docs/review/2026-12-22-batch-p4-scope.md`. |
| — | v184 | **The beginner path's first two stages brought inside the opening ramp — P4 of `docs/PROPOSAL-beginner-path.md`, which completes it.** *Why:* the path's first lessons were its hardest, relative to what a learner knows by then. **Seven lessons retrofitted** — Me You & Them, Yes/No & Politeness, Numbers, Useful Phrases, Asking Questions, Sentence Particles, Classifiers & Demonstratives — with a line or more in Greetings, Everyday Verbs and Verb Tense, two notes in Little Words, and **the First Words checkpoint chat rebuilt**: *Visiting a neighbour*, 8 lines, for *At the market*, 10. Untaught words, sentences / chat: Yes/No 36% / 56% → 6% / 25%, Numbers 44% / 38% → 18% / 18%, Asking Questions 36% / 57% → 34% / 30%, the checkpoint chat 60% → 22%. **`RAMP_PENDING` is empty**, so every lesson and checkpoint chat in stages 1 to 3 is held to the ramp by `--check`. **Words:** 呀 (aa3) joins Greetings, 冇問題 (mou5 man6 tai4) Yes/No, 個 (go3) Numbers, 唔好意思 (m4 hou2 ji3 si1) Useful Phrases, and 間 (gaan1) takes the place of 呢個 (ni1 go3) in Classifiers (William). 3 new sentences, 16 rewritten; eight lesson chats changed, three of them now 6 lines; sentences run easiest first; no note in stages 1 and 2 is over about 20 English words. **Readings corrected, text only:** 唔好意思 (m4 hou2 ji3 si1) in Family, Friends and School; 嘩 (waa3) in Food. **Asking Questions' intro note** now allows 點解 (dim2 gaai2) "why" after the person as well as at the start, as its new lines have it. **Reviewed** in two rounds, 135 lines, A2 by ChatGPT, all approved by William: 23 lines changed. Record: `docs/review/2026-12-22-batch-p4-scope.md`, `-round-1-review.md`, `-round-2-review.md`, the setup script, both drafts, and 142 entries in the log. **Tools:** `inject.py` takes `order` and `notes`, `packets.py` takes `only`. Words 631 → 635; sentence IDs 550 → 553. **`AUDIO_CACHE` is `cantonese-audio-v17`** for the 50 regenerated clips. **The audio is William's step, before committing — one run, 58 clips:** 5 words, 3 new sentences, 16 rewritten sentences, 26 lesson-chat lines and the checkpoint's 8: `node tools/generate-audio.js --force=numbers-t1-s11,numbers-t1-s14,numbers-t1-s04,numbers-t1-s02,numbers-t1-s12,particles-t1-s07,particles-t1-s06,particles-t1-s04,phrases-t1-s07,phrases-t1-s04,questions-t1-s02,questions-t1-s03,verbs-t1-s09,yesno-t1-s09,yesno-t1-s02,yesno-t1-s08,topic-classifiers-r1-line03,topic-classifiers-r1-line04,topic-classifiers-r1-line05,topic-classifiers-r1-line06,topic-numbers-r1-line01,topic-numbers-r1-line03,topic-numbers-r1-line05,topic-numbers-r1-line06,topic-particles-r1-line05,topic-particles-r1-line08,topic-phrases-r1-line02,topic-phrases-r1-line04,topic-phrases-r1-line06,topic-pronouns-r1-line06,topic-questions-r1-line05,topic-questions-r1-line06,topic-questions-r1-line07,topic-questions-r1-line08,topic-tense-r1-line04,topic-tense-r1-line06,topic-tense-r1-line07,topic-yesno-r1-line01,topic-yesno-r1-line02,topic-yesno-r1-line04,topic-yesno-r1-line05,topic-yesno-r1-line06,beginner-s1`; then delete the 9 clips nothing plays now (`audio/` + `words/classifiers-010`, `convos/topic-phrases-r1-line07`, `convos/topic-phrases-r1-line08`, `convos/topic-pronouns-r1-line07`, `convos/topic-pronouns-r1-line08`, `convos/topic-yesno-r1-line07`, `convos/topic-yesno-r1-line08`, `convos/beginner-s1-line09`, `convos/beginner-s1-line10`, each `.mp3`); check after the push with `audio_release_check.py --base d7be3e0`, which will also list those nine deletions. **53 of 56 lessons meet the lesson rules; the 3 left are tier-2 rounds.** Checks: eleven of the twelve standing checks exit 0, with `content-report.js --check` and `build-char-jyutping.js --check`; `dup-css.js`, the twelfth, exits 1 on its four known duplicates, Check B structural 142, unchanged. Twelve lessons, their chats and the checkpoint chat were opened in a browser with no errors. |

### Notes worth carrying forward

- **What a comparison sets aside as noise needs its own look (2026-12-22).** `compare.py` drops a line's last particle and does not compare readings, so that chance differences don't count. Three odd endings — 梗係囉 (gang2 hai6 lo1), 咁貴喎 (gam3 gwai3 wo3), 快啲出嚟呀 (faai3 di1 ceot1 lai4 aa3) — and 嘩 (waa3) read as waa1 had passed batch 8 and later, in the lesson that teaches particles among others. In P4 both reviewers wrote all three endings differently, and the script reported agreement. **When a rule says "ignore this kind of difference", list what it ignored and read the list once**, above all where the ignored thing is the subject.

- **An agent started fresh is not proof of a blind one (2026-12-22).** The review's worth rests on pass A never having seen the draft. In P4's follow-up read, three of four agents said the authoring chat was in their context, and nothing had checked until they mentioned it. Whether the two main rounds were blind cannot now be shown. **When independence is what makes a result count, make each run state what it can see before it answers**, and record it.

- **Changing an example can make the rule beside it wrong (2026-12-22).** Asking Questions' intro note said "why" goes at the start; the review moved it after the person in both lines that use it, for good reason, and the note was then contradicted by its own lesson. No script reads a note against the lines. After rewriting lines, read the lesson's intro note once more. (`grep` for the old line finds quotations, not rules.)

- **An average over a lesson hides its worst line (2026-12-22).** The opening ramp held each lesson to a share of untaught words, and a chat could pass with a line that was seven parts new in eight, because its other lines were easy. The same measure counted a lesson's own phrases as untaught wherever the breakdown split them, so the lesson that teaches 我唔明 (ngo5 m4 ming4) was marked down for using it — 49% where the true figure was 15%. **When a number stands for a feeling — "too hard" — put a limit on the worst case as well as the average, and check what the number says about a case whose answer is already known.** Found because William asked whether the ramp was only a count.

- **A zero from a corpus can be a spelling (2026-12-22).** Searching HKCanCor for 唔記得 (m4 gei3 dak1) followed by 喇 (laa3) gave none against 25 with 咗 (zo2), which would have settled a line by itself; the corpus writes that 喇 (laa3) as 嚹 (laa3), and has it twice. It writes 畀 (bei2) and 搵 (wan2) its own way too. Before a zero counts as evidence, look at what the source does have in that place. The playbook's §4 lists the spellings met so far.

- **A retired feature's data left inside the checked set taxes every change to what it points at (2026-12-21).** Patterns/Drills left the app, but `patterns.json` stayed in `data/` with its checks in `validate.js`, which required each drill to match its word's characters and reading exactly. So every word a batch moved or corrected failed the validator until a drill nobody could see was edited by hand — three batches paid it, and the playbook priced "a drill update" into the bar for changing a word. When a feature goes, decide what its data is: live, archived outside the checked set, or deleted. "Dormant but validated" is the costly fourth option.

- **A lookup filled in the same loop that prints from it answers only for what came before (2026-12-18).** `--untaught` built its "where is this word taught" map path by path while printing each path's list, so the beginner list said "in no word list" for 畀 (bei2), 蚊 (man1) and 痛 (tung3), which the intermediate path teaches. Found only because v181 moved the measure into a function that walks every path first, and the regression diff showed three lines changed. Finish building a lookup before reading from it.

- **A content kind that lives in a second file gets missed by every tool written for the first (2026-12-18).** Checkpoint chats are lines like any chat's, but they sit in `path_convos.json`, and four batch scripts read only `data/topics/` — so a rebuilt checkpoint chat had no readings check, no packets and no audio check, and `build-char-jyutping.js` still reads no chat at all. When a tool walks "the content", list what it does not walk.

- **A comment that says nothing enforces a rule outlives the check that starts enforcing it (2026-12-18).** `sw.js` said nothing checked `TOPIC_KEYS` against the topic files; `content-report.js --check` had done so for releases. A wrong "nothing checks this" sends the next reader to cross-check by hand — or to trust a check that is not there, the worse case when the comment is the other way round.

- **A rule that holds every lesson to the same shape front-loads the difficulty (2026-12-18).** The tier-1 spec asked lesson 1 for what it asked lesson 40 — an 8-line natural chat with a hitch, words around the lesson word "simple" — and every line met it, yet the first lessons came out the hardest, because "simple" was judged by ear, not against what the learner had been taught. Nothing counted it until `--untaught`. Where a rule depends on the learner's position, measure against the position.

- **A substring match is only as safe as the names it runs over (2026-12-17).** `generate-audio.js --force` took any file whose path contained the scope, safe while no name sat inside another — until a release forced `food-t1-s05` and Meat & Seafood's `meatseafood-t1-s05` came with it. Nothing checked for it because the names had grown apart from the rule, not the rule from the code. It now matches whole name parts. Where a tool selects by name, match at name boundaries, and give a near-miss a test.

- **In a lesson that teaches pronouns, a purpose's own pronouns point both ways (2026-12-17).** "Say they're *your* friends" and "tell your listener they're *his* friends" were read with speaker and listener swapped — A2 wrote 你嘅 (nei5 ge3) for 我嘅 (ngo5 ge3), and both models wrote 佢嘅 (keoi5 ge3) where the line has 你嘅 (nei5 ge3). The line was right and the instruction was ambiguous. A purpose for a pronoun line has to name the owner plainly — "the friends are the listener's".

- **A set-aside list can hold a lesson word without anyone choosing it (2026-12-17).** `compare.py`'s final-particle list includes 嘅 (ge3), because it often ends a line — so in Me You & Them, where 嘅 (ge3) is the lesson, 呢個係我嘅 (ni1 go3 hai6 ngo5 ge3) and 呢個係我 (ni1 go3 hai6 ngo5) compared as equal, and a pass that had kept the draft read as differing. Batch 8's note was about particles in the Particles lesson; this is the same blind spot reached from a list built for another purpose. Read every set-aside list against the lesson's words before trusting the comparison.

- **A guard aimed at one kind of word moves the leak to the next kind (2026-12-08).** Batch 8 wrote every purpose from the Cantonese, so the small words a line leaves implied ("now", "but", "really") stayed out — on four lines they did, and neither model added them. Purpose-led agreements still came to 7 of 54 lines, the same share as batch 7: five were ordinary words the line's English has, each with a Cantonese word of its own that is not the line's — "worry" for 驚 (geng1) gave 擔心 (daam1 sam1), "take" for 坐 (co5) gave 搭 (daap3), "your son" for 阿仔 (aa3 zai2) gave 個仔 (go3 zai2). The rule underneath is one rule: say what the Cantonese says. Listing the words that broke it last time only fences that kind.

- **A matcher that sets small words aside is blind in the lesson that teaches them (2026-12-08).** `compare.py` drops a final particle before comparing, and the filler rule treats particles and 啲 (di1) as noise — sound for most lessons, and exactly wrong for Sentence Particles, where all ten words are particles. Batch 8 compared them by hand. Any normalisation that discards a category needs an exception for the lesson about that category.

- **A purpose written from the English carries what the Cantonese leaves unsaid (2026-12-07).** Batch 7 lost 11 agreements to its purposes, up from 9, after the reading list had been cleared. Nine of the eleven were words the line's own English has, which the list never shows because it lists only what the English lacks: "now" for a line whose 喇 (laa3) carries it, "but" where Cantonese just sets two clauses side by side, "at all" for 冇晒 (mou5 saai3), "can" where permission is implied. Both models wrote 而家 (ji4 gaa1), 不過 (bat1 gwo3), 一啲…都冇 (jat1 di1…dou1 mou5), 可以 (ho2 ji5). The fix of 2026-12-02 — a purpose says what its line says — holds; what it says must be read off the Cantonese, not the English translation of it.

- **A chat built to carry its words must carry them in the scene card (2026-12-02).** Batch 6's karaoke chat needed five lesson words; the draft added dancing and "my hobby" line by line, and pass C said both were there only to be there. The first rebuild added a film the same way and failed the same question. It passed once the film was in the card — a plan the learner already had, which the next line builds on. When a lesson word is short in a chat, change the scene, not a line.

- **A guard built from the symptom missed the cause (2026-11-30; corrected 2026-12-02).** Batches 3 and 4 lost agreements to purposes that "gave the wording away", so v176 added a watch-list of the English words involved; batch 5 raised no flag and lost 15 agreements anyway. At v176 this note blamed scene phrases. **That was wrong.** Read line by line, 22 of the 23 led agreements across batches 4 and 5 were the purpose saying *more than its line* — "already" for a line with no 已經 (ji5 ging1), "electric" for a line with plain 風扇 (fung1 sin3) — and the reviewers faithfully added it. The words on the list were symptoms; the cause was a detail the line did not carry. Before building a guard from a set of failures, read the failures one by one for what they share.

- **Identify a record by what names it, not by matching content that can change (2026-11-30).** Two defects of one shape in a day. The watch-list helper told existing sentences from new ones by matching the draft's text, so once the draft changed after injection it miscounted and reported false faults; it now takes existing sentences from the draft's own list of IDs. And `compare.py` read the A2 reply one record per line, so a reply with its line breaks lost — as ChatGPT's has twice — would have filed everything under the first ID; it now splits on the IDs and refuses a set that does not match. Where a key exists, read by the key and check the set of keys.

- **A purpose that names the word hands it to the reviewers (2026-11-28).** In batch 4, twelve of the agreements between passes A and A2 were led by a word in the line's purpose — "say you have *already* phoned" gave 已經 (ji5 ging1) twice, "suggest *mixing*" gave 溝 (kau1) and 撈 (lou1). Pass A writes from the purpose, so an adverb or verb in it that maps one-to-one onto a Cantonese word is not a hint, it is the answer, and the agreement that follows is one signal, not two. The settling rule caught every case; the cost is lost signal, not a wrong line. The playbook's step 4 already says this, and batch 3 lost ten agreements the same way — written guidance has not held, so BACKLOG proposes a scripted warning in `packets.py`.

- **A rule that rests on a measurement of the content expires when the content grows (2026-11-26).** DES-48 measured that no line read a number digit by digit, and built the fold on it. Two months later batch 3 added three such lines, and nothing noticed: the measurement was a sentence in a design decision, not an assertion anything ran. Found only because William was checking a different defect. `asr-replay-harness.js` §7 now rewrites every corpus line with a numeral in digits and checks it folds back, so a new line the fold cannot read fails the standing checks the day it is added. When code depends on a property of the data, put the property in a check that reads the data.

- **Two AI models agreeing is not stable from one run to the next (2026-11-26).** Batch 3 was reviewed twice by fresh sessions. Of the 14 lines the first round changed because two models made the same point, the second round's two passes both accepted the new wording on only 3, and on one they both went back to the original. On a small point in a line that was already acceptable, agreement is as much chance as judgement. Read a review's count of changed lines as noise unless the points are about meaning; the proposal to narrow the rule is in BACKLOG.

- **A derived summary must move with its source, and the check that says so must be read (2026-11-26).** Adding 兩 (loeng5) to Numbers left `topics_index.json` saying 11 words. `content-report.js --check` printed `index drift`, and the line went unread for a day because the release reminders around it were expected failures. When a check is expected to fail, read every failure line, not just the count.

- **A claim about the corpus needs a search, not a memory (2026-11-26).** The authoring session told William the two Home and Location lines were the only ones using 嘅 (ge3) for "my" and "your"; a search found about twenty, most of them right as they are. The convention went into the playbook narrowed to the pattern the evidence covers.

- **A new rule can be dead on arrival, and `dup-css.js` is what sees it (2026-11-26).** v172's `.recall-cue-zh` set a line-height that the shared Chinese-text group later in the file overrides for every Chinese class — so the declaration did nothing, and the screen looked right because the group's value was fine. Check A flagged it as a fifth duplicate before delivery. When adding a class for Chinese text, jyutping or English, check the shared typography groups first: they set face, weight and line-height, and a local value for any of the three is overridden.

- **An exercise can be passed without the skill it tests (2026-11-26).** Fill-the-Gap was retired, not fixed, because its options could be answered by length alone 91% of the time — the code was correct and the content was carefully written, and it still measured nothing. Before building any choose-the-answer exercise, try answering it with the dumbest strategy available (longest, shortest, the one that repeats a word from the question) and see what that scores.

- **A loose file carries no folder (2026-11-17).** v171 was four loose files with a caption saying three belonged in `docs/`; they were uploaded through GitHub's web page and landed in the root. Nothing broke, but `docs/STATUS.md` stayed at v170 while `sw.js` went to v171, which is exactly the disagreement the start-of-chat check treats as a stale repo. A zip keeps its paths; a loose file relies on a sentence being read. When any delivered file does not belong in the repo root, zip it, however few files there are.

- **A release step done by hand, nine times, was done eight times (2026-11-17).** v170's audio needed nine separate `--force` runs and one was missed; nothing failed, and the app simply played an old clip under a new sentence. The audio tool cannot notice — a clip that exists is, to it, a clip that is done. What caught it was a list: the release's expected clips, derived from the data, set against the files the commit changed. That comparison takes seconds and should follow every audio release. The cause is the nine commands; one command that takes a list would remove it (BACKLOG, Content).

- **Two AI passes that agree may only be repeating their prompt (2026-11-17).** In batch 2 both Claude and ChatGPT wrote 送到 (sung3 dou3) "delivered" where the draft had 到 (dou3) "arrived" — and the line description both were given said "delivered". The same happened with "right now", "just ahead" and "suggests". Two reviewers sharing one packet are independent as models and not as readers. Before counting an agreement as two signals, read what they were both handed. The playbook's step 4 and §4 now say so.

- **A lookup built by majority vote can be flipped by adding content (2026-11-17).** `data/char-jyutping.json` gives each character its most frequent reading. One new sentence with 樓梯 (lau4 tai1) took the lone character 樓 (lau2) over to lau4, and `jyutping-check.js` caught it only because someone had written an assertion for that exact character. The check passed all through authoring and failed at release, because the dictionary had not been rebuilt in between. Rebuild it and run the check when the draft is first injected. Any other character whose two readings are close in count can flip the same way, silently, if nothing asserts it.

- **A count quoted in prose was never run through the script that counts (2026-11-17).** Batch 2's review document gave two old chat lines as 13 and 10 characters; they are 11 and 9. The shape report counts Chinese characters only, and I had counted by eye with punctuation. Neither figure drove a decision, but both were stated as reasons. A number in a document should come from the tool that owns that measure.

- **A word list can be wrong in a way no content check sees (2026-11-13).** Six lesson words in Family and Animals were the written form, not the spoken one — 兒子 (ji4 zi2) where people say 仔 (zai2). Every check passed, because every check takes the word list as given and tests the sentences against it. It was found only when a reviewer was shown a sentence using the word. **The lesson rules measure whether words are used, never whether they are the right words**; that needs its own step, and CONTENT_PLAYBOOK.md does not have one yet.

- **Two reviewers agreeing that a word is "written-style" is a reason to ask, not to change (2026-11-13).** Across the word-list audit, a flag backed by two independent signals was right that a more everyday word exists 16 times in 18, and right that the app's word should go only 5 times in 18 — eleven were "both fine". A reading flagged the same way was right 6 times in 8, and one of the two misses had a dictionary on the reviewer's side. The native speaker's answer is the only thing that changed any word. **Follow-on, 2026-11-14:** with no native speaker to ask any more, the playbook has to act on signals alone, and these same numbers set its rule (CONTENT_PLAYBOOK.md §4) — two signals are enough to change *new* content, where a change is free and taking the alternative was right or harmless 16 times in 18 against 13 for keeping the draft; *existing* content needs three, because eleven of the 18 changes would have bought nothing and each costs a clip (and, until the drills were archived on 2026-12-21, a drill update).

- **A scan that reports nothing has not been shown to have looked (2026-11-11).** Counting past native corrections, a script walked every commit of `path_convos.json` and reported no changed lines. It had scanned nothing: the file keeps its conversations under a `convos` key and the script read the top level. The true figure was 41. Nothing flagged it — a zero looks like a clean result. The same session read `$?` after a pipe, which reports the last command in the pipe and not the script, and so showed exit 0 for a check that had failed. **Before believing an empty result, make the scan print how many things it examined; before believing an exit code, read it from the command itself.** `content-report.js`'s word matcher carries planted fixtures for this reason, as `jyutping-check.js` does.

- **The history is a poor record of why content changed (2026-11-11).** Across all 334 commits, 72 existing lines had their Chinese changed, and only 5 were a phrasing made more natural — the only one with a recorded reason is v157's, in the deploy table above. Corrections made in chat before a commit leave no trace at all. **A native correction should be logged with its before and after when it is made**; CONTENT.md §5.9 makes that part of the retrofit, because an AI reviewer cannot be tested without such a set.

- **Two deliveries with the same version number: the first one got deployed (v165).** A complete v165 zip replaced a partial one in the same chat; the partial one was committed, and nothing could tell them apart — same `CACHE_VERSION`, same STATUS header. The data matched, so every check passed and the gap showed only as missing docs and tools, found by diffing at the start of the next piece of work. **A delivery that supersedes an earlier one gets its own version number**, even if neither has shipped.

- **A rule written from one kind of note was wrong for the other (v166).** CONTENT.md §3 said a gloss goes inside the bracket — true of intro notes, 57 to 0, and false of sentence notes, which put it after in quotes, 393 to 5. It was written from the intro notes just fixed. **Measure a style rule across every place it will apply before writing it down.**

- **A line labelled as a record can be a derivation (v163).** "You said" reads as a transcript, but its jyutping was computed from the characters, and wrong wherever a reading depends on its word. The recogniser was right; the display was guessing. When a screen shows something "heard" or "measured", check which parts actually came from the source and which were filled in.

- **A list copied into every function that needs it misses the same item everywhere (v163).** Five copies of the speak punctuation set, none with ；. One copy would have been fixed once. When the same literal appears in several functions, it is one constant waiting to be made.

- **A check that confirms something is present will pass it in the wrong place (v162).** `jyutping-check.js` asserted every character had a reading and never looked at which came first, so 80 reversed notes passed. When a rule has an order in it, test the order as well.

- **A count from a search for one form undercounts the defect (v162).** The backlog's "36+" came from searching for bold jyutping; the real number, 80, came from searching for what every form has in common — a reading, then a bracket or comma, then a character. Search for that, not for one way of writing it. **It happened again at v165:** "16 jyutping-only phrases" was a search for italic jyutping; bold particles and bare characters took the real count to 28.

- **A filter that reads as "only cache successes" can exclude a whole class of
  success (v161).** `resp.status === 200` in `sw.js` was meant as "don't cache
  errors". But media is fetched by Range and answered 206, so it actually meant
  "never cache audio" — for every version since audio existed, with no symptom
  while online. STATUS even recorded that audio was cached "automatically, no
  dedicated code needed". **The test that would have caught it is one app
  restart offline.** When a rule filters on a status code, list what else
  succeeds with a different code.

- **A header you can't read is not a header you honour (v161).** The retry was
  proposed to wait for Azure's `Retry-After`. Cross-origin, the browser only
  exposes headers the server lists in `Access-Control-Expose-Headers`, and Azure
  doesn't list it, so the code would have read `null` every time and looked as
  though it worked. Caught because the test measured the actual wait.

- **A destructured parameter breaks every brace-matching lifter in `tools/` (v160).**
  The harnesses and probes lift a function by finding the first `{` after its
  name and matching braces. `renderSpeakLive(status, { idleText, … })` put that
  first `{` in the signature, so the lift ended half-way through it and the
  harness died with a syntax error rather than a test failure. Caught by
  `sentence-review-harness.js` on its first run. Fixed by taking a plain `opts`
  parameter and destructuring inside; no other function in the app has the
  shape. **Write functions the checks can lift**, or the checks quietly stop
  covering them.

- **A recorder that only stops when told needs teardown the browser listener never
  did (v160).** `goToDestination()` stopped the Learn sheet and the checkpoint
  review but not Chat or Translate. With Web Speech that was harmless — Chrome
  ends a session within seconds on its own. With a recorder that runs until
  Stop, the same gap would have recorded against a screen that was gone, and
  billed for it. `abandonSpeech()` now runs on navigation, BACK, the page being
  hidden and unload. **When a component's lifetime changes from self-ending to
  open-ended, audit every exit, not just the ones that already had cleanup.**

- **Real recordings are the calibration set, not a guessed threshold (v160).** The
  silence guard's numbers come from the eleven native-speaker clips the
  listening probe exported with audio (room floor ~0.0005 RMS; every clip held
  1.2 s or more above 0.008). Those clips are now a standing check's inputs.
  Keeping the audio in the probe export, which cost nothing, is what made that
  possible a day later.

- **A control that checks the verdict but not each signal lets a dead signal
  through (2026-11-03).** `tools/azure-pause-check.js` scored each attempt on two
  signals, the transcript and Azure's reported speech end, with pause 0 as the
  control. The control was required to come back COVERED, and it did — on the
  transcript. Its timing already disagreed, on every control, and nothing treated
  that as a broken signal: REST's `Offset` + `Duration` was about 2.5s whether
  the pause was 0 or 8 seconds, with the confidence identical to eight decimal
  places. **A signal that does not move with the variable you control is not
  measuring it.** Run every signal against the control and against a sweep of
  the variable before trusting any verdict built on it. Cost here was one
  INCONCLUSIVE read correctly from the raw export, which is the case for keeping
  raw responses in every export.

- **Probe output dropped in `tools/fixtures/` breaks a standing check
  (2026-11-03).** `asr-replay-harness.js` reads EVERY `.json` there as a recorded
  Web Speech trace, so the gate's results file crashed it (exit 1) — found before
  it was committed, after the instruction to commit it there had already been
  given. Probe evidence now goes in `tools/runs/`. A folder a standing check
  reads wholesale is an input to that check, not a place to keep things.

- **A probe's lifted function list goes stale as silently as a harness's
  (2026-11-03).** `tools/translate-reject-probe.html` lifts `fuzzyMatch()` but
  none of the seven things it has called since v144–v152, so it would throw on
  its first graded attempt — the same shape as `asr-replay-harness.js` failing to
  load from v144 to v148, below. Nothing runs a probe between uses, so nothing
  noticed. Before reusing any probe that lifts from `app.js`, load it once.

- **`continuous = true` does not survive a pause on Chrome for Android, and two
  probe comments say it does (2026-11-02).** `tools/asr-probe.html` says
  *"Continuous recognition does not stop by itself"* and `app.js` says *"keep
  listening until user stops"*. Our own tail-probe controls contradict both: the
  6000ms attempts ended themselves at 4.6s and 4.9s. Nobody noticed in August
  because every probe stopped sessions on a timer, so the natural end was never
  the thing being watched. **A setting in the code records what was asked for,
  not what the platform does.** The work this opened shipped at v160: with a
  speech key, the app now records until Stop and sends the clip to Azure.

- **A missing field interpolates as the string "undefined", which defeats a
  falsy guard (v159).** `speakItem()` returns early on `!id`, but the checkpoint
  row wrote `${m.id}` into an attribute after the field had been mapped away, so
  the guard received the truthy string `"undefined"` and fetched a file by that
  name. The symptom was a polite "Audio not generated" toast, which reads as a
  content gap rather than a code defect. When a template reads a field, check
  that every mapper on the way still carries it.

- **A shared renderer does not share behaviour (v158).** `renderQuizCore()` was
  extracted so three quizzes look alike, and it deliberately wires nothing, so
  everything a quiz *does* was copied per caller. The third caller got the
  markup and missed the auto-play. When a primitive is markup-only, list what its
  callers must each supply, and keep that list in one place.

- **The corpus can disagree with itself and no check will notice (v157).**
  人好多 (jan4 hou2 do1) and 好多人 (hou2 do1 jan4) both passed every check, six uses to
  one, until a native speaker heard the minority form. Naturalness is not
  checkable by script. When a phrasing is questioned, count the corpus's own uses
  of each form first; a lopsided count is evidence before anyone opens a dictionary.
  The same blind spot hides a Fill-the-Gap distractor that is a *better* reply than
  the answer (Modal Verbs, line 4, v157): CONTENT.md §3 rule 2 is only ever checked
  by a reader.

- **A stage's id is not its position (v156).** `beginner-s5` walks third. Ids
  are storage keys, so a reorder must never renumber them. Anything that says
  "stage 3" means a position and must read it from `learning_paths.json`.
- **No standing check exercises path order.** A reorder of the Beginner path left
  all twelve standing checks' output byte-identical, so an accidental reorder, or a
  `stages` and `lessons` pair left disagreeing, would also pass. The v156 move was
  verified with a throwaway script that lifts `buildPathSequence()` instead.
- **A `min-height` in a sum is a floor, not a term.** `--tabbar-h` was derived at
  v118 as `--tap-min` (44) + the 2px rule = 46px. But the tab's content — padding,
  a 19px icon, a gap and a label line — adds up to more than 44, so `min-height`
  never applied, and the bar measured 49px. Found at v155 by measuring the bar in
  a browser before changing its rule, rather than adding 1 to the token. Any
  layout token derived from a component should be measured from the built thing,
  and where the sum depends on a font's line box, pin the line-height so the sum
  is exact. `--bar-h` (52px) is derived the same way and has not been
  re-measured.
- **A doc edit delivered is not a doc edit committed.** The v154 close-out
  (STATUS, BACKLOG, IN_PROGRESS) was delivered as three files and never reached
  the repo; found when the v155 clone still said v154 was awaiting QA. It rides
  in the v155 commit. The start-of-chat version check compares `sw.js` against
  STATUS and would not catch this, since a docs-only change moves neither.
- **An asset that changes must change its URL — and not only for the service
  worker.** v153 replaced the icon PNGs under their old names. The page updated,
  the manifest's name reached the installed app, and the icon never did: Chrome
  on Android treats a manifest icon URL as immutable and won't re-fetch one it
  already has. The advice given at the time, that the icon would refresh within a
  day or two, was wrong for exactly this reason. v154 renamed the files. The same
  shape as the `sw.js` version bump, one layer further out, where no bump reaches.
  `tools/build-icons.html` now says so where the file names are set.
  **The rename was necessary and still not enough.** On the Pixel, after v154,
  `chrome://webapks` reported the update as *Succeeded* with the new name and
  colours, and the old icon stayed through a forced update and a phone restart.
  Only uninstalling and reinstalling delivered it. Progress survived the
  reinstall, because it lives in Chrome's storage for the site, not in the
  installed app. **Practical rule: once people have the app installed, assume a
  changed icon reaches new installs only.** Recorded 2026-09-23 from one device;
  a second Android device, or a later Chrome, may behave differently.
- **Four consumers of one mechanism, and one missing a guard.** Every speak
  surface calls `startSpeechRecognition()`; three stopped any audio still playing
  before opening the mic and Chat's `#mic-btn` did not. It was harmless while a
  learner's own line had no play button, and became a real bug the moment v154
  gave it one. When shared machinery has several call sites, check that each
  carries the guards the others do, rather than trusting the ones you're
  editing — the recurring form of the DES-47 lesson.
- **The styleguide's speak demos have never been styled.** Found at v154 while
  documenting `.speak-card-head`: the page has no `.speak-card`, `.mic-btn`,
  `.speak-result-*` or `.sr-*` rules, so the Say it back and checkpoint review
  demos render as plain text. A companion page can drift by never receiving a
  component's CSS, not only by holding an old copy of it. In BACKLOG.
- **A status line that contradicts its own tool's exit code.** IN_PROGRESS.md
  at v152 said *"Standing checks — twelve, all green"*. `dup-css.js` exits 1,
  and did at v152: its Check A gates on any same-selector duplicate, and four are
  known and waiting in BACKLOG as rule-splits. Found at v153 by running all twelve
  rather than trusting the line; the count is 4 before and after v153, so nothing
  regressed. **"Green" in a status line should mean exit 0**, and a check that is
  red by design until a known item lands should be recorded as *red, N known*,
  not rounded up. Otherwise the fifth duplicate arrives looking identical to the
  four already accepted.
- **Hand-copied values outside the stylesheet drift the same way the particle
  mirror did.** The status bar colour lived in `index.html` (`#1A1815`) and in
  `manifest.json` (`#1a1a2e`), neither matched the other or the oxblood header,
  and no check could see any of it because none of the three is a CSS variable.
  Same class as `SPEAK_FINAL_PARTICLES` (v129) and the same fix: read the literal
  out of each file and assert agreement. It is one more entry for the
  agreement-pairs item in BACKLOG.
- **An SVG comment may not contain a double hyphen.** The icon master's first
  draft named `--header-bg` inside its XML comment. XML forbids `--` in a comment,
  so the whole file failed to parse, and a browser reports that only as an image
  that won't load, with no error anywhere. Any SVG or XML file that describes CSS
  custom properties in a comment has this trap; write *the header-bg token*
  instead.
- **"That path is unreachable" is a measurement, not an intuition.** While
  scoping DES-57 the short-target branch of `fuzzyMatch()` was dismissed as
  theoretical, on the reasoning that every speak surface takes a sentence and
  sentences are longer than four characters. The first half was right and the
  second was never checked: **11 corpus conversation lines are under four Han
  characters**, including 唔該晒 (m4 goi1 saai3), 好彩 (hou2 coi2) and 多謝你
  (do1 ze6 nei5) — short, extremely common, and exactly the kind of line a
  learner repeats most. One of them was reported from use within a day. The cost
  was not just the defect but that a *decision* was taken on the strength of the
  assumption: the question of whether folding should apply to short targets was
  closed without being answered. **Where a branch is about to be ruled out, count
  the content that reaches it** — the count took under a minute and would have
  changed the answer.
- **A test built from the same wrong assumption as the code will always agree
  with it.** The DES-57 harness section at v150 asserted on isolated character
  pairs — `isSameSound('粥','竹')` — and passed. The bug it was written to
  prevent was that the code resolved readings per character instead of per
  string, so the test and the defect shared one premise and the test could only
  ever confirm it. Shipped green, reported from use the next day. **The guard is
  to write the test at the level the user experiences**, which for speech is a
  whole sentence, not a character pair — and where a pass could come from either
  the rule or some other mechanism, assert the rule directly. A second version of
  the same block then reported green on four-character targets because the edit
  allowance of 1 was absorbing the substitution, measuring the budget and calling
  it the rule; and a third had an off-by-one that compared 喇 with 喇. **Three
  faults in one test section is the finding, not three fixes** — the section now
  carries an explicit vacuousness guard for exactly that reason.
- **A standing check that fails to LOAD reports nothing, and from outside looks
  exactly like one nobody ran.** `asr-replay-harness.js` and
  `sentence-review-harness.js` both lift functions out of `app.js` by name into a
  `vm` sandbox. When `fuzzyMatch()` gained a call to `isForgivenParticleSwap()` at
  v144, neither harness lifted the new function, so both threw a `ReferenceError`
  on startup and **were dark for every release from v144 to v148** — including
  v148, whose whole subject was speech matching. Nothing noticed because nothing
  reads their exit codes; the checks are run by hand and a stack trace scrolls
  past like any other output. Found at v150 only because the same functions were
  being changed again. Two guards worth having: a runner that aggregates exit
  codes across all eleven checks, so a dead one is visible as a failure rather
  than as silence (BACKLOG.md), and the habit of reading a check's **pass lines**
  rather than its absence of failures. The lift-by-name pattern is the underlying
  fragility — it is what makes these harnesses able to test the shipped code
  rather than a copy of it, and the cost is that every new call inside a lifted
  function is a silent break waiting to happen.
- **Loosening one rule frees budget another rule was quietly consuming.**
  DES-57 made homophones cost zero edits. That was correct in itself, and it
  immediately broke something unrelated: `resolveHeard()` returned the first
  candidate that matched, and with the allowance no longer spent on a homophone
  substitution, a **truncated** accumulation came in under budget and won over a
  segment that held the full correct utterance. The learner would have been shown
  一家二係 (jat1 gaa1 ji6 hai6) in place of what they actually said, 一加二係三
  (jat1 gaa1 ji6 hai6 saam1). Both verdicts were "pass", so no test asserting pass
  rates would have seen it — `asr-replay-harness.js` caught it only because it
  asserts *which string is shown*, not just whether the attempt matched. **When a
  leniency rule is widened, the thing to re-examine is every other rule that was
  sized against the same budget**, not just the pass rate.
- **Check whether the corpus disagrees with itself before making the app
  tolerant of disagreement.** Two sightings were logged on the variant-fold watch
  list before anyone checked the obvious thing, and neither belonged there: 架
  (gaa3) was already covered by the particle set, and 畀 (bei2) was a corpus that
  spelled one word two ways (v148). **A fold would have "fixed" both** — the
  speak-back marks would have gone green and the underlying faults would have
  stayed, one of them a content inconsistency a learner meets directly. The shape
  to watch for: a tolerance mechanism is attractive precisely because it makes
  the symptom disappear without anyone having to find the cause, and the symptom
  disappearing is then read as evidence the cause was understood. Ask what the
  data says before asking what the matcher should forgive.
- **A rule that decides and a panel that reports must read from one place.**
  The sentence-final particle rule lived inside `fuzzyMatch()` and nowhere else,
  so `alignChars()` — which draws what the learner actually sees — had no idea a
  character had been forgiven and marked it red (DES-53, v144). Nothing was
  broken in the usual sense: the matcher was right, the alignment was right, and
  every standing check passed. **The defect existed only in the gap between
  them**, and it is the same gap DES-41 closed on the colour of a near-miss and
  the v140 play button closed on an overridden declaration. The shape: when a
  decision and its presentation are computed separately from the same inputs,
  they agree until one of them gains a special case. Look for it wherever a
  feature has a "does it pass" function and a "show them why" function.
- **A default carried across a provider migration is a decision nobody made.**
  The conversation casting shipped at v123 with the comment "the defaults below
  mirror the Google casting they replaced" — and mirroring is exactly what
  happened: the roles were ported rather than re-judged, and survived nineteen
  versions with the learner's own lines in the wrong voice and four scripted
  names contradicting the voice saying them (DES-51, v142). **The migration
  checked what it was worried about and nothing else.** v122's investigation was
  entirely phonetic — could the new provider say a bare syllabic nasal — so voice
  *quality* was tested exhaustively and voice *assignment* rode along untested.
  The shape to watch for: when a component is replaced, its configuration gets
  re-pointed rather than re-decided, and the parts that were never the reason for
  the migration are the parts that go unexamined. Any config comment that says it
  mirrors what came before is worth one deliberate pass.
- **The Gemini model trial ran on 2026-09-10 and the incumbent stays.**
  `gemini-2.5-flash-lite` remains the Translate model. Three arms, twelve
  corpus-derived inputs, blind, judged by a fluent speaker, against a rule fixed
  before the data existed: preferred on ≥8 of 12, zero meaning errors, median
  latency ≤2× the incumbent. **Nobody cleared it.** After crediting ties —
  identical output on five of twelve items, so a blind pick recorded position
  rather than preference — A scored 5, B (`gemini-3.5-flash-lite`) 7, C
  (`gemini-3.6-flash`) 7. **The most transferable finding is the convergence:**
  on short everyday sentences the three models produce the *same* text; they
  diverge only on longer or idiomatic ones. A model swap therefore buys nothing
  on the bulk of what Translate is asked for, which is worth knowing before
  anyone proposes one again.

- **Latency, not quality, closed the strongest arm.** `gemini-3.6-flash` had the
  best quality signal — zero meaning errors, joint top on preference — and a
  **median of 12,106ms against the incumbent's 1,956ms**, with one call at 45
  seconds. That is 6.2× against a 2× ceiling. It also returned unparseable JSON
  on one of twelve. Gemini 3.x models think by default and thinking is billed and
  timed as output, so **treat latency as a first-class criterion for any 3.x
  model on a screen where the learner waits**, not a footnote. Untested: whether
  `thinking_level: minimal` brings it into range.

- **A probe that uses a device capability must record which capability was
  actually present.** The judging page stamped `"voice": "no Chinese voice
  installed"` into its export — so every play button during that session read
  Cantonese text with a non-Chinese voice, and the `played` counts show it was
  used heavily, up to six times on one item. The preference data is contaminated
  to an unknown degree and **nothing but that stamp could have revealed it
  afterwards**. Generalise: any probe depending on an installed voice, a
  permission, a network condition or a device feature should name what it found,
  not assume what it needed.

- **`async function` defeats a naive source extractor.** The judging page lifts
  functions from `app.js` by locating `'function ' + name + '('`. For
  `speak()`, declared `async function speak(...)`, that starts the slice *after*
  the `async` keyword; the extracted body then throws on its first `await`. It
  would have surfaced only on the device, mid-session. Every extractor in
  `tools/` should step back over a preceding `async `.

- **A human disposition asked after the verdict is shown is not independent of
  it.** `tools/translate-reject-probe.html` displayed the match result and the
  heard text, then asked the operator whether to keep or discard the attempt.
  Every one of the five mismatches was discarded and none reached the
  denominator, so the run returned a clean 0% that measured nothing. The two
  judgements — *did I say it right* and *did the matcher accept it* — collapsed
  into one. **Any probe with a person in the loop must take the self-report
  before revealing anything**, and a result of exactly 0% or exactly 100% on a
  human-dispositioned probe should be read as a suspected design fault first and
  a finding second. See DES-50.

- **A character-range test is a content assumption, and CJK Extension A is where
  it fails.** `charsToJyutping()` tested `[\u4e00-\u9fff]`, which looks like
  "is this Chinese" and is not: several everyday Cantonese particles live in
  Extension A (U+3400–U+4DBF), the sentence-final one read gaa3 most of all. It
  had been dropped from every jyutping surface since those surfaces were built,
  and the failure was silent in both directions — no syllable printed, and no
  `jp-unknown` marker either, because the character never entered the loop.
  **This is the same shape as the v140 numeral defect**: a character the code
  does not recognise vanishes rather than announcing itself. Any future range
  test should be asserted against real content, not written from the block name.

- **A regex closing on the wrong bracket over-grabs silently.** The probe page
  lifted `ASR_PLACES` with a pattern ending `\};` — but it is an array, so the
  match ran on to the next object literal's end and swallowed unrelated
  declarations. It presented as an unrelated null reference several functions
  away. Extraction patterns must match the literal's own closing bracket, and a
  grab that returns far more text than the declaration is worth failing on.


- **A rule that duplicates a primitive is not harmless — it outranks the states
  below it.** The v140 play-button defect was `.bubble-row.right .bubble-play`
  restating `.btn-icon--brand`'s two declarations at higher specificity, so
  `.is-playing` could set a background but never the matching colour. Nothing
  looked wrong at rest, which is exactly why it survived: **the duplicate and the
  primitive agree until a state tries to override one of them.** Two things
  follow. Before adding a rule, check whether the element already carries a class
  that says the same thing (this is the *check whether a primitive already
  exists* rule arriving from the opposite direction — not an unused primitive,
  but a used one restated). And when a state rule appears not to apply, compare
  specificity against every rule touching the same property rather than reading
  the state rule alone. **The v125 comment asserting this bug class was retired
  was wrong for four releases**, and asserted it in the same file as the rule
  that kept it alive; a comment claiming a class of bug is closed should say
  which rules were counted.
- **`dead-css.js` cannot see this, and the overridden-declaration script still
  isn't built.** Reinstating the faulty rule as a mutation test passes every one
  of the ten standing checks. That backlog item now has a named cost rather than
  a hypothetical one: it would have caught the v140 defect at the point it was
  written.
- **A fold, a normalisation, or any repair applied before comparison must be
  applied before display too, or the two will disagree in front of the user.**
  DES-46's digit fold was scoped "for comparison only, never for display", and
  that scoping is what produced the v140 numeral defect: the breakdown grid
  compared against 十 (sap6) while the "You said" line above it printed `10`, and the
  jyutping under that printed neither. **The heard string reaches the screen
  through more than one path, and a repair applied to one of them creates a
  contradiction rather than a partial fix.** Both now route through
  `foldAsrNumerals()`, asserted by `jyutping-check.js` — and since v174 (DES-67)
  both pass it the target, which the same check asserts.
- **A silent skip is worse than a marked gap.** `charsToJyutping()` returns `''`
  for anything outside `[\u4e00-\u9fff]`, so digits produced no syllable *and* no
  `jp-unknown` marker — the DES-41 honesty rule never fired, because the
  character was skipped before the lookup rather than failing it. A filter placed
  ahead of a check quietly removes things from that check's scope. Worth asking of
  any guard clause: does this skip something the check below was meant to catch?

- **A defence written from what the markup looks like is not a defence.** Twelve
  local measures guarded nested controls before v139 — eight `stopPropagation()`
  calls and four `e.target.closest()` parent guards. A structural walk of the
  real markup found **four** actual nested pairs. Two thirds of the defences
  guarded nothing, and the ones that mattered were covered inconsistently: one
  parent guard listed three siblings and omitted the one control genuinely
  adjacent to it, which was safe only because that control had picked the other
  convention. This is *classify by declaration, not by shape* arriving in a third
  place, after the 69-vs-12 CSS miscount and the dead-CSS sweep that could not
  see JavaScript. **Measuring the nesting was itself two false starts**: by
  source proximity it reported 22 pairs, nearly all siblings a few lines apart;
  scoped globally rather than per function it invented a fifth pair from two
  render functions that happened to share a variable name. If a number is going
  to drive a decision, the first method that produces a number is rarely the one
  to trust.

- **Work that only runs because something else runs is invisible until you move
  it.** `attachEvents()` did three things that were not event binding at all:
  `paintDiamondRings()`, and two listen-mode auto-play blocks for the quiz and
  Word Review. They lived there for no reason except that it ran on every render.
  Deleting the function would have silently stopped all three — no error, no
  failing check, just prompts that never play and rings that never draw. They now
  have a named home in `afterRender()`. **Before removing a function that runs on
  a schedule, list what is riding along inside it**; the riders are never in its
  name.

- **A capability added to one surface is not added to the app.** DES-41 gave the
  "You said" line jyutping, and it was applied to the Learn speak sheet. Chat's
  conversation Speak mode renders the same line from its own code a thousand
  lines away, and kept showing bare characters through v133–v136 — the exact
  failure the feature existed to prevent, on the oldest of the three surfaces.
  Nothing tied them together, so nothing noticed. `tools/jyutping-check.js` now
  asserts at source level that every renderer emitting "You said" also emits a
  `speak-heard-jp` sub-line. **When a feature has more than one renderer, the
  count is the thing to assert** — not that it works where you just built it.

- **Inline spacing in a mockup has no home in the code.** MOCK-28 positioned the
  run progress bar with `style="margin-bottom:14px"` and the summary's "run
  more" with `margin-top:10px`. Both were lost in the build, because `.segs` and
  `.sr-skip` are bare primitives that carry no margins by design — the hub
  positions `.segs` with a `.cp-segs` modifier, and nothing did the equivalent
  here. The result shipped with the card flush against the progress bar. **When
  a mockup uses an inline margin, that is an unwritten modifier class**: either
  give it one before building (`.sr-segs`, `.cp-finish + .sr-skip`) or it will
  silently not exist. Worth a scan for `style="margin` in any mockup before
  calling its build done.

- **A probe can falsify the fix you were about to build.** Investigating a failed
  sentence, two implementation causes looked compelling on a code read: an
  instant `stop()` truncating the tail, and interim results being discarded at
  `onend`. Both were wrong. The 6000ms no-early-stop control failed just as
  often, and Chrome on Android emitted **no interim results at all** across 13
  attempts — the `interimResults = true` branch that has been in the code since
  Speak mode shipped does nothing on the only device that matters. Either fix
  would have been shipped with a plausible rationale, changed the shared
  recognition core used by three surfaces, and helped nothing. The instrument
  cost one file and one evening.
- **Split the sample by speaker before blaming the code.** The same 13 attempts,
  same phone, same session: the learner's 二 (ji6) came back as ji1 in 7 of 10
  attempts, the fluent speaker's as ji6 in 3 of 3. That contrast — not the
  transcripts alone — is what identified a real tone difference rather than a
  recogniser fault, and it is why only 1 of the 11 remaining failures was
  actually fixable in code. When a feature "does not work", check whether it
  fails for everyone before changing it.

- **A caveat you write down is a bug you have not measured yet.** DES-45
  recorded, in good faith, that a reshuffle "can place an item late in one cycle
  and early in the next — a mild near-repeat, mitigation not worth the
  complexity". The first run of `tools/sentence-pool-harness.js` showed the same
  sentence appearing **twice inside a single run of eight**, on 10 of 15 stages.
  The caveat was not wrong about the mechanism; it was wrong about the
  magnitude, because it was reasoned about rather than exercised. The pattern to
  carry: when a design note says "mild" or "rare" about something that was never
  actually run, treat that as an untested claim rather than an accepted cost —
  and write the assertion that would distinguish the two.
- **A harness that reads a constant it cannot see will pass while testing
  nothing.** The same harness's first run reported the boundary case as failing
  for the wrong reason: `const` declarations inside a `vm` context do not attach
  to the context object, so `SENT_REVIEW_RUN` read as `undefined`, the run
  length fell back to a default, and the cursor was set to `NaN` — meaning the
  boundary test never straddled a boundary at all. It now publishes the
  constants explicitly and **aborts** if they are not finite, rather than
  asserting against `undefined`. Any harness that pulls values out of another
  file should fail loudly when the extraction misses, because the default
  failure mode is a green test that exercises nothing.

- **A second source is how you find errors in the first one.** The corpus's
  jyutping had been hand-authored and never cross-checked against anything,
  because there was nothing to check it against. Layering a dictionary under it
  (DES-43) immediately surfaced 知 glossed as `ji1` instead of `zi1` in two
  files — an error that had been sitting in shipped content and, worse, would
  have silently won over the correct dictionary reading once layering existed.
  The generalisable bit is the **signature**: of 44 corpus/dictionary
  disagreements, 43 were legitimate Cantonese variation (32 tone-only, the
  colloquial raised tone; 11 literary/colloquial doublets like 聽 ting1/teng1),
  and the one real typo was the only case where **the rime and tone matched and
  only the initial differed**. That is not a pattern Cantonese variation
  produces, so it is a reliable typo detector, and `tools/jyutping-check.js`
  now runs it. When adding any second source of truth, ask what shape a
  disagreement takes when it is a real error versus when it is a legitimate
  difference — the two are usually distinguishable, and that distinction is
  worth encoding as a check rather than eyeballing once.

**Tone feedback from speech recognition was investigated to a stop and not
built.** 2026-08-22, across six probe builds (`tools/asr-probe.html`,
`tools/asr-testset.js`). This closes the second and last candidate path to tone
feedback; the pitch note below closes the first. Together they mean the direction
is shut with evidence behind it rather than shelved on a hunch, which is what
stops it being reopened every few months.

The premise under test was the one the *Speak mode: show what the recogniser
heard* backlog item rested on and which had never been checked: **a wrong tone
lands on a different real syllable, so the recogniser's own output is indirect
tone feedback.** Method was a corpus-derived test set — every prompt a real
syllable attested in the app's own content, 327 syllable bases, 139 of them in
two or more tones — with every item spoken twice, once correctly and once with a
*named* wrong tone, because a probe collecting only correct readings cannot
answer whether errors are detectable at all.

1. **Wrong tones are not detectable. 29% on sentences, 31% on multi-syllable
   words.** The recogniser snaps to the target regardless: 醫院 (ji1 jyun2) said
   as ji1 jyun5, 手臂 (sau2 bei3) as sau2 bei6, 大象 (daai6 zoeng6) as daai3
   zoeng6 all returned the correct word. Web Speech has no tone classifier — tone
   is one acoustic pattern among many inside a general speech-to-text model, so a
   wrong tone producing a different character was always a side effect rather
   than a measurement.
2. **Sentence context makes detection worse, not better.** The opposite of what
   was predicted going in. The language model repairs the tone error from
   context, so 我鍾意馬 (ngo5 zung1 ji3 maa5) said with maa2 still came back
   correct. Context helps *recognition* and therefore actively hides tone errors.
3. **`maxAlternatives` is ignored by Chrome on Android. 0 of 48 attempts returned
   more than one alternative.** The setting in `app.js` is dead, and the N-best
   list — the main lever reserved for buying leniency without losing detection —
   does not exist on the target device. Any future design assuming an N-best on
   Android is assuming something that is not there.
4. **Isolated single syllables return nothing at all. 22 of 24 attempts decoded
   nothing**, 19 of them with zero result events — the recogniser never accepted
   the audio. Not a tone problem: bare syllables are too short to clear Android's
   endpointer. This is the finding that scopes speak feedback to sentences, and
   it is kept as a documented negative rather than dropped.

> **Process note, and the expensive half of this.** Five of the six probe builds
> had a fault, and every one traced to a single omission: **the probe copied
> Speak mode's configuration without reading its handler.** `lang`, `continuous`,
> `interimResults` and `maxAlternatives` were taken from `startListening()`, and
> `normalizeChinese()` / `fuzzyMatch()` were lifted verbatim so the policy
> measured was the one that ships — all correct, none of it sufficient. Forty
> lines below the settings, `startListening()` carries three explicit rules for
> Chrome on Android's final-result delivery plus a `deduplicateRepeats()` safety
> net, each written because the app had already hit that behaviour. The probe
> reimplemented that handling from the specification, got it wrong, and burned
> three builds converging on what was already in the codebase.
>
> **The bug pattern itself is worth carrying: Android emits CUMULATIVE finals at
> successive indices.** Each final restates the whole utterance so far rather
> than adding only the new words, so joining them stutters. Speaking
> 我好攰，所以想早啲瞓 (ngo5 hou2 gui6, so2 ji5 soeng2 zou2 di1 fan3) produced three
> finals — the first three characters, then the first five, then the whole line —
> and joining them yielded a transcript carrying the opening twice and the middle
> twice, character-for-character what appeared on screen. Storing finals by index does *not* help, because the
> restatements arrive at different indices; the fix is to fold (replace when a
> final restates and extends, append only when genuinely new). Two wrong fixes in
> a row came from reasoning about what the spec says rather than what the device
> sends. **The generalised guards are now in `docs/PROBE_METHOD.md`** — read the
> shipped handler a probe mirrors, and instrument the raw event stream at the
> second consecutive fault rather than the fifth.
>
> **A second omission, of the same shape.** The display feature this probe was
> meant to justify was proposed as new work; it already existed.
> `renderSpeakBreakdown()` aligns heard against target by edit distance and shows,
> per syllable, whether it matched and which character came back instead, coloured
> by tone. The remaining work is extending it to sentence practice, not inventing
> it. Same failure as `.btn-icon` sitting unused for a whole phase.

**Tone feedback from pitch measurement was investigated to a stop and not built.**
2026-08-17, across four probe builds and a working three-way prototype. DES-37's
grading model is not wrong; it was validated on the wrong thing, and nothing built
on top of it survived contact with real recordings. Four findings, each of which
cost a build to learn:

1. **Pitch-only syllable segmentation does not work.** A pre-registered grid of
   seven runs over all 395 multi-syllable words, one setting moved at a time,
   with the bar stated in advance: the classes had to rank LONG ≥ SHORT ≥ NONE,
   because that ordering is a claim about consonants rather than a fitted one.
   **It held in zero of seven runs.** SHORT beat LONG in every single one — best
   case LONG 60.2% against SHORT 87.1%. The modelling error was conflating
   *voiceless* with *silent*: a stop closure is genuine silence, whereas frication
   is **loud**, sailing through an energy gate and offering YIN spurious
   periodicity. So b, d, g, z segment well and s, c, f, h do not, exactly
   backwards from the story about interval length. See `tools/segment-probe.html`.
2. **Comparing a learner against synthetic citation forms is systematically
   biased, and the bias is unfixable within that design.** The prototype reported
   all four syllables of 好耐冇見 (hou2 noi6 mou5 gin3) as *flatter than it should
   be*. Four independent judgements do not fail identically — and the cause was
   already written three notes below this one: fluent speakers do not produce
   citation forms on demand, and the exaggerated version is the measurable one.
   The TTS clips are fully-exaggerated citation forms, so **"you were flatter than
   that" is a permanent verdict** against any human speaking normally. If tone
   feedback is ever revisited, the reference has to be the learner's own
   calibrated range, not a synthesiser's.
3. **The verdict and the picture fail together, so the picture cannot be salvaged
   as a consolation prize.** A pitch value pinned at the top of the tracker's
   search range — 500 Hz, about 27 semitones above a 106 Hz voice — draws as a
   flat-topped rectangle, and the vertical axis then stretches to fit it,
   squashing the real pitch movement into roughly a quarter of the picture height.
   Add the fragmentation from unvoiced gaps and a curve overlay is not merely
   imprecise, it is unreadable.
4. **Four faults, one shape: a confident answer resting on data too thin to carry
   it.** A model contour of 23 usable frames against a microphone's 49 for the
   same word; a microphone take at 23% coverage judged as if complete; a plot that
   deleted the silences and joined the pitch either side, inventing cliffs across
   half the picture width; and a time-warp that absorbed a real two-semitone error
   down to one, because on a slope a vertical shift and a horizontal shift are the
   same thing. None was an arithmetic slip. Each was a reasonable-looking step
   encoding an assumption nobody had checked. **On phone-recorded speech, pitch is
   far less trustworthy than a tidy curve makes it look, and any feature built on
   it needs a reliability gate that withholds rather than guesses.**

> **Process note, and the more useful half of this.** Each of the four faults was
> found, fixed, and followed by a proposal to continue — the accumulating *pattern*
> was the actual finding and it took being asked to step back to see it. Two
> guards earned their place: **pre-registering the whole parameter grid and the
> pass/fail bar before running any of it**, which is what made "zero of seven"
> interpretable rather than an invitation to try an eighth setting; and **testing
> the judgement against synthetic inputs whose right answer is known by
> construction**, which caught two silent failures before they reached a device,
> both flattering the learner. Neither would have been reached by reading code.

**A negative result is worth a version number's worth of documentation.** Nothing
shipped from the 2026-08-17 session — no `sw.js` bump, no deploy row — but the
`tools/` diagnostics and the four findings above are the output, and they are the
reason the backlog line no longer reads as though this were straightforward. The
one reusable positive: **Azure returns per-character syllable times for zh-HK if
the reference text is sent with the characters spaced apart.** 朋友 (pang4 jau5)
comes back as one lumped span as written and as 朋 (pang4) then 友 (jau5) when
spaced; 請多關照 (cing2 do1 gwaan1 ziu3) goes from 2 of 4 syllables resolved to
4 of 4. Everything
else in the response is unusable for this — the `Phoneme` field is present and
**always empty** for zh-HK across 11 runs, and `AccuracyScore` returned 100 on a
microphone take peaking at 6%. See `tools/align-check.html`.

**Azure Pronunciation Assessment cannot score Cantonese tone.** Confirmed by
measurement, not inference: 詩 (si1), 試 (si3) and 事 (si6) all returned 100 on
accuracy, fluency, completeness and overall, with ErrorType "None", *including*
when the decoded text differed from the reference. The score only moves when a
consonant or vowel is wrong. This is structural rather than a bug — the assessment
scores phonemes, and tone is suprasegmental; Azure's tone-and-intonation dimension
is **prosody**, which is en-US only. zh-HK *is* in the supported-locale list, so
the locale is not the issue. A market search found no alternative: Speechace is
English-centric, and SpeechSuper returns a separate tone score — exactly the
architecture wanted — but supports Mandarin, not Cantonese. **Do not re-propose
Azure scoring for tone.** Two things from that investigation are still useful:
Azure's REST endpoint **is reachable from a browser origin** (CORS permits it, no
SDK or CDN dependency needed), and its response carries **per-word and
per-phoneme `Offset` and `Duration`** for zh-HK — the time alignment the sentence
surface will need.

**An HTTP 200 is not an outcome.** The Azure pronunciation probe posted WebM
audio to an endpoint that accepts only WAV/PCM and OGG/OPUS. It did not answer
400. It answered **200 with an empty recognition** — and the probe's own log
printed "SUCCESS" on the status code, so three sessions were spent debugging
transport that was never broken. Then the same probe reported "no scores" six
times over responses that contained a full set of them, because the REST API
returns scores *flat* on `NBest[0]` while the SDK nests them under a
`PronunciationAssessment` object, and the code was written against the SDK shape.
It then printed a confident recommendation to abandon REST for the SDK. **Judge
success on the payload, never the status code**, and where two API shapes exist,
accept either rather than assuming which one is in play. This is the same failure
as the stale clone: the concrete-looking artefact was the wrong one to trust.

**A reference set can be the noisy side of a comparison.** Tone measurement was
validated against a native speaker's recordings and scored 2/8 — read at first as
"the learner's tones are wrong". The opposite was true. The learner's careful
citation forms measured 8/8 on shape, 8/8 on band, with 15/15 tone pairs clearing
the noise floor; the native speaker's natural, relaxed productions came out
compressed at 5/8 on band with a tightest pair *below* the noise floor. Fluent
speakers do not produce citation forms on demand, and the exaggerated version is
the measurable one. **Before concluding a signal is bad, check whether the thing
it is being measured against is worse** — and prefer a reference averaged over
many exemplars to one recorded in a single session.

**Generated audio carries utterance-level prosody that is not part of the word.**
Building tone references from the 189 single-syllable clips produced *every* tone
sloping downward, including tone 2, which must rise. Each clip is a complete
utterance, so the synthesiser applies a phrase-final fall — about −1.75 st,
shared by all six tones and belonging to none of them. It has to be estimated from
the data and subtracted. Two settings also needed retuning from their live-mic
values: at the mic threshold only 91 of 189 clips yielded enough voiced frames and
tone 4 collapsed to a single exemplar. **Pre-generated audio is not neutral test
data** — it carries the choices of whatever produced it.

**Measuring for a design question found a data-corrupting bug.** The tier work
started as "where should the pills sit". Counting which path owns which tier —
to answer that question, not to look for defects — is what surfaced DES-30, a
handler that had been writing completion to the wrong lesson since tiers existed.
No standing check could have caught it: every file parsed, every class was used,
every token was declared. **The bug lived in the gap between two pieces of state
that were each individually valid** (`state.currentRound` said 2,
`state.fromPathTier` said 1) and only wrong together. Where two state fields must
agree, something should assert that they do — which is what `tier-harness.js` now
does for the premise underneath them.

**A design decision can rest on a fact about the data, and that fact can rot.**
The ladder is only correct while every (topic, tier) pair belongs to exactly one
path. Nothing in the app enforces that; it is a property of how the path files
happen to be authored. Authoring a topic into two paths would break the
cross-reference silently — it would name a path, just the wrong one. **When a
design rests on a data invariant, the invariant needs a check, not a comment.**

**Optimising for the current data is a trap when the roadmap contradicts it.**
Mockup 23 recommended a control tuned for "8 of 42 topics have a second tier",
which was true and about to stop being true. The redraw at three tiers changed
the answer outright — two of the three options wrapped and grew the header from
one row to two. **Ask what the data will look like after the next backlog item,
not what it looks like now**, before letting a count drive a layout.


**A control can render correctly and navigate wrongly, and a rendering check
cannot tell.** `tier-harness.js` was written at v121 to protect the tier ladder.
It lifted four functions by name, asserted the data premise, simulated a
three-tier topic — and passed throughout the seven versions the v128 defect was
live, because every function it held draws the ladder and none of them is what
the button calls. The check verified the picture, not the behaviour. **When a
control is worth a standing check, the check has to include what happens after
it is pressed**, which is what the harness now does by stubbing `render()` and
`pushNav()` and reading the resulting state.

**A rule that is right in one context is a defect when applied to both.** DES-30
— a tier change moves `activePath` to the destination — is correct and closed a
real data-corrupting bug. It was simply scoped too widely: it is a rule about
what happens *inside a path*, and v121 wrote it as a rule about tier changes.
The comment above `goToTier()` even stated the over-general premise in plain
words — *"because every tier belongs to a path, a tier change is always a path
change too"* — and it read as a justification rather than the error it was.

**A closed rollout is not a conformant app.** Every v121 fix was drift from a
decision that already existed — two from mockup 10, one from §1, one from §3.6 —
and none was caught by any of the seven standing checks, because **no check reads
the spec.** The checks verify internal consistency (no duplicate declarations, no
undeclared tokens, no dead classes); they cannot tell you that
`.page-header-title` uses the wrong one of two declared fonts, because both are
declared and both are used. The gap is structural, and the only thing that closed
it was looking at the running app beside the written rule.

**A token that is declared, used, and wrong is invisible to tooling.**
`--font-serif` on a Latin title is valid CSS, passes every check, and renders
without warning — Noto Serif TC has Latin glyphs, so the string never falls
through to the fallback that would have exposed the mistake. This is the *inverse*
of the `--font-cjk` bug recorded below: that one referenced an undeclared token
and fell back to a generic serif, which at least looked wrong. **The failure that
degrades gracefully is the one that survives four phases.** Where two tokens
could both plausibly apply, the rule needs to be written at the call site, not
just in the spec — which is why DES-26 is stated as a prohibition ("never a Latin
title") rather than an assignment.

**Progress can be reported twice, and one of the two will be wrong.** The stage
hairline and the stage stepper measured the same fact. At 40% nobody noticed; at
100% the hairline filled the full width and became a divider, which is how it was
first reported. A redundant indicator is not merely redundant — it has states its
sibling does not, and those states are unreviewed. Before adding a second view of
one quantity, check whether the first already answers it more precisely.


**Fixing the instance is not fixing the rule.** DES-33 established that a control
whose label names a destination must go there — and the first pass changed only
the screen the bug was reported on. Three more controls had the identical fault,
including one reading *"✓ Checkpoint complete — back to path"* that went to the
dashboard. They survived because each screen had grown its **own** back handler:
four handlers, three of them `history.back()`, no single place where the rule
could be stated. The fix was to collapse them into one `[data-up]` handler over a
named vocabulary. **When a decision is a rule rather than a fix, the next step is
to find every site the rule governs** — and if there is no single place to enforce
it, making one is part of the work.

**The test for a back control is the number of parents, not the wording.**
`history.back()` is correct wherever a screen has exactly one way in — the label
cannot lie if there is only one place to return to. It is wrong the moment a
second entry point exists. So the audit question is not "does this say Back?" but
"how many things set the state this screen renders from?" — which is answerable
by grep, and was: one setter for the checkpoint activity (safe), four entry points
for the path timeline (not).

**A modifier that never outranks its context is invisible, not weak.**
`.bubble--gap`, `.bubble--correct` and `.bubble--wrong` are one class (0,1,0) and
are emitted on bubbles that `.bubble-row.right .bubble` (0,2,0) already styles.
Their `background` and `border` therefore never applied, and the answered states
have been rendering in the plain user-bubble skin for as long as they have
existed. Nobody reported it because the result still *looked* deliberate. Two
things generalise. **A BEM-style `--modifier` is not automatically stronger than
the rule it modifies** — it is weaker than any two-class contextual selector, and
component CSS is full of those. And this was found only because the redesign
forced a re-read of every bubble state; **a defect that produces a plausible
result has no reporter**, so the only way it surfaces is a deliberate audit.

**Ask what an `!important` is protecting before deleting it.** The rule forcing
user-side jyutping to white looked like over-caution and was load-bearing: every
tone colour measured between 1.13:1 and 2.13:1 on the saturated fill. Deleting it
alone would have replaced *absent* tone information with *illegible* tone
information, which is worse. What made it removable was changing the ground, not
the rule. **The fix for a defensive override is usually upstream of it.**

**An availability check that reads a lazy-loaded cache is a clock, not a fact.**
`checkpointProgress()` asked "does this checkpoint have Words to offer" by
counting the words, which meant reading `store.topicCache` — populated
per-topic, on demand, after the first paint. So the same question returned
different answers depending on *when* it was asked, and the dashboard asked it at
the only moment the answer was wrong. The tell in the bug report was that tapping
HOME appeared to fix it: nothing was fixed, the cache had merely warmed in
between. **Before writing a predicate, ask what it reads and whether that thing
is loaded yet** — and prefer the reference data, which `init()` has by the first
paint, over anything lazy.

**Two rules can tie on specificity and split a component between them.** The
blank play button was not one rule losing; it was `background` resolving from one
rule and `color` from another, at identical 0,4,0 specificity, decided by source
order. Neither rule was wrong alone. This is the cross-rule duplicate problem in
BACKLOG.md wearing a different face — there the later declaration silently wins
and the earlier is dead; here **both win, on different properties, and produce a
state neither author intended.** When a state rule and a resting rule can tie,
give the state its own rule at higher specificity rather than relying on order.

**A backlog count taken from memory was out by a factor of six.** BACKLOG.md
recorded *"emoji still in speak mode — five sites"* for two phases. Measured at
v124 by scanning for pictographic codepoints in emitted strings: **33**, across
Translate, the checkpoint, both result screens, the sentence chips, the quiz
toggle and the conversation controls, with speak mode contributing eight. The
entry was not wrong about speak mode; it was written from the place the problem
had last been noticed, and it fixed the scope of the problem at the scope of that
observation. **A backlog item that names a count should say how the count was
derived**, or the next person plans against the anecdote. Same shape as the
`.speed-btn` and drawer retirements, both of which missed about a third of their
target for the same reason — and this is the third time.

**A provider can be missing a phoneme, and the app has no way to know.** Google's
Chirp3-HD `yue-HK` voice cannot produce a bare syllabic nasal — Cantonese has two
(m̩ and ŋ̍) and both came back with a vowel inserted, across 207 of 1,376 files.
Nothing in the pipeline could detect it: every request returned 200, every file
was valid MP3 of a plausible length, and every other Cantonese-specific character
was fine. **The only detector was a human ear**, and it took a year to be noticed.
Two things generalise. First, the *variation* was the diagnosis: the inserted
vowel changed with the neighbouring syllables, which is what distinguished an
acoustic model improvising from a dictionary returning the wrong word — a
deterministic error would have been identical every time. Second, when the
diagnosis pointed at a fix, the useful move was to **ask the API what exists**
rather than read the docs: `voices:list` showed `yue-HK` has only two families,
where the documentation had implied WaveNet and Neural2 were available. Google's
own pages contradicted each other twice during the investigation, on SSML support
and on Preview status.

**Building on a Preview-tier dependency is a decision, not a default.** `yue-HK`
entered Preview on Chirp3-HD in December 2025 and was still Preview eight months
later with no published GA date. Missing an entire phoneme class of the target
language is the kind of defect Preview status exists to warn about, and the
warning was there to be read before a single file was generated. Azure's `zh-HK`
Neural voices are GA and have been since 2021.

- **Checkpoint chrome is a wrapper class, not an argument.** `renderQuizCore` and
  `renderConversation` are reused by checkpoint activities; milestone treatment
  comes from `.quiz-ms` / `.cp-convo` on the wrapper. Do not reintroduce a colour
  parameter to make a variant.
- **Removing a `color` parameter can leave a live `${color}` behind.**
  `node --check` passes it — it is valid syntax and a runtime `ReferenceError`.
  This bit twice during phase 2 (`renderQuiz`, `renderRoundSelector`). Scan every
  function body after changing a signature.
- **A component tweak written against a primitive selector leaks everywhere.**
  `.track { margin-bottom }` was briefly applied globally before being scoped to
  `.quiz-progress`. Scope component adjustments; never edit a primitive for one
  screen's benefit.
- **Splicing a declaration into an existing rule can be silently overridden.**
  `.word-card` ended up with `border: var(--border)` early and the original
  `border: 2px solid;` later; the later won, resolving to `currentColor` and
  painting a near-black frame. Replace whole rules, and run the duplicate-
  declaration audit before shipping (see IN_PROGRESS.md for the snippet).
- **A "consistent treatment" block can silently disable a primitive.** A rule
  named *Circular play buttons — consistent treatment* declared `transition` for
  six controls. Sitting after the primitive layer, it overrode `.btn-icon`'s own
  transition entirely. Grouping rules by comment heading is not the same as
  owning the property — check where a shared block sits relative to what it
  duplicates.
- **A tap minimum declared in a base rule can be undone by a layout rule.**
  `.quiz-replay` set `min-height: var(--tap-min)` and a later "more breathing
  room" rule reset it to 36px; `.quiz-next` never declared one at all. Both are
  fixed. Audit for `min-height` under 44px on anything with `cursor` before
  assuming the token is being honoured.
- **A tap target built from padding is invisible to a check that reads
  `min-height`.** The stage stepper shipped at 42px — 20px node plus 11px padding
  each side — and the standing check reported clean because no `min-height` was
  declared. Declare `min-height: var(--tap-min)` explicitly even when padding
  would already reach it, so the check can see it. The stricter version of the
  check is in IN_PROGRESS.md.
- **The same rule can exist twice in one *file*, not just twice in one block.**
  `.cp-done .cp-card .path-step-title` was declared with the new muted colour and
  again forty lines later with the old jade, at equal specificity — so the later
  one won and the change would have appeared not to work. The duplicate-declaration
  check only looks inside a single rule. Grep for the selector, not just the block.
- **Components sit below primitives, so a component class beats a primitive
  modifier.** `.cont-next-node`'s brand tint silently overrode `.node--cp`'s
  milestone. This is the "don't edit a primitive for one screen" rule read in the
  other direction, and it is easier to trip: the component looks like the narrower,
  safer thing to write. See DES-17.
- **A post-render hook belongs where every render path passes.** `paintDiamondRings()`
  was first called at the end of `render()`, which has five separate exits — a ring
  on any screen reached by another exit would silently never paint. It now runs at
  the top of `attachEvents()`.
- **A mockup carries its own bugs; it is an argument, not an implementation.**
  Mockup 10's continuation card had the label and topic name as inline spans with a
  `margin-top` that could not apply, so they would have collapsed onto one line, and
  its mark button computed to a 39px tap target. Re-derive metrics when porting
  rather than transcribing.
- **Executing a render function catches what reading it does not.** Running the new
  path functions against the real `learning_paths.json` with stubs caught a
  reference to a `cp` variable that does not exist in that scope, a forward node
  numbering by whole-path instead of stage position, and the specificity collision
  above. `node --check` passed all three.
- **Classify by declaration, not by shape.** A first pass counted 69 rules as
  "card-like" because they declared background + border + radius. Measured
  strictly against `.card`'s four declarations, only 12 matched — the rest were
  buttons and pills. The reverse also bit: `.cp-optional` looked like a chip in
  CSS and is actually a full sentence, so it was pulled from the migration.
- **Tone colours stayed data.** The six `TONES` values are still applied
  per-syllable by `colorJyutping()` and are deliberately outside the token block.
  The only remaining `${...}` colour interpolations in `render.js` are these.
- **Four byte-identical alias tokens** sit in `:root`, none of them in
  DESIGN_SYSTEM §1.4: `--muted-light` = `--muted`, `--feedback-good-text` =
  `--jade`, `--jade-bright` = `--feedback-good`, and `--brand-text-dark` =
  `--brand-dark`. Retire all four. (`--header-icon` = `--header-text` is also
  identical but is deliberate and documented.)
- **A styleguide can drift *ahead* of the code, not just behind it.** The usual
  assumption is that `styleguide.html` lags. It also ran ahead: it documented the
  unbuilt docked bar and tab bar in full sections while the `.cont` continuation card
  — shipped in v109 — had no entry at all. A reader would have concluded the bar was
  built and the card wasn't. Every section now carries a built / not-built tag, and
  the check is *bidirectional*: does each built component have an entry, **and** does
  each entry describe something that exists?
- **A component can survive a whole convergence by not being on anyone's list.** The
  topic subtabs kept their pre-system treatment — three bordered boxes with a solid
  brand fill on the active one — through four phases. They had no §2 primitive entry,
  no styleguide section and no register row; the only trace anywhere was the words
  "active subtab" in §4's state table. Nothing was ever *wrong*, so nothing flagged.
  When auditing, enumerate from the **screen** as rendered, not from the docs, or the
  gaps in the docs are invisible to the audit. *Closed at v114 — the subtabs now have
  all three: a primitive, a styleguide section and a register row.*
- **A retirement pass driven by remembered names misses roughly a third of the
  target.** v117 retired the drawer and searched for the names it knew. The v120
  sweep — which enumerated every declared class and asked whether any emitter
  existed — found a further eight drawer- and Home-era remnants, including
  `.nav-subitem` and the `--ink-drawer` token, plus `.speed-row` / `.speed-label`,
  siblings of the `.speed-btn` pocket retired in that very deploy. Retire by
  sweep, not by recall — and note that grouped selectors hide the survivors: four
  of the remnants sat inside comma-separated rules whose other members were live,
  so deleting whole rules would have taken working code with them.
- **A sweep only covers the language it enumerates.** `dead-css.js` closed the
  recall problem for CSS and immediately created a blind spot: it reads declared
  classes, so **dead JavaScript is invisible to it**. The 2026-08-01 doc audit
  found two `state.speed` writers in `render.js` (~line 2066) with no emitter
  anywhere — a `getElementById('speed-' + s)` loop for the retired header speed
  control, and a `[data-drawer-speed]` handler for the retired drawer. They sit
  140 lines below a comment correctly stating the settings sheet is the sole
  writer of `state.speed`. **Three times** now the second half of a pocket has
  survived the first, and this one survived the sweep built to stop it happening.
  The equivalent check for JS is *handler binds to a selector nothing emits*;
  `dead-css.js` should grow that direction, or a sibling tool should. Logged in
  BACKLOG.md. *Built at v138 as `tools/wiring-check.js`, to exactly the
  approach this note specified.* **Two things are worth carrying from how that
  went.** First, the sibling found a **fourth** pocket this note did not: the
  `[data-cat-jump]` handler and the `cat-anchor-${cat.key}` ids, the two halves
  of a removed category-jump feature. So *four* times, not three — and the
  extra pair was invisible to the very audit that found the speed writers,
  because a doc audit reads what it thinks to look at while a check enumerates.
  Second, and less comfortable: **the two speed writers sat in BACKLOG.md for a
  month with a six-line fix attached.** Knowing about dead code is not the same
  as the code being gone, and a defect with a written fix that nobody executes
  is indistinguishable from an undiscovered one. If a finding is cheap enough
  to fix, fix it in the session that finds it rather than logging it.
- **Renaming a field that persists outside the app is a data migration, not a
  refactor.** `state.homeView` lived in `NAV_FIELDS`, so it was serialised into
  `history.state` — which survives a deploy. After the rename, entries written by
  the previous build still carried the old key, and `applyNavSnapshot()`'s
  `if (f in snap)` guard skips anything absent **without complaint**, so the field
  would have kept whatever the current screen left it with rather than erroring.
  The symptom would have been a back button that appears not to work, on a subset
  of users, only for entries created before they updated — nearly impossible to
  reproduce deliberately. **Before renaming any field, ask what has already
  written it to storage or history**, and migrate at the read boundary.
- **A dimension token copied from a mockup will not match the component built
  from it, and the error is silent.** `--tabbar-h` said 58px because that is what
  the mockup drew; the built bar computes to 46px — `--tap-min` plus a 2px rule.
  Four wrapper clearances used the wrong figure for a whole deploy and nothing
  looked wrong, because over-reserving scroll clearance is indistinguishable from
  generous spacing. Under-reserving would have been caught in QA immediately.
  **Derive dimension tokens from the built rule, not the drawing**, and re-check
  them when the component changes.
- **A rule can be sound and still describe a layout that never arrived.** §3.10
  hid the tab bar inside topics to avoid colliding with the docked action bar. The
  118px arithmetic was right and the reasoning was right — but the action bar was
  never built, so for four phases the rule governed a collision between one real
  element and one imaginary one. Nothing flagged it, because a rule about two
  unbuilt things is not *wrong* until you build the first one. When implementing a
  rule, check that **both** sides of it exist; a conditional whose other branch was
  never built is indistinguishable from a live one in prose.
- **Dead CSS pockets cluster, and the count keeps rising.** v117 retired five:
  `.bottom-nav` / `.nav-btn` / `.placeholder-screen`, `.speed-btn` / `.speed-btns`,
  and `.nav-sub` / `.nav-sub-item` / `.ns-badge` — the last found only because it
  was the sole remaining consumer of the `--drawer-*` tokens, i.e. found by
  following tokens rather than selectors. Two of the five had descendants under a
  stale comment heading that survived the parent's removal. **Grep for the parent,
  then grep for its descendants separately**, and check token consumers as well as
  class call sites.
- **A private demo class can quietly squat on a real component's name.**
  `styleguide.html` used `.nameplate` for a local page demo. When the app's own
  nameplate became a real component at v116, the name was already taken by
  something unrelated in the one document meant to describe the app's components —
  so a reader comparing the two would have found a match that meant nothing. Renamed
  to `.sg-plate`. Styleguide-local classes should carry the `sg-` prefix precisely
  so they cannot collide with names the design system may later want.
- **A styleguide section written in private vocabulary cannot be diffed against
  the code.** The Header section described the centred nameplate correctly for four
  phases while the app shipped it left-aligned — and the reason nothing caught it is
  that the section's demo used `.sg-header`, `.nameplate` and `.icon.left`, none of
  which exist in `styles.css`. There was no shared name to compare on, so the
  bidirectional check ("does each entry describe something that exists?") had nothing
  to bite on: the entry described a *design*, not a *component*. Every styleguide
  section should name the real classes, and the class line is the part to trust.
- **A document can drift against *itself*, and the prose is what travels.** The
  styleguide's Subtabs note said the edge carrying the 2px rule was the only
  difference between the subtabs and the tab bar. The CSS four lines below it had
  always said otherwise — `.tabs--top` flips the axis, gap, padding, icon size and
  type scale as well. The sentence, not the code, was copied into DESIGN_SYSTEM §2
  and from there into the phase 6 brief, so one wrong clause reached three documents
  while the correct version sat untouched in the same file. Drift is usually assumed
  to be *between* artefacts; check a doc against its own examples too, and prefer
  copying the code.
- **A register row can be wrong rather than missing, which is worse.** MOCK-11-bar's
  row described two separate decisions as one — mockup 11's *subtab* matrix and
  §3.10's *tab bar* matrix — and cited DES-12 for the wrong one. That mis-scoped
  phase 5 as blocked on a tab bar it never needed, and hid two genuinely unbuilt
  rows. A row that reads plausibly gets trusted; name which artefact a row means.
- **A later mockup can revise an earlier one silently.** Mockup 12 changed two rows of
  mockup 11's matrix — *Quiz · mid-question* from "hidden" to completion-only, and
  *Quiz · result* from "merged" to continuation-returns — and neither revision was
  recorded anywhere, so both read as built when neither was. When a mockup supersedes
  part of an earlier one, say which rows.
- **A mockup's stated rationale can expire while its conclusion stays right.** Mockup
  12 justified dropping the forward action mid-question by pointing at two competing
  *fills*. MOCK-10-cont later made the forward action a tint, so the fills no longer
  compete — but the exception is still correct, now on **label** ambiguity, which also
  makes the "Next question" relabel load-bearing rather than cosmetic. Re-derive the
  reason before deciding a decision has lapsed.
- **Expected-output checks decay; deltas don't.** Standing check 2's documented figure
  drifted from "around fourteen" padding-built targets to a real 15, and an ad-hoc
  rewrite of the snippet briefly reported 20. Run the check against
  `git show HEAD:styles.css` as well as the working copy and compare the two counts —
  the delta is what the rule ("the list should not grow") actually asserts.
- **Two tokens have no call sites** and are deliberately retained: `--sp-8`,
  which completes the spacing scale, and `--feedback-good`, whose `-tint` and
  `-text` siblings are in use. A scale with a gap is worse than a scale with an
  unused step. Re-measured 2026-08-01: `--bar-h` has 1 call site and `--tabbar-h`
  has 6, both acquired when the docked bar and tab bar were built at v118 and
  v117 — this note said four tokens for as long as it took those two to land,
  which is the shape of every other stale figure in these documents. `--edge-emph`
  has 4, `--measure-text` 1, `--jade-edge` 10, `--feedback-bad` 9.

## How this app is tested

**QA is organic and fix-forward.** The app is tested by being used, and defects
are fixed as they surface rather than hunted in scheduled sweeps. Adopted
2026-08-10, closing the *Full Stage 2 QA walkthrough* item that had sat in
BACKLOG.md since the design-system rollout ended at v120.

That item proposed one deliberate pass across topic Learn/Chat/Quiz, Word Review,
both conversation types, the speed settings and a checkpoint hub. It is closed as
**done in substance** — those screens have been walked in ordinary use, and every
defect found since v120 came from exactly that. It was never a claim that the
screens were untested; it was a claim that the testing had not been formalised,
and the formalising is what has now been dropped. Two things had also gone stale:
the label — no *Stage 1* or *Stage 2* is defined anywhere in the repo, the
numbering came from a chat that never reached the docs — and the screen list,
written at v120 and missing the Home dashboard, the path timeline, the standalone
context row and the tier ladder, all of which shipped after it.

**This is recorded rather than simply deleted** because a removed backlog item
leaves no trace, and the next reader to notice that no formal QA sweep has ever
run will propose one. It has been considered and declined. What carries the load
instead:

- **The twelve standing checks** (IN_PROGRESS.md; eleven exit 0, and `dup-css.js`
  exits 1 on four known duplicates), which cover what is mechanically
  checkable — CSS, navigation, storage migration, tier data and behaviour, and
  content coherence. `validate.js` gained an **agreement check** at v129 tying
  `SPEAK_FINAL_PARTICLES` in `app.js` to `particles.json` — the first of the
  agreement-pairs class in BACKLOG.md to be built, and the pattern the rest of
  that item should follow.
- **Change-scoped QA per deploy**, given as *screens that changed* and *screens
  sharing the changed code*, so each deploy is judged on its blast radius rather
  than the whole app.
- **A check written against each defect found in use**, which is what turns a
  one-off fix into cover. The v128 tier-ladder defect is the worked example.

The trade is deliberate and worth stating plainly: a defect on a screen that is
rarely opened will live longer here than under a scheduled sweep. That is
acceptable for a single-user study app and would not be for a paid product — so
**revisit this before any subscription launch**, not before.

## Deploy labelling

Future work is **not** given `sw.js` numbers in advance. A phase lists its deploys
ordinally (*phase 4 deploy 1, 2, 3*) with the reason they group; the absolute
version is assigned when a deploy is actually cut and recorded in the table above.
Adopted 2026-07-30 after phase 4 ran to five deploys against three planned, which
under the old scheme would have left stale numbers across four documents. The
forward numbers were never a safeguard — what carries the weight is the grouping
and its rationale, and the start-of-chat check needs only the *current* version,
which is still recorded in every doc header. *(This is a process convention, not a
design decision, so it is deliberately not in `DESIGN_DECISIONS.md`, whose scope is
UX and visual design. It may be worth a line in the project instructions.)*

## Architecture worth knowing
- Persistence routes through an async storage abstraction layer, built ahead of
  an eventual Supabase migration.
- Three credentials, none interchangeable: a **Gemini** key (Google AI
  Studio) for the Translate feature, entered on Translate's setup; **Azure AI
  Speech** (`SPEECH_KEY` + `SPEECH_REGION` environment variables) for TTS
  generation; and, from v160, an **Azure speech key entered in Settings**
  (storage area `speechKey`) for checking speech on the phone (DES-62). Since
  2026-11-03 the last two can be the same free (F0) Speech resource. The Azure key must
  never enter the repo — it is public, and git history keeps a key after the line
  is deleted. *Changed at v123: TTS generation was Google Cloud via `gcloud` CLI
  auth until then. `tools/generate-audio.js` keeps the Google backend behind
  `--provider=google` as the A/B reference, not as a fallback — for this corpus
  it produces known-defective audio.*
- **Audio has its own cache** (`AUDIO_CACHE` in `sw.js`, v161), kept across
  deploys, cache-first, stored whole on first play and sliced locally to answer
  Range requests. *Corrected at v161: this line said the generic handler cached
  audio automatically. It never did — `<audio>` gets 206 responses, which that
  handler skipped — so no clip had ever been available offline.*
- `renderTopicsScreen()` renders the Topics screen; `renderDashboard()` is Home.
  Renamed in v105, and `state.homeView` — the same trap, one layer down — was
  renamed to `state.topicsView` at v119. Both names dated from when Topics was the
  home screen. **`migrateNavSnapshot()` in `app.js` must stay** until pre-v119
  history is unreachable in practice: a browser tab can hold a history entry
  indefinitely, and without the mapping those entries restore a field that no
  longer exists.

## Known, deliberately unfixed
- **The cause of phase 4 is worth remembering: a decision that lives only in a
  mockup does not survive.** MOCK-06-C, MOCK-05-retreat and MOCK-07-Asoft were all
  settled against mockups 05–07 and none reached the code; the completed-checkpoint
  row was the visible symptom, showing three colours at once and a black `◆` the
  design never included. All are built as of v112. None of the three reached `styleguide.html`, so nothing flagged
  the drift, and a later chat re-opened a settled question as if it were new.
  `docs/DESIGN_DECISIONS.md` now exists for exactly this — every approved decision
  gets a row with a built/not-built column, so an unbuilt one is visible instead
  of silent. Writing it surfaced a fourth loss (**MOCK-13 offers two settings panel
  options and no document records which was chosen**) and phase 4 surfaced a fifth:
  mockup 10's continuation card, which had no register row, no styleguide entry and
  no line in the phase brief, so the brief retired the top action zone with nothing
  replacing the only in-topic route to "mark complete". That one was caught before
  shipping rather than after — the first time the register has paid for itself
  prospectively. *(The MOCK-13 half of that sentence was itself wrong, and is
  corrected in `DESIGN_DECISIONS.md` as of 2026-07-31: mockup 13's A and B are
  **drawer** panel variants offered only if the drawer is kept, not settings-sheet
  options, so no choice was ever lost. The settings sheet has no design at all —
  the mockup draws the cog and never the sheet. A row that reads plausibly gets
  trusted, including by the note warning about rows that read plausibly.)*
- **No control now declares `min-height` under `--tap-min`.** `.hamburger` and
  `.drawer-speed-btn` at 36px went with the drawer at v117; `.subtab-btn` at 42px
  went with the subtab rebuild at v114. What remains is two *declared-height*
  misses — `.path-complete-btn` at 28px and `.translate-dir-swap` at 38px — plus
  11 padding-built targets that no check can judge. Both in BACKLOG.md.
- `.cp-optional` is a full sentence styled as a green chip, carrying a 🔓 emoji.
  Green reads as *done* per §4 but the content is informational. Left alone in
  phase 3 rather than forced into `.tag`.
