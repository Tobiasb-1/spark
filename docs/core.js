/* Spark core: content registry, safe DOM helpers, number helpers, storage.
   All content is rendered with textContent / createElement. No innerHTML is used anywhere. */
'use strict';
var SPARK = (function () {
  var S = { modules: [], topics: [], gens: Object.create(null), genList: [], terms: [], scenarios: [], prompts: [], sources: Object.create(null) };

  S.addModule = function (m) { S.modules.push(m); };
  S.addTopic = function (t) {
    (t.quiz || []).forEach(function (q, i) { q.id = t.id + ':q' + i; q.topic = t.id; });
    t.cards = (t.cards || []).map(function (c, i) { return { id: t.id + ':c' + i, f: c[0], b: c[1], topic: t.id }; });
    S.topics.push(t);
  };
  S.addTerms = function (list) { list.forEach(function (x) { S.terms.push({ term: x[0], def: x[1], topic: x[2] }); }); };
  S.addScenario = function (sc) { sc.steps.forEach(function (st, i) { st.id = sc.id + ':s' + i; st.topic = sc.topic; }); S.scenarios.push(sc); };
  S.addSources = function (map) { Object.keys(map).forEach(function (id) { S.sources[id] = map[id].slice(); }); };
  S.addPrompts = function (list) { list.forEach(function (p) { S.prompts.push(p); }); };
  S.addGen = function (id, g) { g.id = id; S.gens[id] = g; S.genList.push(g); };
  /* Find the lesson section that best covers a quiz question, by shared words and numbers.
     Used to link from quiz feedback back to the right part of the lesson. */
  function words(x) { return (String(x).toLowerCase().replace(/\*\*|\*/g, '').match(/[a-z\u00c0-\u024f][a-z0-9\u00c0-\u024f_-]{2,}|\d+(?:\.\d+)?/g) || []); }
  var COMMON = { 'the': 1, 'and': 1, 'for': 1, 'are': 1, 'its': 1, 'not': 1, 'can': 1, 'how': 1, 'why': 1, 'one': 1, 'two': 1, 'per': 1, 'all': 1, 'but': 1, 'has': 1, 'was': 1, 'you': 1, 'use': 1, 'that': 1, 'this': 1, 'with': 1, 'from': 1, 'what': 1, 'which': 1, 'when': 1, 'they': 1, 'your': 1, 'into': 1, 'than': 1, 'more': 1, 'less': 1, 'about': 1, 'only': 1, 'must': 1, 'each': 1, 'does': 1, 'have': 1, 'there': 1, 'their': 1, 'because': 1, 'means': 1, 'typical': 1, 'typically': 1, 'usually': 1 };
  S.sectionFor = function (q) {
    if (q._sec !== undefined) return q._sec;
    var t = S.topic(q.topic), best = null, bestScore = 0;
    if (t && q.s) { // a question can name its section by title
      var k = t.sections.findIndex(function (sec) { return sec.t === q.s; });
      if (k >= 0) return (q._sec = { topic: t.id, i: k, title: t.sections[k].t });
    }
    if (t) {
      if (!t._secText) t._secText = t.sections.map(function (sec) { return ' ' + words(sec.t + ' ' + JSON.stringify(sec.b)).join(' ') + ' '; });
      var key = words(q.q + ' ' + q.o[q.a] + ' ' + (q.why || '')).filter(function (w, i, a) { return !COMMON[w] && a.indexOf(w) === i; });
      t._secText.forEach(function (text, i) {
        var score = 0;
        key.forEach(function (w) {
          if (text.indexOf(' ' + w + ' ') < 0) return;
          // rarer words count for more: a word found in only one section is a strong hint
          var inN = t._secText.filter(function (x) { return x.indexOf(' ' + w + ' ') >= 0; }).length;
          score += 1 / inN;
        });
        if (score > bestScore) { bestScore = score; best = { topic: t.id, i: i, title: t.sections[i].t }; }
      });
    }
    q._sec = best;
    return best;
  };
  S.topic = function (id) { return S.topics.find(function (t) { return t.id === id; }); };
  S.module = function (id) { return S.modules.find(function (m) { return m.id === id; }); };

  /* ---------- random helpers for generators ---------- */
  S.R = {
    int: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
    pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    step: function (a, b, st) { var n = Math.round((b - a) / st); return +(a + st * Math.floor(Math.random() * (n + 1))).toFixed(6); },
    chance: function (p) { return Math.random() < p; }
  };

  /* ---------- numbers ---------- */
  S.fmt = function (x, sig) {
    if (!isFinite(x)) return String(x);
    sig = sig || 3;
    if (x === 0) return '0';
    return Number(x.toPrecision(sig)).toLocaleString('en-GB', { maximumSignificantDigits: sig });
  };
  S.parseNum = function (s) {
    if (typeof s !== 'string') return NaN;
    s = s.trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/×10\^?/i, 'e');
    if (/^-?[\d.]*,\d{1,2}$/.test(s) && s.indexOf('.') < 0) s = s.replace(',', '.'); // decimal comma like 0,85
    s = s.replace(/,/g, '');
    if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  };
  S.close = function (user, ans, tol) {
    tol = tol == null ? 0.02 : tol;
    if (ans === 0) return Math.abs(user) < 1e-9;
    return Math.abs(user - ans) <= tol * Math.abs(ans) + 1e-12;
  };

  /* ---------- DOM ---------- */
  function el(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') e.textContent = v;
      else if (k === 'cls') e.className = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(e, x); }); return; }
    if (typeof c === 'string' || typeof c === 'number') { e.appendChild(document.createTextNode(String(c))); return; }
    e.appendChild(c);
  }
  /* inline markup: **bold** and *italic* only, built as DOM nodes */
  function rich(tag, text, attrs) {
    var e = el(tag, attrs);
    String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).forEach(function (part) {
      if (!part) return;
      if (part.slice(0, 2) === '**') e.appendChild(el('strong', { text: part.slice(2, -2) }));
      else if (part[0] === '*' && part.length > 2) e.appendChild(el('em', { text: part.slice(1, -1) }));
      else e.appendChild(document.createTextNode(part));
    });
    return e;
  }
  S.el = el; S.rich = rich;

  /* ---------- storage (this phone only) ---------- */
  var KEY = 'spark.v1';
  var GAPS = [0, 1, 3, 7, 16, 35]; // spaced-repetition gaps in days
  function blank() { return { v: 1, read: {}, part: {}, best: {}, srs: {}, gen: {}, flags: [], days: [], quizzes: 0, exams: [], scen: {} }; }
  /* Rebuild progress data field by field, keeping only the expected shapes.
     Used for both saved data and imported backups, so a damaged or hostile file
     can never break a screen or add unexpected properties. */
  var ID = /^[A-Za-z0-9:_-]{1,40}$/, DAY = /^\d{4}-\d{2}-\d{2}$/;
  function num(x) { x = +x; return isFinite(x) ? x : 0; }
  function str(x, max) { return typeof x === 'string' ? x.slice(0, max) : ''; }
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function map(src, fn) {
    var out = {}, n = 0;
    if (isObj(src)) Object.keys(src).forEach(function (k) { if (n < 5000 && ID.test(k) && k !== '__proto__') { var v = fn(src[k]); if (v !== undefined) { out[k] = v; n++; } } });
    return out;
  }
  S.clean = function (d) {
    var c = blank();
    if (!isObj(d)) return c;
    c.read = map(d.read, num); c.part = map(d.part, function (v) { return Math.max(0, Math.min(50, num(v) | 0)); });
    c.best = map(d.best, function (v) { return Math.max(0, Math.min(1, num(v))); });
    c.srs = map(d.srs, function (v) { return isObj(v) ? { b: Math.max(0, Math.min(GAPS.length - 1, num(v.b) | 0)), due: num(v.due) } : undefined; });
    c.gen = map(d.gen, function (v) { return isObj(v) ? { n: Math.max(0, num(v.n) | 0), r: Math.max(0, num(v.r) | 0) } : undefined; });
    c.flags = (Array.isArray(d.flags) ? d.flags : []).filter(isObj).slice(0, 500).map(function (f) { return { where: str(f.where, 200), note: str(f.note, 2000), at: str(f.at, 30) }; });
    c.days = (Array.isArray(d.days) ? d.days : []).filter(function (x) { return typeof x === 'string' && DAY.test(x); }).slice(-400);
    c.quizzes = Math.max(0, num(d.quizzes) | 0);
    c.scen = map(d.scen, function (v) { return Math.max(0, Math.min(1, num(v))); });
    c.exams = (Array.isArray(d.exams) ? d.exams : []).filter(isObj).slice(-50).map(function (e) { return { d: str(e.d, 10), r: Math.max(0, num(e.r) | 0), n: Math.max(1, num(e.n) | 0) }; });
    return c;
  };
  S.load = function () {
    try { var d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === 1) return S.clean(d); } catch (e) { /* ignore */ }
    return blank();
  };
  S.data = S.load();
  S.save = function () { try { localStorage.setItem(KEY, JSON.stringify(S.data)); } catch (e) { /* storage full or blocked */ } };
  S.validate = function (d) {
    if (!d || typeof d !== 'object' || d.v !== 1) return false;
    var objs = ['read', 'part', 'best', 'srs', 'gen'];
    for (var i = 0; i < objs.length; i++) if (d[objs[i]] && (typeof d[objs[i]] !== 'object' || Array.isArray(d[objs[i]]))) return false;
    if (d.flags && !Array.isArray(d.flags)) return false;
    if (d.days && !Array.isArray(d.days)) return false;
    return true;
  };
  S.today = function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  S.markDay = function () { var t = S.today(); if (S.data.days.indexOf(t) < 0) { S.data.days.push(t); if (S.data.days.length > 400) S.data.days.shift(); S.save(); } };
  S.streak = function () {
    var set = {}; S.data.days.forEach(function (d) { set[d] = 1; });
    var n = 0, d = new Date();
    if (!set[S.today()]) d.setDate(d.getDate() - 1);
    for (;;) {
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (!set[k]) break; n++; d.setDate(d.getDate() - 1);
    }
    return n;
  };

  /* ---------- spaced repetition (Leitner boxes) ---------- */
  S.srsAnswer = function (id, correct) {
    var s = S.data.srs[id] || { b: 0, due: 0 };
    s.b = correct ? Math.min(s.b + 1, GAPS.length - 1) : 0;
    s.due = Date.now() + GAPS[s.b] * 864e5 - 36e5; // an hour early so "tomorrow" means tomorrow
    if (!correct) s.due = Date.now();
    S.data.srs[id] = s; S.save();
  };
  S.srsAdd = function (id) { if (!S.data.srs[id]) { S.data.srs[id] = { b: 0, due: Date.now() }; } };
  S.dueIds = function () { var now = Date.now(); return Object.keys(S.data.srs).filter(function (k) { return S.data.srs[k].due <= now; }); };

  S.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  return S;
})();
