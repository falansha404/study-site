"use strict";
/* PC306 nomenclature trainer: one structure, he types the name, then the slide's own name
   is revealed with the slide it came from, and he marks himself. No multiple choice. */
(function () {
  var D = window.NOMEN, ITEMS = D.items;
  var KEY = 'pc306.nomen.v1';
  var THEME_KEY = 'theme';
  var SHORT = { five: 'Five-membered', six: 'Six-membered', benzo: 'Benzo-fused', rings: 'Solved examples', fused: 'Fused systems',
    small: 'Small rings', benzofuse: 'Benzo-fused names', fusionex: 'Fusion names', deck2ex: 'More fused systems' };
  var HINT_DEFAULT = 'Enter checks \u00b7 1 = had it \u00b7 2 = missed it \u00b7 answers save in this browser';

  var $ = function (id) { return document.getElementById(id); };
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }

  var sec = 'all', queue = [], qi = 0, cur = null, revealed = false;

  function store() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }

  /* ---------- name comparison: punctuation, spacing and capitals never count ---------- */
  function norm(s) {
    return String(s || '')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '');
  }
  /* edit distance where a swapped pair of neighbouring letters counts as one
     mistake, so "pyirdine" is one slip, not two */
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, d = [];
    if (!m) return n;
    if (!n) return m;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) { d[0][j] = j; }
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[m][n];
  }

  /* ---------- how close an answer has to be ----------
     Letters, spacing, capitals, hyphens and apostrophes never count. A real typo
     (a letter missing, doubled, swapped or wrong) still counts as right, and the
     slide's exact spelling is shown. Two guards keep a different compound out:
     the first letter has to match (isoxazole is not oxazole), and the position
     numbers have to match exactly (1,2- is not 1,3-). Short names stay strict. */
  function digits(x) { return (String(x || '').match(/\d+/g) || []).join(','); }
  function letters(x) { return (String(x || '').match(/\[([^\]]*)\]/g) || []).join('').toLowerCase().replace(/[^a-z]/g, ''); }
  function slackFor(n) { return n <= 4 ? 0 : n <= 20 ? 1 : n <= 30 ? 2 : 3; }
  function candidates(it) {
    var out = [it.n];
    if (it.a) {
      it.a.split(';').forEach(function (x) {
        var t = x.replace(/^\s*PIN\s+/i, '').trim();
        if (t) out.push(t);
      });
    }
    return out;
  }
  function judge(typed, it) {
    var t = norm(typed);
    if (!t) return { ok: false };
    var best = null;
    candidates(it).forEach(function (c) {
      var n = norm(c);
      if (!n) return;
      if (t === n) { if (!best || best.d !== 0) best = { d: 0, name: c }; return; }
      if (t.charAt(0) !== n.charAt(0)) return;
      if (digits(typed) !== digits(c)) return;
      if (letters(typed) !== letters(c)) return;   /* benzo[b]- is not benzo[c]- */
      var d = lev(t, n), slack = slackFor(n.length);
      if (d > slack || Math.abs(t.length - n.length) > slack) return;
      if (!best || d < best.d) best = { d: d, name: c };
    });
    if (!best) return { ok: false };
    return { ok: true, exact: best.d === 0, name: best.name };
  }

  /* ---------- theme, same storage key as the rest of the site ---------- */
  var dark = false;
  try { dark = localStorage.getItem(THEME_KEY) === 'dark'; } catch (e) {}
  function paintTheme() {
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    $('themeLabel').textContent = dark ? 'Light mode' : 'Dark mode';
  }
  function toggleTheme() {
    dark = !dark;
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) {}
    paintTheme();
  }

  /* ---------- queue ---------- */
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pool() {
    if (sec === 'all') return ITEMS.slice();
    if (sec === 'mistakes') return ITEMS.filter(function (it) { return saved[it.id] === 0; });
    return ITEMS.filter(function (it) { return it.g === sec; });
  }
  function start(sectionKey) {
    if (sectionKey) sec = sectionKey;
    queue = shuffle(pool());
    qi = 0;
    paintTabs();
    if (!queue.length) { emptyState(); return; }
    $('done').hidden = true;
    $('qwrap').hidden = false;
    render();
  }

  /* ---------- chrome ---------- */
  function counts() {
    var done = 0, ok = 0, bad = 0;
    ITEMS.forEach(function (it) {
      if (saved[it.id] === 1) { done++; ok++; }
      else if (saved[it.id] === 0) { done++; bad++; }
    });
    return { done: done, ok: ok, bad: bad, left: ITEMS.length - done };
  }
  function paintScore() {
    var c = counts();
    $('sDone').textContent = c.done;
    $('sOk').textContent = c.ok;
    $('sBad').textContent = c.bad;
    $('sLeft').textContent = c.left;
  }
  function paintTabs() {
    var host = $('tabs');
    host.textContent = '';
    var defs = [{ k: 'all', t: 'All', n: ITEMS.length }];
    D.sections.forEach(function (s) {
      var n = ITEMS.filter(function (it) { return it.g === s.k; }).length;
      defs.push({ k: s.k, t: SHORT[s.k] || s.t, n: n });
    });
    var miss = ITEMS.filter(function (it) { return saved[it.id] === 0; }).length;
    if (miss) defs.push({ k: 'mistakes', t: 'Mistakes', n: miss });
    defs.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = (sec === d.k ? 'on' : '');
      b.appendChild(document.createTextNode(d.t));
      var s = document.createElement('span');
      s.className = 'n';
      s.textContent = d.n;
      b.appendChild(s);
      b.onclick = function () { start(d.k); };
      host.appendChild(b);
    });
  }
  function hint(msg) { $('hint').textContent = msg; }

  /* ---------- one structure ---------- */
  function render() {
    cur = queue[qi];
    revealed = false;
    $('qnum').textContent = (qi + 1) + ' / ' + queue.length;
    $('qsec').textContent = SHORT[cur.g] || cur.g;
    $('img').src = cur.i;
    $('img').alt = 'structure from ' + cur.s;
    var inp = $('ans');
    inp.value = '';
    inp.disabled = false;
    $('reveal').hidden = true;
    $('card').classList.remove('answered');
    $('bCheck').hidden = false;
    $('bShow').hidden = false;
    hint(HINT_DEFAULT);
    paintScore();
    if (queue[qi + 1]) { var pre = new Image(); pre.src = queue[qi + 1].i; }
    try { inp.focus({ preventScroll: true }); } catch (e) {}
  }

  function reveal(typed, why) {
    if (revealed) return;
    revealed = true;
    if (why.count) { saved[cur.id] = 1; store(); paintScore(); paintTabs(); }
    var v = $('verdict');
    v.className = 'verdict ' + why.cls;
    v.textContent = why.msg;
    var you = $('you');
    if (typed && typed.trim()) {
      you.textContent = 'You wrote: ' + typed.trim();
      you.hidden = false;
    } else {
      you.hidden = true;
    }
    $('correct').textContent = cur.n;
    var alt = $('alt');
    if (cur.a) { alt.textContent = 'The slide also prints: ' + cur.a; alt.hidden = false; }
    else alt.hidden = true;
    $('src').textContent = 'From ' + cur.s;
    $('reveal').hidden = false;
    $('bCheck').hidden = true;
    $('bShow').hidden = true;
    $('ans').disabled = true;
    $('card').classList.add('answered');
    hint('1 = I had it \u00b7 2 = I missed it');
    setTimeout(function () {
      try { $('reveal').scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    }, 220);
  }

  function check() {
    if (revealed) return;
    var typed = $('ans').value;
    var j = judge(typed, cur), why;
    if (!norm(typed)) why = { cls: 'off', msg: 'Nothing typed \u2014 here is the name.' };
    else if (!j.ok) why = { cls: 'off', msg: 'That is not the slide\u2019s name.' };
    else if (j.exact) why = { cls: 'good', msg: 'Same as the slide\u2019s name.' };
    else why = { cls: 'near', count: true, msg: 'Right \u2014 your spelling was off. The slide writes: ' + j.name };
    reveal(typed, why);
  }

  function mark(ok) {
    if (!revealed) return;
    saved[cur.id] = ok ? 1 : 0;
    store();
    paintScore();
    paintTabs();
    if (qi + 1 >= queue.length) { finish(); return; }
    qi++;
    render();
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
  }

  function finish() {
    var ok = 0, bad = 0;
    queue.forEach(function (it) {
      if (saved[it.id] === 1) ok++;
      else if (saved[it.id] === 0) bad++;
    });
    $('qwrap').hidden = true;
    $('done').hidden = false;
    $('doneText').textContent = 'That is the set: ' + ok + ' right, ' + bad + ' missed, out of ' + queue.length + '.';
    $('bOnlyMissed').hidden = !bad;
    hint(HINT_DEFAULT);
    paintScore();
  }

  function emptyState() {
    $('qwrap').hidden = true;
    $('done').hidden = false;
    $('doneText').textContent = 'No missed structures recorded yet. Work through a section first.';
    $('bOnlyMissed').hidden = true;
    $('bAgain').textContent = 'Start from the beginning';
    hint(HINT_DEFAULT);
  }

  /* ---------- controls ---------- */
  $('bCheck').onclick = check;
  $('bShow').onclick = function () { reveal('', { cls: 'off', msg: 'Answer shown.' }); };
  $('bRight').onclick = function () { mark(true); };
  $('bWrong').onclick = function () { mark(false); };
  $('bTheme').onclick = toggleTheme;
  $('bShuffle').onclick = function () { start(null); };
  $('bMistakes').onclick = function () { start('mistakes'); };
  $('bAgain').onclick = function () {
    $('bAgain').textContent = 'Run it again';
    start(sec === 'mistakes' ? 'all' : null);
  };
  $('bOnlyMissed').onclick = function () { start('mistakes'); };

  var armReset = 0;
  $('bReset').onclick = function () {
    var b = $('bReset');
    if (Date.now() - armReset > 4000) {
      armReset = Date.now();
      b.textContent = 'Tap again to clear';
      setTimeout(function () { b.textContent = 'Restart'; }, 4000);
      return;
    }
    saved = {};
    store();
    b.textContent = 'Restart';
    start('all');
  };

  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'ans' && e.key === 'Enter') { e.preventDefault(); check(); return; }
    if (!revealed) return;
    if (e.key === '1') { e.preventDefault(); mark(true); }
    else if (e.key === '2') { e.preventDefault(); mark(false); }
  });

  $('hBadge').textContent = ITEMS.length + ' structures';
  paintTheme();
  paintScore();
  start('all');
})();
