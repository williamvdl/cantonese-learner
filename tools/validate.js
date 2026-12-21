#!/usr/bin/env node
/* ---------------------------------------------------------------------------
 * validate.js — data integrity check for the Cantonese Learner data set.
 *
 * Vanilla Node, zero dependencies (ruthless boringness). Run from repo root:
 *     node tools/validate.js
 *
 * It is PHASE-AWARE so the same script stays green through the whole stable-IDs
 * migration:
 *   - STRUCTURAL checks always run (this is the baseline; green on v50).
 *   - ID checks run once ANY word carries an `id`. Rule: all-or-nothing — once
 *     a single word has an id, every word must.
 *
 * The pattern drills are not checked here. data/patterns.json was archived on
 * 2026-12-21 (archive/patterns/) with its link, wid and did checks, which ran
 * here though nothing in the app loaded the file. They live in
 * archive/patterns/validate-patterns.js, which no release runs.
 *
 * Exit code 0 = all green, 1 = at least one error (suitable for a pre-deploy gate).
 * ------------------------------------------------------------------------- */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TOPICS_DIR = path.join(ROOT, 'data', 'topics');

const ID_RE = /^[a-z][a-z0-9]*-\d{3,}$/;          // e.g. greetings-001
const idPrefix = id => id.slice(0, id.lastIndexOf('-'));
const idNum    = id => parseInt(id.slice(id.lastIndexOf('-') + 1), 10);

const errors = [];
const err = (cat, msg) => errors.push({ cat, msg });
const readJSON = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const isNonEmptyStr = v => typeof v === 'string' && v.trim().length > 0;

// ── Load ────────────────────────────────────────────────────────────────────
const topicFiles = fs.readdirSync(TOPICS_DIR).filter(f => f.endsWith('.json')).sort();
const topics = {};                 // key -> parsed topic file
for (const f of topicFiles) {
  const key = f.slice(0, -5);
  try { topics[key] = readJSON(path.join(TOPICS_DIR, f)); }
  catch (e) { err('parse', `topics/${f}: ${e.message}`); }
}

// Flatten every word occurrence once: { topicKey, round, w (the object) }
const allWords = [];
for (const [tk, t] of Object.entries(topics)) {
  if (!t || typeof t !== 'object') continue;
  for (const [rk, rv] of Object.entries(t.rounds || {})) {
    for (const w of (rv.words || [])) allWords.push({ tk, rk, w });
  }
}

// ── STRUCTURAL ────────────────────────────────────────────────────────────────
for (const [tk, t] of Object.entries(topics)) {
  if (!t || typeof t !== 'object') continue;
  if (!t.meta || !isNonEmptyStr(t.meta.label)) err('structural', `${tk}: missing meta.label`);
  if (!t.rounds || typeof t.rounds !== 'object') { err('structural', `${tk}: missing rounds`); continue; }
  for (const [rk, rv] of Object.entries(t.rounds)) {
    if (!Array.isArray(rv.words)) err('structural', `${tk} r${rk}: words is not an array`);
  }
}
for (const { tk, rk, w } of allWords) {
  for (const f of ['c', 'j', 'e']) {
    if (!isNonEmptyStr(w[f])) err('structural', `${tk} r${rk}: word missing "${f}" (${JSON.stringify(w)})`);
  }
}

// ── ID checks (phase-aware) ──────────────────────────────────────────────────
const anyId = allWords.some(x => 'id' in x.w);
const idIndex = {};   // id -> { tk, rk, w }
if (anyId) {
  // all-or-nothing
  for (const { tk, rk, w } of allWords) {
    if (!('id' in w)) { err('id', `${tk} r${rk}: word "${w.c}" has no id (ids are all-or-nothing once introduced)`); continue; }
    if (!ID_RE.test(w.id)) err('id', `${tk} r${rk}: malformed id "${w.id}"`);
    if (idIndex[w.id]) err('id', `duplicate id "${w.id}" (in ${idIndex[w.id].tk} and ${tk})`);
    else idIndex[w.id] = { tk, rk, w };
  }
  // high-water mark per topic file: any id minted under this file's prefix must
  // be <= the file's _idSeq, and _idSeq must cover the max. Protects append-only.
  for (const [tk, t] of Object.entries(topics)) {
    const owned = allWords.filter(x => 'id' in x.w && idPrefix(x.w.id) === tk).map(x => idNum(x.w.id));
    if (!owned.length) continue;
    const maxN = Math.max(...owned);
    if (typeof t._idSeq !== 'number') {
      err('id', `${tk}: words carry "${tk}-NNN" ids but file has no _idSeq high-water mark`);
    } else if (t._idSeq < maxN) {
      err('id', `${tk}: _idSeq (${t._idSeq}) is below the highest id number in use (${maxN})`);
    }
  }
}

// ── SID checks (phase-aware): once any sentence has a `sid`, all must; well-formed,
//    globally unique; per-topic _sidSeq covers the max. ────────────────────────
const allSentences = [];
for (const [tk, t] of Object.entries(topics)) {
  for (const [rk, rv] of Object.entries(t.rounds || {}))
    for (const s of (rv.sentences || [])) allSentences.push({ tk, rk, s, t });
}
const anySid = allSentences.some(x => 'sid' in x.s);
if (anySid) {
  const sidSeen = {};
  const maxByTopic = {};
  for (const { tk, rk, s } of allSentences) {
    if (!('sid' in s)) { err('sid', `${tk} r${rk}: sentence "${s.c}" has no sid (all-or-nothing)`); continue; }
    if (!/^[a-z][a-z0-9]*-t\d+-s\d{2,}$/.test(s.sid)) err('sid', `${tk} r${rk}: malformed sid "${s.sid}"`);
    if (sidSeen[s.sid]) err('sid', `duplicate sid "${s.sid}"`);
    else sidSeen[s.sid] = true;
    const n = parseInt(s.sid.slice(s.sid.lastIndexOf('-') + 1).replace(/\D/g, ''), 10);
    maxByTopic[tk] = Math.max(maxByTopic[tk] || 0, n);
  }
  for (const [tk, maxN] of Object.entries(maxByTopic)) {
    const t = topics[tk];
    if (typeof t._sidSeq !== 'number') err('sid', `${tk}: sentences have sids but no _sidSeq high-water mark`);
    else if (t._sidSeq < maxN) err('sid', `${tk}: _sidSeq (${t._sidSeq}) below highest sid number in use (${maxN})`);
  }
}

// ── AGREEMENT: app.js SPEAK_FINAL_PARTICLES vs data/topics/particles.json ─────
// fuzzyMatch() treats a differing sentence-final particle as free, and needs the
// particle set at runtime — but app.js cannot read a topic file at load time, so
// the set is a literal there. A hand-copied list drifts silently against the data
// it mirrors, which is the root cause of several past defects, so the agreement is
// asserted here instead of trusted.
{
  const APP = path.join(ROOT, 'app.js');
  try {
    const src = fs.readFileSync(APP, 'utf8');
    const m = src.match(/const SPEAK_FINAL_PARTICLES = new Set\(\[([^\]]*)\]\)/);
    if (!m) err('agreement', 'app.js: SPEAK_FINAL_PARTICLES not found — fuzzyMatch\'s free-particle rule may have been removed without updating this check');
    else {
      const inApp = new Set((m[1].match(/'([^']+)'/g) || []).map(x => x.slice(1, -1)));
      const pj = topics['particles'];
      if (!pj) err('agreement', 'data/topics/particles.json missing — cannot verify SPEAK_FINAL_PARTICLES');
      else {
        const inData = new Set(
          Object.values(pj.rounds || {}).flatMap(r => (r.words || []).map(w => w.c)));
        for (const c of inData)
          if (!inApp.has(c)) err('agreement', `particle ${c} is in particles.json but missing from app.js SPEAK_FINAL_PARTICLES`);
        for (const c of inApp)
          if (!inData.has(c)) err('agreement', `particle ${c} is in app.js SPEAK_FINAL_PARTICLES but not in particles.json`);

        // SPEAK_PARTICLE_VARIANTS holds spellings the recogniser emits for a
        // particle the corpus writes differently. They are deliberately NOT
        // taught, so the mirror above must not absorb them — assert both halves
        // of that: the variant stays out of the lesson, and the canonical form
        // it maps to is a real taught particle rather than a typo.
        const vm = src.match(/const SPEAK_PARTICLE_VARIANTS = new Map\(\[([\s\S]*?)\]\)/);
        if (vm) {
          const pairs = [...vm[1].matchAll(/\['([^']+)',\s*'([^']+)'\]/g)];
          for (const [, variant, canonical] of pairs) {
            if (inData.has(variant))
              err('agreement', `${variant} is an ASR variant in app.js but is also taught in particles.json — one of the two is wrong`);
            if (!inApp.has(canonical))
              err('agreement', `ASR variant ${variant} maps to ${canonical}, which is not in SPEAK_FINAL_PARTICLES`);
          }
        }
      }
    }
  } catch (e) { err('agreement', `could not read app.js: ${e.message}`); }
}

// ── AGREEMENT: chrome colours across index.html, manifest.json and styles.css ──
// The status bar and splash colours can't read CSS variables, so they are hex
// literals in two files that must agree with each other and with the palette.
// Before v153 they had drifted three ways (#1A1815, #1a1a2e, and the oxblood
// header) with nothing to notice. Same shape as the particle mirror above: a
// hand-copied value, asserted rather than trusted.
{
  try {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const css  = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
    const man  = readJSON(path.join(ROOT, 'manifest.json'));
    const norm = v => (v || '').trim().toLowerCase();
    const meta = (html.match(/<meta name="theme-color" content="([^"]+)"/) || [])[1];
    const headerBg = (css.match(/--header-bg:\s*(#[0-9A-Fa-f]{6})/) || [])[1];
    if (!meta) err('agreement', 'index.html: <meta name="theme-color"> not found');
    else if (norm(meta) !== norm(man.theme_color))
      err('agreement', `status bar colour disagrees: index.html theme-color ${meta}, manifest.json theme_color ${man.theme_color}`);
    if (!headerBg) err('agreement', 'styles.css: --header-bg not found');
    else if (norm(man.background_color) !== norm(headerBg))
      err('agreement', `splash colour ${man.background_color} (manifest.json background_color) is not --header-bg ${headerBg} — the icon ground and splash should match`);
  } catch (e) { err('agreement', `could not check chrome colours: ${e.message}`); }
}

// ── Report ────────────────────────────────────────────────────────────────────
const phase = anyId ? 'ids present' : 'baseline (no ids)';
console.log(`Cantonese data validator — ${phase}`);
console.log(`  topics: ${Object.keys(topics).length}  words: ${allWords.length}`);
if (anyId) console.log(`  ids assigned: ${allWords.filter(x => 'id' in x.w).length}/${allWords.length}`);
if (anySid) console.log(`  sids assigned: ${allSentences.filter(x => 'sid' in x.s).length}/${allSentences.length}`);

if (!errors.length) { console.log('\n✓ ALL CHECKS PASS'); process.exit(0); }
const byCat = {};
for (const e of errors) (byCat[e.cat] = byCat[e.cat] || []).push(e.msg);
console.log(`\n✗ ${errors.length} ERROR(S):`);
for (const [cat, msgs] of Object.entries(byCat)) {
  console.log(`\n  [${cat}] ${msgs.length}`);
  msgs.slice(0, 40).forEach(m => console.log(`    - ${m}`));
  if (msgs.length > 40) console.log(`    … +${msgs.length - 40} more`);
}
process.exit(1);
