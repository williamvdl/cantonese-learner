#!/usr/bin/env node
/* ---------------------------------------------------------------------------
 * validate-patterns.js — the archived pattern drills' own integrity check.
 *
 *     node archive/patterns/validate-patterns.js
 *
 * WHY THIS EXISTS
 * Until 2026-12-21 these checks ran inside tools/validate.js on every release,
 * though nothing in the app had loaded patterns.json since Patterns/Drills were
 * removed. Every word a batch moved or corrected failed the validator until a
 * drill was edited by hand. The file was archived and these checks lifted out
 * of validate.js unchanged (link, wid, did), so a revival starts from a working
 * check rather than a rewrite.
 *
 * NOTHING RUNS THIS. It is not a release check, and it is expected to fail as
 * the live words move on: a failure is the list of drills to re-link before a
 * revival, not a defect. Read README.md alongside it.
 * ------------------------------------------------------------------------- */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const TOPICS_DIR = path.join(ROOT, 'data', 'topics');
const PATTERNS = path.join(__dirname, 'patterns.json');

const errors = [];
const err = (cat, msg) => errors.push({ cat, msg });
const readJSON = p => JSON.parse(fs.readFileSync(p, 'utf8'));

// ── Load ── the live words, and the archived drills ─────────────────────────
const topics = {};
for (const f of fs.readdirSync(TOPICS_DIR).filter(f => f.endsWith('.json')).sort()) {
  try { topics[f.slice(0, -5)] = readJSON(path.join(TOPICS_DIR, f)); }
  catch (e) { err('parse', `topics/${f}: ${e.message}`); }
}
let patterns = { patterns: [] };
try { patterns = readJSON(PATTERNS); }
catch (e) { err('parse', `patterns.json: ${e.message}`); }

const allWords = [];
for (const [tk, t] of Object.entries(topics))
  for (const [rk, rv] of Object.entries((t && t.rounds) || {}))
    for (const w of (rv.words || [])) allWords.push({ tk, rk, w });
const anyId = allWords.some(x => 'id' in x.w);
const idIndex = {};
for (const { tk, rk, w } of allWords) if (w.id && !idIndex[w.id]) idIndex[w.id] = { tk, rk, w };

// ── LINK (pre-id integrity): every drill answer/distractor resolves to a real
//    word in one of the drill's tagged topics. Matches on `c` until wids exist. ─
function wordsInTopicByC(tk, c) {
  const out = [];
  const t = topics[tk];
  if (!t) return out;
  for (const [rk, rv] of Object.entries(t.rounds || {})) {
    for (const w of (rv.words || [])) if (w.c === c) out.push({ rk, w });
  }
  return out;
}
patterns.patterns.forEach((pat, pi) => {
  (pat.drills || []).forEach((d, di) => {
    const where = `pattern[${pi}] "${pat.label}" drill[${di}]`;
    const tags = d.topics || [];
    if (!tags.length) err('link', `${where}: no topics[]`);
    for (const tk of tags) if (!topics[tk]) err('link', `${where}: tagged topic "${tk}" does not exist`);
    const items = [d.answer, ...(d.distractors || [])].filter(Boolean);
    for (const it of items) {
      const hits = tags.flatMap(tk => wordsInTopicByC(tk, it.c).map(h => ({ tk, ...h })));
      if (!hits.length) err('link', `${where}: "${it.c}" not found in tagged topic(s) ${JSON.stringify(tags)}`);
    }
  });
});

// ── WID checks (phase-aware) ──────────────────────────────────────────────────
const drillItems = [];
patterns.patterns.forEach((pat, pi) =>
  (pat.drills || []).forEach((d, di) => {
    [['answer', d.answer], ...((d.distractors || []).map((x, k) => [`distractor[${k}]`, x]))]
      .forEach(([slot, it]) => { if (it) drillItems.push({ pi, di, label: pat.label, tags: d.topics || [], slot, it }); });
  }));
const anyWid = drillItems.some(x => 'wid' in x.it);
if (anyWid) {
  if (!anyId) err('wid', `drills carry wid but words have no id — mint ids first (Phase 1)`);
  for (const { pi, di, label, tags, slot, it } of drillItems) {
    const where = `pattern[${pi}] "${label}" drill[${di}] ${slot}`;
    if (!('wid' in it)) { err('wid', `${where}: missing wid (wids are all-or-nothing once introduced)`); continue; }
    const ref = idIndex[it.wid];
    if (!ref) { err('wid', `${where}: wid "${it.wid}" does not resolve to any word`); continue; }
    if (!tags.includes(ref.tk)) err('wid', `${where}: wid "${it.wid}" lives in "${ref.tk}", not in tagged topic(s) ${JSON.stringify(tags)}`);
    // Identity anchors must match the referenced word exactly. NOTE: `e` is
    // deliberately NOT checked — a drill's English is authored to read inside its
    // sentence ("I like dogs"), which legitimately differs from the standalone
    // vocab headword ("Dog"). c + j pin identity; e is drill-owned display text.
    for (const f of ['c', 'j']) {
      if (it[f] !== ref.w[f]) err('wid', `${where}: ${f} "${it[f]}" != referenced word's ${f} "${ref.w[f]}" (wid ${it.wid})`);
    }
  }
}

// ── DID checks (phase-aware): once any drill has a `did`, all must; well-formed,
//    globally unique; _didSeq high-water mark covers the max in use. ───────────
const allDrills = [];
patterns.patterns.forEach((pat, pi) => (pat.drills || []).forEach((d, di) => allDrills.push({ pi, di, label: pat.label, d })));
const anyDid = allDrills.some(x => 'did' in x.d);
if (anyDid) {
  const didSeen = {};
  let maxN = 0;
  for (const { pi, di, label, d } of allDrills) {
    const where = `pattern[${pi}] "${label}" drill[${di}]`;
    if (!('did' in d)) { err('did', `${where}: no did (dids are all-or-nothing once introduced)`); continue; }
    if (!/^drill-\d{3,}$/.test(d.did)) err('did', `${where}: malformed did "${d.did}"`);
    if (didSeen[d.did]) err('did', `duplicate did "${d.did}"`);
    else didSeen[d.did] = true;
    const n = parseInt(d.did.slice(d.did.lastIndexOf('-') + 1), 10);
    if (n > maxN) maxN = n;
  }
  if (typeof patterns._didSeq !== 'number') err('did', `patterns.json: drills carry dids but file has no _didSeq high-water mark`);
  else if (patterns._didSeq < maxN) err('did', `patterns.json: _didSeq (${patterns._didSeq}) is below the highest did in use (${maxN})`);
}

// ── Report ───────────────────────────────────────────────────────────────────
const nDrills = allDrills.length;
console.log(`Archived pattern drills — ${patterns.patterns.length} patterns, ${nDrills} drills, ${drillItems.length} drill items`);
if (anyWid) console.log(`  wids assigned: ${drillItems.filter(x => 'wid' in x.it).length}/${drillItems.length}`);
if (anyDid) console.log(`  dids assigned: ${allDrills.filter(x => 'did' in x.d).length}/${nDrills}`);
if (!errors.length) { console.log('\n✓ the drills still link to the live words'); process.exit(0); }
const byCat = {};
for (const e of errors) (byCat[e.cat] = byCat[e.cat] || []).push(e.msg);
console.log(`\n✗ ${errors.length} drill item(s) no longer match the live words — re-link before a revival:`);
for (const [cat, msgs] of Object.entries(byCat)) {
  console.log(`\n  [${cat}] ${msgs.length}`);
  for (const m of msgs) console.log(`    - ${m}`);
}
process.exit(1);
