// Minimal static file server for previewing the site locally. Usage: node serve.js <root> <port>
// A missing address gets the site's own 404.html with status 404, the way GitHub Pages serves it.
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2]), port = Number(process.argv[3]) || 4173;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
const headers = file => ({ 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
const notFound = path.join(root, '404.html');
http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(root, rel.endsWith('/') ? rel + 'index.html' : rel);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (!err) { res.writeHead(200, headers(file)).end(data); return; }
    fs.readFile(notFound, (missing, page) => {
      if (missing) res.writeHead(404).end('Not found');
      else res.writeHead(404, headers(notFound)).end(page);
    });
  });
}).listen(port, '127.0.0.1', () => console.log(`Serving ${root} on http://localhost:${port}`));
