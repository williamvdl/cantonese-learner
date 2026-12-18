// ===================================================================
// app.js — state, logic, helpers
// Loaded SECOND (after data.js). Word Review storage, helpers, state,
// audio, translation, speech recognition.
// ===================================================================

// ── Word Review storage layer ─────────────────────────────────────────────────
// ALL persistent access for the Word Review bin goes through these functions.
// They now sit on top of the storage module (storage.getWordReview / setWordReview)
// rather than touching localStorage directly. Public functions below keep their
// signatures unchanged, so no caller needed updating.
//
// Stored payload shape (under STORAGE_KEYS.wordReview, versioned envelope, v2):
//   { everUsed: bool, entries: [ {wid, topicKey, round, wordC, missCount, correctCount, addedAt} ] }
// Entry identity = `wid` (the stable word id), which survives text edits and the
// eventual cloud move. topicKey/round are kept for display grouping; wordC is kept
// as a display fallback and as the resolution hint used to heal pre-v2 entries that
// don't yet carry a wid. A word missed in two topics = two entries (different wids).
const REVIEW_GRADUATE_AT = 3;   // consecutive correct (in review) to clear a word

// Does this stored entry refer to the same word as the given identity? Prefers the
// stable wid on both sides; falls back to topicKey|round|wordC for legacy entries
// that predate wid (or that haven't been healed yet).
function _entryMatches(e, wid, topicKey, round, wordC) {
  if (wid && e.wid) return e.wid === wid;
  return e.topicKey === topicKey && e.round === round && e.wordC === wordC;
}

// Internal: read the bin payload. Sync under the hood (storage cache) but kept
// async so the public API and all callers stay unchanged.
async function _readReviewStore() {
  const data = storage.getWordReview() || { everUsed: false, entries: [] };
  return {
    everUsed: !!data.everUsed,
    entries: Array.isArray(data.entries) ? data.entries : [],
  };
}

// Internal: persist the bin payload via the storage module.
async function _writeReviewStore(data) {
  await storage.setWordReview(data);
}

// Return all bin entries (array).
async function getBin() {
  return (await _readReviewStore()).entries;
}

// Record a missed word. New word → new entry (storing its stable wid). Already-binned
// word → missCount++, correctCount reset to 0 (a fresh miss undoes review progress).
// `wid` is the word's stable id (word.id), passed by the caller which already holds
// the word object. A re-missed pre-v2 entry gets its wid healed here.
async function addMiss(wid, topicKey, round, wordC) {
  const data = await _readReviewStore();
  data.everUsed = true;
  const existing = data.entries.find(e => _entryMatches(e, wid, topicKey, round, wordC));
  if (existing) {
    if (wid && !existing.wid) existing.wid = wid;   // heal legacy entry on re-miss
    existing.missCount += 1;
    existing.correctCount = 0;
  } else {
    data.entries.push({
      wid: wid || null,
      topicKey, round, wordC,
      missCount: 1,
      correctCount: 0,
      addedAt: Date.now(),
    });
  }
  await _writeReviewStore(data);
}

// Record a review-session result for one entry. Correct → correctCount++, and if
// it reaches REVIEW_GRADUATE_AT the entry is removed (graduated). Wrong → reset to 0.
// Returns { graduated: bool } so the caller can show feedback.
async function recordReviewResult(wid, topicKey, round, wordC, wasCorrect) {
  const data = await _readReviewStore();
  const entry = data.entries.find(e => _entryMatches(e, wid, topicKey, round, wordC));
  if (!entry) { return { graduated: false }; }
  let graduated = false;
  if (wasCorrect) {
    entry.correctCount += 1;
    if (entry.correctCount >= REVIEW_GRADUATE_AT) {
      data.entries = data.entries.filter(e => e !== entry);
      graduated = true;
    }
  } else {
    entry.correctCount = 0;
  }
  await _writeReviewStore(data);
  return { graduated };
}

// Remove an entry outright — used to silently drop words that can no longer be
// resolved (their word id / topic / round no longer exists in the topic JSON).
async function dropBinEntry(wid, topicKey, round, wordC) {
  const data = await _readReviewStore();
  data.entries = data.entries.filter(e => !_entryMatches(e, wid, topicKey, round, wordC));
  await _writeReviewStore(data);
}

// Stats for the menu badge and empty-state logic.
// liveCount = words currently in the bin; everUsed = bin has been used at least once.
async function getReviewStats() {
  const data = await _readReviewStore();
  return { liveCount: data.entries.length, everUsed: data.everUsed };
}

// ── Round accessors — single point of truth for "what content is in topic+round" ──
// These assume the topic has been loaded; return safe defaults otherwise.
function getAvailableRounds(topic) {
  return store.availableRounds(topic);
}
function getRoundWords(topic, round) {
  return store.roundData(topic, round)?.words || [];
}
function getRoundSentences(topic, round) {
  return store.roundData(topic, round)?.sentences || [];
}
function getRoundConvo(topic, round) {
  return store.roundData(topic, round)?.convo || null;
}
// The conversation the chat UI should render: the checkpoint consolidation convo
// when the checkpoint Conversation activity is open, otherwise the current
// topic/round convo. Lets the existing chat renderer + handlers serve both
// unchanged — they call this instead of getRoundConvo directly.
function activeConvoSource() {
  if (state.checkpoint && state.checkpointAct === 'convo') {
    const cp = getStageCheckpoint(state.checkpoint.pathKey, state.checkpoint.stageId);
    if (cp && cp.convo) return store.pathConvo(cp.convo);
    return null;
  }
  return getRoundConvo(state.topic, state.currentRound);
}
function getRoundNote(topic, round) {
  return store.roundData(topic, round)?.note || null;
}
function getTopicsByCategory(categoryKey) {
  return store.topicsByCategory(categoryKey);
}

// ── Lesson shape helper ──
// Synthesises the legacy { label, icon, color, words, note } object that the
// existing render functions expect, drawn from the cached topic file.
// Falls back to index metadata if topic file isn't loaded yet.
function lessonShape(key) {
  const meta = store.topicMeta(key);
  if (!meta) return { label: '', icon: '', color: '#888', words: [], note: null };
  const r1 = store.roundData(key, 1) || {};
  return {
    label: meta.label,
    icon:  meta.icon,
    color: meta.color,
    words: r1.words || [],
    note:  r1.note  || null,
  };
}

const TONES = {
  "1":{"color":"#E74C3C","desc":"High level",  "ex":"詩 si1"},
  "2":{"color":"#E67E22","desc":"High rising", "ex":"史 si2"},
  "3":{"color":"#c8a200","desc":"Mid level",   "ex":"試 si3"},
  "4":{"color":"#27AE60","desc":"Low falling", "ex":"時 si4"},
  "5":{"color":"#2980B9","desc":"Low rising",  "ex":"市 si5"},
  "6":{"color":"#8E44AD","desc":"Low level",   "ex":"事 si6"},
};

// ── Audio ─────────────────────────────────────────────────────────────────────
let _voices = null;

function loadVoices() {
  return new Promise(resolve => {
    const v = window.speechSynthesis.getVoices();
    if (v.length > 0) { _voices = v; resolve(v); return; }
    const handler = () => {
      _voices = window.speechSynthesis.getVoices();
      resolve(_voices);
      window.speechSynthesis.removeEventListener('voiceschanged', handler);
    };
    window.speechSynthesis.addEventListener('voiceschanged', handler);
    setTimeout(() => { _voices = window.speechSynthesis.getVoices(); resolve(_voices); }, 2500);
  });
}

// Normalise a voice's lang tag for comparison. Browsers report BCP-47 tags in
// two different shapes: standard hyphenated ("zh-HK") on desktop Chrome/Safari,
// and ICU-style underscored + script-suffixed ("zh_HK_#Hant", "zh_CN_#Hans") on
// Android. Lower-cased hyphen form, script suffix dropped: "zh_HK_#Hant" → "zh-hk".
function normLang(lang) {
  return String(lang || '')
    .replace(/_#.*$/, '')   // drop "_#Hant" / "_#Hans" script suffix
    .replace(/_/g, '-')      // underscores → hyphens
    .toLowerCase();
}
// Is this voice Cantonese? Cantonese TTS is reported as zh-HK (and occasionally
// zh-yue). zh-TW is Taiwanese Mandarin (not Cantonese) but is a much closer
// pronunciation match than zh-CN, so it stays a fallback in pickVoicePair, not
// here. This predicate is strictly "is it Cantonese".
function isCantoneseVoice(v) {
  const l = normLang(v.lang);
  return l === 'zh-hk' || l.startsWith('zh-yue');
}
function isChineseVoice(v) {
  return normLang(v.lang).startsWith('zh');
}

function pickVoicePair(voices) {
  const zh = voices.filter(isChineseVoice);
  if (zh.length === 0) return { a: null, b: null };
  // Primary voice: prefer Cantonese (zh-HK), then Taiwanese Mandarin (zh-TW,
  // closer than mainland), then any other zh. Uses normLang so Android's
  // "zh_HK_#Hant" is recognised as Cantonese, not lumped in with Mandarin.
  const a = zh.find(isCantoneseVoice)
          || zh.find(v => normLang(v.lang) === 'zh-tw')
          || zh[0];
  // Secondary voice for the second speaker: prefer another voice of the same
  // lang if there's more than one, otherwise any other zh voice, otherwise `a`.
  const sameLang = zh.filter(v => normLang(v.lang) === normLang(a.lang) && v !== a);
  const b = sameLang[0] || zh.find(v => v !== a) || null;
  return { a, b };
}

// Some spoken text is written as a two-speaker dialogue, e.g.
//   "A：你叫乜名？B：我叫William。"
// The on-screen text keeps the A:/B: labels (they make the exchange clear to
// read), but those letters must NOT be voiced — TTS would literally say "A… B…".
// Strip the speaker labels (both half-width "A:" and full-width "Ａ：") before
// speaking, leaving a brief pause where the label was so the two lines don't run
// together. Purely cosmetic for audio; the displayed text is untouched.
function sanitizeForSpeech(text) {
  if (!text) return text;
  return String(text)
    .replace(/[ABＡＢ]\s*[：:]\s*/g, ' ')   // drop "A:" / "B:" / full-width variants
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// Web Speech API — as of the pre-generated audio pipeline (below), this is
// ONLY still used by the Translate tab's "Listen" button. Every other speech
// need in the app (words, sentences, both kinds of conversation) now plays a
// pre-generated file instead — Translate can't use that, because it speaks
// whatever the AI just translated, which has no stable id and can't be
// pre-generated ahead of time. This is deliberately narrow scope, not
// leftover code from before the audio pipeline existed.
async function speak(text, onEnd, voiceOverride, pitchOverride, langOverride) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const voices = _voices || await loadVoices();
  const utt = new SpeechSynthesisUtterance(sanitizeForSpeech(text));
  utt.lang = langOverride || 'zh-HK';
  const rates = { slow: 0.6, normal: 0.8, fast: 1.1 };
  utt.rate  = rates[state.speed] || 0.8;
  utt.pitch = pitchOverride !== undefined ? pitchOverride : 1.0;
  const { a } = pickVoicePair(voices);
  if (voiceOverride) utt.voice = voiceOverride;
  else if (a) utt.voice = a;
  if (onEnd) utt.onend = onEnd;
  window.speechSynthesis.speak(utt);
}

// ── Pre-generated audio playback ────────────────────────────────────────────
// Catalogued content (words, sentences, topic Chat conversations, checkpoint
// conversations) plays from the Chirp3-HD files tools/generate-audio.js
// produces, instead of the browser's synthetic voice. Deliberately NO
// fallback to speak() here — if a file is missing (new content added but the
// generator hasn't been re-run yet), the play button shows a toast instead of
// silently substituting a lower-quality voice, so the gap stays visible.
//
// The toast says WHY it failed (DES-63, v161). Until v161 every failure said
// "Audio not generated for this yet", including being offline and a quick
// second tap cutting off the first clip — which made the missing-file message
// untrustworthy. Offline playback itself is the service worker's job: sw.js
// keeps every clip once played, in a cache that survives deploys.
//
// NAMING CONTRACT with tools/generate-audio.js — if either side's naming
// scheme changes, the other must be updated to match:
//   audio/words/{wordId}.mp3
//   audio/sentences/{sid}.mp3
//   audio/convos/topic-{topicKey}-r{round}-line{NN}.mp3
//   audio/convos/{convoKey}-line{NN}.mp3

function showToast(text, kind) {
  state.toast = { text, kind };
  render();
  setTimeout(() => {
    if (state.toast && state.toast.text === text) { state.toast = null; render(); }
  }, 2200);
}

let _currentAudio = null;

// Stops whatever pre-generated audio is currently playing, if any. Mirrors
// the old speak()'s internal speechSynthesis.cancel() — without this, rapid
// clicks (or an auto-play firing while a previous clip is still finishing)
// would overlap two clips instead of the new one replacing the old.
function stopAudioFile() {
  if (_currentAudio) { _currentAudio.pause(); _currentAudio = null; }
}

const AUDIO_RATES = { slow: 0.75, normal: 1.0, fast: 1.3 };

// Why a clip didn't play, in the learner's terms. Asks the network directly
// (HEAD, which sw.js deliberately doesn't intercept) so a missing file is only
// ever reported when the server actually said 404.
async function audioFailureMessage(url) {
  if (navigator.onLine === false) return 'You’re offline — this audio isn’t saved yet';
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    if (res.status === 404) return 'Audio not generated for this yet';
    return res.ok ? 'Couldn’t play this audio — try again' : 'Couldn’t load the audio — try again';
  } catch (e) {
    return 'Couldn’t reach the audio — check your connection';
  }
}

function playAudioFile(url, onEnd) {
  stopAudioFile();
  const audio = new Audio(url);
  audio.playbackRate = AUDIO_RATES[state.speed] || 1.0;
  _currentAudio = audio;
  let settled = false;
  const fail = () => {
    if (settled) return;
    settled = true;
    // Stopped or replaced before it got going — a second tap, or leaving the
    // screen. play() rejects with AbortError then; that is not a failure, and
    // the clip that replaced it owns the toast and the onEnd from here.
    if (_currentAudio !== audio) return;
    _currentAudio = null;
    if (onEnd) onEnd();
    audioFailureMessage(url).then(msg => showToast(msg, 'audio-missing'));
  };
  audio.addEventListener('ended', () => {
    if (settled) return;
    settled = true;
    if (_currentAudio === audio) _currentAudio = null;
    if (onEnd) onEnd();
  });
  audio.addEventListener('error', fail);
  audio.play().catch(fail);
}

// kind: 'word' | 'sentence'
function speakItem(kind, id, onEnd) {
  if (!id) { if (onEnd) onEnd(); return; }
  const dir = kind === 'word' ? 'words' : 'sentences';
  playAudioFile(`./audio/${dir}/${id}.mp3`, onEnd);
}

// Plays conversation line `lineIndex` (0-based) from whichever conversation
// is currently active. Reuses the exact same checkpoint-vs-topic check as
// activeConvoSource() so the two can never disagree about which source is
// live — if that check ever changes, update it in both places.
function speakConvoLine(lineIndex, onEnd) {
  const n = String(lineIndex + 1).padStart(2, '0');
  if (state.checkpoint && state.checkpointAct === 'convo') {
    const cp = getStageCheckpoint(state.checkpoint.pathKey, state.checkpoint.stageId);
    if (!cp || !cp.convo) { if (onEnd) onEnd(); return; }
    playAudioFile(`./audio/convos/${cp.convo}-line${n}.mp3`, onEnd);
  } else {
    playAudioFile(`./audio/convos/topic-${state.topic}-r${state.currentRound}-line${n}.mp3`, onEnd);
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function colorJyutping(text) {
  return text.split(' ').map(syl => {
    const tone = syl.match(/[1-6]/);
    const color = tone ? TONES[tone[0]].color : '#777';
    return `<span style="color:${color};font-weight:700">${syl}</span>`;
  }).join(' ');
}

// Renders a jyutping line for arbitrary heard text — the "You said" line in
// the sentence speak sheet (DES-38/40/41) and the checkpoint sentence review.
//
// TWO SOURCES, LAYERED, and the order matters (DES-43):
//   1. store.charJyutping — 644 characters derived from the corpus itself by
//      tools/build-char-jyutping.js. AUTHORITATIVE. These are the readings the
//      app actually teaches.
//   2. window.ToJyutping — a vendored ~27,500-character dictionary
//      (vendor/to-jyutping.js). FALLBACK ONLY.
//
// The corpus wins wherever it has an entry, and that is not a tie-breaker
// detail: measured, the two disagree on 44 of 644 characters, almost all
// colloquial-vs-literary — 坐 is co5 in the corpus and zo6 in the dictionary,
// 嗎 is maa3 vs maa1, 樓 is lau2 vs lau4. The corpus is right for spoken
// Cantonese every time, because that is what it was authored to teach. Letting
// the dictionary win would print maa1 in the result panel while the lesson
// directly above it says maa3.
//
// WHY THE FALLBACK EXISTS AT ALL: the recogniser can return any characters,
// including words in no lesson. For a learner who does not read Chinese — the
// assumed audience — a character with no jyutping is not partial information,
// it is no information. Coverage had to go to ~100%, not merely improve.
//
// The dictionary is queried at WORD level, not per character, so context
// disambiguates: 三樓 gives lau2, 請坐 gives co5. Per-character lookup would
// lose that.
//
// Punctuation and Latin characters (names, "William") pass through with no
// syllable slot — they were never going to have a reading. `.jp-unknown`
// survives as a last resort for the case where both sources miss, which should
// now be vanishingly rare but is not worth pretending is impossible.
// Per-character jyutping, as DATA rather than markup.
//
// Split out of charsToJyutping() (below, which now renders from it) because the
// Translate speak-back needs the same layered lookup as a plain syllable list:
// renderSpeakBreakdown() returns nothing unless the target has exactly one
// syllable per Chinese character, and only per-character derivation guarantees
// that. Deriving it twice would let the display and the grid drift apart.
//
// Returns one entry per CHINESE character only — non-Han characters are skipped
// entirely, matching the alignment renderSpeakBreakdown() expects. A character
// with no reading anywhere still occupies a slot, marked unknown, so the count
// stays right rather than silently collapsing the grid.
//
// `fixed` (optional) is a Map from character position in [...text] to a reading
// that overrides both sources. heardJyutping() passes the lesson's own syllable
// for every character the learner said exactly as taught (DES-65). A fixed
// reading is never marked ambiguous: it is the one the lesson teaches there.
function charJyutpingSyllables(text, fixed) {
  const corpus = store.charJyutping || {};
  const lib = (typeof window !== 'undefined' && window.ToJyutping) || null;

  // Ask the dictionary for the whole string at once so it can segment words,
  // then index its output by character position. getJyutpingList returns
  // [char, reading|null] pairs, one per input character, so positions line up
  // with [...text] exactly.
  let libPairs = null;
  if (lib && typeof lib.getJyutpingList === 'function') {
    try { libPairs = lib.getJyutpingList(text); } catch (e) { libPairs = null; }
  }

  const out = [];
  [...text].forEach((ch, i) => {
    // Extension A (U+3400-U+4DBF) is included, not just the main block. Several
    // everyday Cantonese particles live there - the sentence-final one read
    // gaa3 most of all, which ends a large share of ordinary questions. Before
    // this change it was skipped, so the "You said" line silently dropped its
    // jyutping on every surface, and the breakdown grid refused to align on any
    // sentence containing one.
    if (!/[\u3400-\u4dbf\u4e00-\u9fff]/.test(ch)) return;
    if (fixed && fixed.has(i)) { out.push({ ch, reading: fixed.get(i), amb: false }); return; }
    const taught = corpus[ch];
    const fromLib = libPairs && libPairs[i] && libPairs[i][1];
    const reading = taught ? taught.j : fromLib;
    out.push({ ch, reading: reading || null, amb: !!(taught && taught.amb) });
  });
  return out;
}

// The space-separated form renderSpeakBreakdown() takes as its targetJ.
//
// The no-reading marker is a middle dot rather than the "?" charsToJyutping()
// shows. renderSpeakBreakdown() strips trailing punctuation from each syllable
// and then drops empties, so a "?" placeholder would be erased, the syllable
// count would fall one short of the character count, and the grid would
// silently refuse to render - a missing reading would take the whole breakdown
// down with it.
function charJyutpingLine(text) {
  return charJyutpingSyllables(text).map(s => s.reading || '\u00b7').join(' ');
}

function charsToJyutping(text, fixed) {
  // Renders from charJyutpingSyllables() rather than repeating the lookup, so
  // the coloured line the learner reads and the plain line the breakdown grades
  // against can never disagree about what a character says.
  return charJyutpingSyllables(text, fixed).map(({ ch, reading, amb }) => {
    if (!reading) {
      return `<span class="jp-unknown" title="No reading available for ${ch}">?</span>`;
    }
    const tone = reading.match(/[1-6]/);
    const color = tone ? TONES[tone[0]].color : '#777';

    // Only the corpus can mark a character ambiguous - it is the only source
    // that knows it taught two readings. A dictionary fallback is not flagged:
    // it is a single best reading, and marking every fallback would make the
    // common case look uncertain.
    if (amb) {
      return `<span class="jp-ambiguous" style="color:${color};font-weight:700" title="${ch} has more than one reading in the corpus - showing the most common">${reading}</span>`;
    }
    return `<span style="color:${color};font-weight:700">${reading}</span>`;
  }).join(' ');
}

// The jyutping under every "You said" line (DES-65, v163).
//
// The recogniser returns characters, never sounds, so this line has always been
// a reading worked out from the characters afterwards, one at a time. That fails
// wherever a character's reading depends on its word: 哥哥 (go4 go1) came out as
// go1 go1, because 哥 alone is most often go1. On a perfectly said sentence the
// line contradicted the lesson printed above it — 28 of 304 corpus sentences did
// this before v163 (醫生 ji1 sang1 shown as saang1, 時間 si4 gaan3 as gaan1).
//
// So the heard text is lined up against the target first, with the SAME
// alignChars() and speakEqFor() the breakdown grid uses, and every heard
// character IDENTICAL to the target character it matched takes the lesson's
// syllable. Anything else — a different character, a homophone the matcher
// forgave, a swapped particle, an extra word — keeps the derived reading,
// because for those the lesson's syllable is not what the character says.
//
// Falls back to the plain derivation, unchanged, whenever the two cannot be
// lined up one syllable per character (a target with a Latin name in it, or
// jyutping that does not split evenly) — the same condition under which
// renderSpeakBreakdown() declines to draw its grid.
function heardJyutping(heard, targetC, targetJ) {
  return charsToJyutping(heard, heardReadingsFromTarget(heard, targetC, targetJ));
}

function heardReadingsFromTarget(heard, targetC, targetJ) {
  const fixed = new Map();
  if (!heard || !targetC || !targetJ) return fixed;
  // Read the target exactly as renderSpeakBreakdown() does, so this line and
  // the grid below it cannot disagree about it.
  const { chars: tChars, syls: tSyl, aligned } = speakTargetParts(targetC, targetJ);
  if (!aligned) return fixed;

  // Where each character of the compared string sits in `heard` itself.
  // normalizeChinese() strips punctuation and folds digits; the caller has
  // already folded digits (DES-48), so stripping should be all that is left. If
  // it is not, positions cannot be trusted and nothing is fixed.
  const hChars = [...heard];
  const pos = [];
  hChars.forEach((c, p) => { if (!SPEAK_PUNCT_ONE.test(c)) pos.push(p); });
  const heardClean = normalizeChinese(heard, targetC);
  const targetClean = tChars.join('');
  if (heardClean !== pos.map(p => hChars[p]).join('') || heardClean.length !== pos.length
      || targetClean.length !== tChars.length) return fixed;

  // The one rule: the heard character lined up with this target slot is the
  // SAME character. A 'wrong' mark can never pass it, and a homophone 'match'
  // — a different character the matcher forgave — must not, so no separate
  // status test is needed or kept.
  const marks = alignChars(heardClean, targetClean, speakEqFor(heardClean, targetClean));
  marks.forEach((m, j) => {
    if (m && m.heardIdx !== undefined && heardClean[m.heardIdx] === tChars[j]) fixed.set(pos[m.heardIdx], tSyl[j]);
  });
  return fixed;
}

// ── State ─────────────────────────────────────────────────────────────────────
let state = {
  speed: 'normal',
  nav: 'dashboard',               // app opens on the new Dashboard homepage
  settingsOpen: false,           // the settings sheet (header cog), v117
  // The speech-key row in Settings (DES-62, v160). UI only — the key itself
  // lives in storage.speechKey. draftKey survives the re-render while a key is
  // being checked, so a rejected key can be corrected rather than retyped.
  speechKeyUi: { checking: false, error: '', editRegion: false, draftKey: '' },
  // Renamed from `homeView` at v119. The old name predated the Dashboard: when
  // Topics WAS the home screen, "home view" meant its landing list. Since the
  // Dashboard became Home the name pointed at the wrong screen — this flag has
  // never had anything to do with Home.
  topicsView: true,               // true = the Topics landing list, false = inside a topic
  selectedCategory: 'all',        // 'all' or a category key
  currentRound: 1,
  pathView: 'list',               // 'list' = paths list, 'timeline' = inside a path
  activePath: 'beginner',         // which path is being viewed
  pathProgress: {},               // { beginner: { greetings:true, ... }, ... } — loaded from localStorage
  fromPath: false,                // true when user entered a topic via the Learning Path
  fromPathTier: null,             // the tier of the path step they entered — preserved if they switch tier mid-study
  toast: null,                    // { text, kind } — transient overlay message; cleared after timeout.
                                   // kind: 'step' | 'final' (path completion) | 'audio-missing'
  headerDetailsOpen: false,             // ⓘ in header expands tone legend + speed settings
  // The sentence "Say it back" sheet (DES-38/40) — speak feedback on a single
  // sentence, opened from a sentence card in Learn. `sentSpeakOpen` is the
  // NAV_FIELDS-tracked flag (same shape as settingsOpen, so phone BACK closes
  // it); `sentSpeak` itself is NOT nav-tracked, same as `convo` — it's reset
  // fresh every time the sheet opens rather than restored across history.
  sentSpeakOpen: false,
  sentSpeak: { idx: null, status: 'idle', heard: '' },   // status: 'idle' | 'listening' | 'matched' | 'mismatch'
  // Checkpoint sentence review (DES-44/45). Like `convo`, rebuilt on entry
  // rather than restored from a history snapshot, so it stays out of
  // NAV_FIELDS. `sentReviewMode` outlives the session so "run more" can repeat
  // the mode the learner picked without asking again.
  sentReview: null,
  sentReviewMode: null,
  translate: {
    direction:   'en-yue',     // 'en-yue' | 'yue-en'
    inputText:   '',
    result:      null,
    loading:     false,
    error:       null,
    showApiKey:  false,
    listening:   false,
    // Speak-back on the result (DES-49, MOCK-30-A). Two separate speech
    // concerns now live on this screen and must not be conflated: `listening`
    // above is DICTATION into the textarea via _translateRec, this is GRADING
    // against the translated sentence via startSpeechRecognition(). Different
    // recogniser instances, different lifecycles.
    speakOpen:   false,        // has the learner asked to say it back?
    speakStatus: 'idle',       // 'idle' | 'listening' | 'matched' | 'mismatch'
    speakHeard:  '',
  },
  topic: 'greetings',
  mode:  'study',
  tab:   'words',          // 'words' | 'convo'
  flipped: {},
  speaking: null,
  sentenceBreakdownOpen: {},
  sentenceRevealed: {},
  sentenceNoteClosed: {},
  quiz: null,
  // Word Review session — null when not in a session. Shape set by startWordReview().
  wordReview: null,
  // Checkpoint (Stage 3) — null when no checkpoint hub is open.
  //   checkpoint:     { pathKey, stageId, cpId } | null  — which hub is open
  //   checkpointAct:  'words' | 'convo' | null — which activity within it
  //   checkpointQuiz: the Words-activity quiz session (own shape) | null
  checkpoint: null,
  checkpointAct: null,
  checkpointQuiz: null,
  // Cached {liveCount, everUsed} for the menu badge — refreshed by refreshReviewBadge().
  reviewBadge: { liveCount: 0, everUsed: false },
  // The shape freshConvoState() in render.js returns — written out here only
  // because render.js has not loaded yet when this object is built.
  convo: {
    convMode: 'read',        // 'read' | 'speak' | 'recall' (MOCK-41, DES-66)
    playingLine: null,
    bubbleRevealed: {},
    breakdownOpen: {},
    speakStep: 0,            // Speak: any line. Recall: always a learner line.
    speakStatus: 'idle',     // 'idle' | 'listening' | 'checking' | 'matched' | 'mismatch' | 'nothing' | 'failed'
    speakHeard: '',
    speakRevealed: {},
    recallShown: false,      // Recall: "Show me the answer" tapped, not graded
  },
};

// ── Navigation history ────────────────────────────────────────────────────────
// Makes the phone/browser BACK button step back through in-app screens instead
// of exiting the whole app. The app is a single-page app, so the browser only
// knows about one page unless we tell it otherwise.
//
// How it works:
//  - NAV_FIELDS lists the state fields that together define "which screen".
//  - navSnapshot() captures those fields into a plain object.
//  - pushNav() is called AFTER a navigation handler has mutated state; it pushes
//    the new snapshot onto the browser history stack via history.pushState.
//  - the popstate listener (in render.js) fires when BACK is pressed; it reads
//    the snapshot the browser hands back and restores those fields, then renders.
//
// Design note: navigation handlers keep their existing mutation logic untouched.
// pushNav() only OBSERVES the resulting state and records it — it does not change
// how navigation works, only makes the browser aware of it. Low-risk by design.
const NAV_FIELDS = [
  'nav', 'settingsOpen', 'sentSpeakOpen', 'topicsView', 'pathView', 'activePath',
  'topic', 'currentRound', 'fromPath', 'fromPathTier',
  'mode', 'tab', 'selectedCategory',
  'checkpoint', 'checkpointAct',
];

// Capture the current navigation-relevant state into a plain snapshot object.
function navSnapshot() {
  const snap = {};
  NAV_FIELDS.forEach(f => { snap[f] = state[f]; });
  return snap;
}

// Apply a snapshot back onto state (used by the popstate/back handler).
//
// Snapshots outlive deploys. history.state persists across a refresh and across
// a new version being installed, so entries written by an EARLIER build of the
// app arrive here after an update — and they carry that build's field names.
// `f in snap` skips anything absent, which fails silently rather than loudly:
// the field simply keeps whatever value the current screen left it with.
//
// v119 renamed homeView → topicsView, so a snapshot written by v118 or earlier
// has the old key. Left unmigrated the bug is specific and confusing: back out
// of a topic into a pre-deploy entry and `nav` restores to 'topics' while
// `topicsView` stays false, so the app shows the topic you just left and BACK
// appears not to work. Map the old key forward before applying.
//
// Keep this until pre-v119 history is unreachable in practice — a browser can
// hold an entry for as long as its tab lives.
function migrateNavSnapshot(snap) {
  if (!snap) return snap;
  if (!('topicsView' in snap) && ('homeView' in snap)) {
    snap.topicsView = snap.homeView;
  }
  return snap;
}

function applyNavSnapshot(snap) {
  if (!snap) return;
  migrateNavSnapshot(snap);
  NAV_FIELDS.forEach(f => {
    if (f in snap) state[f] = snap[f];
  });
}

// True once the initial history entry has been seeded by init().
let _navReady = false;

// Push the current screen onto the browser history stack. Call this AFTER a
// navigation handler has finished mutating state. Safe to call before init has
// seeded history (it simply no-ops until then).
function pushNav() {
  if (!_navReady) return;
  try {
    history.pushState(navSnapshot(), '');
  } catch (e) {
    // pushState can throw in rare sandboxed contexts — navigation still works,
    // only the back-button integration is unavailable.
  }
}

// Seed the very first history entry. Called once by init(). Uses replaceState so
// the app's starting screen IS the bottom of the history stack — pressing back
// from there exits the app, which is correct.
function initNavHistory() {
  try {
    history.replaceState(navSnapshot(), '');
  } catch (e) { /* see pushNav */ }
  _navReady = true;
}

// Replace the current history entry with the current screen, instead of pushing
// a new one. Used when navigating FROM the drawer: the drawer-open entry should
// be overwritten by the destination, so BACK doesn't reopen the drawer.
function navReplace() {
  if (!_navReady) return;
  try {
    history.replaceState(navSnapshot(), '');
  } catch (e) { /* see pushNav */ }
}

// Close the settings sheet. If opening pushed a history entry we step back
// through it (keeps the stack honest, and means phone BACK and the ✕ do exactly
// the same thing); otherwise just close directly.
function closeSettings() {
  if (!state.settingsOpen) return;
  if (_navReady) {
    history.back();          // triggers popstate → restores the pre-sheet snapshot
  } else {
    state.settingsOpen = false;
    render();
  }
}

// Close the sentence "Say it back" sheet (DES-38/40). Same shape as
// closeSettings() — opening pushed a history entry, so closing steps back
// through it rather than setting state directly, keeping phone BACK and the
// ✕ in agreement. Also aborts any live recognition so leaving mid-listen
// doesn't leave the mic running against a screen that's gone.
function closeSentSpeak() {
  if (!state.sentSpeakOpen) return;
  stopListening();
  stopAudioFile();
  state.speaking = null;
  if (_navReady) {
    history.back();
  } else {
    state.sentSpeakOpen = false;
    render();
  }
}

function getQuizInitState(words) {
  // One question per word — no artificial cap. Shuffle so order varies each run.
  const queue = shuffle(words);
  return {
    queue,
    idx: 0,
    score: 0,
    selected: null,
    done: false,
    choices: buildChoices(queue[0], words),
    wrongAnswers: [],   // [{ word: <wordObj>, chosen: <chosen option obj> }]
    direction: loadQuizDirection(),   // 'zh-en' | 'en-zh' | 'listen-en'
  };
}

// Persistence for the user's preferred quiz direction — via the storage module.
function loadQuizDirection() {
  return storage.getQuizDirection() || 'zh-en';
}
function saveQuizDirection(dir) {
  storage.setQuizDirection(dir);
}

function buildChoices(answer, all) {
  const others = shuffle(all.filter(w => w.c !== answer.c)).slice(0, 3);
  return shuffle([...others, answer]);
}

// Move to the next quiz question, or mark done.
function advanceQuiz() {
  const q = state.quiz;
  if (!q) return;
  const next = q.idx + 1;
  if (next >= q.queue.length) {
    q.done = true;
  } else {
    q.idx = next;
    q.selected = null;
    q.choices = buildChoices(q.queue[next], getRoundWords(state.topic, state.currentRound));
  }
  render();
}

// ── Word Review session ───────────────────────────────────────────────────────
const REVIEW_SESSION_CAP = 20;   // max words per review session; oldest-missed first
                                 // BACKLOG: make this user-configurable in Settings

// Refresh the cached menu badge counts. Call after any bin mutation that the user
// should see reflected (e.g. finishing a quiz, finishing a review session).
async function refreshReviewBadge() {
  state.reviewBadge = await getReviewStats();
}

// Build and start a Word Review session. Pulls the bin, takes the oldest-missed
// REVIEW_SESSION_CAP words, loads their topics, rehydrates each word from its
// topic JSON, and silently drops any entry that can no longer be resolved.
async function startWordReview() {
  const bin = await getBin();
  // Oldest-missed first so long-standing misses surface before recent ones.
  const ordered = bin.slice().sort((a, b) => a.addedAt - b.addedAt);
  const picked = ordered.slice(0, REVIEW_SESSION_CAP);

  // Load every topic referenced by the picked entries (parallel, cached).
  const topicKeys = [...new Set(picked.map(e => e.topicKey))];
  try {
    await store.loadTopics(topicKeys);
  } catch (e) {
    // A topic failed to load — individual rehydration below will skip what it must.
  }

  // Rehydrate: pair each bin entry with its live word object from the topic JSON.
  // Resolve by the stable wid when present; fall back to wordC for pre-v2 entries
  // and heal them (backfill wid) so the match is stable from then on. If the word
  // can no longer be found at all, silently drop the entry from the bin.
  const items = [];
  let healed = false;
  for (const entry of picked) {
    const words = getRoundWords(entry.topicKey, entry.round);
    let word = entry.wid ? words.find(w => w.id === entry.wid) : null;
    if (!word) word = words.find(w => w.c === entry.wordC);   // legacy / fallback match
    if (!word) {
      await dropBinEntry(entry.wid, entry.topicKey, entry.round, entry.wordC);
      continue;
    }
    if (!entry.wid && word.id) { entry.wid = word.id; healed = true; }   // backfill stable id
    items.push({ entry, word, pool: words });
  }
  // Persist any healed wids once (entry objects above are the live cached objects).
  if (healed) await _writeReviewStore(await _readReviewStore());

  if (!items.length) {
    // Everything we picked was unresolvable (or the bin was empty) — show the
    // appropriate empty state rather than an empty session.
    state.wordReview = null;
    await refreshReviewBadge();
    render();
    return;
  }

  const queue = shuffle(items);
  state.wordReview = {
    queue,
    idx: 0,
    selected: null,
    done: false,
    reviewedThisSession: 0,
    correctThisSession: 0,
    graduatedThisSession: 0,
    direction: loadQuizDirection(),               // shares the quiz's saved preference
    choices: buildReviewChoices(queue[0]),
  };
  // A review session is one "screen" for history. Pushing here means the phone
  // BACK button (and the on-screen Done button, which calls history.back) exits
  // the session back to the landing screen. The popstate handler clears
  // state.wordReview whenever it lands on the review screen via back.
  pushNav();
  render();
}

// Build the 4 choice options for a review item — 3 distractors drawn from the
// word's OWN topic round pool, plus the answer, shuffled. Mirrors buildChoices.
function buildReviewChoices(item) {
  const others = shuffle(item.pool.filter(w => w.c !== item.word.c)).slice(0, 3);
  return shuffle([...others, item.word]);
}

// Advance the review session to the next word, or mark it done.
function advanceWordReview() {
  const wr = state.wordReview;
  if (!wr) return;
  const next = wr.idx + 1;
  if (next >= wr.queue.length) {
    wr.done = true;
    refreshReviewBadge().then(render);
    return;
  }
  wr.idx = next;
  wr.selected = null;
  wr.choices = buildReviewChoices(wr.queue[next]);
  render();
}

function playAllConvo(lines, idx) {
  if (idx >= lines.length) { state.convo.playingLine = null; render(); return; }
  state.convo.playingLine = idx;
  render();
  speakConvoLine(idx, () => setTimeout(() => playAllConvo(lines, idx + 1), 500));
}

// ── Translation (provider-abstracted) ─────────────────────────────────────────
// Configuration — change provider here to swap. Each provider implementation
// returns the same standardised shape: { zh, jp, en, bd }
const TRANSLATION_PROVIDER = 'gemini';   // 'gemini' | 'claude' | 'openai'

function getApiKey() {
  return storage.getApiKey() || '';
}
function setApiKey(key) {
  storage.setApiKey(key);
}

// Path progress persistence — via the storage module.

// Composite lesson key: 'greetings-t1', 'greetings-t2' etc.
// Allows the same topic at multiple tiers within a single path.
function lessonKey(topicKey, tier) {
  return topicKey + '-t' + tier;
}

function loadPathProgress() {
  const p = storage.getPathProgress();
  return (p && typeof p === 'object') ? p : {};
}
function savePathProgress() {
  storage.setPathProgress(state.pathProgress);
}

// One-time migration: convert legacy progress keys (no tier suffix) to composite keys.
// Pre-refactor data was stored as pathProgress.beginner.greetings = true.
// Post-refactor it should be pathProgress.beginner['greetings-t1'] = true.
// Legacy entries are assumed to be tier 1 since that's all the previous build referenced.
function migratePathProgressIfNeeded() {
  let changed = false;
  Object.keys(state.pathProgress).forEach(pathKey => {
    const bucket = state.pathProgress[pathKey];
    if (!bucket || typeof bucket !== 'object') return;
    Object.keys(bucket).forEach(key => {
      // Checkpoint flags ('cp:<id>:<activity>') are NOT lesson keys — leave them
      // alone. Without this guard the legacy-key rule below mistakes them for
      // pre-refactor lessons, renames them to 'cp:...:<activity>-t1' and deletes
      // the original, silently wiping checkpoint completion on every refresh.
      if (key.startsWith('cp:')) return;
      // Composite keys end with -t<number>. Anything else is legacy.
      if (!/-t\d+$/.test(key)) {
        bucket[lessonKey(key, 1)] = bucket[key];
        delete bucket[key];
        changed = true;
      }
    });
  });
  if (changed) savePathProgress();
}

function isLessonComplete(pathKey, topicKey, tier) {
  const bucket = state.pathProgress[pathKey];
  return !!(bucket && bucket[lessonKey(topicKey, tier)]);
}
function toggleLessonComplete(pathKey, topicKey, tier) {
  if (!state.pathProgress[pathKey]) state.pathProgress[pathKey] = {};
  const k = lessonKey(topicKey, tier);
  if (state.pathProgress[pathKey][k]) {
    delete state.pathProgress[pathKey][k];
  } else {
    state.pathProgress[pathKey][k] = true;
  }
  savePathProgress();
}
function pathCompleteCount(pathKey) {
  const p = state.pathProgress[pathKey];
  if (!p) return 0;
  const path = store.paths.find(x => x.key === pathKey);
  if (!path) return 0;
  return path.lessons.filter(l => p[lessonKey(l.topic, l.round)]).length;
}
// The ordered path sequence: lessons interleaved with the checkpoints that sit
// at the end of each stage, in the order the learner walks them. Each item is
// tagged so callers can tell lessons and checkpoints apart:
//   { kind:'lesson', topic, tier }
//   { kind:'checkpoint', stageId, cpId, stageName }
// A stage's checkpoint is only included if it actually offers activities
// (checkpointProgress(...).total > 0) — a zero-activity checkpoint renders no
// node, so it must not appear in the sequence either. Paths without stages fall
// back to a lessons-only sequence (unchanged behaviour). This is the single
// source of "what comes next" — both the path map highlight and the in-lesson
// "Next step" CTA derive from it, so they can never disagree about the checkpoint.
function buildPathSequence(pathKey) {
  const path = (store.paths || []).find(x => x.key === pathKey);
  if (!path) return [];
  const stages = getPathStages(pathKey);
  if (!stages.length) {
    return path.lessons.map(l => ({ kind: 'lesson', topic: l.topic, tier: l.round }));
  }
  const seq = [];
  stages.forEach(stage => {
    (stage.topics || []).forEach(topicKey => {
      const l = path.lessons.find(x => x.topic === topicKey);
      if (l) seq.push({ kind: 'lesson', topic: l.topic, tier: l.round });
    });
    if (stage.checkpoint && checkpointProgress(pathKey, stage.id).total > 0) {
      seq.push({ kind: 'checkpoint', stageId: stage.id, cpId: stage.checkpoint.id, stageName: stage.name });
    }
  });
  return seq;
}

// Is a sequence item already complete?
function isSeqItemComplete(pathKey, item) {
  return item.kind === 'checkpoint'
    ? checkpointProgress(pathKey, item.stageId).complete
    : isLessonComplete(pathKey, item.topic, item.tier);
}

// The earliest incomplete item in the path — the global "do this next" marker
// the path map highlights. Returns a tagged item (lesson or checkpoint) or null
// when everything is done.
function nextPathPosition(pathKey) {
  return buildPathSequence(pathKey).find(it => !isSeqItemComplete(pathKey, it)) || null;
}

// ── Dashboard "next up" resolution ────────────────────────────────────────────
// Walks Beginner first, then Intermediate, then Advanced — the same order the
// path list displays them in — and returns the first incomplete item found
// across all of them, tagged with which path it belongs to. Returns null only
// when every path that exists is fully complete (or no paths are loaded yet).
// Reuses nextPathPosition() so this can never disagree with what the path
// timeline itself highlights as "Next up".
const DASHBOARD_PATH_ORDER = ['beginner', 'intermediate', 'advanced'];
function dashboardNextUp() {
  for (const pathKey of DASHBOARD_PATH_ORDER) {
    const path = (store.paths || []).find(p => p.key === pathKey);
    if (!path || path.comingSoon) continue;
    const item = nextPathPosition(pathKey);
    if (item) return { pathKey, path, item };
  }
  return null; // every available path is fully complete
}

// ── Tier ladder (DES-28, v121) ────────────────────────────────────────────────
// Which path owns a given tier of a given topic. Nothing asked this before v121:
// path lookups all ran topic-first from a known path, never tier-first from a
// known topic. Measured across all 52 path lessons at build time, EVERY (topic,
// tier) pair belongs to exactly one path and no topic appears twice in one path
// — so a single find() is correct rather than merely convenient. If that ever
// stops holding the ladder's premise is broken, not just this function, so it
// returns the first match and the condition is recorded in DESIGN_DECISIONS.
function pathOwningTier(topicKey, tier) {
  for (const p of (store.paths || [])) {
    if ((p.lessons || []).some(l => l.topic === topicKey && (l.round || 1) === tier)) return p;
  }
  return null;
}

// The rungs above and below where the learner is standing. Returns the ADJACENT
// tiers only — the ladder is climbed one step at a time (DES-28), so tier 3 is
// not offered from tier 1 even though it exists. `total` is the full height, so
// the state text can say "Tier 2 of 3" and make the numbered rungs unambiguous.
//
// Deliberately returns a LIST shape rather than {up, down}: the path route
// renders one cross-reference row per neighbour, and a list means adding a tier
// never changes the caller. Ordered down-then-up so both routes read low-to-high.
function getTierLadder(topicKey, tier) {
  const rounds = getAvailableRounds(topicKey);
  const idx = rounds.indexOf(tier);
  const total = rounds.length;
  if (idx < 0 || total <= 1) return { total, rungs: [] };

  const entry = store.indexEntry(topicKey);
  const rung = (t, dir) => {
    const owner = pathOwningTier(topicKey, t);
    return {
      tier: t,
      dir,                                        // 'down' | 'up'
      words: entry?.wordCounts?.[String(t)] ?? null,
      pathKey:   owner ? owner.key   : null,
      pathLabel: owner ? owner.label : null,
    };
  };
  const rungs = [];
  if (idx > 0)         rungs.push(rung(rounds[idx - 1], 'down'));
  if (idx < total - 1) rungs.push(rung(rounds[idx + 1], 'up'));
  return { total, rungs };
}

// Move to another tier of the topic already open. This is the ONLY route a tier
// change takes as of v121.
//
// The destination CONTEXT follows the origin context, and this is the whole of
// the function's difficulty:
//
//   In a path  — a tier change is also a path change, because the destination
//     tier belongs to a different path from the one being left. state.activePath
//     must follow the DESTINATION, or the chrome and the completion write
//     disagree (DES-30, the v121 defect).
//
//   Standalone — a tier change is NOT a path change. Browsing a topic from
//     Topics and stepping up a rung stays standalone (DES-28: outside a path the
//     ladder is a control, and it must still be one after it is used).
//
// v121 through v127 applied the first rule to both routes: any tier owned by any
// path entered as a path lesson, so the standalone ladder was a one-way door
// into the Intermediate path — path chrome, a Mark Complete button, and no rung
// back down, because renderTierLine() correctly degrades to a statement inside a
// path. It was live for all ten two-tier topics from v121; it only became
// reachable on `modals` and `comparisons` at v127, which is when it was found.
function goToTier(topicKey, tier) {
  if (state.fromPath) {
    const owner = pathOwningTier(topicKey, tier);
    if (owner) {
      // Enter as a genuine lesson of whichever path owns this tier. This single
      // line is what stops the chrome and the completion write disagreeing.
      // openPathLesson() pushes, scrolls and renders, so nothing further here.
      state.activePath = owner.key;
      openPathLesson(topicKey, tier);
      return;
    }
    // Inside a path, but no path owns the destination (a tier authored ahead of
    // its path). It cannot be a path lesson, so drop to the standalone shape
    // rather than leaving stale path chrome on screen.
  }
  // Standalone — stay standalone. state.activePath is left as it is: it is inert
  // while fromPath is false, and the standalone topic-open handlers rely on the
  // same thing rather than clearing it.
  state.topic        = topicKey;
  state.currentRound = tier;
  state.fromPath     = false;
  state.fromPathTier = null;
  resetLessonViewState();
  pushNav();
  window.scrollTo(0, 0);
  render();
}

// Return { path, step, total, isLast, nextStep, nextTopic } for the current path-mode state,
// or null if the user isn't currently studying inside a path. `step` is 1-indexed.
function getPathContext() {
  if (!state.fromPath) return null;
  const path = (store.paths || []).find(p => p.key === state.activePath);
  if (!path) return null;
  const tier = state.fromPathTier || state.currentRound;
  const stepIdx = path.lessons.findIndex(l => l.topic === state.topic && l.round === tier);
  if (stepIdx < 0) return null;
  const total = path.lessons.length;                 // step counter stays lessons-only (Step N / 16)

  // What follows THIS lesson in path order — the next sequence item, which may be
  // this stage's checkpoint rather than another lesson. Derived from the shared
  // sequence so the CTA can never skip the checkpoint the map shows.
  const seq = buildPathSequence(state.activePath);
  const seqIdx = seq.findIndex(it => it.kind === 'lesson' && it.topic === state.topic && it.tier === tier);
  const nextItem = (seqIdx >= 0 && seqIdx < seq.length - 1) ? seq[seqIdx + 1] : null;
  const isLast = !nextItem;                           // true path-end: nothing (lesson or checkpoint) left

  // Label/icon for the CTA. A checkpoint reuses the map's exact label
  // ("Checkpoint · <stage>") and the ◆ diamond; a lesson uses its topic meta.
  let nextTopicLabel = null, nextTopicIcon = null;
  if (nextItem && nextItem.kind === 'checkpoint') {
    nextTopicLabel = 'Checkpoint · ' + nextItem.stageName;
    nextTopicIcon  = '◆';
  } else if (nextItem) {
    const m = store.topicMeta(nextItem.topic);
    nextTopicLabel = m ? m.label : null;
    nextTopicIcon  = m ? m.icon  : null;
  }
  // ── Stage framing. "Step 8 of 41" is technically true and motivationally
  // awful; the contextual row and the stepper both work in stage terms instead
  // (§3.4). `step`/`total` below stay whole-path because other callers read
  // them — the stage figures are additive, on `stage`.
  const stage = getStageForTopic(state.activePath, state.topic);
  const stageInfo = stage
    ? buildStageInfo(state.activePath, path, stage, state.topic)
    : null;

  return {
    path,
    stage: stageInfo,                              // null for a topic in no stage
    step: stepIdx + 1,
    total,
    isLast,
    nextStep: nextItem,                            // { kind:'lesson', topic, tier } | { kind:'checkpoint', stageId, cpId, stageName } | null
    nextTopicLabel,
    nextTopicIcon,
    isComplete: isLessonComplete(state.activePath, state.topic, tier),
  };
}

// ── Checkpoint module (Stage 3) ───────────────────────────────────────────────
// A "checkpoint" is the capstone of a stage (a named cluster of ~4 topics in a
// path). It opens a small hub of two independent activities — Words (recall),
// Conversation (produce) — none required.
//
// SCALABILITY: stages + checkpoints live entirely in learning_paths.json. Adding
// a checkpoint to another stage is a DATA edit — no code change. This module is
// the only code that knows the checkpoint storage shape, so a future upgrade from
// done-flags to a richer score/history store touches only here + a migration.
//
// STORAGE: completion is stored as done-flags under the existing pathProgress
// bucket, namespaced 'cp:<checkpointId>:<activity>' so they never collide with
// lessonKey() entries. The accessors below return/accept booleans today; the
// storage VALUE could later become an object ({done,score,missedIds,ts}) by
// bumping STORAGE_SCHEMA.pathProgress and adding a _migrate case — no call-site
// changes, because callers only ever ask "is this activity done?".

const CHECKPOINT_WORD_CAP_DEFAULT  = 25;
const CHECKPOINT_ACTIVITIES = ['words', 'sentences', 'convo'];

// All stages for a path (empty array if the path has none — renders as a flat list).
function getPathStages(pathKey) {
  const path = (store.paths || []).find(p => p.key === pathKey);
  return (path && Array.isArray(path.stages)) ? path.stages : [];
}
// Stage framing shared by the topic screen and the checkpoint hub. `currentTopic`
// is null on the hub, where no topic is current — the checkpoint is.
// "Step 8 of 41" is technically true and motivationally awful; everything here
// works in stage terms instead (§3.4).
function buildStageInfo(pathKey, path, stage, currentTopic) {
  const siblings = (stage.topics || []).map(topicKey => {
    const entry = (path.lessons || []).find(x => x.topic === topicKey);
    const sibTier = entry ? entry.round : 1;
    const meta = store.topicMeta(topicKey);
    return {
      topic: topicKey,
      tier: sibTier,
      label: meta ? meta.label : topicKey,
      complete: isLessonComplete(pathKey, topicKey, sibTier),
      isCurrent: topicKey === currentTopic,
    };
  });
  const idx = siblings.findIndex(t => t.isCurrent);
  return {
    id: stage.id,
    name: stage.name,
    topics: siblings,
    step: idx >= 0 ? idx + 1 : siblings.length, // position WITHIN the stage
    total: siblings.length,
    done: siblings.filter(t => t.complete).length,
    checkpoint: stage.checkpoint ? checkpointProgress(pathKey, stage.id) : null,
  };
}

// Stage context for the checkpoint hub. The hub is the last member of its stage,
// so it earns the same contextual row and stepper as any topic in that stage —
// which is also the only lateral navigation it has.
function getCheckpointStageContext() {
  const cp = state.checkpoint;
  if (!cp) return null;
  const path = (store.paths || []).find(p => p.key === cp.pathKey);
  const stage = getStage(cp.pathKey, cp.stageId);
  if (!path || !stage) return null;
  return { path, stage: buildStageInfo(cp.pathKey, path, stage, null) };
}

// Which stage of a path contains a topic, or null. Stage membership is by topic
// key, and a path lists each topic at most once, so there is no tier ambiguity.
// Returns null for a topic that sits in path.lessons but in no stage — the
// Intermediate path's `numbers` is exactly that, so this is a real case and the
// callers degrade rather than treat it as an error.
function getStageForTopic(pathKey, topicKey) {
  return getPathStages(pathKey).find(s => (s.topics || []).includes(topicKey)) || null;
}
// Find a stage object by id within a path.
function getStage(pathKey, stageId) {
  return getPathStages(pathKey).find(s => s.id === stageId) || null;
}
// The checkpoint object for a stage, or null if the stage has none.
function getStageCheckpoint(pathKey, stageId) {
  const s = getStage(pathKey, stageId);
  return (s && s.checkpoint) ? s.checkpoint : null;
}

// Storage key for one checkpoint activity flag.
function checkpointFlagKey(cpId, activity) {
  return 'cp:' + cpId + ':' + activity;
}
function checkpointActivityDone(pathKey, cpId, activity) {
  const bucket = state.pathProgress[pathKey];
  return !!(bucket && bucket[checkpointFlagKey(cpId, activity)]);
}
function setCheckpointActivityDone(pathKey, cpId, activity, val) {
  if (!state.pathProgress[pathKey]) state.pathProgress[pathKey] = {};
  const k = checkpointFlagKey(cpId, activity);
  if (val) state.pathProgress[pathKey][k] = true;
  else delete state.pathProgress[pathKey][k];
  savePathProgress();
}
// Derived progress for a checkpoint: { done, total, complete, available }.
// `available` is the list of activities this checkpoint actually offers (a stage
// with no authored convo offers only words).
function checkpointProgress(pathKey, stageId) {
  const cp = getStageCheckpoint(pathKey, stageId);
  const stage = getStage(pathKey, stageId);
  if (!cp || !stage) return { done: 0, total: 0, complete: false, available: [] };
  // Availability must be answerable from the REFERENCE data alone — paths and
  // path_convos, both loaded by init() before the first paint. It must never
  // depend on the topic cache, which is lazy-loaded per topic and is empty on a
  // cold start.
  //
  // v122 fix. `words` used to test `getCheckpointWords(...).length > 0`, which
  // walks getRoundWords() and so reads store.topicCache synchronously. On a cold
  // start that is always 0, so the Words activity vanished, and for a checkpoint
  // with the Conversation already done the sum became 1 of 1 → `complete: true`.
  // buildPathSequence() then dropped the checkpoint entirely and the dashboard's
  // "Next up" jumped to the lesson AFTER it. Tapping HOME afterwards looked like
  // a fix; it was just the topic cache having warmed in between.
  //
  // A stage's Words activity is offerable exactly when the stage has topics, and
  // that is knowable from learning_paths.json. Verified against the data (v181): all
  // 16 checkpoint stages have topics and every one yields words (16–68 each), so
  // this is equivalent to the old test whenever the cache is warm — and correct
  // when it is not. The word POOL is still built by getCheckpointWords(); the
  // render() guard above renderCheckpointHub loads the stage's topics before the
  // hub paints, so the pool is never built against an empty cache.
  const available = CHECKPOINT_ACTIVITIES.filter(a => {
    if (a === 'convo') return !!(cp.convo && store.pathConvo(cp.convo));
    if (a === 'words') return (stage.topics || []).length > 0;
    // Same rule and same reason as 'words' (see the v122 note above): decided
    // from learning_paths.json ALONE. It must NOT call
    // getCheckpointSentenceGroups(), which reads the lazy-loaded topic cache and
    // returns 0 on a cold start — that is exactly the bug that made a checkpoint
    // report itself complete. Verified against the data (v181): all 16 checkpoint
    // stages have topics and every one yields a sentence pool of 10–52 after the
    // 4-character filter (sentence-pool-harness.js §1), so this is equivalent to
    // a pool test whenever the
    // cache is warm, and correct when it is not.
    if (a === 'sentences') return (stage.topics || []).length > 0;
    return false;
  });
  const done = available.filter(a => checkpointActivityDone(pathKey, cp.id, a)).length;
  return { done, total: available.length, complete: available.length > 0 && done === available.length, available };
}

// The round(s) a topic is taught at in this path — read from path.lessons, which
// records the round each lesson presents (round 1 on Beginner, round 2 for tier-2
// Intermediate chapters). Falls back to round 1 if no explicit lesson entry.
function stageTopicRounds(pathKey, topicKey) {
  const path = (store.paths || []).find(p => p.key === pathKey);
  const rounds = (path?.lessons || []).filter(l => l.topic === topicKey).map(l => l.round);
  return rounds.length ? rounds : [1];
}
function getCheckpointWords(pathKey, stage) {
  // Words pool: the vocab this stage actually teaches — each topic at the round it
  // is presented at in THIS path (round 1 on Beginner, round 2 for tier-2
  // Intermediate chapters, or a mix), deduped by Chinese surface form. Reads the
  // round from path.lessons rather than assuming round 1, so a tier-2 checkpoint
  // reviews its tier-2 vocab. NOTE: still distinct from DRILL validation, which
  // checks answers against a topic's full (all-rounds) vocab.
  const seen = new Set();
  const out = [];
  for (const topicKey of (stage.topics || [])) {
    for (const round of stageTopicRounds(pathKey, topicKey)) {
      for (const w of (getRoundWords(topicKey, round) || [])) {
        if (seen.has(w.c)) continue;
        seen.add(w.c);
        out.push(w);
      }
    }
  }
  return out;
}


// ── Checkpoint sentence review: pool and sampling (DES-44 / DES-45) ─────────
//
// STAGE 1 OF THE BUILD: pure logic, no UI. Everything here is deterministic and
// exercised headlessly by tools/sentence-pool-harness.js against the real
// corpus, because the failure modes are silent — a cursor or boundary bug does
// not throw, it surfaces weeks later as "why am I seeing this sentence again".

// Minimum Han-character length for a sentence to enter the review pool.
// DES-44: below four characters DES-39 requires an EXACT match with no
// leniency, because at that length one substitution is the whole utterance.
// Those sentences would false-reject at a rate the leniency rules were never
// tuned for. Costs 17 of 302 sentences (5.6%); every stage still has a pool of
// 13 or more, so no stage is left unable to fill a run.
const SENT_REVIEW_MIN_CHARS = 4;

// Sentences per run. DES-44, William's call over a proposed 6. No stage pool is
// under 8, so every run fills. Recorded trade: the five smallest stages
// (beginner-s4/s5/s6/s8 at 15, s11 at 13) now get fewer than two full cycles,
// so run 2 already draws from a reshuffle and may repeat one item from run 1.
// At 6 that did not begin until run 3.
const SENT_REVIEW_RUN = 8;

function sentReviewCursorKey(cpId) {
  // Deliberately shares the 'cp:' prefix that migratePathProgressIfNeeded()
  // returns early on, so this numeric value is never touched by the legacy
  // boolean-key rewrite. Distinct from checkpointFlagKey(cpId, 'sentences'),
  // which is the done flag — the two never read each other, which is what lets
  // a learner mark the activity reviewed and still return later to unseen
  // sentences (DES-45).
  return 'cp:' + cpId + ':sentences:cursor';
}

function getSentReviewCursor(pathKey, cpId) {
  const bucket = state.pathProgress[pathKey];
  const v = bucket && bucket[sentReviewCursorKey(cpId)];
  return Number.isFinite(v) && v >= 0 ? v : 0;
}

function setSentReviewCursor(pathKey, cpId, value) {
  if (!state.pathProgress[pathKey]) state.pathProgress[pathKey] = {};
  state.pathProgress[pathKey][sentReviewCursorKey(cpId)] = value;
  savePathProgress();
}

// The stage's sentence pool, grouped by topic and still in corpus order.
// Grouping is preserved rather than flattened because the cycle ordering below
// interleaves across topics — see sentReviewCycleOrder().
//
// READS store.topicCache, so it is only safe once the stage's topics are
// loaded. This must NEVER be called to decide whether the activity is
// *available*: that was the v122 bug, where a cache-dependent availability test
// silently reported 0 on a cold start and made a checkpoint look complete.
// Availability is answerable from learning_paths.json alone.
function getCheckpointSentenceGroups(pathKey, stage) {
  const seen = new Set();
  const groups = [];
  for (const topicKey of (stage.topics || [])) {
    const bucket = [];
    for (const round of stageTopicRounds(pathKey, topicKey)) {
      for (const sent of (getRoundSentences(topicKey, round) || [])) {
        if (!sent || !sent.sid || seen.has(sent.sid)) continue;
        if (countHanChars(sent.c) < SENT_REVIEW_MIN_CHARS) continue;
        seen.add(sent.sid);
        bucket.push(sent);
      }
    }
    if (bucket.length) groups.push(bucket);
  }
  return groups;
}

function countHanChars(text) {
  let n = 0;
  for (const ch of String(text || '')) if (/[\u4e00-\u9fff]/.test(ch)) n++;
  return n;
}

// Deterministic 32-bit hash, used only to seed the shuffle. Not security
// relevant; it needs to be stable across sessions and platforms so that a given
// (cpId, cycle) always produces the same order — that property is what lets the
// cursor alone reconstruct what has been seen, with no stored list.
function sentReviewHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// mulberry32 — small, fast, deterministic PRNG. Seeded per cycle.
function sentReviewRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sentReviewShuffle(arr, rng) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = out[i]; out[i] = out[j]; out[j] = t;
  }
  return out;
}

// One cycle's full ordering of the pool: round-robin ACROSS topics, shuffled
// WITHIN each topic, with the topic order itself shuffled per cycle.
//
// Round-robin matters (DES-45): a flat shuffle of beginner-s1's 25 sentences can
// return four from `pronouns` (which contributes 8) and one each from two
// others — a lumpy sample of a stage meant to be reviewed as a whole.
// Interleaving guarantees any 8 consecutive positions span the topics.
//
// Deterministic given (cpId, cycle): same inputs, same order, always.
function sentReviewCycleOrder(groups, cpId, cycle) {
  const rng = sentReviewRng(sentReviewHash(cpId + ':' + cycle));
  const shuffledGroups = sentReviewShuffle(groups, rng).map(g => sentReviewShuffle(g, rng));
  const order = [];
  let placed = 0;
  const total = shuffledGroups.reduce((n, g) => n + g.length, 0);
  for (let round = 0; placed < total; round++) {
    for (const g of shuffledGroups) {
      if (round < g.length) { order.push(g[round]); placed++; }
    }
  }
  return order;
}

// Take the next `count` sentences for this checkpoint, starting at the stored
// cursor. Does NOT advance the cursor — call advanceSentReviewCursor() with the
// returned `consumed` when the run is actually started, so that merely
// rendering a preview cannot burn through the pool.
//
// Position p maps to cycle floor(p / poolSize) and index p % poolSize. A run
// that runs short of a cycle's end continues into the next, freshly reshuffled
// cycle — the remainder is absorbed rather than special-cased, which matters
// because most stages' pools do not divide evenly by the run length.
//
// WITHIN-RUN DEDUPE, and why it is not optional. Cycle N+1 is an independent
// permutation of the WHOLE pool, so its opening positions can contain the very
// sentences sitting in cycle N's closing positions. A run that straddles the
// boundary would then show the same sentence twice inside one set of eight.
// tools/sentence-pool-harness.js caught this on 10 of 15 stages before any of
// it reached a screen.
//
// The fix is to skip a position whose sentence is already in this run and walk
// on, so a run is always `n` DISTINCT sentences. That decouples "items taken"
// from "positions consumed", which is why `consumed` is returned separately —
// advancing the cursor by items rather than positions would re-serve the
// skipped ones immediately.
//
// Constraining the shuffle instead was considered and rejected: it would need
// cycle N+1's first (RUN-1) items to be disjoint from cycle N's last (RUN-1),
// which requires a pool of at least 2*(RUN-1) = 14. The smallest stage pool is
// 13, so that constraint is not always satisfiable and would fail on exactly
// the stages that need it most.
function takeSentReviewRun(pathKey, stage, cpId, count) {
  const groups = getCheckpointSentenceGroups(pathKey, stage);
  const poolSize = groups.reduce((n, g) => n + g.length, 0);
  if (!poolSize) return { items: [], poolSize: 0, cursor: 0, consumed: 0, cyclesCompleted: 0, wraps: false };

  const n = Math.min(count || SENT_REVIEW_RUN, poolSize);
  const start = getSentReviewCursor(pathKey, cpId);
  const items = [];
  const takenSids = new Set();
  const orderCache = {};
  let offset = 0;
  // Bound the walk. Skips only happen near a cycle boundary and at most (n-1)
  // of them can occur, so 2n positions is generous; the guard exists so a
  // future change to the ordering can never spin here.
  const maxWalk = poolSize + n * 2;
  while (items.length < n && offset < maxWalk) {
    const p = start + offset;
    const cycle = Math.floor(p / poolSize);
    if (!orderCache[cycle]) orderCache[cycle] = sentReviewCycleOrder(groups, cpId, cycle);
    const sent = orderCache[cycle][p % poolSize];
    offset++;
    if (!sent || takenSids.has(sent.sid)) continue;   // already in this run — walk on
    takenSids.add(sent.sid);
    items.push(sent);
  }
  const endPos = start + offset;
  return {
    items,
    poolSize,
    cursor: start,
    // Positions walked, which is what the cursor must advance by. Equals
    // items.length except on a straddling run, where it is larger.
    consumed: offset,
    // How many complete passes through the pool the learner will have finished
    // once this run is counted — drives the milestone panel (DES-45).
    cyclesCompleted: Math.floor(endPos / poolSize),
    wraps: Math.floor(start / poolSize) !== Math.floor((endPos - 1) / poolSize),
  };
}

function advanceSentReviewCursor(pathKey, cpId, by) {
  setSentReviewCursor(pathKey, cpId, getSentReviewCursor(pathKey, cpId) + (by || 0));
}

// ── Checkpoint sentence review: session state (DES-44) ─────────────────────
// Modes: 'listen' (B — hear it, text hidden until after) and 'produce' (C —
// English prompt, no audio). 'mix' alternates across the run. Held in
// state.sentReview, which is NOT in NAV_FIELDS: like state.convo it is rebuilt
// when the activity is entered rather than restored from a history snapshot.
function newSentReviewSession(mode, items) {
  return {
    mode,                 // 'listen' | 'produce' | 'mix'
    items,                // the run's sentences, already sampled
    idx: 0,
    status: 'idle',       // 'idle' | 'listening' | 'matched' | 'mismatch'
    heard: '',
    revealed: false,      // the escape hatch was used on THIS item
    results: [],          // per item: 'matched' | 'close' | 'mismatch' | 'revealed'
    finished: false,
    cyclesCompleted: 0,
    poolSize: 0,
    milestone: false,     // this run completed a full pass of the pool
  };
}

// Which mode a given position in the run uses. 'mix' alternates so the learner
// is not asked to produce eight times in a row, which is markedly harder than
// repeating eight times.
function sentReviewModeAt(session, i) {
  if (session.mode === 'mix') return (i % 2 === 0) ? 'listen' : 'produce';
  return session.mode;
}

function currentSentReviewItem() {
  const sr = state.sentReview;
  if (!sr || !sr.items.length) return null;
  return sr.items[Math.min(sr.idx, sr.items.length - 1)] || null;
}

// Start a run. Samples from the ring, advances the cursor by positions consumed
// (not items taken — see takeSentReviewRun), and records whether this run
// completes a full pass so the summary can show the milestone.
function startSentReviewRun(mode) {
  const cpState = state.checkpoint;
  if (!cpState) return;
  const stage = getStage(cpState.pathKey, cpState.stageId);
  if (!stage) return;
  const before = getSentReviewCursor(cpState.pathKey, cpState.cpId);
  const run = takeSentReviewRun(cpState.pathKey, stage, cpState.cpId, SENT_REVIEW_RUN);
  if (!run.items.length) return;
  advanceSentReviewCursor(cpState.pathKey, cpState.cpId, run.consumed);
  const session = newSentReviewSession(mode, run.items);
  session.poolSize = run.poolSize;
  session.cyclesCompleted = run.cyclesCompleted;
  session.milestone = Math.floor(before / run.poolSize) < run.cyclesCompleted;
  state.sentReview = session;
  state.sentReviewMode = mode;   // remembered for the "run more" button
}

// Grade one attempt. Reuses fuzzyMatch (DES-39) unchanged, so leniency is
// identical to everywhere else speech is checked.
//
// The 'produce' mode NEVER records a mismatch as wrong (DES-44). Given only an
// English prompt, a learner can produce valid Cantonese that is not the stored
// sentence — 唔該 for 多謝 — and the app cannot tell that from an error. So it
// asserts neither, and the result is recorded as 'close': shown, not judged.
function gradeSentReviewAttempt(heard) {
  const sr = state.sentReview;
  const item = currentSentReviewItem();
  if (!sr || !item) return;
  const matched = fuzzyMatch(heard, item.c);
  const mode = sentReviewModeAt(sr, sr.idx);
  sr.heard = heard;
  if (matched) {
    sr.status = 'matched';
    sr.results[sr.idx] = 'matched';
  } else if (mode === 'produce') {
    sr.status = 'mismatch';
    sr.results[sr.idx] = 'close';     // no verdict — see above
  } else {
    sr.status = 'mismatch';
    sr.results[sr.idx] = 'mismatch';
  }
}

function sentReviewNext() {
  const sr = state.sentReview;
  if (!sr) return;
  if (sr.results[sr.idx] === undefined) sr.results[sr.idx] = 'revealed';
  if (sr.idx >= sr.items.length - 1) { sr.finished = true; }
  else { sr.idx++; sr.status = 'idle'; sr.heard = ''; sr.revealed = false; }
}

function sentReviewTally() {
  const sr = state.sentReview;
  if (!sr) return { matched: 0, close: 0, mismatch: 0, revealed: 0 };
  const t = { matched: 0, close: 0, mismatch: 0, revealed: 0 };
  sr.results.forEach(r => { if (t[r] !== undefined) t[r]++; });
  return t;
}



// ── Path lesson navigation ────────────────────────────────────────────────────
// Open a topic as a path lesson, resetting the per-lesson view state. Shared by
// the timeline's step cards and the stage stepper's sibling taps, so the two can
// never drift in what they reset. Pushes a nav entry: BACK steps back through
// the lessons you opened, the same as any other lesson transition.
// The transient view state that must not survive a lesson change. Extracted at
// v121 so openPathLesson() and the no-path branch of goToTier() cannot drift in
// what they clear — the same reason openPathLesson() itself was extracted.
function resetLessonViewState() {
  state.mode         = 'study';
  state.tab          = 'words';
  state.flipped      = {};
  state.speaking     = null;
  state.sentenceBreakdownOpen = {};
  state.sentenceRevealed = {};
  state.sentenceNoteClosed = {};
  state.convo        = freshConvoState();
}

function openPathLesson(topicKey, tier) {
  state.topic        = topicKey;
  state.currentRound = tier;
  state.nav          = 'topics';
  state.topicsView   = false;
  state.fromPath     = true;
  state.fromPathTier = tier;
  resetLessonViewState();
  pushNav();
  window.scrollTo(0, 0);
  render();
}

// ── Top-level destination navigation ──────────────────────────────────────────
// Go to one of the five top-level destinations, resetting the state that must
// not survive the move. Shared by the tab bar and the header nameplate, so the
// two can never drift in what they reset — the same reason openPathLesson()
// above was extracted from its three call sites.
//
// Always pushes. It took a `replace` option at v116, because its caller then was
// the drawer, whose open state was its own history entry that the destination
// had to overwrite. The tab bar has no such entry — a tab tap is a plain forward
// move — so at v117 the option had exactly zero call sites and was removed
// rather than left as a parameter nobody passes.
//
// Returns false when already on the destination with nothing to reset, so
// callers can no-op instead of stacking identical history entries (which makes
// BACK look broken: it appears to do nothing until the duplicates are consumed).
function goToDestination(target) {
  // Leaving must exit any open checkpoint session first. render() checks
  // state.checkpoint BEFORE state.nav, so without this the chosen destination
  // never shows — the checkpoint hub just redraws.
  const inCheckpoint = !!state.checkpoint;
  const alreadyThere =
    state.nav === target && !inCheckpoint && !state.fromPath && !state.settingsOpen && !state.sentSpeakOpen &&
    (target !== 'topics' || state.topicsView) &&
    (target !== 'path'   || state.pathView === 'list');
  if (alreadyThere) return false;

  // Cost guard 1 (DES-61): a recording never survives leaving its screen. Chat
  // and Translate had no teardown here — harmless when the browser's listener
  // ended itself within seconds, not with a recorder that runs until told.
  abandonSpeech();
  state.checkpoint = null;
  state.checkpointAct = null;
  state.checkpointQuiz = null;
  // A sentence review session must not survive leaving the checkpoint, and the
  // mic must not be left live against a screen that is gone — same rule the
  // settings and Learn speak sheets follow.
  if (state.sentReview) { stopListening(); stopAudioFile(); state.sentReview = null; }
  // Topics always returns to its home view, the Learning Path to the path list.
  if (target === 'topics') state.topicsView = true;
  if (target === 'path') state.pathView = 'list';
  // Entering Review always shows Words directly (no session, always fresh).
  if (target === 'review') {
    state.wordReview = null;
    refreshReviewBadge().then(render);
  }
  state.nav = target;
  state.fromPath = false;          // any top-level navigation clears the path-return flag
  state.fromPathTier = null;
  state.settingsOpen = false;      // the sheet never survives a destination change
  if (state.sentSpeakOpen) { stopListening(); stopAudioFile(); state.speaking = null; state.sentSpeakOpen = false; }
  pushNav();
  return true;
}

// ── Checkpoint navigation ─────────────────────────────────────────────────────
// Open a checkpoint hub. Records which checkpoint, clears any activity.
function openCheckpoint(pathKey, stageId) {
  const cp = getStageCheckpoint(pathKey, stageId);
  if (!cp) return;
  state.checkpoint = { pathKey, stageId, cpId: cp.id };
  state.checkpointAct = null;
  state.sentReview = null;
  pushNav();
  render();
}
function closeCheckpoint() {
  // Route through history so the back stack stays consistent.
  history.back();
}

// ── Checkpoint Words activity (reuses the quiz session shape) ─────────────────
// Builds a quiz session over the capped, shuffled word pool. Mirrors the existing
// word quiz session shape so renderQuizCore can render it unchanged.
function startCheckpointWords() {
  const cpState = state.checkpoint;
  if (!cpState) return;
  const stage = getStage(cpState.pathKey, cpState.stageId);
  const cp = getStageCheckpoint(cpState.pathKey, cpState.stageId);
  const cap = (cp && cp.wordCap) || CHECKPOINT_WORD_CAP_DEFAULT;
  const pool = shuffle(getCheckpointWords(cpState.pathKey, stage)).slice(0, cap);
  if (!pool.length) return;
  state.checkpointAct = 'words';
  state.checkpointQuiz = {
    pool,
    idx: 0,
    selected: null,
    done: false,
    score: 0,
    direction: storage.getQuizDirection() || 'zh-en',
    choices: buildCheckpointWordChoices(pool, 0),
    missed: [],   // word objects answered wrong — feeds the diagnostic
  };
  pushNav();
  render();
}
// 4 choices for a word quiz question: the answer + 3 distractors drawn from the pool.
function buildCheckpointWordChoices(pool, idx) {
  const answer = pool[idx];
  const others = shuffle(pool.filter((_, i) => i !== idx)).slice(0, 3);
  return shuffle([answer, ...others]);
}
function advanceCheckpointWords() {
  const q = state.checkpointQuiz;
  if (!q) return;
  const next = q.idx + 1;
  if (next >= q.pool.length) { q.done = true; render(); return; }
  q.idx = next;
  q.selected = null;
  q.choices = buildCheckpointWordChoices(q.pool, next);
  render();
}

// ── Diagnostic (session-only, no persistence) ─────────────────────────────────
// Given the missed words' stage topics, find the topic that accounts for the
// most misses. Returns { topicKey, label, count } only when a topic has 2+
// misses (a genuine signal), else null.
function checkpointDiagnostic(stage, missedTopicKeys) {
  if (!missedTopicKeys || !missedTopicKeys.length) return null;
  const counts = {};
  for (const tk of missedTopicKeys) counts[tk] = (counts[tk] || 0) + 1;
  let best = null;
  for (const tk of Object.keys(counts)) {
    if (!best || counts[tk] > counts[best]) best = tk;
  }
  if (!best || counts[best] < 2) return null;
  return { topicKey: best, label: (lessonShape(best) || {}).label || best, count: counts[best] };
}
// Which stage topic does a word belong to? (first stage topic whose taught-round
// vocab contains this Chinese surface form). Used to attribute word-quiz misses.
function wordTopicInStage(pathKey, stage, word) {
  // Matches the taught-round word pool (see getCheckpointWords).
  for (const tk of (stage.topics || [])) {
    for (const round of stageTopicRounds(pathKey, tk)) {
      if ((getRoundWords(tk, round) || []).some(w => w.c === word.c)) return tk;
    }
  }
  return null;
}

function buildPrompt(text, direction) {
  const isToYue = direction === 'en-yue';
  const sourceLabel = isToYue ? 'English' : 'Cantonese (in characters or jyutping)';
  const targetLabel = isToYue ? 'Cantonese' : 'English';
  return `You are a Cantonese language learning assistant. Translate the following ${sourceLabel} text to ${targetLabel}.

Important rules:
- Use COLLOQUIAL Cantonese (HK style), not Mandarin/Standard Written Chinese
- Use Cantonese-specific characters where appropriate (e.g. 嘅, 咗, 嚟, 喺, 唔, 啲, 咁, 嗰)
- Use jyutping romanization (with tone numbers 1-6)
- Provide a word-by-word breakdown grouping characters into meaningful chunks

Input: "${text}"

Respond ONLY with valid JSON in this exact format (no markdown, no code fences, no commentary):
{
  "zh": "Cantonese characters here",
  "jp": "jyutping with tone numbers here",
  "en": "English meaning here",
  "bd": [
    {"c": "chunk in Chinese", "j": "chunk in jyutping", "e": "chunk meaning in English"}
  ]
}`;
}

function parseAiResponse(text) {
  // Strip code fences if present, find first { ... } block
  const cleaned = text.replace(/```json\s*|\s*```/g, '').trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('No JSON found in response');
  const obj = JSON.parse(match[0]);
  if (!obj.zh || !obj.jp || !obj.en || !Array.isArray(obj.bd)) {
    throw new Error('Response missing required fields');
  }
  return obj;
}

// ── Provider implementations ──
async function callGemini(prompt, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.3, responseMimeType: 'application/json' },
  });

  // Retry up to 3 times on transient errors (503, 502, 429-with-retry)
  const maxAttempts = 3;
  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Gemini returned empty response');
      return text;
    }
    const errText = await res.text();
    const isTransient = res.status === 503 || res.status === 502 || res.status === 504;
    lastErr = `Gemini error ${res.status}: ${errText.slice(0, 200)}`;
    if (!isTransient || attempt === maxAttempts) {
      throw new Error(lastErr);
    }
    // Exponential backoff: 1s, then 2s
    await new Promise(r => setTimeout(r, attempt * 1000));
  }
  throw new Error(lastErr);
}

async function callClaude(prompt, apiKey) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Claude error ${res.status}: ${errText.slice(0, 200)}`);
  }
  const data = await res.json();
  const text = data?.content?.[0]?.text;
  if (!text) throw new Error('Claude returned empty response');
  return text;
}

async function callOpenAI(prompt, apiKey) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${errText.slice(0, 200)}`);
  }
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('OpenAI returned empty response');
  return text;
}

// Single entry point — rest of app calls only this
async function translateText(text, direction = 'en-yue') {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('Missing API key');
  const prompt = buildPrompt(text, direction);
  let raw;
  switch (TRANSLATION_PROVIDER) {
    case 'gemini': raw = await callGemini(prompt, apiKey); break;
    case 'claude': raw = await callClaude(prompt, apiKey); break;
    case 'openai': raw = await callOpenAI(prompt, apiKey); break;
    default: throw new Error('Unknown provider: ' + TRANSLATION_PROVIDER);
  }
  return parseAiResponse(raw);
}

// ── Speech recognition ───────────────────────────────────────────────────────
let _recognition = null;

// Arabic digit → Chinese numeral. The recogniser writes spoken numbers as
// digits: 一加二係三 (jat1 gaa1 ji6 hai6 saam1) came back from the probe as
// 一家衣鞋3, where the final 3 IS 三 (saam1) — heard correctly, then
// unmatchable. Targets are authored in characters and contain no digits, so
// this is a no-op on the target side and only ever repairs the heard side.
//
// VALUE-AWARE, not per digit (DES-48, correcting DES-46). The original fold
// converted each digit separately, so 10 became 一零 (jat1 ling4) rather than
// 十 (sap6) — which turned a correctly-spoken 我生日係三月十號 into a visible
// error against its own target, the exact false-reject DES-39 exists to avoid.
// DES-46's stated reason for going per-digit was that place value "would need
// to know the target". Measured against the corpus, it doesn't: all 24 distinct
// numeral runs across the 101 lines containing one are value forms (十一, 三十五,
// 四十, 一百, 一百八十, 二百, 五百, 一千). There is no digit-string reading
// anywhere in the content — no year, no phone number — so there is nothing for
// a target to disambiguate.
//
// Runs of 5+ digits keep the per-digit fold, because that IS the case where a
// value reading would be a guess: a long number is read digit by digit.
//
// TARGET-AWARE since v174 (DES-67, revising DES-48). Two things broke the
// "no target needed" finding above. (1) 兩 (loeng5): on a device, a correctly
// spoken 我有兩個細路 (ngo5 jau5 loeng5 go3 sai3 lou6) came back as 我有2個細路
// and the fold made the 2 into 二 (ji6), so it was marked wrong. The digit 2 is
// the recogniser declining to choose between 二 and 兩; it is not a learner
// error. (2) v173 added lines read digit by digit — 我住六零八號房 (ngo5 zyu6
// luk6 ling4 baat3 hou6 fong2) and the phone numbers in the Numbers chat — so
// 608 folded to 六百零八 (luk6 baak3 ling4 baat3) and could never match.
//
// So, when the caller knows the target, each digit run is read the way the
// target reads it: the value form, then the digit-by-digit form, each allowed
// to have any 二 read as 兩, and the first one the target contains wins. With
// no match — the learner said a different number, or there is no target — the
// value form above is used, exactly as before. Only digits the recogniser
// WROTE are ever read this way. A recognised 二 character is left alone, so
// 二個 (ji6 go3) said for 兩個 (loeng5 go3) still counts as an error — an edit
// against the allowance, and a mark on the grid — whenever the recogniser
// commits to a character. What is accepted is the case where it did not
// commit: there the learner gets the benefit of the doubt.
//
// Every caller that compares or displays heard text passes the target, so the
// "You said" line and the grid below it still fold identically (DES-48).
// tools/jyutping-check.js asserts every render.js call passes one.
const ASR_DIGITS = { '0':'零', '1':'一', '2':'二', '3':'三', '4':'四',
                     '5':'五', '6':'六', '7':'七', '8':'八', '9':'九' };
// Index = power of ten, so ASR_PLACES[2] is the marker for the hundreds column.
const ASR_PLACES = ['', '十', '百', '千'];

// Fold every run of Arabic digits in `text` to its Chinese numeral form.
// Punctuation and everything else passes through untouched, so this is safe to
// use for DISPLAY as well as for comparison — and it is used for both, from
// this one function, so the "You said" line and the breakdown grid can never
// disagree about what a number was (DES-48).
//
// `target` is the line the learner was asked to say (characters, punctuation
// allowed). Optional: without it the fold is the plain value fold.
function foldAsrNumerals(text, target) {
  const perDigit = run => [...run].map(d => ASR_DIGITS[d]).join('');
  const valueForm = run => {
    if (run.length > 4) return perDigit(run);
    const n = parseInt(run, 10);
    if (n === 0) return '零';
    const digits = String(n).split('').map(Number);
    let out = '', pendingZero = false;
    for (let i = 0; i < digits.length; i++) {
      const d = digits[i], place = digits.length - 1 - i;
      if (d === 0) { pendingZero = true; continue; }
      // An interior zero collapses to a single 零 regardless of how many
      // columns it spans: 1005 is 一千零五, not 一千零零五.
      if (pendingZero && out) out += '零';
      pendingZero = false;
      // 10–19 is 十 / 十一, never 一十 / 一十一 — the form the corpus authors
      // (十一, 十二, 十五 all appear) and the form actually spoken. Only when
      // the 1 is the LEADING digit, so 110 stays 一百一十.
      if (!(place === 1 && d === 1 && i === 0)) out += ASR_DIGITS[String(d)];
      out += ASR_PLACES[place];
    }
    return out;
  };
  // The target's characters only, so a number the target splits with
  // punctuation (九四六八，零七三二) is still found when the recogniser ran it
  // together. Every numeral is in the basic CJK block.
  const t = (target || '').replace(/[^一-鿿]/g, '');
  return (text || '').replace(/[0-9]+/g, run => {
    const value = valueForm(run);
    if (!t) return value;
    // Each candidate with every 二 allowed to be 兩, as a pattern, so the
    // target supplies the spelling: whichever of 二 / 兩 it has at that place.
    for (const cand of [value, perDigit(run)]) {
      const m = t.match(new RegExp(cand.replace(/二/g, '[二兩]')));
      if (m) return m[0];
    }
    return value;
  });
}

// The punctuation every speak comparison ignores — ONE list (v163). Until then
// it was written out separately in normalizeChinese(), renderSpeakBreakdown()
// and the "You said" reading, and every copy missed the full-width semicolon ；,
// which one corpus line uses (Greetings, 介紹下；失禮喇). On that line the grid
// never drew, the "You said" line could not line up, and the ； cost the learner
// one of their allowed edits, because no recogniser ever writes it.
const SPEAK_PUNCT = '\\s，。！？、；,!?.;\\-';
const SPEAK_PUNCT_ALL  = new RegExp(`[${SPEAK_PUNCT}]`, 'g');
const SPEAK_PUNCT_ONE  = new RegExp(`^[${SPEAK_PUNCT}]$`);
const SPEAK_PUNCT_TAIL = new RegExp(`[${SPEAK_PUNCT}]+$`);

// A target split the way every speak comparison reads it: its characters with
// punctuation removed, and its jyutping one syllable per whitespace-separated
// token, trailing punctuation removed. `aligned` is false when the two counts
// differ (a Latin name in the line, say), and callers then decline rather than
// guess. Shared by renderSpeakBreakdown() and heardReadingsFromTarget(), so the
// grid and the "You said" line can never read the same target differently.
function speakTargetParts(targetC, targetJ) {
  const chars = [...(targetC || '')].filter(c => !SPEAK_PUNCT_ONE.test(c));
  const syls = (targetJ || '').split(/\s+/)
    .map(x => x.replace(SPEAK_PUNCT_TAIL, ''))
    .filter(Boolean);
  return { chars, syls, aligned: chars.length > 0 && chars.length === syls.length };
}

function normalizeChinese(text, target) {
  // Strip whitespace and Chinese punctuation, and fold Arabic digits to their
  // Chinese numerals, for comparison. Pass the target when normalising HEARD
  // text, so digits are read the way the target reads them (DES-67).
  return foldAsrNumerals((text || '').replace(SPEAK_PUNCT_ALL, ''), target);
}

// Edit-distance (Levenshtein) between two strings. Order-sensitive.
// `eq(i, j, a, b)` decides whether heard character a at position i equals target
// character b at position j. It takes POSITIONS because a character's reading
// depends on the word it sits in (DES-57), so it cannot be decided from the two
// characters alone. Defaults to identity, so any caller that does not opt in
// compares exactly as it did before DES-57.
function editDistance(a, b, eq) {
  eq = eq || IDENTITY_EQ;
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  // Use a rolling row of size b.length+1
  let prev = new Array(b.length + 1);
  let curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      // eq(), not ===: a recogniser homophone is not an edit the learner made,
      // so it must not consume the budget fuzzyMatch() allows for edits they
      // DID make (DES-57).
      const cost = eq(i - 1, j - 1, a[i - 1], b[j - 1]) ? 0 : 1;
      curr[j] = Math.min(
        curr[j - 1] + 1,       // insertion
        prev[j]   + 1,         // deletion
        prev[j - 1] + cost     // substitution
      );
    }
    [prev, curr] = [curr, prev];
  }
  return prev[b.length];
}

// Collapse consecutive duplicate substrings of length >= minLen. Defends against
// speech-recognition glitches where the recogniser emits "星期六得星期六得…" instead of
// "星期六得…" for a single utterance. minLen=4 is safe against legitimate Cantonese
// reduplications (好好, 慢慢, 馬馬虎虎 etc. are all 1–2 char base patterns).
function deduplicateRepeats(s, minLen) {
  minLen = minLen || 4;
  let changed = true;
  // Cap iterations defensively in case of pathological input
  for (let safety = 0; changed && safety < 20; safety++) {
    changed = false;
    for (let len = Math.floor(s.length / 2); len >= minLen; len--) {
      for (let i = 0; i + 2 * len <= s.length; i++) {
        if (s.substring(i, i + len) === s.substring(i + len, i + 2 * len)) {
          s = s.substring(0, i + len) + s.substring(i + 2 * len);
          changed = true;
          break;
        }
      }
      if (changed) break;
    }
  }
  return s;
}

// ── SAME-SOUND EQUALITY (DES-57) ───────────────────────────────────────────
// Two DIFFERENT characters that the learner cannot have pronounced differently.
//
// WHY THIS EXISTS. The recogniser picks a character, not a sound, and for a
// syllable with several homophones the one it picks varies between attempts on
// the same utterance. Measured on one reported sentence: 粥 (zuk1) came back as
// 竹 (zuk1) on one attempt and 捉 (zuk1) on the next, and 同 (tung4) came back
// as 筒 (tung4). All are real words, all identical in sound AND tone to the
// target. Comparing characters therefore reported three mistakes the learner
// did not make, and — for an audience that cannot read Chinese, which is the
// assumed audience — showed a character as the proof of an error it could not
// read. That is a false reject on the one axis the learner is being judged on,
// and a false reject is the expensive error here (DES-39).
//
// TONE STILL COUNTS, and that is the whole point of comparing READINGS rather
// than merely folding homophones away: 我 (ngo5) against 餓 (ngo6) stays a
// mismatch, because ngo5 and ngo6 are not the same sound. This rule forgives
// what the recogniser chose; it forgives nothing the learner said.
//
// ONE READING EACH, NOT ALL OF THEM. An earlier draft accepted a match if ANY
// reading of one character met ANY reading of the other. Measured, that was far
// too loose: the vendored dictionary carries a long tail of rare and literary
// alternates, and under that rule 心 (sam1) passed for 新 (san1), 係 (hai6) for
// 喺 (hai2), 時 (si4) for 士 (si6) and 花 (faa1) for 化 (faa3) — every one of
// them destroying a tone distinction the corpus actively teaches. The single
// best reading per character is what makes this a homophone rule rather than a
// general amnesty.
//
// THE POLYPHONE COMPROMISE, STATED. 35 of the 644 corpus characters carry more
// than one taught reading, and data/char-jyutping.json stores only the majority
// one plus `amb: true`. So for those, a sentence using the MINORITY reading
// resolves its target character to the majority reading here. The effect is a
// mismatch on a character the learner may have said correctly — a false reject,
// which is the same direction the app already failed in before this change, and
// never a false pass.
//
// ── READ THE WHOLE STRING, NEVER ONE CHARACTER (v151) ──────────────────────
// The v150 version of this rule resolved ONE character at a time, and that was
// wrong in a way worth keeping written down, because the correct version looks
// more complicated and someone will be tempted to simplify it back.
//
// charJyutpingSyllables() asks the dictionary for the WHOLE string at once so it
// can segment words and pick each character's reading IN CONTEXT. Handing it a
// single character destroys exactly that. Reported case: the recogniser returned
// 蕃茄 (faan1 ke2) for the corpus's 番茄 (faan1 ke2) — a real variant spelling of
// "tomato", correctly pronounced. In the word 蕃茄 the dictionary reads 蕃 as
// faan1; ALONE it reads faan4, a different word. So the v150 code compared faan1
// against faan4 and drew a cross on a character the learner had said perfectly.
//
// The same screenshot showed the bug in one view: the "You said" line printed
// faan1 under 蕃, because that line resolves the whole sentence, while the grid
// beside it marked the character wrong. **Two resolutions of one rule
// disagreeing is the v140 and v144 defect shape**, arrived at a third time by
// the very change meant to apply its lesson.
//
// Not rare, and not confined to variant spellings: 355 of 7,506 corpus
// characters (4.7%) read differently alone than in their word, including 呢
// (ni1 in context, ne1 alone), 生 (sang1 / saang1) and 坐 (co5 / zo6).
//
// So readings are resolved per STRING, once, and compared by position. Both the
// heard text and the target text go through the same function the display uses,
// which is what makes the panel and the matcher incapable of disagreeing.

// Readings for one whole string, indexed by position among its HAN characters
// only — the same indexing charJyutpingSyllables() returns and
// renderSpeakBreakdown() aligns against, so a Han-only string (which is what
// normalizeChinese() produces for comparison) indexes 1:1 with its characters.
function readingsFor(text) {
  return charJyutpingSyllables(text || '').map(s => s.reading || null);
}

// Build the equality test for ONE comparison of two whole strings. Returns a
// function taking POSITIONS, not characters, because a character's reading is
// only meaningful alongside its neighbours.
//
// A character with no reading from either source never matches anything. That
// is deliberate: an unknown character is not evidence the learner was right, and
// guessing would turn a coverage gap into a silent pass. tools/jyutping-check.js
// asserts every corpus character resolves, so this should only be reachable for
// recogniser output from outside the corpus.
function sameSoundAt(heardText, targetText) {
  const hr = readingsFor(heardText), tr = readingsFor(targetText);
  return (i, j) => {
    const a = hr[i], b = tr[j];
    return !!a && a === b;
  };
}

// The single equality test every speak comparison goes through. fuzzyMatch(),
// editDistance() and alignChars() all take one of these rather than testing
// `===` themselves, for the reason written on isForgivenParticleSwap() below: a
// rule that decides something and a panel that reports it must read from one
// place, or the learner is shown an error the matcher already forgave.
//
// The default, used when no reading context was supplied, is plain identity —
// so a caller that has not opted in behaves exactly as it did before DES-57
// rather than silently getting a weaker comparison.
const IDENTITY_EQ = (i, j, a, b) => a === b;

// Wrap a positional same-sound test into the (i, j, a, b) shape the comparison
// functions use, falling back to identity for a character pair with no reading.
function speakEqFor(heardText, targetText) {
  const same = sameSoundAt(heardText, targetText);
  return (i, j, a, b) => a === b || same(i, j);
}

// Sentence-final particles, for the free-particle rule in fuzzyMatch() below.
// Kept in sync with data/topics/particles.json by a check in tools/validate.js —
// if that file gains or loses a particle, the validator fails until this matches.
// Hand-maintained derived data drifts silently, so the drift is made loud rather
// than trusted not to happen.
const SPEAK_FINAL_PARTICLES = new Set(['喇', '啦', '呀', '嗎', '喎', '囉', '㗎', '咋', '咩', '吖']);

// Spellings the recogniser emits for a particle the corpus writes differently.
// SEPARATE FROM THE SET ABOVE ON PURPOSE. validate.js asserts that
// SPEAK_FINAL_PARTICLES mirrors the words taught in particles.json exactly, and
// that assertion is worth keeping — so an ASR variant cannot go in it. The
// alternative was teaching 架 (gaa3) as a vocabulary word, which would put a
// spelling the corpus never uses into a lesson. 架 (gaa3) appears 119 times in
// the corpus as 㗎 (gaa3) and zero times as itself.
const SPEAK_PARTICLE_VARIANTS = new Map([['架', '㗎']]);

const canonicalParticle = c => SPEAK_PARTICLE_VARIANTS.get(c) || c;

// Is this pair a sentence-final particle swap the app forgives? Both fuzzyMatch()
// and renderSpeakBreakdown() go through here rather than testing the set
// themselves. THAT IS THE POINT OF THE FUNCTION: the rule lived only in
// fuzzyMatch() until v144, so the breakdown panel drew a red mark on a character
// the matcher had already decided was fine, and the learner was shown an error
// in a sentence the app had passed. Same shape as DES-41. A rule that decides
// something and a panel that reports it must read from one place.
function isForgivenParticleSwap(a, b) {
  if (!a || !b || a === b) return false;
  const ca = canonicalParticle(a), cb = canonicalParticle(b);
  // Covers both cases in one test: a genuine swap between two taught particles
  // (喇 laa3 / 啦 laa1, which differ in meaning but not reliably in the audio),
  // and a variant spelling of the same particle (架 gaa3 for 㗎 gaa3, where the
  // canonical forms are identical and nothing differs at all).
  return SPEAK_FINAL_PARTICLES.has(ca) && SPEAK_FINAL_PARTICLES.has(cb);
}

function fuzzyMatch(heard, target) {
  // Leniency, sized from measured recogniser behaviour rather than picked.
  //
  // This was previously an exact match, and that produced a ~25% false-reject
  // rate on sentences in the ASR probe: 我食咗飯，仲飲咗茶 (ngo5 sik6 zo2 faan6,
  // zung6 jam2 zo2 caa4) came back with 中 (zung1) for 仲 (zung6), and
  // 我部電話太舊喇 (ngo5 bou6 din6 waa2 taai3 gau6 laa3) came back with 夠 (gau3)
  // for 舊 (gau6) — correct speech marked wrong, which is the failure mode that
  // matters most here. A false reject costs trust; a missed error costs nothing
  // the app was catching anyway.
  //
  // Two rules, each earning its place against the probe's captured cases:
  let h = normalizeChinese(heard, target);
  let t = normalizeChinese(target);
  if (!h || !t) return false;
  if (h === t) return true;

  // 1) A DIFFERING SENTENCE-FINAL PARTICLE IS FREE. 喇 (laa3) and 啦 (laa1) are a
  //    real tone minimal pair, but particles are acoustically reduced and highly
  //    variable in running speech, so a swap between them is not evidence the
  //    learner said anything wrong. tools/asr-testset.js excludes them as probe
  //    targets for the same reason. Only the final character, only when both
  //    sides are particles.
  const hLast = h[h.length - 1], tLast = t[t.length - 1];
  if (isForgivenParticleSwap(hLast, tLast)) {
    h = h.slice(0, -1);
    t = t.slice(0, -1);
    if (h === t) return true;
  }

  // 2) ONE EDIT PER FOUR TARGET CHARACTERS, and below four characters, exact.
  //    Scaling matters: a single substitution in an eight-character sentence is
  //    almost always a recogniser homophone, whereas a single substitution in a
  //    two-character word IS the word (媽媽 maa1 maa1 heard as 嫲嫲 maa4 maa4 is
  //    a different word, not a glitch). The short-string floor is what keeps
  //    vocabulary-length targets strict while sentences get room.
  //
  // A FOLD IS NOT AN EDIT (v152). The early return below used to be
  // `if (!allowance) return false`, which short-circuited before the comparison
  // ran — so on a target under four characters a DES-57 homophone could never be
  // forgiven, however identical it sounded. Reported case: 唔該晒 (m4 goi1
  // saai3) heard as 唔該曬 (m4 goi1 saai3), three characters, allowance 0. The
  // grid applied the fold and drew three green ticks; the matcher never got that
  // far and returned false, so the learner was told the attempt failed while
  // being shown that every character was right. **The fourth instance of the
  // matcher and the panel disagreeing (v140, v144, v151, this).**
  //
  // Letting the comparison run instead costs no strictness. With allowance 0
  // only a distance of ZERO passes, which means every character either matched
  // outright or folded — a real substitution still scores 1 and still fails, so
  // 媽媽 (maa1 maa1) heard as 嫲嫲 (maa4 maa4) is rejected exactly as before. The
  // floor still governs EDITS; it simply no longer governs things that were
  // never edits.
  //
  // Eleven corpus conversation lines sit under the floor, including both
  // 唔該晒 (m4 goi1 saai3) variants.
  const allowance = Math.floor(t.length / 4);
  // The eq is built from h and t AS THEY ARE NOW — after normalisation and after
  // any particle slice above — because the readings are indexed by position in
  // the string actually being compared. Building it from the raw arguments would
  // shift every index by whatever those steps removed (DES-57, v151).
  return editDistance(h, t, speakEqFor(h, t)) <= allowance;
}

// Align heard text against target text and return per-target-char status:
//   { status: 'match' }                            — target[j] was said correctly
//   { status: 'wrong', heardChar: '<char>' }       — target[j] was said as a different char
//   { status: 'missing' }                          — target[j] was skipped/not heard
// 'match' and 'wrong' also carry `heardIdx`, the position in `heard` that
// target[j] lined up with — heardJyutping() needs to know which heard character
// each lesson syllable belongs to (DES-65, v163). Nothing else reads it.
//
// Standard Needleman-Wunsch / Levenshtein DP, then backtrack the optimal path.
// Both inputs should be normalized (punctuation/whitespace stripped) before calling.
// `eq` as on editDistance() — positional, defaults to identity.
function alignChars(heard, target, eq) {
  eq = eq || IDENTITY_EQ;
  const m = heard.length, n = target.length;
  if (!n) return [];
  // DP matrix: dp[i][j] = min edits to turn heard[0..i] into target[0..j]
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = eq(i - 1, j - 1, heard[i - 1], target[j - 1]) ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,         // deletion from heard
        dp[i][j - 1] + 1,         // insertion (= target char missing)
        dp[i - 1][j - 1] + cost   // substitution or match
      );
    }
  }
  // Backtrack from (m,n) to (0,0) — prefer diagonal moves on ties (more intuitive alignment)
  const marks = new Array(n);
  let i = m, j = n;
  while (i > 0 && j > 0) {
    // Same test as the DP above, and as fuzzyMatch(). A homophone scores a
    // plain 'match' here — no extra state, so the grid draws an ordinary tick
    // with nothing underneath it (the decision taken with the DES-57 rule).
    const same = eq(i - 1, j - 1, heard[i - 1], target[j - 1]);
    const diag = dp[i - 1][j - 1] + (same ? 0 : 1);
    if (dp[i][j] === diag) {
      marks[j - 1] = same ? { status: 'match', heardIdx: i - 1 }
                          : { status: 'wrong', heardChar: heard[i - 1], heardIdx: i - 1 };
      i--; j--;
    } else if (dp[i][j] === dp[i][j - 1] + 1) {
      marks[j - 1] = { status: 'missing' };
      j--;
    } else {
      // up: extra heard char — no corresponding target slot
      i--;
    }
  }
  while (j > 0) { marks[j - 1] = { status: 'missing' }; j--; }
  return marks;
}

// Build the visual per-syllable breakdown grid for the Speak mismatch panel.
// Returns { html: '', hasDiff: false } when char↔syllable alignment can't be
// cleanly established (e.g. a foreign word like 'William' embedded in
// Chinese), so the caller can fall back.
//
// `variant` controls how a non-matching syllable is coloured:
//   'bad'   (default) — var(--feedback-bad). A genuine rejected mismatch.
//   'close' — var(--brand)/var(--brand-text-dark), already documented as
//             neutral, not error (styles.css). For a forgiven near-miss
//             (DES-39 accepts it, but DES-41 stops presenting the differing
//             syllable as an error inside a "you got it right" panel — the
//             same colour communicated a tone verdict DES-38 rules out).
// `hasDiff` tells the caller whether ANY syllable failed to match, so it can
// choose the "Close" wrapper/copy without a second, duplicate alignment pass
// — an exact match has hasDiff:false and looks identical to before this
// parameter existed, regardless of which variant was requested.
function renderSpeakBreakdown(heard, targetC, targetJ, variant) {
  variant = variant || 'bad';
  const badColor  = variant === 'close' ? 'var(--brand-text-dark)' : 'var(--feedback-bad)';
  const markColor = variant === 'close' ? 'var(--brand)'           : 'var(--feedback-bad)';

  const { chars: charArr, syls: jpArr, aligned } = speakTargetParts(targetC, targetJ);
  if (!aligned) return { html: '', hasDiff: false };   // alignment-impossible — caller handles fallback

  const heardClean = normalizeChinese(heard, targetC);
  const targetClean = charArr.join('');
  // Same eq, same two strings the matcher compares — this is what makes the grid
  // incapable of marking a character the matcher already forgave (DES-57).
  const marks = alignChars(heardClean, targetClean, speakEqFor(heardClean, targetClean));

  // fuzzyMatch() rule 1 drops a differing sentence-final particle from the
  // comparison entirely, so it never costs an edit. Show it as correct here for
  // the same reason: marking it wrong reports an error the app has already
  // decided is not one, which is what made a passing attempt read as a failure.
  // Only the final slot, and only when the heard character is a particle too —
  // the same two conditions the matcher applies.
  const lastIdx = charArr.length - 1;
  const lastMark = marks[lastIdx];
  if (lastMark && lastMark.status === 'wrong'
      && isForgivenParticleSwap(lastMark.heardChar, charArr[lastIdx])) {
    marks[lastIdx] = { status: 'match' };
  }

  const hasDiff = marks.some(m => !m || m.status !== 'match');

  const cols = charArr.map((c, idx) => {
    const m = marks[idx] || { status: 'missing' };
    const bad = m.status !== 'match';
    const tone = jpArr[idx].match(/[1-6]/);
    const toneColor = tone ? TONES[tone[0]].color : 'var(--muted-dark)';
    const charColor = bad ? badColor : 'var(--ink)';
    const jpColor   = bad ? badColor : toneColor;
    const mark = m.status === 'match'   ? '✓'
               : m.status === 'wrong'   ? m.heardChar
               : '·';   // missing
    const markStyle = m.status === 'match' ? 'color:var(--feedback-good-text);font-weight:600;'
                    : m.status === 'wrong' ? `color:${markColor};font-weight:600;font-size:14px;`
                    : 'color:var(--muted-dark);font-weight:600;';
    return `<div class="bd-col">
      <div class="bd-char" style="color:${charColor}">${c}</div>
      <div class="bd-status" style="${markStyle}">${mark}</div>
      <div class="bd-jp" style="color:${jpColor};font-weight:700">${jpArr[idx]}</div>
    </div>`;
  }).join('');

  return { html: `<div class="speak-breakdown">${cols}</div>`, hasDiff };
}

// Decide what the learner actually said, given the accumulated transcript and
// the individual final segments the recogniser emitted.
//
// ACCUMULATION FIRST, ALWAYS. For a genuinely long utterance the segments are
// continuations and only the accumulation can match; falling back to segments
// first would break every multi-clause conversation line. The segment pass is a
// fallback for the case the accumulation cannot represent: a REVISION, where a
// later segment replaces an earlier one rather than extending it, and appending
// the two produces something that matches nothing.
//
// Measured against the 13 recorded attempts in tools/fixtures/tail-probe-*.json:
// accumulation alone passes 2, accumulation-then-segments passes 3. The extra
// one is a fluent speaker whose correct reading arrived as a revision and was
// concatenated into rubbish.
//
// A segment is only ever ACCEPTED, never used to reject: if nothing matches,
// the accumulation is what gets shown, because that is the fullest record of
// what was heard.
//
// BEST MATCH, NOT FIRST MATCH (v150). Accumulation still wins every tie, so the
// rule above is intact — but it no longer wins when a segment matches the target
// MORE closely. DES-57 forced this: once homophones stop costing an edit, a
// truncated accumulation can come in under the budget on the strength of the
// freed allowance, and the old first-match rule then returned it and stopped.
// The recorded case is attempt #11 in tools/fixtures/tail-probe-numbers-t1-s03
// .json, where 一家二係 (jat1 gaa1 ji6 hai6) passed because 家 (gaa1) now folds
// to 加 (gaa1) — and was shown to the learner in place of the segment
// 一加二係三 (jat1 gaa1 ji6 hai6 saam1), which is what they actually said, in
// full. Both verdicts are "pass"; only the sentence echoed back differs, and
// showing the destroyed one is precisely the fault the segment pass exists to
// repair.
function resolveHeard(accumulated, segments, target) {
  const t = normalizeChinese(target);
  const score = s => editDistance(normalizeChinese(s, target), t);
  let best = null;
  if (fuzzyMatch(accumulated, target)) best = { heard: accumulated, matched: true, d: score(accumulated) };
  for (const seg of (segments || [])) {
    if (seg === accumulated || !fuzzyMatch(seg, target)) continue;
    const d = score(seg);
    // Strictly less: an equally good segment does not displace the accumulation.
    if (!best || d < best.d) best = { heard: seg, matched: true, d };
  }
  if (best) return { heard: best.heard, matched: true };
  return { heard: accumulated, matched: false };
}

// ── AZURE RECORD-THEN-TRANSCRIBE (DES-61, MOCK-40-B, v160) ──────────────────
// Why this exists: Chrome on Android does not honour `continuous = true` — it
// ends a recognition session at a pause of roughly three to four seconds, so a
// learner who stops to think mid-sentence is cut off (STATUS § Notes,
// 2026-11-02). With a speech key saved, every speak surface instead RECORDS
// until the learner taps Stop, and the clip is sent to Azure's fast
// transcription. Nothing ends a recording but the learner, or the 30-second
// safety stop below.
//
// It was measured before it was built (IN_PROGRESS.md, the listening cut-off):
// fast transcription returned both halves of every sentence through pauses of
// up to 8 seconds; across the whole corpus in two voices it was rejected by the
// app's own matcher 1.0% of the time against a 10% bar; a native speaker on the
// Pixel scored 10 of 10; the wait after Stop was a median 0.83s. The probes are
// tools/azure-pause-check.js, tools/azure-corpus-check.js and
// tools/listen-probe.html, with their raw results in tools/runs/.
//
// THE CONTRACT IS startSpeechRecognition()'s, UNCHANGED. Same getTarget /
// getStatus / applyPatch / onMatch; same 'listening' → 'matched' | 'mismatch'
// statuses, graded by the same resolveHeard(). Three statuses are added, all
// rendered by shared helpers in render.js:
//   'checking'  between Stop and the result (typically under a second)
//   'nothing'   no speech in the clip, or Azure returned no words — never sent
//               if the clip was silent, and never graded either way
//   'failed'    the clip could not be checked: failReason 'key' (Azure refused
//               the key), 'mic' (no microphone), or 'network' (anything else)
//
// THREE COST GUARDS, agreed with William 2026-11-03. Azure bills per second of
// audio sent, so:
//   1. Leaving discards. abandonSpeech() — called on top-level navigation, the
//      back button, the app being hidden (screen lock, app switch) and page
//      unload — stops the recorder and sends nothing.
//   2. A silent clip is never sent. analyseSpeech() finds the speech in the
//      clip; with less than SPEECH_MIN_VOICED_MS of it, the result is
//      'nothing' and no request is made.
//   3. Only the speech is sent: silence before and after it is trimmed, with
//      a small margin either side so a soft first consonant is not clipped.
// Plus the safety stop: SPEECH_MAX_MS, after which the clip is checked as
// normal and the result says it stopped automatically.
//
// ABORT SEMANTICS MATCH THE BROWSER PATH. stopListening() discards silently and
// patches nothing, because every caller resets its own status afterwards — the
// browser path relies on the same thing, so its late onend sees "not listening"
// and does nothing. A session token makes that true here too: anything async
// that resolves after an abort finds its token stale and drops its result.
// abandonSpeech() is the one path that DOES reset the screen, because nothing
// else will when the phone is simply locked.

const AZURE_FAST_API_VERSION = '2024-11-15';   // as the probes used
const SPEECH_MAX_MS = 30000;                   // safety stop (mockup 40 §3)
const SPEECH_TIMEOUT_MS = 20000;               // a request that takes longer is 'failed', not hung
const SPEECH_RATE = 16000;                     // Azure wants 16 kHz mono PCM
const SPEECH_FRAME = 320;                      // 20 ms at 16 kHz
// Calibrated on the eleven native-speaker recordings from the Pixel
// (tools/runs/listen-probe-native-*.json, AGC off as here): room noise floor
// about 0.0005 RMS, speech frames comfortably above 0.008, and every clip held
// at least 1.2 s of speech. tools/speech-silence-harness.js pins all eleven.
const SPEECH_RMS_FLOOR = 0.008;
const SPEECH_NOISE_MULT = 3;
const SPEECH_MIN_VOICED_MS = 160;
const SPEECH_TRIM_PAD_BEFORE_MS = 300;
const SPEECH_TRIM_PAD_AFTER_MS = 400;

let _azure = null;          // the live session, or null
let _speechToken = 0;       // bumped on every start and every abort
let _speechCtx = null;      // one AudioContext, reused — Android caps how many exist

function getSpeechCreds() {
  const v = storage.getSpeechKey && storage.getSpeechKey();
  return v && v.key ? { key: v.key, region: (v.region || 'australiaeast').toLowerCase() } : null;
}
function canRecordSpeech() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}
// 'azure' when a key is saved and the browser can record; otherwise the
// browser's own listener, exactly as before v160 (DES-61's fallback).
function speechEngine() {
  return getSpeechCreds() && canRecordSpeech() ? 'azure' : 'browser';
}
// Is speaking possible at all on this browser, by either engine?
function speechSupported() {
  return speechEngine() === 'azure' || !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}
// A speak surface is busy while recording or checking: replay and the mic are
// unavailable, for the reason the replay rule already gives — played audio
// would be recorded.
function speakBusy(status) { return status === 'listening' || status === 'checking'; }

function speechAudioContext() {
  if (!_speechCtx || _speechCtx.state === 'closed') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    _speechCtx = Ctx ? new Ctx() : null;
  }
  if (_speechCtx && _speechCtx.state === 'suspended') _speechCtx.resume().catch(() => {});
  return _speechCtx;
}

// Find the speech in a clip. Pure, so tools/speech-silence-harness.js can lift
// it and pin it against real recordings. `pcm` is Float32 at SPEECH_RATE.
// Returns { voicedMs, start, end } — sample offsets of the trimmed span, padded,
// clamped to the clip — or voicedMs 0 when nothing in it is speech.
function analyseSpeech(pcm) {
  const frames = Math.floor(pcm.length / SPEECH_FRAME);
  if (!frames) return { voicedMs: 0, start: 0, end: 0 };
  const rms = new Array(frames);
  for (let f = 0; f < frames; f++) {
    let sum = 0;
    for (let i = f * SPEECH_FRAME, e = i + SPEECH_FRAME; i < e; i++) sum += pcm[i] * pcm[i];
    rms[f] = Math.sqrt(sum / SPEECH_FRAME);
  }
  // The clip's own noise floor, so a noisy room raises the bar with it.
  const floor = rms.slice().sort((a, b) => a - b)[Math.floor(frames * 0.1)];
  const thr = Math.max(SPEECH_RMS_FLOOR, floor * SPEECH_NOISE_MULT);
  let first = -1, last = -1, voiced = 0;
  for (let f = 0; f < frames; f++) {
    if (rms[f] > thr) { voiced++; if (first < 0) first = f; last = f; }
  }
  const frameMs = SPEECH_FRAME * 1000 / SPEECH_RATE;
  if (voiced * frameMs < SPEECH_MIN_VOICED_MS) return { voicedMs: voiced * frameMs, start: 0, end: 0 };
  const padB = Math.round(SPEECH_TRIM_PAD_BEFORE_MS * SPEECH_RATE / 1000);
  const padA = Math.round(SPEECH_TRIM_PAD_AFTER_MS * SPEECH_RATE / 1000);
  return {
    voicedMs: voiced * frameMs,
    start: Math.max(0, first * SPEECH_FRAME - padB),
    end: Math.min(pcm.length, (last + 1) * SPEECH_FRAME + padA),
  };
}

// 16 kHz mono 16-bit WAV. Azure's short-audio endpoint answers WebM with HTTP
// 200 and an EMPTY result rather than an error (STATUS § Notes), so the clip is
// always rebuilt as PCM — fast transcription accepts WAV too, and it keeps the
// documented fallback (the short-audio endpoint) one URL away.
function pcmToWav(pcm) {
  const buf = new ArrayBuffer(44 + pcm.length * 2);
  const v = new DataView(buf);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, SPEECH_RATE, true); v.setUint32(28, SPEECH_RATE * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, 'data'); v.setUint32(40, pcm.length * 2, true);
  for (let i = 0; i < pcm.length; i++) {
    const s = Math.max(-1, Math.min(1, pcm[i]));
    v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buf], { type: 'audio/wav' });
}

// Recorder output (webm/opus on Android) → Float32 PCM at 16 kHz mono.
async function decodeToSpeechPcm(blob) {
  const ctx = speechAudioContext();
  const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
  const frames = Math.max(1, Math.ceil(decoded.duration * SPEECH_RATE));
  const off = new OfflineAudioContext(1, frames, SPEECH_RATE);
  const src = off.createBufferSource();
  src.buffer = decoded; src.connect(off.destination); src.start();
  return (await off.startRendering()).getChannelData(0);
}

// One request to fast transcription. Resolves to { text } or { fail, detail,
// transient }. `detail` is a short description of what actually
// went wrong (status or error, and how long it took) — see _speechFailDetail.
// `transient` marks the failures worth one automatic retry: no response at
// all, a timeout, a 429 throttle, or a 5xx. A refused key (401/403) and any
// other 4xx are not transient — sending the same request again cannot help.
async function transcribeAzure(wavBlob, creds) {
  const url = 'https://' + creds.region + '.api.cognitive.microsoft.com'
            + '/speechtotext/transcriptions:transcribe?api-version=' + AZURE_FAST_API_VERSION;
  const form = new FormData();
  form.append('audio', wavBlob, 'clip.wav');
  form.append('definition', JSON.stringify({ locales: ['zh-HK'] }));
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), SPEECH_TIMEOUT_MS);
  const t0 = Date.now();
  const took = () => ' after ' + ((Date.now() - t0) / 1000).toFixed(1) + 's';
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': creds.key, 'Accept': 'application/json' }, body: form, signal: ctl.signal });
    if (res.status === 401 || res.status === 403) return { fail: 'key', detail: 'HTTP ' + res.status + took() };
    if (!res.ok) return { fail: 'network', detail: 'HTTP ' + res.status + took(),
                          transient: res.status === 429 || res.status >= 500 };
    const json = await res.json().catch(() => null);
    // Judge the payload, never the status code.
    const text = json && Array.isArray(json.combinedPhrases) ? json.combinedPhrases.map(p => p.text || '').join('') : '';
    return { text };
  } catch (e) {
    const timedOut = ctl.signal.aborted;
    return { fail: 'network', transient: true,
             detail: (timedOut ? 'no answer (timed out)' : 'no response (' + (e && e.name || 'error') + ')') + took() };
  } finally {
    clearTimeout(timer);
  }
}

// TEMPORARY DIAGNOSTIC (v161) — remove before anyone else uses the app.
// The last "Couldn't check that one" failure, in words: shown as a small muted
// line under the notice so a real-device failure says what it was. It lives
// here rather than in the four surfaces' state because only one recording can
// be in flight at a time, and so removing it later is one variable and one
// line in renderSpeakNotice(). Cleared at the start of every recording.
let _speechFailDetail = '';
function speechFailDetail() { return _speechFailDetail; }

// One automatic retry of the SAME clip for a transient failure (v161), after a
// fixed short pause. Not Retry-After: Azure's header isn't exposed to the
// browser cross-origin, so the page cannot read it — a fixed wait is what
// actually happens either way, and saying so here beats code that looks like
// it honours a header it never sees. On F0 the likely 429 is the one-request
// concurrency limit, which clears in about a second.
// The retry re-sends audio already recorded, so at worst it doubles the
// seconds billed for that one attempt — and only when the first try failed.
const SPEECH_RETRY_WAIT_MS = 1000;
async function transcribeAzureWithRetry(wavBlob, creds, alive) {
  const first = await transcribeAzure(wavBlob, creds);
  if (!first.fail || !first.transient) return first;
  await new Promise(r => setTimeout(r, SPEECH_RETRY_WAIT_MS));
  if (alive && !alive()) return first;
  const second = await transcribeAzure(wavBlob, creds);
  if (second.fail) second.detail = 'first try ' + first.detail + '; retry ' + second.detail;
  return second;
}

// Check a key on Save (DES-62). Tries the token endpoint first, which sends no
// audio. If the browser cannot reach it, falls back to fast transcription with
// half a second of silence — the one Azure path proven reachable from this
// origin. Resolves 'ok' | 'key' | 'network'.
async function checkSpeechKey(creds) {
  try {
    const res = await fetch('https://' + creds.region + '.api.cognitive.microsoft.com/sts/v1.0/issueToken',
      { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': creds.key } });
    if (res.ok) return 'ok';
    if (res.status === 401 || res.status === 403) return 'key';
  } catch (e) { /* unreachable from this origin — try the proven path */ }
  const r = await transcribeAzure(pcmToWav(new Float32Array(SPEECH_RATE / 2)), creds);
  return r.fail ? r.fail : 'ok';
}

// The two live indicators write to their own elements rather than re-rendering
// the app every 250 ms. render() rebuilds them each time it runs; the next tick
// simply finds the new ones.
// m:ss since the live recording started — also what render() prints, so a
// re-render mid-recording shows the true time rather than flashing 0:00.
function speechElapsedLabel() {
  const sec = _azure && _azure.recorder ? Math.floor((Date.now() - _azure.startedAt) / 1000) : 0;
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}
function speechTick(session) {
  const t = speechElapsedLabel();
  document.querySelectorAll('.speak-timer').forEach(el => { if (el.textContent !== t) el.textContent = t; });
}
function speechLevelFrame(session) {
  if (!_azure || _azure !== session || !session.analyser) return;
  const a = session.analyser, data = session.levelData;
  a.getByteFrequencyData(data);
  // Five bands across roughly 190 Hz – 3.7 kHz, where speech lives.
  const bands = [[2, 5], [5, 9], [9, 15], [15, 25], [25, 40]];
  const bars = document.querySelectorAll('.speak-level i');
  bands.forEach(([lo, hi], k) => {
    let sum = 0; for (let i = lo; i < hi; i++) sum += data[i];
    const v = sum / (hi - lo) / 255;
    const h = 4 + Math.round(14 * Math.max(0, (v - 0.15) / 0.85));
    if (bars[k]) bars[k].style.height = h + 'px';
  });
  session.raf = requestAnimationFrame(() => speechLevelFrame(session));
}

function releaseSpeechSession(session) {
  if (!session) return;
  clearInterval(session.tick); clearTimeout(session.cap);
  if (session.raf) cancelAnimationFrame(session.raf);
  try { if (session.source) session.source.disconnect(); } catch (e) {}
  // Release the mic between attempts, so Android's mic indicator goes off.
  if (session.stream) session.stream.getTracks().forEach(t => t.stop());
  session.stream = null;
}

async function startAzureRecording(getTarget, getStatus, applyPatch, onMatch) {
  abortAzureSession();
  if (_recognition) { try { _recognition.abort(); } catch (e) {} _recognition = null; }
  const token = ++_speechToken;
  const session = { token, getStatus, applyPatch, capped: false, chunks: [], startedAt: Date.now() };
  _azure = session;
  const alive = () => _azure === session && _speechToken === token;
  // Created inside the tap, before any await, so mobile browsers let it run.
  const ctx = speechAudioContext();
  _speechFailDetail = '';
  applyPatch({ status: 'listening', heard: '', capped: false, failReason: '' });

  try {
    session.stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
  } catch (e) {
    if (!alive()) return;
    releaseSpeechSession(session); _azure = null;
    applyPatch({ status: 'failed', failReason: 'mic' });
    return;
  }
  if (!alive()) { releaseSpeechSession(session); return; }

  const type = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm', 'audio/mp4']
    .find(t => MediaRecorder.isTypeSupported(t)) || '';
  const rec = type ? new MediaRecorder(session.stream, { mimeType: type }) : new MediaRecorder(session.stream);
  session.recorder = rec;
  rec.ondataavailable = e => { if (e.data && e.data.size) session.chunks.push(e.data); };
  rec.onstop = () => finishAzureSession(session, type, getTarget, onMatch);
  rec.onstart = () => {
    session.startedAt = Date.now();
    session.tick = setInterval(() => speechTick(session), 250);
    session.cap = setTimeout(() => { session.capped = true; finishListening(); }, SPEECH_MAX_MS);
    if (ctx) {
      try {
        session.source = ctx.createMediaStreamSource(session.stream);
        session.analyser = ctx.createAnalyser();
        session.analyser.fftSize = 512;
        session.levelData = new Uint8Array(session.analyser.frequencyBinCount);
        session.source.connect(session.analyser);
        speechLevelFrame(session);
      } catch (e) { /* the meter is a reassurance, not a requirement */ }
    }
  };
  rec.start();
}

async function finishAzureSession(session, mimeType, getTarget, onMatch) {
  releaseSpeechSession(session);
  if (_azure !== session || _speechToken !== session.token || session.aborted) return;
  const alive = () => _azure === session && _speechToken === session.token;
  const patch = p => { if (alive()) session.applyPatch(p); };
  const done = p => { if (alive()) { _azure = null; session.applyPatch(p); } };
  patch({ status: 'checking' });

  let pcm;
  try { pcm = await decodeToSpeechPcm(new Blob(session.chunks, mimeType ? { type: mimeType } : undefined)); }
  catch (e) { return done({ status: 'nothing', capped: session.capped }); }
  if (!alive()) return;

  // Guards 2 and 3: a silent clip is never sent; only the speech is.
  const span = analyseSpeech(pcm);
  if (!span.voicedMs || span.end <= span.start) return done({ status: 'nothing', capped: session.capped });

  const creds = getSpeechCreds();
  if (!creds) return done({ status: 'failed', failReason: 'key' });
  const r = await transcribeAzureWithRetry(pcmToWav(pcm.subarray(span.start, span.end)), creds, alive);
  if (!alive()) return;
  if (r.fail) { _speechFailDetail = r.detail || ''; return done({ status: 'failed', failReason: r.fail }); }
  const text = (r.text || '').trim();
  if (!text) return done({ status: 'nothing', capped: session.capped });
  const g = resolveHeard(text, [], getTarget());
  done({ status: g.matched ? 'matched' : 'mismatch', heard: g.heard, capped: session.capped });
  if (g.matched && onMatch) onMatch();
}

// Silent discard: stops the recorder and drops anything in flight. Callers
// reset their own status (see ABORT SEMANTICS above).
function abortAzureSession() {
  const s = _azure;
  if (!s) return null;
  s.aborted = true;
  _azure = null;
  _speechToken++;
  try { if (s.recorder && s.recorder.state !== 'inactive') s.recorder.stop(); } catch (e) {}
  releaseSpeechSession(s);
  return s;
}

// Guard 1: leaving discards, and resets the screen it came from, because when
// the phone is simply locked no caller is there to do it.
function abandonSpeech() {
  const s = abortAzureSession();
  if (s) { try { s.applyPatch({ status: 'idle', heard: '' }); } catch (e) {} }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) abandonSpeech(); });
window.addEventListener('pagehide', () => abandonSpeech());

// Shared speech-recognition core for both conversation Speak mode and the
// sentence "Say it back" sheet (DES-38/40). Do NOT duplicate this — the
// Android quirk-handling below (cumulative finals, dedup) took five failed
// probe builds to get right (see docs/PROBE_METHOD.md and the ASR notes in
// STATUS.md); a second hand-written copy is exactly how that gets lost again.
// getTarget()/getStatus()/applyPatch() let each caller supply its own state
// location without this function knowing which one it is. getTarget() is
// called at onend, not at start, matching the original conversation
// behaviour — it reads whichever line/sentence is current at the moment
// recognition actually ends, not the one at the moment it began.
function startSpeechRecognition(getTarget, getStatus, applyPatch, onMatch) {
  // v160 (DES-61): with a speech key saved, record-then-transcribe instead.
  // Everything below this line is the browser path, unchanged.
  if (speechEngine() === 'azure') { startAzureRecording(getTarget, getStatus, applyPatch, onMatch); return; }
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) return;
  if (_recognition) { try { _recognition.abort(); } catch(e){} }

  const rec = new SpeechRec();
  rec.lang = 'yue-Hant-HK';
  // Asks to keep listening through pauses. Chrome on Android does NOT honour
  // it: a session ends by itself at a pause of roughly 3–4 seconds (tail-probe
  // controls ended at 4.6s and 4.9s unprompted). That is why v160 added the
  // Azure path above (DES-61); this one remains the fallback with no key.
  rec.continuous = true;
  rec.interimResults = true;    // capture words as they're heard
  rec.maxAlternatives = 3;

  let finalTranscript = '';
  let interimTranscript = '';
  // Every non-empty final segment the recogniser emitted, kept separately from
  // the accumulation. The recogniser sometimes REVISES rather than continues:
  // the tail probe caught it emitting 一家二係 (jat1 gaa1 ji6 hai6) and then
  // 一加二係三 (jat1 gaa1 ji6 hai6 saam1) — the second being exactly right —
  // whereupon rule 3 below appended them into 一家二係一加二係三 and destroyed
  // the correct answer. Rule 2 could not catch it because the revision does not
  // start with what it replaces (加 gaa1 vs 家 gaa1). See resolveHeard().
  const finalSegments = [];

  rec.onresult = (e) => {
    interimTranscript = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const transcript = e.results[i][0].transcript;
      if (e.results[i].isFinal) {
        // Three rules to defend against recogniser quirks:
        //  1) Skip exact duplicate — recogniser emitted the same segment twice
        //  2) Replace on cumulative-and-extending — segment is full transcript so far
        //  3) Otherwise treat as a true delta and append
        if (finalTranscript && transcript === finalTranscript) {
          // rule 1 — skip
        } else if (finalTranscript && transcript.length > finalTranscript.length && transcript.startsWith(finalTranscript)) {
          finalTranscript = transcript;  // rule 2
        } else {
          finalTranscript += transcript; // rule 3
        }
        // Post-pass: collapse any consecutive-duplicate substring of length >= 4.
        // Safety net for delivery patterns that slip past rules 1–3.
        finalTranscript = deduplicateRepeats(finalTranscript);
        if (transcript && transcript.trim()) finalSegments.push(transcript.trim());
      } else {
        interimTranscript += transcript;
      }
    }
    applyPatch({ heard: (finalTranscript + interimTranscript).trim() || '…' });
  };
  rec.onerror = (e) => {
    if (e.error === 'no-speech' || e.error === 'aborted') return;  // user-initiated stop
    applyPatch({ status: 'mismatch', heard: '(error: ' + e.error + ')' });
  };
  rec.onend = () => {
    // Recognition session ended — if the caller is still in 'listening' mode, evaluate result
    if (getStatus() === 'listening') {
      const accumulated = finalTranscript.trim();
      if (!accumulated) {
        applyPatch({ status: 'idle', heard: '' });
      } else {
        const target = getTarget();
        const r = resolveHeard(accumulated, finalSegments, target);
        applyPatch({ status: r.matched ? 'matched' : 'mismatch', heard: r.heard });
        if (r.matched && onMatch) onMatch();
      }
    }
  };

  applyPatch({ status: 'listening', heard: '' });
  try { rec.start(); } catch(e) {
    applyPatch({ status: 'idle' });
  }
  _recognition = rec;
}

// Conversation Speak mode — patches state.convo.speakStatus/speakHeard and
// renders after every patch, same as before the recognition core was shared.
function applyConvoSpeakPatch(patch) {
  if ('status' in patch) state.convo.speakStatus = patch.status;
  if ('heard'  in patch) state.convo.speakHeard  = patch.heard;
  if ('capped' in patch) state.convo.speakCapped = patch.capped;          // v160
  if ('failReason' in patch) state.convo.speakFail = patch.failReason;    // v160
  render();
}
function startListening() {
  startSpeechRecognition(
    () => activeConvoSource().lines[state.convo.speakStep].c,
    () => state.convo.speakStatus,
    applyConvoSpeakPatch,
    () => speakConvoLine(state.convo.speakStep)
  );
}

// Sentence "Say it back" sheet — patches state.sentSpeak.status/heard. No
// onMatch callback: unlike a conversation line, a standalone sentence has no
// next line to auto-advance into.
function applySentSpeakPatch(patch) {
  if ('status' in patch) state.sentSpeak.status = patch.status;
  if ('heard'  in patch) state.sentSpeak.heard  = patch.heard;
  if ('capped' in patch) state.sentSpeak.capped = patch.capped;          // v160
  if ('failReason' in patch) state.sentSpeak.fail = patch.failReason;    // v160
  render();
}
function startSentSpeakListening(target) {
  startSpeechRecognition(() => target, () => state.sentSpeak.status, applySentSpeakPatch, null);
}

// Checkpoint sentence review — third consumer of startSpeechRecognition().
// Same core, same Android quirk handling; only the state location differs.
// No onMatch callback: unlike a conversation line there is nothing to
// auto-advance into, and unlike the Learn sheet the result screen is where the
// learner decides what happens next.
function applySentReviewPatch(patch) {
  const sr = state.sentReview;
  if (!sr) return;
  if ('status' in patch) sr.status = patch.status;
  if ('heard' in patch) sr.heard = patch.heard;
  if ('capped' in patch) sr.capped = patch.capped;          // v160
  if ('failReason' in patch) sr.fail = patch.failReason;    // v160
  // The final verdict is graded, not taken from the recogniser's own status:
  // 'produce' mode must never record a mismatch as wrong (DES-44).
  if (patch.status === 'matched' || patch.status === 'mismatch') {
    gradeSentReviewAttempt(patch.heard !== undefined ? patch.heard : sr.heard);
  }
  render();
}

function startSentReviewListening(target) {
  startSpeechRecognition(() => target, () => (state.sentReview ? state.sentReview.status : 'idle'), applySentReviewPatch, null);
}


// Translate speak-back - FOURTH consumer of startSpeechRecognition() (DES-49).
// Same core as the Learn sheet, Chat and the checkpoint review; only the state
// location differs. No onMatch callback: there is nothing to advance into, and
// the learner decides what happens next.
//
// The target is the TRANSLATED sentence, which unlike every other consumer did
// not come from the corpus. That is fine for matching - normalizeChinese() and
// fuzzyMatch() are text operations and never consult the corpus - but see
// speakTranslateTarget() below for the one place it does matter.
function applyTranslateSpeakPatch(patch) {
  const tr = state.translate;
  if ('status' in patch) tr.speakStatus = patch.status;
  if ('heard'  in patch) tr.speakHeard  = patch.heard;
  if ('capped' in patch) tr.speakCapped = patch.capped;          // v160
  if ('failReason' in patch) tr.speakFail = patch.failReason;    // v160
  render();
}

function startTranslateSpeakListening(target) {
  startSpeechRecognition(() => target, () => state.translate.speakStatus, applyTranslateSpeakPatch, null);
}

// SINGLE POINT OF AUDIO RESOLUTION for the Translate screen.
//
// Everywhere else, "listen" plays a pre-generated Azure file keyed by a stable
// ID. A translation has no stable ID and no file, so this is the one surface
// still using the browser's own speechSynthesis via speak(). That is a weaker
// model to imitate than the rest of the app offers, and replacing it with a
// runtime Azure call is agreed work - but it needs the server-side proxy from
// docs/PRODUCTISATION_REVIEW.md (A2) first, because unlike the Gemini key the
// Azure key would be OURS, not the learner's, and cannot go in the client.
//
// This function exists so that swap is a one-function change rather than a hunt
// through call sites. Both the result Listen button and the speak-back replay
// go through here; nothing else should call speak() on this screen.
function speakTranslateTarget(text, onDone) {
  speak(text, onDone);
}


function stopListening() {
  abortAzureSession();
  if (_recognition) { try { _recognition.abort(); } catch(e){} _recognition = null; }
}

// User pressed stop — gracefully end so onend fires and processes result
function finishListening() {
  // Azure: stopping the recorder hands the clip to finishAzureSession().
  if (_azure && _azure.recorder && _azure.recorder.state === 'recording') {
    clearTimeout(_azure.cap);
    try { _azure.recorder.stop(); } catch (e) {}
    return;
  }
  // Stop tapped before the recorder started (the mic permission prompt was
  // still open): there is nothing to check, so this is a cancel.
  if (_azure && !_azure.recorder) { abandonSpeech(); return; }
  if (_recognition) { try { _recognition.stop(); } catch(e){} }
}

// ── Translate speech input ───────────────────────────────────────────────────
let _translateRec = null;

function startTranslateListening() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    state.translate.error = 'Speech recognition not supported on this browser';
    render();
    return;
  }
  if (_translateRec) { try { _translateRec.abort(); } catch(e){} }

  const isToYue = state.translate.direction === 'en-yue';
  const rec = new SpeechRec();
  // For en-yue mode: input is English. For yue-en mode: input is Cantonese.
  rec.lang = isToYue ? 'en-US' : 'yue-Hant-HK';
  rec.continuous = true;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  let finalTranscript = '';

  rec.onresult = (e) => {
    // Process results from e.resultIndex onwards with a persistent finalTranscript.
    // Some Android Chrome builds deliver each final result as the CUMULATIVE transcript
    // rather than a delta — detect that and replace, so we don't end up with
    // "II haveI have green pants" style triplication.
    let interimText = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const seg = e.results[i][0].transcript;
      if (e.results[i].isFinal) {
        if (finalTranscript && seg === finalTranscript) {
          // rule 1 — skip exact duplicate
        } else if (finalTranscript && seg.length > finalTranscript.length && seg.startsWith(finalTranscript)) {
          finalTranscript = seg;
        } else {
          finalTranscript += seg;
        }
        finalTranscript = deduplicateRepeats(finalTranscript);
      } else {
        interimText += seg;
      }
    }
    state.translate.inputText = (finalTranscript + interimText).trim();
    // Update textarea directly without full re-render to avoid focus loss
    const ta = document.getElementById('translate-input');
    if (ta) ta.value = state.translate.inputText;
  };
  rec.onerror = (e) => {
    if (e.error === 'no-speech' || e.error === 'aborted') return;
    state.translate.error = 'Speech error: ' + e.error;
    state.translate.listening = false;
    render();
  };
  rec.onend = () => {
    if (state.translate.listening) {
      state.translate.listening = false;
      state.translate.inputText = finalTranscript.trim() || state.translate.inputText;
      render();
    }
  };

  state.translate.listening = true;
  state.translate.error = null;
  render();
  try { rec.start(); } catch(e) {
    state.translate.listening = false;
    state.translate.error = 'Could not start microphone';
    render();
  }
  _translateRec = rec;
}

function stopTranslateListening() {
  if (_translateRec) { try { _translateRec.stop(); } catch(e){} }
}

