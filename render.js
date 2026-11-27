// ===================================================================
// render.js — rendering, events, init
// Loaded THIRD (after data.js, app.js). All render* functions, event wiring,
// and the init() bootstrap.
// ===================================================================

// The persistent chrome below the content, mounted identically by all five of
// render()'s exit points — the main one and the four loading/error shells.
// One helper rather than five copies of the pair, so a screen can never end up
// with the tab bar but no settings sheet (the drawer had this shape and got away
// with it only because it was a single call).
// The tab bar shows on the loading shells deliberately: a stuck load is exactly
// when you want a route out.
function renderChrome() {
  return renderTabBar() + renderSettingsSheet() + renderSentSpeakSheet();
}

// ── Render ────────────────────────────────────────────────────────────────────
// The five top-level destinations. Fixed to the viewport bottom and shown on
// EVERY screen — including topics and checkpoints. §3.10 originally hid it in
// detail screens to avoid colliding with a docked action bar; that bar was never
// built (MOCK-11-bar is still unbuilt, and MOCK-10-cont's continuation card is
// in-flow), so there was nothing to collide with, and hiding the main menu would
// only have made detail screens feel like dead ends. Amended 2026-08-01 — see
// DESIGN_SYSTEM §3.10.
function renderTabBar() {
  const rc = state.reviewBadge.liveCount;
  const items = [
    { key:'dashboard', icon:'home',      label:'Home'      },
    { key:'path',      icon:'path',      label:'Path'      },
    { key:'topics',    icon:'topics',    label:'Topics'    },
    { key:'review',    icon:'review',    label:'Review',   badge: rc },
    { key:'translate', icon:'translate', label:'Translate' },
  ];
  // A topic opened via the path, or an open checkpoint, both belong to "Path" —
  // otherwise a path lesson wrongly lights "Topics". Carried over unchanged from
  // the drawer; it was correct there and the same reasoning holds here.
  const activeNav = (state.checkpoint || state.fromPath) ? 'path' : state.nav;
  return `
    <nav class="tabs tabs--top" id="tabbar" aria-label="Main">
      ${items.map(item => {
        const on = activeNav === item.key;
        return `
        <button class="tab${on ? ' tab--on' : ''}" data-nav="${item.key}"${on ? ' aria-current="page"' : ''}>
          <span class="tab-ic">${icon(item.icon, 19)}${item.badge > 0 ? `<span class="tab-badge">${item.badge}</span>` : ''}</span>
          <span>${item.label}</span>
        </button>`;
      }).join('')}
    </nav>`;
}

// Settings, behind the header cog (DES-11: settings live in the header corner,
// never as a tab — a tab is a destination and settings is not one). MOCK-19-sheet:
// a bottom sheet sized to its contents rather than a fixed height, so two rows do
// not sit in a half-empty full-height surface.
function renderSettingsSheet() {
  if (!state.settingsOpen) return '';
  const speeds = [
    { key:'slow',   label:'Slow'   },
    { key:'normal', label:'Normal' },
    { key:'fast',   label:'Fast'   },
  ];
  const speedBtns = speeds.map(s =>
    `<button class="seg-btn${state.speed === s.key ? ' on' : ''}" data-speed="${s.key}"${state.speed === s.key ? ' aria-current="true"' : ''}>${s.label}</button>`
  ).join('');
  return `
    <div class="sheet-wrap" id="settings-sheet">
      <div class="sheet-scrim" id="settings-scrim"></div>
      <div class="sheet" role="dialog" aria-modal="true" aria-label="Settings">
        <div class="sheet-grab"></div>
        <div class="sheet-head">
          <h2 class="sheet-title">Settings</h2>
          <button class="btn-icon sheet-close" id="settings-close" aria-label="Close settings">${icon('close', 17)}</button>
        </div>
        <div class="set-row">
          <div class="set-label">Audio speed</div>
          <div class="set-help">Applies to every word and sentence.</div>
          <div class="seg">${speedBtns}</div>
        </div>
        ${renderSpeechKeyRow()}
      </div>
    </div>`;
}

// The speech key (DES-62, mockup 40 §4). Three states: no key, saved, and
// not accepted. Stored on this phone only, through the storage module like the
// Gemini key — but a separate area: the two keys are never interchangeable.
// "Key saved", not mockup 40's "Key works": the key was checked when it was
// saved, not on every visit, and this line should not claim more than that.
function renderSpeechKeyRow() {
  const ui = state.speechKeyUi;
  const stored = (storage.getSpeechKey && storage.getSpeechKey()) || { key: '', region: 'australiaeast' };
  const region = stored.region || 'australiaeast';
  const esc = v => String(v || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const body = stored.key && !ui.checking
    ? `<div class="key-row">
         <div class="key-state"><div class="key-ok">${icon('check', 13)} Key saved</div>
           <div class="key-meta">Ends …${esc(stored.key.slice(-4))} · ${esc(region)}</div></div>
         <button class="btn" id="speech-key-remove">Remove</button>
       </div>`
    : `<div class="key-row">
         <input type="password" id="speech-key-input" class="apikey-input" placeholder="Paste KEY 1"
           autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(ui.draftKey)}" ${ui.checking ? 'disabled' : ''}>
         <button class="btn btn--primary" id="speech-key-save" ${ui.checking ? 'disabled' : ''}>${ui.checking ? 'Checking…' : 'Save'}</button>
       </div>
       ${ui.error ? `<div class="key-bad">${ui.error}</div>` : ''}
       <div class="key-meta key-region">${ui.editRegion
         ? `Region: <input type="text" id="speech-region-input" class="apikey-input key-region-in" value="${esc(region)}"
              autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">`
         : `Region: ${esc(region)} · <button class="set-link" id="speech-region-edit">change</button>`}</div>`;
  return `
        <div class="set-row">
          <div class="set-label">Speech checking</div>
          <div class="set-help">An Azure Speech key lets the mic keep listening through pauses. Stored on this phone only.</div>
          ${body}
        </div>`;
}

// ── Shared by every speak surface (v160, DES-61, MOCK-40-B) ─────────────────
// The Learn sheet, Chat's Speak mode, the checkpoint sentence review and
// Translate's speak-back each draw their own card, but the parts that changed
// with record-then-transcribe live here once, so the four cannot drift apart —
// the same reasoning as DES-40's content-layer reuse.

function speakMicClass(status) {
  return status === 'listening' ? 'listening' : status === 'checking' ? 'checking' : 'idle';
}
function speakMicInner(status) {
  if (status === 'listening') return icon('stop', 22);
  if (status === 'checking') return '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
  return icon('mic', 22);
}
// Not tappable while checking: the clip has gone, and a second tap would start
// a new recording over a result that is about to land.
function speakMicAttrs(status) {
  return status === 'checking' ? 'disabled aria-disabled="true"' : '';
}

const SPEAK_LEVEL_BARS = '<i></i><i></i><i></i><i></i><i></i>';

// The block under the mic. Browser path: exactly as before v160. Azure path,
// recording: the five-bar level (MOCK-40-B) and the timer, both kept live by
// app.js writing to them directly. Checking: the SAME markup held invisible, so
// the card is the same height while the learner waits and nothing moves.
// `opts` is a plain parameter, destructured inside, NOT in the signature: the
// harnesses and probes lift functions by matching braces from the first `{`
// after the name, and a destructured parameter's brace would end the lift
// half-way through the signature (found building v160).
function renderSpeakLive(status, opts) {
  const { idleText, listeningText, stopHtml } = opts;
  if (status === 'listening') {
    if (speechEngine() !== 'azure') return `<div class="speak-status">${listeningText}</div>${stopHtml}`;
    return `<div class="speak-level">${SPEAK_LEVEL_BARS}</div>
      <div class="speak-status"><span class="speak-timer">${speechElapsedLabel()}</span> · press Stop when you've finished</div>
      ${stopHtml}`;
  }
  if (status === 'checking') {
    return `<div class="speak-level is-held" aria-hidden="true">${SPEAK_LEVEL_BARS}</div>
      <div class="speak-status">Checking what you said…</div>
      <div class="is-held" aria-hidden="true">${stopHtml}</div>`;
  }
  return `<div class="speak-status">${status === 'idle' ? idleText : ''}</div>`;
}

// The one line under an idle mic. It replaced "Allow microphone access if
// prompted", which the browser's own prompt already says. On the fallback it
// tells the truth: pausing will cut you off (mockup 40 §3).
function renderSpeakNote(status) {
  if (status !== 'idle') return '';
  return speechEngine() === 'azure'
    ? `<p class="speak-mic-note">Take your time — it keeps listening until you press Stop.</p>`
    : `<p class="speak-mic-note">Using the browser's listener, which may stop when you pause. Add a speech key in Settings to fix that.</p>`;
}

// Nothing heard / couldn't check. The neutral panel, never the error red:
// neither is a wrong answer (§4), and neither is ever graded.
function isSpeakNotice(status) { return status === 'nothing' || status === 'failed'; }
function renderSpeakNotice(status, failReason) {
  if (status === 'nothing') {
    return `<div class="speak-result-close"><b>I didn't catch anything.</b><br>Check the mic isn't covered, then try again a little closer.</div>`;
  }
  if (status === 'failed') {
    const line = failReason === 'key' ? 'Your speech key wasn’t accepted — check it in Settings.'
      : failReason === 'mic' ? 'The microphone isn’t available — allow it for this site, then try again.'
      : 'The speech checker didn’t answer — check your connection. Your attempt wasn’t marked either way.';
    // TEMPORARY DIAGNOSTIC (v161) — see _speechFailDetail in app.js.
    const detail = speechFailDetail();
    return `<div class="speak-result-close"><b>Couldn’t check that one.</b><br>${line}`
      + (detail ? `<span class="speak-fail-detail">${detail.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>` : '') + `</div>`;
  }
  return '';
}

// The 30-second safety stop, said once, quietly, under whatever the result was.
function renderSpeakCapped(capped, status) {
  return capped && (status === 'matched' || status === 'mismatch' || status === 'nothing')
    ? `<p class="speak-mic-note">Stopped automatically at 30 seconds.</p>` : '';
}

// The sentence "Say it back" sheet (DES-38/40, MOCK-27-sheet). Speak feedback
// on a single sentence — sentences only, per DES-38, and never states a tone
// verdict. Reuses the .sheet host built for Settings above and the
// .speak-card / result / breakdown markup Chat's conversation Speak mode
// already renders — renderSpeakBreakdown() is untouched, this is placement
// and reuse, not new machinery. Opened from a sentence card's mic button in
// renderSentences(); closed via closeSentSpeak() so phone BACK and the ✕
// agree, same pattern as the settings sheet.
function renderSentSpeakSheet() {
  if (!state.sentSpeakOpen) return '';
  const sp = state.sentSpeak;
  const sentence = getRoundSentences(state.topic, state.currentRound)[sp.idx];
  if (!sentence) return '';   // stale index across a topic/round change underneath the sheet

  const status = sp.status;
  const speaking = state.speaking === 'sent-speak-' + sp.idx;
  const statusText = {
    idle:      'Press the mic and say the line above',
    listening: 'Listening… speak the line, then press Stop',
    matched:   '',
    mismatch:  '',
  }[status] || '';

  // DES-48: the recogniser writes spoken numbers as digits, so 十 (sap6) comes
  // back as "10". Fold before BOTH the characters and their jyutping, from the
  // same foldAsrNumerals() the comparison uses, so this line can never disagree
  // with the breakdown grid below it about what a number was. Folding is the
  // more faithful reading, not a looser one — speech contains no digits, so the
  // digit was the recogniser's transcription choice, and undoing it recovers
  // what was said. It also matters that every glyph here is one the learner can
  // read back: charsToJyutping() gives digits no syllable at all, so an unfolded
  // "3月10號" printed six syllables under eight spoken ones.
  // DES-67: the fold takes the target, as the comparison's does, so 2 shows as
  // 兩 (loeng5) and 608 as 六零八 (luk6 ling4 baat3) where the line says them so.
  // DES-65: characters said exactly as taught take the lesson's own syllable,
  // so a perfect attempt can no longer read 哥哥 (go4 go1) as go1 go1. Same
  // call on all four "You said" surfaces.
  const heardShown  = sp.heard ? foldAsrNumerals(sp.heard, sentence.c) : '';
  const heardJp = heardShown ? heardJyutping(heardShown, sentence.c, sentence.j) : '';
  const heardLine = heardShown
    ? `<div class="speak-heard">You said: <strong>${heardShown}</strong>${heardJp ? `<div class="speak-heard-jp">${heardJp}</div>` : ''}</div>`
    : '';

  const result = status === 'matched'
    ? (() => {
        const { html: breakdown, hasDiff } = renderSpeakBreakdown(sp.heard || sentence.c, sentence.c, sentence.j, 'close');
        return `<div class="${hasDiff ? 'speak-result-close' : 'speak-result-good'}">
          <div>${hasDiff ? 'Close — here\u2019s what I heard.' : '✓ Great! You said it correctly.'}</div>
          ${breakdown ? breakdown : ''}
        </div>`;
      })()
    : status === 'mismatch'
    ? (() => {
        const { html: breakdown } = renderSpeakBreakdown(sp.heard, sentence.c, sentence.j, 'bad');
        return `<div class="speak-result-bad">
          <div style="font-weight:700;margin-bottom:4px">Hmm, that didn't quite match.</div>
          <div>Expected: <strong>${sentence.c}</strong></div>
          ${breakdown
            ? breakdown
            : `<div class="speak-heard-jp">${colorJyutping(sentence.j)}</div>`}
        </div>`;
      })()
    : '';

  return `
    <div class="sheet-wrap" id="sent-speak-sheet">
      <div class="sheet-scrim" id="sent-speak-scrim"></div>
      <div class="sheet" role="dialog" aria-modal="true" aria-label="Say it back">
        <div class="sheet-grab"></div>
        <div class="sheet-head">
          <h2 class="sheet-title">Say it back</h2>
          <div class="sheet-head-actions">
            <button class="btn-icon" id="sent-speak-listen"
              ${speakBusy(status) ? 'disabled aria-disabled="true"' : ''}
              title="${speakBusy(status) ? 'Not while listening' : 'Listen to the sentence'}">
              ${speaking ? icon('volume', 18) : iconPlay(16)}
            </button>
            <button class="btn-icon sheet-close" id="sent-speak-close" aria-label="Close">${icon('close', 17)}</button>
          </div>
        </div>
        <div class="speak-card">
          <div class="speak-target-zh">${sentence.c}</div>
          <div class="speak-target-jp">${colorJyutping(sentence.j)}</div>
          <div class="speak-target-en">${sentence.e}</div>
          <button class="mic-btn ${speakMicClass(status)}" id="sent-speak-mic" ${speakMicAttrs(status)}>
            ${speakMicInner(status)}
          </button>
          ${renderSpeakLive(status, {
            idleText: statusText,
            listeningText: 'Listening… speak the line, then press Stop',
            stopHtml: `<div class="speak-actions">
              <button class="speak-action-btn stop" id="sent-speak-stop-btn">⏹ Stop &amp; Check</button>
            </div>`,
          })}
          ${renderSpeakNote(status)}
          ${heardLine}
          ${result}
          ${renderSpeakNotice(status, sp.fail)}
          ${renderSpeakCapped(sp.capped, status)}
          ${status === 'matched' ? `
            <div class="speak-actions">
              <button class="speak-action-btn primary" id="sent-speak-done"><span class="icon-label">${icon('check', 14)} Done</span></button>
            </div>` : ''}
          ${status === 'mismatch' ? `
            <div class="speak-actions">
              <button class="speak-action-btn secondary" id="sent-speak-retry"><span class="icon-label">${icon('refresh', 14)} Try Again</span></button>
              <button class="speak-action-btn primary" id="sent-speak-done">Close</button>
            </div>` : ''}
          ${isSpeakNotice(status) ? `
            <div class="speak-actions">
              <button class="speak-action-btn secondary" id="sent-speak-done">Close</button>
              <button class="speak-action-btn primary" id="sent-speak-retry"><span class="icon-label">${icon('refresh', 14)} Try again</span></button>
            </div>` : ''}
        </div>
      </div>
    </div>`;
}

function renderTranslate() {
  const tr = state.translate;
  const hasKey = !!getApiKey();

  // API key setup screen if no key
  if (!hasKey) {
    return `
      <div class="translate-wrap">
        ${renderPageHeader('Translate', 'AI-powered translation with word-by-word breakdown')}
        <div class="apikey-setup">
          <h3>One-time setup</h3>
          <p>Paste your <strong>Google Gemini API key</strong> to enable translations. It's saved securely on your device only — never uploaded anywhere.</p>
          <input type="${tr.showApiKey ? 'text' : 'password'}" id="apikey-input" class="apikey-input" placeholder="AIza..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
          <button class="apikey-save" id="apikey-save">Save Key & Continue</button>
          <div class="apikey-toggle-row">
            <button class="apikey-toggle-btn" id="apikey-toggle">${tr.showApiKey ? 'Hide' : 'Show'} key</button>
          </div>
          <p style="margin-top:14px;font-size:11px;color:var(--muted);line-height:1.5">
            Don't have one? Get a free key in 90 seconds at <strong>aistudio.google.com</strong> — no credit card needed.
          </p>
        </div>
      </div>`;
  }

  // Main translate UI
  const result = tr.result;
  const isToYue = tr.direction === 'en-yue';
  const fromLabel = isToYue ? 'English' : 'Cantonese';
  const toLabel   = isToYue ? 'Cantonese' : 'English';
  const placeholder = isToYue
    ? "Type or speak English, e.g. 'I want to drink tea'"
    : "Type or speak Cantonese characters, e.g. '我想飲茶'";
  const bdHtml = result?.bd ? result.bd.map(w => `
    <div class="breakdown-row">
      <span class="breakdown-zh">${w.c}</span>
      <span class="breakdown-jp">${colorJyutping(w.j)}</span>
      <span class="breakdown-en">${w.e}</span>
    </div>`).join('') : '';

  const speaking = state.speaking === 'translate-result';
  const listening = tr.listening;

  // -- Speak-back on the result (DES-49, MOCK-30-A) ---------------------------
  // Paired with Listen and expanded in place rather than opened as a sheet: the
  // result card already carries the sentence, its jyutping and the English, so a
  // sheet would repeat all three and add a nav flag for nothing.
  //
  // The verdict furniture below is the SAME markup the Learn sheet and the
  // checkpoint review render - .speak-heard, .speak-result-*, and
  // renderSpeakBreakdown(). Nothing new is invented for feedback here, and the
  // heard line folds numerals before printing exactly as the other three do
  // (DES-48): a raw transcript prints digits the learner cannot read back.
  //
  // The target jyutping is derived by charJyutpingLine() rather than taken from
  // result.jp. That is not belt-and-braces: renderSpeakBreakdown() returns empty
  // html unless the target has exactly one syllable per Chinese character, and
  // result.jp is free-form model output that cannot be relied on to hold that.
  const sp = { open: tr.speakOpen, status: tr.speakStatus, heard: tr.speakHeard };
  let speakHtml = '';
  if (result && sp.open) {
    const targetJp   = charJyutpingLine(result.zh);
    const heardShown = sp.heard ? foldAsrNumerals(sp.heard, result.zh) : '';
    const heardJp    = heardShown ? heardJyutping(heardShown, result.zh, targetJp) : '';
    const heardLine  = heardShown
      ? `<div class="speak-heard">You said: <strong>${heardShown}</strong>${heardJp ? `<div class="speak-heard-jp">${heardJp}</div>` : ''}</div>`
      : '';

    // A translation can contain Latin words, which the grid cannot align
    // against per-character jyutping. Both branches fall back to the target's
    // jyutping line rather than showing a bare verdict with nothing under it.
    const verdict = sp.status === 'matched'
      ? (() => {
          const { html, hasDiff } = renderSpeakBreakdown(heardShown || result.zh, result.zh, targetJp, 'close');
          return `<div class="${hasDiff ? 'speak-result-close' : 'speak-result-good'}">
            <div>${hasDiff ? 'Close - here\u2019s what I heard.' : '\u2713 Great! You said it correctly.'}</div>
            ${html || `<div class="speak-heard-jp">${charsToJyutping(result.zh)}</div>`}
          </div>`;
        })()
      : sp.status === 'mismatch'
      ? (() => {
          const { html } = renderSpeakBreakdown(heardShown, result.zh, targetJp, 'bad');
          return `<div class="speak-result-bad">
            <div style="font-weight:700;margin-bottom:4px">Hmm, that didn't quite match.</div>
            <div>Expected: <strong>${result.zh}</strong></div>
            ${html || `<div class="speak-heard-jp">${charsToJyutping(result.zh)}</div>`}
          </div>`;
        })()
      : '';

    speakHtml = `
      <div class="tr-speak">
        <button class="mic-btn ${speakMicClass(sp.status)}" id="translate-speak-mic" ${speakMicAttrs(sp.status)}
          aria-label="${sp.status === 'listening' ? 'Stop and check' : sp.status === 'checking' ? 'Checking' : 'Say it back'}">
          ${speakMicInner(sp.status)}
        </button>
        ${renderSpeakLive(sp.status, {
          idleText: 'Press the mic and say the line above',
          listeningText: 'Listening\u2026 speak the line, then press Stop',
          stopHtml: `<div class="speak-actions">
            <button class="speak-action-btn stop" id="translate-speak-stop">\u23f9 Stop &amp; Check</button>
          </div>`,
        })}
        ${renderSpeakNote(sp.status)}
        ${heardLine}
        ${verdict}
        ${renderSpeakNotice(sp.status, tr.speakFail)}
        ${renderSpeakCapped(tr.speakCapped, sp.status)}
        ${(sp.status === 'matched' || sp.status === 'mismatch') ? `
          <div class="speak-actions">
            <button class="speak-action-btn secondary" id="translate-speak-retry"><span class="icon-label">${icon('refresh', 14)} Try again</span></button>
          </div>` : ''}
        ${isSpeakNotice(sp.status) ? `
          <div class="speak-actions">
            <button class="speak-action-btn primary" id="translate-speak-retry"><span class="icon-label">${icon('refresh', 14)} Try again</span></button>
          </div>` : ''}
      </div>`;
  }

  // Show result fields based on direction
  // For en-yue: zh + jp + en (English is the original input)
  // For yue-en: zh + jp + en (English is the translation)
  // Same shape works either way.

  return `
    <div class="translate-wrap">
      ${renderPageHeader('Translate', 'Type or speak · word-by-word breakdown · powered by Gemini')}

      <div class="translate-direction-row">
        <span class="translate-dir-label">${fromLabel}</span>
        <button class="translate-dir-swap" id="translate-swap" title="Swap direction">⇄</button>
        <span class="translate-dir-label">${toLabel}</span>
      </div>

      <div class="translate-input-wrap">
        <textarea class="translate-input" id="translate-input" placeholder="${placeholder}" rows="3">${tr.inputText.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}</textarea>
        ${listening ? `<div class="translate-listening-hint"><span class="icon-label">${icon('mic',14)} Listening… speak now, then tap mic to stop</span></div>` : ''}
        <div class="translate-input-actions">
          <button class="btn-icon btn-icon--brand translate-mic ${listening?'listening':''}" id="translate-mic" title="${listening?'Stop listening':'Speak instead of typing'}">
            ${icon('mic', 18)}
          </button>
          ${tr.inputText ? '<button class="translate-clear" id="translate-clear">Clear</button>' : ''}
          <button class="translate-go" id="translate-go" ${tr.loading ? 'disabled' : ''}>
            ${tr.loading ? 'Translating…' : 'Translate'}
          </button>
        </div>
      </div>

      ${tr.error ? `<div class="translate-error">${tr.error}</div>` : ''}

      ${tr.loading ? `<div class="translate-loading">Translating with Gemini… <br><small style="color:var(--muted)">May retry automatically if the server is busy</small></div>` : ''}

      ${result ? `
        <div class="translate-result">
          <div class="translate-zh">${result.zh}</div>
          <div class="translate-jp">${colorJyutping(result.jp)}</div>
          <div class="bubble-english" style="font-size:12px;color:var(--muted-dark);margin-bottom:6px">${result.en}</div>
          <div class="translate-result-actions">
            <button class="translate-action-btn primary" id="translate-listen" data-tr-text="${result.zh}">
              <span class="icon-label">${speaking ? icon('volume',16) : iconPlay(14)} ${speaking ? 'Playing…' : 'Listen'}</span>
            </button>
            <button class="translate-action-btn" id="translate-speak-toggle">
              <span class="icon-label">${icon('mic',15)} Say it</span>
            </button>
          </div>
          ${speakHtml}
          ${bdHtml ? `
            <div class="tone-guide-foot">
              <div class="section-label" style="margin-bottom:8px">Word-by-word breakdown</div>
              ${bdHtml}
            </div>` : ''}
        </div>
      ` : ''}

      <div style="margin-top:20px;text-align:center">
        <button class="apikey-toggle-btn" id="translate-reset-key">Reset API key</button>
      </div>
    </div>`;
}

// ── Word Review view ──────────────────────────────────────────────────────────
// Standalone cross-topic review of words missed in any quiz. Reuses the quiz's
// CSS classes (quiz-card, choice-btn, pill-row, quiz-wrong-panel) so it
// reads as part of the same family without refactoring renderQuiz itself.
// ── Shared quiz UI core ───────────────────────────────────────────────────────
// The active-question UI is identical between the topic Quiz and Word Review.
// This function renders that shared middle:
// direction toggle, prompt card, choice grid, progress bar, wrong-answer panel.
//
// It generates MARKUP ONLY — it wires no events. Each caller keeps its own click
// handlers, bound to the data-/id- attribute names it passes in via opts. That
// keeps the quiz's behaviour and Word Review's behaviour fully independent.
//
// opts fields:
//   word        - the correct word object { c, j, e }
//   choices     - array of option word objects
//   selected    - chosen choice INDEX, or null/undefined if unanswered
//   direction   - 'zh-en' | 'en-zh' | 'listen-en'
//   variant     - optional; 'milestone' for checkpoint chrome (§4)
//   idx, total  - question number / queue length (for the progress bar)
//   ariaLabel   - aria-label for the direction toggle
//   dirAttr     - data-attribute name for direction buttons (e.g. 'data-quiz-dir')
//   choiceAttr  - data-attribute name for choice buttons (e.g. 'data-choice')
//   listenId    - element id for the listen button(s)
//   replayId    - element id for the wrong-panel replay button
//   nextId      - element id for the wrong-panel "next" button
function renderQuizCore(opts) {
  const { word: cw, choices, selected, direction, idx, total,
          ariaLabel, dirAttr, choiceAttr, listenId, replayId, nextId } = opts;
  const answered = selected !== null && selected !== undefined;
  // Computed here rather than beside the answer panel below, because the listen
  // prompt card needs it too (see the reveal in that branch).
  const wasWrong = answered && choices[selected] !== cw;
  const pct = (idx / total * 100).toFixed(0);

  // --- Direction toggle ---
  const dirs = [
    { key:'zh-en',    label:'漢→EN', title:'See Chinese, pick English' },
    { key:'en-zh',    label:'EN→漢', title:'See English, pick Chinese' },
    { key:'listen-en',label:`${icon('volume',13)}→EN`, title:'Listen, pick English' },
  ];
  const dirToggle = `
    <div class="pill-row" role="tablist" aria-label="${ariaLabel}">
      ${dirs.map(d => {
        const active = direction === d.key;
        return `<button class="pill${active ? ' pill--on' : ''}" ${dirAttr}="${d.key}" title="${d.title}"
>${d.label}</button>`;
      }).join('')}
    </div>`;

  // --- Prompt card (varies by direction) ---
  let promptCard;
  if (direction === 'en-zh') {
    promptCard = `
      <div class="card quiz-card">
        <div class="quiz-label">Pick the Cantonese for:</div>
        <div class="quiz-prompt-en">${cw.e}</div>
      </div>`;
  } else if (direction === 'listen-en') {
    // v122. `listen-en` is the only direction where the characters are never on
    // screen, so a CORRECT answer used to end without the learner ever seeing
    // what they had just heard — no way to check a tone against the jyutping.
    // The reveal lands in the prompt card, where the question was, rather than
    // in a new row. Correct only: a wrong answer already gets the full
    // wrong-panel reveal below, and showing it twice would read as a fault.
    promptCard = `
      <div class="card quiz-card quiz-card-listen">
        <div class="quiz-label">Listen — what does it mean?</div>
        <button class="quiz-listen-big" id="${listenId}" aria-label="Play audio">${icon('volume',38)}</button>
        ${answered && !wasWrong ? `
          <div class="quiz-chinese">${cw.c}</div>
          <div class="quiz-jyutping">${colorJyutping(cw.j)}</div>` : ''}
        <div class="quiz-listen-hint">Tap to replay</div>
      </div>`;
  } else {
    promptCard = `
      <div class="card quiz-card">
        <div class="quiz-label">What does this mean?</div>
        <div class="quiz-chinese">${cw.c}</div>
        <div class="quiz-jyutping">${colorJyutping(cw.j)}</div>
        <button class="btn-listen quiz-listen" id="${listenId}"><span class="icon-label">${iconPlay(13)} Listen</span></button>
      </div>`;
  }

  // --- Choice buttons ---
  // Keyed by ARRAY INDEX, not by c.c: a round can contain homographs (same
  // Chinese, different meaning), so the Chinese string is not a unique id.
  const choiceBtns = choices.map((c, i) => {
    const isCorrect = c === cw;                 // object identity — exact option
    const isChosen  = selected === i;
    let cls = 'card choice-btn';
    if (direction === 'en-zh') cls += ' choice-btn-zh';
    if (answered) {
      if (isCorrect) cls += ' correct'; else if (isChosen) cls += ' wrong';
    }
    const body = direction === 'en-zh'
      ? `<div class="choice-zh-chinese">${c.c}</div><div class="choice-zh-jp">${colorJyutping(c.j)}</div>`
      : c.e;
    return `<button class="${cls}" ${choiceAttr}="${i}" ${answered ? 'disabled' : ''}>${body}</button>`;
  }).join('');

  // --- Answer panel (shown once answered) ---
  // Wrong → the "Not quite…" teaching panel. Correct → a light "Correct!" line.
  // Either way the question now STOPS and waits for a tap (no auto-advance).
  // The label is "Next question", not "Next" (MOCK-12): the continuation card is
  // on screen during the quiz and carries its own forward action, so a bare
  // "Next" would read as two forwards a thumb apart meaning different things.
  let answerPanel = '';
  if (answered && wasWrong) {
    answerPanel = `<div class="quiz-wrong-panel">
        <div class="quiz-wrong-heading">Not quite — the answer was:</div>
        <div class="quiz-wrong-chinese">${cw.c}</div>
        <div class="quiz-wrong-jp">${colorJyutping(cw.j)}</div>
        <div class="quiz-wrong-en">${cw.e}</div>
        <div class="quiz-wrong-actions">
          <button class="quiz-replay" id="${replayId}"><span class="icon-label">${iconPlay(13)} Hear it again</span></button>
          <button class="quiz-next" id="${nextId}"><span class="icon-label">Got it — next ${icon('arrowRight',14)}</span></button>
        </div>
      </div>`;
  } else if (answered) {
    answerPanel = `<div class="quiz-correct-row">
        <span class="quiz-correct-msg"><span class="quiz-correct-tick">${icon('check',14)}</span>Correct!</span>
        <button class="quiz-next" id="${nextId}"><span class="icon-label">Next question ${icon('arrowRight',14)}</span></button>
      </div>`;
  }

  return {
    progressBar: `<div class="track quiz-progress"><i style="width:${pct}%"></i></div>`,
    dirToggle,
    promptCard,
    choiceGrid: `<div class="choices">${choiceBtns}</div>`,
    answerPanel,
  };
}

// Word Review's "session complete" screen. Shows three stats — reviewed /
// graduated / still learning — plus a "review N more" (or all-clear) and a
// Done button. `still learning = reviewed - graduated`.
function renderReviewDone(o) {

  const stillLearning = Math.max(0, o.reviewed - o.graduated);
  const moreOrClear = o.liveCount > 0
    ? `<button class="btn btn--primary" id="${o.againId}">Review ${Math.min(o.liveCount, REVIEW_SESSION_CAP)} more</button>`
    : `<div class="review-allclear-note">${o.allClearNote}</div>`;
  return `
    <div class="content">
      ${renderPageHeader(o.title, '')}
      <div class="result">
        <div class="result-mark${o.graduated > 0 ? ' result-mark--good' : ''}">${icon('check',34)}</div>
        <div class="review-done-stats">
          <div class="rd-stat"><b>${o.reviewed}</b><span>reviewed</span></div>
          <div class="rd-stat"><b style="color:var(--jade-bright)">${o.graduated}</b><span>graduated</span></div>
          <div class="rd-stat"><b style="color:var(--muted)">${stillLearning}</b><span>still learning</span></div>
        </div>
        <div class="result-msg">
          ${o.graduated > 0
            ? `${o.graduated} ${o.noun}${o.graduated === 1 ? '' : 's'} cleared from your review list.`
            : `Keep going — get a ${o.noun} right 3 times to clear it.`}
        </div>
        ${moreOrClear}
        <button class="back-btn" id="${o.exitId}"><span class="icon-label">${icon('arrowLeft',15)} Done</span></button>
      </div>
    </div>`;
}

function renderWordReview() {
  const wr = state.wordReview;

  // --- Landing state: no active session ---
  if (!wr) {
    const { liveCount, everUsed } = state.reviewBadge;
    let body;
    if (liveCount > 0) {
      body = `
        <div class="review-landing">
          <div class="review-landing-count">${liveCount}</div>
          <div class="review-landing-label">word${liveCount === 1 ? '' : 's'} ready to review</div>
          <p class="review-landing-note">
            ${liveCount > REVIEW_SESSION_CAP
              ? `This session will cover the ${REVIEW_SESSION_CAP} oldest. Get a word right 3 times to clear it.`
              : `Get a word right 3 times to clear it from your review list.`}
          </p>
          <button class="btn btn--primary" id="review-start">Start review</button>
        </div>`;
    } else if (everUsed) {
      // All caught up — used before, bin now empty.
      body = `
        <div class="review-empty">
          <div class="result-mark result-mark--good">${icon('check',34)}</div>
          <div class="review-empty-title">All caught up — great work!</div>
          <p class="review-empty-text">You've reviewed every word. New ones will appear here as you do more quizzes.</p>
        </div>`;
    } else {
      // Never used — bin has never had anything in it.
      body = `
        <div class="review-empty">
          <div class="result-mark">${icon('review',34)}</div>
          <div class="review-empty-title">No review words yet</div>
          <p class="review-empty-text">Words you miss in quizzes will collect here to practise later.</p>
        </div>`;
    }
    return `
      <div class="content">
        ${renderPageHeader('Word Review', 'Practise the words you\'ve missed — from every topic')}
        ${body}
      </div>`;
  }

  // --- Done state: session summary (shared stat screen) ---
  if (wr.done) {
    return renderReviewDone({
      title: 'Word Review',
      reviewed: wr.reviewedThisSession,
      graduated: wr.graduatedThisSession,
      liveCount: state.reviewBadge.liveCount,
      noun: 'word',
      allClearNote: 'No words left to review — nicely done.',
      againId: 'review-again', exitId: 'review-exit',
    });
  }

  // --- Active question ---
  const item = wr.queue[wr.idx];
  const cw = item.word;

  // Shared quiz UI (toggle, prompt, choices, progress, wrong panel).
  const core = renderQuizCore({
    word:       cw,
    choices:    wr.choices,
    selected:   wr.selected,
    direction:  wr.direction,

    idx:        wr.idx,
    total:      wr.queue.length,
    ariaLabel:  'Review direction',
    dirAttr:    'data-review-dir',
    choiceAttr: 'data-review-choice',
    listenId:   'review-listen',
    replayId:   'review-replay',
    nextId:     'review-next',
  });

  // Progress pips: how close this word is to graduating (3 correct clears it).
  // This is Word-Review-specific — not part of the shared core.
  const progressDots = (() => {
    const got = item.entry.correctCount;
    let dots = '';
    for (let i = 0; i < REVIEW_GRADUATE_AT; i++) {
      dots += `<span class="review-pip${i < got ? ' filled' : ''}"></span>`;
    }
    return `<div class="review-progress" title="${got} of ${REVIEW_GRADUATE_AT} correct">${dots}</div>`;
  })();

  return `
    <div class="content">
      ${renderPageHeader('Word Review', '')}
      <div class="quiz-meta">
        <span style="color:var(--muted-dark)">Word ${wr.idx+1} / ${wr.queue.length}</span>
        ${progressDots}
      </div>
      ${core.progressBar}
      ${core.dirToggle}
      ${core.promptCard}
      ${core.choiceGrid}
      ${core.answerPanel}
    </div>`;
}

function renderDashboard() {
  const next = dashboardNextUp();
  const heroHtml = renderDashboardHero(next);

  // Path progress — Beginner + Intermediate only for now (Advanced has no
  // content yet; this list picks it up automatically once it does, because it
  // walks store.paths rather than a hardcoded pair).
  const progressPaths = (store.paths || []).filter(p => !p.comingSoon && (p.key === 'beginner' || p.key === 'intermediate'));
  const pathRowsHtml = progressPaths.map(p => renderDashboardPathRow(p)).join('');

  const rc = state.reviewBadge.liveCount;
  const reviewHtml = `
    <div class="section-label">To review</div>
    <div class="card card--interactive">
      <button class="dash-row-link" id="dash-review-open">
        <span class="dash-row-body">
          <span class="dash-row-title">Word Review</span>
          <span class="dash-row-sub">${rc > 0 ? `${rc} word${rc === 1 ? '' : 's'} flagged for practice` : 'Nothing flagged right now'}</span>
        </span>
        ${rc > 0 ? `<span class="dash-badge">${rc}</span>`
                 : `<span class="dash-row-chev">${icon('arrowRight', 16)}</span>`}
      </button>
    </div>`;

  const tilesHtml = `
    <div class="section-label">Jump to</div>
    <div class="dash-tile-grid">
      <button class="card card--interactive dash-tile" id="dash-tile-topics">
        <span class="dash-tile-label">Topics</span>
        <span class="dash-tile-desc">Vocabulary, sentences and conversations</span>
      </button>
      <button class="card card--interactive dash-tile" id="dash-tile-translate">
        <span class="dash-tile-label">Translate</span>
        <span class="dash-tile-desc">Translation and word breakdown</span>
      </button>
    </div>`;

  return `
    <div class="dash-wrap">
      ${heroHtml}
      ${pathRowsHtml ? `<div class="section-label">Path progress</div><div class="card list">${pathRowsHtml}</div>` : ''}
      ${reviewHtml}
      ${tilesHtml}
    </div>`;
}

// The watermark character for a lesson hero: the first character of the
// topic's first word — the word being studied, per the watermark rule. Returns
// '' when the topic file isn't cached yet, so the hero degrades to no
// watermark rather than to a placeholder.
function dashHeroWatermark(topicKey) {
  const r1 = (typeof store.roundData === 'function' && store.roundData(topicKey, 1)) || null;
  const first = r1 && r1.words && r1.words[0];
  const c = first && first.c ? String(first.c).trim() : '';
  return c ? c[0] : '';
}

// The hero card. `next` is dashboardNextUp()'s return value (or null when every
// path is complete, in which case a quiet completion state is shown instead).
// No colour is passed in or injected: the 3px left rule carries the state, and
// its colour comes from the modifier class.
function renderDashboardHero(next) {
  if (!next) {
    return `
      <div class="card dash-hero">
        <div class="eyebrow">All caught up</div>
        <div class="dash-hero-title">Every path is complete</div>
        <p class="dash-hero-sub">Check back as new chapters are added, or revisit Review to keep things fresh.</p>
      </div>`;
  }
  const { pathKey, path, item } = next;

  if (item.kind === 'checkpoint') {
    return `
      <div class="card card--milestone dash-hero dash-hero--cp"
           data-dash-hero-cp="${pathKey}" data-dash-hero-stage="${item.stageId}">
        <div class="wm">站</div>
        <div class="eyebrow eyebrow--milestone">Next up</div>
        <div class="dash-hero-stage">${path.label} · Checkpoint</div>
        <div class="dash-hero-title">${item.stageName}</div>
        <button class="btn btn--milestone">Open checkpoint ${icon('arrowRight', 15)}</button>
      </div>`;
  }

  const meta = store.topicMeta(item.topic);
  const tierLabel = item.tier > 1 ? `Tier ${item.tier}` : null;
  const wm = dashHeroWatermark(item.topic);
  return `
    <div class="card card--emph dash-hero"
         data-dash-hero-topic="${item.topic}" data-dash-hero-tier="${item.tier}">
      ${wm ? `<div class="wm">${wm}</div>` : ''}
      <div class="eyebrow">Next up</div>
      <div class="dash-hero-stage">${path.label}</div>
      <div class="dash-hero-title">${meta ? meta.label : item.topic}${tierLabel ? `<span class="dash-hero-tier">${tierLabel}</span>` : ''}</div>
      <button class="btn btn--primary">Resume lesson ${icon('arrowRight', 15)}</button>
    </div>`;
}

// One path's progress, as a row of the shared list card. Two paths measured
// identically are a set, so they share one form rather than getting a tinted
// card each.
function renderDashboardPathRow(p) {
  const total = p.lessons.length;
  const done = pathCompleteCount(p.key);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const complete = total > 0 && done === total;
  const sub = complete
    ? `Complete — all ${countPathChapters(p)} chapters`
    : `${total - done} lesson${(total - done) === 1 ? '' : 's'} to go`;
  return `
    <div class="list-row" data-dash-path-open="${p.key}">
      <div class="dash-path-row">
        <span class="dash-path-name">${p.label}${complete ? ` <span class="dash-path-check">${icon('check', 13)}</span>` : ''}</span>
        <span class="dash-path-frac">${done}/${total}</span>
      </div>
      <div class="track"><i style="width:${pct}%"></i></div>
      <div class="dash-path-sub">${sub}</div>
    </div>`;
}

// Counts distinct chapter/stage groupings for a path's "complete" subtitle.
// Falls back to lesson count if the path has no stage structure.
function countPathChapters(p) {
  const stages = getPathStages(p.key);
  return stages.length || p.lessons.length;
}


function renderLearningPath() {
  if (state.pathView === 'timeline') {
    return renderPathTimeline(state.activePath);
  }
  return renderPathList();
}

function renderPathList() {
  // Group paths by level
  const byLevel = {};
  store.paths.forEach(p => {
    if (!byLevel[p.level]) byLevel[p.level] = [];
    byLevel[p.level].push(p);
  });
  const levelOrder = ['Beginner', 'Intermediate', 'Advanced'];
  const sections = levelOrder.filter(l => byLevel[l]).map(level => {
    const cards = byLevel[level].map(p => {
      const total = p.lessons.length;
      const done = pathCompleteCount(p.key);
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const locked = !!p.comingSoon;
      const cardCls = 'card path-card' + (locked ? ' locked' : '');
      const dataAttr = locked ? '' : `data-path-open="${p.key}"`;
      const badge = locked
        ? `<span class="tag">Coming Soon</span>`
        : (total > 0 && done === total ? `<span class="tag tag--done">Complete</span>` : '');
      // DES-27: no emoji. The count moves up beside the title so the bar can run
      // the full card width; it takes --brand once started, so "how far in am I"
      // is answerable from the top line alone. The badge (Coming Soon /
      // Complete) is mutually exclusive with the count — a locked path has no
      // progress and a complete one is better said in words.
      const countEl = locked ? '' :
        `<span class="path-card-count${done > 0 ? ' on' : ''}">${done} / ${total}</span>`;
      const progress = locked ? '' : `
        <div class="path-card-progress">
          <div class="path-progress-bar"><div class="path-progress-fill" style="width:${pct}%"></div></div>
        </div>`;
      return `
        <div class="${cardCls}" ${dataAttr}>
          <div class="path-card-top">
            <span class="path-card-title">${p.label}</span>
            ${badge || countEl}
          </div>
          <div class="path-card-desc">${p.desc}</div>
          ${progress}
        </div>`;
    }).join('');
    return `
      <div class="path-level-header">${level}</div>
      ${cards}`;
  }).join('');

  return `
    <div class="path-list">
      ${renderPageHeader('Learning Path', 'Curated lessons in order. Tap any to jump in — nothing is locked.')}
      ${sections}
    </div>`;
}

// One topic step in the timeline. Extracted so both the flat and stage-grouped
// layouts render identical step markup.
function renderPathStep(pathKey, l, displayNum, nextPos) {
  const lesson = lessonShape(l.topic);
  if (!lesson) return ''; // Defensive — skip if topic doesn't exist
  const tier = l.round;
  const complete = isLessonComplete(pathKey, l.topic, tier);
  const isNext = !complete && nextPos && nextPos.kind === 'lesson' && l.topic === nextPos.topic && tier === nextPos.tier;
  const stepCls = 'path-step' + (complete ? ' done' : '') + (isNext ? ' next' : '');
  const nextBadge = isNext ? `<span class="path-next-badge">Next up</span>` : '';
  const wordCount = (getRoundWords(l.topic, tier) || []).length;
  const tierLabel = tier > 1 ? `Tier ${tier} · ` : '';
  return `
    <div class="${stepCls}">
      <div class="path-step-rail">
        <div class="node${complete ? ' node--done' : ''}${isNext ? ' node--current' : ''}">${complete ? icon('check', 13) : displayNum}</div>
        <div class="path-step-line"></div>
      </div>
      <div class="path-step-body">
        <div class="card path-step-card" data-path-lesson="${l.topic}" data-path-tier="${tier}">
          ${nextBadge}
          <div class="path-step-row">
            <div class="path-step-text">
              <div class="path-step-title">${lesson.label}</div>
              <div class="path-step-meta">${tierLabel}${wordCount} word${wordCount !== 1 ? 's' : ''}</div>
            </div>
            <button class="path-complete-btn" data-path-toggle="${l.topic}" data-path-tier="${tier}" aria-label="${complete ? 'Mark incomplete' : 'Mark complete'}">✓</button>
          </div>
        </div>
      </div>
    </div>`;
}

// The diamond path every .mk instance draws. 3px corner radius keeps the stroke
// ends clean at small sizes (MOCK-07-Asoft). Drawn in a 0 0 32 32 viewBox and
// scaled by the host, so one path serves every size.
const MK_DIAMOND = 'M13.9 6.9 a3 3 0 0 1 4.2 0 l7 7 a3 3 0 0 1 0 4.2 l-7 7 a3 3 0 0 1 -4.2 0 l-7 -7 a3 3 0 0 1 0 -4.2 Z';

// A diamond carrying its own progress: the shape IS the track. `pct` is 0–1; the
// dash length is resolved from getTotalLength() by paintDiamondRings() after
// render, never hardcoded. Carries no colour — .mk / .mk.is-done own that, so
// this stays inside §3.5 (the styleguide's demo inlines fill/stroke attributes,
// which would have put colour back into a render function).
function renderDiamondProgress(pct, done, glyph) {
  const cls = 'mk' + (done ? ' is-done' : '') + (pct <= 0 ? ' is-empty' : '');
  // Rounded so the attribute doesn't carry a 17-digit float into the DOM.
  const p = Math.round(Math.min(Math.max(pct, 0), 1) * 1e4) / 1e4;
  return `
    <div class="${cls}" data-pct="${p}">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path class="mk-fill"  d="${MK_DIAMOND}"/>
        <path class="mk-track" d="${MK_DIAMOND}"/>
        <path class="mk-prog"  d="${MK_DIAMOND}"/>
      </svg>
      <span class="glyph">${glyph}</span>
    </div>`;
}

// Resolve every ring's dash length from its own geometry. Runs after each render
// because the paths only exist once the markup is in the DOM. getTotalLength()
// reads the path data, so it does not depend on layout having settled.
function paintDiamondRings() {
  document.querySelectorAll('.mk[data-pct]').forEach(mk => {
    const el = mk.querySelector('.mk-prog');
    if (!el) return;
    const pct = parseFloat(mk.dataset.pct) || 0;
    const L = el.getTotalLength();
    el.setAttribute('stroke-dasharray', L);
    el.setAttribute('stroke-dashoffset', L * (1 - pct));
  });
}

// The checkpoint node + card for a stage. The rail diamond and the card's
// milestone edge both retreat once complete (MOCK-05-retreat).
function renderCheckpointNode(pathKey, stage, nextPos) {
  const prog = checkpointProgress(pathKey, stage.id);
  if (!prog.total) return '';  // no offerable activities → no node
  const isNext = !prog.complete && nextPos && nextPos.kind === 'checkpoint' && nextPos.stageId === stage.id;
  const started = prog.done > 0 && !prog.complete;

  // Three states, where the code had two and no partial at all (MOCK-07-Asoft).
  const progText = prog.complete
    ? 'Complete'
    : started
      ? `${prog.done} of ${prog.total} done`
      : `${prog.total} activit${prog.total === 1 ? 'y' : 'ies'} · tap to open`;
  const badgeText = prog.complete ? '✓' : started ? 'Resume' : 'Checkpoint';

  // Pips only once started, and never on a completed row: .segs is a milestone
  // form, and a completed checkpoint has dropped milestone colour entirely.
  const cpId = stage.checkpoint && stage.checkpoint.id;
  const pips = (started && cpId)
    ? `<div class="segs">${prog.available.map(a =>
        `<i class="${checkpointActivityDone(pathKey, cpId, a) ? 'on' : ''}"></i>`).join('')}</div>`
    : '';

  const nextBadge = isNext ? `<span class="path-next-badge">Next up</span>` : '';
  const ring = renderDiamondProgress(
    prog.total ? prog.done / prog.total : 0,
    prog.complete,
    prog.complete ? icon('check', 12) : '◆'
  );
  return `
    <div class="path-step path-step-cp${prog.complete ? ' cp-done' : ''}${isNext ? ' next' : ''}">
      <div class="path-step-rail">
        ${ring}
        <div class="path-step-line"></div>
      </div>
      <div class="path-step-body">
        <div class="card ${prog.complete ? '' : 'card--milestone '}path-step-card cp-card" data-cp-open="${stage.id}">
          ${nextBadge}
          <div class="path-step-row">
            <div class="path-step-text">
              <div class="path-step-title">Checkpoint · ${stage.name}</div>
              <div class="path-step-cp-prog">${progText}</div>
              ${pips}
            </div>
            <span class="path-cp-badge">${badgeText}</span>
          </div>
        </div>
      </div>
    </div>`;
}

function renderPathTimeline(pathKey) {
  const path = store.paths.find(p => p.key === pathKey);
  if (!path) return `<div class="path-empty-msg">Path not found.</div>`;
  if (!path.lessons.length) {
    return `
      <div class="path-timeline-wrap">
        <button class="path-timeline-back" data-up="paths"><span class="icon-label">${icon('arrowLeft',15)} Back to Learning Paths</span></button>
        <div class="path-empty-msg">${path.label} — coming soon.</div>
      </div>`;
  }
  const total = path.lessons.length;
  const done = pathCompleteCount(pathKey);
  const pct = Math.round((done / total) * 100);
  const nextPos = nextPathPosition(pathKey);
  const stages = getPathStages(pathKey);

  let body;
  if (stages.length) {
    // ── Stage-grouped layout ──
    // Each stage gets a header band, its topic steps, then (if present) its
    // checkpoint node. Step numbers stay continuous across the whole path so
    // they match the underlying lesson order.
    let stepNum = 0;
    body = stages.map((stage, si) => {
      const stageSteps = (stage.topics || []).map(topicKey => {
        // Find this topic's lesson entry (keeps tier/round correct).
        const l = path.lessons.find(x => x.topic === topicKey);
        if (!l) return '';
        stepNum += 1;
        return renderPathStep(pathKey, l, stepNum, nextPos);
      }).join('');
      const cpNode = stage.checkpoint ? renderCheckpointNode(pathKey, stage, nextPos) : '';
      return `
        <div class="path-stage-band">
          <span class="path-stage-num">${si + 1}</span>
          <span class="path-stage-name">${stage.name}</span>
          <span class="path-stage-rule"></span>
          <span class="path-stage-meta">${(stage.topics || []).length} topics</span>
        </div>
        ${stageSteps}
        ${cpNode}`;
    }).join('');
  } else {
    // ── Flat layout (unchanged behaviour for paths without stages) ──
    body = path.lessons.map((l, i) => renderPathStep(pathKey, l, i + 1, nextPos)).join('');
  }

  return `
    <div class="path-timeline-wrap">
      <button class="path-timeline-back" data-up="paths"><span class="icon-label">${icon('arrowLeft',15)} Back to Learning Paths</span></button>
      <div class="path-timeline-header">
        <div class="path-timeline-title">${path.label}</div>
        <div class="path-timeline-sub">${path.desc}</div>
        <div class="path-timeline-progress">
          <div class="path-progress-bar"><div class="path-progress-fill" style="width:${pct}%"></div></div>
          <span class="path-progress-count">${done} / ${total} complete</span>
        </div>
      </div>
      <div class="path-timeline">${body}</div>
    </div>`;
}

// ── Checkpoint screens (Stage 3) ──────────────────────────────────────────────

// The hub: two independent activities. Reuses no learning engine itself — it
// routes into the Words / Conversation activities.
function renderCheckpointHub() {
  const cpState = state.checkpoint;
  if (!cpState) return '';
  const { pathKey, stageId, cpId } = cpState;
  const stage = getStage(pathKey, stageId);
  if (!stage) return '';
  const prog = checkpointProgress(pathKey, stageId);

  const meta = {
    words:    { icon: icon('bookOpen',15), name:'Words',        tag:'RECALL',  desc:'Vocabulary from all topics in this stage' },
    sentences:{ icon: icon('mic',15), name:'Sentences',    tag:'SAY',     desc:`Say back ${SENT_REVIEW_RUN} sentences from this stage` },
    convo:    { icon: icon('messageCircle',15), name:'Conversation', tag:'PRODUCE', desc:'A longer scene — read & speak' },
  };
  const cards = prog.available.map(act => {
    const m = meta[act];
    const done = checkpointActivityDone(pathKey, cpId, act);
    const right = done
      ? `<span class="cp-act-done">✓ Done</span>`
      : `<span class="cp-act-go">›</span>`;
    return `
      <button class="card cp-act-card" data-cp-act="${act}">
        <span class="cp-act-icon">${m.icon}</span>
        <span class="cp-act-body">
          <span class="cp-act-name">${m.name} <span class="cp-act-tag">${m.tag}</span></span>
          <span class="cp-act-desc">${m.desc}</span>
        </span>
        <span class="cp-act-right">${right}</span>
      </button>`;
  }).join('');

  const finishCls = prog.complete ? 'cp-finish' : 'cp-finish dim';
  const finishLabel = prog.complete
    ? '✓ Checkpoint complete — back to path'
    : (prog.total - prog.done === 1 ? 'Finish 1 more to complete' : `Finish ${prog.total - prog.done} more to complete`);

  // MOCK-16-H2. The hub is the last member of its stage, so it carries the same
  // contextual row and stepper — which is also its only lateral navigation.
  // Activity progress is carried by .segs, a different fact told apart by form
  // rather than position (§3.4). The row's back replaces the standalone button
  // that used to sit here. The stepper is passed as .ctx's `after` so the band's
  // bottom edge closes below it rather than between the two (DES-23).
  const stageCtx = getCheckpointStageContext();
  // `split` follows the stepper's PRESENCE, not the context's. renderStageStepper
  // returns '' for a stage with no topics, and a separator with nothing under it
  // would sit 1px above .ctx's own bottom edge.
  const cpStepper = stageCtx ? renderStageStepper(stageCtx, true) : '';
  const aboveEl = stageCtx
    ? renderContextRow(stageCtx, {
        // DES-34 again: this row's subject is the stage's checkpoint, so the
        // stage is what belongs beside it. Was `stageCtx.path.label`.
        meta: `Checkpoint · ${stageCtx.stage ? stageCtx.stage.name : stageCtx.path.label}`,
        // DES-33: up, not back. Reaching the hub from a topic's stepper diamond
        // and pressing this now lands on the timeline rather than that topic —
        // a longer way round, and the price of the label always being true.
        backAttr: `data-up="path:${stageCtx.path.key}"`,
        split: !!cpStepper,
        after: cpStepper,
      })
    : `<button class="back-home-btn" data-up="path:${pathKey}"><span class="icon-label">${icon('arrowLeft',15)} ${stage.name}</span></button>`;

  const pips = `<div class="segs cp-segs">${prog.available.map(a =>
    `<i class="${checkpointActivityDone(pathKey, cpId, a) ? 'on' : ''}"></i>`).join('')}</div>`;

  return `
    ${aboveEl}
    <div class="content cp-hub">
      <div class="cp-hero">
        <div class="cp-diamond"><span>◆</span></div>
        <div class="cp-hero-h">Checkpoint</div>
        <div class="cp-hero-stage">${stage.name}</div>
        <div class="cp-hero-prog">${prog.done} of ${prog.total} reviewed</div>
        <div class="cp-optional">Optional — do any, in any order</div>
      </div>
      <div class="cp-flow-hint">Suggested flow: recall → produce</div>
      ${cards}
      ${pips}
      <button class="${finishCls}" data-up="path:${pathKey}">${finishLabel}</button>
    </div>`;
}

// Words activity — reuses renderQuizCore for the question, with checkpoint chrome.
function renderCheckpointWords() {
  const q = state.checkpointQuiz;
  const cpState = state.checkpoint;
  if (!q || !cpState) return '';
  const stage = getStage(cpState.pathKey, cpState.stageId);

  // Done summary + diagnostic
  if (q.done) {
    const total = q.pool.length;
    return renderCheckpointDone({
      activityLabel: 'Words',
      score: q.score,
      total,
      stage,
      missedTopicKeys: q.missed.map(w => wordTopicInStage(cpState.pathKey, stage, w)).filter(Boolean),
      // `id` is what the row's play button reads (`data-cp-say`). Until v159 it
      // was left out, so every button asked for audio/words/undefined.mp3 and
      // showed "Audio not generated" instead of playing the word.
      missedItems: q.missed.map(w => ({ id:w.id, c:w.c, j:w.j, e:w.e })),
      activity: 'words',
    });
  }

  const cw = q.pool[q.idx];
  const core = renderQuizCore({
    word:       cw,
    choices:    q.choices,
    selected:   q.selected,
    direction:  q.direction,

    idx:        q.idx,
    total:      q.pool.length,
    ariaLabel:  'Checkpoint words',
    dirAttr:    'data-cpw-dir',
    choiceAttr: 'data-cpw-choice',
    listenId:   'cpw-listen',
    replayId:   'cpw-replay',
    nextId:     'cpw-next',
  });
  return `
    <div class="content quiz-ms">
      <button class="back-home-btn" data-cp-act-back><span class="icon-label">${icon('arrowLeft',15)} Checkpoint</span></button>
      <div class="cp-activity-heading">Words review</div>
      <div class="quiz-meta">
        <span class="quiz-count">Word ${q.idx+1} / ${q.pool.length}</span>
        <span class="quiz-score">Score: ${q.score}</span>
      </div>
      ${core.progressBar}
      ${core.dirToggle}
      ${core.promptCard}
      ${core.choiceGrid}
      ${core.answerPanel}
    </div>`;
}

// Shared done screen for checkpoint activities: score ring + session-based
// diagnostic ("Most misses were from <Topic> — revisit?") + missed list.
function renderCheckpointDone(opts) {
  // v123: `emoji` is GONE from this destructure, not left unused — the same move
  // DES-27 made on renderPageHeader at v121, and for the same reason. A parameter
  // that still exists is a parameter a future call site will pass something to.
  const { activityLabel, score, total, stage, missedTopicKeys, missedItems, activity } = opts;
  const pct = total > 0 ? Math.round(score / total * 100) : 0;
  const diag = checkpointDiagnostic(stage, missedTopicKeys);

  const diagBlock = diag ? `
    <div class="cp-diag">
      <div class="cp-diag-lbl">One thing to look at</div>
      <div class="cp-diag-text">Most of your misses were from <b>${diag.label}</b>. A quick revisit might help.</div>
      <button class="cp-diag-revisit" data-cp-revisit="${diag.topicKey}">↩ Revisit ${diag.label}</button>
    </div>` : '';

  const missedBlock = missedItems.length ? `
    <div class="card cp-missed">
      <div class="cp-missed-lbl">Worth another look</div>
      ${missedItems.map(m => `
        <div class="cp-missed-item">
          <button class="btn-icon btn-icon--brand btn-icon--compact" data-cp-say="${m.id}" aria-label="Listen">${iconPlay(14)}</button>
          <div><div class="cp-missed-c">${m.c}</div><div class="cp-missed-j">${colorJyutping(m.j)}</div></div>
          <span class="cp-missed-e">${m.e}</span>
        </div>`).join('')}
    </div>` : '';

  return `
    <div class="content cp-done">
      <button class="back-home-btn" data-cp-act-back><span class="icon-label">${icon('arrowLeft',15)} Checkpoint</span></button>
      <div class="cp-done-wrap">
        <div class="cp-done-ring" style="background:conic-gradient(var(--milestone) ${pct}%, var(--milestone-edge) 0)">
          <div class="cp-done-inner"><div class="cp-done-pct">${pct}%</div><div class="cp-done-cap">${activityLabel.toUpperCase()}</div></div>
        </div>
        <div class="cp-done-h">${activityLabel} done</div>
        <div class="cp-done-sub">${score} of ${total} correct</div>
      </div>
      ${diagBlock}
      ${missedBlock}
      <button class="cp-finish" data-cp-act-done="${activity}">✓ Back to checkpoint</button>
    </div>`;
}

// Conversation activity wrapper — the existing chat engine over the checkpoint
// consolidation convo (sourced via activeConvoSource), read + speak only.
// ── Checkpoint sentence review (DES-44 / DES-45, MOCK-28) ──────────────────
// Three screens behind one activity: the mode picker, the run, and the summary.
// The run's two modes differ ONLY in the prompt block — mic, recognition,
// result panels and navigation are shared, which is why B and C were built
// together rather than staged apart.

function renderSentReviewPicker() {
  const cpState = state.checkpoint;
  const stage = getStage(cpState.pathKey, cpState.stageId);
  const opts = [
    { mode:'listen',  ic:icon('volume',15),    name:'Listen and say back', desc:`Hear it, repeat it. Text stays hidden until after.` },
    { mode:'produce', ic:icon('translate',15), name:'Say it in Cantonese', desc:'English prompt, you produce it. Harder.' },
    { mode:'mix',     ic:icon('refresh',15),   name:'Mix them',            desc:`Alternates between the two across the ${SENT_REVIEW_RUN}.` },
  ];
  return `
    <div class="content cp-convo">
      <button class="back-home-btn" data-cp-act-back><span class="icon-label">${icon('arrowLeft',15)} Checkpoint</span></button>
      <div class="cp-convo-head">
        <div class="cp-convo-kick">◆ Consolidation · ${stage ? stage.name : ''}</div>
        <div class="cp-convo-title">Sentences</div>
      </div>
      <p class="sr-intro">${SENT_REVIEW_RUN} sentences from this stage. Choose how you'd like to be prompted.</p>
      ${opts.map(o => `
        <button class="card cp-act-card" data-sr-mode="${o.mode}">
          <span class="cp-act-icon">${o.ic}</span>
          <span class="cp-act-body">
            <span class="cp-act-name">${o.name}</span>
            <span class="cp-act-desc">${o.desc}</span>
          </span>
          <span class="cp-act-right"><span class="cp-act-go">›</span></span>
        </button>`).join('')}
    </div>`;
}

function renderSentReviewSummary() {
  const sr = state.sentReview;
  const cpState = state.checkpoint;
  const stage = getStage(cpState.pathKey, cpState.stageId);
  const t = sentReviewTally();
  const doneFlag = checkpointActivityDone(cpState.pathKey, cpState.cpId, 'sentences');
  const parts = [];
  if (t.matched) parts.push(`${t.matched} matched`);
  if (t.close) parts.push(`${t.close} close`);
  if (t.mismatch) parts.push(`${t.mismatch} didn't match`);
  if (t.revealed) parts.push(`${t.revealed} revealed`);

  const rows = sr.items.map((item, i) => {
    const r = sr.results[i] || 'revealed';
    const badge = r === 'matched'  ? `<span class="sr-row-mark" style="color:var(--feedback-good-text)">✓</span>`
                : r === 'close'    ? `<span class="sr-row-tag">close</span>`
                : r === 'mismatch' ? `<span class="sr-row-tag" style="color:var(--brand-text-dark)">no match</span>`
                :                    `<span class="sr-row-tag">revealed</span>`;
    return `<div class="sr-row">
      <div class="sr-row-body">
        <div class="sentence-chinese">${item.c}</div>
        <div class="sentence-jyutping">${colorJyutping(item.j)}</div>
        <div class="sentence-english">${item.e || ''}</div>
      </div>${badge}</div>`;
  }).join('');

  // The milestone fires only on the run that completes a full pass of the pool
  // (DES-45). The ring never exhausts, so this is a note, not a wall.
  const milestone = sr.milestone ? `
    <div class="sr-milestone">
      <div class="sr-milestone-t">You've now been through all ${sr.poolSize}</div>
      <div class="sr-milestone-s">Every sentence in this stage. Going again reshuffles them.</div>
    </div>` : '';

  return `
    <div class="content cp-convo">
      <button class="back-home-btn" data-cp-act-back><span class="icon-label">${icon('arrowLeft',15)} Checkpoint</span></button>
      <div class="cp-convo-head">
        <div class="cp-convo-kick">◆ Consolidation · ${stage ? stage.name : ''}</div>
        <div class="cp-convo-title">Sentences reviewed</div>
      </div>
      <div class="sr-tally">
        <div class="sr-tally-n">${sr.items.length} sentences</div>
        <div class="sr-tally-s">${parts.join(' · ')}</div>
      </div>
      ${milestone}
      <div class="sr-rows">${rows}</div>
      <button class="cp-finish" data-cp-act-done="sentences">${doneFlag ? '✓ Reviewed — back to checkpoint' : '✓ Mark sentences reviewed'}</button>
      <button class="sr-skip" data-sr-again>${sr.milestone ? 'Go again from the start' : `Run ${SENT_REVIEW_RUN} more`}</button>
    </div>`;
}

function renderCheckpointSentences() {
  const cpState = state.checkpoint;
  if (!cpState) return '';
  const stage = getStage(cpState.pathKey, cpState.stageId);
  if (!stage) return '';

  const sr = state.sentReview;
  if (!sr) return renderSentReviewPicker();
  if (sr.finished) return renderSentReviewSummary();

  const item = currentSentReviewItem();
  if (!item) return renderSentReviewPicker();
  const mode = sentReviewModeAt(sr, sr.idx);
  const listening = sr.status === 'listening';
  const busy = speakBusy(sr.status);          // recording or checking (v160)
  const showTarget = sr.revealed || sr.status === 'matched' || sr.status === 'mismatch';

  const segs = `<div class="segs sr-segs">${sr.items.map((_, i) =>
    `<i class="${i < sr.idx || (i === sr.idx && showTarget) ? 'on' : ''}"></i>`).join('')}</div>`;

  // ── Prompt block — the only thing that differs between the two modes ──
  let prompt;
  if (showTarget) {
    // MOCK-38-corner (v154): replay the sentence, top right of the card, as the
    // Say it back sheet does in its header. It exists only here, once the target
    // is on screen after an attempt or a reveal — never before, in either mode,
    // so 'produce' still makes the learner have a go first (DES-44, DES-59).
    // Disabled while listening: played-back audio would reach the recogniser
    // as a trivially correct match.
    const playing = state.speaking === 'sr-' + sr.idx;
    prompt = `
      <div class="speak-card-head">
        <span></span><span></span>
        <button class="btn-icon btn-icon--brand" data-sr-play aria-label="Listen to the sentence"
          ${busy ? 'disabled aria-disabled="true"' : ''}
          title="${busy ? 'Not while listening' : 'Listen to the sentence'}">
          ${playing ? icon('volume', 18) : iconPlay(16)}
        </button>
      </div>
      <div class="speak-target-zh">${item.c}</div>
      <div class="speak-target-jp">${colorJyutping(item.j)}</div>
      <div class="speak-target-en">${item.e}</div>`;
  } else if (mode === 'listen') {
    // B: audio is the primary control, the mic secondary — here the listening
    // IS the task, which is what makes it different in kind from in-topic
    // practice where the text is always on screen.
    prompt = `
      <button class="sr-listen" data-sr-play ${busy ? 'disabled aria-disabled="true"' : ''}>${icon('volume', 30)}</button>
      <div class="speak-status">${busy ? '' : 'Tap to hear it again'}</div>
      <div class="sr-hidden">The sentence is hidden — listen, then say it back</div>`;
  } else {
    // C: no audio control at all — offering "listen" before producing would
    // hand over the answer.
    prompt = `
      <div class="sr-prompt-lbl">Say this in Cantonese</div>
      <div class="sr-prompt-en">${item.e}</div>
      <div class="sr-hidden">Cantonese hidden — say it, then check</div>`;
  }

  // ── Result — reuses the v132/v133 machinery unchanged ──
  let result = '';
  if (sr.status === 'matched' || sr.status === 'mismatch') {
    // DES-48 — see renderSentSpeakSheet() for why the fold applies to display
    // and not only to matching.
    const heardShown = sr.heard ? foldAsrNumerals(sr.heard, item.c) : '';
    const heardJp = heardShown ? heardJyutping(heardShown, item.c, item.j) : '';
    const heardLine = heardShown
      ? `<div class="speak-heard">You said: <strong>${heardShown}</strong>${heardJp ? `<div class="speak-heard-jp">${heardJp}</div>` : ''}</div>`
      : '';
    const verdict = sr.results[sr.idx];
    if (verdict === 'matched') {
      const bd = renderSpeakBreakdown(sr.heard || item.c, item.c, item.j, 'close');
      result = `${heardLine}<div class="${bd.hasDiff ? 'speak-result-close' : 'speak-result-good'}">
        <div>${bd.hasDiff ? 'Close — here\u2019s what I heard.' : '✓ Great! You said it correctly.'}</div>
        ${bd.html}</div>`;
    } else if (verdict === 'close') {
      // 'produce' mismatch: state NO verdict (DES-44). Show the target, show
      // what was heard, show the sentence's own note, assert nothing about
      // correctness — the app cannot tell a valid alternative from an error.
      const note = item.note ? `<div class="sr-note">${item.note}</div>` : '';
      result = `${heardLine}<div class="speak-result-close">
        <div style="font-weight:700;margin-bottom:4px">Here's the sentence we had</div>
        <div><strong>${item.c}</strong> (${colorJyutping(item.j)})</div>
        ${note}</div>`;
    } else {
      const bd = renderSpeakBreakdown(sr.heard, item.c, item.j, 'bad');
      result = `${heardLine}<div class="speak-result-bad">
        <div style="font-weight:700;margin-bottom:4px">Hmm, that didn't quite match.</div>
        <div>Expected: <strong>${item.c}</strong></div>
        ${bd.html || `<div class="speak-heard-jp">${colorJyutping(item.j)}</div>`}</div>`;
    }
  } else if (sr.revealed) {
    result = `<div class="speak-result-close"><div>Shown — not graded. Have a go when you're ready.</div></div>`;
  }

  const last = sr.idx >= sr.items.length - 1;
  let actions;
  if (sr.status === 'matched' || sr.status === 'mismatch' || sr.revealed) {
    actions = `
      <div class="speak-actions">
        <button class="speak-action-btn secondary" data-sr-retry>Try again</button>
        <button class="speak-action-btn primary" data-sr-next>${last ? 'Finish' : 'Next ›'}</button>
      </div>`;
  } else if (isSpeakNotice(sr.status)) {
    // Not graded either way (DES-61): offer the retry, and keep the usual
    // escape hatch beneath it.
    actions = `
      <div class="speak-actions">
        <button class="speak-action-btn primary" data-sr-retry>Try again</button>
      </div>
      <button class="sr-skip" data-sr-reveal>${mode === 'listen' ? 'Show me the sentence' : 'Show me the answer'}</button>`;
  } else if (busy) {
    actions = '';   // the Stop button lives in renderSpeakLive() while recording
  } else {
    actions = `<button class="sr-skip" data-sr-reveal>${mode === 'listen' ? 'Show me the sentence' : 'Show me the answer'}</button>`;
  }

  return `
    <div class="content cp-convo">
      <button class="back-home-btn" data-cp-act-back><span class="icon-label">${icon('arrowLeft',15)} Checkpoint</span></button>
      <div class="cp-convo-head">
        <div class="cp-convo-kick">◆ Consolidation · ${stage ? stage.name : ''}</div>
        <div class="cp-convo-title">${mode === 'listen' ? 'Say it back' : 'Say it in Cantonese'}</div>
      </div>
      <div class="speak-nav">
        <span>Sentence ${sr.idx + 1} of ${sr.items.length}</span>
        <span class="speak-turn">${listening ? 'Listening…' : sr.status === 'checking' ? 'Checking…' : (showTarget ? 'Result' : (mode === 'listen' ? 'Listen first' : 'Your turn'))}</span>
      </div>
      ${segs}
      <div class="speak-card">
        ${prompt}
        <button class="mic-btn ${speakMicClass(sr.status)}" data-sr-mic ${speakMicAttrs(sr.status)}>${speakMicInner(sr.status)}</button>
        ${renderSpeakLive(sr.status, {
          idleText: showTarget ? '' : 'Press the mic and say it',
          listeningText: 'Listening… speak, then press Stop',
          stopHtml: `<div class="speak-actions"><button class="speak-action-btn stop" data-sr-stop>⏹ Stop &amp; Check</button></div>`,
        })}
        ${showTarget ? '' : renderSpeakNote(sr.status)}
        ${result}
        ${renderSpeakNotice(sr.status, sr.fail)}
        ${renderSpeakCapped(sr.capped, sr.status)}
        ${actions}
      </div>
    </div>`;
}

function renderCheckpointConvo() {
  const cpState = state.checkpoint;
  if (!cpState) return '';
  const stage = getStage(cpState.pathKey, cpState.stageId);
  const convo = activeConvoSource();
  const body = convo
    ? renderConversation()
    : '<p class="convo-empty">No conversation authored for this stage yet.</p>';
  const doneFlag = checkpointActivityDone(cpState.pathKey, cpState.cpId, 'convo');
  return `
    <div class="content cp-convo">
      <button class="back-home-btn" data-cp-act-back><span class="icon-label">${icon('arrowLeft',15)} Checkpoint</span></button>
      <div class="cp-convo-head">
        <div class="cp-convo-kick">◆ Consolidation · ${stage ? stage.name : ''}</div>
        <div class="cp-convo-title">${convo ? convo.title : ''}</div>
      </div>
      ${body}
      <button class="cp-finish" data-cp-act-done="convo">${doneFlag ? '✓ Reviewed — back to checkpoint' : '✓ Mark conversation reviewed'}</button>
    </div>`;
}

function renderPlaceholder(icon, title, subtitle) {
  return `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 30px;text-align:center;min-height:300px;">
      <div style="font-size:52px;margin-bottom:16px;">${icon}</div>
      <div class="ph-title">${title}</div>
      <div style="font-size:13px;color:var(--muted);line-height:1.6;max-width:260px;">${subtitle}</div>
    </div>`;
}

function render() {
  const app = document.getElementById('app');

  // ── Lazy-load gate ──────────────────────────────────────────────────────
  // If the current view requires content that hasn't been fetched yet,
  // show a loading shell and trigger a fetch. render() will be called
  // again once the fetch resolves.
  const needsTopic = state.nav === 'topics' && !state.topicsView;
  if (needsTopic && !store.isTopicLoaded(state.topic)) {
    app.innerHTML = `
      ${renderHeader()}
      <div class="content"><div class="boot-msg">Loading topic…</div></div>
      ${renderChrome()}
    `;
    afterRender();
    store.loadTopic(state.topic).then(render).catch(err => {
      console.error('[topic load]', err);
      app.innerHTML = `
        ${renderHeader()}
        <div class="content"><div class="fatal-msg">Couldn't load topic. Check console.</div></div>
        ${renderChrome()}
      `;
      afterRender();
    });
    return;
  }

  // If the path timeline is open, pre-warm all of its topics so word counts render.
  if (state.nav === 'path' && state.pathView === 'timeline') {
    const path = (store.paths || []).find(p => p.key === state.activePath);
    if (path) {
      const missing = path.lessons.map(l => l.topic).filter(k => !store.isTopicLoaded(k));
      if (missing.length) {
        app.innerHTML = `
          ${renderHeader()}
          <div class="content"><div class="boot-msg">Loading path…</div></div>
          ${renderChrome()}
        `;
        afterRender();
        store.loadTopics(missing).then(render).catch(err => {
          console.error('[path load]', err);
        });
        return;
      }
    }
  }

  // If a checkpoint is open, ensure its stage's topics are loaded (word pools
  // depend on cached topic data). Normally the timeline pre-warm above has
  // already cached them, but this guards direct/restored entry into a checkpoint.
  if (state.checkpoint) {
    const stage = getStage(state.checkpoint.pathKey, state.checkpoint.stageId);
    if (stage) {
      const missing = (stage.topics || []).filter(k => !store.isTopicLoaded(k));
      if (missing.length) {
        app.innerHTML = `
          ${renderHeader()}
          <div class="content"><div class="boot-msg">Loading checkpoint…</div></div>
          ${renderChrome()}
        `;
        afterRender();
        store.loadTopics(missing).then(render).catch(err => console.error('[checkpoint load]', err));
        return;
      }
    }
  }

  const lesson = needsTopic ? lessonShape(state.topic) : null;

  let mainContent = '';
  // A checkpoint hub or activity takes over the screen (launched from the path
  // timeline). Checked before other nav so it's a focused full-screen view.
  if (state.checkpoint && state.checkpointAct === 'words') {
    mainContent = renderCheckpointWords();
  } else if (state.checkpoint && state.checkpointAct === 'sentences') {
    mainContent = renderCheckpointSentences();
  } else if (state.checkpoint && state.checkpointAct === 'convo') {
    mainContent = renderCheckpointConvo();
  } else if (state.checkpoint) {
    mainContent = renderCheckpointHub();
  } else if (state.nav === 'topics') {
    if (state.topicsView) {
      mainContent = `${renderTopicsScreen()}`;
    } else {
      const ctx = getPathContext();
      // Path context is orientation and belongs above the lesson; the path
      // ACTION belongs at the foot, where a lesson actually ends (MOCK-10).
      // The contextual row is full-bleed with its inner content capped, so it
      // sits outside .content.
      // DES-25: both entry routes use the SAME shell. Mockup 10 drew the
      // standalone case this way — "no stepper, no hairline, back goes to
      // Topics; the shell doesn't move" — but the built version used
      // .back-home-btn inside .content, at a different indent, size, weight and
      // colour, so the back control visibly jumped between a path topic and a
      // standalone one. The meta slot carries the topic's CATEGORY here rather
      // than a stage position, so the row is never half-empty.
      const stepperEl = ctx ? renderStageStepper(ctx) : '';
      const aboveEl = ctx
        ? renderContextRow(ctx, { split: !!stepperEl, after: stepperEl })
        : renderStandaloneContextRow(state.topic);
      // MOCK-11's subtab matrix as MOCK-12 revised it: the continuation is
      // present on Learn, Chat AND Quiz. While a quiz question is live it drops
      // its forward action only — "Next in <stage>" a thumb under the quiz's own
      // "Next question" is two forwards meaning different things. On the result
      // screen nothing competes, so the forward action returns; the result screen
      // keeps its own "Back to Lesson" / "Retry missed words" and does not absorb
      // completion (DES-10 — a quiz run is not a completion event).
      // The continuation splits at v118 (MOCK-20-B2). Three of its four states
      // dock to the viewport bottom, because the in-flow card put the one action
      // that advances the path below a twenty-card scroll — it was the only
      // action you could not see. The fourth, path complete, deliberately stays
      // in flow: a path ending is worth more than a 52px strip and there is no
      // forward action to dock there anyway.
      // Standalone topics have no `ctx` and so no continuation: it is a path concept.
      const contEl    = ctx ? renderPathComplete(ctx) : '';
      const dockedEl  = ctx
        ? renderContinuation(ctx, { completionOnly: isQuizQuestionLive() })
        : '';
      mainContent = `
        ${aboveEl}
        <div class="content${dockedEl ? ' content--docked' : ''}">
          ${renderLessonHeader(lesson)}
          ${state.mode === 'quiz' ? renderQuiz(lesson) : state.tab === 'convo' ? renderConversation() : renderStudy(lesson)}
          ${state.mode === 'quiz' ? '' : renderTierXref()}
          ${contEl}
        </div>
        ${dockedEl}`;
    }
  } else if (state.nav === 'dashboard') {
    mainContent = `${renderDashboard()}`;
  } else if (state.nav === 'review') {
    mainContent = renderWordReview();
  } else if (state.nav === 'translate') {
    mainContent = renderTranslate();
  } else if (state.nav === 'path') {
    mainContent = `${renderLearningPath()}`;
  }

  app.innerHTML = `
    ${renderHeader()}
    ${mainContent}
    ${state.toast ? renderToast(state.toast) : ''}
    ${renderChrome()}
  `;

  afterRender();
}

// Unified page-section header — used by Topics, Learning Path, Review, Translate
// so they read consistently.
// DES-27 (v121): the emoji parameter is GONE, not passed as ''. §3.6 forbids
// emoji in titles and section headers and keeps them only for the Topics
// category GRID, where one icon per topic aids scanning a large set — a page
// title is not that. Dropping the parameter is what stops the exception being
// re-litigated at each of the five call sites.
function renderPageHeader(title, subtitle) {
  return `
    <div class="page-header">
      <h2 class="page-header-title">${title}</h2>
      ${subtitle ? `<p class="page-header-sub">${subtitle}</p>` : ''}
    </div>`;
}

// The nameplate is the product wordmark, Jyut (MOCK-36-pair, v153): 粵 (jyut6)
// beside its reading, "Learn Cantonese" beneath. It is the ONE deliberate
// exception to the rule that every Chinese character is followed by bracketed
// jyutping — "Jyut" is the reading, written as a brand rather than a lesson.
// Don't "fix" it to 粵 (jyut6); see DESIGN_DECISIONS.md, DES-58.
function renderHeader() {
  const toneKeys = Object.entries(TONES).map(([t,d]) =>
    `<span style="color:${d.color}">● T${t}</span>`
  ).join('');
  const detailsOpen = state.headerDetailsOpen;
  return `
    <div class="header">
      <div class="header-row">
        <div class="header-slot">
          <button class="btn-icon btn-icon--header header-info-btn${detailsOpen ? ' open' : ''}" id="header-info-toggle" aria-label="Show tone reference" aria-expanded="${detailsOpen}">
            <span class="header-info-icon">${detailsOpen ? icon('close', 17) : icon('info', 17)}</span>
          </button>
        </div>
        <div class="header-title">
          <button class="nameplate" id="nameplate-home" aria-label="Go to Home">
            <span class="nameplate-mark"><span class="nameplate-glyph" lang="zh-HK">粵</span><span class="nameplate-word">Jyut</span></span>
            <span class="en">Learn Cantonese</span>
          </button>
        </div>
        <div class="header-slot">
          <button class="btn-icon btn-icon--header" id="settings-btn" aria-label="Settings" aria-expanded="${!!state.settingsOpen}">${icon('cog', 17)}</button>
        </div>
      </div>
      ${detailsOpen ? `
        <div class="header-details">
          <div class="tone-key">
            ${toneKeys}
            <span class="label">jyutping tones</span>
          </div>
        </div>` : ''}
    </div>`;
}

// ── PATH-MODE UI ─────────────────────────────────────────────────────────────
// Path context is split by job (MOCK-10). Orientation goes above the lesson as
// a contextual row plus a stage stepper; the ACTION goes to the foot of the
// lesson as a continuation card, because that is where a lesson ends. This
// replaces renderPathBanner, which put "Next step" at the top of the screen
// before the lesson had been done, and carried a second progress bar measuring
// whole-path progress a centimetre from the stage one (§3.4).

// Contextual row — back target, stage position, stage progress hairline.
// Back is labelled with its DESTINATION: the stage you came from, not the path.
// `opts.meta` overrides the position text (the hub says "Checkpoint · Beginner"
// rather than a step number) and `opts.backAttr` swaps the back handler.
function renderContextRow(ctx, opts) {
  const o = opts || {};
  const st = ctx.stage;
  // No stage (a topic in path.lessons but in no stage) degrades to the path as
  // the back target. Same shell, less information — never a different shape.
  // MOCK-25-B / DES-33 (v125). The control is an UP control, not a back button:
  // it always goes to this path's timeline and is labelled with the path, so the
  // label names a destination that is true from every entry route. It previously
  // said the stage name while running history.back(), which agreed with reality
  // only when you had arrived from the timeline.
  //
  // This deliberately diverges from the hardware BACK key, which still pops one
  // history entry. That divergence was the reason BACKLOG.md had left this alone;
  // it is now accepted rather than overlooked — an in-app up control and a system
  // back button pointing different ways is the ordinary pattern, and the two were
  // only ever kept in step by making the label lie.
  const backLabel = st ? ctx.path.label : `${ctx.path.label} Path`;
  // DES-34: the count and its label must describe the same scope. `st.step` and
  // `st.total` come from buildStageInfo() and are STAGE-scoped, so the label
  // beside them is the stage. It read `ctx.path.label` until v125, which is how
  // a lesson two-thirds through Eating and Shopping rendered "2 of 5 · Beginner".
  const meta = o.meta || (st
    ? `${st.step} of ${st.total} · ${st.name}`
    : ctx.path.label);
  const backAttr = o.backAttr || `data-up="path:${ctx.path.key}"`;
  // The row only takes a bottom edge when a stepper follows it, otherwise the
  // rule would sit 1px above .ctx's own bottom edge. `split` is passed by the
  // caller rather than inferred from `st`, because the checkpoint hub renders a
  // stepper from a context whose own stage shape differs.
  // The separator lives on .ctx-head, not on .ctx-row, so it is full-bleed like
  // .ctx's own bottom edge. On .ctx-row it would be capped at --measure and the
  // two rules would disagree in width above 680px.
  const splitCls = o.split ? ' ctx-head--split' : '';
  return `
    <div class="ctx">
      <div class="ctx-head${splitCls}">
        <div class="ctx-inner">
          <div class="ctx-row">
            <button class="ctx-back" ${backAttr}>${icon('arrowLeft',15)} ${backLabel}</button>
            <span class="ctx-meta">${meta}</span>
          </div>
        </div>
      </div>
      ${o.after || ''}
    </div>`;
}

// The same shell for a topic opened from Topics rather than from a path (DES-25).
// No stepper and no split, so .ctx's own bottom edge is the only rule. The meta
// slot carries the topic's category — the one piece of orientation a standalone
// topic actually has — and is omitted rather than left blank if the topic is in
// no category, since an empty slot reads as a rendering fault.
function renderStandaloneContextRow(topicKey) {
  const catKey = (store.topicCategories || {})[topicKey];
  const cat = catKey && (store.categoryList || []).find(c => c.key === catKey);
  return `
    <div class="ctx">
      <div class="ctx-head">
        <div class="ctx-inner">
          <div class="ctx-row">
            <button class="ctx-back" data-up="topics">${icon('arrowLeft',15)} Topics</button>
            ${cat ? `<span class="ctx-meta">${cat.label}</span>` : ''}
          </div>
        </div>
      </div>
    </div>`;
}

// Stage stepper — the sibling topics of this stage, plus the stage checkpoint as
// a diamond at the end. Tappable, so you can move between siblings without going
// back to the timeline. Absent entirely when there is no stage.
// Nodes run at the base .node size (MOCK-16-S28): the strip is the primary
// lateral navigation on the screen, and at 20px it read as decoration.
// `cpCurrent` marks the end diamond as where you are — the hub passes it.
function renderStageStepper(ctx, cpCurrent) {
  const st = ctx.stage;
  if (!st || !st.topics.length) return '';
  const cells = st.topics.map((t, i) => {
    const cls = 'node'
      + (t.complete ? ' node--done' : '')
      + (t.isCurrent ? ' node--current' : '');
    const inner = t.complete ? icon('check', 13) : String(i + 1);
    // The current topic is where you already are, so it is not a link.
    const marker = t.isCurrent
      ? `<span class="${cls}">${inner}</span>`
      : `<button class="sx-btn" data-stage-topic="${t.topic}" data-stage-tier="${t.tier}" aria-label="${t.label}"><span class="${cls}">${inner}</span></button>`;
    return `<div class="sx">${marker}<span class="sline${t.complete ? ' done' : ''}"></span></div>`;
  }).join('');
  if (!st.checkpoint || !st.checkpoint.total) return `<div class="stepper">${cells}</div>`;
  const cpCls = 'node node--cp'
    + (st.checkpoint.complete ? ' node--done' : '')
    + (cpCurrent ? ' node--current' : '');
  const cpInner = `<span class="${cpCls}"><span>◆</span></span>`;
  const cp = cpCurrent
    ? `<div class="sx"><span class="sx-btn">${cpInner}</span></div>`
    : `<div class="sx"><button class="sx-btn" data-stage-cp="${st.id}" aria-label="Checkpoint · ${st.name}">${cpInner}</button></div>`;
  return `<div class="stepper">${cells}${cp}</div>`;
}

// Continuation — the foot of the lesson. Four states: not yet complete (mark),
// complete with another topic ahead, complete with the stage checkpoint ahead,
// and the end of the path.
// True only while a quiz QUESTION is on screen — the result screen is not a live
// question. Mockup 12's exception hinges on this distinction and two callers need
// it (the continuation, and the mark-complete handler's auto-return), so it lives
// in one place rather than being re-derived.
function isQuizQuestionLive() {
  return state.mode === 'quiz' && !!state.quiz && !state.quiz.done;
}

// `opts.completionOnly` renders the card's completion state and stops there —
// no forward action, no end-of-path block. Used while a quiz question is live.
// This is a structural reduction, not a variant: no colour or theme is passed in
// (§3.5), and the treatment of every state that does render is unchanged.
// State 4 only — the path is finished. Stays IN FLOW at the foot of the lesson
// (MOCK-20-B2): there is no forward action to dock, and a path ending deserves
// more than a 52px strip. Returns '' in every other state, so the docked bar
// below is the sole route to completion.
function renderPathComplete(ctx) {
  if (!ctx.isComplete || !ctx.isLast) return '';
  return `
    <div class="card cont">
      <div class="cont-end">
        <div class="cont-end-t">${ctx.path.label} path complete</div>
        <div class="cont-end-s">Every lesson on this path is done.</div>
      </div>
    </div>`;
}

// The docked completion bar (MOCK-20-B2, DES-22). Fixed above the tab bar, 52px,
// path lessons only — `getPathContext()` returns null for a standalone topic, so
// this never appears on Topics, Review, Translate or the dashboard.
//
// Deliberately carries NO path progress: the context row and stage stepper at the
// top of this same screen already show position, and §3.4 allows one indicator
// per fact.
function renderContinuation(ctx, opts) {
  const o = opts || {};

  if (!ctx.isComplete) {
    // A ghost, not a fill — the quiz has its own filled action and §3.1 allows
    // exactly one per screen. "Mark complete" rather than "Mark this lesson
    // complete": the word `lesson` did no work in a bar that only ever appears
    // inside one.
    return `
      <div class="bar">
        <div class="bar-inner">
          <button class="btn btn--good bar-btn" id="path-mark-complete">${icon('check',14)} Mark complete</button>
        </div>
      </div>`;
  }

  const doneEl = `<span class="bar-done">${icon('check',11)} Done</span>`;

  // While a quiz question is live the forward action drops — "Next in <stage>"
  // under the quiz's own "Next question" is two forwards meaning different
  // things (MOCK-12-quizbar). The done state alone remains.
  if (o.completionOnly || ctx.isLast) {
    // isLast: the path-complete celebration is in flow, so the bar states the
    // fact and offers nothing.
    const label = ctx.isLast ? `${ctx.path.label} path complete` : 'Lesson complete';
    return `
      <div class="bar">
        <div class="bar-inner">
          <div class="bar-row bar-row--solo"><span class="bar-done">${icon('check',11)} ${label}</span></div>
        </div>
      </div>`;
  }

  const toCp = ctx.nextStep && ctx.nextStep.kind === 'checkpoint';
  // Number and label the forward step by ITS stage, not the current one — the
  // next lesson can be the first topic of the following stage.
  const nextStage = (!toCp && ctx.nextStep)
    ? getStageForTopic(state.activePath, ctx.nextStep.topic)
    : null;
  const nextNum = nextStage
    ? (nextStage.topics || []).indexOf(ctx.nextStep.topic) + 1
    : ctx.step + 1;
  const nodeMarkup = toCp
    ? `<span class="node node--cp bar-node--cp"><span>◆</span></span>`
    : `<span class="node bar-node">${nextNum}</span>`;
  const label = toCp
    ? 'Stage complete'
    : (nextStage ? `Next in ${nextStage.name}` : 'Next step');
  return `
    <div class="bar">
      <div class="bar-inner">
        <div class="bar-row">
          ${doneEl}
          <button class="bar-next${toCp ? ' cp' : ''}" id="path-next-step">
            <span class="bar-next-txt">
              <span class="bar-next-lb">${label}</span>
              <span class="bar-next-nm">${ctx.nextTopicLabel || 'Continue'}</span>
            </span>
            ${nodeMarkup}
            <span class="bar-next-go">${icon('arrowRight',14)}</span>
          </button>
        </div>
      </div>
    </div>`;
}

// Transient overlay shown after marking complete. Auto-dissolves via setTimeout
// scheduled in the click handler.
function renderToast(t) {
  const cls = t.kind === 'final' ? 'toast-final' : t.kind === 'audio-missing' ? 'toast-audio-missing' : 'toast-step';
  return `<div class="toast ${cls}">${t.text}</div>`;
}

function renderCategoryFilter() {
  const allCount = Object.keys(store.topicCategories).length;
  const options = [
    { key:'all', label:`📚 All Categories (${allCount})` },
    ...store.categoryList.map(c => ({
      key:   c.key,
      label: `${c.icon} ${c.label} (${getTopicsByCategory(c.key).length})`,
    })),
  ];
  const opts = options.map(o =>
    `<option value="${o.key}"${state.selectedCategory === o.key ? ' selected' : ''}>${o.label}</option>`
  ).join('');
  return `
    <div class="cat-filter-wrap">
      <select class="cat-filter-select" id="cat-filter-select">${opts}</select>
    </div>`;
}

function renderTopicCard(topicKey) {
  const lesson = lessonShape(topicKey);
  if (!lesson) return '';
  const rounds = getAvailableRounds(topicKey);
  const entry = store.indexEntry(topicKey);
  // Word count for Round 1, pulled from the index so we don't need to load the topic file.
  const wordCount = entry?.wordCounts?.['1'] ?? lesson.words.length;
  const pips = rounds.map(r => `<span class="topic-card-pip"></span>`).join('') +
               (rounds.length < 3 ? `<span class="topic-card-pip empty"></span>`.repeat(3 - rounds.length) : '');
  return `
    <div class="card topic-card" data-topic-card="${topicKey}" tabindex="0">
      <div class="topic-card-icon">${lesson.icon}</div>
      <div class="topic-card-label">${lesson.label}</div>
      <div class="topic-card-meta">${rounds.length} tier${rounds.length>1?'s':''} · ${wordCount} words</div>
      <div class="topic-card-rounds">${pips}</div>
    </div>`;
}

function renderTopicsScreen() {
  const filter = state.selectedCategory;
  const sections = store.categoryList
    .filter(cat => filter === 'all' || filter === cat.key)
    .map(cat => {
      const topics = getTopicsByCategory(cat.key);
      if (topics.length === 0) return '';
      const cards = topics.map(t => renderTopicCard(t)).join('');
      return `
        <div class="cat-section">
          <div class="cat-section-header">
            <span class="cat-section-title">${cat.icon} ${cat.label}</span>
            <span class="cat-section-count">${topics.length} topic${topics.length>1?'s':''}</span>
          </div>
          <div class="topic-grid">${cards}</div>
        </div>`;
    }).join('');

  return `
    <div class="topics-wrap">
      ${renderPageHeader('Topics', 'Choose a category and topic to start learning')}
      ${renderCategoryFilter()}
      ${sections}
    </div>`;
}

function renderTopics() {
  const btns = (store.index || []).map(l => {
    const key = l.key;
    const active = state.topic === key;
    return `<button class="topic-btn${active?' active':''}" data-topic="${key}">${l.icon} ${l.label}</button>`;
  }).join('');
  return `<div class="topics">${btns}</div>`;
}

function renderLessonHeader(lesson) {
  const isQuiz = state.mode === 'quiz';
  // Three mutually-exclusive views: Words, Conversation, Quiz.
  // 'words' and 'convo' are state.tab values (with mode='study'); 'quiz' is mode='quiz'.
  const wordsActive = !isQuiz && state.tab === 'words';
  const convoActive = !isQuiz && state.tab === 'convo';
  // The `.tabs` / `.tab` primitive (MOCK-17-fill), shared with the phase 6 tab
  // bar. No `.icon-label` wrapper: `.tab` centres its own icon and label with a
  // 7px gap, so the wrapper would only re-declare what the primitive already
  // does. The label is a <span> to match the tab bar's markup shape — one
  // primitive should not need two markup shapes — and so the gap has a real
  // element to work against rather than an anonymous text node.
  const segTabs = `
    <div class="tabs">
      <button class="tab${wordsActive?' tab--on':''}" id="tab-words">${icon('bookOpen',19)}<span>Learn</span></button>
      <button class="tab${convoActive?' tab--on':''}" id="tab-convo">${icon('messageCircle',19)}<span>Chat</span></button>
      <button class="tab${isQuiz?' tab--on':''}" id="tab-quiz">${icon('quiz',19)}<span>Quiz</span></button>
    </div>`;
  return `
    <div class="lesson-header">
      <h2 class="lesson-title">${lesson.label}</h2>
      ${renderTierLine()}
    </div>
    ${segTabs}`;
}

// DES-28 (v121): the tier line. Replaces `.round-selector`, which was a 44px pill
// row ABOVE the title plus a word count to its right — two rows and ~101px of
// chrome for two facts. This is one row under the title carrying both.
//
// The rungs are LIVE only outside a path. Inside one, tier is stated and the move
// is offered at the foot instead (DES-29), because every tier belongs to a path
// and switching tier therefore relocates you between paths — a consequence too
// large for an inline control that looks like a filter.
//
// Labels: a single rung names its destination ("Tier 2"), two rungs shorten to
// bare numbers. That is affordable only because `state` already reads "Tier 2 of
// 3" beside them, so a bare "3" is unambiguous. Do not shorten the single-rung
// case to match — with no "of N" in the state text there is nothing to read the
// number against.
function renderTierLine() {
  const words  = getRoundWords(state.topic, state.currentRound).length;
  const rounds = getAvailableRounds(state.topic);

  // Single-tier topic: no tier to state and nowhere to go, so the line degrades
  // to the word count alone rather than disappearing. Keeping the row means the
  // title never shifts between a one-tier and a multi-tier topic.
  if (rounds.length <= 1) {
    return `<div class="tierline"><span class="tier-state">${words} words</span></div>`;
  }

  // DES-55: every tier of the topic is named in one run, current first in
  // reading order of importance. Built from getAvailableRounds() rather than
  // getTierLadder() on purpose — the ladder returns ADJACENT tiers only, which
  // is right for the foot-of-page cross-reference and wrong here, where the
  // point is to show how many tiers the topic has at all.
  //
  // THE CURRENT TIER MUST OUTRANK THE OTHERS. The first version of this row gave
  // the other tiers brand colour and the current one nothing but ink weight, and
  // brand on parchment beats semibold ink every time — so the row advertised
  // where the learner was not. Brand is now a single small arrow per link. If a
  // future change makes an inactive tier louder than `.tier-cur`, that is the
  // same bug returning.
  const items = rounds.map(t => {
    if (t === state.currentRound) return `<span class="tier-cur">Tier ${t}</span>`;
    // In a path the other tiers are stated, not offered (DES-29) — switching
    // tier means crossing into another path, and that move belongs at the foot
    // as a named cross-reference, not as a control sitting on the subtabs.
    if (state.fromPath)           return `<span class="tier-off">Tier ${t}</span>`;
    return `<button class="tier-go" data-tier="${t}">Tier ${t}<span class="tier-chev">${icon('arrowRight',11)}</span></button>`;
  }).join('<span class="tier-sep">|</span>');

  return `
    <div class="tierline tierrun">
      ${items}
      <span class="tier-state">${words} words</span>
    </div>`;
}

// DES-29 (v121): adjacent tiers as named cross-references at the foot of a path
// lesson. One row per neighbour, each naming the path it belongs to, so the
// crossing is stated before it is taken. Renders nothing outside a path (the
// inline ladder covers that) and nothing for a single-tier topic.
function renderTierXref() {
  if (!state.fromPath) return '';
  const ladder = getTierLadder(state.topic, state.currentRound);

  // DES-56: don't advertise a path the learner has not reached. Every multi-tier
  // topic splits tier 1 into Beginner and tier 2 into Intermediate, so without
  // this every Beginner lesson in those topics invited a jump into a course the
  // learner may be weeks from starting. The DOWNWARD row always stays — a lower
  // tier is by definition a course already in progress or behind them.
  const rungs = ladder.rungs.filter(r =>
    r.dir === 'down' || !r.pathKey || pathCompleteCount(r.pathKey) > 0);
  if (!rungs.length) return '';

  const rows = rungs.map(r => {
    const where = r.pathLabel
      ? `${r.dir === 'down' ? 'Earlier, in' : 'Next, in'} the ${r.pathLabel} path`
      : `${r.dir === 'down' ? 'Earlier' : 'Next'} in this topic`;
    const words = r.words != null ? ` — ${r.words} words` : '';
    return `
      <button class="xref" data-tier="${r.tier}">
        <span class="xref-node">${r.tier}</span>
        <span class="xref-txt">
          <span class="xref-lb">${where}</span>
          <span class="xref-nm">Tier ${r.tier}${words}</span>
        </span>
        <span class="xref-go">${icon('arrowRight',14)}</span>
      </button>`;
  }).join('');

  return `<div class="card xref-card">${rows}</div>`;
}

function renderConversation() {
  const convo = activeConvoSource();
  if (!convo) return '<p class="convo-empty">No conversation for this topic yet.</p>';
  const cv = state.convo;
  const lines = convo.lines;

  // ── Mode selector (MOCK-41 §1, DES-66) ──
  // Read · Speak · Recall, exactly one always on, Read the default. It is the
  // quiz's direction selector reused (.pill-row / .pill / .pill--on) — a
  // selector takes a brand edge and text, never a fill (§3.1). The checkpoint
  // conversation stays read-and-speak only (DES-52): it already has "Say it in
  // Cantonese" on its Sentences card, so Recall is not offered there.
  const inCheckpointConvo = !!(state.checkpoint && state.checkpointAct === 'convo');
  const modes = [
    { key: 'read',   label: 'Read' },
    { key: 'speak',  label: 'Speak' },
    ...(inCheckpointConvo ? [] : [{ key: 'recall', label: 'Recall' }]),
  ];
  const mode = modes.some(m => m.key === cv.convMode) ? cv.convMode : 'read';
  const selector = `
    <div class="pill-row" role="tablist" aria-label="How to practise this chat">
      ${modes.map(m => `<button class="pill${mode === m.key ? ' pill--on' : ''}" data-convo-mode="${m.key}"
        aria-pressed="${mode === m.key}">${m.label}</button>`).join('')}
    </div>`;

  if (mode === 'speak')  return selector + renderConvoSpeak(convo);
  if (mode === 'recall') return selector + renderConvoRecall(convo);

  // ── Read ──
  // MOCK-41-play-link: Play all is an action, not a mode, so it left
  // the selector row for the scene line, as borderless text — an outlined pill
  // under a row of outlined pills read as a fourth option. Read only: Speak and
  // Recall play one line at a time from their own cards.
  const playingAll = cv.playingLine !== null;
  const head = `
    <div class="convo-head">
      <div class="convo-scenario">${convo.title}</div>
      <button class="btn-text" id="play-all-btn">
        <span class="icon-label">${playingAll ? icon('stop',14) : iconPlay(13)} ${playingAll ? 'Stop' : 'Play whole chat'}</span>
      </button>
    </div>`;

  const bubbles = lines.map((line, i) => {
    const isUser   = line.u;
    const side     = isUser ? 'right' : 'left';
    const spkName  = isUser ? convo.speakers[1] : convo.speakers[0];
    const playing  = cv.playingLine === i;
    const revealed = cv.bubbleRevealed[i];
    const bdOpen   = cv.breakdownOpen[i];
    const engHtml  = revealed
      ? `<div class="bubble-english">${line.e}</div>`
      : `<div class="bubble-eng-hint">tap to see English</div>`;
    const bdBtn = line.bd ? `
      <button class="breakdown-btn" data-breakdown="${i}">
        ${bdOpen ? '▲ hide breakdown' : '▾ word breakdown'}
      </button>` : '';
    return `
      <div class="bubble-row ${side}">
        <div class="bubble-wrap">
          <div class="bubble-name">${spkName}</div>
          <div class="bubble bubble--tappable${playing?' is-playing':''}" data-reveal="${i}">
            <div class="bubble-chinese">${line.c}</div>
            <div class="bubble-jyutping">${colorJyutping(line.j)}</div>
            ${engHtml}
            <div class="bubble-play-row">
              ${bdBtn}
              <button class="btn-icon btn-icon--brand btn-icon--compact bubble-play${playing?' is-playing':''}" data-bubble="${i}">
                ${playing ? icon('volume',16) : iconPlay(14)}
              </button>
            </div>
          </div>
          ${bdOpen ? renderLineBreakdown(line) : ''}
        </div>
      </div>`;
  }).join('');

  return `
    ${selector}
    ${head}
    ${bubbles}`;
}

// A line's word breakdown panel. Shared by the Read transcript and the Recall
// card, so the two cannot drift.
function renderLineBreakdown(line) {
  if (!line.bd) return '';
  return `
      <div class="breakdown-panel">
        ${line.bd.map(w => `
          <div class="breakdown-row">
            <span class="breakdown-zh">${w.c}</span>
            <span class="breakdown-jp">${colorJyutping(w.j)}</span>
            <span class="breakdown-en">${w.e}</span>
          </div>`).join('')}
      </div>`;
}

// ── Chat: Speak mode ── (unchanged in behaviour at v172; moved out of
// renderConversation() so each mode is one function)
function renderConvoSpeak(convo) {
  const cv = state.convo;
  const lines = convo.lines;
  // Either engine will do (v160): a saved speech key works on a browser with
  // no Web Speech at all.
  if (!speechSupported()) {
    return `
      <div class="convo-scenario">${convo.title}</div>
      <div class="speak-unsupported">
        <strong>Speech recognition not supported</strong><br>
        Your browser doesn't support voice input. Try Chrome on Android or desktop.
      </div>`;
  }
  const step = Math.min(cv.speakStep, lines.length - 1);
  const line = lines[step];
  const isUser = line.u;
  const spkName = isUser ? convo.speakers[1] : convo.speakers[0];
  const playing = cv.playingLine === step;
  const status  = cv.speakStatus;
  const isLast  = step >= lines.length - 1;

  const statusText = {
    idle:      isUser ? 'Press the mic and say the line above' : 'Listen, then continue',
    listening: 'Listening… speak the line, then press Stop',
    matched:   '',
    mismatch:  '',
  }[status] || '';

  const result = status === 'matched'
    ? (() => {
        const { html: breakdown, hasDiff } = renderSpeakBreakdown(cv.speakHeard || line.c, line.c, line.j, 'close');
        return `<div class="${hasDiff ? 'speak-result-close' : 'speak-result-good'}">
          <div>${hasDiff ? 'Close — here’s what I heard.' : '✓ Great! You said it correctly.'}</div>
          ${breakdown ? breakdown : ''}
        </div>`;
      })()
    : status === 'mismatch'
    ? (() => {
        const { html: breakdown } = renderSpeakBreakdown(cv.speakHeard, line.c, line.j, 'bad');
        return `<div class="speak-result-bad">
          <div style="font-weight:700;margin-bottom:4px">Hmm, that didn't quite match.</div>
          <div>Expected: <strong>${line.c}</strong></div>
          ${breakdown
            ? breakdown
            : `<div class="speak-heard-jp">${colorJyutping(line.j)}</div>`}
        </div>`;
      })()
    : '';

  const heard = renderConvoHeard(line);

  const englishEl = cv.speakRevealed[step]
    ? `<div class="speak-target-en">${line.e}</div>`
    : `<div class="speak-target-en speak-eng-hint" data-speak-reveal="${step}">tap to see English</div>`;

  return `
    <div class="convo-scenario">${convo.title}</div>
    <div class="speak-nav">
      <span>Line ${step+1} of ${lines.length}</span>
      <span class="speak-turn">${isUser?'Your turn':'Listen'}</span>
    </div>
    <div class="speak-card">
      <div class="speak-card-head">
        <span></span>
        <div class="speak-prompt">${spkName}</div>
        ${isUser ? renderConvoLinePlay(status, playing) : '<span></span>'}
      </div>
      <div class="speak-target-zh">${line.c}</div>
      <div class="speak-target-jp">${colorJyutping(line.j)}</div>
      ${englishEl}
      ${isUser ? `
        <button class="mic-btn ${speakMicClass(status)}" id="mic-btn" ${speakMicAttrs(status)}>
          ${speakMicInner(status)}
        </button>
        ${renderSpeakLive(status, {
          idleText: statusText,
          listeningText: 'Listening… speak the line, then press Stop',
          stopHtml: `<button class="speak-action-btn stop" id="speak-stop-btn">⏹ Stop & Check</button>`,
        })}
        ${heard}
        ${result}
        ${renderSpeakNotice(status, cv.speakFail)}
        ${renderSpeakCapped(cv.speakCapped, status)}
      ` : `
        <div class="speak-actions">
          <button class="speak-action-btn primary${playing?' playing':''}" id="speak-listen-btn">
            <span class="icon-label">${playing ? icon('volume',16) : iconPlay(14)} ${playing ? 'Playing…' : 'Listen'}</span>
          </button>
        </div>
      `}
      ${(isUser && (status === 'mismatch' || status === 'matched' || isSpeakNotice(status))) || !isUser ? `
      <div class="speak-actions">
        ${isUser && isSpeakNotice(status) ? `
          <button class="speak-action-btn secondary" id="speak-skip"><span class="icon-label">Skip ${icon('arrowRight',14)}</span></button>
          <button class="speak-action-btn primary" id="speak-retry"><span class="icon-label">${icon('refresh',14)} Try again</span></button>
        ` : ''}
        ${isUser && status === 'mismatch' ? `
          <button class="speak-action-btn secondary" id="speak-retry"><span class="icon-label">${icon('refresh',14)} Try Again</span></button>
          <button class="speak-action-btn primary" id="speak-skip"><span class="icon-label">Skip ${icon('arrowRight',14)}</span></button>
        ` : ''}
        ${(isUser && status === 'matched') || !isUser ? `
          <button class="speak-action-btn primary" id="speak-next">
            ${isLast ? "<span class=\"icon-label\">" + icon('refresh',14) + " Restart</span>" : "<span class=\"icon-label\">Next " + icon('arrowRight',14) + "</span>"}
          </button>
        ` : ''}
      </div>
      ` : ''}
    </div>
    ${isUser ? renderSpeakNote(status) : ''}`;
}

// The "You said" line, shared by Speak and Recall. Same treatment as the Learn
// sheet and the checkpoint review (DES-41/43): jyutping for whatever the
// recogniser returned, not bare characters — a learner who doesn't read Chinese
// gets nothing from the characters alone. DES-48 — see renderSentSpeakSheet()
// for why the numeral fold applies to display and not only to matching.
function renderConvoHeard(line) {
  const cv = state.convo;
  const heardShown = cv.speakHeard ? foldAsrNumerals(cv.speakHeard, line.c) : '';
  const heardJp = heardShown ? heardJyutping(heardShown, line.c, line.j) : '';
  return heardShown
    ? `<div class="speak-heard">You said: <strong>${heardShown}</strong>${heardJp ? `<div class="speak-heard-jp">${heardJp}</div>` : ''}</div>`
    : '';
}

// MOCK-38-corner (v154): replay the learner's own line, top right of the card.
// Disabled while recording or checking — played audio would be recorded.
function renderConvoLinePlay(status, playing) {
  return `
        <button class="btn-icon btn-icon--brand" id="speak-line-play" aria-label="Listen to the line"
          ${speakBusy(status) ? 'disabled aria-disabled="true"' : ''}
          title="${speakBusy(status) ? 'Not while listening' : 'Listen to the line'}">
          ${playing ? icon('volume', 18) : iconPlay(16)}
        </button>`;
}

// ── Chat: Recall mode (MOCK-41-card, MOCK-41-nomark; DES-66) ──
// The checkpoint's "Say it in Cantonese" card (DES-44, DES-59) brought into
// Chat, with one difference: the other speaker's line stays in view as the
// thing being answered. It steps through the LEARNER's turns only —
// cv.speakStep is always the index of a learner line here, which is what lets
// startListening(), the matcher and the onMatch replay serve both modes
// unchanged. The cue line plays once as each card opens; that is done by the
// handlers that open a card (recallOpenCard), never by render.
//
// No verdict on a mismatch: a reply recalled from English can be good
// Cantonese without matching the script — 太太 (taai3 taai2) for 老婆 (lou5
// po4) is a real case — so a mismatch shows what was heard beside the line we
// had, and asserts nothing (DES-44's rule). Speak, where the line is on screen,
// keeps its "didn't quite match". Nothing is recorded either way (MOCK-41-nomark).
//
// Works without speech recognition: the mic is simply absent and "Show me the
// answer" is the path, which is also the quiet path on a train.
function renderConvoRecall(convo) {
  const cv = state.convo;
  const lines = convo.lines;
  const turns = recallTurns(lines);
  if (!turns.length) return `<div class="convo-scenario">${convo.title}</div><p class="convo-empty">This chat has no lines of yours to recall.</p>`;
  const step = turns.includes(cv.speakStep) ? cv.speakStep : turns[0];
  const line = lines[step];
  const pos = turns.indexOf(step);
  const isLast = pos === turns.length - 1;
  const status = cv.speakStatus;
  const busy = speakBusy(status);
  const canSpeak = speechSupported();
  const attempted = status === 'matched' || status === 'mismatch';
  const shown = attempted || cv.recallShown;          // own line may now be replayed (DES-59)
  const showTarget = status === 'matched' || cv.recallShown;
  const playing = cv.playingLine === step;
  const answering = step > 0;

  // The cue: the line before this one. A chat that opens with the learner's
  // line (2 of 52 at v171) shows its scene instead, so the card keeps its shape.
  const prev = answering ? lines[step - 1] : null;
  const cueName = prev ? (prev.u ? convo.speakers[1] : convo.speakers[0]) : '';
  const cuePlaying = prev && cv.playingLine === step - 1;
  const cue = prev ? `
      <div class="recall-cue">
        <div class="recall-cue-body">
          <div class="recall-cue-name">${cueName}</div>
          <div class="recall-cue-zh">${prev.c}</div>
          <div class="recall-cue-jp">${colorJyutping(prev.j)}</div>
          <div class="recall-cue-en">${prev.e}</div>
        </div>
        <button class="btn-icon btn-icon--brand btn-icon--compact${cuePlaying ? ' is-playing' : ''}" id="recall-cue-play"
          aria-label="Listen to ${cueName}" ${busy ? 'disabled aria-disabled="true"' : ''}>
          ${cuePlaying ? icon('volume', 16) : iconPlay(14)}
        </button>
      </div>` : `
      <div class="recall-cue">
        <div class="recall-cue-body">
          <div class="recall-cue-name">You start</div>
          <div class="recall-cue-scene">${convo.title}</div>
        </div>
      </div>`;

  const prompt = showTarget ? `
      <div class="speak-target-zh">${line.c}</div>
      <div class="speak-target-jp">${colorJyutping(line.j)}</div>
      <div class="speak-target-en">${line.e}</div>` : (status === 'mismatch' ? '' : `
      <div class="sr-prompt-lbl">${answering ? 'Reply in Cantonese' : 'Say this in Cantonese'}</div>
      <div class="sr-prompt-en">${line.e}</div>
      <div class="sr-hidden">Your line is hidden: ${canSpeak ? 'say it, then check' : 'recall it, then check'}</div>`);

  let result = '';
  if (status === 'matched') {
    const bd = renderSpeakBreakdown(cv.speakHeard || line.c, line.c, line.j, 'close');
    result = `<div class="${bd.hasDiff ? 'speak-result-close' : 'speak-result-good'}">
        <div>${bd.hasDiff ? 'Close — here’s what I heard.' : '✓ Great! You said it correctly.'}</div>
        ${bd.html}</div>`;
  } else if (status === 'mismatch') {
    result = `<div class="speak-result-close">
        <div style="font-weight:700;margin-bottom:4px">Here's the line we had</div>
        <div><strong>${line.c}</strong> (${colorJyutping(line.j)})</div></div>`;
  } else if (cv.recallShown) {
    result = `<div class="speak-result-close"><div>Shown, not graded. Have a go when you're ready.</div></div>`;
  }

  const bdOpen = cv.breakdownOpen[step];
  const breakdown = shown && line.bd ? `
      <div class="recall-bd">
        <button class="breakdown-btn" data-breakdown="${step}">${bdOpen ? '▲ hide breakdown' : '▾ word breakdown'}</button>
      </div>
      ${bdOpen ? renderLineBreakdown(line) : ''}` : '';

  let actions = '';
  if (shown) {
    actions = `
      <div class="speak-actions">
        <button class="speak-action-btn secondary" id="speak-retry">Try again</button>
        <button class="speak-action-btn primary" id="speak-next">${isLast
          ? `<span class="icon-label">${icon('refresh',14)} Restart</span>`
          : `<span class="icon-label">Next ${icon('arrowRight',14)}</span>`}</button>
      </div>`;
  } else if (isSpeakNotice(status)) {
    actions = `
      <div class="speak-actions">
        <button class="speak-action-btn primary" id="speak-retry"><span class="icon-label">${icon('refresh',14)} Try again</span></button>
      </div>
      <button class="sr-skip" id="recall-show">Show me the answer</button>`;
  } else if (!busy) {
    actions = `<button class="sr-skip" id="recall-show">Show me the answer</button>`;
  }

  const turnLabel = status === 'listening' ? 'Listening…' : status === 'checking' ? 'Checking…'
    : shown ? 'Result' : 'Your turn';
  const idleText = canSpeak ? `Press the mic and say your ${answering ? 'reply' : 'line'}` : '';

  return `
    <div class="convo-scenario">${convo.title}</div>
    <div class="speak-nav">
      <span>Reply ${pos + 1} of ${turns.length}</span>
      <span class="speak-turn">${turnLabel}</span>
    </div>
    <div class="speak-card">
      <div class="speak-card-head">
        <span></span>
        <div class="speak-prompt">${convo.speakers[1]}</div>
        ${shown ? renderConvoLinePlay(status, playing) : '<span></span>'}
      </div>
      ${cue}
      ${prompt}
      ${canSpeak ? `
        <button class="mic-btn ${speakMicClass(status)}" id="mic-btn" ${speakMicAttrs(status)}>
          ${speakMicInner(status)}
        </button>
        ${renderSpeakLive(status, {
          idleText: shown ? '' : idleText,
          listeningText: 'Listening… say your line, then press Stop',
          stopHtml: `<button class="speak-action-btn stop" id="speak-stop-btn">⏹ Stop & Check</button>`,
        })}` : `<p class="speak-mic-note">Speaking isn't available in this browser, so recall it in your head, then check.</p>`}
      ${renderConvoHeard(line)}
      ${result}
      ${renderSpeakNotice(status, cv.speakFail)}
      ${renderSpeakCapped(cv.speakCapped, status)}
      ${breakdown}
      ${actions}
    </div>
    ${canSpeak && !shown ? renderSpeakNote(status) : ''}`;
}

// The learner's turns, in order — the steps Recall walks.
function recallTurns(lines) {
  return lines.reduce((acc, l, i) => (l.u ? (acc.push(i), acc) : acc), []);
}

function renderSentences(topic) {
  const sentences = getRoundSentences(topic, state.currentRound);
  if (!sentences.length) return '';
  const items = sentences.map((s, i) => {
    const speaking = state.speaking === 'sent-' + i;
    const bdOpen = state.sentenceBreakdownOpen[i];
    const revealed = state.sentenceRevealed[i];
    // Note is OPEN by default; state tracks only the explicit-close.
    const noteClosed = state.sentenceNoteClosed[i];
    const hasNote = !!s.note;

    const bdPanel = (bdOpen && s.bd) ? `
      <div class="breakdown-panel" style="margin:8px 0 4px">
        ${s.bd.map(w => `
          <div class="breakdown-row">
            <span class="breakdown-zh">${w.c}</span>
            <span class="breakdown-jp">${colorJyutping(w.j)}</span>
            <span class="breakdown-en">${w.e}</span>
          </div>`).join('')}
      </div>` : '';
    const notePanel = (hasNote && !noteClosed) ? `
      <div class="sentence-note">${s.note}</div>` : '';

    const englishEl = revealed
      ? `<div class="sentence-english">${s.e}</div>`
      : `<div class="sentence-eng-hint">tap to reveal English</div>`;

    const chips = `
      <div class="sentence-chips">
        ${s.bd ? `<button class="s-chip s-chip-bd${bdOpen?' open':''}" data-sent-bd="${i}">
          <span class="s-chip-chev">▸</span> breakdown</button>` : ''}
        ${hasNote ? `<button class="s-chip s-chip-note${!noteClosed?' open':''}" data-sent-note="${i}">
          <span class="s-chip-chev">▸</span> note</button>` : ''}
      </div>`;

    return `
      <div class="sentence-wrap">
        <div class="card sentence-card" style="margin-bottom:0">
          <div class="sentence-body">
            <div class="sentence-chinese">${s.c}</div>
            <div class="sentence-jyutping">${colorJyutping(s.j)}</div>
            <div class="sentence-reveal-line" data-sent-reveal="${i}" style="cursor:pointer">${englishEl}</div>
            ${chips}
          </div>
          <div class="sentence-actions">
            <button class="btn-icon btn-icon--brand sentence-play${speaking ? ' speaking' : ''}" data-sent="${i}"
              title="Listen to sentence">
              ${speaking ? icon('volume',20) : iconPlay(18)}
            </button>
            <button class="btn-icon btn-icon--brand sentence-speak" data-sent-speak="${i}"
              title="Say it back">
              ${icon('mic',18)}
            </button>
          </div>
        </div>
        ${notePanel}
        ${bdPanel}
      </div>`;
  }).join('');
  return `
    <div class="sentences">
      <h3>Sentences</h3>
      ${items}
    </div>`;
}

function renderStudy(lesson) {
  const words = getRoundWords(state.topic, state.currentRound);
  const cards = words.map((w, i) => {
    const flipped = state.flipped[i];
    const speaking = state.speaking === i;
    const inner = flipped
      ? `<div class="card-english">${w.e}</div>`
      : `<div class="card-study-inner">
           <div class="card-chinese">${w.c}</div>
           <div class="card-jyutping">${colorJyutping(w.j)}</div>
           <div class="card-hint">tap to reveal</div>
         </div>`;
    return `
      <div class="card word-card${flipped?' flipped':''}" data-card="${i}">
        ${inner}
        <button class="btn-icon btn-icon--brand speak-btn${speaking?' speaking':''}" data-speak="${i}" title="Listen">
          ${speaking ? icon('volume',20) : iconPlay(18)}
        </button>
      </div>`;
  }).join('');

  const toneRows = Object.entries(TONES).map(([t,d]) =>
    `<div class="tone-row">
      <span class="tone-dot" style="background:${d.color}"></span>
      <span class="tone-desc">${t} — ${d.desc}</span>
      <span class="tone-ex" style="color:${d.color}">${d.ex}</span>
    </div>`
  ).join('');

  return `
    <div class="hint">Tap a card to reveal English · ${iconPlay(11)} to hear pronunciation</div>
    ${(() => {
      const note = getRoundNote(state.topic, state.currentRound);
      return note
        ? `<div class="lesson-note">
             <div class="eyebrow">About this lesson</div>
             <div class="lesson-note-body">${note}</div>
           </div>`
        : '';
    })()}
    <div class="word-grid">${cards}</div>
    ${renderSentences(state.topic)}
    <div class="tone-guide">
      <h3>Jyutping Tone Guide</h3>
      <div class="tone-grid">${toneRows}</div>
      <p class="tone-note">The number at the end of each syllable tells you which tone to use. Colours match throughout the app.</p>
    </div>`;
}

function renderQuiz(lesson) {
  const q = state.quiz;
  if (!q) return '';

  if (q.done) {
    const pct = q.score / q.queue.length;
    const mark  = pct >= 0.75 ? icon('check',34) : pct >= 0.5 ? icon('check',34) : icon('refresh',34);
    const msg   = pct >= 0.75 ? "Excellent! You're a natural!" : pct >= 0.5 ? "Good effort! Keep practising." : "Keep going — practice makes perfect!";

    // Build the missed-word review list (only when there were misses).
    // "You chose" shows the picked word's Chinese, jyutping AND English, in every
    // direction (DES-60). Until v159 it was direction-aware and showed only what
    // the choice button had shown: the Chinese alone after an English→Chinese
    // question, the English alone otherwise — so a learner who mixed up two words
    // could not see the one they picked. Same rule as DES-54's summary row.
    // w.chosen is the actual option object that was picked (not a string), so no lookup is needed.
    const reviewList = q.wrongAnswers.length
      ? `<div class="quiz-review-wrap">
          <div class="quiz-review-title">Words to review (${q.wrongAnswers.length})</div>
          ${q.wrongAnswers.map(w => {
            const chosenLabel = w.chosen
              ? `<span class="qr-chosen">${w.chosen.c}</span> ${colorJyutping(w.chosen.j)} ·&nbsp;${w.chosen.e}`
              : '—';
            return `
            <div class="card quiz-review-item">
              <button class="btn-icon btn-icon--brand quiz-review-play" data-quiz-review-play="${w.word.id}" aria-label="Listen">${iconPlay(18)}</button>
              <div class="quiz-review-body">
                <div class="quiz-review-chinese">${w.word.c}</div>
                <div class="quiz-review-jp">${colorJyutping(w.word.j)}</div>
                <div class="quiz-review-en"><span class="qr-correct">${w.word.e}</span></div>
                <div class="quiz-review-chose">You chose: ${chosenLabel}</div>
              </div>
            </div>`;
          }).join('')}
          <button class="quiz-retry-btn" id="quiz-retry-missed"><span class="icon-label">${icon('refresh',15)} Retry missed words</span></button>
        </div>`
      : '';

    return `
      <div class="result">
        <div class="result-mark${pct >= 0.5 ? ' result-mark--good' : ''}">${mark}</div>
        <div class="result-score">${q.score} / ${q.queue.length} correct</div>
        <div class="result-msg">${msg}</div>
        <button class="back-btn" id="quiz-back"><span class="icon-label">${icon('arrowLeft',15)} Back to Lesson</span></button>
        ${reviewList}
      </div>`;
  }

  const cw = q.queue[q.idx];

  // Shared quiz UI (toggle, prompt, choices, progress, wrong panel).
  const core = renderQuizCore({
    word:       cw,
    choices:    q.choices,
    selected:   q.selected,
    direction:  q.direction,

    idx:        q.idx,
    total:      q.queue.length,
    ariaLabel:  'Quiz direction',
    dirAttr:    'data-quiz-dir',
    choiceAttr: 'data-choice',
    listenId:   'quiz-listen',
    replayId:   'quiz-replay',
    nextId:     'quiz-next',
  });

  return `
    <div class="quiz-meta">
      <span class="quiz-count">Question ${q.idx+1} / ${q.queue.length}</span>
      <span class="quiz-score">Score: ${q.score}</span>
    </div>
    ${core.progressBar}
    ${core.dirToggle}
    ${core.promptCard}
    ${core.choiceGrid}
    ${core.answerPanel}`;
}

// ── Events ────────────────────────────────────────────────────────────────────
// ONE listener on #app, not 100 listeners re-bound on every render.
//
// WHY THIS SHAPE (v139, replacing attachEvents()):
// Rendering sets app.innerHTML, which destroys every element and every listener
// on it. The old attachEvents() therefore re-queried the document and re-bound
// all 100 handlers after every state change, which forced two things: it had to
// be the union of every screen's wiring in one 1,288-line scope, and every
// lookup had to tolerate its element being absent — 52 `if (el)` guards. That
// guard is why a broken control was SILENT: rename an id, and the guard steps
// over it and the button just does nothing. No error, no warning, no failure.
//
// Delegation removes the cause rather than the symptom. #app itself is never
// replaced, so a listener on it survives every render and is attached exactly
// once. Handlers live in a table keyed by the id or data attribute that already
// exists in the markup — no markup changed to get here, deliberately, because
// rewriting 39 attributes across every screen would have been the larger and
// less verifiable half of the job.
//
// DES-47 — INNERMOST TAPPED CONTROL WINS, ONE ACTION PER TAP.
// A tap on a button inside a tappable card passes outward through the card too,
// so without a rule both react. closest() returns the NEAREST registered
// ancestor and dispatch stops there, so the rule is now structural rather than
// remembered. That retires two incompatible conventions: eight inner controls
// called e.stopPropagation(), and four outer ones instead checked
// e.target.closest(…) and bailed. Measured against the markup, only four of
// those twelve defences guarded real nesting — the rest defended against
// nesting that does not exist. All twelve are gone; tools/wiring-check.js now
// enumerates every genuinely nested pair and fails on any that is not declared.
//
// Adding a control: add one entry here and emit its attribute. There is no
// second place to remember, and wiring-check.js fails if either half is missing.

// Plays the conversation line at the current Speak-mode step. Shared by the
// other speaker's big Listen button and, from v154, the play button on the
// learner's own line (MOCK-38-corner). Does nothing while the mic is live:
// played-back audio would reach the recogniser as a trivially correct match.
function playSpeakStep() {
  const cv = state.convo;
  if (cv.speakStatus === 'listening') return;
  cv.playingLine = cv.speakStep;
  render();
  speakConvoLine(cv.speakStep, () => { cv.playingLine = null; render(); });
}

// Handlers receive (el, e): `el` is the matched control, `e` the raw event.
// Anything a handler needs is read from `state` or from el.dataset at call time
// — nothing closes over a variable computed at bind time, because there is no
// bind time any more. That is the one behavioural trap in this refactor: the
// old code captured `wr`, `item`, `cpq` and `cw` in a closure when the screen
// rendered, and each is re-derived below instead.
const CLICK_ACTIONS = {

  // ── Header and chrome ──────────────────────────────────────────────────────

  // Nameplate → Home (DES-18). The header's only route to a top-level
  // destination when the tab bar is hidden inside a topic (§3.10), which is why
  // it is structural rather than a convenience. goToDestination() no-ops when
  // already on Home, so repeat taps cannot stack identical history entries.
  '#nameplate-home': () => {
    if (goToDestination('dashboard')) { window.scrollTo(0, 0); render(); }
  },

  '#header-info-toggle': () => { state.headerDetailsOpen = !state.headerDetailsOpen; render(); },

  // Settings cog → sheet. Pushes a history entry so phone BACK closes the sheet
  // rather than leaving the screen underneath, which is why closing routes
  // through history rather than setting state directly.
  '#settings-btn': () => { state.settingsOpen = true; pushNav(); render(); },
  '#settings-close': () => closeSettings(),
  '#settings-scrim': () => closeSettings(),

  // Audio speed — the settings sheet is the only route to it, and this is the
  // sole writer of state.speed. Two other writers survived the v117 drawer
  // removal bound to controls nothing emitted; both were removed at v138.
  'data-speed': el => { state.speed = el.dataset.speed; render(); },

  // Speech key (DES-62). Checked before it is saved, so a mistyped key is
  // caught here rather than on the first sentence; nothing is stored unless
  // Azure accepts it.
  '#speech-key-save': async () => {
    const ui = state.speechKeyUi;
    const input = document.getElementById('speech-key-input');
    const regionIn = document.getElementById('speech-region-input');
    const key = (input ? input.value : ui.draftKey).trim();
    const stored = storage.getSpeechKey() || {};
    const region = ((regionIn ? regionIn.value : stored.region) || 'australiaeast').trim().toLowerCase();
    if (!key) { ui.error = 'Paste KEY 1 from the Speech resource first.'; render(); return; }
    ui.draftKey = key; ui.checking = true; ui.error = '';
    render();
    const verdict = await checkSpeechKey({ key, region });
    ui.checking = false;
    if (verdict === 'ok') {
      await storage.setSpeechKey({ key, region });
      ui.draftKey = ''; ui.editRegion = false;
    } else {
      ui.error = verdict === 'key'
        ? 'Azure didn\u2019t accept that key. Use KEY 1 from the Speech resource, and check the region matches.'
        : 'Couldn\u2019t reach Azure in that region \u2014 check the region and your connection.';
    }
    render();
  },

  '#speech-key-remove': async () => {
    const stored = storage.getSpeechKey() || {};
    stopListening();
    await storage.setSpeechKey({ key: '', region: stored.region || 'australiaeast' });
    render();
  },

  '#speech-region-edit': () => { state.speechKeyUi.editRegion = true; render(); },

  // Tab bar — the five top-level destinations. The state reset lives in
  // goToDestination() so this and the nameplate cannot drift. Tapping the tab
  // you are already on is a no-op: no re-render, no history entry, so repeat
  // taps cannot stack identical entries and make BACK look broken.
  'data-nav': el => {
    if (goToDestination(el.dataset.nav)) { window.scrollTo(0, 0); render(); }
  },

  // ── UP controls (DES-33 at v125, generalised across the app at v126) ────────
  // ONE handler for every control whose LABEL NAMES A DESTINATION. The rule the
  // register states is that such a control must actually go there, and the way
  // to keep that true is a single vocabulary rather than a bespoke handler per
  // screen — four of those existed, three routed through history.back(), and two
  // were reachable from more than one parent and so named a place they did not
  // always go.
  //
  //   data-up="paths"        → the Learning Paths list
  //   data-up="path:<key>"   → that path's timeline
  //   data-up="topics"       → the Topics screen
  //
  // NOT converted, deliberately: data-cp-act-back and data-cp-act-done on the
  // activity screens. A checkpoint activity has exactly ONE parent, so
  // history.back() already lands where the label says; converting them for
  // symmetry would push a third entry and leave the hardware key pointing at a
  // finished quiz.
  'data-up': el => {
    const dest = el.dataset.up;
    window.speechSynthesis.cancel();
    stopAudioFile();
    // Leaving whatever screen we are on, so its view state goes with it.
    state.checkpoint = null;
    state.checkpointAct = null;
    state.checkpointQuiz = null;
    state.fromPath = false;
    state.fromPathTier = null;
    state.mode = 'study';
    state.tab = 'words';
    state.flipped = {};

    if (dest === 'topics') {
      state.topicsView = true;
    } else if (dest === 'paths') {
      state.nav = 'path';
      state.pathView = 'list';
    } else if (dest.startsWith('path:')) {
      state.activePath = dest.slice(5);
      state.nav = 'path';
      state.pathView = 'timeline';
    } else {
      // An unknown destination is a bug in the emit site, not something to paper
      // over with a guessed default — say so rather than navigating arbitrarily.
      console.warn('[data-up] unknown destination:', dest);
      return;
    }
    pushNav();
    window.scrollTo(0, 0);
    render();
  },

  // ── Translate ──────────────────────────────────────────────────────────────

  '#apikey-save': () => {
    const input = document.getElementById('apikey-input');
    const key = (input?.value || '').trim();
    if (!key) {
      state.translate.error = 'Please paste your API key first';
      render();
      return;
    }
    setApiKey(key);
    state.translate.error = null;
    render();
  },

  '#apikey-toggle': () => { state.translate.showApiKey = !state.translate.showApiKey; render(); },

  '#translate-reset-key': () => {
    if (confirm('Remove your saved API key? You\'ll need to re-enter it to translate.')) {
      storage.clearApiKey();
      state.translate.result = null;
      state.translate.error = null;
      state.translate.inputText = '';
      state.translate.speakOpen = false;
      state.translate.speakStatus = 'idle';
      state.translate.speakHeard = '';
      render();
    }
  },

  '#translate-swap': () => {
    stopTranslateListening();
    state.translate.direction = state.translate.direction === 'en-yue' ? 'yue-en' : 'en-yue';
    state.translate.inputText = '';
    state.translate.result = null;
    state.translate.error = null;
    state.translate.listening = false;
    stopListening();
    state.translate.speakOpen = false;
    state.translate.speakStatus = 'idle';
    state.translate.speakHeard = '';
    render();
  },

  '#translate-mic': () => {
    if (state.translate.listening) stopTranslateListening();
    else startTranslateListening();
  },

  '#translate-clear': () => {
    stopListening();
    state.translate.inputText = '';
    state.translate.result = null;
    state.translate.error = null;
    state.translate.speakOpen = false;
    state.translate.speakStatus = 'idle';
    state.translate.speakHeard = '';
    render();
  },

  '#translate-go': async () => {
    const input = document.getElementById('translate-input');
    const text = (input?.value || '').trim();
    if (!text) return;
    state.translate.inputText = text;
    state.translate.loading = true;
    state.translate.error = null;
    state.translate.result = null;
    // A verdict belongs to the sentence it was given for. Carrying one across
    // a new translation would show a tick against a line never said.
    stopListening();
    state.translate.speakOpen = false;
    state.translate.speakStatus = 'idle';
    state.translate.speakHeard = '';
    render();
    try {
      const result = await translateText(text, state.translate.direction);
      state.translate.result = result;
      state.translate.loading = false;
      render();
    } catch (err) {
      state.translate.loading = false;
      state.translate.error = err.message || 'Translation failed';
      render();
    }
  },

  '#translate-listen': el => {
    const text = el.dataset.trText;
    state.speaking = 'translate-result';
    render();
    speakTranslateTarget(text, () => { state.speaking = null; render(); });
    setTimeout(() => { if (state.speaking === 'translate-result') { state.speaking = null; render(); } }, 6000);
  },

  // -- Translate speak-back (DES-49, MOCK-30-A) -------------------------------

  '#translate-speak-toggle': () => {
    const tr = state.translate;
    // Closing mid-attempt must actually stop the recogniser, not just hide the
    // panel - an orphaned session keeps the mic hot and fires patches into a
    // panel nobody can see.
    if (tr.speakOpen) stopListening();
    tr.speakOpen   = !tr.speakOpen;
    tr.speakStatus = 'idle';
    tr.speakHeard  = '';
    render();
  },

  '#translate-speak-mic': () => {
    const tr = state.translate;
    if (tr.speakStatus === 'listening') { finishListening(); return; }
    if (tr.speakStatus === 'checking') return;     // the clip is already on its way
    if (!tr.result) return;
    // Two things could be making noise into the mic: a replay of the target, and
    // the dictation recogniser used for the input box. Stop both. The dictation
    // one matters most - two live recognisers on one screen is the kind of
    // collision that presents as random unexplained behaviour.
    stopTranslateListening();
    tr.listening = false;
    state.speaking = null;
    startTranslateSpeakListening(tr.result.zh);
  },

  '#translate-speak-stop': () => finishListening(),

  '#translate-speak-retry': () => {
    state.translate.speakStatus = 'idle';
    state.translate.speakHeard  = '';
    render();
  },

  // ── Topics ─────────────────────────────────────────────────────────────────

  // Legacy pill bar — still works if shown elsewhere.
  'data-topic': el => {
    state.topic = el.dataset.topic;
    state.mode = 'study';
    state.tab = 'words';
    state.flipped = {};
    state.speaking = null;
    state.sentenceBreakdownOpen = {};
    state.sentenceRevealed = {};
    state.sentenceNoteClosed = {};
    state.convo = freshConvoState();
    render();
  },

  'data-topic-card': el => {
    state.topic = el.dataset.topicCard;
    state.topicsView = false;
    state.currentRound = 1;
    state.mode = 'study';
    state.tab = 'words';
    state.flipped = {};
    state.speaking = null;
    state.sentenceBreakdownOpen = {};
    state.sentenceRevealed = {};
    state.sentenceNoteClosed = {};
    state.convo = freshConvoState();
    pushNav();                 // home → topic: BACK returns to home
    window.scrollTo(0, 0);
    render();
  },

  // Tier ladder rungs and the foot cross-reference — one handler, because they
  // are the same action offered in two places (DES-28/29). Both go through
  // goToTier(), which sets state.activePath from the DESTINATION path before
  // entering the lesson.
  'data-tier': el => {
    const t = parseInt(el.dataset.tier);
    if (!t || t === state.currentRound) return;
    goToTier(state.topic, t);
  },

  '#tab-words': () => { state.mode = 'study'; state.tab = 'words'; render(); },
  '#tab-convo': () => { state.mode = 'study'; state.tab = 'convo'; render(); },
  '#tab-quiz': () => {
    if (state.mode !== 'quiz') {
      state.mode = 'quiz';
      state.quiz = getQuizInitState(getRoundWords(state.topic, state.currentRound));
    }
    render();
  },

  // ── Word cards ─────────────────────────────────────────────────────────────
  // data-card CONTAINS data-speak (declared in wiring-check). Innermost wins, so
  // tapping play no longer needs stopPropagation to avoid flipping the card.

  'data-card': el => {
    const i = parseInt(el.dataset.card);
    state.flipped[i] = !state.flipped[i];
    render();
  },

  'data-speak': el => {
    const i = parseInt(el.dataset.speak);
    const word = getRoundWords(state.topic, state.currentRound)[i];
    if (!word) return;
    state.speaking = i;
    render();
    speakItem('word', word.id, () => { state.speaking = null; render(); });
    setTimeout(() => { if (state.speaking === i) { state.speaking = null; render(); } }, 4000);
  },

  // ── Sentences ──────────────────────────────────────────────────────────────
  // These are SIBLINGS, not nested — the reveal line, the chips and the action
  // buttons all sit side by side inside the card. Five stopPropagation calls
  // guarded this arrangement against nesting that never existed.

  'data-sent': el => {
    const i = parseInt(el.dataset.sent);
    const sentence = getRoundSentences(state.topic, state.currentRound)[i];
    state.speaking = 'sent-' + i;
    render();
    speakItem('sentence', sentence.sid, () => { state.speaking = null; render(); });
    setTimeout(() => { if (state.speaking === 'sent-' + i) { state.speaking = null; render(); } }, 6000);
  },

  'data-sent-bd': el => {
    const i = parseInt(el.dataset.sentBd);
    state.sentenceBreakdownOpen[i] = !state.sentenceBreakdownOpen[i];
    render();
  },

  // Open by default; this flips the explicit-close flag.
  'data-sent-note': el => {
    const i = parseInt(el.dataset.sentNote);
    state.sentenceNoteClosed[i] = !state.sentenceNoteClosed[i];
    render();
  },

  'data-sent-reveal': el => {
    const i = parseInt(el.dataset.sentReveal);
    state.sentenceRevealed[i] = !state.sentenceRevealed[i];
    render();
  },

  // Sentence "Say it back" — mic trigger opens the sheet (DES-38/40).
  'data-sent-speak': el => {
    const i = parseInt(el.dataset.sentSpeak);
    stopListening();
    window.speechSynthesis.cancel();
    stopAudioFile();
    state.sentSpeak = { idx: i, status: 'idle', heard: '' };
    state.sentSpeakOpen = true;
    pushNav();
    render();
  },

  // Sheet close — ✕ and scrim both route through closeSentSpeak(), same pattern
  // as the settings sheet, so phone BACK and the ✕ agree.
  '#sent-speak-close': () => closeSentSpeak(),
  '#sent-speak-scrim': () => closeSentSpeak(),

  '#sent-speak-mic': () => {
    if (state.sentSpeak.status === 'checking') return;   // the clip is already on its way
    if (state.sentSpeak.status === 'listening') {
      finishListening();
    } else {
      const sentence = getRoundSentences(state.topic, state.currentRound)[state.sentSpeak.idx];
      if (sentence) {
        stopAudioFile();          // don't let a replay still in flight bleed into the mic
        state.speaking = null;
        startSentSpeakListening(sentence.c);
      }
    }
  },

  // Replay the target audio. Disabled while listening: the mic is live, and
  // played-back audio would otherwise feed straight back into the recogniser as
  // a trivially "correct" match.
  '#sent-speak-listen': () => {
    if (speakBusy(state.sentSpeak.status)) return;
    const idx = state.sentSpeak.idx;
    const sentence = getRoundSentences(state.topic, state.currentRound)[idx];
    if (!sentence) return;
    state.speaking = 'sent-speak-' + idx;
    render();
    speakItem('sentence', sentence.sid, () => { state.speaking = null; render(); });
    setTimeout(() => { if (state.speaking === 'sent-speak-' + idx) { state.speaking = null; render(); } }, 6000);
  },

  '#sent-speak-stop-btn': () => finishListening(),

  '#sent-speak-retry': () => {
    state.sentSpeak.status = 'idle';
    state.sentSpeak.heard = '';
    render();
  },

  // Shared by "Done" (success) and "Close" (mismatch) — both just close the sheet.
  '#sent-speak-done': () => closeSentSpeak(),

  // ── Conversation ───────────────────────────────────────────────────────────
  // data-reveal (the bubble) CONTAINS data-breakdown and data-bubble, both
  // declared in wiring-check. Innermost wins, so the bubble no longer needs to
  // check what was tapped and the buttons no longer need stopPropagation.

  '#play-all-btn': () => {
    if (state.convo.playingLine !== null) {
      window.speechSynthesis.cancel();
      stopAudioFile();
      state.convo.playingLine = null;
      render();
    } else {
      playAllConvo(activeConvoSource().lines, 0);
    }
  },

  // MOCK-41 §1 (DES-66): Read · Speak · Recall, one always on. Tapping the
  // mode already on does nothing, as the quiz's direction pills do. Any switch
  // stops whatever is playing or listening and starts the new mode at its
  // first line, which is what the Speak button always did.
  'data-convo-mode': el => {
    const next = el.dataset.convoMode;
    if (state.convo.convMode === next) return;
    stopListening();
    window.speechSynthesis.cancel();
    stopAudioFile();
    const cv = state.convo;
    cv.convMode = next;
    cv.playingLine = null;
    cv.speakStatus = 'idle';
    cv.speakHeard = '';
    cv.recallShown = false;
    cv.breakdownOpen = {};
    if (next === 'recall') {
      cv.speakStep = recallTurns(activeConvoSource().lines)[0] ?? 0;
      recallOpenCard();
    } else {
      cv.speakStep = 0;
    }
    render();
  },

  '#mic-btn': () => {
    if (state.convo.speakStatus === 'listening') { finishListening(); return; }
    if (state.convo.speakStatus === 'checking') return;   // the clip is already on its way
    // A replay still in flight would bleed into the mic — the Say it back
    // sheet and the checkpoint already stopped it here; Chat never did, which
    // mattered little until v154 put a play button on the learner's own line.
    stopAudioFile();
    state.convo.playingLine = null;
    startListening();
  },

  '#speak-stop-btn': () => finishListening(),

  '#speak-listen-btn': () => playSpeakStep(),

  // MOCK-38-corner (v154): the same playback on the learner's own line.
  '#speak-line-play': () => { if (!speakBusy(state.convo.speakStatus)) playSpeakStep(); },

  '#speak-next': () => {
    stopListening();
    window.speechSynthesis.cancel();
    stopAudioFile();
    const cv = state.convo;
    cv.playingLine = null;
    cv.speakStatus = 'idle';
    cv.speakHeard = '';
    if (cv.convMode === 'recall') {
      cv.recallShown = false;
      cv.breakdownOpen = {};
      advanceRecallStep();
      recallOpenCard();
    } else {
      advanceSpeakStep();
    }
    render();
  },

  // Try again keeps the card: Recall hides the line again, so the next attempt
  // is from memory too.
  '#speak-retry': () => {
    state.convo.speakStatus = 'idle';
    state.convo.speakHeard = '';
    state.convo.recallShown = false;
    render();
  },

  '#speak-skip': () => {
    state.convo.speakStatus = 'idle';
    state.convo.speakHeard = '';
    advanceSpeakStep();
    render();
  },

  // Recall's quiet path: no attempt, no grade (MOCK-41-nomark).
  '#recall-show': () => {
    if (speakBusy(state.convo.speakStatus)) return;
    state.convo.recallShown = true;
    render();
  },

  // Replay the cue — the other speaker's line on a Recall card.
  '#recall-cue-play': () => {
    if (speakBusy(state.convo.speakStatus)) return;
    recallOpenCard();
    render();
  },

  'data-breakdown': el => {
    const i = parseInt(el.dataset.breakdown);
    state.convo.breakdownOpen[i] = !state.convo.breakdownOpen[i];
    render();
  },

  'data-reveal': el => {
    const i = parseInt(el.dataset.reveal);
    state.convo.bubbleRevealed[i] = !state.convo.bubbleRevealed[i];
    render();
  },

  'data-bubble': el => {
    const i = parseInt(el.dataset.bubble);
    state.convo.playingLine = i;
    render();
    speakConvoLine(i, () => { state.convo.playingLine = null; render(); });
    setTimeout(() => { if (state.convo.playingLine === i) { state.convo.playingLine = null; render(); } }, 6000);
  },

  'data-speak-reveal': el => {
    const i = parseInt(el.dataset.speakReveal);
    state.convo.speakRevealed[i] = true;
    render();
  },

  // ── Quiz ───────────────────────────────────────────────────────────────────
  // Previously these were bound only when a quiz was live. The condition moves
  // inside the handler: with delegation there is no bind step to skip, so the
  // guard has to be here or a stale control could act on a null session.

  '#quiz-listen': () => {
    if (!state.quiz) return;
    speakItem('word', state.quiz.queue[state.quiz.idx].id);
  },

  'data-choice': el => {
    const q = state.quiz;
    if (!q || q.done) return;
    if (q.selected !== null && q.selected !== undefined) return;
    const idx = parseInt(el.dataset.choice, 10);
    const chosenOpt = q.choices[idx];
    const cw = q.queue[q.idx];
    const correct = chosenOpt === cw;          // object identity, not string
    speakItem('word', cw.id);
    q.selected = idx;
    if (correct) {
      q.score++;
    } else {
      q.wrongAnswers.push({ word: cw, chosen: chosenOpt });
      // Capture into the cross-topic Word Review bin, then refresh the menu badge
      // so its count is current even before the user opens Word Review.
      // refreshReviewBadge re-reads the true entry count from storage, so a
      // re-missed (already-binned) word correctly leaves the count unchanged.
      addMiss(cw.id, state.topic, state.currentRound, cw.c)
        .then(refreshReviewBadge)
        .then(render);
    }
    render();
    // Both correct and wrong STOP and wait for a Next tap — no auto-advance.
  },

  '#quiz-next': () => advanceQuiz(),

  // Switching direction restarts the quiz from a clean state, avoiding the
  // confusion of a half-quiz with mixed prompt types.
  'data-quiz-dir': el => {
    const newDir = el.dataset.quizDir;
    if (state.quiz && state.quiz.direction === newDir) return;
    saveQuizDirection(newDir);
    state.quiz = getQuizInitState(getRoundWords(state.topic, state.currentRound));
    state.quiz.direction = newDir;   // override default from storage in case of race
    state.quiz._listenAutoPlayed = null;
    render();
  },

  '#quiz-replay': () => {
    if (!state.quiz) return;
    speakItem('word', state.quiz.queue[state.quiz.idx].id);
  },

  '#quiz-retry-missed': () => {
    if (!state.quiz) return;
    const missed = state.quiz.wrongAnswers.map(w => w.word);
    const fullPool = getRoundWords(state.topic, state.currentRound);
    // A fresh quiz whose queue is just the missed words, but whose wrong-answer
    // choices still come from the full topic pool so every question has 4 options.
    state.quiz = {
      queue: shuffle(missed),
      idx: 0,
      score: 0,
      selected: null,
      done: false,
      choices: buildChoices(missed[0], fullPool),
      wrongAnswers: [],
    };
    render();
  },

  'data-quiz-review-play': el => speakItem('word', el.dataset.quizReviewPlay),

  // Back to Lesson from the quiz result screen. Clears the flip state so the
  // Words list comes back face-down — every other route into a topic already
  // resets it, and leaving the English showing means the next study pass has the
  // answers already revealed.
  '#quiz-back': () => {
    state.mode = 'study';
    state.flipped = {};
    render();
  },

  // ── Word Review ────────────────────────────────────────────────────────────
  // `wr` and `item` used to be captured in a closure when the screen rendered.
  // Re-derived per call instead — the same values, read at tap time.

  '#review-start': () => startWordReview(),
  '#review-again': () => startWordReview(),

  '#review-exit': () => {
    // history.back() pops the session entry; popstate clears state.wordReview and
    // renders the landing. Falls back to a direct close if history is absent.
    if (_navReady) { history.back(); return; }
    state.wordReview = null;
    refreshReviewBadge().then(render);
  },

  '#review-listen': () => {
    const item = currentReviewItem();
    if (item) speakItem('word', item.word.id);
  },

  'data-review-choice': el => {
    const wr = state.wordReview;
    if (!wr || wr.done) return;
    if (wr.selected !== null && wr.selected !== undefined) return;
    const item = wr.queue[wr.idx];
    const idx = parseInt(el.dataset.reviewChoice, 10);
    const chosenOpt = wr.choices[idx];
    const cw = item.word;
    const correct = chosenOpt === cw;          // object identity, not string
    speakItem('word', cw.id);
    wr.selected = idx;
    wr.reviewedThisSession++;
    if (correct) wr.correctThisSession++;
    // Persist the result. recordReviewResult resolves the graduation; capture
    // whether this word graduated so the session tally stays accurate.
    recordReviewResult(item.entry.wid, item.entry.topicKey, item.entry.round, item.entry.wordC, correct)
      .then(res => {
        if (res.graduated) wr.graduatedThisSession++;
        // Keep the in-memory entry's correctCount in sync so the progress pips
        // are right if the user lingers on the answered card.
        item.entry.correctCount = correct ? item.entry.correctCount + 1 : 0;
        // A graduated word leaves the bin — refresh the badge so the menu count
        // is current even if the user opens the menu mid-session.
        if (res.graduated) return refreshReviewBadge().then(render);
      });
    render();
    // Stop-and-confirm: both correct and wrong wait for the Next tap.
  },

  '#review-next': () => advanceWordReview(),

  '#review-replay': () => {
    const item = currentReviewItem();
    if (item) speakItem('word', item.word.id);
  },

  // Switching direction restarts the session cleanly with the new direction.
  'data-review-dir': el => {
    const wr = state.wordReview;
    if (!wr) return;
    const newDir = el.dataset.reviewDir;
    if (wr.direction === newDir) return;
    saveQuizDirection(newDir);
    wr.direction = newDir;
    wr.selected = null;
    wr._listenAutoPlayed = null;
    render();
  },

  // ── Path mode, in-topic ────────────────────────────────────────────────────

  '#path-mark-complete': () => {
    const ctx = getPathContext();
    if (!ctx) return;
    // The mark button is reachable from the Quiz subtab (MOCK-12), so the
    // final-step auto-return below can fire mid-question and discard quiz
    // progress. Captured at tap time because the 3s timer resolves later.
    const midQuestion = isQuizQuestionLive();
    const tier = state.fromPathTier || state.currentRound;
    // Only act if not already complete — defensive; the button should be hidden.
    if (!isLessonComplete(state.activePath, state.topic, tier)) {
      toggleLessonComplete(state.activePath, state.topic, tier);
    }
    state.toast = ctx.isLast
      ? { text: 'Path complete!', kind: 'final' }
      : { text: '✓ Step complete!', kind: 'step' };
    render();
    // Dissolve the toast after a beat. If it was the final step, also auto-return
    // to the timeline.
    setTimeout(() => {
      state.toast = null;
      if (ctx.isLast && !midQuestion) {
        state.nav = 'path';
        state.pathView = 'timeline';
        state.fromPath = false;
        state.fromPathTier = null;
        state.mode = 'study';
        state.tab = 'words';
        pushNav();               // auto-returned to timeline: record it in history
        window.scrollTo(0, 0);
      }
      render();
    }, 3000);
  },

  '#path-next-step': () => {
    const ctx = getPathContext();
    if (!ctx || !ctx.nextStep) return;
    window.speechSynthesis.cancel();
    stopAudioFile();
    // Checkpoint comes next → open its hub (openCheckpoint self-pushes nav).
    if (ctx.nextStep.kind === 'checkpoint') {
      openCheckpoint(state.activePath, ctx.nextStep.stageId);
      window.scrollTo(0, 0);
      return;
    }
    state.fromPathTier = ctx.nextStep.tier;
    openPathLesson(ctx.nextStep.topic, ctx.nextStep.tier);
  },

  // ── Dashboard ──────────────────────────────────────────────────────────────
  // The hero card still carries its own copy of the state reset openPathLesson()
  // owns; consolidating it is a dashboard change and is logged in BACKLOG.md.

  'data-dash-hero-topic': el => {
    const topicKey = el.dataset.dashHeroTopic;
    const tier = parseInt(el.dataset.dashHeroTier, 10) || 1;
    state.topic = topicKey;
    state.currentRound = tier;
    state.nav = 'topics';
    state.topicsView = false;
    state.fromPath = true;
    state.fromPathTier = tier;
    state.mode = 'study';
    state.tab = 'words';
    state.flipped = {};
    state.speaking = null;
    state.sentenceBreakdownOpen = {};
    state.sentenceRevealed = {};
    state.sentenceNoteClosed = {};
    state.convo = freshConvoState();
    // Find which path this lesson belongs to so the path banner and "back to
    // timeline" context are correct if the user backs out of the lesson.
    const owningPath = (store.paths || []).find(p => (p.lessons || []).some(l => l.topic === topicKey && l.round === tier));
    if (owningPath) state.activePath = owningPath.key;
    pushNav();                 // dashboard → lesson: BACK returns to dashboard
    window.scrollTo(0, 0);
    render();
  },

  'data-dash-hero-cp': el => {
    state.activePath = el.dataset.dashHeroCp;
    // openCheckpoint() calls pushNav() and render() itself.
    openCheckpoint(el.dataset.dashHeroCp, el.dataset.dashHeroStage);
  },

  'data-dash-path-open': el => {
    state.activePath = el.dataset.dashPathOpen;
    state.nav = 'path';
    state.pathView = 'timeline';
    pushNav();                 // dashboard → path timeline: BACK returns to dashboard
    window.scrollTo(0, 0);
    render();
  },

  '#dash-review-open': () => {
    state.nav = 'review';
    state.wordReview = null;
    pushNav();                 // dashboard → review: BACK returns to dashboard
    window.scrollTo(0, 0);
    refreshReviewBadge().then(render);
  },

  '#dash-tile-topics': () => {
    state.nav = 'topics';
    state.topicsView = true;
    state.fromPath = false;
    state.fromPathTier = null;
    pushNav();                 // dashboard → topics: BACK returns to dashboard
    window.scrollTo(0, 0);
    render();
  },

  '#dash-tile-translate': () => {
    state.nav = 'translate';
    pushNav();                 // dashboard → translate: BACK returns to dashboard
    window.scrollTo(0, 0);
    render();
  },

  // ── Learning path ──────────────────────────────────────────────────────────
  // data-path-lesson CONTAINS data-path-toggle (declared in wiring-check).
  // Innermost wins, so marking complete no longer opens the lesson underneath.
  //
  // Back from timeline → path list is not here: it is a data-up control, routed
  // through history so it matches the phone BACK button.

  'data-path-open': el => {
    state.activePath = el.dataset.pathOpen;
    state.pathView = 'timeline';
    pushNav();                 // path list → timeline: BACK returns to the list
    window.scrollTo(0, 0);
    render();
  },

  'data-path-lesson': el => {
    openPathLesson(el.dataset.pathLesson, parseInt(el.dataset.pathTier, 10) || 1);
  },

  'data-path-toggle': el => {
    const tier = parseInt(el.dataset.pathTier, 10) || 1;
    toggleLessonComplete(state.activePath, el.dataset.pathToggle, tier);
    render();
  },

  // Stage stepper — jump to a sibling topic of this stage without going back to
  // the timeline. Same opener as the timeline card, so nothing can drift.
  'data-stage-topic': el => {
    window.speechSynthesis.cancel();
    stopAudioFile();
    openPathLesson(el.dataset.stageTopic, parseInt(el.dataset.stageTier, 10) || 1);
  },

  // Stage stepper — the checkpoint diamond at the end of the strip.
  'data-stage-cp': el => {
    window.speechSynthesis.cancel();
    stopAudioFile();
    openCheckpoint(state.activePath, el.dataset.stageCp);
    window.scrollTo(0, 0);
  },

  // ── Checkpoints ────────────────────────────────────────────────────────────

  'data-cp-open': el => {
    openCheckpoint(state.activePath, el.dataset.cpOpen);
    window.scrollTo(0, 0);
  },

  'data-cp-act': el => {
    const act = el.dataset.cpAct;
    if (!state.checkpoint) return;
    if (act === 'words') {
      startCheckpointWords();
    } else if (act === 'sentences') {
      state.checkpointAct = 'sentences';
      state.sentReview = null;      // mode picker first; the run starts on choice
      pushNav();
      render();
    } else if (act === 'convo') {
      state.checkpointAct = 'convo';
      state.convo = freshConvoState();
      pushNav();
      render();
    }
    window.scrollTo(0, 0);
  },

  // Back from an activity → hub. Routed through history so it matches phone BACK.
  'data-cp-act-back': () => {
    // Leaving an activity must never leave the mic or a replay running.
    stopListening(); stopAudioFile();
    state.sentReview = null;
    if (_navReady) { history.back(); return; }
    state.checkpointAct = null; state.checkpointQuiz = null;
    window.scrollTo(0, 0);
    render();
  },

  // Mark an activity done + return to hub (the done-screen / convo finish button).
  'data-cp-act-done': el => {
    const cpState = state.checkpoint;
    if (cpState) setCheckpointActivityDone(cpState.pathKey, cpState.cpId, el.dataset.cpActDone, true);
    stopListening(); stopAudioFile();
    state.sentReview = null;
    // Return to the hub via history, which pops the activity entry.
    if (_navReady) { history.back(); return; }
    state.checkpointAct = null; state.checkpointQuiz = null;
    window.scrollTo(0, 0);
    render();
  },

  // Diagnostic "revisit topic" → open that topic's Learn tab.
  'data-cp-revisit': el => {
    state.checkpoint = null; state.checkpointAct = null;
    state.checkpointQuiz = null;
    state.topic = el.dataset.cpRevisit;
    state.currentRound = 1;
    state.nav = 'topics';
    state.topicsView = false;
    state.fromPath = false; state.fromPathTier = null;
    state.mode = 'study'; state.tab = 'words';
    state.flipped = {}; state.sentenceRevealed = {};
    state.sentenceNoteClosed = {};
    pushNav();
    window.scrollTo(0, 0);
    render();
  },

  // Play a missed item's audio on the done screen.
  'data-cp-say': el => speakItem('word', el.dataset.cpSay),

  // ── Checkpoint Words activity ──────────────────────────────────────────────
  // `cpq` and `cw` were closure captures; re-derived per call.

  'data-cpw-choice': el => {
    const cpq = state.checkpointQuiz;
    if (!cpq || cpq.done || state.checkpointAct !== 'words') return;
    if (cpq.selected !== null && cpq.selected !== undefined) return;
    const cw = cpq.pool[cpq.idx];
    const idx = parseInt(el.dataset.cpwChoice, 10);
    const chosen = cpq.choices[idx];
    cpq.selected = idx;
    if (chosen === cw) cpq.score++;
    else cpq.missed.push(cw);
    speakItem('word', cw.id);
    render();
  },

  'data-cpw-dir': el => {
    const cpq = state.checkpointQuiz;
    if (!cpq) return;
    cpq.direction = el.dataset.cpwDir;
    storage.setQuizDirection(cpq.direction);
    render();
  },

  '#cpw-listen': () => { const w = currentCheckpointWord(); if (w) speakItem('word', w.id); },
  '#cpw-replay': () => { const w = currentCheckpointWord(); if (w) speakItem('word', w.id); },
  '#cpw-next': () => advanceCheckpointWords(),

  // ── Checkpoint sentence review (DES-44/45) ─────────────────────────────────

  'data-sr-mode': el => {
    startSentReviewRun(el.dataset.srMode);
    window.scrollTo(0, 0);
    render();
  },

  // Replay the target audio (listen mode). Disabled while the mic is live —
  // played-back audio would otherwise feed straight into the recogniser as a
  // trivially correct match, the same reason the Learn sheet disables it.
  'data-sr-play': () => {
    const sr = state.sentReview;
    if (!sr || speakBusy(sr.status)) return;
    const item = currentSentReviewItem();
    if (!item) return;
    const key = 'sr-' + sr.idx;
    state.speaking = key;
    render();
    speakItem('sentence', item.sid, () => { if (state.speaking === key) { state.speaking = null; render(); } });
    setTimeout(() => { if (state.speaking === key) { state.speaking = null; render(); } }, 6000);
  },

  'data-sr-mic': () => {
    const sr = state.sentReview;
    const item = currentSentReviewItem();
    if (!sr || !item) return;
    if (sr.status === 'listening') { finishListening(); return; }
    if (sr.status === 'checking') return;   // the clip is already on its way
    stopAudioFile();
    window.speechSynthesis.cancel();
    state.speaking = null;
    startSentReviewListening(item.c);
  },

  'data-sr-stop': () => finishListening(),

  // Escape hatch. Reveals the target and marks the item un-graded rather than
  // failed — a learner who genuinely cannot produce the sentence should not be
  // punished for saying so, and the tally stays honest either way.
  'data-sr-reveal': () => {
    const sr = state.sentReview;
    if (!sr) return;
    stopListening();
    sr.revealed = true;
    sr.results[sr.idx] = 'revealed';
    render();
  },

  'data-sr-retry': () => {
    const sr = state.sentReview;
    if (!sr) return;
    stopListening();
    sr.status = 'idle'; sr.heard = ''; sr.revealed = false;
    render();
  },

  'data-sr-next': () => {
    stopListening(); stopAudioFile();
    state.speaking = null;
    sentReviewNext();
    window.scrollTo(0, 0);
    render();
  },

  // "Run N more" / "Go again from the start" — re-samples from the ring at the
  // cursor, in the mode already chosen.
  'data-sr-again': () => {
    startSentReviewRun(state.sentReviewMode || 'listen');
    window.scrollTo(0, 0);
    render();
  },
};

// Non-click events. Kept in their own tables rather than a shared one keyed by
// event type, because there are only two and the shapes differ: `input` must not
// re-render (it would destroy the field and lose focus mid-word), `change` must.
const INPUT_ACTIONS = {
  // Keep state in sync without re-rendering. A render here would replace the
  // textarea and drop the caret on every keystroke.
  '#translate-input': el => { state.translate.inputText = el.value; },
};

const CHANGE_ACTIONS = {
  '#cat-filter-select': el => {
    state.selectedCategory = el.value;
    window.scrollTo(0, 0);
    render();
  },
};

// ── Dispatch ──────────────────────────────────────────────────────────────────
// A table key is either '#some-id' or a bare 'data-attribute' name, so the
// selector is derived from the table itself and cannot drift from it.
function actionSelector(table) {
  return Object.keys(table).map(k => k[0] === '#' ? k : `[${k}]`).join(',');
}

// Which entry does this element answer to? Iterated in TABLE order rather than
// attribute order so the answer is deterministic if an element ever carries two
// registered names. Id wins over attribute, which matters for nothing today and
// is stated so it stays predictable.
function actionKey(el, table) {
  if (el.id && table['#' + el.id]) return '#' + el.id;
  for (const key of Object.keys(table)) {
    if (key[0] !== '#' && el.hasAttribute(key)) return key;
  }
  return null;
}

function makeDispatcher(table) {
  const selector = actionSelector(table);
  return e => {
    // closest() walks outward and stops at the FIRST registered control, which
    // is what makes DES-47 structural: the innermost wins because nothing looks
    // any further out.
    const el = e.target.closest(selector);
    if (!el) return;
    const key = actionKey(el, table);
    if (!key) return;
    table[key](el, e);
  };
}

let _delegationReady = false;

// Bound ONCE, to #app — which render() empties but never replaces, so these
// survive every render. Called from afterRender() rather than init() so every
// path into the app is covered, including the loading shells that return early.
function initEventDelegation() {
  if (_delegationReady) return;
  const app = document.getElementById('app');
  if (!app) return;
  app.addEventListener('click', makeDispatcher(CLICK_ACTIONS));
  app.addEventListener('input', makeDispatcher(INPUT_ACTIONS));
  app.addEventListener('change', makeDispatcher(CHANGE_ACTIONS));
  _delegationReady = true;
}

// ── After-render work ─────────────────────────────────────────────────────────
// Everything that must happen once per render and is NOT a handler. This used to
// sit at the top and bottom of attachEvents() purely because that ran on every
// render; with the handlers gone it needs its own home, or it silently stops
// happening. Called wherever attachEvents() was called, including render()'s
// four early exits.
function afterRender() {
  initEventDelegation();

  // Rings resolve their own dash length from path geometry, so they can only be
  // measured once the markup is in the DOM.
  paintDiamondRings();

  autoPlayListenPrompts();
}

// Listen-mode prompts auto-play once per question, not on every re-render — the
// index guard is what makes it once. The delay lets the previous question's
// feedback audio finish before the new prompt starts.
//
// One rule for every quiz drawn by renderQuizCore(), listed in `sessions`. Until
// v158 each quiz carried its own copy of this block, and the third consumer —
// the checkpoint's Words activity — never got one, so its listen questions
// waited for a tap while the topic quiz and Word Review played on their own.
// **A new caller of renderQuizCore() needs a row here**, or its listen mode is
// silent. The table lives inside the function so the rule can be lifted whole.
function autoPlayListenPrompts() {
  const sessions = [
    { get: () => state.quiz,       word: s => s.queue[s.idx] },
    { get: () => state.wordReview, word: s => s.queue[s.idx].word },
    // Gated on the activity, as the checkpoint's own choice handler is.
    { get: () => (state.checkpointAct === 'words' ? state.checkpointQuiz : null),
      word: s => s.pool[s.idx] },
  ];
  sessions.forEach(({ get, word }) => {
    const s = get();
    if (!s || s.done || s.direction !== 'listen-en' || s._listenAutoPlayed === s.idx) return;
    s._listenAutoPlayed = s.idx;
    setTimeout(() => {
      const cur = get();
      if (cur && !cur.done && cur.direction === 'listen-en' && cur._listenAutoPlayed === cur.idx) {
        speakItem('word', word(cur).id);
      }
    }, 900);
  });
}

// ── Small shared derivations ──────────────────────────────────────────────────
// Named rather than inlined because each was previously a closure capture, and a
// name is what stops the next handler re-deriving it slightly differently.

// The conversation view's reset shape. Was written out in full at four call
// sites; one of them drifting from the others is a silent bug, so it is one
// literal now.
function freshConvoState() {
  return {
    convMode: 'read', playingLine: null, bubbleRevealed: {},
    breakdownOpen: {}, speakStep: 0, speakStatus: 'idle', speakHeard: '',
    speakRevealed: {}, recallShown: false,
  };
}

// Advance the Chat speak walk, wrapping at the end. Identical in "next" and
// "skip"; they differ only in what they clear before calling it.
function advanceSpeakStep() {
  const lines = activeConvoSource().lines;
  state.convo.speakStep = state.convo.speakStep >= lines.length - 1 ? 0 : state.convo.speakStep + 1;
}

// Recall's walk: the learner's next turn, wrapping to the first after the last
// ("Restart", as in Speak).
function advanceRecallStep() {
  const turns = recallTurns(activeConvoSource().lines);
  if (!turns.length) return;
  const pos = turns.indexOf(state.convo.speakStep);
  state.convo.speakStep = turns[pos < 0 || pos >= turns.length - 1 ? 0 : pos + 1];
}

// Opening a Recall card plays its cue — the line before the learner's — once.
// Called from the tap that opened the card, which is the gesture the browser
// needs before it will play audio; render never starts playback. Also the
// cue's own replay button. A first line has no cue, so nothing plays.
function recallOpenCard() {
  const cv = state.convo;
  const cueIdx = cv.speakStep - 1;
  if (cueIdx < 0) return;
  cv.playingLine = cueIdx;
  speakConvoLine(cueIdx, () => { if (cv.playingLine === cueIdx) { cv.playingLine = null; render(); } });
  // The same 6-second safety net as a bubble's play button (data-bubble): if a
  // clip never reports its end, the playing state must not stick.
  setTimeout(() => { if (cv.playingLine === cueIdx) { cv.playingLine = null; render(); } }, 6000);
}

function currentReviewItem() {
  const wr = state.wordReview;
  return wr && !wr.done ? wr.queue[wr.idx] : null;
}

function currentCheckpointWord() {
  const cpq = state.checkpointQuiz;
  return cpq && !cpq.done ? cpq.pool[cpq.idx] : null;
}

// ── Init ──────────────────────────────────────────────────────────────────────
(async function init() {
  storage._hydrate();                        // load all persisted data into the storage cache
                                             // (also migrates any legacy keys) — must run first
  state.pathProgress = loadPathProgress();   // restore saved completion state
  migratePathProgressIfNeeded();             // convert any legacy lesson keys to composite form

  // Boot-loading shell while reference data fetches
  const app = document.getElementById('app');
  app.innerHTML = `<div class="boot-msg">Loading…</div>`;

  try {
    await Promise.all([
      store.loadIndex(),
      store.loadCategories(),
      store.loadPaths(),
      store.loadPathConvos(),
      store.loadCharJyutping(),
    ]);
  } catch (err) {
    console.error('[init] reference data load failed', err);
    app.innerHTML = `<div class="boot-msg error">Couldn't load app data. Check console and reload.</div>`;
    return;
  }

  render(); // first paint with index/categories/paths available

  await refreshReviewBadge();   // populate the Word Review menu count
  render();                     // re-render so the badge shows

  // ── Back-button integration ──
  // Seed the initial history entry (the starting screen) and register the
  // popstate handler. Done once, here — NOT in attachEvents (which re-runs every
  // render and would stack duplicate listeners).
  initNavHistory();
  window.addEventListener('popstate', (e) => {
    // BACK was pressed. The browser hands back the snapshot stored for the
    // entry we moved to. Restore it and re-render.
    window.speechSynthesis.cancel();   // stop any audio when leaving a screen
    stopAudioFile();
    abandonSpeech();                    // and any recording (DES-61, cost guard 1)

    const snap = e.state;
    if (snap) {
      applyNavSnapshot(snap);
    } else {
      // No snapshot (we're at the very first entry) — treat as the homepage,
      // which is now the Dashboard.
      state.nav = 'dashboard';
      state.pathView = 'list';
      state.topicsView = true;
      state.settingsOpen = false;
    }

    // A review session is not part of the nav snapshot, so backing out of a
    // session produces a popstate that lands on the review screen. Whenever back
    // lands on review, clear any session — back should show the LANDING screen.
    if (state.wordReview) {
      state.wordReview = null;
      refreshReviewBadge();
    }

    // Checkpoint sessions aren't part of the nav snapshot's session data. The
    // snapshot restores `checkpoint`/`checkpointAct` (they're in NAV_FIELDS), so
    // after applying it we just clear any live session objects that no longer
    // match the restored screen — back should show the hub/activity fresh.
    if (!state.checkpointAct) {
      state.checkpointQuiz = null;
    }

    // A quiz in progress is likewise not a nav screen. If back has moved us out
    // of the in-topic view, discard any running quiz.
    if (state.quiz && (state.topicsView || state.nav !== 'topics')) {
      state.quiz = null;
    }

    render();
  });
})();
