const S = require('./load.js');
let bad = 0; const ids = new Set();
function err(m) { console.log('PROBLEM', m); bad++; }
for (const id of Object.keys(S.sources)) if (!S.topics.some(t => t.id === id)) err('sources for unknown topic ' + id);
for (const t of S.topics) {
  if (ids.has(t.id)) err('dup topic ' + t.id); ids.add(t.id);
  if (!S.module(t.mod)) err('no module ' + t.id);
  for (const k of ['title', 'intro', 'sections', 'recap', 'quiz']) if (!t[k]) err(t.id + ' missing ' + k);
  const qs = t.quiz.slice();
  t.sections.forEach((s, i) => s.b.forEach(b => { if (b && b.check) qs.push(b.check); if (b && typeof b === 'object' && !['h','p','ul','ol','an','job','diff','warn','f','ex','tbl','check','screen','sld','tri'].some(k => k in b)) err(t.id + ' unknown block in section ' + i + ': ' + JSON.stringify(b).slice(0, 80)); }));
  for (const q of qs) {
    if (!Array.isArray(q.o) || q.o.length < 3) err(t.id + ' few options: ' + q.q);
    if (!(q.a >= 0 && q.a < q.o.length)) err(t.id + ' bad answer index: ' + q.q);
    if (new Set(q.o).size !== q.o.length) err(t.id + ' duplicate options: ' + q.q);
    if (!q.why) err(t.id + ' no explanation: ' + q.q);
    if ((q.q + q.o.join('') + (q.why||'')).split('**').length % 2 === 0) err(t.id + ' unbalanced ** in ' + q.q);
  }
  const src = S.sources[t.id];
  if (!Array.isArray(src) || !src.length) err(t.id + ' has no "Checked against" sources');
  else for (const x of src) if (typeof x !== 'string' || x.length < 5) err(t.id + ' bad source entry');
  const all = JSON.stringify(t);
  if (/\*\*[^*]*$/.test(all.replace(/\*\*[^*]+\*\*/g, ''))) err(t.id + ' stray **');
}

// study tools: glossary, scenarios, interview prompts
const seenTerms = new Set();
for (const x of S.terms) { if (!x.term || !x.def) err('empty term'); if (seenTerms.has(x.term.toLowerCase())) err('duplicate term ' + x.term); seenTerms.add(x.term.toLowerCase()); if (!S.topic(x.topic)) err('term ' + x.term + ' links to missing topic ' + x.topic); }
for (const sc of S.scenarios) { if (!S.topic(sc.topic)) err('scenario ' + sc.id + ' bad topic'); if (!sc.situation || !sc.steps.length) err('scenario ' + sc.id + ' empty');
  for (const q of sc.steps) { if (!Array.isArray(q.o) || q.o.length < 3) err(sc.id + ' few options'); if (!(q.a >= 0 && q.a < q.o.length)) err(sc.id + ' bad answer index: ' + q.q); if (!q.why) err(sc.id + ' no explanation'); if (new Set(q.o).size !== q.o.length) err(sc.id + ' duplicate options'); } }
if (new Set(S.scenarios.map(s => s.id)).size !== S.scenarios.length) err('duplicate scenario ids');
for (const p of S.prompts) { if (!p.q || !Array.isArray(p.pts) || p.pts.length < 2) err('prompt needs points: ' + p.q); if (!S.topic(p.topic)) err('prompt bad topic: ' + p.q); }
console.log(S.terms.length, 'glossary terms,', S.scenarios.length, 'scenarios,', S.prompts.length, 'interview prompts');
// answer position spread (avoid always "b")
const pos = [0, 0, 0, 0, 0]; S.topics.forEach(t => t.quiz.forEach(q => pos[q.a]++));
console.log('answer positions (shuffled at runtime anyway):', pos.join(' '));
console.log(S.topics.length, 'topics,', S.topics.reduce((n, t) => n + t.quiz.length, 0), 'quiz questions,', S.topics.reduce((n, t) => n + t.cards.length, 0), 'cards,', S.genList.length, 'generators;', bad, 'problems');
process.exit(bad ? 1 : 0);
