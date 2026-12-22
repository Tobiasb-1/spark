// Lists every factual statement in a topic (lesson text, tables, formulas, examples, quiz answers, cards)
// so each can be fact-checked. Run: node tools/claims.js docs <topicId> [<topicId>...]
const S = require('./load.js');
const strip = s => String(s).replace(/\*\*|\*/g, '').replace(/\s+/g, ' ').trim();
function blockText(b) {
  if (typeof b === 'string') return [b];
  const out = [];
  for (const k of ['h', 'p']) if (b[k]) out.push(b[k]);
  for (const k of ['ul', 'ol', 'an', 'job', 'diff', 'warn']) if (b[k]) out.push(...[].concat(b[k]));
  if (b.f) { out.push('FORMULA: ' + b.f); (b.where || []).forEach(w => out.push('  ' + w[0] + ': ' + w[1])); if (b.note) out.push(b.note); }
  if (b.ex) out.push('EXAMPLE: ' + b.ex.q + ' | ' + b.ex.s.join(' ; ') + ' | ANS: ' + (b.ex.a || ''));
  if (b.tbl) { out.push('TABLE: ' + b.tbl.head.join(' / ')); b.tbl.rows.forEach(r => out.push('  ' + r.join(' / '))); }
  if (b.screen) { out.push('SCREEN: ' + b.screen.app + ' | ' + (b.screen.title || '') + ' | ' + b.screen.head.join(' / ')); b.screen.rows.forEach(r => out.push('  ' + r.join(' / '))); if (b.screen.foot) out.push('  ' + b.screen.foot); }
  if (b.sld) { out.push('SLD: ' + b.sld.chain.join(' -> ')); (b.sld.ways || []).forEach(w => out.push('  way: ' + w)); }
  if (b.tri) out.push('DIAGRAM: right-angled triangle, ' + b.tri.p + ' along the bottom, ' + b.tri.q + ' up the side, ' + b.tri.s + ' along the slope, angle φ between P and S');
  if (b.check) out.push('CHECK: ' + b.check.q + ' => ' + b.check.o[b.check.a] + ' (' + b.check.why + ')');
  return out;
}
for (const id of process.argv.slice(3)) {
  const t = S.topic(id); if (!t) { console.log('no topic', id); continue; }
  console.log('### ' + t.id + ' ' + t.title);
  t.sections.forEach((s, i) => { console.log('## ' + s.t); s.b.forEach(b => blockText(b).forEach(x => console.log('- ' + strip(x)))); });
  console.log('## Recap'); t.recap.forEach(x => console.log('- ' + strip(x)));
  console.log('## Quiz'); t.quiz.forEach((q, i) => console.log('- Q' + i + ': ' + strip(q.q) + ' => ' + strip(q.o[q.a]) + ' (' + strip(q.why) + ')'));
  console.log('## Cards'); t.cards.forEach(c => console.log('- ' + strip(c.f) + ' = ' + strip(c.b)));
}
