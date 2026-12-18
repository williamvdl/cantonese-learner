# PROPOSAL — The beginner path: four new lessons, a new opening, and the ramp

*Drafted 2026-12-18 against v180, from the measure in `content-report.js
--untaught`. For William's decision; then built in a new chat, in batches, by
`CONTENT_PLAYBOOK.md`. Nothing here is built. The rule it serves is the tier-1
spec's opening ramp, §4.10 and §5.11.*

---

## 1. Why

Reviewing Me You & Them, the path's first lesson, William found its chat a jump
for a first lesson and asked whether the path should get harder as it goes
(2026-12-18). Measured, the path does the reverse: **the first lessons are the
least taught relative to what the learner knows.**

Share of each lesson's words not yet taught at that point in the path, median
per lesson, at v180:

| Lessons | Sentences | Chats |
|---|---|---|
| Stage 1 (1–5) | 51% | 54% |
| Stage 2 (6–10) | 43% | 51% |
| 11–41 | 28% | 37% |

**The cause is mostly gaps in what the path teaches, not careless lines.** Every
early lesson has to borrow words no lesson gives the learner.

## 2. What the corpus uses that the path does not teach

Across every sentence and chat line in the app: **314 word types, 1,423 uses,
taught by no lesson.** Ranked by how many lessons lean on each:

**A. Missing lessons**

| Group | The words, with how many lessons use them |
|---|---|
| **Core verbs 1 — everyday actions** | 有 (jau5) 30, 冇 (mou5) 29, 去 (heoi3) 25, 食 (sik6) 22, 嚟 (lai4) 18, 睇 (tai2) 12, 返 (faan1) 13, 做 (zou6) 10, 行 (haang4) 9, 坐 (co5) 5, 飲 (jam2) 4 (in 15 lines) |
| **Little words — negation and adverbs** | 唔 (m4) before a verb 29 (Yes/No teaches only set forms like 唔係 (m4 hai6)), 都 (dou1) "also" 15, 太 (taai3) "too" 13, 晒 (saai3) "all" 13, 先 (sin1) "first" 9, 再 (zoi3) "again" 6, 真係 (zan1 hai6) "really" 4, 成日 (seng4 jat6) "always" 4 |
| **Core verbs 2 — talking and dealing with people** | 聽 (teng1) 15, 叫 (giu3) 10, 話 (waa6) 10, 見 (gin3) 10, 用 (jung6) 7, 等 (dang2) 6, 試 (si3) 6, 記得 (gei3 dak1) 6, 幫 (bong1) 5, 講 (gong2) 5, 搵 (wan2) 4 |
| **Clock time and now** | 今晚 (gam1 maan5) 10, 而家 (ji4 gaa1) 9, 點 (dim2) "o'clock", 幾點 (gei2 dim2) 3. Days & Time teaches days, months and dates, not the clock or "now" — and it is at the 18-word ceiling |

**B. Taught, but long after the path starts using them**

| Word | Taught at | Used before that in |
|---|---|---|
| 喺 (hai2) "at, in" | 30, Location | 11 lessons, from lesson 1 |
| 呢度 (ni1 dou6) "here" | 30, Location | 7 lessons, from lesson 4 |
| 啲 (di1) | 13, Comparisons | 6 lessons, from lesson 1 |
| 電話 (din6 waa2) "phone" | 37, Technology | 5 lessons, from lesson 4 |
| 唔該 (m4 goi1) "please, thanks" | 11, Modal Verbs — a misfit there; it belongs with Yes/No & Politeness | 5 lessons, from lesson 2 |
| 屋企 (uk1 kei2) "home" | 28, Home | 4 lessons, from lesson 4 |

**C. Lessons missing their own key word.** Clothing has no 著 (zoek3) "wear",
used 7 times in its own lines. Classifiers has no 間 (gaan1), used in 13 lines
across the path. Money's tier 1 has no 蚊 (man1) "dollar" — only Numbers tier 2
teaches it. Directions and Transport have no 到 (dou3) "arrive". Also untaught
anywhere and common: 畀 (bei2) "give, let" is only in Modals tier 2; 人 (jan4)
"person" is in 14 lessons and 嘢 (je5) "thing" in 9.

**D. Set phrases, for existing lessons:** 冇問題 (mou5 man6 tai4) "no problem",
in 8 lessons; 唔好意思 (m4 hou2 ji3 si1) "sorry, excuse me", in 4.

*Caveat: these counts show how this corpus was written. But the words at the
top are the top of any spoken-Cantonese frequency list, so the ranking stands.*

## 3. The paths measured

The new lessons do not exist yet, so each was measured as a stub carrying only a
provisional word list (§5), in a scratch copy of the repo. Medians per stage,
**existing lessons only**, sentences / chats. The stubs' words also join the
dictionary that splits lines into words, so today's path reads a point lower
here than in §1 (50% and 36%, not 51% and 37%); the rows compare with each other.

| Path | Stage 1 | Stage 2 | Lessons after |
|---|---|---|---|
| V0 — today | 51% / 54% | 43% / 50% | 28% / 36% |
| V1 — Greetings first, nothing else | 51% / 54% | 43% / 50% | 28% / 36% |
| V2 — plus Core verbs 1 in stage 1 | 44% / 54% | 33% / 45% | 20% / 30% |
| V3 — plus Little words in stage 2, and Location moved to stage 2 | 44% / 54% | 36% / 41% | 18% / 26% |
| V4 — plus Clock time and Core verbs 2 | 44% / 54% | 36% / 41% | 14% / 19% |
| **V5 — V4, but Location stays; 喺 (hai2), 呢度 (ni1 dou6) and 嗰度 (go2 dou6) go in Little words** | **44% / 54%** | **33% / 45%** | **15% / 20%** |

What it shows:

- **Greetings first does nothing on its own**, and as written makes Greetings
  itself harder: 67% / 81% as lesson 1, against 51% / 64% as lesson 2, because
  its lines lean on 我 (ngo5) and 你 (nei5). It needs a rewrite for lesson 1.
- **The new lessons pay off after themselves:** with all four, the lessons after
  stage 2 drop from 28% / 36% to 15% / 20%.
- **Stage 1 barely moves (44% / 54%).** Its lines are what is hard — only
  rewriting them to the ramp fixes stage 1.
- **Moving Location is the wrong lever.** Moved to stage 2, its own sentences go
  from 27% to 44% untaught, because they use later vocabulary. Teaching its
  three glue words early in Little words gets the same benefit, and Location
  eases to 25% / 28%.

## 4. Recommended path — V5

| Stage | Lessons |
|---|---|
| 1 · First Words | **Greetings** (rewritten for lesson 1), Me You & Them, **Core verbs 1** (new), Yes/No & Politeness, Numbers, Useful Phrases |
| 2 · Building Sentences | Asking Questions, Sentence Particles, **Little words** (new), Verb Tense, Days & Time, **Clock time** (new), Classifiers & Demonstratives |
| 3 · Saying More | **Core verbs 2** (new), Modal Verbs, Common Adjectives, Comparisons |
| 4 onwards | Unchanged |

Stage 1 goes from 5 lessons to 6, stage 2 from 5 to 7 and Saying More from 3 to
4: the path from 41 lessons to 45. **Stage 2 at seven is the longest stage;**
splitting it into two stages, each with its checkpoint, is an option (§7).

## 5. Provisional word lists — for measuring only

Each new lesson's word list is settled by the playbook's word-list step, not
here. These are what was measured:

- **Core verbs 1:** 有 (jau5), 冇 (mou5), 去 (heoi3), 嚟 (lai4), 食 (sik6), 飲
  (jam2), 睇 (tai2), 做 (zou6), 返 (faan1), 坐 (co5), 行 (haang4), 瞓覺 (fan3
  gaau3).
- **Little words:** 唔 (m4), 都 (dou1), 太 (taai3), 晒 (saai3), 先 (sin1), 再
  (zoi3), 真係 (zan1 hai6), 成日 (seng4 jat6), 咁 (gam3), 少少 (siu2 siu2), 喺
  (hai2), 呢度 (ni1 dou6), 嗰度 (go2 dou6).
- **Core verbs 2:** 講 (gong2), 話 (waa6), 叫 (giu3), 聽 (teng1), 見 (gin3), 等
  (dang2), 幫 (bong1), 用 (jung6), 試 (si3), 搵 (wan2), 記得 (gei3 dak1), 開
  (hoi1).
- **Clock time:** 而家 (ji4 gaa1), 點 (dim2), 幾點 (gei2 dim2), 半 (bun3), 今晚
  (gam1 maan5), 聽晚 (ting1 maan5), 聽朝 (ting1 ziu1), 下晝 (haa6 zau3), 分鐘
  (fan1 zung1), 鐘頭 (zung1 tau4), 早 (zou2), 遲 (ci4).

Candidates the measure suggests adding: 畀 (bei2) and 到 (dou3) to a verbs
lesson; 人 (jan4) and 嘢 (je5) carried in the new lessons' sentences.

## 6. The ramp's ceilings — proposed

Under V5 the lessons after stage 2 sit at 15% / 20%. Proposed ceilings, to be
written into §4.10 and enforced by `--check`:

| Stage | Sentences | Chats |
|---|---|---|
| 1 | ≤ 25% | ≤ 35% |
| 2 | ≤ 35% | ≤ 45% |

**What it would take.** Under V5, these existing lessons go over: Greetings
(67% / 81%), Me You & Them's chat (41%), Yes/No (36% / 56%), Numbers (44% /
38%), Useful Phrases (49% / 54%), Asking Questions (39% / 60%), Sentence
Particles (39%, sentences only — its chat is at the line, 45%) and Classifiers
(49%, chat only). That is **eight lessons
retrofitted**, most of stages 1 and 2. Days & Time (24% / 20%) and Verb Tense
(27% / 35%) already pass. Looser ceilings would mean fewer rewrites but a ramp
you barely feel; the decision is William's.

## 7. Decisions for William

1. **Adopt V5** — the four new lessons and their places.
2. **Stage 2 at seven lessons, or split it** into two stages, each with a
   checkpoint chat to write.
3. **The ceilings in §6**, or others.
4. **The lesson names.** Working titles above.
5. **The section C and D fixes** — fold them into each lesson's retrofit as it
   comes up (Clothing 著 (zoek3), Classifiers 間 (gaan1), Money 蚊 (man1),
   Directions and Transport 到 (dou3), 唔該 (m4 goi1) to Yes/No, the set phrases).

## 8. Build plan — for the new chat

Each batch by `CONTENT_PLAYBOOK.md`, approved and released on its own.

1. **P1 — the new opening.** Core verbs 1 and Little words (new lessons), the
   Greetings rewrite (with its two William lines), and the path change in
   `learning_paths.json`. One release.
2. **P2 — Clock time and Core verbs 2.** One release.
3. **P3 — the ramp retrofit:** the stage 1–2 lessons still over the ceilings,
   re-measured after P1 and P2, starting with Me You & Them's chat. Yes/No's 唔該
   (m4 goi1) move and Classifiers' 間 (gaan1) go here.
4. **Later, lesson by lesson:** the other section C fixes.

**Before P1, verify against the code** — what a new lesson needs and what a path
change does:

- registration: `data/topics/<key>.json`, `topics_index.json`, `sw.js`'s
  `TOPIC_KEYS`, the stage's `topics` and the path's `lessons` in
  `learning_paths.json`, and `categories.json` if it applies;
- existing progress: whether inserting lessons changes what a learner has
  unlocked or completed, and what "lesson N of 41" becomes;
- the stage checkpoints in `path_convos.json`: whether stage 1's and stage 2's
  checkpoint chats should draw on the new lessons;
- `validate.js`, `tier-harness.js`, `nav-harness.js` and `wiring-check.js`
  over the new path;
- a DESIGN_DECISIONS row for the path order, if it counts as UX.

**Tools.** `node tools/content-report.js --untaught --path=beginner --upto=13`
re-measures; `--order=a,b,c` tries a path. A stub lesson (a topic file holding
only its words) in a scratch copy of the repo measures a lesson before it is
written, as this proposal did.
