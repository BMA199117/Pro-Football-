// Render drills to 1080x1350 JPGs: node shot.cjs <id> [id...]  (run inside the work folder)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path')
const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' }
const srv = http.createServer((q, r) => { const f = path.join(__dirname, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); r.end(d) }) }).listen(8779)
;(async () => { const b = await chromium.launch(); fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true })
  for (const id of process.argv.slice(2)) { const p = await b.newPage({ viewport: { width: 1080, height: 1350 } }); p.on('pageerror', e => console.log('ERR', id, e.message))
    await p.goto('http://localhost:8779/flat.html?id=' + id); await p.waitForFunction('window.ready', null, { timeout: 60000 })
    await p.screenshot({ path: path.join(__dirname, 'out', id + '.jpg'), type: 'jpeg', quality: 93 }); await p.close(); console.log('ok', path.join(__dirname, 'out', id + '.jpg')) }
  await b.close(); srv.close() })()
