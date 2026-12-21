// Lists which lesson section each quiz question links back to, and flags any with no match.
// Run: node tools/testlinks.js docs [--all]
const S = require('./load.js');
let bad = 0;
for (const t of S.topics) t.quiz.forEach((q, i) => {
  if (q.s && !t.sections.some(x => x.t === q.s)) { bad++; console.log('BAD SECTION NAME', t.id, 'q' + i, q.s); }
  const s = S.sectionFor(q);
  if (!s) { bad++; console.log('NO SECTION', t.id, 'q' + i, q.q); }
  else if (process.argv.includes('--all')) console.log(t.id, 'q' + i, '→', s.title, '|', q.q.slice(0, 70));
});
console.log('lesson links: ' + bad + ' problems');
process.exit(bad ? 1 : 0);
