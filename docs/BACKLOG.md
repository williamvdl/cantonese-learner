# BACKLOG — Tea House Cantonese Learner

*Everything not yet done, unsequenced. William's call on order. Move an item to
IN_PROGRESS.md when it's picked up; delete it from here once it's shipped and
folded into STATUS.md.*

Last updated: 2026-12-22 · sw.js at v183

## Product
- **Runtime Azure TTS for the Translate screen — gated on the A2 proxy.** Agreed
  in principle: the browser voice goes, and every listen surface plays Azure.
  Translate is the only surface still on `speechSynthesis`, because a translation
  has no stable ID and so no pre-generated file. `speakTranslateTarget()` in
  `app.js` exists solely so the swap is one function. **It cannot ship before the
  server-side proxy** — unlike the Gemini key, which is the learner's own, the
  Azure key would be ours, and an unmetered charge readable from devtools is not
  a risk worth taking for a nicer voice. Cost is not the obstacle: at $16 per 1M
  characters a twelve-character sentence is $0.00019, and the entire existing
  corpus (7,110 characters, measured) would cost 11 cents to regenerate. Cache by
  content hash when built, and check that against the service worker's catch-all
  GET caching.


- **Secure the Jyut name before any public launch.** Named at v153 (DES-58).
  Three follow-ups, none blocking the app today: register `jyut.app`, which was
  unregistered on 2026-09-23; check App Store and Play Store name availability
  when a native or store listing is on the table, since store names must be
  unique; and take trademark advice before a paid launch. **One genuine risk to
  raise there:** *Jyut* is the jyutping reading of the language's own name, and an
  examiner may treat a language name as descriptive of teaching that language, the
  way a mark for *Français* on French lessons would struggle. A composite mark,
  the 粵 (jyut6) icon with the wordmark, is likely easier to register than the bare
  word. Not legal advice; a question for whoever files it.
- **Treat the app icon as fixed once the app is public.** At v154 a changed icon
  did not reach an installed app on Android even with renamed files and a
  successful update; only a reinstall delivered it (STATUS § Notes worth
  carrying forward). Any further change to the icon should happen before anyone
  else installs Jyut, or be accepted as reaching new installs only.

- **Style the rest of the styleguide's speak demos, and its Settings demo.**
  Found at v154; **narrowed at v160**, when the speak card's own rules
  (`.speak-card`, `.mic-btn` and its states, `.speak-status`, `.speak-heard`,
  `.speak-result-*`, `.speak-actions`) were copied into
  `docs/design/styleguide.html` for the record-then-check demos. Still missing:
  `.speak-breakdown` and the `.sr-*` rules, so the breakdown grids and the
  checkpoint review's own parts render unstyled, and the v154 replay row
  (`.speak-card-head`) still has no demo. **Also found at v160:** the Settings
  demo's `.set-row`, `.seg` and `.seg-btn` rules on that page are stale (the row
  is laid out as a flex line and the segmented buttons are unstyled), unlike the
  app's. Copy the current rules from `styles.css`. Invisible in the app.

## Content

- **Quarter past and quarter to (raised 2026-12-21, P2).** When & How Long teaches o'clock and half past — 三點 (saam1 dim2), 三點半 (saam1 dim2 bun3) — and no lesson goes further. Hong Kong speech tells quarters in five-minute marks, 字 (zi6): 三點三 (saam1 dim2 saam1) "3:15", three marks past three, and 三點九 (saam1 dim2 gau2) "3:45"; 一個骨 (jat1 go3 gwat1) "a quarter" is the other form. Every character but 骨 (gwat1) is taught by then, so a tier-2 round of When & How Long could teach it with sentences and a note. Left out of tier 1 (William, 2026-12-21): counting in marks is its own idea and needs its own practice.

- **The opening ramp, stages 1–3** (2026-12-18, widened 2026-12-22) — in progress;
  the plan and its decisions are in IN_PROGRESS. Measured with `content-report.js
  --ramp`, and enforced by `--check`; the rule is the tier-1 spec's §4.10 and §5.11.
- **Watch three people with no Cantonese do lessons 1 and 2, before launch**
  (2026-12-22, from pressure-testing the ramp). No rule measures whether a beginner
  feels they can do it; this does. Worth writing down first what would count as a
  pass — for example, each finishes both lessons, can say three things unaided, and
  wants to open lesson 3. After P4, so they meet the finished lessons.
- **Shorter notes for the rest of the path** (2026-12-22) — optional. Stages 1 and 2
  are held to about 20 English words a note from P4 (tier-1 spec §6.4). After them,
  62 of 292 sentence notes run longer; trim each lesson's when it is next open.
- **The rest of the new beginner path** — `docs/PROPOSAL-beginner-path.md`, all
  decided 2026-12-18; next in IN_PROGRESS. P1 shipped at v181 (Greetings as
  lesson 1, Everyday Verbs, Little Words, the Talking About Time stage), P2 at
  v182 (When & How Long, Days & Dates, the stage's checkpoint chat), P3 at v183
  (More Everyday Verbs, the Saying More checkpoint chat). Still to come: P4, the
  ramp retrofit of everything on `RAMP_PENDING`.
- **Two common verbs no lesson teaches** (found 2026-12-22, P3). **試 (si3) "try"**
  gave up its place in More Everyday Verbs to 畀 (bei2) "give" (William): no beginner
  lesson after it uses 試 (si3) on its own, though Numbers and Sentence Particles do
  before it, and two tier-2 lessons do. **知 (zi1) "know"** has 584 uses in the
  spoken corpus, more than most words the app teaches; the app uses it in six
  lines, 唔知 (m4 zi1) "don't know" among them. Either could join a lesson at its
  next retrofit, or a tier-2 round.
- **Intro notes for Everyday Verbs and Little Words** (found at the v181
  release) — optional: 18 lessons have none, Greetings among them, but the other
  grammar lessons all do, and Little Words especially is a lesson about where
  words go. Unreviewed text, so it goes through the playbook like any line.
- **`build-char-jyutping.js` reads no chat lines** (found at v181). A character
  used only in a chat has no reading in the lookup, so a mis-heard one prints
  without jyutping on the "You said" line — honestly, as the builder intends,
  but avoidably. Since v181 that includes 原來 (jyun4 loi4), in the Little
  Words chat. Reading topic chats and checkpoint chats too would close it; the
  default reading of a character could shift by majority, so diff the rebuild.
- **Lessons missing their own key word** (proposal §2C) — fold into each
  lesson's next retrofit: Clothing has no 著 (zoek3) "wear", used 7 times in its
  own lines; Classifiers no 間 (gaan1), used in 13 lines across the path; Money
  tier 1 no 蚊 (man1) "dollar"; Directions and Transport no 到 (dou3) "arrive".
  唔該 (m4 goi1) is already taught in Greetings and Yes/No & Politeness (the
  proposal said lesson 11, corrected at P1 scoping); its third copy, in Modal
  Verbs, can go at that lesson's retrofit. 冇問題
  (mou5 man6 tai4) and 唔好意思 (m4 hou2 ji3 si1) belong in Greetings or Useful
  Phrases.

- **One audit question was not answered:** 爽約 (song2 joek3) against 放飛機 (fong3 fei1 gei1), "cancel on someone", in Friends.
- **Before launch, revisit the decision to ship without a native-speaker review.** Decided 2026-11-14: no native review step, because nobody can staff one. Right while William is the only user. CONTENT_PLAYBOOK.md §7 lists the triggers for reopening it — lines that sound off turning up in use, or selling to people who will not report them — and the cheapest form of it: a fluent speaker listening to ten new lines in the app, which needs no reading.



- **Purposes: write step 4's rule as "say what the Cantonese says", for content words too** (batch 7 review §6, batch 8 review §6). Batch 7: nine of eleven led agreements were small words the line's English has and its Cantonese leaves implied — "now", "but", "can", "at all". Batch 8 trialled writing purposes from the Cantonese: on four lines the implied word stayed out and neither model added it, and none of its seven led agreements was such a word. But five were content words with a Cantonese word of their own that is not the line's: "worry" (擔心 (daam1 sam1) for 驚 (geng1)), "take" (搭 (daap3) for 坐 (co5)), "your son" (個仔 (go3 zai2) for 阿仔 (aa3 zai2)), "coming out" and a scene card's "out". Proposal: (1) step 4 says it in one rule — where a line's word is not the English word's ordinary translation, describe what the line does ("she reassures you", "ask after the boy"); (2) `verify.py --purposes` also lists now, but, can, at all, also, already and really wherever a purpose uses them, the trial's list. **Trialled in batches 8b and 9 (review §6): 4 led agreements in 87 lines, from 13%.** Where used, it held — both thanks lines drew 唔該晒 (m4 goi1 saai3) first from both models. Two additions for the rule: the description itself must not use a content word with a Cantonese word of its own ("thanks you for *helping*" gave 幫手 (bong1 sau2)); and in a pronoun lesson a purpose names the owner plainly, since "your" and "his" were read with speaker and listener swapped. **P3: 3 led in 30 lines** (review §5), one from a new cause — "just", a watch-list word, was swapped for "a moment ago", which is 頭先 (tau4 sin1). A synonym can name a different Cantonese word; "a moment ago" joined the watch-list.
- **`compare.py`: keep a lesson's own words out of the set-aside** (batch 8 review §6). It drops a final particle before matching, and the filler rule marks particles and 啲 (di1) as filler — but in Sentence Particles all ten words are particles, Asking Questions teaches 嗎 (maa3) and 呢 (ne1), and Comparisons teaches 啲 (di1). Batch 8 compared them by hand. Proposal: for each lesson, take its word list out of `FINAL_PARTICLES` and the filler list before comparing its lines. **Batches 8b and 9 add two cases:** `FINAL_PARTICLES` holds 嘅 (ge3), the lesson in Me You & Them, so 呢個係我嘅 (ni1 go3 hai6 ngo5 ge3) and 呢個係我 (ni1 go3 hai6 ngo5) compared equal; and the filler list holds 唔該 (m4 goi1), a Modals word. Read by hand, three outcomes changed.
- **The A2 prompt: ask for every id, chat lines included** (batch 8b/9 review §6). Since v180 the prompt asks for plain lines in a code block, which fixed batch 8's table losses; but batch 9's half 2 skipped a whole chat, eight lines, recovered by a follow-up. One sentence in `packets.py`'s format section. Until then, the line count before comparing catches it.
- **`verify.py` should skip Latin words** when it counts syllables against characters (COUNT) and compares breakdown text (BD-TEXT): WiFi in batch 7 and party in batch 6 showed as faults on correct lines.
- **程式 (cing4 sik1) "app" in Technology** drew two signals in batch 7 that Hong Kong just says "app" (pass B, A2) — not enough to change a lesson word. Worth a look in the next word-list pass.
- **One word, two spellings: the verb suffix "have a go / a bit"** (found 2026-12-17, batch 8b/9 review §5). It is 吓 (haa5) in some lessons — 試吓 (si3 haa5) 8 times, 睇吓 (tai2 haa5) 4, 傾吓 (king1 haa5) 4 — and 下 (haa5) in others — 介紹下 (gaai3 siu6 haa5) 6, 計劃下 (gai3 waak6 haa5) 4, 試下 (si3 haa5) 4. CONTENT.md §3's rule is one word, one spelling, so a learner sees 試吓 and 試下 as different words, and Say it back may mark one of them wrong, as it did 俾 (bei2) before v148. Pick one, standardise as v148 did for 畀 (bei2), and exclude any note that names the variant. Each changed line keeps its audio (same sound).
- **Optional: say in Me You & Them that 我朋友 (ngo5 pang4 jau5) is as common as 我嘅朋友 (ngo5 ge3 pang4 jau5)** (batch 8b/9 review §5). The lesson teaches 嘅 (ge3); both models wrote either form. One note on sentence 2, no audio.
- **Put the house list into a scripted check.** CONTENT_PLAYBOOK.md §5 holds every word, reading and phrase a native speaker has ruled on — eleven never-use entries so far. Today the author checks a draft against it by eye. A check in `content-report.js` that fails on a never-use entry would let a past finding protect a future lesson without anyone remembering it. Small. *Replaces the review-log scoring script, dropped with the native review: the log (`docs/review/review-log.jsonl`) stays as a record, but there are no native marks to score it against.*
- **Two lines fit the classifier convention for "my" and "your" but still use 嘅 (ge3)** (CONTENT_PLAYBOOK.md §5, set 2026-11-26) — Tech sentence 1 took 我部電話 (ngo5 bou6 din6 waa2) in batch 7: checkpoint conversation `beginner-s8`, 多謝！我嘅手錶又喺邊度？ (do1 ze6! ngo5 ge3 sau2 biu1 jau6 hai2 bin1 dou6?) — 我隻手錶 (ngo5 zek3 sau2 biu1); and Restaurant tier 2's chat, 我哋嘅點心好好食，好多人鍾意。 (ngo5 dei6 ge3 dim2 sam1 hou2 hou2 sik6, hou2 do1 jan4 zung1 ji3.) — 我哋啲點心 (ngo5 dei6 di1 dim2 sam1). Each is one clip, whenever. The rest of the corpus's 嘅 (ge3) lines are relationships, abstract nouns or "mine" with no noun, where 嘅 (ge3) is right.
- **Say it back cannot match a spoken short number (batch 6, 2026-12-02).** 一百五 (jat1 baak3 ng5) is how people say 150, and 百二 (baak3 ji6) 120; if the recogniser writes "150", `foldAsrNumerals()` reads it as 一百五十 (jat1 baak3 ng5 sap6) and the line fails, so a learner saying it right is marked wrong. Batch 6's taxi lines use the full forms until this is fixed (William, 2026-12-02); pass C wanted the short ones. The fix: let the fold accept a target's short form for the same value — and `asr-replay-harness.js` §7's corpus sweep, which turns a line's numerals into digits, has to learn the short form too: it read 一百五 (jat1 baak3 ng5) as 105. Then shorten Money chat 1 and 8.
- **Body Parts chat line 2 has a bare noun where the classifier convention would put one**: 唔係，我腳好痛呀。 (m4 hai6, ngo5 goek3 hou2 tung3 aa3.), the same shape Body Parts sentence 5 was changed away from at v170. The convention (CONTENT_PLAYBOOK.md §5, set 2026-11-26) is about "my" and "your" before a noun; whether 我腳 (ngo5 goek3) should be 我隻腳 (ngo5 zek3 goek3) is a call for the next Body Parts touch. One clip.
- **Score the second-model pass against answers we already have.** Pass A2 is on trial (CONTENT_PLAYBOOK.md §3): batch 2 showed ChatGPT disagrees with the draft more than Claude does, not that it is right more often. The 32-question spoken-word check and the 28-line sheet both have a native speaker's answers. Giving the second model the same questions would show whether it lands on her answers more often than Claude did — the one cheap measurement available. By hand, no build. Set the pass mark before the answers come back (`docs/PROBE_METHOD.md`).
- **Automate pass A2 only if it earns it.** Today William pastes a file into another AI's chat app, about two minutes a batch. A script would need an API key on his PC; the Gemini key in use is the Translate feature's, and reusing it would be a deliberate choice. Not worth building before the pass has shown its worth over a few batches.
- **Try ChatGPT's "think deeper" once on tier-2 content.** On batch 4 (tier 1) a second A2 run with it on matched pass A no better than the standard run (19 of 51 either way), ran longer and more written, and swung three outcomes — so tier-1 A2 stays one standard run. Longer, richer lines are what tier 2 wants, so it may suit there; one trial run on the first tier-2 batch, compared the same way.
- **Write an Advanced (tier 3) content spec** before any Advanced content is authored. The playbook serves every tier, but only tiers 1 and 2 have a spec to hold a lesson to.

- **Build the scene-setting field.** CONTENT_SPEC_TIER1.md §5.10, approved 2026-11-12: each chat declares its setting (home and family, everyday life, travel, work), and `content-report.js` reports the mix. Needs a field in the topic data; until then the setting lives on the scene card.
- **A rewritten sentence keeps its ID, so saved progress follows it onto a different sentence.** Precedent from v69 and v81, and the retrofit will do it many times. Decide whether that is acceptable or whether progress should reset for a rewritten sentence — an app change if so. CONTENT_SPEC_TIER1.md §10.
- **Retrofit the last three lessons to the lesson rules: the tier-2 rounds of `feelings`, `greetings` and `numbers`** — 5 sentences and 4 words, plus audio, held to CONTENT_SPEC_TIER2.md. Every tier-1 lesson meets the rules and the tier-1 spec since v180 (batches 1 to 9: v169, v170, v173, v175–v180). Approved 2026-11-11; quality-first approach decided 2026-11-12. List from `node tools/content-report.js --worklist`.
- **`feelings` and `greetings` tier 2 are one sentence short each**, since the tier-2 minimum became 8. Small, and independent of the tier-1 work: one sentence and its audio apiece.
- **The content playbook — what is left of the original proposal.** `docs/PROPOSAL-content-playbook.md` was the plan; `CONTENT_PLAYBOOK.md` §8 is the current list of what exists. Built and run: the four lesson rules, the tier-1 shape report, both specs, the three AI review passes, the word-list check. Dropped: the curriculum vocabulary index, and the calibration of the AI reviewer against native marks. A second model on pass A is in use by hand, on trial. Still open: the house list as a script, an Advanced spec, and scoring the second model.


- **Attractions' intro note: spoken phrase or sign wording?** 唔可以拍照 (m4 ho2 ji5 paak3 ziu3) vs 請勿拍照 (cing2 mat6 paak3 ziu3). Detail in CONTENT.md §4 *Open*.
- **14 topic intro notes carry more than one `<strong>`**, against CONTENT.md's "`<strong>` reserved for the single key term" (Tense has 8; Money 4; most have 3). Untouched at v162, which kept each note's emphasis count. Pick one term per note, or relax the rule to match the notes — William's call.
- **Optional wording tweak: 你識唔識炒飯？ (nei5 sik1 m4 sik1 caau2 faan6?).** Its
  English, *Can you make fried rice?*, is correct. *Do you know how to make fried
  rice?* would reinforce its own note, which contrasts 識 (sik1), a learned skill,
  with 可以 (ho2 ji5), permission. William's call; not yet decided.
- **Watch: the first food lesson is now 18th on the Beginner path** (v183; 11th before v156, 14th after it), behind the four new lessons. Two of those are everyday verbs, 食 (sik6) and 飲 (jam2) among them, so the run before it is less abstract than it was. The counts that justified the order cannot see the cost; if beginners stall before Food & Drink, this is the first place to look.

*The corpus register, the full Intermediate chapter plan, and the tier-2
authoring spec live in `docs/CONTENT.md` and `docs/CONTENT_SPEC_TIER2.md`. These
are pointers only — detail goes there, not here.*

- **Intermediate expansion — 7 of 17 v1 lessons remain.** I-2 Sentence Grammar
  (4 lessons) and I-6 Out, Work & Safety (3). Chapter shape, v2 reservations and
  per-topic direction are settled in CONTENT.md §5. *(The old open question here
  — whether `intermediate-s2` was skipped or reserved — is answered: reserved.)*
- **Note-authoring pass.** 273/362 sentences (75%) carry a teaching note at v170 (it was 246/307 before the retrofit added sentences). The
  genuine gaps and the cases that are deliberately note-free are separated in
  CONTENT.md §2 — do not work from a raw percentage, several rounds are complete
  at 5/8 by design.
- **`clothing` tier 2.** The sizing vocabulary displaced when `shopping` tier 2
  was refocused onto bargaining. Reserved home in chapter I-4. CONTENT.md §5.4.
- **Per-stage checkpoint watermark.** The checkpoint hero carries a fixed
  站 (zaam6). A per-stage character — 句 (geoi3) for Building Sentences,
  家 (gaa1) for Home & Surroundings, 人 (jan4) for Me & My People — would keep the
  watermark rule intact. 15 authored values plus a field in `learning_paths.json`,
  so a data change with a validator run rather than a one-line default. **Adopt
  only if checkpoint heroes start feeling samey** — the fixed character is the
  deliberate default and the field would simply override it. See DESIGN_SYSTEM
  §Watermark; content side in CONTENT.md §5.8.

## Documentation
- **The jyutping gloss rule applies retroactively, and the back-catalogue is now
  clean.** Every Chinese character in any document must be immediately followed
  by its jyutping in brackets, because William cannot read Chinese characters —
  an unglossed one conveys nothing. Nineteen bare characters written before the
  rule was tightened were fixed on 2026-09-05, all of them numerals plus
  夠 (gau3). **Two things learned doing it, worth knowing before anyone writes a
  checker for this.** A naive detector (a Han run immediately followed by a
  bracket) reports roughly two and a half times too many gaps: it misses
  readings given after an arrow (我*弟兄你呢 (ngo5 dai6 hing1 nei5 ni1) → …), in
  backticks, or where a comma sits inside the phrase before the bracket. And
  glossing must be longest-match-first, or 一百八十 (jat1 baak3 baat3 sap6)
  becomes 一百 (jat1 baak3) followed by a bare 八十 (baat3 sap6). If this is ever
  automated, derive the readings from `data/char-jyutping.json` and
  `vendor/to-jyutping.js` rather than typing them.


- **Mockup provenance table is incomplete — 18–26 missing.** `DESIGN_SYSTEM.md`
  §8 lists mockups 01–17 plus 27–28, and until 2026-08-31 claimed "all seventeen
  mockups are committed" when 28 exist and the table listed 10. Mockups 18–26
  (`18-nameplate-home` through `26-conversation-bubbles`) were built across
  v117–v129 and never added as they landed. Deliberately not backfilled by
  guessing: a provenance row invented after the fact from a filename is worse
  than a missing one, because it reads as authoritative. Wants someone to open
  each and write what it actually decided, cross-checked against the DES rows
  that cite it.

## Features

- **Easier first steps, for a learner starting from nothing** (William, 2026-12-22,
  out of the opening ramp). Each needs a mockup before any code.
  - **Split lessons into bites:** four or five words, then the sentences that use
    them, then the next bite. Today's Learn screen is one long page — every word
    card, then every sentence with its note open. *To settle:* how a bite's end is
    shown, whether progress is saved per bite, and whether later stages want it too.
    Each sentence already carries its lesson's words, so the grouping can probably be
    worked out from the data rather than authored.
  - **A two-minute starter before lesson 1:** a few phrases, and how tones and the
    jyutping numbers work. The tone guide now sits at the bottom of every lesson
    page, so a first-day learner meets the numbers long before the explanation. It
    could be the first-run screen `PRODUCTISATION_REVIEW.md` B1 says is missing.
- **Small app release after v184: easier listening and reading** (2026-12-22).
  - **A gentler Slow, 85% speed in place of 75%** (DES-68, settled by William by
    ear). `AUDIO_RATES.slow` in `app.js`. Normal stays exactly as recorded, and there
    is no hidden slower default for early lessons.
  - **Remember the speed.** It is held in memory only, so the app is back at Normal
    each time it is opened.
  - **Mark a line's new words as "new, just listen"** in the early stages, so a
    learner knows which words they are not expected to know. `content-report.js`
    already works them out per line. *Proposed, not decided;* mockup first.
- **Revive the pattern drills — only if a feature wants them.** The 66 patterns
  and 150 drills of the removed Patterns/Drills feature are archived in
  `archive/patterns/` (2026-12-21), outside every check, so the live corpus moves
  on without them. Its README lists what a revival needs first: re-link the
  drills to the live words with its own checker, fix 81 notes, correct two drills
  (85 and 84, which teach what batch 5 corrected), and run the content playbook
  over them. Not planned; the topics, path and checkpoint sentence review cover
  most of the ground they did.

- **A listen-only mode for Chat** (raised 2026-11-26, from the Fill-the-Gap
  discussion). The other speaker's text stays hidden until their line has been
  heard, then it can be revealed. It is the one skill none of Read, Speak or
  Recall trains — understanding speech without the text. No new content. Kept
  out of v172 deliberately: two new modes at once would have brought back the
  clutter the selector removed (DES-66). Would be a fourth pill on the selector.
- **Recall from the scene alone** (raised 2026-11-26). The advanced form of
  Recall: only the scene's goal and hitch, no English per line, and the learner
  holds their side of the whole chat. Needs the scene card in the data — at v172
  it lives only in the authoring drafts. Natural to unlock once Recall has been
  done on that chat.
- **Save every clip for offline, ahead of time** (raised v161). Since v161 a
  clip plays offline once it has been played online; one never played still
  can't. All 1,376 clips are 24MB. A Settings action — *Save audio for offline* —
  could fetch them into `cantonese-audio-v1` in the background, once, with
  progress; deploys don't clear that cache. Kept opt-in rather than automatic
  because 24MB over mobile data is the learner's call. Needs a mockup (Settings
  row, progress, done state) and a DES row. The alternative considered and not
  built is falling back to the phone's own voice (see DES-63).

- **Tone feedback by pitch measurement — investigated and closed, 2026-08-17.**
  Kept as a warning, not as work. **Read alongside the ASR closure above**: pitch
  was the first candidate path to tone feedback and recognition was the second,
  and both are now closed with evidence. Anyone reopening the direction should
  read both, not either alone. Three items used to sit here (*Tone checking on
  single words*, *…on sentences and chat lines*, *Chat Speak upgrade*) and all
  three read as though the hard part were done: "everything the grading model
  needs is proven". It was proven for **deliberately exaggerated single syllables
  judged against a reference averaged over many exemplars**, which is not what any
  of the three surfaces would have done. Four findings and the process note are in
  STATUS.md § *Notes worth carrying forward*; the short version is that pitch-only
  segmentation fails outright, comparing a learner against synthetic citation
  forms carries a permanent *you were flatter than that* bias, and pitch on phone
  audio produces confident wrong answers often enough to need a reliability gate.
  **Do not re-scope this from DES-37 alone** — the register row records the
  measurement, the outcome is here and in STATUS.md.

  If it is ever revisited, exactly one shape has a coherent chance and it is not
  a variation on what was tried: **calibrate against the learner, not the
  synthesiser.** Record the six tones once on first run, build that speaker's own
  reference, and judge every later attempt against their range. That removes the
  bias at its root rather than compensating for it. It is a bigger build than any
  of the three closed items, and it inherits the reliability-gate requirement
  regardless. The DESIGN_DECISIONS *Open* row on first-run calibration is the
  same idea arriving from the other direction.

  Reusable from the investigation, and the reason it was not a total loss:
  **Azure returns per-character syllable times for zh-HK when the reference text
  is sent with the characters spaced apart** (`tools/align-check.html`). Any
  future feature needing to know where in a recording a syllable falls should
  start there rather than re-deriving it. It is a build-time tool, not a runtime
  dependency — the times can be computed once for the whole corpus and committed.

- **Intermediate checkpoint hub expansion** (data-only, after Beginner testing).
  *(The `intermediate-s3` missing-`id` fix that used to be bundled here landed at
  v127.)*
- **Narrator voice choice — words and sentences only, and it is a corpus
  decision before it is a UI one.** *(This entry merges the two that used to sit
  here and under Quality; they described the same unbuilt feature from different
  angles.)* Azure `zh-HK` has three voices — WanLung (male), HiuMaan and HiuGaai
  (female) — and all three were auditioned before v123, with HiuGaai picked as
  the female voice. The architecture is ready: `speakItem`/`speakConvoLine` are
  the single audio-path resolvers, kept simple specifically to make this cheap,
  and the control lands in the **settings sheet** behind the header cog beside
  Audio speed, not in the tab bar.

  **What makes it non-trivial is the audio, not the toggle.** Paths resolve flat
  (`./audio/{dir}/{id}.mp3`), so a second voice means a parallel tree. Scoped to
  the narrator — words (585) and sentences (307) — that is **892 extra files and
  roughly 12MB**, against 1,376 files and ~24MB if conversations were included
  too. **Conversations are deliberately excluded** (William, 2026-09-11): they
  already carry two voices by construction, so they are not where the variety is
  missing, and a per-user swap of the DES-51 casting would re-break the four
  name-bearing lines that casting exists to fix. The audio is runtime-cached by
  the service worker under `CACHE_VERSION`, so the 12MB is a real on-device cost,
  not just a repo one — and a full second set lands under the split-by-scope rule
  logged under *A full-corpus regeneration* below.

  **Open before it can be built:** whether the second narrator is HiuGaai or
  HiuMaan (HiuGaai is already the other-speaker voice, so using it again makes
  the choice male-vs-that-same-female rather than two genuinely new voices); what
  the setting does to already-cached audio when switched; and the settings-sheet
  row itself, which wants a mockup since the sheet currently holds exactly one
  row. **Runtime TTS would remove the whole file-doubling problem** and is the
  better long-run answer — but it sits behind the A2 proxy, same as the Translate
  item under *Product*.
- **Immersion/Pimsleur-style audio dialogues.** Early ideation, direction not
  chosen. Two candidate shapes: (a) pure immersion — native-speed scripted
  Cantonese, 2–4 distinct character voices, audio-drama register; (b)
  Pimsleur-style structured drill — alternates English narration/cues with
  Cantonese, response pauses, phrases likely revisited at spaced intervals. These
  need different script formats, so pick a direction before authoring starts.
  Technically unblocked either way: fixed scripts fit the existing offline
  `generate-audio.js`/Azure zh-HK pipeline exactly like checkpoint conversations
  do — no live API, no new architecture. Playback leans continuous/podcast-style
  with pause + skip-forward/back by line (cheap, since audio is already per-line
  files); read-along transcript still on the table. Nav placement (nested in a
  stage vs. standalone episode list) undecided.

## Quality
- **Translate's speak-back still reads 哥哥 as go1 go1.** v163 fixed the "You said" line by borrowing the lesson's syllables, but on Translate the target's jyutping is itself worked out per character (`charJyutpingLine()`, needed for the grid), so it has the same fault and there is no lesson to borrow from. The model's own `jp` is shown above it correctly. A fix would ask the dictionary for the whole phrase there; the corpus-first rule exists for recogniser output, not model output.
- **9 lines with a Latin word (a name, WiFi, party, BBQ, BB) and 2 with 999 keep the old per-character "You said" reading** (counted at v179; batch 8 removed the two in Asking Questions), because they cannot be lined up one syllable per character. **The one that visibly read back wrong is gone:** 我叫David。你呢？ (ngo5 giu3 David. nei5 ne1?) showed 呢 (ne1) as 呢 (ni1) "this"; batch 8 rebuilt that chat with no names (v179), as batch 7 gave Useful Phrases 4 the name 阿明 (aa3 ming4). Any future line with a Latin word and a particle that shares a character with another word can show it again. Closing it means the line-up skipping Latin tokens; `speakTargetParts()` is shared with the breakdown grid, so the grid would start drawing on these lines too, which needs a look before it changes.
- **`tools/translate-reject-probe.html` cannot grade.** It lifts `renderSpeakBreakdown()` and `fuzzyMatch()` but not `speakEqFor()`, which both have called since DES-57 (v150). v163 added the punctuation constants it now also needs; the older gap is unfixed. Only matters if the probe is reopened.
- **Decide whether to delete the old paid (S0) Azure Speech resource.** A free
  (F0) resource replaced it on 2026-11-03 and holds both `SPEECH_KEY` and the
  key saved on the phone. The S0 one is unused and costs nothing idle; deleting
  it just removes the chance of a key from it being used by mistake.
- **Remove the temporary speech-failure detail line before anyone else uses the
  app** (v161). `_speechFailDetail` and `speechFailDetail()` in `app.js`, the
  `.speak-fail-detail` span in `renderSpeakNotice()`, its rule in `styles.css`, and
  the two lift lines plus two assertions in `tools/sentence-review-harness.js` —
  all marked *TEMPORARY DIAGNOSTIC*. It exists to explain the one unexplained
  *Couldn't check that one* from v160 QA; once a few real failures have been read,
  it has done its job. The one automatic retry stays.
- **Revisit `gemini-3.5-flash-lite` for Translate — a live candidate, not a dead
  end.** The 2026-09-10 trial kept `gemini-2.5-flash-lite`, but B finished joint
  top on preference (7 of 12 with ties credited, one short of the bar) at
  **median 1,850ms — marginally faster than the incumbent**, unlike
  `gemini-3.6-flash` which was 6× slower. It is the natural successor and the
  work to switch is a model string plus dropping `temperature` from
  `generationConfig`, which Google deprecated for 3.x.
  **Triggers to pick this up:** deprecation notice on 2.5 Flash-Lite (reported
  as scheduled, so this is a when not an if); a free-tier quota change that makes
  the incumbent impractical; or any sustained complaint about phrasing.
  **One defect to resolve first, and it is disqualifying as it stands.** B leaked
  simplified Mandarin twice in twelve items — 边 (bin1) for 邊 (bin1) in tm-03,
  and 你同佢一样咁聪明呀 (nei5 tung4 keoi5 jat1 joeng6 gam3 cung1 ming4 aa3) in
  tm-08, which was also the item it was flagged on for meaning. For a Cantonese
  learner that is worse than a phrasing preference. Test whether the few-shot
  examples proposed in July 2026 suppress it before considering the swap. Reuse
  `tools/translate-model-set.js` and `tools/translate-model-judge.html`; the set
  in `tools/translate-model-set.json` is reusable at no quota cost.

- **`gemini-3.6-flash` is closed unless thinking can be turned down.** Best
  quality in the trial, unusable latency (median 12,106ms, one call 45s, one
  unparseable response in twelve). Gemini 3.x thinks by default. **The one
  untested question is whether `thinking_level: minimal` brings it near two
  seconds** — six calls would answer it. Until someone runs that, do not
  re-propose this model on the strength of its quality score alone.

- **Redo the model-trial judging with a Cantonese voice installed.** The
  2026-09-10 session recorded `"voice": "no Chinese voice installed"`, so the
  play buttons read Cantonese with a non-Chinese voice and the preference data
  is contaminated to an unknown degree. **Costs no quota** — the set JSON is
  reusable; it costs the judge ten minutes on a device with a zh-HK voice. Worth
  doing only if the result is going to drive a decision; the trial's headline
  conclusion (convergence on short sentences, incumbent stays) does not depend
  on the audio.

- **Evaluate `gemini-3.5-transcribe` as a replacement for the Web Speech API.**
  Found while reading the Gemini model docs for the translation trial; unrelated
  to it and larger. Speech recognition currently runs on the browser's Web Speech
  API, which is **untested on iOS** (A8 in `PRODUCTISATION_REVIEW.md`; this line
  said *unavailable* until 2026-11-02, but A8 was corrected on 2026-09-03 — Safari
  has supported it since iOS 14.5), cut out at a pause on Android (fixed at v160 by recording and sending the clip to Azure when a speech key is saved; the browser listener is still the no-key fallback), and was the reason the false-reject work was hard.
  `gemini-3.5-transcribe` offers utterance-based language detection, speaker
  diarization, word-level timestamps and **custom vocabulary biasing** — the last
  being the one Web Speech cannot do at all, and the one that matters here: the
  target sentence's own characters could bias the decode. That plausibly moves
  the numbers the ASR probe measured, so **do not re-run leniency work on the
  assumption Web Speech is permanent.** Two gates before this is worth costing:
  it is an audio-upload model rather than a streaming browser API, so the "say it
  and see words appear as you speak" behaviour would change shape; and it would
  be our key, not the learner's, so it sits behind the same A2 proxy as runtime
  Azure TTS. Bigger than the translation model swap — scope it separately.
  **It is also the named fallback for speech checking** if Azure ever stops
  being available or free (Azure passed every probe and shipped at v160). `node
  tools/azure-pause-check.js --only=gemini` asks it the pause question; built and
  mock-tested, not yet run, because Azure passed. **One premise above is worth
  re-checking before it is costed:** Translate already calls Gemini with the
  learner's OWN key from Settings, so transcription might use that key too and
  not need the A2 proxy at all.

- **Rerun the Translate false-reject probe, disposition first.**
  `tools/translate-reject-probe.html` asked keep-or-discard *after* showing the
  verdict, so the disposition was contaminated by the thing being measured and
  the run returned a meaningless 0% (DES-50). The fix is one change — ask "did
  you say it correctly?" before revealing anything, then show the result. The
  target set in `tools/translate-probe-set.json` is reusable as is. **Not
  blocking anything**: the graded panel shipped at v141 on a separate argument,
  and the fallback if it disappoints needs no measurement at all. Reuse the
  inherited bar (false rejects ≤10% overall and ≤10% short) — do not invent a
  second one.
  **Its lift list is stale, so refresh it first (found 2026-11-03).** The page
  lifts `fuzzyMatch()` but not `isForgivenParticleSwap()`, `speakEqFor()`,
  `sameSoundAt()`, `readingsFor()`, `IDENTITY_EQ`, `SPEAK_PARTICLE_VARIANTS` or
  `canonicalParticle`, all called by the matcher since v144–v152, so it would
  throw on its first graded attempt. Take the list from
  `tools/asr-replay-harness.js`, as `tools/listen-probe.html` does.

- **Spellings Azure uses that the matcher does not fold (found 2026-11-03).**
  From `tools/azure-corpus-check.js`'s full run: 1,228 recognitions of correct
  corpus audio, both Azure endpoints, two voices. Raw data in
  `tools/runs/azure-corpus-check-2026-11-03.json`. Both endpoints passed the bar
  comfortably (1.6% and 1.0% false rejects), so **none of this blocks the
  listening work**; it is the evidence for a later matcher review, and
  `docs/PROBE_METHOD.md` applies before any of it becomes a rule. Systematic
  means more than one sentence, the bar inherited from the variant-fold
  proposal.
  - ~~**Digits fold to 二 (ji6), never 兩 (loeng5).**~~ **Closed at v174 (DES-67).**
    Chrome does return 2 here: a device showed it on 我有兩個細路 (ngo5 jau5 loeng5
    go3 sai3 lou6). The fold now reads a written 2 as whichever of 二 (ji6) and
    兩 (loeng5) the target has.
  - **啲 (di1) written as the letter D**, the informal Hong Kong spelling. 3
    sentences, forgiven by the edit allowance every time so far; a short
    sentence with 啲 (di1) would not be.
  - **冇 (mou5) written as 無 (mou4).** 5 sentences. A different tone, so the
    same-sound rule rightly does not fold it; whether Azure is mis-hearing the
    tone or just choosing the standard written form is the question.
  - **喇 (laa3) written as 啦 (laa1)** mid-sentence: see the particle question
    below, which this adds evidence to.
  - Not systematic (one sentence each): 加 (gaa1) written as +, 咳 (kat1)
    written as the English word "high".

- **Matching strips punctuation before it folds digits, so a list of numbers
  becomes one number (found 2026-11-26, v174).** `normalizeChinese()` removes
  punctuation and spaces, then folds, so a recogniser's `7、8、9、10` is read as
  one run, 78910, digit by digit — 七八九一零 (cat1 baat3 gau2 jat1 ling4) — and
  never matches the line, 七 (cat1)、八 (baat3)、九 (gau2)、十 (sap6). The "You said" line folds
  the raw text instead, so there the two halves of a split number fold apart.
  DES-67 hides this wherever the target reads the joined digits too (the phone
  numbers do), but not for a list. **No line in the app hits it today:** the only
  one was a pattern-drill example, archived with the drills on 2026-12-21, and
  `tools/asr-replay-harness.js` §7 now fails on any new list line rather than
  pinning that one. **The fix is to fold before stripping**, which
  makes matching and display see the same runs — but a recogniser that writes
  `1,000` would then split it into 一 (jat1) and 零 (ling4). Worth doing when a
  lesson counts aloud, after checking how Chrome writes a number over 999.

- **Should the sentence-final particle rule extend beyond the final position?**
  Open question, raised 2026-09-11 by a device screenshot and confirmed by two
  speakers. 唔使喇，呢個就夠喇 (m4 sai2 laa3, ni1 go3 zau6 gau3 laa3.) came back
  with 啦 (laa1) for **both** 喇 (laa3). The final one is free; the mid-sentence
  one costs an edit, because `fuzzyMatch()` rule 1 looks only at the last
  character. **Measured, not estimated:** 83 of 791 spoken items contain 喇 or
  啦, in 28 of those the particles alone would consume the entire edit allowance
  leaving no room for a real error, and 3 short ones — 食飯喇 (sik6 faan6 laa3),
  報警啦 (bou3 ging2 laa1), 落雨喇帶遮啦 (lok6 jyu5 laa3 daai3 ze1 laa1) — would
  be rejected outright if every particle were substituted.

  **Not obviously right, which is why it is a question and not a task.** The
  argument for the existing rule is that a sentence-final particle is
  acoustically reduced; a particle followed by more speech may not be, and the
  recogniser may have more context to get it right. Extending the rule
  unconditionally would make every particle in a sentence free, a materially
  larger concession than the current one. **`docs/PROBE_METHOD.md` applies before
  anything is built** — and note that the pass bar for "is this substitution
  systematic" was already set by the variant-fold proposal: a substitution seen
  on more than one sentence, not on more than one recording. Inherit that bar
  rather than inventing a second one.

  **Azure evidence, 2026-11-03 — it would be systematic by that bar.** In
  `tools/azure-corpus-check.js`'s full run (correct audio, both Azure endpoints,
  two voices), Azure wrote 啦 (laa1) for 喇 (laa3) 32 times across **12 different
  sentences**, and the swap was part of 6 of the run's 16 rejects. One of those
  is the very sentence predicted above: 落雨喇，帶遮啦 (lok6 jyu5 laa3, daai3 ze1
  laa1). If speak feedback moves to Azure this question gets more pressing, not
  less. Raw data: `tools/runs/azure-corpus-check-2026-11-03.json`.

- **Tier links: brand orange, smaller and not bold?** Raised by William
  2026-09-17 while QAing v147, and deliberately left. The shipped run (DES-55)
  gives the inactive tiers muted text plus a small brand arrow, and he confirmed
  they still read as tappable — so this is an alternative, not a fix. The idea:
  put the links back to brand so colour carries the affordance, but drop them a
  size and remove the weight so `.tier-cur` still wins on mass. **The constraint
  it has to satisfy is the one that caused the original fault** — the very first
  version of the run gave the links brand and the current tier only ink weight,
  and brand on parchment beat semibold ink, so the row advertised where the
  learner was not. Smaller-and-lighter may well clear that bar; it was never
  tested. **Not worth a deploy on its own.** Fold it into the next change that
  touches the tier line, and judge it on device against the shipped version
  rather than in a mockup, since the whole question is which of two things the
  eye reaches first.

- **`char-jyutping.json` covers 644 of the corpus's 832 distinct characters —
  and the 188 it misses fall through to the vendored dictionary.** Measured
  2026-09-17 while standardising 畀 (bei2). **The map is NOT stale** — rebuilding
  it from the committed corpus reproduced the shipped file byte for byte, which
  is the first thing checked and it disproved the suspicion that prompted the
  check. The gap is structural instead: `build-char-jyutping.js` derives readings
  from ALIGNED word and breakdown-chunk pairs, so a character that appears only
  inside sentence or conversation text, whose jyutping is authored per line
  rather than per character, never enters the map. 㗎 (gaa3) is the largest
  absentee at 121 occurrences; others include 又 (jau6), 夠 (gau3), 租 (zou1).

  **Why it matters, and why it is not urgent.** app.js is explicit that the
  corpus must win over the dictionary wherever it has an entry, because the two
  disagree on 44 of 644 characters — 坐 is co5 in the corpus and zo6 in the
  dictionary, 樓 is lau2 vs lau4 — and the corpus is right for spoken Cantonese
  every time. For the 188 absentees the dictionary wins by default, so any of
  them that the app teaches with a colloquial reading is being printed with the
  literary one. **Nobody has reported this**, and the fix is not obviously worth
  it: extending the builder to derive per-character readings from line-level
  jyutping means aligning syllables to characters, which is exactly the alignment
  the authored `j` strings do not guarantee. **Measure first:** of the 188, how
  many actually appear in an authored line whose jyutping disagrees with the
  dictionary? If the answer is near zero this entry closes.

- **Orthographic variant fold — considered, deferred, not rejected.** Full
  reasoning in `docs/PROPOSAL-variant-fold.md`; do not re-derive it from the
  probe data, which is what this entry exists to prevent. **The 㗎 (gaa3) / 架 (gaa3)
  sighting logged here on 2026-09-11 turned out not to belong to this proposal at
  all** — it was a sentence-final particle, already handled by
  `SPEAK_FINAL_PARTICLES`, and adding 架 (gaa3) to that set closed it at v144
  (DES-53). Check that set before adding anything sentence-final here. Summary: the recogniser
  sometimes writes 喺 (hai2) as 係 (hai6) and 嘅 (ge3) as 的 (dik1), and
  `normalizeChinese()` counts each as a learner error. **The 的 (dik1) half was
  weakened by counter-evidence** — device screenshots show
  我嘅朋友 (ngo5 ge3 pang4 jau5) transcribed correctly, the same phrase that
  came back as
  我的朋友 (ngo5 dik1 pang4 jau5) in the probe, so the behaviour is intermittent
  rather than systematic. The 係 (hai6) / 喺 (hai2) half stands on two
  observations. **Deferred pending recurrence in ordinary use**, watched
  organically rather than probed. A pair enters the fold only with two or more
  recorded occurrences and its evidence written into the proposal's table.


- **`maxAlternatives` is dead code on Android.** `startListening()` sets
  `rec.maxAlternatives = 3`, and the ASR probe measured **0 of 48 attempts
  returning more than one alternative** on the Pixel — Chrome on Android ignores
  it. Harmless as it stands, so this is tidying rather than a defect. The reason
  to record it is not the line itself: **any future design that assumes an N-best
  list on Android is assuming something that is not there**, and that assumption
  was the main lever reserved for buying speak-mode leniency without losing
  detection. Leave the line or delete it; do not plan around it.
- **A screen smoke harness — render every screen headlessly and assert it doesn't
  throw.** The one defect class with no cover today. The Fill-the-Gap crash was
  `.map()` on a null `opts`: a render throw on a data shape, which takes the whole
  screen down rather than looking slightly wrong. Nothing currently catches that
  shape — `validate.js` and `content-report.js` check the data, the harnesses check
  named functions, and neither renders a screen.

  **Feasibility was measured 2026-08-10, not estimated, and it is cheaper than it
  looks.** Of the 40 `render*` functions, the render half touches the DOM in exactly
  two places — `render()`'s `getElementById('app')` and one post-render marker
  animation in `renderDiamondProgress()`. Everything from `attachEvents()` onward is
  the binding half. So the view layer is effectively pure string functions. Taking
  one screen's full dependency closure gave 7 functions, **all resolvable by
  `grab()`, none needing a DOM stub**, and the Topics screen rendered to 20 KB of
  HTML in plain Node — no jsdom, no npm, same pattern as the existing harnesses.
  Rough shape: every screen × topic × tier × mode × tab, asserting no throw plus a
  few invariants. ~200 lines.

  **Four things to settle before building, and they are why this is a discussion
  rather than a task:**
  - *Fixture faithfulness.* The harness needs a `store` stub matching `data.js`. If
    the stub drifts, the harness tests a fiction and passes — the same
    hand-maintained-derived-data shape that caused the `topics_index.json` defect.
    Deriving the stub from `data.js` rather than writing it is the obvious answer
    and may not be cheap.
  - *What to assert beyond "no throw".* No-throw is the valuable, stable part.
    Assertions about output content drift toward appearance-checking, which is the
    trap `tier-harness.js` fell into — it passed for seven versions while testing
    the drawing and not the doing.
  - *Where it stops.* `attachEvents()` genuinely needs a DOM and stays out of scope,
    so handler wiring remains uncovered. Whether that gap matters is worth deciding
    deliberately rather than discovering later.
  - *Permutation count and runtime.* 42 topics and 52 tiers across several modes.
    It has to stay fast enough to actually get run.

  **Rejected alternatives, so they are not re-proposed:** golden-file snapshots
  (most deploys change markup intentionally on a design-system project, so goldens
  would churn and diffs would start being approved unread) and browser automation
  such as Playwright (needs `node_modules` and a runner, breaking the no-build-step
  constraint, and its marginal catch over the harness is layout, tap targets and
  CSS — the judgement category that needs eyes anyway).

- **Enumerate the app's "agreement pairs" and assert each one.** Nearly every
  defect found in the last fortnight was two things that must match with nothing
  making them match: `topics_index.json` vs the topic files, `TOPIC_KEYS` vs
  `data/topics/`, `state.activePath` vs `state.fromPath`, a path's `lessons[]` vs
  its `stages[]`. Each was fixed with a check written against that specific pair —
  which catches the last defect, never the next. Listing the pairs exhaustively and
  writing one assertion each is the only version of this that generalises. Smaller
  in code than the smoke harness, larger as a sit-down, and partly redundant with
  checks that already exist for the pairs known about. **One of these was built at
  v129** — `SPEAK_FINAL_PARTICLES` in `app.js` against `data/topics/particles.json`,
  in `tools/validate.js` — and it is the shape the rest should follow: read the
  literal out of the source file with a regex, compare both directions, and verify
  the check actually fails on drift before committing it. **A second was built at
  v153**: the chrome colours, `index.html` `theme-color` against `manifest.json`
  `theme_color`, and the manifest's `background_color` against `--header-bg`.

- **Adopt a commit-message convention.** 22 of the last 25 commits are titled
  *"Add files via upload"*, GitHub Desktop's default, so the repo carries no
  changelog and STATUS.md's deploy table is the only record of what shipped when.
  The diffs are intact, so nothing is lost — but *why* a change was made exists
  only in the docs. One line per commit (`v121 — <what changed>`) would stop the
  deploy table being load-bearing on its own. Corrected in STATUS.md, which used to
  claim the commit history *was* the history log.

- **The `.result-mark` glyph is one component across four screens now — judge it
  on device.** DES-32 collapsed `.result-emoji` and `.review-empty-emoji` into
  one rule serving the Word Review done screen, both Review empty states and the
  quiz result. Two things to look at: whether a 34px outline icon carries enough
  weight where a 44–56px emoji used to sit, and whether the quiz result losing
  its three-way distinction (it now has two states where 🏆/⭐/💪 had three) reads
  as flatter or as calmer. Reverting is a one-line change at each call site.

- **`tools/tts-probe.js` is a tool without a standing check's job.** Added during
  the v123 investigation. It calls `voices:list` for whatever the provider offers
  today and synthesises a six-phrase set — two syllabic-nasal phrases, two
  controls, a sentence — through every voice, writing an HTML page that groups
  results *by phrase* so voices can be compared side by side. It is not run
  routinely and does not belong in the standing nine; it earns its place the next
  time a pronunciation question arises. Keep it, and point it at a new provider
  rather than writing a fresh script.

- **Consider a `search` and an `eye` icon for `ICON_PATHS`.** The v124 sweep hit
  two glyphs doing genuine affordance work with no equivalent in the 21-icon set:
  🔍 on the breakdown toggles and 👁 on the sentence reveal hint. The breakdown
  toggle took a `▾` chevron instead, which matches `.s-chip-chev` directly below
  it and is arguably better than an icon would have been; the reveal hint simply
  lost its glyph and now reads as plain text. Neither is wrong, but if a third
  site ever wants one of these, add the icon rather than inventing a third
  treatment.

- **A full-corpus regeneration is a 1,376-file commit unless it is split.** v123
  went out as three commits by scope — words, sentences, conversations — so a
  problem in one is revertable without the others. Worth doing the same way next
  time, and worth knowing that the audio is runtime-cached by the service worker
  under `CACHE_VERSION`, so **the version bump must land with or after the audio,
  never before it**: bumping first clears the cache and then re-caches the old
  files under the new name.

## Design follow-ups

*The rollout is complete — phases 1–6, v95 to v120, plus the v121 convergence
pass. These are the loose ends they left or surfaced.*

- **Chat's Speak mode shows two filled buttons on the other speaker's lines**
  (seen 2026-11-26 in v172's screenshots, pre-existing). *Listen* and *Next* are
  both `.speak-action-btn.primary`, against §3.1's one fill per screen. Next is
  the next action once the line is heard; Listen could be the ghost. Not touched
  at v172, which kept Speak unchanged on purpose.
- **Fold `.breakdown-btn` into `.btn-text`** (raised at v172). Both are borderless
  brand-text controls; `.breakdown-btn` is `--fs-micro` with no tap height, so it
  is under the 44px minimum on every bubble. Folding it in changes every bubble's
  layout and wants a look on the device first, which is why v172 added `.btn-text`
  beside it rather than generalising it.

- **Cross-rule duplicate declarations — 41 selectors, needs a script and a sweep.**
  Standing check 1 inspects one rule at a time, so it is structurally blind to the
  same selector declaring the same property in two *separate* rules at equal
  specificity, where the later one silently wins. Measured on a fresh v120 clone:
  **41 selectors**, including `.path-card-title` (`font-size` twice),
  `.lesson-title` (`font-family`, `font-weight`, `letter-spacing`),
  `.quiz-chinese`, `.quiz-retry-btn` and 37 more. Nothing is visibly broken — the
  later declaration is generally the intended one — but **every dead declaration is
  a place where a future edit lands with no effect**, which is exactly the failure
  STATUS.md records for `.cp-done .cp-card .path-step-title` at v108. Three of the
  41 were cleaned at v121 because they sat in rules being edited anyway; the rest
  were left, because a partial sweep driven by which rules happened to be open is
  the same mistake as a sweep driven by remembered names. Wants a script (a sibling
  to `dead-css.js`, reporting selector + property + both line numbers) run once
  against the whole file, then a single deploy. **The script is the deliverable, not
  the sweep** — without it this recurs. **Given a named cost at v140:** the Chat
  play button was invisible for the whole of playback for four releases because
  `.bubble-row.right .bubble-play` restated `.btn-icon--brand` at higher
  specificity and so outranked `.is-playing`'s colour. Reinstating that rule as a
  mutation test passes all ten standing checks. This is no longer a tidy-up with
  no known victim — and note the scope it implies: the 41 selectors counted were
  same-rule duplicates, whereas this one was a *cross-rule* override, which is the
  harder and more damaging half. The script needs to cover both.

- **Row-type icons on the path timeline — now judgeable.** With emoji gone (DES-09)
  the lesson rows have no glyph at all. Not per topic: 42 would be needed and they
  converge in monochrome at 16px. Candidate is one per *row type* — `bookOpen` for a
  lesson, the diamond for a checkpoint, both already in the 15-icon `ICON_PATHS`
  set. This was deferred until MOCK-06-C and MOCK-07-Asoft landed, on the grounds
  that both add weight to the rail; they have, so the row can now be judged as it
  actually reads.
- **Two definite tap-target misses, found by the stricter check.**
  `.path-complete-btn` — the tick toggle on every path step row — is 28px, and
  `.translate-dir-swap` is 38px. Neither was in phase 4's scope. The fix for the
  first should follow MOCK-15-B and grow the touch target while keeping the painted
  28px, which makes it an invisible change.
- **11 padding-built tap targets need judging individually.** Listed by
  standing check 2 in IN_PROGRESS.md. *(The figure has been recorded as 12, 14 and
  15 at various points; 11 is the measured count at v120.)* Most are probably fine — 12px padding around a
  20px line reaches 44px — but none declares `min-height`, so none is verified and
  none is visible to the check. Worth one pass that either confirms each or adds the
  token.
- **The dashboard hero keeps its own copy of the path-lesson state reset.**
  `openPathLesson()` was extracted in v109 and now serves the path timeline, the
  stage stepper and the continuation card; the dashboard hero handler still has the
  fourth copy. Consolidating it is a dashboard change, so it was left out of phase 4
  rather than widening that deploy's QA. Behaviour-identical when done.
- **`.node--sm` was retired in v112** when MOCK-16-S28 left it with zero call sites.
  If a genuinely compact node is ever wanted, it is one line to restore — but check
  `styleguide.html` first, which no longer documents it either.
- **`.ring` is specified in DESIGN_SYSTEM §2 and does not exist in `styles.css`.**
  It is the score form of the four progress shapes. Deliberately not pre-built —
  build it when a score needs it, and remember `.ring` and `.ring-val` do exist in
  `styleguide.html` to port from.
- **Audit mockups 01–04, 08 and 09 for other untranscribed decisions.** Three
  approved path decisions turned out never to have been built, because they lived
  only in the mockups and never reached `styleguide.html`. Every mockup now has at
  least one row in `DESIGN_DECISIONS.md`, but 01–04, 08 and 09 were recorded from
  their summaries rather than read option-by-option, so a second untranscribed
  decision could still be hiding in them. *(The path ones were phase 4 and are
  built. Phase 4 also turned up a fifth loss that this kind of audit would have
  caught — mockup 10's continuation card, which had no register row and no line in
  the phase brief.)*
- **`.cp-optional` is a sentence dressed as a chip.** "Optional — do any, in any
  order" is styled with `--feedback-good-tint`. Green reads as *done* per §4 but
  the content is informational. Deliberately pulled from the phase 3 migration —
  forcing it into `.tag` would have set a full sentence in 9.5px uppercase. Needs
  its own small decision. *(The 🔓 half is closed: removed at v124 under DES-31.
  §3.6 did not "arguably" rule it out, which is how it survived two audits — it
  ruled it out plainly, and nobody had measured.)*
- **`.sentence-note` carries a retired hue.** It uses `rgba(183,134,30,.09)` and
  `rgba(183,134,30,.25)` — that is `#B7861E`, the retired `CP_GOLD`. It survived
  every audit because they all grepped for six-digit hex and this is `rgba()`.
  The last orphan hue in the file, and it sits under sentences app-wide, so
  changing it is a visible colour decision rather than a swap.
- **`"Got it — next"` was left unchanged** in v113 when the correct-answer button
  became "Next question". Mockup 12 specified only the one relabel, "Got it" already
  reads as an acknowledgement rather than a plain forward, and it shares
  `.quiz-wrong-actions` with "Hear it again" — the row wraps rather than overflows,
  but it would wrap at 360px. Confirm or match.
- **~~Judge the hidden tab bar's dead-end risk on device~~ — no longer arises.** §3.10
  was reversed at v117 (DES-21) and the bar is visible everywhere, so there is no
  hidden state. What survives of this item: the nameplate's no-affordance resting
  state (MOCK-18-N1) is now a convenience rather than the only escape hatch, which
  weakens the case for ever revisiting it — the tab bar is the route home now. Judge
  it on device anyway, but the stakes are lower than when it was written.
- **`--feedback-good` and `--sp-8` are declared with zero call sites**, found by
  the v120 sweep and deliberately kept. `--feedback-good` completes a semantic
  trio whose `-tint` and `-text` siblings have ten uses between them; `--sp-8`
  completes the spacing scale. A scale with a gap in it is worse than a scale with
  an unused step, so these are not drift — but they are the same shape as
  `--feedback-bad`, which has nine uses in CSS and none in JS. Worth one decision
  about whether unused scale steps stay, rather than three separate ones.
- **Remove `migrateNavSnapshot()` eventually.** It maps the pre-v119 `homeView`
  key forward and is dead weight once no browser holds a pre-v119 history entry.
  There is no way to know when that is — a tab can live for months — so this is a
  "next time you are in `app.js` and it has been a good while" item, not a task.
  Removing it early is a silent back-button bug for anyone with an old tab.
- **`--elev-4` is down to two call sites** — the toast and the quiz listen button's
  hover. The drawer panel was its third. Not a problem, but a token serving two
  incidental uses is worth a look when the elevation scale is next revisited.
- **Standing check 3 has a false positive and always has.** It reports an
  undeclared `--token`, which is the literal phrase *"use var(--token) instead of"*
  inside a comment in the token block. Stripping comments before the scan clears
  it, and with that fix the check reports **no undeclared tokens at all**. Fix the
  check rather than the comment — a check that always reports one known-benign hit
  trains you to skim its output.
- **82 selectors are redeclared across `styles.css` with overlapping properties.**
  Found while removing one confirmed-dead declaration in the header at v115
  (`letter-spacing` on `.header-title .en`, overridden 586 lines later by the grouped
  meta-label rule). **Most of the 82 are almost certainly deliberate** — the grouped
  "consistent treatment" blocks that set a shared font-size or transition across a
  family after the individual rules. Some are dead. The raw count is not the finding;
  classifying it is, and per the standing lesson that has to be done by declaration
  rather than by shape. Worth one pass with the cross-file audit before the rollout
  closes, since a dead declaration reads as a live one to anyone editing later.
- **The checkpoint hub's back target — SUPERSEDED at v125 by DES-33.** Kept for the
  reasoning, not as an open item. It was labelled with the stage name and routed
  through `history.back()`. Reaching the hub from a topic's stepper diamond
  therefore landed back on that topic rather than the timeline — inside the same
  stage either way. Making it deterministic would put the on-screen back and the
  hardware back out of step, so it was left alone. **What that reasoning missed is
  that the two were only in step because the label lied**: it named the stage while
  going wherever you had come from, which was the stage's timeline only sometimes.
  DES-33 accepts the divergence and makes the label true instead. *(Moved here
  2026-08-01: it had lived only in IN_PROGRESS.md, which is cleared between
  phases.)*
- **The mark-complete auto-return is gated on not being mid-question.** Marking the
  *final* lesson of a path complete auto-returns to the timeline after 3s; from the
  Quiz subtab that would have discarded a half-finished quiz. Added in v113 because
  the change made that path newly reachable. Worth a look on device — it is a
  one-line revert. *(Moved here 2026-08-01, same reason as above.)*
- **Path row-type icons — the paired question has resolved itself.** The subtabs
  shipped at v114 keeping mockup 04's per-tab glyphs, so "does a line glyph earn its
  place on a row of text labels" now has one answer in the app. The path timeline's
  row-type icons are still open above; the subtab precedent is evidence, not a
  binding answer, since a three-item switch and a long scrolling rail are not the
  same problem.
- ~~**`styleguide.html` draws two different tab bars.**~~ Resolved at v117: the
  shared primitive won, the older `.tabbar` / `.tb` block is gone from the page's
  demo, and the styleguide's Tab bar section records why. `.tb-badge` was ported and
  is `.tab-badge` in `styles.css`. `.tabbar--slim` was deliberately **not** ported —
  it is the MOCK-20-D icons-only fallback, which is held as a lever rather than
  built, so it has no consumer.
- ~~**Six icons the tab bar needs do not exist.**~~ Transcribed from mockup 13 at
  v117. `ICON_PATHS` in `data.js` now has 21 entries — home, path, topics, review,
  translate and cog joined the original 15. The reason they were needed rather than
  optional is worth keeping: the drawer used **emoji**, which cannot take
  `currentColor`, so an active destination could not have turned brand.
- ~~**`.speed-btn` and `.speed-btns` are dead CSS.**~~ Retired at v117, and their
  siblings `.speed-row` / `.speed-label` at v120 — the second half of the pocket
  survived the first, which is one of the two cases that prompted `dead-css.js`.
  **What did not get retired is the JavaScript**: the `#speed-slow` handler this
  item describes is still in `render.js`, still a no-op guarded by `if (btn)`, and
  is one of the two dead `state.speed` writers logged under *Quality* above. The CSS
  half of a pocket being visible to a sweep while the JS half is not is the whole
  reason that item exists.
- **Dashboard density — the condition it was waiting on has been met.** The
  converged Home reads quieter than the old one; the hero lost its filled per-topic
  band. Deliberately not adjusted at the time because Home was the only fully
  converged screen in a half-converged app, making the comparison unfair. **Every
  other screen has now caught up as of v120**, so this is judgeable on its own terms
  rather than against a moving baseline. Mockup 14 is the last dashboard pass and
  predates the tab bar, the docked bar and the centred header, so it is likely to
  need re-mocking rather than re-reading.
- **The styleguide's token block carries pre-build mockup dimensions.** Its `:root`
  declares `--bar-h: 60px` and `--tabbar-h: 58px`; `styles.css` declares **52px** and
  **46px**, both derived from the rules as built. This is the hazard STATUS.md
  already documents — *a dimension token copied from a mockup will not match the
  component built from it* — except that it was found and corrected in `styles.css`
  at v118 and **the styleguide's copy was never updated with it**. It matters more
  here than in a prose doc: the styleguide is live HTML, so every bar and tab-bar
  demo on the page renders at the wrong height, and a reader comparing the page to
  the app sees a real mismatch with no way to tell which is authoritative. Fix by
  copying the values from `styles.css`, and check the rest of the styleguide's
  `:root` against the app's the same way — this is unlikely to be the only one.
- **The styleguide's *One progress indicator per screen* note describes a retired
  component.** It says the contextual hairline tracks stage progress — but
  `.ctx-track` / `.ctx-fill` were retired at v121 under DES-24, precisely because
  the hairline and the stepper reported the same fact. The note's *argument* is
  still right and is still §3.4; only its example is gone. Found 2026-08-07 while
  updating the Emoji section, which carried the identical shape of error: it still
  said "the dashboard topic grid" more than a week after `DESIGN_SYSTEM.md`
  corrected the same sentence. **Both are one-line prose fixes, and both existed
  because a correction was applied to the spec and not to its live companion.** The
  Emoji one is fixed; this one is not.

- **`docs/design/styleguide.html` lags in six places now.** Three are long-standing:
  the dashboard entry, the `站 (zaam6)` watermark rule, and the `.quiz-ms` /
  `.cp-convo` variant mechanism. Three were added by the v120 sweep and found in the
  2026-08-01 audit — it still documents `.tag--brand`, `.tag--milestone` and
  `.btn--disabled` (CSS at lines 219–231, demos at 593–594 and 869), all three
  **removed from `styles.css` at v120**. That is the drift-ahead failure again: a
  reader would build against three classes that do not exist.
- **The styleguide's *Retire list* section is a completed to-do list presented as an
  open one.** Every row in it — `CP_GOLD`, the per-topic colour injection, the 74
  hardcoded radii, the two feedback hexes, `--brand-tint` as an error background,
  `--gold`, `.path-bar`, the top-of-screen "Next step" — has been retired, most of
  them in phase 2. It reads as outstanding work. Delete it, or retitle it *Retired*
  and mark the rows done; the second is more useful, since the section is a decent
  record of what phase 2 actually removed.
- **A duplicate `styleguide.html` sat in the repo root** — 963 lines, pre-phase-6,
  against 1017 in `docs/design/`. Deleted 2026-08-01. Worth remembering as a shape:
  two files with the same basename means every reference that omits the path is
  ambiguous, and the docs refer to "`styleguide.html`" unqualified in a dozen places.
  If a copy is ever wanted outside `docs/design/`, give it a different name.
- **The styleguide also drifted *ahead* of the code**, which no check was looking for.
  It carried full sections for the unbuilt docked bar and tab bar while omitting the
  continuation card that shipped in v109. Every section now carries a built /
  not-built tag. Worth one pass confirming each tag is honest — the audit that matters
  is bidirectional: does every built component have an entry, and does every entry
  describe something that exists?
- **`.bubble--gap` dashed border** kept at 2px where everything else went to 1px,
  as a deliberate "blank to fill" affordance. Confirm or normalise.
- **Speak diagnostic — the `missing` status** now renders `--muted-dark` rather
  than a red. Reasoning: a syllable you didn't say is absent, not incorrect, and
  §4 has no fifth state. Confirm on device.
- **Four byte-identical alias tokens.** `--muted-light` = `--muted`,
  `--feedback-good-text` = `--jade`, `--jade-bright` = `--feedback-good`,
  `--brand-text-dark` = `--brand-dark`. None appear in DESIGN_SYSTEM §1.4. Retire
  all four — but check call sites first rather than find/replacing, which is the
  mistake `--gold` taught. (`--header-icon` = `--header-text` is deliberate; leave it.)
- **`#fff` × 16 in `styles.css`.** The only raw hex left outside `:root`. All are
  text-on-coloured-ground. `--parchment` is the same value but means *surface*,
  so reusing it would be semantically wrong. Either accept `#fff` as idiomatic or
  add an on-fill text token.
- **MOCK-13 — settings panel choice was never recorded.** The mockup offers
  A (parchment panel) and B (oxblood panel); no document says which was picked.
  Surfaced while building `DESIGN_DECISIONS.md`. **Settle before phase 6 starts.**
- **Landscape stepper decision.** Header + contextual row + stepper + docked bar
  ≈ 160px of chrome against a 390px-tall landscape viewport — about 40% of the
  screen before any content, and slightly more now the stepper runs at 28px rather
  than 20px. Candidate fix: hide it under `@media (max-height: 450px)`. The stepper
  exists as of v109 and appears on two screens, so this is now judgeable on a real
  device.
- **Quiz direction-toggle labels.** `漢→EN` / `EN→漢` / `🔊→EN` (hon3 = Chinese) inherited unchanged
  and permanently present above every question. Compact but cryptic — may belong
  on a settings row instead of a three-way toggle.
- **Tab bar review after real use.** Two things to watch, with fallbacks already
  documented in DESIGN_SYSTEM.md: whether the hidden tab bar inside a topic feels
  like a dead end (§3.10 — slim 34px icons-only strip), and whether the drawer's
  destination *descriptions* were doing teaching work that tabs drop (§3.9).
- **Container queries.** Noted as the better long-term tool than media queries for
  a component-based system — primitives respond to their container rather than the
  viewport. Not needed for the centred-column strategy; revisit only if a real
  tablet or desktop layout is ever wanted.
