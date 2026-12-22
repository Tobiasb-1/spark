// Builds a single-file preview of the app (for viewing inside Claude, where service workers are blocked).
// Usage: node tools/build-preview.js docs out.html
const fs = require('fs'), path = require('path');
const dir = process.argv[2], out = process.argv[3];
let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n/, '');
html = html.replace(/<link rel="manifest"[^>]*>\n/, '').replace(/<link rel="(icon|apple-touch-icon)"[^>]*>\n/g, '');
html = html.replace('<link rel="stylesheet" href="app.css">', () => '<style>\n' + fs.readFileSync(path.join(dir, 'app.css'), 'utf8') + '</style>');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => '<script>\n' + fs.readFileSync(path.join(dir, src), 'utf8').replace(/<\/script/gi, '<\\/script') + '\n</script>');
html = html.replace('</title>', '</title>\n<meta name="claude:search" content="Spark is a phone study app for UK power engineering. Read lessons, practise endless calculations, take quizzes and timed mock exams, and review flashcards. Green header with yellow switchboard drawings and tabs along the bottom.">');
fs.writeFileSync(out, html);
console.log('wrote', out, (html.length / 1024).toFixed(0) + ' KB');
