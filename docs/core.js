/* Spark core: content registry, safe DOM helpers, number helpers, storage.
   All content is rendered with textContent / createElement. No innerHTML is used anywhere. */
'use strict';
var SPARK = (function () {
  var S = { modules: [], topics: [], gens: {}, genList: [] };

  S.addModule = function (m) { S.modules.push(m); };
  S.addTopic = function (t) {
    (t.quiz || []).forEach(function (q, i) { q.id = t.id + ':q' + i; q.topic = t.id; });
    t.cards = (t.cards || []).map(function (c, i) { return { id: t.id + ':c' + i, f: c[0], b: c[1], topic: t.id }; });
    S.topics.push(t);
  };
  S.addGen = function (id, g) { g.id = id; S.gens[id] = g; S.genList.push(g); };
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
  function blank() { return { v: 1, read: {}, part: {}, best: {}, srs: {}, gen: {}, flags: [], days: [], quizzes: 0, exams: [] }; }
  S.load = function () {
    try { var d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === 1) return Object.assign(blank(), d); } catch (e) { /* ignore */ }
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
  var GAPS = [0, 1, 3, 7, 16, 35]; // days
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
