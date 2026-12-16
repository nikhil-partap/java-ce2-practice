// Java practice app. topics/mcq.js fills window.MCQ; topics/steps.js (built by tools/build.js) fills STAGES, STEPS and HARNESS.
(function () {
  var BASE = 'java-practice-v1', USERS = [], ROUND = 5, GOAL = 10;
  var app = document.getElementById('app');
  var USER = null, S = { q: {}, days: {} };
  var onKey = null, goBack = null;   // goBack: where Escape leads from the current screen

  // The PIN, the profile names and the theme are shared with the DBMS site (same address, same storage): whoever is signed in
  // there is signed in here. Progress and drafts have their own names.
  // Each profile has its own saved progress in this browser. The profile names come from the server once the PIN is accepted.
  try { USERS = JSON.parse(localStorage.getItem('dbms-users')) || []; USER = localStorage.getItem('dbms-user') || null; } catch (e) {}
  function read(u) { try { return JSON.parse(localStorage.getItem(BASE + '-' + u)) || { q: {}, days: {} }; } catch (e) { return { q: {}, days: {} }; } }
  function load() { return read(USER); }
  function saveLocal() { try { localStorage.setItem(BASE + '-' + USER, JSON.stringify(S)); } catch (e) {} }
  function save() { saveLocal(); push(); }
  function setUser(u) { USER = u; try { localStorage.setItem('dbms-user', u); } catch (e) {} S = load(); synced = false; home(); pull(); }

  // Online sync (Supabase). Progress is always saved in this browser first, then copied to the server.
  // SB_KEY is the project's public (publishable/anon) key; it is safe to ship in the page.
  var SB_URL = 'https://ufrffnvybzvdxtlmhxbx.supabase.co', SB_KEY = 'sb_publishable_91wbGCc3cmXXRafDWPSLfA_Fsiz04ST';
  // Only the hosted site (served over https) syncs and asks for the PIN. A local copy, whether on a local server
  // (http) or opened straight from the file system (file:), has no PIN and keeps progress in the browser only.
  var SYNC = !!SB_KEY && location.protocol === 'https:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  try { if (localStorage.getItem('dbms-sync-local') === '1') SYNC = true; } catch (e) {}   // opt-in, for testing the PIN screen locally
  var synced = false, syncMsg = SYNC ? 'Connecting...' : 'Saved on this device only', pushT = null, atHome = false;
  function setMsg(m) { syncMsg = m; var el = document.getElementById('sync'); if (el) el.textContent = m; }
  function sb(path, opt) {
    opt = opt || {};
    opt.headers = Object.assign({ apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, opt.headers || {});
    return fetch(SB_URL + '/rest/v1/' + path, opt).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (t) { return t ? JSON.parse(t) : null; });
  }
  // Combine two copies of progress without losing anything: the copy with more attempts wins per question.
  function merge(a, b) {
    var out = { q: {}, days: {} }, k;
    [a, b].forEach(function (s) {
      if (!s) return;
      for (k in (s.q || {})) { var x = s.q[k], y = out.q[k]; if (!y || x.n > y.n || (x.n === y.n && x.ok && !y.ok)) out.q[k] = x; }
      for (k in (s.days || {})) out.days[k] = Math.max(out.days[k] || 0, s.days[k]);
    });
    return out;
  }
  // One shared PIN locks the whole site. The server checks it and only then hands out the profile
  // names and their progress, so the page and the repo contain no names. The PIN is kept in this browser after the first entry.
  function getPin() { try { return localStorage.getItem('dbms-gate') || ''; } catch (e) { return ''; } }
  function rpc(fn, body, opt) { return sb('rpc/' + fn, Object.assign({ method: 'POST', body: JSON.stringify(body) }, opt || {})); }
  function gotUsers(users) {   // remember the names so the chooser also works offline
    USERS = Object.keys(users).sort();
    try { localStorage.setItem('dbms-users', JSON.stringify(USERS)); } catch (e) {}
  }
  function pull() {
    if (!SYNC || !USER) return;
    var u = USER; setMsg('Syncing...');
    rpc('java_open', { p_pin: getPin() }).then(function (r) {
      if (r.status !== 'ok') { try { localStorage.removeItem('dbms-gate'); } catch (e) {} return gate('The PIN saved on this device no longer works. Enter it again.'); }
      gotUsers(r.users);
      if (USER !== u) return;
      if (r.users[u]) { S = merge(S, r.users[u]); saveLocal(); }
      synced = true; push();
      if (atHome) home();
    }).catch(function () { setMsg('Offline. Saved on this device, will sync later.'); });
  }
  function push() {
    if (!SYNC || !USER) return;
    if (!synced) return pull();   // never upload before merging with what the server has
    clearTimeout(pushT);
    var u = USER, body = { p_pin: getPin(), p_user: u, p_data: S };
    pushT = setTimeout(function () {
      rpc('java_put', body, { keepalive: true })
        .then(function (r) { if (USER === u) setMsg(r.status === 'ok' ? 'Saved online' : 'Not saved online. Saved on this device.'); })
        .catch(function () { setMsg('Offline. Saved on this device, will sync later.'); });
    }, 600);
  }
  // The PIN screen. If no PIN has been set yet, the first one entered becomes the PIN.
  function gate(note) {
    onKey = null; atHome = false; goBack = null;
    var msg = h('p', { class: 'status' + (note ? ' bad' : ''), role: 'status' }, note || '');
    function say(t, bad) { msg.textContent = t; msg.className = 'status' + (bad ? ' bad' : ''); }
    var pin = h('input', { type: 'password', class: 'pin', autocomplete: 'off', maxlength: '64', 'aria-label': 'PIN', placeholder: 'PIN' });
    var go = h('button', { class: 'btn primary', type: 'submit' }, 'Open');
    show(top('w-narrow'), h('main', { class: 'sheet narrow' }, paperHead(),
      h('h2', { class: 'sub-h' }, 'Enter the PIN'),
      h('form', { class: 'pinform', onsubmit: function (e) {
        e.preventDefault();
        if (pin.value.length < 4) return say('The PIN has at least 4 characters.', true);
        go.disabled = true; say('Checking...');
        rpc('java_open', { p_pin: pin.value }).then(function (r) {
          go.disabled = false;
          if (r.status !== 'ok') return say('Wrong PIN. After 5 wrong tries the site stays locked for 10 minutes.', true);
          try { localStorage.setItem('dbms-gate', pin.value); } catch (e2) {}
          gotUsers(r.users);
          if (USER && USERS.indexOf(USER) >= 0) { S = merge(load(), r.users[USER]); saveLocal(); synced = true; home(); push(); }
          else { USER = null; chooseUser(); }
        }).catch(function () { go.disabled = false; say('Cannot reach the server. Check your connection and try again.', true); });
      } }, pin, h('div', { class: 'acts' }, go)),
      msg));
    pin.focus();
  }

  // Backup code: lets you move progress to another browser or device.
  function backup() {
    var code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    var done = function () { alert('Backup code for ' + USER + ' copied. Paste it somewhere safe (notes, WhatsApp to yourself).'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { prompt('Copy this backup code:', code); });
    else prompt('Copy this backup code:', code);
  }
  function restore() {
    var code = prompt('Paste the backup code for ' + USER + '. It is merged into the current progress of ' + USER + '; nothing is lost.');
    if (!code) return;
    try {
      var d = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      if (!d || typeof d.q !== 'object' || typeof d.days !== 'object') throw 0;
      S = merge(S, d); save(); home();
    } catch (e) { alert('That code is not valid. Nothing was changed.'); }
  }
  function dayKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function todayCount() { return S.days[dayKey(new Date())] || 0; }
  function streak() {
    var d = new Date(), n = 0;
    if (!S.days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (S.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  // ---- Building blocks ----
  function h(tag, attrs) {
    var el = document.createElement(tag), i, k;
    attrs = attrs || {};
    for (k in attrs) {
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    }
    return el;
  }
  function frag(list) { var f = document.createDocumentFragment(); list.forEach(function (el) { if (el) f.appendChild(el); }); return f; }
  function show() { app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) if (arguments[i]) app.appendChild(arguments[i]); window.scrollTo(0, 0); }
  function bar(pct, cls) { var b = h('div', { class: 'bar ' + (cls || '') }, h('i')); b.firstChild.style.width = Math.min(100, pct) + '%'; return b; }
  function tag(t) { return h('span', { class: 'tag' }, t); }

  // The examiner's pen: ticks, crosses and circled marks are pen strokes (SVG). `drawn` plays the stroke once, when a result appears.
  var NS = 'http://www.w3.org/2000/svg';
  function pen(d, cls, drawn) {
    var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'pen ' + cls + (drawn ? ' drawn' : '')); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', d); p.setAttribute('pathLength', '1'); s.appendChild(p);
    return s;
  }
  function tick(drawn) { return pen('M4 13.5c2 1.6 3.4 3.4 4.6 5.6C11.5 12.6 15 8 20.5 4', 'tick', drawn); }
  function cross(drawn) { return pen('M5 5.5c4.2 4 8.6 8.2 13.5 13M19 5c-4.5 4.4-9 8.8-13.6 13.6', 'cross', drawn); }
  function marks(text, cls) {
    var ring = pen('M13.5 2.6C6.8 2.2 1.8 6.4 2 12.2c.2 5.6 4.9 9.6 10.6 9.4 5.9-.2 9.8-4.6 9.4-10C21.6 6.2 17.4 2.4 11 3.2', 'ring');
    ring.setAttribute('preserveAspectRatio', 'none');
    return h('span', { class: 'marks ' + (cls || ''), 'aria-label': text + ' marks' }, ring, h('span', {}, text));
  }

  // Java colouring, built as text nodes (never innerHTML).
  var KW = /^(abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|false|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|synchronized|this|throw|throws|true|try|var|void|volatile|while)$/;
  function codeInto(el, src) {
    var re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d[\w.]*)|([A-Za-z_][A-Za-z_0-9]*)/g, last = 0, m, cls;
    el.textContent = '';
    while ((m = re.exec(src))) {
      if (m.index > last) el.appendChild(document.createTextNode(src.slice(last, m.index)));
      cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : /^_{3,}$/.test(m[4]) ? 'gap' : KW.test(m[4]) ? 'k' : /^[A-Z]/.test(m[4]) ? 't' : '';
      el.appendChild(cls ? h('span', { class: 'sql-' + cls }, m[0]) : document.createTextNode(m[0]));
      last = re.lastIndex;
    }
    if (last < src.length) el.appendChild(document.createTextNode(src.slice(last)));
    return el;
  }
  function codePre(src) { return codeInto(h('pre', { class: 'sql' }), src); }

  // A small code editor: line numbers and colouring behind a plain textarea (the textarea's own text is transparent).
  function editor(o) {
    var ta = h('textarea', { spellcheck: 'false', wrap: 'off', autocapitalize: 'off', autocomplete: 'off', placeholder: o.placeholder || '', 'aria-label': 'Your Java code' });
    var hl = h('pre', { class: 'ed-hl', 'aria-hidden': 'true' }), nums = h('div', { class: 'ed-nums', 'aria-hidden': 'true' });
    var box = h('div', { class: 'ed' + (o.short ? ' short' : '') }, nums, h('div', { class: 'ed-body' }, hl, ta));
    ta.value = o.value || '';
    function paint() {
      codeInto(hl, ta.value + '\n');   // the extra newline keeps a last empty line as tall as the textarea's
      for (var n = ta.value.split('\n').length, s = '', i = 1; i <= n; i++) s += i + '\n';
      nums.textContent = s;
    }
    function changed() { paint(); if (o.oninput) o.oninput(ta.value); }
    // Our own undo/redo: the browser's undo merges a whole burst of typing into one step and is broken by Tab and Reset.
    // One step per word, per line, or per pause of more than a second; Reset and Tab are steps of their own.
    var hist = [{ v: ta.value, s: 0, e: 0 }], at = 0, lastT = 0, lastKind = '';
    function snap(kind) {
      var cur = { v: ta.value, s: ta.selectionStart, e: ta.selectionEnd }, now = Date.now();
      if (cur.v === hist[at].v) return;
      hist.length = at + 1;
      if (kind && kind === lastKind && now - lastT < 1000 && at > 0) hist[at] = cur;   // same word still being typed or deleted
      else { hist.push(cur); at++; if (hist.length > 500) { hist.shift(); at--; } }
      lastT = now; lastKind = kind;
    }
    function go(d) {
      if (at + d < 0 || at + d >= hist.length) return;
      at += d; lastKind = '';
      var x = hist[at]; ta.value = x.v; ta.setSelectionRange(x.s, x.e); changed();
    }
    ta.addEventListener('input', function (e) {
      var t = e.inputType || '', ch = e.data;
      // typing a letter continues the step; a space, newline, paste, cut or Reset starts a new one
      snap(t === 'insertText' && ch && !/\s/.test(ch) ? 'type' : /^delete(Content|Word)/.test(t) ? 'del' : '');
      changed();
    });
    ta.addEventListener('scroll', function () { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; nums.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (mod && !e.altKey && k === 'z') { e.preventDefault(); go(e.shiftKey ? 1 : -1); return; }
      if (mod && !e.altKey && k === 'y') { e.preventDefault(); go(1); return; }
      if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); snap(''); changed(); }
      // Enter keeps the indentation and adds a step after {; a } typed on an empty line steps back.
      var line = ta.value.slice(ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1, ta.selectionStart);
      if (e.key === 'Enter' && !mod && !e.isComposing) {
        e.preventDefault();
        ta.setRangeText('\n' + /^ */.exec(line)[0] + (/\{\s*$/.test(line) ? '  ' : ''), ta.selectionStart, ta.selectionEnd, 'end');
        snap(''); changed(); ta.blur(); ta.focus();   // blur and focus: scrolls the caret into view
      } else if (e.key === '}' && /^ {2,}$/.test(line) && ta.selectionStart === ta.selectionEnd) {
        ta.setRangeText('', ta.selectionStart - 2, ta.selectionStart, 'end');
      }
    });
    paint();
    box.ta = ta;
    return box;
  }

  // Program output; the lines that differ from `expected` are marked.
  function outPre(text, expected) {
    var raw = text.split('\n'), exp = expected == null ? null : expected.split('\n'), pre = h('pre', { class: 'out' });
    if (!text) { pre.appendChild(h('span', { class: exp && expected ? 'diffline' : '' }, '(nothing)')); return pre; }
    raw.forEach(function (l, i) { pre.appendChild(h('span', { class: exp && l !== exp[i] ? 'diffline' : '' }, l || ' ')); });
    if (exp && exp.length > raw.length) pre.appendChild(h('span', { class: 'diffline' }, '(' + plural(exp.length - raw.length, 'more line') + ' expected)'));
    return pre;
  }

  // Theme: follows the device until the user picks one; the pick is remembered in this browser (index.html applies it before first paint).
  try { var savedTheme = localStorage.getItem('dbms-theme'); if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.setAttribute('data-theme', savedTheme); } catch (e) {}
  function theme() { return document.documentElement.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  function themeBtn() {
    var to = theme() === 'dark' ? 'light' : 'dark';
    var svg = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', to === 'light'
      ? 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'
      : 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z');
    svg.appendChild(p);
    var b = h('button', { class: 'btn small icon', 'aria-label': 'Switch to the ' + to + ' theme', onclick: function () {
      document.documentElement.setAttribute('data-theme', to);
      try { localStorage.setItem('dbms-theme', to); } catch (e) {}
      b.replaceWith(themeBtn());
    } }, svg, h('span', { class: 'hide-s' }, to === 'light' ? 'Light' : 'Dark'));
    return b;
  }

  function top(width) {   // remaining arguments go on the right of the bar, before the theme switch
    var right = h('div', { class: 'top-r' });
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) right.appendChild(arguments[i]);
    right.appendChild(themeBtn());
    return h('header', { class: 'top' }, h('div', { class: 'top-in ' + (width || '') },
      h('button', { class: 'brand', onclick: function () { if (USER) home(); } }, 'Java CE2 practice'), right));
  }
  function homeBtn() { return h('button', { class: 'btn small', onclick: home }, 'Home'); }

  // Facts from the official notice (CUIET/CSE/ACAD/2026/408). After the date has passed the header only names it.
  function examDays() {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var d = Math.round((new Date(2026, 11, 12) - t) / 864e5);
    return d > 1 ? d + ' days left' : d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : '';
  }
  function paperHead() {
    var d = examDays();
    return h('div', { class: 'phead has-mg' },
      d ? h('span', { class: 'mg note' }, d) : null,
      h('div', { class: 'faded' }, '25CSE0202, B.E. CSE'),
      h('h1', {}, 'Programming in Java'),
      h('div', { class: 'phead-sub' }, 'Continuous Evaluation Test 2, on TestPad. Date on the notice: 12 December 2026'),
      h('div', { class: 'phead-row' }, h('span', {}, 'Time: 60 minutes'), h('span', {}, 'Max. marks: 25')));
  }
  // The notice PDF opens inside the app (no navigation away).
  function showNotice() {
    var box = h('div', { class: 'overlay' },
      h('div', { class: 'overlay-h' }, h('span', {}, 'Official CE2 notice'), h('button', { class: 'btn small primary', onclick: function () { box.remove(); } }, 'Close')),
      h('iframe', { src: 'ce2-notice.pdf', title: 'Official CE2 notice' }));
    document.body.appendChild(box);
    box.querySelector('button').focus();
  }

  // Topics in the lecture order of the course handout: each has coding steps and a small set of MCQs.
  var TOPICS = window.STAGES, STEPS = window.STEPS;
  // The exam questions: the four TestPad assignments the paper is taken from, one set per assignment.
  var SETS = window.EXAM_SETS, EXAM = window.EXAM;
  SETS.forEach(function (t) {
    t.steps = EXAM.filter(function (s) { return s.stage === t.id; });
    t.steps.forEach(function (s) { s.topic = t; });
  });
  TOPICS.forEach(function (t) {
    t.questions = (window.MCQ.filter(function (m) { return m.id === t.id; })[0] || { questions: [] }).questions;
    t.questions.forEach(function (q, i) { q.id = 'mcq-' + t.id + '-' + i; q.topic = t; });
    t.steps = STEPS.filter(function (s) { return s.stage === t.id; });
    t.steps.forEach(function (s) { s.topic = t; });
  });
  var ALL = [].concat.apply([], TOPICS.map(function (t) { return t.questions; }));
  function st(q) { return S.q[q.id]; }
  function doneCount(t) { return t.questions.filter(function (q) { return st(q) && st(q).ok; }).length; }
  function wrongList() { return ALL.filter(function (q) { return st(q) && !st(q).ok; }); }

  // Pick a small round: up to 2 old mistakes, then unseen questions easiest first, then repeats.
  // Solved questions are never mixed in. They only repeat when the whole pool is solved and `again` is set.
  function left(pool) { return pool.filter(function (q) { return !st(q) || !st(q).ok; }).length; }
  function pick(pool, n, again) {
    var fresh = pool.filter(function (q) { return !st(q); }).sort(function (a, b) { return a.l - b.l; });
    var wrong = shuffle(pool.filter(function (q) { return st(q) && !st(q).ok; })).slice(0, fresh.length ? 2 : n);
    var list = wrong.concat(fresh).slice(0, n);
    if (!list.length && again) list = shuffle(pool).slice(0, n);
    return list.sort(function (a, b) { return a.l - b.l; });
  }
  // Mock paper in the real format: 5 MCQs, then two 5-mark programs and one 10-mark program, all from the exam questions.
  // It starts with empty editors, shows no hints or solutions, and counts 60 minutes.
  var MOCK = 'Mock paper, MCQs', mock = null;
  function mockStart() {
    function some(kind, n) { return shuffle(EXAM.filter(function (s) { return s.kind === kind; })).slice(0, n); }
    mock = { t0: Date.now(), mcq: 0, code: {}, done: {},
      picks: some('exam5', 2).concat(some('exam10', 1)) };
    quiz(shuffle(ALL).slice(0, 5), MOCK, null);
  }
  function mockLeft() { var m = 60 - Math.floor((Date.now() - mock.t0) / 60000); return m > 0 ? m + ' min left' : 'Time is over'; }
  function mockClock() { return mock ? h('span', { id: 'clock', style: 'font-size:14px;margin-right:4px' }, mockLeft()) : null; }
  setInterval(function () { var c = document.getElementById('clock'); if (c && mock) c.textContent = mockLeft(); }, 10000);
  function mockCoding() {
    atHome = false; goBack = home; onKey = null;
    var total = mock.mcq, list = h('div', { class: 'who-list' });
    mock.picks.forEach(function (s, k) {
      var m = KIND[s.kind][1], ok = mock.done[s.n];
      if (ok) total += m;
      list.appendChild(h('button', { class: 'who', onclick: function () { stepPage(s, true); } },
        h('span', { class: 'who-n' }, 'Q' + (k + 6) + '. ' + s.title), h('span', { class: 'faded' }, ok ? m + ' of ' + m + ' marks' : s.n in mock.code ? 'started, ' + m + ' marks' : m + ' marks')));
    });
    show(top('w-narrow', mockClock(), homeBtn()), h('main', { class: 'sheet narrow' }, paperHead(),
      h('div', { class: 'res-h' }, h('h2', { class: 'sub-h' }, 'Coding: 2 × 5 and 1 × 10 marks'), marks(total + '/25', 'big')),
      h('p', { class: 'lead' }, 'MCQs: ' + mock.mcq + ' of 5. A program gets its marks when all test cases pass. There are no hints here. Escape brings you back to this list.'),
      list, h('div', { class: 'acts' }, h('button', { class: 'btn', onclick: mockStart }, 'New mock paper'))));
  }
  function startTopic(t) { quiz(pick(t.questions, ROUND, true), t.title, function () { return pick(t.questions, ROUND); }); }

  // ---- Screens ----
  function chooseUser() {
    onKey = null; atHome = false; goBack = USER ? home : null;
    var list = h('div', { class: 'who-list' });
    USERS.forEach(function (u) {
      var d = read(u), n = 0, k;
      for (k in d.q) if (d.q[k].ok) n++;
      list.appendChild(h('button', { class: 'who', onclick: function () { setUser(u); } }, h('span', { class: 'who-n' }, u), h('span', { class: 'faded' }, n + ' solved')));
    });
    show(top('w-narrow'), h('main', { class: 'sheet narrow' }, paperHead(),
      h('h2', { class: 'sub-h' }, 'Who is practising?'), list,
      h('p', { class: 'faded', style: 'margin-top:14px;font-size:14.5px' }, 'Each person has their own progress.')));
  }

  function home() {
    onKey = null; atHome = true; goBack = null; mock = null;
    var wrong = wrongList(), tc = todayCount(), days = streak(), todo = left(ALL);
    var nextQ = TOPICS.filter(function (t) { return doneCount(t) < t.questions.length; })[0] || TOPICS[0];
    var ns = nextStep(STEPS), done = STEPS.filter(solvedStep).length, nx = nextStep(EXAM), xdone = EXAM.filter(solvedStep).length;

    var secA = h('section', { class: 'sec has-mg' },
      h('span', { class: 'mg letter' }, 'A'),
      h('div', { class: 'sec-h' }, h('h2', {}, 'Coding'), h('span', { class: 'scheme' }, '2 × 5 + 1 × 10 = 20 marks')),
      h('h3', { class: 'part' }, 'Learn: ' + STEPS.length + ' short steps'),
      h('p', { class: 'lead' }, done === STEPS.length ? 'Every step is solved. Go on with the exam questions.' : 'Next: ' + ns.title + '. ' + KIND[ns.kind][0] + ', ' + KIND[ns.kind][2] + '.'),
      h('div', { class: 'acts' },
        h('button', { class: 'btn' + (done < STEPS.length ? ' primary' : ''), id: 'go', onclick: function () { stepPage(ns); } }, (done ? 'Continue with step ' : 'Start with step ') + (STEPS.indexOf(ns) + 1)),
        h('button', { class: 'btn', onclick: stepList }, 'All steps'),
        h('button', { class: 'btn', onclick: sheet }, 'Syntax sheet')),
      h('div', { class: 'today' }, h('span', {}, done + ' of ' + STEPS.length + ' steps done'), bar(done / STEPS.length * 100, done === STEPS.length ? 'full' : '')),
      h('h3', { class: 'part' }, 'Exam questions: your 4 TestPad assignments'),
      h('p', { class: 'lead' }, xdone === EXAM.length ? 'All ' + EXAM.length + ' questions are solved. Take a mock paper.' : 'The programs in the paper come from these ' + EXAM.length + '. Next: ' + nx.title + ' (' + nx.topic.title + ').'),
      h('div', { class: 'acts' },
        h('button', { class: 'btn' + (done === STEPS.length ? ' primary' : ''), onclick: function () { stepPage(nx); } }, xdone ? 'Next exam question' : 'First exam question'),
        h('button', { class: 'btn', onclick: examList }, 'All exam questions'),
        h('button', { class: 'btn', onclick: mockStart }, 'Mock paper')),
      h('div', { class: 'today' }, h('span', {}, xdone + ' of ' + EXAM.length + ' exam questions done'), bar(xdone / EXAM.length * 100, xdone === EXAM.length ? 'full' : '')),
      h('div', { class: 'today' }, h('span', {}, 'Today: ' + tc + ' of ' + GOAL), bar(tc / GOAL * 100, tc >= GOAL ? 'full' : ''),
        h('span', { class: 'faded' }, days > 1 ? days + '-day streak' : days === 1 ? 'First day of a streak' : 'No streak yet')));

    var secB = h('section', { class: 'sec has-mg' },
      h('span', { class: 'mg letter' }, 'B'),
      h('div', { class: 'sec-h' }, h('h2', {}, 'Multiple choice questions'), h('span', { class: 'scheme' }, '5 × 1 = 5 marks')),
      h('p', { class: 'lead' }, todo ? (ALL.length - todo) + ' of ' + ALL.length + ' solved. A round is ' + ROUND + ' questions on ' + nextQ.title + '.' : 'All ' + ALL.length + ' questions are solved.'),
      h('div', { class: 'acts' },
        h('button', { class: 'btn', onclick: function () { startTopic(nextQ); } }, todo ? 'Start a round' : 'Repeat a round'),
        wrong.length ? h('button', { class: 'btn', onclick: function () { quiz(shuffle(wrong).slice(0, ROUND), 'Mistakes', function () { return shuffle(wrongList()).slice(0, ROUND); }); } }, 'Fix ' + plural(wrong.length, 'mistake')) : null));

    var rows = h('div', { class: 'syl' });
    rows.appendChild(h('div', { class: 'syl-r head has-mg' }, h('span', { class: 'mg lbl' }, 'Lect'), h('span', {}, 'Topic'), h('span', {}, 'Coding'), h('span', {}, 'Theory')));
    TOPICS.forEach(function (t) {
      var d = t.steps.filter(solvedStep).length, n = t.steps.length, m = doneCount(t), mn = t.questions.length;
      var to = nextStep(t.steps);
      rows.appendChild(h('div', { class: 'syl-r has-mg' },
        h('span', { class: 'mg num lect' }, t.lect),
        h('div', { class: 'syl-t' }, h('div', { class: 'syl-title' }, t.title), h('div', { class: 'ui faded' }, t.sub)),
        h('button', { class: 'btn small', 'aria-label': 'Coding steps: ' + t.title + ', ' + d + ' of ' + n + ' done', onclick: function () { stepPage(to); } }, d + ' / ' + n + ' steps', d === n ? tick() : null),
        h('button', { class: 'btn small', 'aria-label': 'MCQs: ' + t.title + ', ' + m + ' of ' + mn + ' solved', onclick: function () { startTopic(t); } }, m + ' / ' + mn + ' MCQs', m === mn ? tick() : null)));
    });

    show(
      top('',
        h('span', { class: 'sync faded', id: 'sync', role: 'status' }, syncMsg),
        h('button', { class: 'btn small', onclick: showNotice }, 'Exam notice'),
        h('button', { class: 'btn small', 'aria-label': 'Switch user, now ' + USER, onclick: chooseUser }, USER, h('span', { class: 'hide-s' }, ' (switch)'))),
      h('main', { class: 'sheet' },
        paperHead(), secA, secB,
        h('div', { class: 'syl-h' }, h('h2', {}, 'Syllabus')),
        h('p', { class: 'syl-note faded' }, 'Lectures 16 to 31 of the course handout, as in the CE2 notice. The buttons open the next unsolved question.'),
        rows,
        h('footer', { class: 'foot' },
          h('button', { onclick: backup }, 'Back up my progress'),
          h('button', { onclick: restore }, 'Restore from a backup'))));
  }

  function explainBox(q, kind) {
    var title = kind === 'ok' ? 'Correct' : kind === 'skip' ? 'Here is how it works' : 'Not quite. Here is the easy way to see it';
    var body = q.w.length > 1 ? h('ol', {}, frag(q.w.map(function (s) { return h('li', {}, s); }))) : h('p', {}, q.w[0]);
    return h('div', { class: 'fb ' + (kind === 'ok' ? 'ok' : 'no') },
      h('h3', {}, title),
      kind !== 'ok' ? h('p', {}, h('b', {}, 'Answer: '), q.o[0]) : null,
      body,
      q.tip ? h('p', { class: 'tip' }, h('mark', {}, 'Remember: ' + q.tip)) : null);
  }

  function quiz(list, label, more) {
    if (!list.length) return home();
    atHome = false; goBack = home;
    var i = 0, res = [];
    function render() {
      var q = list[i], opts = shuffle(q.o || []), answered = false, btns = [];
      var dots = h('div', { class: 'dots', role: 'img', 'aria-label': 'Question ' + (i + 1) + ' of ' + list.length });
      list.forEach(function (_, k) { dots.appendChild(h('i', { class: k < i ? (res[k] ? 'ok' : 'no') : k === i ? 'now' : '' })); });
      var after = h('div', {}), qmark = h('div', {});
      function answer(choice) {
        if (answered) return; answered = true;
        var ok = choice === q.o[0];
        btns.forEach(function (b) {
          b.disabled = true;
          if (b._v === choice) b.classList.add('picked');
          if (b._v === q.o[0]) { b.classList.add('right'); b.lastChild.appendChild(tick(true)); }
          else if (b._v === choice) { b.classList.add('wrong'); b.lastChild.appendChild(cross(true)); }
        });
        skip.remove();
        qmark.appendChild(ok ? tick(true) : cross(true));   // the examiner's mark, in the margin
        res[i] = ok;
        var prev = S.q[q.id] || { n: 0 };
        S.q[q.id] = { n: prev.n + 1, ok: ok };
        var dk = dayKey(new Date()); S.days[dk] = (S.days[dk] || 0) + 1; save();
        var nb = h('button', { class: 'btn primary', onclick: next }, i === list.length - 1 ? 'See results' : 'Next question');
        after.appendChild(explainBox(q, ok ? 'ok' : choice == null ? 'skip' : 'no'));
        after.appendChild(nb); nb.focus();
        dots.children[i].className = ok ? 'ok' : 'no';
      }
      function next() { i++; if (i < list.length) render(); else results(); }
      var skip = h('button', { class: 'btn link skip', onclick: function () { answer(null); } }, "I'm not sure, show me how");
      var optWrap = h('div', { class: 'opts' });
      opts.forEach(function (o, k) {
        var b = h('button', { class: 'opt', onclick: function () { answer(o); } }, h('span', { class: 'bub' }, 'ABCD'.charAt(k)), h('span', { class: 'opt-t' }, o), h('span', { class: 'opt-m' }));
        b._v = o; btns.push(b); optWrap.appendChild(b);
      });
      onKey = function (e) {   // answer with A to D or 1 to 4
        if (answered || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
        var k = '1234'.indexOf(e.key); if (k < 0) k = 'abcd'.indexOf(e.key.toLowerCase());
        if (k >= 0 && k < opts.length) answer(opts[k]);
      };
      show(
        top('w-narrow', homeBtn()),
        h('main', { class: 'sheet narrow' },
          dots,
          h('div', { class: 'qmeta faded' }, h('span', {}, 'Lectures ' + q.topic.lect + ', ' + q.topic.title), h('span', {}, ['', 'Easy', 'Medium', 'Tricky'][q.l] + ', 1 mark')),
          h('div', { class: 'has-mg' },
            h('div', { class: 'mg qno' }, h('b', {}, 'Q' + (i + 1)), h('span', {}, 'of ' + list.length), qmark),
            h('div', { class: 'q' }, q.q),
            q.c ? codePre(q.c) : null,
            optWrap, skip, after)));
    }
    function results() {
      onKey = null;
      var right = res.filter(Boolean).length, n = list.length, tc = todayCount();
      if (label === MOCK && mock) mock.mcq = right;
      var title = right === n ? 'Perfect round' : right >= n - 1 ? 'Nearly perfect' : right >= n / 2 ? 'Good work' : 'Round done';
      var msg = right === n ? 'Every answer was right.' : right >= n / 2 ? 'The ones you missed will come back in later rounds.' : 'That is fine. Read the explanations below; these questions will come back in later rounds.';
      var missed = list.filter(function (_, k) { return !res[k]; });
      var nextList = more ? more() : [];
      var nb = nextList.length ? h('button', { class: 'btn primary', onclick: function () { quiz(nextList, label, more); } }, 'Next ' + plural(nextList.length, 'question')) : null;
      show(
        top('w-narrow', homeBtn()),
        h('main', { class: 'sheet narrow' },
          h('div', { class: 'res-h' }, h('div', {}, h('div', { class: 'faded' }, label), h('h1', {}, title)), marks(right + '/' + n, 'big')),
          h('p', { class: 'lead' }, msg + (more && !nextList.length ? ' Nothing unsolved is left here, so go Home for the next topic.' : '')),
          h('div', { class: 'acts' }, label === MOCK ? h('button', { class: 'btn primary', onclick: mockCoding }, 'Go on to the 3 programs') : nb, h('button', { class: 'btn', onclick: home }, 'Home')),
          h('div', { class: 'today' }, h('span', {}, 'Today: ' + tc + ' of ' + GOAL + ' questions'), bar(tc / GOAL * 100, tc >= GOAL ? 'full' : ''), tc >= GOAL ? h('span', { class: 'faded' }, 'Daily goal done') : null),
          missed.length ? h('h2', { class: 'miss-h' }, 'What you missed') : null,
          frag(missed.map(function (q) {
            return h('div', { class: 'miss has-mg' }, h('span', { class: 'mg' }, cross()), h('div', { class: 'q' }, q.q), q.c ? codePre(q.c) : null, explainBox(q, 'no'));
          }))));
      (nb || app.querySelector('.acts button')).focus({ preventScroll: true });
    }
    render();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {   // Escape goes one screen back: close the notice, else leave the current screen
      var ov = document.querySelector('.overlay');
      if (ov) ov.remove(); else if (goBack) goBack();
      return;
    }
    if (onKey) onKey(e);
  });

  // ---- Coding steps. They climb from a gap to a whole program; case 1 is shown, the other test cases are hidden. ----
  // kind: [what to do, marks in the paper, time it takes]
  var KIND = {
    gap: ['Complete the code', 0, 'about 2 minutes'], fix: ['Find and fix the bug', 0, 'about 3 minutes'], method: ['Write one part', 0, 'about 5 minutes'],
    exam5: ['Exam question, 5 marks', 5, 'about 12 minutes'], exam10: ['Exam question, 10 marks', 10, 'about 25 minutes'] };
  function stepState(s) { return S.q['c-' + s.n]; }
  function solvedStep(s) { var x = stepState(s); return !!(x && x.ok); }
  function nextStep(list) { return list.filter(function (s) { return !solvedStep(s); })[0] || list[0]; }

  // Running Java: all test cases go in one request, run by HARNESS (tools/harness.java). Judge0 first (about 2 seconds),
  // Wandbox if it does not answer (slower). Both are free public services, so only the code and the test inputs are sent.
  function b64(s) { return btoa(unescape(encodeURIComponent(s))); }
  function unb64(s) { try { return decodeURIComponent(escape(atob(s || ''))); } catch (e) { return atob(s || ''); } }
  function post(url, body) {
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 45000);
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .finally(function () { clearTimeout(t); });
  }
  function judge0(code, stdin) {
    var J = '/usr/local/jdk17/bin/', sh = 'echo ' + b64(code) + ' | base64 -d > Main.java\necho ' + b64(window.HARNESS) + ' | base64 -d > A0.java\n' +
      J + 'javac -J-XX:TieredStopAtLevel=1 -encoding UTF-8 Main.java A0.java 2> ce.txt || { echo "---COMPILE---"; cat ce.txt; exit 0; }\n' + J + 'java -XX:TieredStopAtLevel=1 A0\n';
    return post('https://ce.judge0.com/submissions?wait=true&base64_encoded=true', { language_id: 46, source_code: b64(sh), stdin: b64(stdin), cpu_time_limit: 15, wall_time_limit: 20 })
      .then(function (d) {
        var out = unb64(d.stdout), id = d.status && d.status.id;
        if (out.indexOf('---COMPILE---\n') === 0) { out = out.slice(14); if (!/\.java:\d+:/.test(out)) throw new Error('no compiler'); return { compile: out }; }
        if (id !== 3 && id !== 5 && out.indexOf('---CASE 1---') < 0) throw new Error('runner status ' + id);
        return { out: out };
      });
  }
  function wandbox(code, stdin) {
    return post('https://wandbox.org/api/compile.json', { compiler: 'openjdk-jdk-21+35', code: window.HARNESS, codes: [{ file: 'Main.java', code: code }], 'compiler-option-raw': 'Main.java', stdin: stdin })
      .then(function (d) { return d.compiler_error && /error/.test(d.compiler_error) ? { compile: d.compiler_error } : { out: d.program_output || '' }; });
  }
  function runJava(code, inputs) {   // gives { compile } or { out: [per case], err: [per case] }
    var stdin = inputs.map(b64).join('\n') + '\n';
    return judge0(code, stdin).catch(function () { return wandbox(code, stdin); }).then(function (r) {
      if (r.compile) return r;
      var out = [], err = [];
      r.out.replace(/\r/g, '').replace(/---CASE (\d+)---\n([\s\S]*?)\n---ERR \1---\n([\s\S]*?)\n(?=---CASE|$)/g, function (m, k, o, e) { out[k - 1] = tidy(o); err[k - 1] = e.trim(); });
      if (out[0] === undefined) err[0] = 'The program gave no result in time. Look for a loop that never ends.';
      return { out: out, err: err };
    });
  }
  // outputs are compared ignoring trailing spaces and blank lines at the ends
  function tidy(s) { return s.split('\n').map(function (l) { return l.replace(/\s+$/, ''); }).join('\n').trim(); }
  function bare(code) { return code.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"/g, ' '); }   // without comments and strings

  function stepList() {
    listPage(STEPS, TOPICS, 'Coding, step by step', 'step', 'Every topic starts with code you only have to complete and climbs, one small step at a time, to writing a whole part yourself.');
  }
  function examList() {
    listPage(EXAM, SETS, 'Exam questions', 'question', 'All questions of your four TestPad assignments, with the method header TestPad gives you. The programs in the paper come from these. The marks here are an estimate by difficulty.');
  }
  function listPage(list, groups, title, word, lead) {
    onKey = null; atHome = false; goBack = home; mock = null;
    var wrap = h('div', {}), done = list.filter(solvedStep).length, next = nextStep(list), exam = list === EXAM;
    groups.forEach(function (t) {
      wrap.appendChild(h('h3', { class: 'grp' }, t.title + (exam ? ', ' + t.steps.filter(solvedStep).length + ' of ' + t.steps.length + ' done' : '')));
      t.steps.forEach(function (s, k) {
        var x = stepState(s);
        wrap.appendChild(h('button', { class: 'tq has-mg', onclick: function () { stepPage(s); } },
          h('span', { class: 'mg num' }, exam ? k + 1 : list.indexOf(s) + 1),
          h('span', { class: 'tq-t' }, h('b', {}, s.title + '. '), exam ? KIND[s.kind][1] + ' marks' : KIND[s.kind][0]),
          h('span', { class: 'tq-s' }, x && x.ok ? tick() : x ? h('span', { class: 'faded' }, 'tried') : s === next ? h('span', { class: 'faded' }, 'next') : null)));
      });
    });
    show(
      top('', homeBtn()),
      h('main', { class: 'sheet' },
        h('div', { class: 'res-h' }, h('h1', {}, title), done ? marks(done + '/' + list.length, 'big') : null),
        h('p', { class: 'lead' }, lead),
        h('div', { class: 'acts' }, h('button', { class: 'btn primary', onclick: function () { stepPage(next); } }, (done ? 'Continue with ' : 'Start with ') + word + ' ' + (list.indexOf(next) + 1))),
        wrap));
  }

  // Every lesson on one page, for a quick look through before the exam.
  function sheet() {
    onKey = null; atHome = false; goBack = home;
    var wrap = h('div', {});
    TOPICS.forEach(function (t) {
      wrap.appendChild(h('h3', { class: 'grp' }, t.title));
      t.steps.forEach(function (s) {
        if (!s.learn) return;
        wrap.appendChild(h('div', { class: 'learn' },
          h('div', { class: 'learn-h' }, h('b', {}, s.title.replace(/^Fix the bug: /, '')), h('button', { class: 'btn link', onclick: function () { stepPage(s); } }, 'Practise')),
          h('p', {}, s.learn.t), codePre(s.learn.c)));
      });
    });
    show(top('', homeBtn()), h('main', { class: 'sheet' }, h('h1', {}, 'Syntax sheet'), h('p', { class: 'lead' }, 'Every pattern of the CE2 syllabus, in lecture order.'), wrap));
  }

  // One step. In a mock paper (inMock) the editor starts empty-handed: no lesson, hint or solution.
  function stepPage(s, inMock) {
    var list = EXAM.indexOf(s) >= 0 ? EXAM : STEPS, exam = list === EXAM, i = list.indexOf(s);
    onKey = null; atHome = false; goBack = inMock ? mockCoding : exam ? examList : stepList;
    if (!inMock) mock = null;
    var dkey = 'java-draft-' + USER + '-' + s.n, N = s.inputs.length, mk = KIND[s.kind][1], draft = null;
    if (inMock) draft = mock.code[s.n]; else try { draft = localStorage.getItem(dkey); } catch (e) {}
    var ed = editor({ value: draft != null ? draft : s.start, oninput: function (v) { if (inMock) mock.code[s.n] = v; else try { localStorage.setItem(dkey, v); } catch (e) {} } });
    var status = h('p', { class: 'status', role: 'status' }), grid = h('div', { class: 'tgrid' + (N === 6 ? '' : ' few') }), detail = h('div', {}), extra = h('div', {}), nextBox = h('div', {});
    var res = [], fresh = false;   // res per case: undefined (not run), true, false
    grid.style.gridTemplateColumns = 'repeat(' + N + ', minmax(0, 1fr)) minmax(0, 1.5fr)';
    function isDone() { return inMock ? !!mock.done[s.n] : solvedStep(s); }
    function say(text, cls) { status.textContent = text; status.className = 'status ' + (cls || ''); }
    function drawGrid() {
      grid.innerHTML = '';
      for (var k = 0; k < N; k++) {
        var r = res[k];
        grid.appendChild(h('div', { class: 'tc' + (r === true ? ' ok' : r === false ? ' no' : ''), role: 'img', 'aria-label': 'Test case ' + (k + 1) + (k ? ', hidden' : ', shown') + (r === true ? ': passed' : r === false ? ': failed' : ': not run') },
          h('span', { class: 'tc-n' }, 'Case ' + (k + 1)), h('span', { class: 'tc-s' }, k ? 'hidden' : 'shown'),
          h('span', { class: 'tc-m' }, r === true ? tick(fresh) : r === false ? cross(fresh) : null)));
      }
      grid.appendChild(h('div', { class: 'tc total' }, h('span', { class: 'tc-n' }, mk ? 'Marks' : 'Step'), h('span', { class: 'tc-s' }, mk ? 'out of ' + mk : isDone() ? 'done' : 'not done yet'),
        h('span', { class: 'tc-m' }, isDone() ? (mk ? marks(String(mk)) : tick(fresh)) : null)));
    }
    function drawNext() {   // once a step is done, the way forward is one button
      nextBox.innerHTML = '';
      if (!isDone()) return;
      var b = inMock ? h('button', { class: 'btn primary', onclick: mockCoding }, 'Back to the paper')
        : i < list.length - 1 ? h('button', { class: 'btn primary', onclick: function () { stepPage(list[i + 1]); } }, exam ? 'Next question' : 'Next step') : null;
      if (b) nextBox.appendChild(h('div', { class: 'acts', style: 'margin-top:12px' }, b));
    }
    function drawDetail(mine, err) {   // the shown test case, and the user's output once there is one
      detail.innerHTML = '';
      detail.appendChild(h('div', { class: 'tcd' },
        h('h3', {}, 'Test case 1'),
        h('div', { class: 'cmp' },
          h('div', {}, h('div', { class: 'cap' }, 'Input'), outPre(s.inputs[0])),
          h('div', {}, h('div', { class: 'cap' }, 'Expected output'), outPre(s.expected[0])),
          mine != null ? h('div', {}, h('div', { class: 'cap' }, 'Your output'), outPre(mine, s.expected[0])) : null),
        err ? h('div', { style: 'margin-top:12px' }, h('div', { class: 'cap' }, 'Error'), h('pre', { class: 'out bad wrap' }, err)) : null));
    }
    function record(ok) {   // once solved, a step stays solved
      var id = 'c-' + s.n, prev = S.q[id] || { n: 0 };
      S.q[id] = { n: prev.n + 1, ok: ok || !!prev.ok };
      var dk = dayKey(new Date()); S.days[dk] = (S.days[dk] || 0) + 1; save();
      if (inMock && ok) mock.done[s.n] = true;
    }
    function go(submit) {
      var code = ed.ta.value;
      extra.innerHTML = '';
      if (!code.trim()) { say('Write your program first.', 'bad'); ed.ta.focus(); return; }
      if (code.indexOf('____') >= 0) { say('Replace every ____ with your own code first.', 'bad'); ed.ta.focus(); return; }
      res = []; fresh = false; drawGrid(); drawDetail();
      say('Compiling and running...');
      runBtn.disabled = subBtn.disabled = true;
      runJava(code, submit ? s.inputs : s.inputs.slice(0, 1)).then(function (d) {
        var rule = (s.need || []).filter(function (r) { return !new RegExp(r[0]).test(bare(code)); })[0], n = submit ? N : 1;
        if (!d.compile) for (var k = 0; k < n; k++) res[k] = d.out[k] === s.expected[k] && !d.err[k];
        var pass = res.filter(function (x) { return x === true; }).length, all = pass === N && !rule;
        if (submit) record(all);
        else if (SYNC && USER) rpc('java_run', { p_pin: getPin(), p_user: USER, p_qid: 'c-' + s.n, p_ok: !!res[0] }).catch(function () {});
        fresh = true; drawGrid(); drawNext();
        if (d.compile) {
          var m = /Main\.java:(\d+):/.exec(d.compile);
          drawDetail(null, d.compile.replace(/Main\.java:(\d+): /g, 'Line $1: '));
          return say('Your code does not compile.' + (m ? ' Look at line ' + m[1] + ', or the line before it, and fix this first error only.' : ''), 'bad');
        }
        drawDetail(d.out[0], d.err[0]);
        if (!submit) return say(res[0] ? 'Test case 1 passed. Submit to check the hidden test cases.' : d.err[0] ? 'Your program stopped with an error.' : 'Test case 1 failed: the marked lines differ from the expected output.', res[0] ? 'good' : 'bad');
        if (all) return say('All ' + plural(N, 'test case') + ' passed.' + (mk ? ' Marks: ' + mk + ' out of ' + mk + '.' : ' Step done.'), 'good');
        if (pass === N) return say('The output is right, but one thing is missing. ' + rule[1], 'bad');
        var bad = d.err.map(function (e, k) { return e && k ? k + 1 : 0; }).filter(Boolean)[0];
        say(pass + ' of ' + N + ' test cases passed.' + (res[0] && bad ? ' Your program stopped with an error in hidden test case ' + bad + ': ' + d.err[bad - 1].split('\n')[0] : inMock ? '' : ' Use the hint, or look at the solution and try again.'), 'bad');
      }).catch(function () { say('The Java runner did not answer. Your code is saved. Try again in a moment.', 'bad'); })
        .then(function () { runBtn.disabled = subBtn.disabled = false; });
    }
    var runBtn = h('button', { class: 'btn', onclick: function () { go(false); } }, 'Run');
    var subBtn = h('button', { class: 'btn primary', onclick: function () { go(true); } }, 'Submit');
    var hintBox = h('div', {});
    var hintBtn = h('button', { class: 'btn link', onclick: function () { hintBox.innerHTML = ''; hintBox.appendChild(h('p', { class: 'hintp' }, h('mark', {}, 'Hint: ' + s.hint))); } }, 'Show a hint');
    var solBtn = h('button', { class: 'btn link', onclick: function () {
      extra.innerHTML = '';
      extra.appendChild(h('div', { class: 'tcd' }, h('h3', {}, 'Model solution'), h('p', { class: 'faded' }, 'Read it, then write it yourself in the editor and submit.'), codePre(s.sol)));
      extra.scrollIntoView({ block: 'nearest' });
    } }, 'Show the solution');
    var resetBtn = h('button', { class: 'btn link', onclick: function () { ed.ta.value = s.start; ed.ta.dispatchEvent(new Event('input')); } }, 'Reset the code');

    show(
      top('w-lab',
        inMock ? mockClock() : h('span', { class: 'faded', style: 'font-size:14px;margin-right:4px' }, (exam ? 'Question ' : 'Step ') + (i + 1) + ' of ' + list.length),
        !inMock && i > 0 ? h('button', { class: 'btn small', onclick: function () { stepPage(list[i - 1]); } }, 'Previous') : null,
        !inMock && i < list.length - 1 ? h('button', { class: 'btn small', onclick: function () { stepPage(list[i + 1]); } }, 'Next') : null,
        h('button', { class: 'btn small', onclick: goBack }, inMock ? 'Back to the paper' : exam ? 'All questions' : 'All steps')),
      h('div', { class: 'labbg' }, h('main', { class: 'lab' },
        h('section', { class: 'pane qpane' },
          h('div', { class: 'faded', style: 'font-size:14px' }, KIND[s.kind][0] + (inMock ? '' : ', ' + KIND[s.kind][2])),
          h('h1', { class: 'tp-h' }, s.title),
          h('div', { class: 'tags' }, tag(s.topic.title), exam ? tag('TestPad no. ' + s.n.slice(1)) : null),
          // the lesson comes before the task: what is new in this step, and its pattern
          s.learn && !inMock ? h('div', { class: 'learn' }, h('b', {}, 'New in this step'), h('p', {}, s.learn.t), codePre(s.learn.c)) : null,
          s.learn && !inMock ? h('h3', { style: 'margin-top:16px' }, 'Your task') : null,
          h('p', { class: 'tp-q' }, s.q),
          s.kind === 'gap' ? h('p', { class: 'faded startnote' }, 'Replace each ____ in the editor with your own code.') : null,
          h('dl', { class: 'io' }, h('dt', {}, 'Input'), h('dd', {}, s.io[0]), h('dt', {}, 'Output'), h('dd', {}, s.io[1])),
          inMock ? null : hintBtn, hintBox),
        h('div', { class: 'rcol' },
          h('section', { class: 'pane' },
            h('div', { class: 'pane-h' }, h('span', {}, 'Main.java'), h('span', { class: 'acts' }, resetBtn, inMock ? null : solBtn)),
            ed,
            h('div', { class: 'pane-f' }, h('span', { class: 'hint' }, 'Run checks test case 1. Submit checks all ' + N + '.'), runBtn, subBtn)),
          h('section', { class: 'pane' },
            h('div', { class: 'pane-h' }, h('span', {}, 'Test cases')), grid, status, nextBox, detail, extra)))));
    drawGrid(); drawDetail(); drawNext();
  }

  if (!SYNC && !USERS.length) USERS = ['Student 1', 'Student 2'];   // local preview: no server, placeholder profiles
  if (SYNC && !getPin()) gate();
  else if (USER) { S = load(); home(); pull(); }
  else chooseUser();
})();
