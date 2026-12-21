// Loads Spark source files into a Node context for testing.
const fs = require('fs'), path = require('path');
global.localStorage = { getItem() { return null; }, setItem() {} };
const dir = process.argv[2];
const files = ['core.js', 'gen.js', ...fs.readdirSync(path.join(dir, 'content')).sort().map(f => 'content/' + f)];
let src = '';
for (const f of files) if (fs.existsSync(path.join(dir, f))) src += fs.readFileSync(path.join(dir, f), 'utf8') + '\n';
module.exports = new Function(src + '; return SPARK;')();
