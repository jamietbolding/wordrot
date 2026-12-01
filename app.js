(() => {
  'use strict';

  const D = window.WORDROT_DATA;
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');

  /* ---------- utilities ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem('wordrot:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('wordrot:' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };

  const AGE_WORDS = D.age.flatMap((lvl, i) => lvl.map(s => {
    const [word, pos, meaning] = s.split('|');
    return { word, pos, meaning, level: i + 1 };
  }));
  const REAL = D.realWords.map(s => { const [w, def] = s.split('|'); return { w, def, real: true }; });
  const FAKE = D.fakeWords.map(w => ({ w, real: false }));
  const UPGRADE = D.upgrade.map(s => { const [from, to] = s.split('|'); return { from, to }; });
  const parseSpell = s => { const [word, hint, alts] = s.split('|'); return { word, hint, ok: [word, ...(alts ? alts.split(',') : [])] }; };

  /* ---------- screen plumbing ---------- */
  let teardown = [];
  function mount(html, cls = '') {
    teardown.forEach(f => f());
    teardown = [];
    app.className = 'phone ' + cls;
    app.innerHTML = html;
    window.scrollTo(0, 0);
    app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => routes[b.dataset.go]()));
    app.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
  }
  const $ = sel => app.querySelector(sel);
  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    teardown.push(() => clearTimeout(id));
  }
  function onKey(fn) {
    document.addEventListener('keydown', fn);
    teardown.push(() => document.removeEventListener('keydown', fn));
  }
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function startTimer(total, onDone) {
    let remaining = total * 1000, last = performance.now(), paused = false, done = false;
    const hud = $('.hud'), bar = $('#tbar'), secs = $('#secs');
    const id = setInterval(() => {
      const now = performance.now();
      if (!paused) remaining -= now - last;
      last = now;
      const left = Math.max(0, remaining / 1000);
      bar.style.transform = `scaleX(${left / total})`;
      secs.textContent = Math.ceil(left);
      hud.classList.toggle('low', left <= 10);
      if (remaining <= 0 && !done) { done = true; clearInterval(id); onDone(); }
    }, 100);
    teardown.push(() => clearInterval(id));
    return {
      pause() { paused = true; },
      resume() { paused = false; last = performance.now(); },
      get elapsed() { return total - remaining / 1000; }
    };
  }
  const hud = total => `
    <header class="hud">
      <button class="icon-btn" data-go="home" aria-label="Quit game">✕</button>
      <div class="timebar"><i id="tbar"></i></div>
      <span class="secs" id="secs" aria-label="Seconds left">${total}</span>
    </header>`;

  /* Renders a prompt + answer buttons. Calls cb(ok) once, after locking. */
  function ask(stage, promptHtml, opts, cb, cls = '') {
    stage.innerHTML = `<div class="prompt">${promptHtml}</div><div class="opts ${cls}">${opts.map((o, i) =>
      `<button class="opt"><kbd>${i + 1}</kbd><span>${esc(o.label)}</span></button>`).join('')}</div>`;
    const box = stage.querySelector('.opts');
    const btns = [...box.children];
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (box.classList.contains('locked')) return;
      box.classList.add('locked');
      const ok = !!opts[i].ok;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) btns[opts.findIndex(o => o.ok)].classList.add('right');
      cb(ok);
    }));
  }
  function numberKeys() {
    onKey(e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = parseInt(e.key, 10);
      const btn = n && app.querySelectorAll('.opts:not(.locked) .opt')[n - 1];
      if (btn) btn.click();
    });
  }

  function countUp(el, to, suffix = '') {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.firstChild.textContent = to; return; }
    const steps = 28;
    let i = 0;
    const id = setInterval(() => {
      i++;
      const t = 1 - Math.pow(1 - i / steps, 3);
      el.firstChild.textContent = Math.round(to * t);
      if (i >= steps) clearInterval(id);
    }, 30);
    teardown.push(() => clearInterval(id));
  }

  /* ---------- speech ---------- */
  const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  function speak(text, rate = 0.85) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = /^en/i.test(navigator.language || '') ? navigator.language : 'en-US';
    u.rate = rate;
    speechSynthesis.speak(u);
  }
  const ICON_SOUND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const sayBtn = word => canSpeak ? `<button class="say" data-say="${esc(word)}" aria-label="Hear ${esc(word)}">${ICON_SOUND}</button>` : '';

  /* ---------- streak ---------- */
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const yesterdayKey = () => { const y = new Date(); y.setDate(y.getDate() - 1); return dayKey(y); };
  function bumpStreak() {
    const s = store.get('streak', { n: 0, day: null });
    if (s.day === dayKey()) return;
    s.n = s.day === yesterdayKey() ? s.n + 1 : 1;
    s.day = dayKey();
    store.set('streak', s);
  }
  function currentStreak() {
    const s = store.get('streak', { n: 0, day: null });
    return s.day === dayKey() || s.day === yesterdayKey() ? s.n : 0;
  }

  /* ---------- sharing ---------- */
  function wrapText(x, text, left, top, maxW, lh) {
    let line = '', y = top;
    for (const word of text.split(' ')) {
      const test = line ? line + ' ' + word : word;
      if (x.measureText(test).width > maxW && line) { x.fillText(line, left, y); line = word; y += lh; }
      else line = test;
    }
    x.fillText(line, left, y);
    return y;
  }
  async function makeCard(c) {
    const W = 1080, H = 1350;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    try {
      await Promise.all([
        document.fonts.load('800 100px "Bricolage Grotesque"'),
        document.fonts.load('600 100px "Bricolage Grotesque"'),
        document.fonts.load('400 100px "Instrument Serif"')
      ]);
    } catch { /* fall back to system fonts */ }
    const sans = '"Bricolage Grotesque", system-ui, sans-serif';
    const serif = '"Instrument Serif", Georgia, serif';
    const accent = c.kind === 'rot' ? '#b98cff' : '#c8ff2e';
    x.fillStyle = '#0c0d0a';
    x.fillRect(0, 0, W, H);
    const g = x.createRadialGradient(W * .6, H * .4, 40, W * .6, H * .4, 760);
    g.addColorStop(0, c.kind === 'rot' ? 'rgba(185,140,255,.22)' : 'rgba(200,255,46,.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);

    x.textBaseline = 'alphabetic';
    x.font = `800 60px ${sans}`;
    x.fillStyle = '#f3f0e4';
    x.fillText('Word', 80, 140);
    const lw = x.measureText('Word').width;
    x.font = `italic 400 70px ${serif}`;
    x.fillStyle = accent;
    x.fillText('Rot', 80 + lw + 2, 140);

    x.font = `600 38px ${sans}`;
    x.fillStyle = '#a3a591';
    x.fillText(c.eyebrow, 84, 330);

    x.font = `800 470px ${sans}`;
    x.fillStyle = accent;
    x.fillText(c.big, 62, 740);

    x.font = `400 92px ${serif}`;
    x.fillStyle = '#f3f0e4';
    wrapText(x, c.line, 80, 900, W - 160, 100);

    x.font = `600 40px ${sans}`;
    x.fillStyle = '#a3a591';
    x.fillText(c.footer, 80, H - 90);
    return new Promise(res => cv.toBlob(res, 'image/png'));
  }
  const shareLink = () => /^https:/.test(location.href) ? ' ' + location.origin + location.pathname : '';
  async function shareResult(text, card) {
    const full = text + shareLink();
    try {
      const blob = await makeCard(card);
      const file = new File([blob], 'wordrot.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ text: full, files: [file] });
        return;
      }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    if (navigator.share) {
      try { await navigator.share({ text: full }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(full); toast('Copied. Paste it anywhere.'); }
    catch { toast('Couldn\'t copy. Try Save image.'); }
  }
  async function saveCard(card) {
    const blob = await makeCard(card);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `wordrot-${card.kind}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Image saved');
  }
  function bindShare(text, card) {
    $('#share').addEventListener('click', () => shareResult(text, card));
    $('#save').addEventListener('click', () => saveCard(card));
  }
  const reviewBlock = (title, items) => items.length ? `
    <details class="review">
      <summary>${title} (${items.length})</summary>
      <ul>${items.map(it => `<li><div><b>${esc(it.term)}</b>${esc(it.fix)}</div>${it.say ? sayBtn(it.say) : ''}</li>`).join('')}</ul>
    </details>` : '';

  /* ================= HOME ================= */
  function home() {
    const age = store.get('age:last', null);
    const rot = store.get('rot:last', null);
    const streak = currentStreak();
    const heardBest = store.get('heard:best', 0), oddBest = store.get('odd:best', 0);
    mount(`
      <header class="top">
        <div class="logo">Word<span>Rot</span></div>
        <div class="streak ${streak ? 'on' : ''}">${streak ? `🔥 ${streak}-day streak` : 'No streak yet'}</div>
      </header>
      <p class="tag">Brain training for the written and spoken word.</p>

      <button class="card hero" data-go="age">
        <span class="chip">90 seconds</span>
        <h2>Word Age</h2>
        <p>How old is your vocabulary, really?</p>
        <div class="quote">${age
          ? `Last time: you’re <b>${age.real}</b> with the vocabulary of a <b>${age.vocab}</b>-year-old.`
          : `“I’m <b>24</b> with the vocabulary of a <b>61</b>-year-old.”`}</div>
        <span class="cta"><span>${age ? 'Retake the test' : 'Find my Word Age'}</span><span>→</span></span>
      </button>

      <button class="card rotcard" data-go="rot">
        <span class="chip">120 seconds</span>
        <h2>Rot Score</h2>
        <p>You start 100% rotted. Three rounds to save your brain.</p>
        ${rot ? `<div class="last">Last score: ${rot.rot}% · ${esc(rot.tier)}</div>` : ''}
        <span class="cta"><span>How cooked am I?</span><span>→</span></span>
      </button>

      <h3 class="sec">Warm-ups</h3>
      <div class="grid2">
        <button class="card mini" data-go="heard">
          <span class="chip">Spoken · 90s</span>
          <h3>Heard It</h3>
          <p>Listen to a word, then spell it.</p>
          ${heardBest ? `<span class="best">Best: ${heardBest}</span>` : ''}
        </button>
        <button class="card mini" data-go="odd">
          <span class="chip">Written · 60s</span>
          <h3>Odd One Out</h3>
          <p>Three synonyms, one imposter.</p>
          ${oddBest ? `<span class="best">Best: ${oddBest}</span>` : ''}
        </button>
      </div>
      <p class="fine">Made for fun, not a clinical assessment.<br>Your age and scores never leave this device.</p>
    `, 'home');
  }

  /* ================= WORD AGE ================= */
  function ageIntro() {
    const saved = store.get('age', '');
    mount(`
      <button class="back" data-go="home">← Back</button>
      <div class="intro">
        <p class="eyebrow">Word Age · 90 seconds</p>
        <h1>How <em>old</em> is your vocabulary?</h1>
        <p class="lede">Pick the right meaning for as many words as you can. The words get harder as you get them right.</p>
        <ul class="steps">
          <li><i>1</i><span><b>One word, four meanings.</b> Tap the one that fits.</span></li>
          <li><i>2</i><span><b>It adapts to you.</b> Right answers bring tougher words.</span></li>
          <li><i>3</i><span><b>Get your number.</b> Your vocabulary age, next to your real one.</span></li>
        </ul>
        <div class="bottom">
          <div class="agebox">
            <label for="age">Your real age<small>Only used for the comparison</small></label>
            <input id="age" type="number" inputmode="numeric" min="5" max="110" placeholder="24" value="${esc(saved)}">
          </div>
          <button class="btn primary" id="go" disabled>Start the clock</button>
        </div>
      </div>
    `, 'age');
    const input = $('#age'), go = $('#go');
    const valid = () => { const n = Number(input.value); return Number.isInteger(n) && n >= 5 && n <= 110; };
    const sync = () => { go.disabled = !valid(); };
    input.addEventListener('input', sync);
    sync();
    const start = () => { if (!valid()) return; store.set('age', Number(input.value)); agePlay(Number(input.value)); };
    go.addEventListener('click', start);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') start(); });
  }

  function makeAgeQuestion(level, used) {
    let pool = [];
    for (let d = 0; d < 10 && !pool.length; d++) {
      pool = AGE_WORDS.filter(w => !used.has(w.word) && Math.abs(w.level - level) === d);
    }
    if (!pool.length) { used.clear(); pool = AGE_WORDS.filter(w => w.level === level); }
    const q = pick(pool);
    used.add(q.word);
    let decoys = [];
    for (let d = 1; decoys.length < 3; d++) {
      decoys = AGE_WORDS.filter(w => w.word !== q.word && w.pos === q.pos && Math.abs(w.level - q.level) <= d);
    }
    const opts = shuffle([{ label: q.meaning, ok: true }, ...shuffle(decoys).slice(0, 3).map(w => ({ label: w.meaning }))]);
    return { q, opts };
  }

  // Ability (1–10 scale, can overshoot to 11) → age. Vocabulary keeps growing into later life,
  // so higher ability maps to an older "vocabulary age".
  const AGE_CURVE = [[0.5, 5], [1, 7], [2, 10], [3, 13], [4, 17], [5, 22], [6, 29], [7, 38], [8, 49], [9, 62], [10, 76], [11, 91]];
  function abilityToAge(theta) {
    for (let i = 1; i < AGE_CURVE.length; i++) {
      const [x0, y0] = AGE_CURVE[i - 1], [x1, y1] = AGE_CURVE[i];
      if (theta <= x1) return Math.round(y0 + (y1 - y0) * (theta - x0) / (x1 - x0));
    }
    return 91;
  }

  function agePlay(realAge) {
    let theta = 4, k = 1.6, answered = 0, correct = 0, toughest = null;
    const used = new Set(), missed = [];
    mount(`${hud(90)}<section class="stage" id="stage"></section>`, 'age');
    const stage = $('#stage');
    numberKeys();
    startTimer(90, finish);

    function next() {
      const level = clamp(Math.round(theta + (Math.random() - 0.5) * 0.8), 1, 10);
      const { q, opts } = makeAgeQuestion(level, used);
      ask(stage, `<p class="q-label">What does this mean?</p><h2 class="word">${esc(q.word)}</h2><p class="pos">${q.pos}</p>`, opts, ok => {
        // Elo-style update with a 25% guessing floor.
        const p = 0.25 + 0.75 / (1 + Math.exp(-(theta - q.level) * 1.1));
        answered++;
        if (ok) {
          theta += k * (1 - p);
          correct++;
          if (!toughest || q.level > toughest.level) toughest = q;
        } else {
          theta -= k * p;
          missed.push(q);
        }
        k = Math.max(0.6, k * 0.93);
        theta = clamp(theta, 0.5, 11);
        later(next, ok ? 380 : 1100);
      });
    }
    function finish() {
      if (!answered) return ageResult({ realAge, vocab: null });
      bumpStreak();
      const vocab = abilityToAge(theta);
      store.set('age:last', { real: realAge, vocab });
      ageResult({ realAge, vocab, answered, correct, toughest, missed });
    }
    next();
  }

  function ageVerdict(diff) {
    if (diff >= 25) return 'An ancient soul. You have clearly read things that weren’t assigned.';
    if (diff >= 10) return 'Wise beyond your years. Your group chat doesn’t deserve you.';
    if (diff >= 3) return 'A little ahead of your birthday. Quietly impressive.';
    if (diff > -3) return 'Exactly on schedule. Suspiciously on schedule.';
    if (diff > -12) return 'A few years behind your birthday. Nothing a book or two won’t fix.';
    return 'Your vocabulary is ageing in reverse. The rot has been busy.';
  }

  function ageResult(r) {
    if (r.vocab == null) {
      mount(`
        <div class="intro">
          <p class="eyebrow">Word Age</p>
          <h1>No answers, <em>no age.</em></h1>
          <p class="lede">The clock ran out before you answered anything. Give it another go.</p>
          <div class="bottom">
            <button class="btn primary" data-go="age">Try again</button>
            <button class="btn ghost" data-go="home">Home</button>
          </div>
        </div>`, 'age');
      return;
    }
    const line = `I’m ${r.realAge} with the vocabulary of a ${r.vocab}-year-old.`;
    const card = { kind: 'age', eyebrow: 'MY WORD AGE', big: String(r.vocab), line, footer: 'What’s yours? Play WordRot.' };
    mount(`
      <div class="result">
        <p class="eyebrow">Your Word Age</p>
        <div class="bignum" id="big" aria-label="${r.vocab}"><span>0</span></div>
        <p class="headline">I’m <b>${r.realAge}</b> with the vocabulary of a <b>${r.vocab}</b>-year-old.</p>
        <p class="verdict">${ageVerdict(r.vocab - r.realAge)}</p>
        <div class="stats two">
          <div class="stat"><b>${r.correct}/${r.answered}</b><span>Correct</span></div>
          <div class="stat"><b>${Math.round(100 * r.correct / r.answered)}%</b><span>Accuracy</span></div>
          <div class="stat wide"><b class="w">${r.toughest ? esc(r.toughest.word) : '—'}</b><span>Toughest word you knew</span></div>
        </div>
        <div class="stack">
          <button class="btn primary" id="share">Share my Word Age</button>
          <div class="row">
            <button class="btn ghost" id="save">Save image</button>
            <button class="btn ghost" data-go="age">Retake</button>
          </div>
        </div>
        ${reviewBlock('Words you missed', r.missed.map(q => ({ term: q.word, fix: q.meaning, say: q.word })))}
        <button class="promo" data-go="rot"><span>Now find out how cooked you are<small>Rot Score · 120 seconds</small></span><span class="arrow">→</span></button>
        <button class="btn ghost" data-go="home">Home</button>
      </div>`, 'age');
    countUp($('#big'), r.vocab);
    bindShare(`${line} What’s your Word Age? 🧠 WordRot`, card);
  }

  /* ================= ROT SCORE ================= */
  const ROUNDS = [
    { key: 'detox', name: 'Detox', brief: 'Swap the slang for a proper word.' },
    { key: 'real', name: 'Real or Rot', brief: 'Genuine dictionary word, or made-up nonsense?' },
    { key: 'upgrade', name: 'Upgrade', brief: 'Replace the lazy phrase with one sharp word.' }
  ];
  const ROUND_SECS = 40;

  function rotIntro() {
    mount(`
      <button class="back" data-go="home">← Back</button>
      <div class="intro">
        <p class="eyebrow">Rot Score · 120 seconds</p>
        <h1>How <em>cooked</em> is your brain?</h1>
        <p class="lede">You start at 100% rot. Every right answer scrubs some off. Every wrong one grows it back.</p>
        <ul class="steps">
          ${ROUNDS.map((r, i) => `<li><i>${i + 1}</i><span><b>${r.name}.</b> ${r.brief}</span></li>`).join('')}
        </ul>
        <div class="bottom">
          <button class="btn primary" id="go">Start de-rotting</button>
        </div>
      </div>`, 'rot');
    $('#go').addEventListener('click', rotPlay);
  }

  function rotTier(rot) {
    if (rot <= 10) return ['Certified Unrotted', 'Your brain is a first edition, kept behind glass.'];
    if (rot <= 30) return ['Lightly Toasted', 'A little screen-singed, but still fully literate.'];
    if (rot <= 50) return ['Medium Rot', 'You read books. You also watch them summarised in 40 seconds.'];
    if (rot <= 70) return ['Chronically Online', 'Your inner monologue has a comment section.'];
    if (rot <= 90) return ['Deep Fried', 'There are words in there somewhere, under the crust.'];
    return ['Fully Cooked', 'No thoughts. Just vibes.'];
  }

  function rotPlay() {
    let rot = 100, streak = 0, roundIdx = -1;
    const tally = ROUNDS.map(() => ({ right: 0, total: 0 }));
    const missed = [];
    const decks = {
      detox: shuffle(D.detox),
      real: shuffle([...shuffle(REAL).slice(0, 16), ...shuffle(FAKE).slice(0, 16)]),
      upgrade: shuffle(UPGRADE)
    };
    const cursor = { detox: 0, real: 0, upgrade: 0 };
    const draw = key => decks[key][cursor[key]++ % decks[key].length];

    mount(`
      ${hud(120)}
      <div class="rotmeter">
        <div class="rot-top"><span>Brain rot</span><b id="rotnum">100%</b></div>
        <div class="rotbar"><i id="rotfill"></i></div>
      </div>
      <section class="stage" id="stage"></section>`, 'rot');
    const stage = $('#stage'), num = $('#rotnum'), fill = $('#rotfill');
    numberKeys();
    const timer = startTimer(120, finish);
    timer.pause();

    function setRot(v, dir) {
      rot = clamp(v, 0, 100);
      num.textContent = Math.round(rot) + '%';
      fill.style.width = rot + '%';
      num.className = dir;
      later(() => { num.className = ''; }, 350);
    }

    function build(key) {
      if (key === 'detox') {
        const it = draw('detox');
        const slang = it.s.match(/\{(.+?)\}/)[1];
        const html = esc(it.s).replace(/\{(.+?)\}/, '<mark>$1</mark>');
        return {
          prompt: `<p class="q-label">Swap the slang</p><p class="sentence">${html}</p>`,
          opts: shuffle([{ label: it.a, ok: true }, ...it.d.map(label => ({ label }))]),
          cls: '',
          miss: { term: slang.toLowerCase(), fix: '→ ' + it.a }
        };
      }
      if (key === 'real') {
        const it = draw('real');
        return {
          prompt: `<p class="q-label">Real word or pure rot?</p><h2 class="word">${esc(it.w)}</h2>`,
          opts: [{ label: 'Real word', ok: it.real }, { label: 'Pure rot', ok: !it.real }],
          cls: 'two',
          miss: { term: it.w, fix: it.real ? 'Real: ' + it.def : 'Made up. Not a word.', say: it.real ? it.w : null }
        };
      }
      const it = draw('upgrade');
      const decoys = shuffle(UPGRADE.filter(u => u.to !== it.to)).slice(0, 2);
      return {
        prompt: `<p class="q-label">Say it in one word</p><p class="lazy"><s>very</s> ${esc(it.from)}</p>`,
        opts: shuffle([{ label: it.to, ok: true }, ...decoys.map(u => ({ label: u.to }))]),
        cls: '',
        miss: { term: 'very ' + it.from, fix: '→ ' + it.to, say: it.to }
      };
    }

    function next() {
      const idx = Math.min(ROUNDS.length - 1, Math.floor(timer.elapsed / ROUND_SECS));
      if (idx !== roundIdx) {
        roundIdx = idx;
        timer.pause();
        stage.innerHTML = `<div class="roundcard"><p class="eyebrow">Round ${idx + 1} of ${ROUNDS.length}</p><h2>${ROUNDS[idx].name}</h2><p>${ROUNDS[idx].brief}</p></div>`;
        later(() => { timer.resume(); question(); }, 1700);
        return;
      }
      question();
    }
    function question() {
      const q = build(ROUNDS[roundIdx].key);
      const t = tally[roundIdx];
      ask(stage, q.prompt, q.opts, ok => {
        t.total++;
        if (ok) {
          t.right++;
          setRot(rot - (2.4 + Math.min(streak, 5) * 0.2), 'down');
          streak++;
        } else {
          streak = 0;
          missed.push(q.miss);
          setRot(rot + 3, 'up');
        }
        later(next, ok ? 320 : 950);
      }, q.cls);
    }
    function finish() {
      const score = Math.round(rot);
      const [tier] = rotTier(score);
      const answered = tally.reduce((n, t) => n + t.total, 0);
      if (answered) {
        bumpStreak();
        store.set('rot:last', { rot: score, tier });
        store.set('rot:best', Math.min(score, store.get('rot:best', 100)));
      }
      rotResult({ rot: score, tally, missed });
    }
    next();
  }

  function rotResult(r) {
    const [tier, quip] = rotTier(r.rot);
    const line = `My brain is ${r.rot}% rotted. ${tier}.`;
    const card = { kind: 'rot', eyebrow: 'MY ROT SCORE', big: r.rot + '%', line: `${tier}. ${quip}`, footer: 'How cooked are you? Play WordRot.' };
    mount(`
      <div class="result">
        <p class="eyebrow">Your Rot Score</p>
        <div class="bignum" id="big" aria-label="${r.rot} percent"><span>0</span><sup>%</sup></div>
        <p class="tier">${tier}</p>
        <p class="verdict">${quip}</p>
        <div class="stats">
          ${ROUNDS.map((rd, i) => `<div class="stat"><b>${r.tally[i].right}/${r.tally[i].total}</b><span>${rd.name}</span></div>`).join('')}
        </div>
        <div class="stack">
          <button class="btn primary" id="share">Share my Rot Score</button>
          <div class="row">
            <button class="btn ghost" id="save">Save image</button>
            <button class="btn ghost" data-go="rot">Play again</button>
          </div>
        </div>
        ${reviewBlock('What tripped you up', r.missed)}
        <button class="promo" data-go="age"><span>How old is your vocabulary?<small>Word Age · 90 seconds</small></span><span class="arrow">→</span></button>
        <button class="btn ghost" data-go="home">Home</button>
      </div>`, 'rot');
    countUp($('#big'), r.rot);
    bindShare(`${line} How cooked are you? 🧠 WordRot`, card);
  }

  /* ================= WARM-UPS ================= */
  function miniIntro({ key, eyebrow, title, lede, steps, cta, start, blocked }) {
    mount(`
      <button class="back" data-go="home">← Back</button>
      <div class="intro">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        <p class="lede">${lede}</p>
        <ul class="steps">${steps.map((s, i) => `<li><i>${i + 1}</i><span>${s}</span></li>`).join('')}</ul>
        <div class="bottom">
          ${blocked ? `<p class="verdict">${blocked}</p>` : ''}
          <button class="btn primary" id="go" ${blocked ? 'disabled' : ''}>${cta}</button>
        </div>
      </div>`, key);
    $('#go').addEventListener('click', start);
  }
  function miniResult({ key, eyebrow, score, label, missedTitle, missed }) {
    const prev = store.get(key + ':best', 0);
    const best = Math.max(prev, score);
    if (score) bumpStreak();
    store.set(key + ':best', best);
    mount(`
      <div class="result">
        <p class="eyebrow">${eyebrow}</p>
        <div class="bignum" id="big" aria-label="${score}"><span>0</span></div>
        <p class="tier">${label}</p>
        <p class="verdict">${score > prev && score ? 'New personal best.' : `Your best: ${best}.`}</p>
        <div class="stack">
          <button class="btn primary" data-go="${key}">Play again</button>
          <button class="btn ghost" data-go="home">Home</button>
        </div>
        ${reviewBlock(missedTitle, missed)}
      </div>`, key);
    countUp($('#big'), score);
  }

  /* ----- Heard It ----- */
  function heardIntro() {
    miniIntro({
      key: 'heard', eyebrow: 'Heard It · 90 seconds', title: 'Hear it. <em>Spell it.</em>',
      lede: 'We say a word out loud. You type it. Turn your sound on.',
      steps: ['<b>Listen.</b> Tap the speaker to hear it again.', '<b>Spell.</b> A short hint tells you which word we mean.', '<b>Keep going.</b> The words get nastier.'],
      cta: 'Start listening', start: heardPlay,
      blocked: canSpeak ? '' : 'This browser can’t speak words aloud, so Heard It isn’t available here.'
    });
  }
  function heardPlay() {
    const queue = [...shuffle(D.spell.easy).slice(0, 4), ...shuffle(D.spell.mid).slice(0, 5), ...shuffle(D.spell.hard)].map(parseSpell);
    let i = 0, score = 0, busy = false;
    const missed = [];
    mount(`
      ${hud(90)}
      <section class="stage">
        <div class="prompt center">
          <p class="q-label">Listen, then spell it</p>
          <button class="speaker" id="say" aria-label="Hear the word again">${ICON_SOUND}</button>
          <p class="hint" id="hint"></p>
        </div>
        <form class="spell" id="form" autocomplete="off">
          <input id="inp" type="text" aria-label="Type the word you heard" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="type it here">
          <p class="note" id="note"></p>
          <div class="row">
            <button type="button" class="btn ghost" id="skip">Skip</button>
            <button class="btn primary">Check</button>
          </div>
        </form>
      </section>`, 'heard');
    const inp = $('#inp'), note = $('#note'), hint = $('#hint');
    teardown.push(() => canSpeak && speechSynthesis.cancel());
    startTimer(90, finish);

    function show() {
      if (i >= queue.length) return finish();
      busy = false;
      inp.value = '';
      inp.className = '';
      note.textContent = '';
      hint.textContent = queue[i].hint;
      inp.focus();
      speak(queue[i].word);
    }
    function settle(ok) {
      if (busy) return;
      busy = true;
      const w = queue[i++];
      if (ok) { score++; inp.className = 'right'; }
      else { missed.push({ term: w.word, fix: w.hint, say: w.word }); inp.className = 'wrong'; note.textContent = 'It’s spelled “' + w.word + '”'; }
      later(show, ok ? 500 : 1600);
    }
    $('#say').addEventListener('click', () => { speak(queue[i].word, 0.7); inp.focus(); });
    $('#skip').addEventListener('click', () => settle(false));
    $('#form').addEventListener('submit', e => {
      e.preventDefault();
      const guess = inp.value.trim().toLowerCase();
      if (!guess) return;
      settle(queue[i].ok.includes(guess));
    });
    function finish() {
      miniResult({
        key: 'heard', eyebrow: 'Heard It', score,
        label: score === 1 ? 'word spelled' : 'words spelled',
        missedTitle: 'Words to practise', missed
      });
    }
    show();
  }

  /* ----- Odd One Out ----- */
  function oddIntro() {
    miniIntro({
      key: 'odd', eyebrow: 'Odd One Out · 60 seconds', title: 'Spot the <em>imposter.</em>',
      lede: 'Four words. Three mean roughly the same thing. One doesn’t belong.',
      steps: ['<b>Read all four.</b>', '<b>Tap the one that doesn’t fit.</b>', '<b>Go fast.</b> You have a minute.'],
      cta: 'Start', start: oddPlay
    });
  }
  function oddPlay() {
    let score = 0;
    const missed = [];
    mount(`${hud(60)}<section class="stage" id="stage"></section>`, 'odd');
    const stage = $('#stage');
    numberKeys();
    startTimer(60, () => miniResult({
      key: 'odd', eyebrow: 'Odd One Out', score,
      label: score === 1 ? 'imposter caught' : 'imposters caught',
      missedTitle: 'Imposters you missed', missed
    }));
    let lastTheme = null;
    function next() {
      const a = pick(D.synonyms.filter(s => s.theme !== lastTheme));
      const b = pick(D.synonyms.filter(s => s !== a));
      lastTheme = a.theme;
      const odd = pick(b.words);
      const opts = shuffle([...shuffle(a.words).slice(0, 3).map(label => ({ label })), { label: odd, ok: true }]);
      ask(stage, `<p class="q-label">Which one doesn’t belong?</p><p class="note" id="why" style="text-align:left"></p>`, opts, ok => {
        if (ok) score++;
        else {
          missed.push({ term: odd, fix: `means “${b.theme}”; the others mean “${a.theme}”`, say: odd });
          stage.querySelector('#why').textContent = `The other three mean “${a.theme}”.`;
        }
        later(next, ok ? 350 : 1500);
      }, 'grid');
    }
    next();
  }

  const routes = { home, age: ageIntro, rot: rotIntro, heard: heardIntro, odd: oddIntro };
  home();
})();
