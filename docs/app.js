/* Spark app: screens and navigation. */
'use strict';
(function () {
  var S = SPARK, el = S.el, rich = S.rich;
  var view = document.getElementById('view');
  var cleanup = null;

  function clear() { if (cleanup) { cleanup(); cleanup = null; } while (view.firstChild) view.removeChild(view.firstChild); }
  // Nav, top and foot strips run the full width of the screen; everything else sits in the page column.
  // A screen with a foot strip (lessons and questions) hides the tab bar so its buttons take that place.
  function show() {
    clear();
    var page = el('div', { cls: 'page' }), foot = null;
    (function put(c) {
      if (!c) return;
      if (Array.isArray(c)) return c.forEach(put);
      if (c.classList.contains('nav') || c.classList.contains('top')) view.appendChild(c);
      else if (c.classList.contains('foot')) foot = c;
      else page.appendChild(c);
    })(Array.prototype.slice.call(arguments));
    view.appendChild(page); if (foot) view.appendChild(foot);
    document.body.classList.toggle('focus', !!foot);
    window.scrollTo(0, 0);
  }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function btn(label, fn, cls) { return el('button', { type: 'button', cls: 'btn ' + (cls || ''), onclick: fn, text: label }); }
  function link(label, href, cls) { return el('a', { href: href, cls: 'btn ' + (cls || ''), text: label }); }
  function topicsOf(mid) { return S.topics.filter(function (t) { return t.mod === mid; }); }
  function isRead(t) { return !!S.data.read[t.id]; }
  function pct(n) { return Math.round(n * 100) + '%'; }
  function meter(frac) { var i = el('i'); i.style.width = Math.round(Math.max(0, Math.min(1, frac)) * 100) + '%'; return el('div', { cls: 'meter' }, i); }
  function gensFor(topics) { var ids = []; topics.forEach(function (t) { (t.gens || []).forEach(function (g) { if (S.gens[g] && ids.indexOf(g) < 0) ids.push(g); }); }); return ids.map(function (g) { return S.gens[g]; }); }
  function readTopics() { return S.topics.filter(isRead); }

  function activity() { S.markDay(); }
  function fill(node, kids) { while (node.firstChild) node.removeChild(node.firstChild); [].concat(kids).forEach(function (k) { if (k) node.appendChild(k); }); return node; }

  /* ---------- drawings ---------- */
  function svg(tag, attrs) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] != null) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); } });
    for (var i = 2; i < arguments.length; i++) [].concat(arguments[i]).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  var ICONS = {
    gear: ['M4 7h9M17 7h3M4 17h3M11 17h9', 'M13 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M7 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
    back: ['m15 5-7 7 7 7'], next: ['m9 5 7 7-7 7'], down: ['m6 9 6 6 6-6'], close: ['M6 6l12 12M18 6 6 18']
  };
  function icon(name) { return svg('svg', { 'class': 'icon', viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' }, ICONS[name].map(function (d) { return svg('path', { d: d }); })); }
  // A module drawn as a single-line diagram: supply, busbar, and one way per topic. A closed breaker means the topic is read.
  function board(m, now) {
    var ts = topicsOf(m.id), n = ts.length, w = 350 / n, r = Math.min(18, w / 2 - 3), readN = ts.filter(isRead).length;
    var g = svg('svg', { 'class': 'board', viewBox: '0 0 350 186', role: 'group', 'aria-label': 'Module ' + m.n + ' as a switchboard: ' + readN + ' of ' + n + ' topics read' },
      svg('path', { d: 'M175 0v5M175 41v13', 'class': 'live' }), svg('circle', { cx: 175, cy: 16, r: 11, 'class': 'live' }), svg('circle', { cx: 175, cy: 30, r: 11, 'class': 'live' }),
      svg('path', { d: 'M8 58h334', 'class': 'live bus' }));
    ts.forEach(function (t, i) {
      var x = Math.round(w * (i + 0.5)), done = isRead(t), cur = t === now, st = done ? 'done' : cur ? 'now' : 'open';
      g.appendChild(svg('a', { href: topicHref(t), 'class': 'way-' + st, 'aria-label': 'Topic ' + (i + 1) + ': ' + t.title + (done ? ', read' : cur ? ', next' : ', not read yet') },
        svg('rect', { x: x - w / 2, y: 64, width: w, height: 122, 'class': 'hit' }),
        svg('path', { d: 'M' + x + ' 62v34', 'class': 'in' }),
        st === 'open' ? svg('path', { d: 'M' + x + ' 118 ' + (x - 14) + ' 98', 'class': 'out' }) : svg('rect', { x: x - 10, y: 95, width: 20, height: 23, 'class': 'cb' }),
        svg('path', { d: 'M' + x + ' 120v' + (40 - r - 1), 'class': 'out' }),
        svg('circle', { cx: x, cy: 160, r: r, 'class': 'load' }), svg('text', { x: x, y: 166, 'text-anchor': 'middle', text: String(i + 1) })));
    });
    return g;
  }
  // Power triangle: P along the bottom, Q up the side, S along the slope.
  function triangle(d) {
    return svg('svg', { 'class': 'tri', viewBox: '0 0 350 204', role: 'img', 'aria-label': 'Right-angled triangle. ' + d.p + ' along the bottom, ' + d.q + ' up the side, ' + d.s + ' along the slope. The angle between P and S is φ.' },
      svg('path', { d: 'M54 164h192V20z', 'class': 'area' }), svg('path', { d: 'M230 164v-16h16M94 164a40 40 0 0 0-8-24', 'class': 'thin' }),
      svg('path', { d: 'M54 164h192', 'class': 'p' }), svg('path', { d: 'M246 164V20', 'class': 'q' }), svg('path', { d: 'M54 164 246 20', 'class': 's' }),
      svg('text', { x: 104, y: 153, text: 'φ' }), svg('text', { x: 150, y: 193, 'text-anchor': 'middle', 'class': 'tp', text: d.p }),
      svg('text', { x: 260, y: 98, 'class': 'tq', text: d.q }), svg('text', { x: 136, y: 78, 'text-anchor': 'end', 'class': 'ts', text: d.s }));
  }

  /* ---------- page furniture ---------- */
  // Sticky strip with a back or close button. `to` is an address or a function.
  function navBar(to, label, right, ic) {
    var inner = [icon(ic || 'back'), el('span', { text: label })];
    return el('div', { cls: 'nav' }, el('div', { cls: 'in' },
      typeof to === 'function' ? el('button', { type: 'button', cls: 'navback', onclick: to }, inner) : el('a', { href: to, cls: 'navback' }, inner),
      right ? el('span', { cls: 'navright' }, right) : null));
  }
  function top() { var d = el('div', { cls: 'in' }); for (var i = 0; i < arguments.length; i++) [].concat(arguments[i]).forEach(function (c) { if (c) d.appendChild(c); }); return el('header', { cls: 'top' }, d); }
  function titled(h, sub) { return top(el('h1', { text: h }), sub ? el('p', { cls: 'mute', text: sub }) : null); }
  function foot() { var d = el('div', { cls: 'in' }); for (var i = 0; i < arguments.length; i++) if (arguments[i]) d.appendChild(arguments[i]); return el('div', { cls: 'foot' }, d); }
  // Position in a set: one block per step, or a plain bar when there are too many to see. `at` counts from 0.
  function segs(at, n) {
    if (n > 15) return meter(at / n);
    var d = el('div', { cls: 'segs', 'aria-hidden': 'true' });
    for (var i = 0; i < n; i++) d.appendChild(el('i', { cls: i < at ? 'on' : i === at ? 'cur' : '' }));
    return d;
  }
  function row(t, sub, href) { return el('a', { cls: 'item', href: href }, el('div', null, el('div', { cls: 't', text: t }), sub ? el('div', { cls: 's', text: sub }) : null), icon('next')); }
  function result(small, big, frac, text) { return top(el('p', { cls: 'mute', text: small }), el('h1', { cls: 'big', text: big }), meter(frac), text ? el('p', { text: text }) : null); }

  // The course as a riser: one block per module, opening to show its ways. rowsFor(module) returns the ways, or none to leave the module out.
  function riser(rowsFor, subFor, openId) {
    var nt = nextTopic(), opened = null;
    var list = el('div', { cls: 'riser' }, S.modules.map(function (m) {
      var rows = rowsFor(m); if (!rows.length) return null;
      var ts = topicsOf(m.id), r = ts.filter(isRead).length;
      var st = r === ts.length ? 'done' : nt && nt.mod === m.id ? 'now' : r ? 'part' : 'open';
      var open = m.id === openId, ways = el('div', { cls: 'ways' + (open ? '' : ' hidden'), id: 'ways-' + m.id }, el('p', { cls: 'small mute', text: m.blurb }), rows);
      var head = el('button', { type: 'button', cls: 'rhead', 'aria-expanded': String(open), 'aria-controls': 'ways-' + m.id, onclick: function () {
        var now = ways.classList.toggle('hidden'); head.setAttribute('aria-expanded', String(!now));
      } }, el('span', { cls: 'num2', text: String(m.n) }), el('span', { cls: 'rt' }, el('span', { cls: 't', text: m.title }), el('span', { cls: 's', text: subFor(m, ts, r) })), icon('down'));
      var sec = el('section', { cls: 'rmod ' + st }, head, ways);
      if (open) opened = sec;
      return sec;
    }));
    list.opened = opened;
    return list;
  }
  function way(t, sub, href, st) { return el('a', { cls: 'way ' + (st || ''), href: href }, el('span', { cls: 't', text: t }), el('span', { cls: 's', text: sub })); }
  function count(n, one) { return n + ' ' + one + (n === 1 ? '' : 's'); }

  /* ---------- report a problem ---------- */
  function reportBox(where) {
    var ta = el('textarea', { 'aria-label': 'What looks wrong?', placeholder: 'What looks wrong? This is saved on your phone; send the list to Claude from Settings.' });
    var msg = el('p', { cls: 'small mute' });
    return el('details', { cls: 'report' }, el('summary', { text: 'Something look wrong?' }), ta,
      el('div', { cls: 'row' }, btn('Save note', function () {
        var t = ta.value.trim(); if (!t) return;
        S.data.flags.push({ where: where, note: t.slice(0, 2000), at: new Date().toISOString() }); S.save();
        ta.value = ''; msg.textContent = 'Saved. Thanks, it is listed under Settings.';
      }, 'quiet')), msg);
  }

  /* ---------- lesson blocks ---------- */
  function block(b) {
    if (typeof b === 'string') return rich('p', b);
    if (b.h) return rich('h3', b.h);
    if (b.p) return rich('p', b.p);
    if (b.ul) return el('ul', null, b.ul.map(function (x) { return rich('li', x); }));
    if (b.ol) return el('ol', null, b.ol.map(function (x) { return rich('li', x); }));
    if (b.an) return el('div', { cls: 'analogy' }, el('div', { cls: 'lab', text: 'Think of it like this' }), [].concat(b.an).map(function (x) { return rich('p', x); }));
    if (b.job) return el('div', { cls: 'job' }, el('div', { cls: 'lab', text: 'On the job' }), [].concat(b.job).map(function (x) { return rich('p', x); }));
    if (b.diff) return el('div', { cls: 'job' }, el('div', { cls: 'lab', text: 'Coming from electronics' }), [].concat(b.diff).map(function (x) { return rich('p', x); }));
    if (b.warn) return el('div', { cls: 'warnbox' }, el('div', { cls: 'lab', text: 'Common mistakes' }), el('ul', null, [].concat(b.warn).map(function (x) { return rich('li', x); })));
    if (b.tri) return triangle(b.tri);
    if (b.f) {
      var tb = b.where ? el('table', null, el('tbody', null, b.where.map(function (w) { return el('tr', null, el('td', { text: w[0] }), rich('td', w[1])); }))) : null;
      return el('div', { cls: 'formula' }, el('div', { cls: 'eq', text: b.f }), tb, b.note ? rich('p', b.note, { cls: 'small' }) : null);
    }
    if (b.ex) {
      var e = b.ex;
      return el('div', { cls: 'example' }, el('div', { cls: 'lab', text: e.t ? 'Worked example: ' + e.t : 'Worked example' }), rich('p', e.q),
        el('ol', null, e.s.map(function (x) { return rich('li', x); })), e.a ? rich('p', '**Answer:** ' + e.a) : null);
    }
    if (b.tbl) {
      return el('table', { cls: 'tbl' }, el('thead', null, el('tr', null, b.tbl.head.map(function (x) { return el('th', { text: x }); }))),
        el('tbody', null, b.tbl.rows.map(function (r) { return el('tr', null, r.map(function (x) { return rich('td', x); })); })));
    }
    if (b.check) { var box = el('div', { cls: 'card' }, el('div', { cls: 'lab small mute', text: 'Quick check' })); mcq(box, b.check, function () {}); return box; }
    if (b.screen) {
      // A mock software results window (made up for learning, not a real screenshot).
      var sc = b.screen;
      return el('div', { cls: 'screen' },
        el('div', { cls: 'bar' }, el('span', { cls: 'dots', 'aria-hidden': 'true', text: '● ● ●' }), el('span', { text: sc.app })),
        el('div', { cls: 'win' }, sc.title ? el('div', { cls: 'wtitle', text: sc.title }) : null,
          // One card per result row, so every column is readable on a phone. A value starting with ! is flagged as a failure.
          sc.rows.map(function (r) {
            var cell = function (x) { var s = String(x), bad = /^!/.test(s); return { bad: bad, text: bad ? s.slice(1) : s }; };
            var first = cell(r[0]), anyBad = r.some(function (x) { return /^!/.test(String(x)); });
            return el('div', { cls: 'srow' + (anyBad ? ' bad' : '') }, el('div', { cls: 'sname', text: first.text }),
              el('dl', null, r.slice(1).map(function (x, i) { var c = cell(x); return [el('dt', { text: sc.head[i + 1] }), el('dd', { cls: c.bad ? 'flag' : null, text: c.text })]; })));
          }),
          sc.foot ? el('div', { cls: 'small mute', text: sc.foot }) : null),
        el('div', { cls: 'small mute cap', text: 'Mock-up made for Spark. Real software looks different but shows the same kind of results.' }));
    }
    if (b.sld) {
      // A simple single-line diagram drawn as a vertical chain of equipment, then the outgoing ways.
      var d = b.sld;
      return el('div', { cls: 'sld', role: 'img', 'aria-label': 'Single-line diagram: ' + d.chain.join(', then ') },
        d.title ? el('div', { cls: 'wtitle', text: d.title }) : null,
        d.chain.map(function (x, i) { return el('div', { cls: 'node' + (i ? ' wire' : '') }, el('span', { text: x })); }),
        d.ways ? el('div', { cls: 'ways' }, d.ways.map(function (x) { return el('div', { cls: 'way' }, el('span', { text: x })); })) : null);
    }
    return null;
  }

  /* ---------- question widgets ---------- */
  // Multiple choice. Options are shuffled; q.a is the index of the right one in q.o.
  // qbox: where the question itself goes (the top strip on question screens, otherwise the same box).
  // exam: { given, item } marks an exam question: no feedback, and going back shows the same order and choice.
  function mcq(box, q, done, exam, qbox) {
    var order = (exam && exam.item.order) || S.shuffle(q.o.map(function (_, i) { return i; }));
    if (exam) exam.item.order = order;
    (qbox || box).appendChild(question(q.q));
    var wrap = el('div', { cls: 'opts' }), answered = false, buttons = [];
    var fb = el('div', { role: 'status' });
    order.forEach(function (oi, pos) {
      var b = el('button', { type: 'button', cls: 'opt' }, el('span', { cls: 'let', text: 'ABCDEF'[pos] }), rich('span', q.o[oi], { cls: 'ot' }));
      if (exam && exam.given === oi) { b.classList.add('sel'); b.setAttribute('aria-pressed', 'true'); }
      b.addEventListener('click', function () {
        if (answered) return;
        if (exam) { buttons.forEach(function (x) { x.classList.remove('sel'); x.setAttribute('aria-pressed', 'false'); }); b.classList.add('sel'); b.setAttribute('aria-pressed', 'true'); done(oi === q.a, oi); return; }
        answered = true;
        buttons.forEach(function (x, k) {
          var right = order[k] === q.a;
          if (right) x.classList.add('right'); else if (x === b) x.classList.add('wrong');
          if (right || x === b) x.appendChild(el('span', { cls: 'tag', text: right ? 'Right answer' : 'Your answer' }));
          x.disabled = true;
        });
        var ok = oi === q.a;
        fb.className = 'fb ' + (ok ? 'good' : 'bad');
        fb.appendChild(el('div', { cls: 'v', text: ok ? 'Correct' : 'Not quite' }));
        if (q.why) fb.appendChild(rich('p', q.why));
        lessonLink(fb, q);
        done(ok);
        fb.scrollIntoView({ block: 'nearest' });
      });
      buttons.push(b); wrap.appendChild(b);
    });
    box.appendChild(wrap); box.appendChild(fb);
  }
  function question(text) { return rich('div', text, { cls: 'q' + (text.length > 150 ? ' long' : ''), role: 'heading', 'aria-level': '1' }); }
  // Link from a quiz question back to the lesson section that covers it.
  function lessonLink(box, q) {
    if (!q.topic) return;
    var sec = S.sectionFor(q); if (!sec) return;
    box.appendChild(el('p', { cls: 'small' }, el('a', { href: '#/topic/' + sec.topic + '/' + sec.i, text: 'Read this in the lesson: ' + sec.title + ' ›' })));
  }
  function solution(inst) {
    return el('div', null, el('ol', null, inst.steps.map(function (s) { return rich('li', s); })), rich('p', '**Answer:** ' + S.fmt(inst.a, inst.sig) + (inst.unit ? ' ' + inst.unit : '')));
  }
  // Number answer from a generator instance {q, a, unit, steps, tol}
  function numeric(box, inst, done, deferred, qbox) {
    (qbox || box).appendChild(question(inst.q));
    box.appendChild(el('p', { cls: 'small mute', text: 'Give your answer to ' + (inst.sig || 3) + ' significant figures.' }));
    var input = el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Your answer' });
    var fb = el('div');
    var row = el('div', { cls: 'num' }, input, el('span', { cls: 'unit', text: inst.unit || '' }));
    box.appendChild(row);
    if (deferred) { input.addEventListener('input', function () { var v = S.parseNum(input.value); done(!isNaN(v) && S.close(v, inst.a, inst.tol), input.value); }); return { focus: function () { input.focus(); } }; }
    var answered = false;
    function check() {
      if (answered) return;
      var v = S.parseNum(input.value);
      if (isNaN(v)) { fb.className = 'fb bad'; while (fb.firstChild) fb.removeChild(fb.firstChild); fb.appendChild(el('p', { text: 'Type a number, for example 13.0 or 2.5e3.' })); return; }
      answered = true; input.disabled = true; cb.classList.add('hidden'); sb.classList.add('hidden');
      var ok = S.close(v, inst.a, inst.tol);
      while (fb.firstChild) fb.removeChild(fb.firstChild);
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.appendChild(el('div', { cls: 'v', text: ok ? 'Correct' : 'Not quite. You put ' + input.value.trim() }));
      fb.appendChild(solution(inst));
      done(ok);
      fb.scrollIntoView({ block: 'nearest' });
    }
    function reveal() { input.value = ''; answered = true; input.disabled = true; cb.classList.add('hidden'); sb.classList.add('hidden'); fb.className = 'fb bad'; fb.appendChild(el('div', { cls: 'v', text: 'Here is how to do it' })); fb.appendChild(solution(inst)); done(false); fb.scrollIntoView({ block: 'nearest' }); }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    var cb = btn('Check', check), sb = btn('Show me', reveal, 'alt');
    box.appendChild(el('div', { cls: 'row' }, cb, sb));
    box.appendChild(fb);
    return { focus: function () { input.focus(); } };
  }
  function makeInst(g) { var inst = g.make(S.R); inst.gen = g.id; inst.topic = g.topic; return inst; }

  /* ---------- TODAY ---------- */
  function nextTopic() {
    for (var i = 0; i < S.topics.length; i++) if (!isRead(S.topics[i])) return S.topics[i];
    return null;
  }
  function topicHref(t) { return '#/topic/' + t.id + '/' + (isRead(t) ? 0 : (S.data.part[t.id] || 0)); }
  // The quiz most worth doing: the latest topic read but not tested, otherwise the weakest score under 80%.
  function quizToDo() {
    var rt = readTopics(), un = rt.filter(function (t) { return S.data.best[t.id] == null; }).sort(function (a, b) { return S.data.read[b.id] - S.data.read[a.id]; });
    if (un.length) return { t: un[0], s: 'Read, but not tested yet' };
    var weak = rt.filter(function (t) { return S.data.best[t.id] < 0.8; }).sort(function (a, b) { return S.data.best[a.id] - S.data.best[b.id]; });
    return weak.length ? { t: weak[0], s: 'Best so far ' + pct(S.data.best[weak[0].id]) + ', worth another go' } : null;
  }
  function today() {
    var done = readTopics().length, due = S.dueIds().filter(findItem).length, nt = nextTopic(), days = S.streak(), quizNext = quizToDo();
    var brand = el('div', { cls: 'nav' }, el('div', { cls: 'in' }, el('span', { cls: 'brand' }, el('span', { cls: 'bolt', 'aria-hidden': 'true' }), 'Spark'),
      el('span', { cls: 'navright' }, days ? count(days, 'day') + ' in a row' : null, el('a', { cls: 'iconbtn', href: '#/settings', 'aria-label': 'Settings and backup' }, icon('gear')))));
    var head;
    if (nt) {
      var m = S.module(nt.mod), at = S.data.part[nt.id] || 0;
      head = top(board(m, nt), el('p', { cls: 'mute', text: 'Module ' + m.n + ': ' + m.title }), el('h1', { text: nt.title }), at ? null : el('p', { cls: 'mute', text: nt.intro }),
        link(at ? 'Carry on with part ' + (at + 1) + ' of ' + nt.sections.length : 'Start this topic', topicHref(nt), 'wide live'));
    } else head = top(el('h1', { text: 'Every topic read' }), el('p', { cls: 'mute', text: 'Keep it fresh with review cards and mock exams.' }), link('Take a mock exam', '#/exam', 'wide live'));
    var n = Math.min(due, 30);
    show(brand, head, el('div', { cls: 'rows' },
      due ? row('Review ' + count(due, 'card'), n < due ? 'The first ' + n + ' take about ' + count(Math.ceil(n / 3), 'minute') : 'About ' + count(Math.ceil(n / 3), 'minute'), '#/review') : null,
      quizNext ? row('Quiz: ' + quizNext.t.title, quizNext.s, '#/quiz/' + quizNext.t.id) : null,
      row('See the whole course', S.modules.length + ' modules, from the basics to full designs', '#/course')),
      el('p', { cls: 'tally' }, el('b', { text: String(done) }), ' of ' + S.topics.length + ' topics read'));
  }

  /* ---------- COURSE ---------- */
  function course(openId) {
    var nt = nextTopic(), done = readTopics().length;
    function topicRow(t) {
      var best = S.data.best[t.id], at = S.data.part[t.id];
      if (isRead(t)) return way(t.title, best != null ? 'Quiz ' + pct(best) : 'Quiz next', topicHref(t), 'done');
      return way(t.title, at ? 'Part ' + (at + 1) : t.mins + ' min', topicHref(t), t === nt ? 'now' : 'open');
    }
    var tree = riser(function (m) { return topicsOf(m.id).map(topicRow); }, function (m, ts, r) { return r === ts.length ? 'All ' + r + ' read' : r ? r + ' of ' + ts.length + ' read' : count(ts.length, 'topic'); }, openId || (nt ? nt.mod : null));
    var found = el('div', { cls: 'hidden' });
    var search = searchBox('Search topics, e.g. earthing', function (qs) {
      tree.classList.toggle('hidden', !!qs); found.classList.toggle('hidden', !qs);
      if (!qs) return;
      var hits = S.topics.filter(function (t) { return squash(t.title + ' ' + t.intro + ' ' + S.module(t.mod).title).indexOf(qs) >= 0; });
      fill(found, hits.length ? hits.map(function (t) { return row(t.title, 'Module ' + S.module(t.mod).n + ': ' + S.module(t.mod).title, topicHref(t)); }) : el('p', { cls: 'mute', text: 'No topics match that search.' }));
    });
    show(titled('Course', done + ' of ' + S.topics.length + ' topics read'), search, tree, found,
      el('p', { cls: 'small mute', text: 'New topics and questions are added from time to time. The app updates itself when they arrive.' }));
    if (openId && tree.opened) tree.opened.scrollIntoView({ block: 'start' });
  }

  function topicView(id, part) {
    var t = S.topic(id); if (!t) return go('#/course');
    var n = t.sections.length; part = Math.max(0, Math.min(n, part | 0));
    var m = S.module(t.mod), base = '#/topic/' + id + '/';
    var nav = navBar('#/course/' + t.mod, 'Course', part < n ? 'Part ' + (part + 1) + ' of ' + n : 'Recap');
    var body = el('article', { cls: 'lesson' });
    var kicker = el('p', { cls: 'mute', text: t.title });
    if (part < n) {
      var s = t.sections[part], blocks = s.b, pic = null;
      if (blocks[0] && blocks[0].tri) { pic = block(blocks[0]); blocks = blocks.slice(1); }
      var head = top(segs(part, n), part ? kicker : el('p', { cls: 'mute', text: 'Module ' + m.n + ': ' + m.title }), part ? null : el('p', { cls: 'topic', text: t.title }), rich('h1', s.t, { cls: part ? '' : 'sub' }), pic);
      blocks.forEach(function (b) { var x = block(b); if (x) body.appendChild(x); });
      S.data.part[t.id] = part; S.save();
      body.appendChild(reportBox('Lesson: ' + t.title + ', part ' + (part + 1)));
      return show(nav, head, body, foot(part > 0 ? link('Back', base + (part - 1), 'alt') : null, link(part + 1 < n ? 'Next' : 'Finish', base + (part + 1), 'grow')));
    }
    if (!S.data.read[t.id]) { S.data.read[t.id] = Date.now(); t.cards.forEach(function (c) { S.srsAdd(c.id); }); S.save(); activity(); }
    body.appendChild(el('ul', null, t.recap.map(function (x) { return rich('li', x); })));
    body.appendChild(el('p', { cls: 'small mute', text: t.cards.length + ' flashcards from this topic have been added to Review.' }));
    if ((t.gens || []).length) body.appendChild(link('Practise the maths', '#/practise/topic:' + id, 'quiet wide'));
    var src = S.sources[t.id] || [];
    if (src.length) body.appendChild(el('details', { cls: 'report' }, el('summary', { text: 'Checked against' }),
      el('p', { cls: 'small mute', text: 'Every fact in this lesson was checked in December 2026. These are the sources the facts come from, if you want to read further. Values called "typical" or "about" vary from job to job.' }),
      el('ul', { cls: 'small' }, src.map(function (x) { return el('li', { text: x }); }))));
    body.appendChild(reportBox('Lesson: ' + t.title + ' (recap)'));
    show(nav, top(segs(n, n), kicker, el('h1', { text: 'Recap' })), body, foot(link('Back', base + (n - 1), 'alt'), link('Take the quiz', '#/quiz/' + id, 'grow')));
  }

  /* ---------- PRACTISE ---------- */
  function practise() {
    var due = S.dueIds().filter(findItem).length;
    show(titled('Practise', 'Test what you have read. Anything you miss comes back in Review.'), el('div', { cls: 'rows' },
      row('Quiz a topic', '10 questions, marked as you go', '#/quiz'),
      row('Maths practice', 'New numbers every time, with full working', '#/maths'),
      row('Mock exam', 'Timed and mixed, answers at the end', '#/exam'),
      row('Review', due ? count(due, 'card') + ' ready now' : 'Flashcards and questions you missed', '#/review')));
  }
  function maths() {
    var rt = readTopics();
    show(navBar('#/practise', 'Practise'), titled('Maths practice', 'The numbers change every time, and every answer comes with the full working.'),
      el('div', { cls: 'grid2' }, link('Topics I\u2019ve read', '#/practise/read', rt.length ? '' : 'quiet'), link('Everything', '#/practise/all', 'quiet')),
      riser(function (m) {
        return gensFor(topicsOf(m.id)).map(function (g) { var st = S.data.gen[g.id]; return way(g.title, st ? st.r + ' of ' + st.n + ' right' : 'Not tried', '#/practise/' + g.id, st ? 'done' : 'open'); });
      }, function (m) { return count(gensFor(topicsOf(m.id)).length, 'question type'); }, null));
  }
  function practiseRun(key) {
    var pool;
    if (key === 'all') pool = S.genList;
    else if (key === 'read') { pool = gensFor(readTopics()); if (!pool.length) pool = S.genList; }
    else if (key.indexOf('topic:') === 0) { var t = S.topic(key.slice(6)); pool = t ? gensFor([t]) : []; }
    else pool = S.gens[key] ? [S.gens[key]] : [];
    if (!pool.length) return go('#/maths');
    var right = 0, tried = 0;
    var score = el('span');
    function next() {
      score.textContent = right + ' of ' + tried + ' right';
      var g = S.R.pick(pool), inst = makeInst(g);
      var box = el('div'), head = top(el('p', { cls: 'mute', text: g.title }));
      var nextBtn = foot(btn('Next question', next, 'grow')); nextBtn.classList.add('hidden');
      var w = numeric(box, inst, function (ok) {
        tried++; if (ok) right++; score.textContent = right + ' of ' + tried + ' right';
        var st = S.data.gen[g.id] || { n: 0, r: 0 }; st.n++; if (ok) st.r++; S.data.gen[g.id] = st; S.save(); activity();
        nextBtn.classList.remove('hidden');
      }, false, head.firstChild);
      box.appendChild(reportBox('Practice: ' + g.title + ' | ' + inst.q + ' | answer ' + S.fmt(inst.a, inst.sig) + ' ' + (inst.unit || '')));
      show(navBar(key.indexOf('topic:') === 0 ? '#/topic/' + key.slice(6) + '/0' : '#/maths', key.indexOf('topic:') === 0 ? 'Lesson' : 'Maths practice', score), head, box, nextBtn);
      w.focus();
    }
    next();
  }

  /* ---------- QUIZ ---------- */
  function quiz() {
    var nt = nextTopic();
    show(navBar('#/practise', 'Practise'), titled('Quiz a topic', '10 questions on one topic, marked as you go. Questions you miss come back in Review.'),
      riser(function (m) {
        return topicsOf(m.id).map(function (t) { var best = S.data.best[t.id]; return way(t.title, best != null ? 'Best ' + pct(best) : isRead(t) ? 'Ready' : 'Read first', '#/quiz/' + t.id, best != null ? 'done' : 'open'); });
      }, function (m, ts) { var d = ts.filter(function (t) { return S.data.best[t.id] != null; }).length; return d ? d + ' of ' + ts.length + ' tried' : count(ts.length, 'quiz').replace('quizs', 'quizzes'); }, nt ? nt.mod : null));
  }
  function buildSet(topics, n, genShare) {
    var mc = [], gs = gensFor(topics);
    topics.forEach(function (t) { mc = mc.concat(t.quiz || []); });
    var nGen = gs.length ? Math.round(n * genShare) : 0;
    var picks = S.shuffle(mc).slice(0, n - nGen).map(function (q) { return { kind: 'mc', q: q }; });
    nGen = n - picks.length; if (!gs.length) nGen = 0;
    for (var i = 0; i < nGen; i++) picks.push({ kind: 'num', inst: makeInst(S.R.pick(gs)) });
    return S.shuffle(picks);
  }
  function quizRun(id) {
    var t = S.topic(id); if (!t) return go('#/quiz');
    var set = buildSet([t], 10, 0.3), i = 0, right = 0;
    function step() {
      if (i >= set.length) return finish();
      var item = set[i];
      var last = i + 1 === set.length, head = top(segs(i, set.length)), box = el('div');
      var nb = foot(btn(last ? 'See my score' : 'Next', function () { i++; step(); }, 'grow')); nb.classList.add('hidden');
      function done(ok) { if (ok) right++; if (item.kind === 'mc') S.srsAnswer(item.q.id, ok); nb.classList.remove('hidden'); }
      if (item.kind === 'mc') mcq(box, item.q, done, null, head.firstChild); else numeric(box, item.inst, done, false, head.firstChild);
      if (i === 0 && !isRead(t)) box.appendChild(el('p', { cls: 'small mute', text: 'This quiz covers all ' + t.sections.length + ' parts of the lesson. If a question looks new, tap the link under the answer to read that part.' }));
      box.appendChild(reportBox('Quiz: ' + t.title + ' | ' + (item.kind === 'mc' ? item.q.q : item.inst.q)));
      show(navBar('#/quiz', 'Quizzes', 'Question ' + (i + 1) + ' of ' + set.length, 'close'), head, box, nb);
    }
    function finish() {
      var sc = right / set.length;
      if (S.data.best[t.id] == null || sc > S.data.best[t.id]) S.data.best[t.id] = sc;
      S.data.quizzes++; S.save(); activity();
      show(navBar('#/quiz', 'Quizzes'), result(t.title, right + ' out of ' + set.length, sc,
        sc >= 0.8 ? 'Strong result. This topic is sinking in.' : sc >= 0.5 ? 'Good start. The questions you missed will come back in Review.' : 'Worth re-reading the lesson, then try again. Missed questions are in Review.'),
        el('div', { cls: 'grid2' }, btn('Try again', function () { quizRun(id); }), link('Read lesson', '#/topic/' + id + '/0', 'alt')), el('div', { cls: 'rows' }, row('Back to Today', 'See what is next', '#/today')));
    }
    step();
  }

  /* ---------- EXAM ---------- */
  function exam() {
    var rt = readTopics();
    var scope = el('select', { 'aria-label': 'What to include' },
      el('option', { value: 'read', text: 'Topics I\u2019ve read (' + rt.length + ')' }),
      el('option', { value: 'all', text: 'Everything available (' + S.topics.length + ' topics)' }));
    if (!rt.length) scope.value = 'all';
    var len = el('select', { 'aria-label': 'Length' }, el('option', { value: '25', text: '25 questions, 30 minutes' }), el('option', { value: '10', text: '10 questions, 12 minutes' }), el('option', { value: '40', text: '40 questions, 50 minutes' }));
    var past = S.data.exams.slice(-5).reverse().map(function (e) { return el('li', { text: e.d + ': ' + e.r + ' / ' + e.n + ' (' + pct(e.r / e.n) + ')' }); });
    show(navBar('#/practise', 'Practise'), titled('Mock exam', 'A timed, mixed test. No answers until the end, like the real thing.'),
      el('div', { cls: 'card' }, el('label', { text: 'Include' }), scope, el('div', { cls: 'sp' }), el('label', { text: 'Length' }), len, el('div', { cls: 'sp' }),
        btn('Start exam', function () { examRun(scope.value, +len.value); }, 'wide')),
      past.length ? el('div', { cls: 'card' }, el('h3', { text: 'Recent exams' }), el('ul', null, past)) : null);
  }
  function examRun(scopeKey, n) {
    var topics = scopeKey === 'read' && readTopics().length ? readTopics() : S.topics;
    var set = buildSet(topics, n, 0.35), ans = set.map(function () { return { ok: false, given: null }; });
    var i = 0, secs = Math.round(n * 72), end = Date.now() + secs * 1000;
    var timer = el('span', { cls: 'timer' });
    var tick = setInterval(function () { var left = Math.max(0, Math.round((end - Date.now()) / 1000)); timer.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); if (!left) finish(); }, 500);
    cleanup = function () { clearInterval(tick); };
    function step() {
      var item = set[i];
      var box = el('div'), head = top(segs(i, set.length));
      function done(ok, given) { ans[i] = { ok: ok, given: given }; }
      if (item.kind === 'mc') mcq(box, item.q, done, { given: ans[i].given, item: item }, head.firstChild); else numeric(box, item.inst, done, true, head.firstChild);
      if (ans[i].given != null && item.kind === 'num') box.querySelector('input').value = ans[i].given;
      var bar = foot(i > 0 ? btn('Back', function () { i--; step(); }, 'alt') : null,
        i + 1 < set.length ? btn('Next', function () { i++; step(); }, 'grow') : btn('Hand in', finish, 'grow'));
      // Leaving loses the answers, so it takes two taps.
      var nav = navBar(function () { var l = nav.querySelector('.navback span'); if (l.textContent === 'Leave') l.textContent = 'Lose answers and leave?'; else go('#/exam'); }, 'Leave', [el('span', { text: (i + 1) + ' of ' + set.length }), timer], 'close');
      var c = cleanup; cleanup = null; show(nav, head, box, bar); cleanup = c;
    }
    var finished = false;
    function finish() {
      if (finished) return; finished = true; clearInterval(tick);
      var right = ans.filter(function (a) { return a.ok; }).length;
      set.forEach(function (it, k) { if (it.kind === 'mc') S.srsAnswer(it.q.id, ans[k].ok); });
      S.data.exams.push({ d: S.today(), r: right, n: set.length }); if (S.data.exams.length > 50) S.data.exams.shift(); S.save(); activity();
      var list = set.map(function (it, k) {
        var a = ans[k], card = el('div', { cls: 'card' }, el('div', { cls: 'small ' + (a.ok ? '' : 'mute'), text: (k + 1) + '. ' + (a.ok ? '✓ Right' : '✗ ' + (a.given == null || a.given === '' ? 'Not answered' : 'Wrong')) }));
        if (it.kind === 'mc') {
          card.appendChild(rich('p', it.q.q, { cls: 'q' }));
          if (a.given != null && !a.ok) card.appendChild(rich('p', 'You chose: ' + it.q.o[a.given]));
          card.appendChild(rich('p', '**Right answer:** ' + it.q.o[it.q.a]));
          if (it.q.why) card.appendChild(rich('p', it.q.why, { cls: 'small' }));
          lessonLink(card, it.q);
        } else {
          card.appendChild(rich('p', it.inst.q, { cls: 'q' }));
          if (a.given && !a.ok) card.appendChild(el('p', { text: 'You put: ' + a.given + ' ' + (it.inst.unit || '') }));
          card.appendChild(solution(it.inst));
        }
        return card;
      });
      show(result('Exam result', right + ' out of ' + set.length + ' (' + pct(right / set.length) + ')', right / set.length,
        right / set.length >= 0.7 ? 'That would be a pass on most technical tests.' : 'Go through the answers below. Missed questions are now in Review.'),
        el('h2', { text: 'Your answers' }), list, link('Back to Exam', '#/exam', 'wide'));
    }
    step();
  }

  /* ---------- REVIEW ---------- */
  function findItem(id) {
    var t = S.topic(id.split(':')[0]); if (!t) return null;
    if (id.indexOf(':c') > 0) { var c = t.cards.find(function (x) { return x.id === id; }); return c ? { kind: 'card', c: c, t: t } : null; }
    var q = (t.quiz || []).find(function (x) { return x.id === id; }); return q ? { kind: 'mc', q: q, t: t } : null;
  }
  function review(extra) {
    var ids = S.dueIds().filter(findItem);
    if (extra) { var all = []; readTopics().forEach(function (t) { all = all.concat(t.cards.map(function (c) { return c.id; })); }); ids = S.shuffle(all).slice(0, 15); }
    ids = S.shuffle(ids).slice(0, 30);
    if (!ids.length) {
      var anyRead = readTopics().length;
      return show(navBar('#/practise', 'Practise'), titled(anyRead ? 'All caught up' : 'Nothing to review yet'), el('div', { cls: 'lesson' },
        el('p', { text: anyRead ? 'Nothing is due today. Cards come back on a schedule: tomorrow, then 3 days, a week, two weeks and a month, so they stick for good.' : 'Read a topic and its flashcards appear here. Questions you miss in quizzes and exams come back here too.' }),
        anyRead ? btn('Do some extra cards anyway', function () { review(true); }, 'wide') : link('Go to the course', '#/course', 'wide')));
    }
    var i = 0, right = 0;
    function step() {
      if (i >= ids.length) { activity(); return show(result('Review done', right + ' of ' + ids.length + ' remembered', right / ids.length, 'See you tomorrow.'), link('Back to Today', '#/today', 'wide')); }
      var it = findItem(ids[i]);
      var nav = navBar('#/practise', 'Review', (i + 1) + ' of ' + ids.length, 'close'), head = top(segs(i, ids.length), el('p', { cls: 'mute', text: it.t.title })), box = el('div'), bar;
      if (it.kind === 'card') {
        head.firstChild.appendChild(question(it.c.f));
        var back = rich('div', it.c.b, { cls: 'flash hidden' });
        var reveal = btn('Show answer', function () { back.classList.remove('hidden'); reveal.classList.add('hidden'); miss.classList.remove('hidden'); got.classList.remove('hidden'); }, 'grow');
        var miss = btn('Missed it', function () { S.srsAnswer(it.c.id, false); i++; step(); }, 'alt grow hidden'), got = btn('Got it', function () { S.srsAnswer(it.c.id, true); right++; i++; step(); }, 'grow hidden');
        box.appendChild(back); bar = foot(reveal, miss, got);
      } else {
        bar = foot(btn('Next', function () { i++; step(); }, 'grow')); bar.classList.add('hidden');
        mcq(box, it.q, function (ok) { S.srsAnswer(it.q.id, ok); if (ok) right++; bar.classList.remove('hidden'); }, null, head.firstChild);
      }
      box.appendChild(reportBox('Review: ' + it.t.title + ' | ' + (it.kind === 'card' ? it.c.f : it.q.q)));
      show(nav, head, box, bar);
    }
    step();
  }

  /* ---------- STUDY TOOLS: formula sheet, glossary, scenarios, interview ---------- */
  // lower case, no underscores or spaces, so 'zs' finds Z_s and 'tn c s' finds TN-C-S
  function squash(x) { return String(x).toLowerCase().replace(/[_\s-]+/g, ''); }
  function searchBox(placeholder, onInput) {
    var inp = el('input', { type: 'search', placeholder: placeholder, 'aria-label': placeholder, autocomplete: 'off', cls: 'search' });
    inp.addEventListener('input', function () { onInput(squash(inp.value)); });
    return inp;
  }
  function tools() {
    show(titled('Tools', 'Look things up, or rehearse for the job.'), el('div', { cls: 'rows' },
      row('Formula sheet', 'Every formula on one page', '#/formulas'),
      row('Glossary', S.terms.length + ' terms and abbreviations explained', '#/glossary'),
      row('Scenarios', 'Real problems, one decision at a time', '#/scenarios'),
      row('Interview practice', 'Talk-through and rapid-fire questions', '#/interview')));
  }
  function backLink() { return navBar('#/tools', 'Tools'); }
  function formulas() {
    var all = [];
    S.topics.forEach(function (t) {
      t.sections.forEach(function (sec, i) { sec.b.forEach(function (b) { if (b && b.f && /[=≈]/.test(b.f)) all.push({ b: b, t: t, i: i, sec: sec, txt: squash(b.f + ' ' + JSON.stringify(b.where || '') + ' ' + (b.note || '') + ' ' + t.title + ' ' + sec.t) }); }); });
    });
    var list = el('div');
    function render(qs) {
      while (list.firstChild) list.removeChild(list.firstChild);
      var lastMod = null, n = 0;
      all.forEach(function (x) {
        if (qs && x.txt.indexOf(qs) < 0) return;
        n++;
        if (x.t.mod !== lastMod) { lastMod = x.t.mod; var m = S.module(x.t.mod); list.appendChild(el('h2', { text: 'Module ' + m.n + ': ' + m.title })); }
        list.appendChild(el('div', null, block(x.b), el('p', { cls: 'small' }, el('a', { href: '#/topic/' + x.t.id + '/' + x.i, text: x.t.title + ' › ' + x.sec.t }))));
      });
      if (!n) list.appendChild(el('p', { cls: 'mute', text: 'No formulas match that search.' }));
    }
    render('');
    show(backLink(), titled('Formula sheet', 'Every formula in Spark, with a link to the lesson it comes from.'), searchBox('Search formulas, e.g. fault, Zs, power', render), list);
  }
  function glossary() {
    var terms = S.terms.slice().sort(function (a, b) { return a.term.toLowerCase() < b.term.toLowerCase() ? -1 : 1; });
    var list = el('div');
    function render(qs) {
      while (list.firstChild) list.removeChild(list.firstChild);
      var shown = terms.filter(function (x) { return !qs || squash(x.term + ' ' + x.def).indexOf(qs) >= 0; });
      shown.forEach(function (x) {
        var t = S.topic(x.topic);
        list.appendChild(el('div', { cls: 'card' }, el('div', { cls: 'q', text: x.term }), rich('p', x.def), t ? el('p', { cls: 'small' }, el('a', { href: '#/topic/' + t.id + '/0', text: 'Lesson: ' + t.title + ' ›' })) : null));
      });
      if (!shown.length) list.appendChild(el('p', { cls: 'mute', text: 'No terms match that search.' }));
    }
    render('');
    show(backLink(), titled('Glossary', S.terms.length + ' terms and abbreviations in plain English.'), searchBox('Search, e.g. PEN, Zs, RoCoF', render), list);
  }
  function scenarios() {
    var items = S.scenarios.map(function (sc) {
      var best = S.data.scen[sc.id];
      return row(sc.title, best != null ? 'Best ' + pct(best) : sc.steps.length + ' decisions', '#/scenario/' + sc.id);
    });
    show(backLink(), titled('Scenarios', 'Real situations, one decision at a time. This is how interviewers and site problems test you.'), el('div', { cls: 'rows' }, items));
  }
  function scenarioRun(id) {
    var sc = S.scenarios.find(function (x) { return x.id === id; }); if (!sc) return go('#/scenarios');
    var i = 0, right = 0;
    function step() {
      if (i >= sc.steps.length) {
        var sc1 = right / sc.steps.length;
        if (S.data.scen[sc.id] == null || sc1 > S.data.scen[sc.id]) S.data.scen[sc.id] = sc1;
        S.save(); activity();
        return show(navBar('#/scenarios', 'Scenarios'), result(sc.title, right + ' of ' + sc.steps.length + ' good decisions', sc1),
          el('div', { cls: 'grid2' }, btn('Try again', function () { scenarioRun(id); }), link('More scenarios', '#/scenarios', 'alt')));
      }
      var box = el('div'), bar = foot(btn(i + 1 < sc.steps.length ? 'Next' : 'See how you did', function () { i++; step(); }, 'grow')); bar.classList.add('hidden');
      mcq(box, sc.steps[i], function (ok) { if (ok) right++; bar.classList.remove('hidden'); });
      show(navBar('#/scenarios', 'Scenarios', 'Decision ' + (i + 1) + ' of ' + sc.steps.length, 'close'), top(segs(i, sc.steps.length), el('h1', { text: sc.title }), rich('p', sc.situation)), box, bar);
    }
    step();
  }
  function interview() {
    show(backLink(), titled('Interview practice', 'Two ways to practise for a technical interview.'),
      el('div', { cls: 'card' }, el('h3', { text: 'Talk-through questions' }), el('p', { cls: 'small', text: 'You get an open question like an interviewer would ask. Say your answer out loud (or in your head), then compare it with the key points and mark yourself honestly.' }), link('Start (8 questions)', '#/interview/talk', 'wide')),
      el('div', { cls: 'card' }, el('h3', { text: 'Rapid fire' }), el('p', { cls: 'small', text: '15 questions from every module, 40 seconds each. Answer fast, like a technical screening call.' }), link('Start rapid fire', '#/interview/rapid', 'wide')));
  }
  function talkRun() {
    var set = S.shuffle(S.prompts).slice(0, 8), i = 0, score = 0;
    function step() {
      if (i >= set.length) return show(navBar('#/interview', 'Interview practice'), result('Talk-through result', Math.round(score * 10) / 10 + ' out of ' + set.length, score / set.length,
        'Questions you found hard are worth reading up on, then come back and try again.'), btn('Another round', talkRun, 'wide'));
      var p = set[i], t = S.topic(p.topic);
      var box = el('div', null, el('p', { cls: 'mute', text: 'Answer out loud first. Aim for 1 to 2 minutes.' }));
      var pts = el('div', { cls: 'fb good hidden' }, el('div', { cls: 'v', text: 'Key points' }), el('ul', null, p.pts.map(function (x) { return rich('li', x); })), t ? el('p', { cls: 'small' }, el('a', { href: '#/topic/' + t.id + '/0', text: 'Lesson: ' + t.title + ' ›' })) : null);
      var rate = [['Missed it', 0], ['Partly', 0.5], ['Got it', 1]].map(function (r) { return btn(r[0], function () { score += r[1]; i++; step(); }, 'grow tight hidden' + (r[1] === 1 ? '' : ' alt')); });
      var reveal = btn('Show key points', function () { reveal.classList.add('hidden'); pts.classList.remove('hidden'); rate.forEach(function (b) { b.classList.remove('hidden'); }); }, 'grow');
      box.appendChild(pts);
      show(navBar('#/interview', 'Interview practice', (i + 1) + ' of ' + set.length, 'close'), top(segs(i, set.length), question(p.q)), box, foot(reveal, rate[0], rate[1], rate[2]));
    }
    step();
  }
  function rapidRun() {
    var pool = []; S.topics.forEach(function (t) { pool = pool.concat(t.quiz || []); });
    var set = S.shuffle(pool).slice(0, 15), i = 0, right = 0, tick = null;
    cleanup = function () { clearInterval(tick); };
    function step() {
      clearInterval(tick);
      if (i >= set.length) { cleanup = null; return show(navBar('#/interview', 'Interview practice'), result('Rapid fire result', right + ' out of ' + set.length, right / set.length), btn('Go again', rapidRun, 'wide')); }
      var q = set[i], left = 40, answered = false;
      var timer = el('span', { cls: 'timer', text: '0:40' });
      var box = el('div'), head = top(segs(i, set.length));
      var nb = foot(btn(i + 1 < set.length ? 'Next' : 'See my score', function () { i++; step(); }, 'grow')); nb.classList.add('hidden');
      mcq(box, q, function (ok) { answered = true; clearInterval(tick); if (ok) right++; S.srsAnswer(q.id, ok); nb.classList.remove('hidden'); }, null, head.firstChild);
      tick = setInterval(function () {
        left--; timer.textContent = '0:' + String(Math.max(0, left)).padStart(2, '0');
        if (left <= 0 && !answered) { clearInterval(tick); answered = true; box.querySelectorAll('.opt').forEach(function (o) { o.disabled = true; }); box.appendChild(el('div', { cls: 'fb bad' }, el('div', { cls: 'v', text: 'Time\u2019s up' }), rich('p', '**Answer:** ' + q.o[q.a]))); nb.classList.remove('hidden'); }
      }, 1000);
      var c = cleanup; cleanup = null;
      show(navBar('#/interview', 'Stop', [el('span', { text: (i + 1) + ' of ' + set.length }), timer], 'close'), head, box, nb);
      cleanup = c;
    }
    step();
  }

  /* ---------- SETTINGS ---------- */
  function settings() {
    var d = S.data, msg = el('p', { cls: 'small', id: 'restore-msg' });
    function download() {
      var blob = new Blob([JSON.stringify(S.data)], { type: 'application/json' });
      var a = el('a', { href: URL.createObjectURL(blob), download: 'spark-backup-' + S.today() + '.json' });
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    }
    var file = el('input', { type: 'file', accept: 'application/json,.json', cls: 'hidden' });
    file.addEventListener('change', function () {
      var f = file.files[0]; if (!f || f.size > 2e6) { msg.textContent = 'That file is not a Spark backup.'; return; }
      var r = new FileReader();
      r.onload = function () {
        var obj; try { obj = JSON.parse(r.result); } catch (e) { obj = null; }
        if (!S.validate(obj)) { msg.textContent = 'That file is not a Spark backup.'; return; }
        S.data = S.clean(obj); S.save(); settings(); var m = document.getElementById('restore-msg'); if (m) m.textContent = 'Backup restored.';
      };
      r.readAsText(f);
    });
    var flags = d.flags.map(function (f) { return el('li', null, el('div', { cls: 'small mute', text: f.at.slice(0, 10) + ' · ' + f.where }), el('div', { text: f.note })); });
    var flagText = d.flags.map(function (f) { return '- ' + f.where + '\n  ' + f.note; }).join('\n');
    var reset = btn('Reset all progress', function () { reset.classList.add('hidden'); confirmRow.classList.remove('hidden'); }, 'alt');
    var confirmRow = el('div', { cls: 'row hidden' }, el('span', { text: 'Sure? This cannot be undone.' }), btn('Yes, reset', function () { localStorage.removeItem('spark.v1'); S.data = S.load(); go('#/today'); }), btn('Cancel', function () { confirmRow.classList.add('hidden'); reset.classList.remove('hidden'); }, 'quiet'));
    var readN = readTopics().length, cardsN = Object.keys(d.srs).length;
    show(navBar('#/today', 'Today'), titled('Settings'),
      el('div', { cls: 'grid2' }, el('div', { cls: 'stat' }, el('b', { text: String(readN) }), 'topics read'), el('div', { cls: 'stat' }, el('b', { text: String(S.streak()) }), 'day streak'),
        el('div', { cls: 'stat' }, el('b', { text: String(d.quizzes) }), 'quizzes done'), el('div', { cls: 'stat' }, el('b', { text: String(cardsN) }), 'cards in review')),
      el('div', { cls: 'card' }, el('h2', { text: 'Put Spark on your iPhone' }), el('ol', null,
        el('li', { text: 'Open this page in Safari (not inside another app).' }), el('li', { text: 'Tap the Share button (the square with an arrow).' }), el('li', { text: 'Tap "Add to Home Screen", then "Add".' }), el('li', { text: 'Open Spark from its icon once while online. After that it works with no internet.' }))),
      el('div', { cls: 'card' }, el('h2', { text: 'Backup' }), el('p', { text: 'Your progress lives only on this phone. Save a backup file before changing phones, and restore it on the new one.' }),
        el('div', { cls: 'grid2' }, btn('Save backup', download), btn('Restore backup', function () { file.click(); }, 'alt')), file, msg),
      el('div', { cls: 'card' }, el('h2', { text: 'Things you flagged (' + d.flags.length + ')' }),
        d.flags.length ? [el('ul', null, flags), btn('Copy list to send to Claude', function () { if (navigator.clipboard) navigator.clipboard.writeText(flagText).then(function () { msg2.textContent = 'Copied.'; }, function () { msg2.textContent = 'Could not copy on this device.'; }); }, 'quiet'),
          btn('Clear list', function () { d.flags = []; S.save(); settings(); }, 'alt')] : el('p', { cls: 'mute', text: 'Nothing flagged. Use "Something look wrong?" under any lesson or question.' })),
      el('div', { cls: 'card' }, el('h2', { text: 'Privacy and security' }), el('ul', null,
        el('li', { text: 'No account, no sign-in, no ads, no tracking.' }), el('li', { text: 'Nothing you do leaves this phone. Spark only talks to its own address, to fetch updates.' }),
        el('li', { text: 'No permissions: no camera, photos, contacts, files or location.' }), el('li', { text: 'No third-party code. A strict security policy blocks anything that is not Spark\u2019s own.' }))),
      el('div', { cls: 'card' }, el('h2', { text: 'About' }), el('p', { cls: 'small', text: 'Spark ' + APPVER + '. UK conventions: 230/400 V, 50 Hz, BS 7671:2018 (18th edition, Amendment 4:2026) and IEC 60909. For learning, not a substitute for the standards when designing real installations.' }), reset, confirmRow));
    var msg2 = msg;
  }

  /* ---------- router ---------- */
  var APPVER = '0.9.0';
  // which tab lights up for each screen
  var TABS = { today: 'today', learn: 'today', settings: 'today', course: 'course', topic: 'course', practise: 'practise', maths: 'practise', quiz: 'practise', exam: 'practise', review: 'practise', tools: 'tools', formulas: 'tools', glossary: 'tools', scenarios: 'tools', scenario: 'tools', interview: 'tools' };
  function route() {
    var parts = (location.hash || '#/today').slice(2).split('/');
    var tab = parts[0] || 'today';
    document.querySelectorAll('.tabs a').forEach(function (a) { if (a.getAttribute('data-tab') === (TABS[tab] || 'today')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    switch (tab) {
      case 'course': return course(parts[1]);
      case 'tools': return tools();
      case 'maths': return maths();
      case 'topic': return topicView(parts[1], +parts[2] || 0);
      case 'practise': return parts[1] ? practiseRun(decodeURIComponent(parts[1])) : practise();
      case 'quiz': return parts[1] ? quizRun(parts[1]) : quiz();
      case 'exam': return exam();
      case 'review': return review();
      case 'settings': return settings();
      case 'formulas': return formulas();
      case 'glossary': return glossary();
      case 'scenarios': return scenarios();
      case 'scenario': return scenarioRun(parts[1]);
      case 'interview': return parts[1] === 'talk' ? talkRun() : parts[1] === 'rapid' ? rapidRun() : interview();
      default: return today(); // includes #/learn, the address older home screen icons open
    }
  }
  window.addEventListener('hashchange', route);
  route();

  /* ---------- offline support ---------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      function waiting(w) { var bar = document.getElementById('update'); bar.hidden = false; document.getElementById('reload').onclick = function () { w.postMessage('skip'); }; }
      if (reg.waiting) waiting(reg.waiting);
      reg.addEventListener('updatefound', function () { var w = reg.installing; w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) waiting(w); }); });
    });
    var reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (!reloaded) { reloaded = true; location.reload(); } });
  }
})();
