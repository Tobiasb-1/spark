// Checks that saved progress and imported backups are cleaned safely.
// Run: node tools/teststorage.js docs
process.argv[2] = process.argv[2] || 'docs';
const S = require('./load.js');
let problems = 0;
const fail = m => { problems++; console.log('PROBLEM:', m); };

// 1. Good data survives unchanged.
const good = { v: 1, read: { m1t3: 1700000000000 }, part: { m2t1: 2 }, best: { m1t3: 0.8 },
  srs: { 'm1t3:c0': { b: 2, due: 1700000000000 } }, gen: { ohm: { n: 5, r: 4 } },
  flags: [{ where: 'm1t3', note: 'typo', at: '2026-12-21T10:00:00Z' }], days: ['2026-12-20', '2026-12-21'],
  quizzes: 3, exams: [{ d: '2026-12-21', r: 30, n: 40 }], scen: { sc1: 0.67 } };
const c = S.clean(JSON.parse(JSON.stringify(good)));
if (JSON.stringify(c) !== JSON.stringify(good)) fail('good data changed: ' + JSON.stringify(c));

// 2. Every id the app stores matches the allowed key pattern.
const ID = /^[A-Za-z0-9:_-]{1,40}$/;
S.topics.forEach(t => { if (!ID.test(t.id)) fail('topic id ' + t.id); t.cards.forEach(x => ID.test(x.id) || fail('card ' + x.id)); (t.quiz || []).forEach(q => ID.test(q.id) || fail('quiz ' + q.id)); });
S.genList.forEach(g => ID.test(g.id) || fail('gen id ' + g.id));

// 3. Hostile or broken input is cleaned into the expected shapes.
const bad = JSON.parse('{"v":1,"__proto__":{"x":1},"read":{"__proto__":{"y":1},"<img src=x>":1,"ok":"5"},"part":[1,2],' +
  '"best":{"a":"NaN","b":99},"srs":{"a":"str","b":{"b":99,"due":"x"}},"gen":{"constructor":{"n":-4,"r":"2"}},' +
  '"flags":[1,null,{"where":{"a":1},"note":123,"at":5}],"days":["2026-01-01",5,"<b>"],"quizzes":"lots","exams":[{"d":7,"r":"x","n":0},"x"]}');
const b = S.clean(bad);
const expect = { v: 1, read: { ok: 5 }, part: {}, best: { a: 0, b: 1 }, srs: { b: { b: 5, due: 0 } }, gen: { constructor: { n: 0, r: 2 } },
  flags: [{ where: '', note: '', at: '' }], days: ['2026-01-01'], quizzes: 0, exams: [{ d: '', r: 0, n: 1 }], scen: {} };
if (JSON.stringify(b) !== JSON.stringify(expect)) fail('hostile data not cleaned as expected: ' + JSON.stringify(b));
if (({}).x || ({}).y) fail('prototype polluted');
if (Object.getPrototypeOf(b.read) !== Object.prototype) fail('prototype of read changed');
['', null, 5, 'x', []].forEach(v => { const r = S.clean(v); if (!r || r.v !== 1 || !Array.isArray(r.days)) fail('clean(' + JSON.stringify(v) + ')'); });

// 4. Lookups by name from the address bar cannot reach built-in properties.
['constructor', '__proto__', 'toString'].forEach(k => { if (S.gens[k]) fail('S.gens[' + k + '] is defined'); if (S.topic(k)) fail('S.topic(' + k + ')'); });

console.log('storage checks: ' + problems + ' problems');
process.exit(problems ? 1 : 0);
