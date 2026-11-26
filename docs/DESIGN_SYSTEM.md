# DESIGN SYSTEM — Tea House Cantonese Learner

*The written spec. `styleguide.html` is the live companion — open it in a browser
(and on a phone) to see every primitive rendered. This file is the reasoning and
the rules; the styleguide is the evidence.*

**Read this before touching `styles.css`, `render.js`, or designing a new screen.**

Established: 2026-07-25 · **Phases 1–6 complete as at sw.js v120 (2026-08-01).**
The rollout is closed; this file now describes the app as built rather than as
planned.

---

## How to use this

1. **Adding a screen or component?** Find the primitive here first. If something
   close exists, use it. The system is deliberately small — most new UI is a
   composition of existing primitives, not a new primitive.
2. **Think you need a new primitive?** Check §3 Rules first. Most "new" needs
   turn out to be one of the four states (§4) wearing a different name.
3. **Reaching for a colour?** Only the tokens in §1 exist. There is no fifth
   state colour, and no colour is ever passed into a render function (§3.5).
4. **Changed something here?** Update `docs/design/styleguide.html` in the same
   commit — it drifts in *both* directions. Three gaps remain, tracked in
   BACKLOG.md: the dashboard entry, the 站 (zaam6) watermark rule, and the
   `.quiz-ms` / `.cp-convo` variant mechanism. It has also drifted *ahead* of the
   code — documenting the unbuilt docked bar and tab bar in full while omitting
   the continuation card that shipped in v109. Every section now carries a
   built/not-built tag for that reason.
5. **Settled a design decision?** Add a row to `docs/DESIGN_DECISIONS.md` in the
   same session. That file is the register of what was approved and whether it
   was ever built.

---

## 1. Foundations

As of phase 2 this section is not aspirational — it is what the code contains.
`styles.css` holds no raw hex outside `:root` except `#fff`, no radius outside
the scale, and no border width outside 1px/2px/`--edge-emph`.

### 1.1 Type

| Token | Value | Job |
|---|---|---|
| `--font-display` | Fraunces | Page and section titles, score values, English reveals, the nameplate's *Jyut* |
| `--font-serif` | Noto Serif TC | All Chinese text, the nameplate's 粵 (jyut6), watermarks. **Never a Latin title.** |
| `--font-ui` | Inter | Everything else — labels, body, buttons, jyutping |

> **`--font-serif` on Latin is a silent failure (DES-26, corrected v121).** Noto
> Serif TC ships full Latin coverage and is loaded with it, so a Latin string set
> in `--font-serif` renders in the CJK face rather than falling through to
> Fraunces. It is valid CSS, passes every standing check, and looks like a
> deliberate second display face. Ten sites did this until v121 — eight titles and
> two score values — while `.lesson-title` alone was correct, which is why the
> mismatch showed: the path landing and the topic it opens are one tap apart. Note
> this is the *inverse* of the `--font-cjk` bug in the retired-tokens table below;
> that one referenced an undeclared token and at least looked wrong. **When two
> declared tokens could both plausibly apply, the rule has to be a prohibition,
> not an assignment.** Weight moves with the face: Fraunces at `--fw-bold` is
> heavier than Noto Serif TC at the same weight, so a title crossing over lands at
> `--fw-semi`.

Scale: `--fs-micro 11` · `--fs-meta 12` · `--fs-small 13` · `--fs-body 15` ·
`--fs-lead 17` · `--fs-h3 22` · `--fs-h2 28` · `--fs-h1 36` · `--fs-display 56`.
Line heights: `--lh-display 1.1` · `--lh-heading 1.25` · `--lh-body 1.5`.
Weights: 400 / 500 / 600 / 700. **Never mix families within a line**, except
jyutping (UI) sitting under Chinese (serif).

### 1.2 Space, radius, motion

- Space: `--sp-1` 4 · `--sp-2` 8 · `--sp-3` 12 · `--sp-4` 16 · `--sp-5` 24 ·
  `--sp-6` 32 · `--sp-7` 48 · `--sp-8` 64
- Radius: `--r-sm` 8 · `--r-md` 12 · `--r-lg` 16 · `--r-pill` 999
- Motion: `--dur-fast` 120ms for state flips, `--dur-base` 200ms for
  enter/leave, both on `--ease`
- `--tap-min: 44px` — minimum smaller dimension of anything interactive,
  **including header icons**

> **Radius mapping rule.** When converting a raw value, prefer an exact token
> match, then the nearest smaller one — *except* where the element is already
> pill-shaped in situ, meaning its radius is at least half its computed height.
> Nine buttons at 20px and one at 16px were pills, not rounded rectangles;
> mapping them by value would have visibly flattened them. Three decorative
> values are deliberately left off the scale: the 2px hamburger bars and the two
> 4px asymmetric chat-bubble tails.

### 1.3 Elevation

`--elev-1` covers nearly everything. `--elev-2` lifts the tab bar off the
content it scrolls over, `--elev-3` the settings sheet, and `--elev-4` the toast
and the quiz's big listen button on hover — the drawer panel was its fourth
consumer until v117.

> **Elevation is the exception, not the default.** Surfaces separate by hairline
> border and space. If a card needs a shadow to be legible, the spacing is wrong.

Coloured shadows exist only where a control has a deliberate press affordance;
they are expressed as `color-mix()` against a state token, never a raw rgba.

### 1.4 Colour

**Ink & surface** — `--ink` `#1C1917` · `--ink-soft` `#292524` ·
`--parchment` `#FFFFFF` · `--parchment-warm` `#FAF8F5` ·
`--parchment-deep` `#F0EBE4` · `--parchment-border` `#EAE4DC` ·
`--muted` `#A8A29E` · `--muted-dark` `#78716C`

> **Three text levels, not eight.** Body and secondary text collapse onto
> `--ink-soft`, `--muted-dark` and `--muted`. Phase 2c retired 67 cold greys
> (`#333` through `#eee`) that had accumulated alongside them — neutral greys on a
> warm parchment ground. If a fourth level seems necessary, the hierarchy is wrong.

**Brand** — `--brand` `#C2410C` · `--brand-dark` `#9A3412` ·
`--brand-tint` `#FEF0E9` · `--brand-edge` `#F5D9C9`

**State** — see §4 for meanings.

| Token | Value |
|---|---|
| `--jade` | `#15803D` |
| `--feedback-good` | `#16A34A` |
| `--feedback-good-tint` | `#DCFCE7` |
| `--jade-edge` | `#C9E7D3` |
| `--feedback-bad` | `#B42318` |
| `--feedback-bad-tint` | `#FEF3F2` |
| `--feedback-bad-edge` | `#F5CFCB` |
| `--milestone` | `#6E2639` |
| `--milestone-tint` | `#FBF0F2` |
| `--milestone-edge` | `#EBD3D9` |

**Header block** — swap as a unit to retheme the top bar. The six `--drawer-*`
tokens were retired with the drawer at v117; the tab bar and settings sheet sit
on the parchment canvas and use the body palette.
`--header-bg` `#6E2639` · `--header-text` `#F7EEE8` · `--header-icon` (= header text)

> `--milestone` deliberately equals `--header-bg`. That shared value is what
> makes a checkpoint read as an event: it is the only place in the body of the
> app where the header colour reappears. If the header is rethemed, milestone
> follows it on purpose.
>
> **Consequence, learned the hard way:** a milestone-*filled* band placed
> directly under the header merges with it and stops reading as an event at all.
> Milestone is therefore carried by an edge, a tint or a glyph in body content —
> never by a full fill adjacent to the header. See §2 Dashboard.

**Tone colours are not theme.** The six tone colours live in the `TONES` object
in `app.js` and are applied per-syllable by `colorJyutping()`. They are content,
not identity, and are deliberately excluded from the token block so a palette
swap never changes them. Do not tokenise them. They are the *only* remaining
colour interpolations in `render.js`, and that is correct.

### 1.5 Layout

- `--measure: 680px` — the content column. One value; there is no second.
- `--measure-text: 68ch` — prose line-length cap.
- `--bar-h: 52px` — docked action bar. `--tabbar-h: 51px` — tab bar, **measured**
  at v155 (1px border + 3px rule + 7 + 19px icon + 3 + 12px label + 6). This line
  said 60 and 58 long after the code said 52 and 46; and 46 was itself a
  `min-height` mistaken for a height. See `styles.css` and STATUS notes.
- `--edge-emph: 3px` — the emphasis rule width: a card's emphasis edge, and
  since v155 the active tab's rule on both tab consumers (MOCK-39-r3).
- `--border` 1px `--parchment-border` · `--border-soft` 1px `--parchment-deep`

---

## 2. Primitives

Each entry: what it is, its classes, and the rule that governs it. See
`styleguide.html` for the rendered version of every one.

**Primitives are declared once, above the component rules**, so `styles.css`
reads foundations → primitives → components. Never adjust a primitive for one
screen's benefit — scope the adjustment to a component class instead. A
`margin-bottom` briefly added to `.track` for the quiz applied to the dashboard
too, which is how this rule was earned.

### Header — `.header` › `.header-row` › `.header-slot` + `.header-title`
Solid `--header-bg` band, centred nameplate, an icon in each corner so the bar
never reads as empty. Sticky. Inner content capped to `--measure`; background
spans full width. Header controls use `--header-text` / `--header-bg`, never a
body state colour.

**Built at v115** (DES-20). This paragraph was correct and unbuilt for four
phases: the app shipped the plate left-aligned with both icons sharing the right
corner, leaving the left empty — the exact condition "an icon in each corner"
exists to prevent. Each corner control sits in a `.header-slot` of fixed
`--tap-min` width so the plate centres on the **row**, not on the space the icons
leave; unequal slots drift the plate by half any difference in the controls'
widths, which is what happened while the right corner held a 36px hamburger.
`.header-actions`, which grouped two right-corner buttons, is retired.

**The nameplate is the wordmark, Jyut** (DES-58, MOCK-36-pair, built v153).
`.nameplate-mark` sets 粵 (jyut6) in `--font-serif` bold at 22px beside *Jyut* in
`--font-display` semibold at 25px, on a shared baseline; the `.en` label beneath
reads *Learn Cantonese*. Each half is set in the face §1.1 gives its script. **This
is the one deliberate exception to the jyutping rule**: the character is followed
by its reading, but as a brand, without brackets or the tone number. Everywhere
else the rule stays absolute. The name was chosen in conversation rather than
from a mockup; mockup 36 drew it in place.

**Two chrome colours sit outside the stylesheet**, because a meta tag and
`manifest.json` can't read a CSS variable. The **status bar** (`theme-color`,
and the manifest's `theme_color`) is `#481925`, a darker shade of `--header-bg`
(MOCK-37-deep): a bar the same colour as the header merges into one block and
leaves the nameplate reading 12px low. The **install splash** (`background_color`)
is `--header-bg`, matching the icon's ground. `tools/validate.js` asserts both.
The **app icon** is 粵 (jyut6) in `--header-text` on `--header-bg` (MOCK-36-plain),
from the master `docs/design/app-icon.svg`, exported by `tools/build-icons.html`.

**The nameplate is a route Home** (`.nameplate`, DES-18, built v116). A
`<button>` — keyboard-reachable and announced as a control — that **hugs its
text** rather than filling the centre slot: about 110px of wordmark against the
238px the slot would give it. A full-width invisible target on a header that is
sticky on every screen catches stray thumbs mid-scroll and navigates out of the
lesson. Nothing marks it at rest; pressing drops its opacity, the language
`.btn-icon--header` already uses. No hover rule — hover would assert an
affordance the resting state deliberately withholds on a touch-first surface.

### Contextual row — `.ctx` › `.ctx-head`[`--split`] › `.ctx-inner` › `.ctx-row`
Sits under the header, on canvas. Carries the back target and position. **Back is
labelled with its destination** — the stage you came from, not the path. **Meta
carries stage position ("3 of 5"), never whole-path position.** Scrolls away; only
the header band stays pinned.

**The block is closed** (v121, DES-23). The stepper renders *inside* `.ctx`, and a
hairline sits above and below it: `.ctx-head--split` separates the back row from
the strip, `.ctx`'s own bottom edge closes the block against the lesson. Both are
full-bleed rather than capped at `--measure`, or the two rules disagree in width
above 680px. `--split` follows the **stepper's presence**, not the context's — a
separator with nothing under it would land 1px above the block's own edge.

`.ctx-track` / `.ctx-fill` are **retired** (v121, DES-24) — see §3.4.

Three degradations, all the same shell with less in it — never a different shape.
A topic in `path.lessons` but in **no stage** (Intermediate's `numbers`) falls back
to the path as its back target. The **checkpoint hub** overrides the meta to
`Checkpoint · <path>` and reuses the hub's own back handler. A **standalone topic**
opened from Topics uses the same shell with no stepper and no split, and puts the
topic's category in the meta slot instead of a stage position (v121, DES-25); the
slot is omitted rather than left blank when a topic has no category, because an
empty slot reads as a rendering fault.

### Stage stepper — `.stepper` › `.sx` › `.node` + `.sline`
The sibling topics of the current stage, plus the stage checkpoint as a diamond
at the end. Tappable — you can move between siblings without returning to the
timeline. Present wherever a screen sits inside a stage: a topic entered from a
path, and the checkpoint hub, where the end diamond is the current node.

Nodes run at the **base 28px** (MOCK-16-S28). At 20px the strip read as decoration
while being the screen's primary lateral navigation. The widest strip in the data
is six nodes, which leaves 22px per connector on a 360px viewport — a stage of
more than five topics would need this re-checked.

### Tier ladder — `.tierline`[`--split`] › `.tier-state` + `.ladder` › `.rung`[`.dn`]
The meta line under a lesson title, carrying the tier and the word count in one
row. Replaced `.round-selector` at v121 (DES-28), which was a 44px pill row *above*
the title plus a count to its right — two rows for two facts.

**It is not a chooser, and that is the point.** See §3.5b for the reasoning. The
left side states the position; `.rung` offers the **adjacent** tiers only. Up is
`--brand`, down is `--muted-dark`. A single rung names its destination ("Tier 2");
two rungs shorten to bare numbers, which is legible only because `.tier-state` then
reads "Tier 2 of 3" — **do not shorten the single-rung case to match.** A
single-tier topic degrades to the word count alone rather than the row vanishing,
so the title never shifts. `min-height` carries the 44px target, not padding.

### Tier cross-reference — `.xref-card` (on `.card`) › `.xref` › `.xref-node` + `.xref-txt` + `.xref-go`
The same move offered at the **foot** of a path lesson (v121, DES-29), where the
inline ladder is absent. One row per adjacent tier, each naming the path it belongs
to. Built on `.card`; deliberately quieter than `.bar-next` — outline node, muted
arrow, no brand — so the path's own forward step stays the louder of the two.

### Nodes — `.node` + `--done` `--current` `--cp`
One shape family for all position markers. Circles for lessons, rotated rounded
square for checkpoints. **The diamond keeps its shape when complete** — it is
the landmark you scan for when reviewing a finished stage.

Composite states are declared explicitly, because a modifier declared later in the
block would otherwise win on a node carrying both: `.node--cp.node--done` (jade,
the milestone retreat) and `.node--cp.node--current` (milestone fill, white glyph).
**Where a node is both current and done, current wins** — orientation outranks
history, and the same precedence already applied to circles.

### Diamond progress — `.mk`
Progress strokes the diamond itself rather than a borrowed circle, so shape and
indicator are one object. Dash length from `getTotalLength()`, never hardcoded —
resolved by `paintDiamondRings()`, which runs at the top of `attachEvents()`
because `render()` has five separate exits. Size lives on the host and the svg
scales to it, so a component can run it larger without touching the primitive.
**Colour is driven from CSS, not from `fill`/`stroke` attributes in the markup** —
the styleguide's demo inlines them, which would put colour back inside a render
function against §3.5.

### Continuation — `.cont` (on `.card`) › `.cont-h` / `.cont-mark` / `.cont-done` / `.cont-next` / `.cont-end`
**The path action lives at the foot of the lesson, where a lesson ends** — not
above it, before it has been done. Four states: mark complete, forward to the next
topic, forward to the stage checkpoint (`.cont-next.cp`, milestone edge), and end
of path. Contains no filled button: the forward node is a brand *tint*, since the
card already carries the brand edge (§3.1).

Present on **all three subtabs**, including Quiz. While a quiz question is live it
takes a **reduced form** — completion confirmed, forward action dropped — because
"Next in \<stage\>" a thumb under the quiz's own "Next question" is two forwards
meaning different things. It is not suppressed: the mark button is a ghost and so
never competed. On the quiz *result* screen nothing competes and the forward action
returns; the result screen keeps its own "Back to Lesson" / "Retry missed words"
and does not absorb completion (DES-10). Standalone topics have no path context and
so no continuation at all — continuation is a path concept.

`.cont-done` carries a `border-bottom` for the row beneath it, so the reduced form
needs `.cont-done:last-child` to drop it. A divider with nothing under it is what
the reduced form exposes.

### Card — `.card` + `--interactive` `--emph` `--milestone`
**One base for every surface in the app.** Modifiers add interaction and
emphasis; nothing else redefines radius, border or shadow.

### Divided list — `.card.list` › `.list-row`
**Sibling items of the same kind go in one card as hairline rows**, not a stack
of cards. Same primitive, wrapping instead of repeating. Three or more is the
normal case; two is acceptable where the alternative is two separately-styled
cards competing (see §2 Dashboard).

### Labels — `.section-label` / `.eyebrow` (+ `--milestone`)
Same metrics, different colour. Muted for section labels, brand for eyebrows,
milestone in checkpoint contexts. **Size is `--fs-meta` (12px) since v155**
(MOCK-39-l12), up from an off-scale 10.5px; medium weight, 0.12em tracking,
uppercase. Eight sites across Home, Translate and a lesson's Learn view. A label
that wants these metrics uses one of these classes rather than copying them —
`.lesson-note-title` did, and was retired at v155 for it.

### Note — `.lesson-note` › `.eyebrow` + `.lesson-note-body`
Teaching notes only. 2px brand left rule, not a tinted card and not a shadow.

### Pills & tags — `.pill` `.pill--on` / `.pill-row` / `.tag` / `.pill-solid`
Pills are interactive (tier selectors). Tags are not (metadata, status). Only
`.pill-solid` fills — reserved for the single most important thing on a screen.

**`.pill-row` (v172)** is a centred row of pills that choose one of several, with
exactly one on: the quiz's three directions, and Chat's **Read · Speak · Recall**
(DES-66, MOCK-41 §1). It was `.quiz-dir-toggle` until Chat needed it, and was
renamed rather than copied. The on state is a brand edge and brand text, never a
fill (§3.1) — a selector is not the screen's next action; `--milestone` inside
`.quiz-ms` and `.cp-convo`. **Chat's modes were three different kinds of control
in one row before v172** — an action (Play All) and two on/off buttons whose "on"
was a brand fill, with the default mode, Read, having no control at all. That is
what a selector replaces.

### Buttons — `.btn` + `--primary` `--milestone` `--good` `--disabled`, `.btn-icon`, `.btn-text`
See §3.1. Disabled state uses muted colour, never opacity.

**`.btn-text` (v172, MOCK-41-play-link)** — brand text, no border, no fill, a 44px
tap height. For an action that must sit beside other controls without reading as
one of them: Chat's *Play whole chat* on the scene line, under the mode pills,
where an outlined `.btn-listen` read as a fourth pill. `--milestone` inside
`.cp-convo`. `.breakdown-btn` is the same idea at `--fs-micro` without the tap
height; folding it in would change every bubble's layout, so it is a BACKLOG item
rather than part of v172.

### Progress — `.track` / `.segs` / `.ring` / `.mk`
Four forms, each for a different shape of fact: hairline for continuous
position, segments for a small countable set, ring for a score, diamond ring for
checkpoint activities. `.track`, `.segs` and `.mk` are built; **`.ring` is
specified here and does not exist in `styles.css`** — build it when a score
actually needs it rather than pre-emptively.

Two forms may sit on one screen only when they carry **different facts**. The
checkpoint hub is the case that proves it: the hairline measures stage *topics*,
the pips measure checkpoint *activities*. A numeric text line beside a gauge of
the same fact is a label, not a second indicator, and is allowed.

### Word card — `.word-grid` › `.word-card` (+ `.flipped`)
Grid is `repeat(auto-fill, minmax(145px, 1fr))` — two up on a phone, more as the
column widens, no media query. **Reveal is a tint wash** (`--brand-tint` ground,
`--brand-edge` border) with the English gloss in the display serif — not a solid
colour fill.

### Choice — `.choice-btn` + `.correct` `.wrong`
**A vertical stack, not a grid** — answer text is variable-length. The card tints
but never changes shape; unchosen options fade rather than restyle.

### Prompt — `.quiz-card`
Three quiz directions, one card. Subject centred and large; the label above
states the task.

### Bubble — `.bubble-row.left/.right` › `.bubble` (+ `--tappable` `.is-playing`)
**The side carries an edge, not a fill** (DES-35, DES-36 — v125). Both bubbles sit
on a light ground: the learner's is `--brand-tint` with a 3px `--brand` right edge,
the other speaker's is `--parchment` with a 3px `--parchment-border` left edge. The
speaker name above it is the small-caps meta treatment at `--fs-micro`. No colour
is computed per line.

**This section read "a user bubble is brand with white text and inverted controls"
until v125, and the reason it changed is a rule worth carrying:** *tone colour
requires a light ground, so any surface carrying jyutping is a tint and never a
saturated fill.* Measured, all six tone colours land between **1.13:1 and 2.13:1**
on `--brand` and 1.79:1 to 4.31:1 on `--milestone`, against 2.44:1 to 5.87:1 for
the same palette on white elsewhere. The saturated fill therefore forced a
`!important` stripping tone colour from the learner's own lines — the lines the
learner is meant to produce. Lighting the ground removed the need for the override
rather than overriding the override. **Before adding any dark surface that will
carry jyutping, this is the constraint to check first.**

**Any future bubble state needs qualifying.** `--gap`, `--correct` and `--wrong`
were retired with Fill-the-Gap at v172 (DES-66), and the lesson they taught
stays: a bare single-class modifier is 0,1,0 and loses to `.bubble-row.right
.bubble` at 0,2,0 — which had silently been happening since they were written,
because they were always emitted on the user side. They were qualified to 0,3,0
at v125.

### Subtabs & tab bar — `.tabs` › `.tab` (+ `--on`) · `.tabs--top` *(subtabs built v114; `.tabs--top` built v117 with the tab bar)*
**One primitive, two consumers.** The topic's view switch (Learn / Chat / Quiz) and
the bottom tab bar carry the same emphasis language: muted label, brand label when
active, and a **brand rule at `--edge-emph` (3px)** on the edge nearest the
content — bottom for the subtabs, top for the tab bar. It was 2px until v155
(MOCK-39-r3); it moved on both consumers together, because the weight is part
of the shared language.

**Subtab size (v155, MOCK-39-t17, MOCK-39-semi):** labels at `--fs-lead` with
a 19px icon, the tab bar's icon size; the active subtab is `--fw-semi`. The tab
bar keeps its active label at medium.

**The edge is not the only difference**, and this section said it was until v114.
`--top` also flips the axis to a column and changes the gap, the padding and the
label's type scale — 9.5px uppercase under a 19px glyph, against 17px beside a
glyph of the same size (v155; until then 14px beside a 15px glyph). What the two consumers share is the *emphasis language*, not the
geometry, and that is enough to make them one primitive. The modifier sits on the
**container** (`.tabs--top`) rather than the tab, so it can reach both. **Built into
`styles.css` at v117** when the tab bar became its consumer — until then it lived
only in `styleguide.html`, the same call still in force for `.ring`.

Equal widths in both (MOCK-17-fill). The tab bar has no choice — five destinations
across the viewport — and matching it is what makes these one primitive rather than
two that happen to resemble each other. Geometry is where a shared language drifts
apart first.

**An active tab is never a fill.** It is a selector, not an action, and the screen's
one filled element belongs to the thing to do next (§3.1). The pre-system subtabs
were three bordered boxes with a solid brand fill on the active one, which made the
view switch the loudest element on the Learn screen; that is the defect MOCK-17-fill
corrects.

Declare `min-height: var(--tap-min)` explicitly. Mockup 04's original drawing
computes to about 27px — a 14px line box plus 12px of bottom padding — and because
the height came from padding it would have passed standing check 2 unseen.

### Tab bar — `.tabs.tabs--top` › `.tab` › `.tab-ic` › `.tab-badge`
The five top-level destinations, fixed to the viewport bottom, **visible on every
screen** (§3.10). Built v117; replaced the right-hand nav drawer entirely.

It is the `--top` modifier on the subtabs primitive, not a component of its own —
same emphasis language (muted label, brand when active, a 3px brand rule on the
edge nearest the content), with the modifier carrying the edge, the axis and the
type scale. Icons are `ICON_PATHS` entries, **not emoji**: the drawer used emoji,
which cannot take `currentColor`, so an active destination could not have turned
brand.

`.tab-badge` is Review's outstanding count and hangs off `.tab-ic`, the icon's
positioning context, so it sits on the glyph's shoulder rather than in the corner
of a 78px cell. **It is now permanently visible**, which is most of the argument
for the tab bar: behind a closed hamburger, the one number telling you there is
work waiting was the one number you could not see.

### Settings sheet — `.sheet-wrap` › `.sheet-scrim` + `.sheet` › `.set-row`
Behind the header cog. Built v117 (MOCK-19-sheet, DES-11: settings live in the
header corner, never as a tab — a tab is a destination and settings is not one).

A bottom sheet **sized to its contents**, not to the viewport: it holds two
settings today — audio speed, and from v160 the speech key — and a full-height
surface would only advertise that. When account
and subscription arrive it becomes a full screen by changing the wrapper — the
`.set-row` markup inside is identical either way.

Opening pushes a history entry, so phone BACK closes the sheet rather than
leaving the screen underneath; the ✕ and the scrim both route through that same
step-back rather than setting state directly. The cog does **not** take an active
state — it lights while the sheet is open because it is the sheet's origin, not
because settings is somewhere you now are.

`.seg` / `.seg-btn` is the segmented control. An active segment takes brand text
and a brand edge, never a fill — the same reasoning as DES-19 for tabs: a
selector is not the screen's next action (§3.1).

**Speech checking row (built v160, DES-62, mockup 40 §4).** The Azure speech key
that lets every speak surface keep listening through pauses, stored on the phone
only, in its own storage area. Composed from what existed: the field is
Translate's `.apikey-input`, Save is `.btn--primary` (the sheet's only filled
button, and only while there is no key), Remove is a ghost `.btn`. New: `.key-row`
(field or state beside its button), `.key-state` › `.key-ok` + `.key-meta`,
`.key-bad`, and `.set-link` for the region's *change* — an underlined text button
whose padding widens the tap target without moving the line. The key is checked
**before** it is saved; a rejected key shows `.key-bad` in `--feedback-bad`, the
nearest thing this screen has to a wrong answer, keeps what was typed, and stores
nothing. Saved, it reads *Key saved*, not *Key works*: it was checked when saved,
not on every visit.

### Sentence speak sheet — `.sheet-wrap` › `.sheet-scrim` + `.sheet` › `.speak-card`
Behind a sentence card's mic button, in Learn only. **Built v130** (MOCK-27-sheet,
DES-38/40): speak feedback on a sentence — "here's what I heard," never a tone
verdict. The second consumer of the sheet host above, which is the point —
Settings paid for `.sheet-wrap`/`.sheet-scrim`/`.sheet` once, and this reuses
the host unchanged. New here is only the trigger and the content.

Content is `.speak-card`, unchanged from Chat's conversation Speak mode:
target sentence, `.mic-btn`, `.speak-status`, and on a result, `.speak-result-good`
/ `.speak-result-bad` with `renderSpeakBreakdown()`'s per-syllable grid.

**Every speak surface can replay the line** (v154, MOCK-38-corner). The sheet
does it from its header; the two surfaces without a sheet header — the
checkpoint's sentence review and Chat's Speak mode — use `.speak-card-head`, a
three-cell grid row at the top of the card (empty cell, centred `.speak-prompt`,
play button). A row, not a floated button: floated, a long line ran under it.
The rules are the sheet's: disabled while listening, speaker icon while playing,
and the mic stops any replay still in flight before it opens. **In the checkpoint
the button exists only once the target is on screen** (DES-59), so the learner
has to have a go first; in Chat it is on the learner's own lines from the start.

**`.speak-heard` — the "You said" line — shows the heard text folded, not raw
(DES-48, v140).** The recogniser writes spoken numbers as Arabic digits, so 十
(sap6) comes back as `10`. All three surfaces that render this line (this sheet,
the checkpoint sentence review, Chat's Speak mode) pass the heard string through
`foldAsrNumerals()` before **both** the characters and the `.speak-heard-jp`
sub-line beneath them. Two rules hold here and neither is optional: the fold is
the **same function the comparison uses**, so this line and the breakdown grid
below it can never disagree about what a number was; and it must be applied
before `charsToJyutping()`, which returns `''` for anything outside the CJK
range and therefore drops digits **without** the `jp-unknown` marker — a silent
gap rather than a visible one. `tools/jyutping-check.js` asserts both.
Chat's own screen is **not** replaced (DES-40) — the two are different shapes
of problem. A sentence in Learn is one independent item in a flat list, which
is exactly what a sheet is for: one bounded action over a backdrop you return
to. A Chat walk is inherently sequential — turn-taking between two speakers, a
running line position, auto-advance on match — and forcing that into
open-close-open-close against a sheet would mean re-deriving, inside the
sheet, the sequence state the dedicated screen already owns for free. Reuse
happens at the content layer (`renderSpeakBreakdown()`, `.mic-btn`, the result
panels), not the surface layer.

Four states, same as Chat's: idle, listening, matched, mismatch. **Matched has
one action, "Done," not Chat's "Next"/"Restart"** — there is no next line to
advance into for a standalone sentence, so this replaces rather than reuses
that button. Mismatch keeps two actions, but the second is **"Close," not
Chat's "Skip"** — same reasoning, there is nothing to skip to.

Opening pushes a history entry, same as Settings, so phone BACK closes the
sheet rather than leaving Learn underneath; the ✕ and the scrim both route
through `closeSentSpeak()`. `goToDestination()` also force-closes it (and
aborts any live recognition) on any top-level navigation, same as it already
did for the settings sheet — a sentence sheet has no business surviving a tab
switch.

**Record, then check (built v160, DES-61, MOCK-40-B).** With a speech key saved,
every speak surface — this sheet, Chat's Speak mode, the checkpoint review and
Translate's speak-back — records until the learner taps Stop, and Azure checks
the clip; Chrome on Android ends its own listener at a pause, which is what this
replaces. The parts that changed live once, in shared helpers in `render.js`
(`renderSpeakLive()`, `renderSpeakNote()`, `renderSpeakNotice()`,
`renderSpeakCapped()`, `speakMicClass/Inner/Attrs()`), so the four surfaces
cannot drift — DES-40's content-layer reuse, applied to the new states.

- **Recording:** `.speak-level`, five bars under the mic in its live red, and
  `.speak-timer` in the status line. The bars are driven by the microphone
  itself and move only when sound arrives — the honest "it can hear you" that
  live text used to give; during a pause they settle while the timer runs, which
  is the new behaviour made visible. Both are written by `app.js` straight to
  their elements, not through `render()`.
- **Checking** (new, typically under a second): `.mic-btn.checking` with `.dots` —
  neutral, because nothing is live any more and nothing is yet the next action
  (§3.1, §4) — and *Checking what you said…*. The recording block is kept and held
  invisible with `.is-held`, so the card is exactly as tall as it was and nothing
  moves during the wait. The mic and replay are disabled.
- **Nothing heard / couldn't check:** `.speak-result-close`, the neutral panel,
  never the error red — neither is a wrong answer, and neither is ever graded.
  *Try again* is the one filled button. A refused key points to Settings.
- **The idle line** replaces *Allow microphone access if prompted* (the
  browser's own prompt says that): *Take your time — it keeps listening until you
  press Stop*, or on the fallback, that pausing may cut you off.
- **The 30-second safety stop** ends a forgotten recording; the clip is checked
  as normal, with one muted `.speak-mic-note` saying why it stopped.

With no key, every surface keeps the browser's listener exactly as before v160.

**`.sheet-head-actions` (built v131, DES-41 context)** — a listen-again
control sits in the sheet head, left of close, so the learner can hear the
target sentence again without leaving the sheet. Disabled while listening:
played-back audio would otherwise feed straight back into the live
recogniser as a trivially "correct" match, so the control is inert (`:disabled`,
opacity 0.4) rather than merely unhelpful during that one state.

**The "You said" line carries a jyutping sub-line (built v131, DES-41)** —
`charsToJyutping()` looks up each character of what was actually heard against
`data/char-jyutping.json`, a table derived from the corpus itself, not an API
call. Two marker classes carry the same "never overclaim" instinct as
DES-38's tone-verdict rule: `.jp-unknown` (a boxed "?") for a character
outside the corpus, `.jp-ambiguous` (dotted underline) for one with more than
one reading in it. Neither is decorative — both are the honest alternative to
showing a guess as fact.

**The forgiven-near-miss "Close" panel (DES-42, built v132).** `.speak-result-close`
— `--parchment-warm`/`--parchment-border`/`--ink-soft`, deliberately not the
`--brand-tint` MOCK-27 §3 originally proposed for the panel: that colour was
already `.speak-result-bad`'s (genuine mismatch), so reusing it for an
*accepted* near-miss would have made the two look the same. `--brand`/
`--brand-text-dark` still carry the fix, but scoped to the differing syllable
only, via a `variant` parameter on `renderSpeakBreakdown()` — a local accent,
not a full-panel colour claim. The function now returns `{ html, hasDiff }`;
`hasDiff` comes off the same alignment pass already being computed, so an
exact match and a forgiven one are told apart at no extra cost, and an exact
match's colour and copy are untouched. Applied at the content layer (DES-40),
so both the sheet and Chat's conversation Speak mode carry it from one change.

### Checkpoint sentence review — `.sr-listen` · `.sr-hidden` · `.sr-prompt-en` · `.sr-skip`
The third checkpoint activity. **Built v134** (DES-44/45, MOCK-28). Three
screens behind one hub card: a mode picker, the run, and a summary. Reuses
`.cp-convo-head`, `.cp-act-card`, `.segs`, `.speak-card` and its result panels,
`.cp-finish` and `.back-home-btn` — the additions below are only what none of
those already covered.

**`.sr-listen` is the one that carries a decision.** In listen mode the *audio*
is the task, so it is the larger control and the mic sits beneath it — the
inverse of the Learn speak sheet, where the mic leads and listening is a
secondary aid. It takes the milestone palette (`--milestone-tint` /
`--milestone-edge`) rather than `--brand`, so the two circular controls on the
same screen read as different actions rather than a matched pair. Disabled while
the mic is live, for the same reason the sheet's replay is: played-back audio
would feed straight into the recogniser as a trivially correct match.

`.sr-hidden` is the withheld-text placeholder — dashed border, muted italic, so
it reads as *deliberately not shown yet* rather than as an empty slot or a
failure to load. It is what makes the activity different in kind from in-topic
sentence practice, where the text is always on screen: there the learner reads
aloud, here they must hear it first.

`.sr-prompt-lbl` / `.sr-prompt-en` are produce mode's English prompt, set in the
display face at 20px because it is the only thing on screen the learner is
working from. Produce mode deliberately has **no** audio control: offering
"listen" before producing would hand over the answer.

`.sr-skip` is both the per-item escape hatch and the "run more" control on the
summary. Underlined and low-contrast rather than a button, and `--tap-min` tall:
always available, never the obvious next move.

**Grading language differs by mode, and that is the point (DES-44).** A listen
mismatch uses `.speak-result-bad` and says so — the learner heard the exact
sentence, so a mismatch is their error. A *produce* mismatch uses
`.speak-result-close` and states **no verdict at all**: given only an English
prompt a learner can produce valid Cantonese that is not the stored sentence,
and the app cannot tell that from an error, so it asserts neither and shows the
target, what was heard, and the sentence's own note. `.sr-note` carries that
last part.

Summary: `.sr-tally` / `.sr-rows` / `.sr-row`, and `.sr-milestone` for the run
that completes a full pass of the stage's pool. The milestone is jade because it
is the one moment in this activity that is unambiguously an achievement rather
than a verdict. The tally is shown and then discarded — feedback for the run,
never a stored score (a recogniser with a measured false-reject history should
not be writing a permanent grade).

### Chat Recall — `.recall-cue` › `.recall-cue-body` · `.recall-bd`
Chat's third mode. **Built v172** (DES-66, MOCK-41-card, MOCK-41-nomark). It is
the checkpoint review's *Say it in Cantonese* card above, inside Chat: the same
`.speak-card`, `.sr-prompt-lbl` / `.sr-prompt-en`, `.sr-hidden`, mic, result
panels and `.sr-skip`, and the same two rules — **no replay of the learner's own
line before an attempt or a reveal** (DES-59), and **no verdict on a mismatch**
(DES-44), because a reply recalled from English can be good Cantonese without
matching the script. It walks the learner's turns only.

**`.recall-cue`** is the one new part: the other speaker's line, in view on the
learner's card so the reply has something to answer, with its own compact play
button. Same ground and 3px left edge as that speaker's bubble, so it reads as
*their line*, not as a new kind of panel; left-aligned inside the centred card,
because it is a quote, not a prompt. It plays once as each card opens — started
by the tap that opened the card, never by render, since a browser will not play
audio without a gesture. A chat that opens with the learner's line shows the
scene's title in the same slot (`.recall-cue-scene`), so the card keeps its
shape. **`.recall-bd`** centres the bubble's own `.breakdown-btn` under the result;
the panel is `.breakdown-panel`, shared with the transcript through
`renderLineBreakdown()`.

**Works without speech recognition.** With neither engine available the mic is
absent and *Show me the answer* is the path — which is also the quiet path on a
train. Not offered in a checkpoint conversation (DES-52).

### Docked bar — `.bar` › `.bar-inner`
Fixed above the tab bar, contents capped to `--measure`. **Built v118** (DES-22,
MOCK-20-B2), resolving a two-position question that had been open since the design
system was written: the continuation card and the docked bar did the same job in
flow versus fixed, and both had been approved at different times. The bar won,
because in flow the completion action sat below a twenty-card scroll — the one
action that advances the path was the one action you could not see.

**52px, not the 60px mockup 11 drew.** The button inside is 36px, under
`--tap-min`, but the *bar* is the tap target and it is 52px, so the effective hit
area clears the minimum. The forward action is a **ghost with a tinted node**, not
the fill mockup 11 drew — the quiz has its own filled action and §3.1 allows one
per screen.

**Path lessons only.** `getPathContext()` returns null for a standalone topic, so
the bar never appears on Topics, Review, Translate or the dashboard. It carries
**no path progress**: the context row and stage stepper at the top of the same
screen already show position (§3.4).

Three of the continuation's four states live here. The fourth, path complete,
stays in flow at the foot of the lesson — a path ending is worth more than a 52px
strip, and there is no forward action to dock.

`.content--docked` adds `--bar-h` to the bottom clearance, applied by `render()`
only when the bar is actually present.

### Watermark — `.wm`
The oversized character behind a band is **the word being studied, not
decoration**. `clamp()` against viewport width, 3.5% opacity, `pointer-events:none`.

> **One exception.** Where a band spans a whole *stage* rather than a single
> word — a checkpoint — there is no word to carry, and the band looks bare
> without one. It carries a fixed character instead: **站 (zaam6)**, a stop on a
> journey, chosen over 關 (gwaan1) because 關 (gwaan1) also means barrier and §3.8 is
> explicit that a checkpoint is not a gate you must pass. On a milestone surface
> the watermark tints `--milestone` at 7.5% rather than `--ink` at 3.5%, so it
> belongs to the state rather than sitting on it as a stray grey glyph.
>
> Naming this exception is what stops the next hardcoded character appearing
> somewhere else. The hero shipped a hardcoded 字 (zi6) for months — which is in
> fact *correct* for exactly one stage, `beginner-s1` "First Words", and is very
> likely how it ended up applied to all of them.

### Dashboard — `.dash-wrap`
Home. Composed entirely from the primitives above; it introduces no new
primitive. Block order, each preceded by a `.section-label`:

**hero → path progress → review → jump-to**

- **Hero** is `.card` plus `--emph` (a lesson) or `--milestone` (a checkpoint),
  carrying `.wm`, `.eyebrow`, a stage line, a title and one `.btn--primary` /
  `.btn--milestone`. **The 3px left rule carries the state**; the hero is
  deliberately not a filled band. See the note under §1.4 for why milestone
  cannot fill here, and `14-dashboard.html` for the rejected option.
- **Path progress** is one `.card.list` with a `.list-row` per path, each with a
  `.track`. Two paths measured identically are a set, not two things — they
  previously had a separately tinted card each, built on two hues outside the
  palette.
- **Review** is a `.card--interactive` row with a count badge.
- **Jump-to** is `.card--interactive` tiles in an `auto-fill` grid.

One fill on the screen: the hero's action. Tab bar at the bottom, because Home
is a top-level destination (§3.10).

### Variants — `.quiz-ms`, `.cp-convo`
`renderQuizCore` and `renderConversation` are reused by checkpoint activities.
Milestone chrome is applied by **one class on the wrapper**, with CSS deriving
the treatment. **Do not reintroduce a colour or variant argument to a render
function to achieve this** — that is the exact mechanism §3.5 exists to prevent.

---

## 3. Rules

These are the laws. Breaking one is how the app drifted the first time.

### 3.1 One filled button per screen
Exactly one filled button visible at any moment; ghost everything else. The fill
marks the single next action. If two things are filled, one of them is wrong.

This is why the quiz's big listen button is a tint wash rather than a fill —
once a question is answered, "Next" appears — and why the speak-mode stop button
is a ghost rather than a filled red.

### 3.2 Emphasis is a 3px left rule
When something must be louder than its neighbours it gets `--edge-emph` on the
left — not a bigger shadow, not a brighter fill. Used identically by next-up
steps, checkpoint cards, the dashboard hero and the quiz teaching panel.

### 3.3 Repeating content is a list, not cards
Cards are for distinct things. Sets go in one card as rows.

### 3.4 One progress indicator per fact
The contextual hairline tracks **stage** progress, not whole-path progress — so
it moves visibly across five topics rather than creeping 2% per lesson across 41.
Two bars measuring *different things* a centimetre apart was the single biggest
source of incoherence in the previous build.

> **Clarified 2026-07-28.** The rule is one indicator *per fact*, and sibling
> facts share one form. The dashboard shows a `.track` per path; those are two
> instances of one fact in one list, not two competing indicators. What remains
> forbidden is the original defect: two bars measuring different quantities on
> the same screen.

> **The hairline is retired (DES-24, v121), and the reason sharpens this rule.**
> The paragraph above defends the hairline against a *whole-path* bar, and that
> argument was right. It was never an argument for keeping the hairline alongside
> the **stage stepper**, which sits directly below it and reports the same fact
> node by node — one indicator per fact, measured twice. The failure only became
> visible at 100%: the fill spanned the full width and read as a divider rather
> than as progress, which is how it was reported. **A redundant indicator is not
> merely redundant — it has states its sibling does not, and those states are
> unreviewed.** Before adding a second view of one quantity, check whether the
> first already answers it more precisely. `.segs` was considered as a replacement
> and rejected: it is `--milestone`, and milestone means checkpoint (§4).

### 3.5 No colour passed into render functions
No `render*(…, color)` parameters, no `style="background:${color}"`. Category
accents were switched off as a decision; the wiring outlived it. Everything is
class-driven.

**As of phase 2 this is fully enforced: zero injection sites, zero render
functions taking a colour.** The only remaining colour interpolations are the six
`TONES` values, which are content (§1.4).

Note that removing a colour parameter can leave a live `${color}` in the body.
`node --check` will pass it — it is valid syntax and a runtime `ReferenceError`.
Scan every function body after changing a signature.

### 3.5b Tier is a position, not a choice
**Added v121 (DES-28/29).** The tier control is a *ladder*: the meta line under
the lesson title states where the learner is standing, and offers the adjacent
rungs — never the whole set. It is not a one-of-N chooser, and the reason is
structural rather than aesthetic: a chooser here sits directly on `.tabs` and
reads as a hierarchy between two axes that are unrelated. **Tier is content
scope; the subtabs are view.** Neither contains the other.

The useful consequence is that **no new selected-state language enters the
system**, because there is no selected state. That matters more than it sounds:
underline, top border, outline and fill are all already spoken for by `.tab--on`,
`.tabs--top .tab--on`, `.pill--on` and `.node--current`, and three of the four are
spoken for by a chooser. There was very little room left to invent in.

Inside a path the rungs are absent entirely and the move is offered at the foot
instead. Every tier of every topic belongs to exactly one path, so **switching
tier always crosses paths** — a consequence too large for an inline control that
looks like a filter. `.xref` names the destination path before the move is taken.

> **Reopening condition.** The ladder assumes tiers are **ordered and adjacent** —
> a depth scale, where the only sensible moves from tier 2 are to 1 and 3. If
> tiers ever become parallel *variants* rather than depths, a chooser is correct
> and this decision should be reopened; MOCK-23-A (tinted chips) is the drawn
> alternative. `tools/tier-harness.js` asserts the data half of the premise, but
> nothing can assert the semantic half — that is a judgement to revisit, not a
> check to run.

### 3.6 Emoji
Not in titles, section headers, result screens, or path step rows. Kept where
they are genuine wayfinding — **the Topics category grid**, where one icon per
topic aids scanning a large set. Everywhere else they undercut the typography.

> **Enforced at v121 (DES-27).** The rule was written at v95 and four of
> `renderPageHeader()`'s seven call sites still passed an emoji (📖 Topics, 🗂️
> Word Review ×2, 🌐 Translate ×2, 🛤️ Learning Path), the path cards carried
> 🌱 🌿 🌳, and the path timeline header repeated the card's icon. **The emoji
> parameter is now removed from the signature rather than passed as `''`** — a
> parameter that exists is an invitation to use it, and re-deciding the exception
> at each call site is how six of them drifted. The Topics *grid* keeps its
> per-topic icons; that is the exception and it is untouched. Note the path cards
> failed the wayfinding test twice over: there are three of them, and the level
> was already named in the section header directly above **and** in the card
> title, so the sprout decorated a word that was on screen twice already.

> **Swept at v124 (DES-31, DES-32) — the rule now holds everywhere but one
> place.** DES-27 closed the page headers; measuring the rest found **33**
> pictographic sites in `render.js`, where BACKLOG.md had recorded five. Roughly
> half were removed outright (section headings, speak-mode status lines, the
> sentence hints, the Translate flags, `🔓` on `.cp-optional`, `🎉` on the
> path-complete toast); the rest were replaced with `ICON_PATHS` entries where the
> glyph was doing affordance work (the mic ×4, the record dot, `🔊` in the quiz
> direction toggle, `🧩`/`🎙` on the conversation controls, `📖`/`💬` on the
> checkpoint activity cards). `🔍 word breakdown` took a `▾` disclosure chevron
> rather than a new search icon, matching `.s-chip-chev` immediately below it.
>
> **The single survivor is `📚 All Categories` in the category filter, and the
> reason is technical rather than aesthetic:** the filter is a native `<select>`
> and an `<option>` accepts text only, so no icon can go there. Its siblings
> already carry the per-category icons from `categories.json` — the Topics
> category vocabulary this rule exempts — so removing one and leaving the rest
> would read as a rendering fault. **This exception is bound to the element, not
> to the label: if the filter stops being a native select, it expires.**
>
> The result screens named in the rule above are now genuinely clear. `.result-emoji`
> and `.review-empty-emoji` are retired in favour of `.result-mark` /
> `.result-mark--good` (DES-32), one component serving the Word Review done
> screen, both Review empty states and the quiz result.

> **Corrected 2026-07-28.** This previously read "the dashboard topic grid".
> There is no topic grid on the dashboard: the function then called
> `renderHomeScreen()` renders the **Topics** destination, and `renderDashboard()`
> renders Home. The exception belongs to Topics. The dashboard's own emoji — two
> tile badges, the review icon, the path icons and a 🎉 in a title — fell outside
> it and were removed. **The misleading name was fixed at v105**
> (`renderTopicsScreen()`), and `state.homeView` — the same trap one layer down —
> at v119 (`state.topicsView`).

### 3.7 Jyutping
Every Chinese string is immediately followed by jyutping in brackets. Tone
colouring is applied by `colorJyutping()` and never by hand.

### 3.8 Completion is a deliberate act
Passing a quiz does not mark a lesson complete. A learner may run the quiz
twice before the conversation and once after; a quiz run is not a completion
event. The user decides when they have learned it.

### 3.9 Tabs hold destinations, not features
This is the rule that stops five tabs becoming eight. A tab is somewhere you
*switch to* mid-session. Settings, account, profile and subscription are
occasional, so they live behind the header corner regardless of how many features
the app grows. Most new features also land *inside* an existing destination
rather than beside it. **Feature count and tab count are not the same axis.**

If genuine pressure comes, the headroom is **Translate** — a utility, not a
learning destination; you don't study in it. **Never add a "More" tab** — that
reinstates the hidden-menu problem the tab bar exists to solve.

**The fifth slot is undecided.** An earlier draft of this section gave the likely
future shape as Home / Path / Topics / Review / **You**, which contradicts the
paragraph above: if account, profile and subscription live behind the header corner
regardless of feature count, a "You" tab has nothing to hold unless it means
*progress and stats* — a destination that does not exist yet. Meanwhile Translate
occupies slot five today. So the shape is Home / Path / Topics / Review / Translate
until a stats destination exists and earns the swap. Recorded rather than resolved,
because it needs the tab bar in use to judge.

### 3.10 The tab bar is always visible
**The tab bar shows on every screen**, including topics and checkpoints. It is the
app's main menu; hiding the main menu inside the screens where you spend the most
time makes those screens feel like dead ends, and leaves no visible route to a
top-level destination.

| Screen | Bottom |
|---|---|
| Home, Path, Topics, Review, Translate | Tab bar |
| Topic (Learn / Chat / Quiz) | Tab bar |
| Checkpoint hub and activities | Tab bar |
| Path timeline | Tab bar |

> **Amended 2026-08-01, and this reverses what the rule used to say.** It
> previously read *"bottom chrome is exclusive"*: tab bar at top-level
> destinations, docked action bar inside topics and checkpoints, tab bar hidden,
> because together they are 118px on an 812px screen and two competing "what now"
> zones stacked. That reasoning is sound — **but at v117 the docked action bar did
> not yet exist.** What had shipped was MOCK-10-cont, the continuation card, which
> is in-flow (`margin: var(--sp-5) 0`) and scrolls with the content, so nothing was
> fixed to the viewport bottom except the tab bar. Implementing the old rule at v117
> would have hidden the main menu to avoid colliding with something that did not
> exist. The exclusivity reasoning was never wrong; it was written for a layout that
> had not arrived.
>
> **MOCK-11-bar was then built at v118, and the collision is real.** The rule did
> not come back into force, because DES-22 answered it the other way: the bar was
> slimmed to 52px rather than the tab bar being hidden, so both are present and
> bottom chrome totals 98px inside path lessons. The icons-only fallback (MOCK-20-D,
> ~34px, no labels, 86px total) is **held as a known lever, not rejected** — it
> costs five primary nav targets under `--tap-min` and makes the main menu change
> shape by screen, which is not worth spending before knowing the stack is a
> problem in use.
>
> **The sequence is the lesson.** For four phases this rule governed a collision
> between one real element and one imaginary one, and nothing flagged it, because a
> rule about two unbuilt things is not wrong until you build the first. When
> implementing a rule, check that both sides of it exist.

**Every scrolling wrapper must clear the bar.** `.content`, `.topics-wrap`,
`.translate-wrap` and `.dash-wrap` each carry
`calc(var(--tabbar-h) + var(--sp-5) + env(safe-area-inset-bottom, 0px))` as
bottom padding. A new full-screen wrapper needs the same, or its last element is
unreachable — the bar is `position: fixed` and does not reserve its own space.

---

## 4. State semantics

Four states. Each means exactly one thing anywhere in the app.

| State | Token | Means | Used by |
|---|---|---|---|
| **Current** | `--brand` | The thing to do next | Next-up step, active tier, active subtab, primary button, progress fill |
| **Done** | `--jade` / `--feedback-good` | Finished | Completed steps, correct answers, ticks |
| **Milestone** | `--milestone` | A checkpoint — an event, not a lesson | Checkpoint nodes, cards, hub, diamond progress |
| **Error** | `--feedback-bad` | A wrong answer | Quiz choices, quiz review rows |

Nothing else gets a colour. **If a new element seems to need a fifth state, it is
almost certainly one of these four under a different name.**

Things that are *not* states, and what they resolve to instead:

- **Availability** — a path being unlocked is not "current". Neutral border; the
  locked state already carries the difference.
- **Header chrome** — header controls use `--header-text`, not a body state.
- **A destructive control** — speak mode's Stop is a ghost with `--feedback-bad`
  text, not a filled red. A filled red would read as an error and break §3.1.
- **Absence** — the speak diagnostic's `missing` status is `--muted-dark`. A
  syllable you did not say is absent, not incorrect.
- **Category** — Topics, paths and tiles get no accent hue at all (§3.5).

Note on milestone vs error: both are deep reds, and they must never meet.
`renderCheckpointWords` reuses `renderQuizCore` with checkpoint chrome, so during
a checkpoint quiz `--milestone` is already on the furniture — which is exactly
why the error colour is a separate, warmer, brighter red and not a reuse of
milestone.

---

## 5. Responsive

**Centred single column, not desktop layouts.** Deliberate: maintaining two or
three arrangements per screen costs more than it returns for an app studied
mostly on a phone. A well-executed centred column reads as intentional; a
stretched phone layout reads as broken.

| Concern | Rule |
|---|---|
| Column | One token — `--measure`. |
| Grids | `repeat(auto-fill, minmax(145px, 1fr))`. No fixed `1fr 1fr`. |
| Prose | Capped at `--measure-text`. |
| Full-bleed bands | Background spans viewport; inner content capped to `--measure`. |
| Watermark | `clamp()` against viewport width. |
| Media queries | Avoid. Prefer intrinsic sizing; container queries where a component genuinely must respond to its container. |

**Open:** phone landscape. Header + contextual row + stepper + bar ≈ 160px of
chrome against a 390px-tall viewport. Candidate fix: hide the stepper under
`@media (max-height: 450px)`. Blocked until phases 4–5 exist.

---

## 6. Migration — complete

Phase 2 retired everything in the original migration table, plus a good deal the
table had missed. Kept as a record of what the drift looked like, so it is
recognisable if it starts again.

| What | Replaced with |
|---|---|
| `CP_GOLD`, `GOLD_HERO` (both `#B7861E`), `#e4d4ad`, `#8a6716` | `--milestone` and its tint/edge |
| `BRAND_ACCENT = '#C2410C'` in `data.js` | `--brand` |
| `THEME` (three `#FFFFFF` tokens) in `data.js` | `--parchment` / class-driven |
| `--gold` `#0369A1` across 28 sites — two states at once | Split per site into milestone / current / header chrome / neutral, then retired with `--gold-tint` and `--gold-text` |
| 78 hardcoded px radii + 19 `border-radius: 50%` | `--r-sm/md/lg/pill` |
| 67 cold greys `#333`–`#eee` | `--ink-soft` / `--muted-dark` / `--muted` / `--parchment-border` |
| Six invalid `var(--token)XX` values (hex alpha on a `var()`, so the whole declaration was dropped) | `color-mix()` or a real edge token. **The next-up step's glow and card shadow had never rendered.** |
| Five competing columns incl. `.path-timeline-wrap` | `--measure` |
| Three fixed `1fr 1fr` grids | `auto-fill minmax()`; `.choices` became a vertical stack |
| 8 render functions taking a `color` param, 37 injection sites | Class-driven; wrapper variants for checkpoints |
| 12 colourless `border: Npx solid;` relying on injection | Real token borders |
| Border widths 1.5 / 2 / 2.5px | 1px hairline + `--edge-emph` |
| Raw and cold-black `box-shadow` | `--elev-*`, or `color-mix()` for deliberate coloured press effects |
| `--topic-accent` and the `.topic-card::before` accent bar | Nothing — category accents were already switched off |
| `--font-cjk` (never declared) | `--font-serif` |
| `--brand-tint` as an error background | `--feedback-bad-tint` |
| `.path-bar` second progress bar, top-of-screen "Next step" | Phases 4–5 |
| `renderDrawer()`, `--drawer-*`, emoji nav icons | Phase 6 — **done v117** |
| `.bottom-nav`, `.nav-btn`, `.placeholder-screen`, `.speed-btn`, `.nav-sub-item` — five dead pockets, zero call sites between them | Phase 6 — **done v117** |

**Still outstanding:** `getPathContext()` returns `step`/`total` against the flat
41-lesson list with no stage. It needs stage name and position-within-stage —
scheduled as phase 4, a few lines in the context builder rather than new data
(`learning_paths.json` already has stages and `getStage()` exists).

---

## 7. Open decisions

- ~~**Product name, nameplate and logo.**~~ **Settled at v153**: the product is
  *Jyut*, with *Learn Cantonese* as its descriptor (DES-58); the nameplate is
  MOCK-36-pair and the icon MOCK-36-plain. See §2 Header.
- **Dashboard density — now due.** The converged Home reads quieter than its
  predecessor. Not adjusted at the time because it was the only fully converged
  screen in a half-converged app, so the comparison was unfair. **The rest of the
  app has caught up as of v120**, which is the condition this was waiting on.
- **Path button press effect.** `.path-btn-mark` / `.path-btn-next` keep a chunky
  `0 3px 0` solid-offset shadow. Colours tokenised, geometry untouched — now the
  least converged thing left visually.
- **Direction toggle labels** (`漢→EN` / `EN→漢` / `🔊→EN` (hon3 = Chinese)) inherited unchanged.
- **Landscape stepper** — see §5.
- ~~**Tab bar.**~~ Built v117 (MOCK-13-tabs). Visible on every screen per DES-21;
  §3.10's exclusivity rule was reversed rather than implemented. What remains open
  is the fifth slot, below.
- **The fifth tab slot** — Translate today, a stats destination later. See §3.9.
- ~~**Docked bar versus continuation card.**~~ Settled v118 (DES-22): the bar. The
  card is reduced to the path-complete state alone. The fill-versus-tint question
  that rode along with it is settled the same way — tint, per §3.1.
- ~~**Settings sheet panel.**~~ Built v117 (MOCK-19-sheet) — a bottom sheet sized
  to its contents, in the body palette rather than the header's. **The entry this
  replaces was wrong in two ways at once**, which is why it is worth keeping the
  correction visible: mockup 13's A and B are *drawer* panel variants, offered only
  if the drawer were kept, so no settings-sheet choice was ever lost; and the sheet
  had already shipped. `DESIGN_DECISIONS.md` corrected the first half on
  2026-07-31, and this line went on repeating it for a day — the shape STATUS.md
  warns about, where the prose travels and the correction does not.
- **Per-stage checkpoint watermark** — see BACKLOG.md. The fixed 站 (zaam6) is
  the deliberate default.

---

## 8. Provenance

Derived from a design pass over three key screens (Topic/Learn, Path +
Checkpoint, Quiz) plus the path-context and completion patterns, and a later
pass over the dashboard. The mockup files behind each decision:

| File | Decides |
|---|---|
| `04-topic-learn-v3-oxblood.html` | Topic/Learn reference page |
| `03-header-solid-options.html` | Header colour — Oxblood chosen from 8 |
| `05-path-and-checkpoint.html` | Path timeline, checkpoint hub, state system |
| `06-nextup-checkpoint-progress.html` | Next-up emphasis (C), checkpoint card (K2), progress (P1 + P2) |
| `07-diamond-progress.html` | Diamond progress geometry (A-soft) |
| `08-quiz.html` | Quiz states, result screen |
| `09-wrong-answer-options.html` | Error colour (W2, `#B42318`) |
| `10-path-context-in-topic-1.html` | Stage stepper (B), continuation card |
| `11-sticky-action-bar-1.html` | Docked bar; **subtab** behaviour matrix (not the tab bar's — see DESIGN_DECISIONS) |
| `12-quiz-docked-bar-2.html` | Continuation on the quiz, one-fill exception, "Next question" relabel |
| `13-application-nav-1.html` | Tab bar and settings sheet |
| `14-dashboard.html` | Dashboard composition, hero option C, 站 (zaam6) watermark |
| `15-control-vocabulary.html` | Circular control sizes (B), painted size vs touch target |
| `16-stepper-scale-and-checkpoint-context.html` | Stepper painted scale (S28), stage context on the checkpoint hub (H2) |
| `17-subtabs.html` | Subtab treatment — hairline rail, 2px active rule, equal widths (fill) |
| `27-sentence-speak.html` | Speak feedback on a sentence — sheet vs inline surface, whether Chat converges, and the forgiven-near-miss treatment (DES-38, DES-40, DES-42) |
| `28-checkpoint-sentences.html` | Checkpoint sentence review — hub card, listen-back vs produce modes, grading that never blocks, and the ring sampler (DES-44, DES-45) |
| `29-asr-numerals.html` | Recogniser numerals — value-aware folding, and whether "You said" shows the verbatim transcript or the folded characters (DES-48) |
| `../styleguide.html` | Live reference for everything above |

**Paths:** the mockups live in `docs/design/mockups/`, and `styleguide.html`
alongside them in `docs/design/`. **The table above is not complete**: it covers
mockups 01–17 plus 27 and 28, but 18–26 were never added to it as they were
built, and the "seventeen" figure it used to claim was wrong on both counts.
There are 28 mockup files committed as at 2026-08-31. Backfilling 18–26 is in
BACKLOG.md — it is left rather than guessed at, because a provenance row
invented after the fact is worse than a missing one.

**Phone-frame width: 412 CSS px, William's own device.** Adopted 2026-08-23 —
mockup 27 was first built at an arbitrary ~300px frame and redone at Pixel 10's
actual CSS viewport (412 × 924, confirmed against current published specs, not
assumed from an earlier Pixel). Every mockup from here on that draws a phone
frame uses `width:412px` for the frame; height is whatever the content needs,
not forced to 924. Earlier mockups are not being retrofitted.

**Phone-frame chrome is copied from the shipped markup, not redrawn from
memory — same rule as the metrics one above, one layer up.** The first pass of
mockup 27 also got the surrounding chrome wrong: the topic name sat in the
oxblood header (it never does — that's always "廣東話 / Cantonese Learner"),
the `.ctx` contextual row and the Learn/Chat/Quiz subtabs were missing
entirely, and the bottom tab bar had empty icons with the wrong tab lit. None
of this was the width — it went unnoticed until viewed on-device, next to the
real app, because at a glance an approximated header still "reads" as a
header. **Before drawing a phone frame, pull the real header, `.ctx` row,
subtabs and tab bar markup and icon paths from `render.js`/`data.js` and copy
them — don't approximate chrome that isn't the thing being decided.** Only the
part of the screen the mockup is actually arguing about should be invented;
everything around it should be indistinguishable from the app.

**A mockup is the argument; the styleguide is the record.** Three approved path
decisions were lost because they were settled in mockups 05–07 and never
transcribed, so nothing detected that the code had never implemented them and a
later session re-opened a closed question. When a mockup settles something, write
it into `styleguide.html` **and add a row to `docs/DESIGN_DECISIONS.md`** in the
same session. The register carries a built/not-built column precisely so this
failure is visible rather than silent.

**Referencing:** mockup options are `MOCK-NN-X` — the file number plus the option
label inside that file (`MOCK-06-K2`, `MOCK-07-Asoft`). Five of these mockups each
have an option labelled "B", so the prefix is what makes a reference unique.
Decisions settled without a mockup are `DES-NN`.

**A mockup's own matrix is not necessarily the matrix you think it is.** Mockup 11's
table is headed *Tab / state* and describes the topic's **subtabs**; §3.10's table is
headed *Screen / Bottom* and describes the **tab bar**. The register row for
MOCK-11-bar conflated the two for four phases, which scoped phase 5 as blocked on a
tab bar it never needed. Name which matrix a row means.
