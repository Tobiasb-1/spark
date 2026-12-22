/* Spark app: screens and navigation. */
'use strict';
(function () {
  var S = SPARK, el = S.el, rich = S.rich;
  var view = document.getElementById('view');
  var cleanup = null;

  function clear() { if (cleanup) { cleanup(); cleanup = null; } while (view.firstChild) view.removeChild(view.firstChild); }
  function show() { clear(); for (var i = 0; i < arguments.length; i++) { var c = arguments[i]; if (Array.isArray(c)) c.forEach(function (x) { if (x) view.appendChild(x); }); else if (c) view.appendChild(c); } window.scrollTo(0, 0); }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function btn(label, fn, cls) { return el('button', { type: 'button', cls: 'btn ' + (cls || ''), onclick: fn, text: label }); }
  function link(label, href, cls) { return el('a', { href: href, cls: 'btn ' + (cls || ''), text: label }); }
  function topicsOf(mid) { return S.topics.filter(function (t) { return t.mod === mid; }); }
  function isRead(t) { return !!S.data.read[t.id]; }
  function pct(n) { return Math.round(n * 100) + '%'; }
  function meter(frac) { var i = el('i'); i.style.width = Math.round(Math.max(0, Math.min(1, frac)) * 100) + '%'; return el('div', { cls: 'meter' }, i); }
  function gensFor(topics) { var ids = []; topics.forEach(function (t) { (t.gens || []).forEach(function (g) { if (S.gens[g] && ids.indexOf(g) < 0) ids.push(g); }); }); return ids.map(function (g) { return S.gens[g]; }); }
  function readTopics() { return S.topics.filter(isRead); }

  function updateStreak() {
    var n = S.streak();
    document.getElementById('streak').textContent = n > 0 ? '🔥 ' + n + ' day' + (n === 1 ? '' : 's') : '';
  }
  function activity() { S.markDay(); updateStreak(); }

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
  function mcq(box, q, done, deferred) {
    var order = S.shuffle(q.o.map(function (_, i) { return i; }));
    box.appendChild(rich('div', q.q, { cls: 'q' }));
    var wrap = el('div', { cls: 'opts' }), answered = false, buttons = [];
    var fb = el('div');
    order.forEach(function (oi) {
      var b = el('button', { type: 'button', cls: 'opt' });
      b.appendChild(rich('span', q.o[oi]));
      b.addEventListener('click', function () {
        if (answered) return;
        if (deferred) { buttons.forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); done(oi === q.a, oi); return; }
        answered = true;
        buttons.forEach(function (x, k) { var idx = order[k]; if (idx === q.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); x.disabled = true; });
        var ok = oi === q.a;
        fb.className = 'fb ' + (ok ? 'good' : 'bad');
        fb.appendChild(el('div', { cls: 'v', text: ok ? 'Correct' : 'Not quite' }));
        if (q.why) fb.appendChild(rich('p', q.why));
        lessonLink(fb, q);
        done(ok);
      });
      buttons.push(b); wrap.appendChild(b);
    });
    box.appendChild(wrap); box.appendChild(fb);
  }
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
  function numeric(box, inst, done, deferred) {
    box.appendChild(rich('div', inst.q, { cls: 'q' }));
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
      answered = true; input.disabled = true; cb.disabled = true; sb.disabled = true;
      var ok = S.close(v, inst.a, inst.tol);
      while (fb.firstChild) fb.removeChild(fb.firstChild);
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.appendChild(el('div', { cls: 'v', text: ok ? 'Correct' : 'Not quite. You put ' + input.value.trim() }));
      fb.appendChild(solution(inst));
      done(ok);
    }
    function reveal() { input.value = ''; answered = true; input.disabled = true; cb.disabled = true; sb.disabled = true; fb.className = 'fb bad'; fb.appendChild(el('div', { cls: 'v', text: 'Here is how to do it' })); fb.appendChild(solution(inst)); done(false); }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    var cb = btn('Check', check), sb = btn('Show me', reveal, 'alt');
    box.appendChild(el('div', { cls: 'row' }, cb, sb));
    box.appendChild(fb);
    return { focus: function () { input.focus(); } };
  }
  function makeInst(g) { var inst = g.make(S.R); inst.gen = g.id; inst.topic = g.topic; return inst; }

  /* ---------- LEARN ---------- */
  function nextTopic() {
    for (var i = 0; i < S.topics.length; i++) if (!isRead(S.topics[i])) return S.topics[i];
    return null;
  }
  function learn() {
    var total = S.topics.length, done = readTopics().length, due = S.dueIds().length;
    var nt = nextTopic();
    var hero = el('div', { cls: 'card hero' },
      el('div', { cls: 'small mute', text: done + ' of ' + total + ' topics read' }), meter(done / total), el('div', { cls: 'sp' }),
      nt ? [el('div', { cls: 'small mute', text: 'Next up' }), el('h2', { text: nt.title }), el('p', { cls: 'mute small', text: nt.intro }),
        link(S.data.part[nt.id] ? 'Carry on reading' : 'Start this topic', '#/topic/' + nt.id + '/' + (S.data.part[nt.id] || 0))]
        : [el('h2', { text: 'Every topic read!' }), el('p', { text: 'Keep it fresh with Review and Exam.' })]);
    var dueCard = due ? el('a', { cls: 'item', href: '#/review' }, el('span', { cls: 'badge', text: String(due) }), el('div', null, el('div', { cls: 't', text: 'Cards to review today' }), el('div', { cls: 's', text: 'A few minutes keeps it in your head' })), el('span', { cls: 'go', text: '›' })) : null;
    function tool(icon, t, sub, href) { return el('a', { cls: 'item', href: href }, el('span', { cls: 'badge', text: icon }), el('div', null, el('div', { cls: 't', text: t }), el('div', { cls: 's', text: sub })), el('span', { cls: 'go', text: '›' })); }
    var toolsBox = el('section', { cls: 'mod' }, el('h2', { text: 'Study tools' }),
      tool('ƒ', 'Formula sheet', 'Every formula on one page', '#/formulas'),
      tool('A', 'Glossary', 'Terms and abbreviations explained', '#/glossary'),
      tool('?', 'Scenarios', 'Real problems, one decision at a time', '#/scenarios'),
      tool('🎤', 'Interview practice', 'Talk-through and rapid-fire questions', '#/interview'));
    var mods = S.modules.map(function (m) {
      var ts = topicsOf(m.id);
      return el('section', { cls: 'mod' }, el('h2', { text: (m.n === 0 ? 'Module 0' : 'Module ' + m.n) + ': ' + m.title }), el('p', { cls: 'small mute', text: m.blurb }),
        el('div', null, ts.map(function (t, i) {
          var best = S.data.best[t.id];
          return el('a', { cls: 'item', href: '#/topic/' + t.id + '/' + (isRead(t) ? 0 : (S.data.part[t.id] || 0)) },
            el('span', { cls: 'badge' + (isRead(t) ? ' done' : ''), text: isRead(t) ? '✓' : String(i + 1) }),
            el('div', null, el('div', { cls: 't', text: t.title }), el('div', { cls: 's', text: t.mins + ' min read' + (best != null ? ' · best quiz ' + pct(best) : '') })),
            el('span', { cls: 'go', text: '›' }));
        })));
    });
    var soon = el('p', { cls: 'small mute', text: 'New topics and questions are added from time to time. The app updates itself when they arrive.' });
    show(hero, dueCard, toolsBox, mods, soon);
  }

  function topicView(id, part) {
    var t = S.topic(id); if (!t) return go('#/learn');
    var n = t.sections.length; part = Math.max(0, Math.min(n, part | 0));
    var dots = el('div', { cls: 'dots' }); for (var i = 0; i <= n; i++) dots.appendChild(el('i', { cls: i <= part ? 'on' : '' }));
    var head = el('div', null, el('a', { href: '#/learn', cls: 'backlink', text: '‹ All topics' }), el('div', { cls: 'sp' }), el('div', { cls: 'pill', text: S.module(t.mod).title }), el('h1', { text: t.title }), dots);
    var body = el('article', { cls: 'lesson card' });
    var nav = el('div', { cls: 'spread' });
    if (part < n) {
      var s = t.sections[part];
      body.appendChild(el('div', { cls: 'small mute', text: 'Part ' + (part + 1) + ' of ' + n }));
      body.appendChild(rich('h2', s.t));
      s.b.forEach(function (b) { var x = block(b); if (x) body.appendChild(x); });
      S.data.part[t.id] = part; S.save();
      nav.appendChild(part > 0 ? link('‹ Back', '#/topic/' + id + '/' + (part - 1), 'alt') : el('span'));
      nav.appendChild(link(part + 1 < n ? 'Next ›' : 'Finish ›', '#/topic/' + id + '/' + (part + 1)));
    } else {
      if (!S.data.read[t.id]) { S.data.read[t.id] = Date.now(); t.cards.forEach(function (c) { S.srsAdd(c.id); }); S.save(); activity(); }
      body.appendChild(el('h2', { text: 'Recap' }));
      body.appendChild(el('ul', null, t.recap.map(function (x) { return rich('li', x); })));
      body.appendChild(el('p', { cls: 'small mute', text: t.cards.length + ' flashcards from this topic have been added to Review.' }));
      var src = S.sources[t.id] || [];
      if (src.length) body.appendChild(el('details', { cls: 'report' }, el('summary', { text: 'Checked against' }),
        el('p', { cls: 'small mute', text: 'Every fact in this lesson was checked in December 2026. These are the sources the facts come from, if you want to read further. Values called "typical" or "about" vary from job to job.' }),
        el('ul', { cls: 'small' }, src.map(function (x) { return el('li', { text: x }); }))));
      nav.appendChild(link('‹ Back', '#/topic/' + id + '/' + (n - 1), 'alt'));
      nav.appendChild(link('Take the quiz', '#/quiz/' + id));
      var more = (t.gens || []).length ? el('div', { cls: 'row' }, link('Practise the maths', '#/practise/topic:' + id, 'quiet wide')) : null;
      body.appendChild(nav); if (more) { body.appendChild(el('div', { cls: 'sp' })); body.appendChild(more); }
      body.appendChild(reportBox('Lesson: ' + t.title + ' (recap)'));
      return show(head, body);
    }
    body.appendChild(el('div', { cls: 'sp' })); body.appendChild(nav);
    body.appendChild(reportBox('Lesson: ' + t.title + ', part ' + (part + 1)));
    show(head, body);
  }

  /* ---------- PRACTISE ---------- */
  function practise() {
    var rt = readTopics();
    var items = [];
    items.push(el('h1', { text: 'Practise' }));
    items.push(el('p', { cls: 'mute', text: 'Endless maths questions. The numbers change every time, and every answer comes with the full working.' }));
    items.push(el('div', { cls: 'grid2' }, link('Mixed: topics I\u2019ve read', '#/practise/read', rt.length ? '' : 'quiet'), link('Mixed: everything', '#/practise/all', 'quiet')));
    S.modules.forEach(function (m) {
      var gs = gensFor(topicsOf(m.id)); if (!gs.length) return;
      items.push(el('h2', { text: 'Module ' + m.n + ': ' + m.title }));
      gs.forEach(function (g) {
        var st = S.data.gen[g.id];
        items.push(el('a', { cls: 'item', href: '#/practise/' + g.id }, el('div', null, el('div', { cls: 't', text: g.title }), el('div', { cls: 's', text: st ? st.r + ' right of ' + st.n + ' tried' : 'Not tried yet' })), el('span', { cls: 'go', text: '›' })));
      });
    });
    show(items);
  }
  function practiseRun(key) {
    var pool;
    if (key === 'all') pool = S.genList;
    else if (key === 'read') { pool = gensFor(readTopics()); if (!pool.length) pool = S.genList; }
    else if (key.indexOf('topic:') === 0) { var t = S.topic(key.slice(6)); pool = t ? gensFor([t]) : []; }
    else pool = S.gens[key] ? [S.gens[key]] : [];
    if (!pool.length) return go('#/practise');
    var right = 0, tried = 0;
    var score = el('span', { cls: 'pill' });
    function next() {
      score.textContent = right + ' / ' + tried;
      var g = S.R.pick(pool), inst = makeInst(g);
      var box = el('div', { cls: 'card' }, el('div', { cls: 'small mute', text: g.title }));
      var nextBtn = btn('Next question ›', next, 'wide hidden');
      var w = numeric(box, inst, function (ok) {
        tried++; if (ok) right++; score.textContent = right + ' / ' + tried;
        var st = S.data.gen[g.id] || { n: 0, r: 0 }; st.n++; if (ok) st.r++; S.data.gen[g.id] = st; S.save(); activity();
        nextBtn.classList.remove('hidden');
      });
      box.appendChild(nextBtn);
      box.appendChild(reportBox('Practice: ' + g.title + ' | ' + inst.q + ' | answer ' + S.fmt(inst.a, inst.sig) + ' ' + (inst.unit || '')));
      show(el('div', { cls: 'spread' }, el('a', { href: '#/practise', cls: 'backlink', text: '‹ Practise' }), score), box);
      w.focus();
    }
    next();
  }

  /* ---------- QUIZ ---------- */
  function quiz() {
    var items = [el('h1', { text: 'Quiz' }), el('p', { cls: 'mute', text: '10 questions on one topic, marked as you go. Questions you miss come back in Review.' })];
    S.modules.forEach(function (m) {
      items.push(el('h2', { text: 'Module ' + m.n + ': ' + m.title }));
      topicsOf(m.id).forEach(function (t) {
        var best = S.data.best[t.id];
        items.push(el('a', { cls: 'item', href: '#/quiz/' + t.id }, el('div', null, el('div', { cls: 't', text: t.title }), el('div', { cls: 's', text: best != null ? 'Best ' + pct(best) : (isRead(t) ? 'Ready when you are' : 'Tip: read the lesson first') })), el('span', { cls: 'go', text: '›' })));
      });
    });
    show(items);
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
      var head = el('div', { cls: 'spread' }, el('a', { href: '#/quiz', cls: 'backlink', text: '‹ Quiz' }), el('span', { cls: 'pill', text: 'Question ' + (i + 1) + ' of ' + set.length }));
      var box = el('div', { cls: 'card' });
      var nb = btn(i + 1 < set.length ? 'Next ›' : 'See my score', function () { i++; step(); }, 'wide hidden');
      function done(ok) { if (ok) right++; if (item.kind === 'mc') S.srsAnswer(item.q.id, ok); nb.classList.remove('hidden'); }
      if (item.kind === 'mc') mcq(box, item.q, done); else numeric(box, item.inst, done);
      box.appendChild(nb);
      box.appendChild(reportBox('Quiz: ' + t.title + ' | ' + (item.kind === 'mc' ? item.q.q : item.inst.q)));
      var note = (i === 0 && !isRead(t)) ? el('p', { cls: 'small mute', text: 'This quiz covers all ' + t.sections.length + ' parts of the lesson. If a question looks new, tap the link under the answer to read that part.' }) : null;
      show(head, note, box);
    }
    function finish() {
      var sc = right / set.length;
      if (S.data.best[t.id] == null || sc > S.data.best[t.id]) S.data.best[t.id] = sc;
      S.data.quizzes++; S.save(); activity();
      show(el('div', { cls: 'card' }, el('h1', { text: right + ' out of ' + set.length }), meter(sc),
        el('p', { text: sc >= 0.8 ? 'Strong result. This topic is sinking in.' : sc >= 0.5 ? 'Good start. The questions you missed will come back in Review.' : 'Worth re-reading the lesson, then try again. Missed questions are in Review.' }),
        el('div', { cls: 'grid2' }, btn('Try again', function () { quizRun(id); }), link('Read lesson', '#/topic/' + id + '/0', 'alt'))));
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
    show(el('h1', { text: 'Mock exam' }), el('p', { cls: 'mute', text: 'A timed, mixed test. No answers until the end, like the real thing.' }),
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
      var box = el('div', { cls: 'card' });
      function done(ok, given) { ans[i] = { ok: ok, given: given }; }
      if (item.kind === 'mc') mcq(box, item.q, done, true); else numeric(box, item.inst, done, true);
      if (ans[i].given != null && item.kind === 'mc') { /* reselect on revisit */ var opts = box.querySelectorAll('.opt'); opts.forEach(function (o) { if (o.textContent === item.q.o[ans[i].given].replace(/\*/g, '')) o.classList.add('sel'); }); }
      if (ans[i].given != null && item.kind === 'num') box.querySelector('input').value = ans[i].given;
      var nav = el('div', { cls: 'spread' }, i > 0 ? btn('‹ Back', function () { i--; step(); }, 'alt') : el('span'),
        i + 1 < set.length ? btn('Next ›', function () { i++; step(); }) : btn('Hand in', finish));
      box.appendChild(nav);
      var head = el('div', { cls: 'spread' }, el('span', { cls: 'pill', text: (i + 1) + ' / ' + set.length }), timer);
      var c = cleanup; cleanup = null; show(head, box); cleanup = c;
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
      show(el('div', { cls: 'card hero' }, el('div', { cls: 'small mute', text: 'Exam result' }), el('h1', { text: right + ' / ' + set.length + ' (' + pct(right / set.length) + ')' }), meter(right / set.length),
        el('p', { cls: 'mute', text: right / set.length >= 0.7 ? 'That would be a pass on most technical tests.' : 'Go through the answers below. Missed questions are now in Review.' })),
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
      return show(el('h1', { text: 'Review' }), el('div', { cls: 'card' }, el('h2', { text: anyRead ? 'All caught up' : 'Nothing to review yet' }),
        el('p', { text: anyRead ? 'Nothing is due today. Cards come back on a schedule: tomorrow, then 3 days, a week, two weeks and a month, so they stick for good.' : 'Read a topic and its flashcards appear here. Questions you miss in quizzes and exams come back here too.' }),
        anyRead ? btn('Do some extra cards anyway', function () { review(true); }, 'wide') : link('Go to Learn', '#/learn', 'wide')));
    }
    var i = 0, right = 0;
    function step() {
      if (i >= ids.length) { activity(); return show(el('div', { cls: 'card' }, el('h1', { text: 'Review done' }), el('p', { text: right + ' of ' + ids.length + ' remembered. See you tomorrow.' }), link('Back to Learn', '#/learn', 'wide'))); }
      var it = findItem(ids[i]);
      var head = el('div', { cls: 'spread' }, el('span', { cls: 'small mute', text: it.t.title }), el('span', { cls: 'pill', text: (i + 1) + ' / ' + ids.length }));
      var box = el('div', { cls: 'card' });
      if (it.kind === 'card') {
        var back = rich('div', it.c.b, { cls: 'back hidden' });
        var face = el('div', { cls: 'flash' }, rich('div', it.c.f), back);
        var reveal = btn('Show answer', function () { back.classList.remove('hidden'); reveal.classList.add('hidden'); grade.classList.remove('hidden'); }, 'wide');
        var grade = el('div', { cls: 'grid2 hidden' }, btn('Missed it', function () { S.srsAnswer(it.c.id, false); i++; step(); }, 'alt'), btn('Got it', function () { S.srsAnswer(it.c.id, true); right++; i++; step(); }));
        box.appendChild(face); box.appendChild(reveal); box.appendChild(grade);
      } else {
        var nb = btn('Next ›', function () { i++; step(); }, 'wide hidden');
        mcq(box, it.q, function (ok) { S.srsAnswer(it.q.id, ok); if (ok) right++; nb.classList.remove('hidden'); });
        box.appendChild(nb);
      }
      box.appendChild(reportBox('Review: ' + it.t.title + ' | ' + (it.kind === 'card' ? it.c.f : it.q.q)));
      show(head, box);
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
  function backLink() { return el('a', { href: '#/learn', cls: 'backlink', text: '‹ Learn' }); }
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
    show(backLink(), el('h1', { text: 'Formula sheet' }), el('p', { cls: 'mute', text: 'Every formula in Spark, with a link to the lesson it comes from.' }), searchBox('Search formulas, e.g. fault, Zs, power', render), list);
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
    show(backLink(), el('h1', { text: 'Glossary' }), el('p', { cls: 'mute', text: S.terms.length + ' terms and abbreviations in plain English.' }), searchBox('Search, e.g. PEN, Zs, RoCoF', render), list);
  }
  function scenarios() {
    var items = S.scenarios.map(function (sc) {
      var best = S.data.scen[sc.id];
      return el('a', { cls: 'item', href: '#/scenario/' + sc.id }, el('span', { cls: 'badge' + (best === 1 ? ' done' : ''), text: best === 1 ? '✓' : '?' }),
        el('div', null, el('div', { cls: 't', text: sc.title }), el('div', { cls: 's', text: best != null ? 'Best ' + pct(best) : sc.steps.length + ' decisions' })), el('span', { cls: 'go', text: '›' }));
    });
    show(backLink(), el('h1', { text: 'Scenarios' }), el('p', { cls: 'mute', text: 'Real situations, one decision at a time. This is how interviewers and site problems test you.' }), el('div', null, items));
  }
  function scenarioRun(id) {
    var sc = S.scenarios.find(function (x) { return x.id === id; }); if (!sc) return go('#/scenarios');
    var i = 0, right = 0;
    var sit = el('div', { cls: 'card' }, el('div', { cls: 'lab small mute', text: 'The situation' }), rich('p', sc.situation));
    function step() {
      if (i >= sc.steps.length) {
        var sc1 = right / sc.steps.length;
        if (S.data.scen[sc.id] == null || sc1 > S.data.scen[sc.id]) S.data.scen[sc.id] = sc1;
        S.save(); activity();
        return show(el('a', { href: '#/scenarios', cls: 'backlink', text: '‹ Scenarios' }), el('div', { cls: 'card hero' }, el('div', { cls: 'small mute', text: sc.title }), el('h1', { text: right + ' of ' + sc.steps.length + ' good decisions' }), meter(sc1)),
          el('div', { cls: 'grid2' }, btn('Try again', function () { scenarioRun(id); }), link('More scenarios', '#/scenarios', 'alt')));
      }
      var box = el('div', { cls: 'card' }, el('div', { cls: 'lab small mute', text: 'Decision ' + (i + 1) + ' of ' + sc.steps.length }));
      var nb = btn(i + 1 < sc.steps.length ? 'Next ›' : 'See how you did', function () { i++; step(); }, 'wide hidden');
      mcq(box, sc.steps[i], function (ok) { if (ok) right++; nb.classList.remove('hidden'); });
      box.appendChild(nb);
      show(el('a', { href: '#/scenarios', cls: 'backlink', text: '‹ Scenarios' }), el('h1', { text: sc.title }), sit, box);
    }
    step();
  }
  function interview() {
    show(backLink(), el('h1', { text: 'Interview practice' }), el('p', { cls: 'mute', text: 'Two ways to practise for a technical interview.' }),
      el('div', { cls: 'card' }, el('h3', { text: 'Talk-through questions' }), el('p', { cls: 'small', text: 'You get an open question like an interviewer would ask. Say your answer out loud (or in your head), then compare it with the key points and mark yourself honestly.' }), link('Start (8 questions)', '#/interview/talk', 'wide')),
      el('div', { cls: 'card' }, el('h3', { text: 'Rapid fire' }), el('p', { cls: 'small', text: '15 questions from every module, 40 seconds each. Answer fast, like a technical screening call.' }), link('Start rapid fire', '#/interview/rapid', 'wide')));
  }
  function talkRun() {
    var set = S.shuffle(S.prompts).slice(0, 8), i = 0, score = 0;
    function step() {
      if (i >= set.length) return show(el('a', { href: '#/interview', cls: 'backlink', text: '‹ Interview practice' }), el('div', { cls: 'card hero' }, el('div', { cls: 'small mute', text: 'Talk-through result' }), el('h1', { text: Math.round(score * 10) / 10 + ' out of ' + set.length }), meter(score / set.length),
        el('p', { text: 'Questions you found hard are worth reading up on, then come back and try again.' })), btn('Another round', talkRun, 'wide'));
      var p = set[i], t = S.topic(p.topic);
      var box = el('div', { cls: 'card' }, el('div', { cls: 'lab small mute', text: 'Question ' + (i + 1) + ' of ' + set.length }), rich('div', p.q, { cls: 'q' }), el('p', { cls: 'small mute', text: 'Answer out loud first. Aim for 1 to 2 minutes.' }));
      var pts = el('div', { cls: 'fb good hidden' }, el('div', { cls: 'v', text: 'Key points' }), el('ul', null, p.pts.map(function (x) { return rich('li', x); })), t ? el('p', { cls: 'small' }, el('a', { href: '#/topic/' + t.id + '/0', text: 'Lesson: ' + t.title + ' ›' })) : null);
      var rate = el('div', { cls: 'grid3 hidden' }, [['Got it', 1], ['Partly', 0.5], ['Missed it', 0]].map(function (r) { return btn(r[0], function () { score += r[1]; i++; step(); }, r[1] === 1 ? '' : 'alt'); }));
      var reveal = btn('Show key points', function () { reveal.classList.add('hidden'); pts.classList.remove('hidden'); rate.classList.remove('hidden'); }, 'wide');
      box.appendChild(reveal); box.appendChild(pts); box.appendChild(rate);
      show(el('a', { href: '#/interview', cls: 'backlink', text: '‹ Interview practice' }), box);
    }
    step();
  }
  function rapidRun() {
    var pool = []; S.topics.forEach(function (t) { pool = pool.concat(t.quiz || []); });
    var set = S.shuffle(pool).slice(0, 15), i = 0, right = 0, tick = null;
    cleanup = function () { clearInterval(tick); };
    function step() {
      clearInterval(tick);
      if (i >= set.length) { cleanup = null; return show(el('a', { href: '#/interview', cls: 'backlink', text: '‹ Interview practice' }), el('div', { cls: 'card hero' }, el('div', { cls: 'small mute', text: 'Rapid fire result' }), el('h1', { text: right + ' / ' + set.length }), meter(right / set.length)), btn('Go again', rapidRun, 'wide')); }
      var q = set[i], left = 40, answered = false;
      var timer = el('span', { cls: 'timer', text: '0:40' });
      var box = el('div', { cls: 'card' });
      var nb = btn(i + 1 < set.length ? 'Next ›' : 'See my score', function () { i++; step(); }, 'wide hidden');
      mcq(box, q, function (ok) { answered = true; clearInterval(tick); if (ok) right++; S.srsAnswer(q.id, ok); nb.classList.remove('hidden'); });
      box.appendChild(nb);
      tick = setInterval(function () {
        left--; timer.textContent = '0:' + String(Math.max(0, left)).padStart(2, '0');
        if (left <= 0 && !answered) { clearInterval(tick); answered = true; box.querySelectorAll('.opt').forEach(function (o) { o.disabled = true; }); box.insertBefore(el('div', { cls: 'fb bad' }, el('div', { cls: 'v', text: 'Time\u2019s up' }), rich('p', '**Answer:** ' + q.o[q.a])), nb); nb.classList.remove('hidden'); }
      }, 1000);
      var c = cleanup; cleanup = null;
      show(el('div', { cls: 'spread' }, el('a', { href: '#/interview', cls: 'backlink', text: '‹ Stop' }), el('span', { cls: 'pill', text: (i + 1) + ' / ' + set.length }), timer), box);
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
        S.data = S.clean(obj); S.save(); updateStreak(); settings(); var m = document.getElementById('restore-msg'); if (m) m.textContent = 'Backup restored.';
      };
      r.readAsText(f);
    });
    var flags = d.flags.map(function (f) { return el('li', null, el('div', { cls: 'small mute', text: f.at.slice(0, 10) + ' · ' + f.where }), el('div', { text: f.note })); });
    var flagText = d.flags.map(function (f) { return '- ' + f.where + '\n  ' + f.note; }).join('\n');
    var reset = btn('Reset all progress', function () { reset.classList.add('hidden'); confirmRow.classList.remove('hidden'); }, 'alt');
    var confirmRow = el('div', { cls: 'row hidden' }, el('span', { text: 'Sure? This cannot be undone.' }), btn('Yes, reset', function () { localStorage.removeItem('spark.v1'); S.data = S.load(); updateStreak(); go('#/learn'); }), btn('Cancel', function () { confirmRow.classList.add('hidden'); reset.classList.remove('hidden'); }, 'quiet'));
    var readN = readTopics().length, cardsN = Object.keys(d.srs).length;
    show(el('h1', { text: 'Settings' }),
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
  var APPVER = '0.8.0';
  function route() {
    var parts = (location.hash || '#/learn').slice(2).split('/');
    var tab = parts[0] || 'learn';
    document.querySelectorAll('.tabs a').forEach(function (a) { if (a.getAttribute('data-tab') === (tab === 'topic' ? 'learn' : tab)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    switch (tab) {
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
      default: return learn();
    }
  }
  window.addEventListener('hashchange', route);
  updateStreak();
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
