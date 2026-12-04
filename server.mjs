// 編集画面のサーバー。npm start → http://localhost:3123
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
const ROOT = path.dirname(new URL(import.meta.url).pathname), PORT = Number(process.env.PORT || 3123);
const OUT = path.join(ROOT, 'out'); fs.mkdirSync(OUT, {recursive: true});
const IDS = ['Project'];
const TYPES = {'.png': 'image/png', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.wav': 'audio/wav'};
const jobs = {};
const send = (res, code, body, type = 'application/json') => { res.writeHead(code, {'Content-Type': type, 'Access-Control-Allow-Origin': '*'}); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
// 音や動画は途中から読めるように Range にも答える
let curReq = null;
const file = (res, p, type) => {
  if (!fs.existsSync(p)) return send(res, 404, 'not found', 'text/plain');
  const buf = fs.readFileSync(p); const m = /bytes=(\d*)-(\d*)/.exec(curReq?.headers.range || '');
  if (!m) { res.writeHead(200, {'Content-Type': type, 'Content-Length': buf.length, 'Accept-Ranges': 'bytes', 'Access-Control-Allow-Origin': '*'}); return res.end(buf); }
  const a = m[1] ? Number(m[1]) : buf.length - Number(m[2]); const b = m[1] && m[2] ? Math.min(Number(m[2]), buf.length - 1) : buf.length - 1;
  res.writeHead(206, {'Content-Type': type, 'Content-Length': b - a + 1, 'Content-Range': `bytes ${a}-${b}/${buf.length}`, 'Accept-Ranges': 'bytes', 'Access-Control-Allow-Origin': '*'}); res.end(buf.subarray(a, b + 1));
};

http.createServer((req, res) => {
  curReq = req;
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/') return file(res, path.join(ROOT, 'editor/index.html'), 'text/html; charset=utf-8');
  if (u.pathname === '/style.css') return file(res, path.join(ROOT, 'editor/style.css'), 'text/css; charset=utf-8');
  if (u.pathname === '/editor.js') return file(res, path.join(ROOT, 'dist/editor.js'), 'text/javascript; charset=utf-8');
  if (u.pathname.startsWith('/thumbs/') || u.pathname.startsWith('/charas/') || u.pathname.startsWith('/se/')) {
    const rel = path.normalize(decodeURIComponent(u.pathname)).replace(/^(\.\.[\/])+/, '');
    const p = path.join(ROOT, 'public', rel);
    if (!p.startsWith(path.join(ROOT, 'public'))) return send(res, 403, 'no', 'text/plain');
    return file(res, p, TYPES[path.extname(p)] || 'application/octet-stream');
  }
  if (u.pathname === '/selftest') { res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'}); return res.end('<!doctype html><meta charset=utf-8><title>selftest</title><div id=root></div><script src="/selftest.js"></script>'); }
  if (u.pathname === '/selftest.js') return file(res, path.join(ROOT, 'dist/selftest.js'), 'text/javascript; charset=utf-8');
  if (u.pathname === '/api/ping') return send(res, 200, {ok: true});
  if (u.pathname.startsWith('/out/')) {
    const name = path.basename(decodeURIComponent(u.pathname.slice(5)));
    return file(res, path.join(OUT, name), 'video/mp4');
  }
  if (u.pathname === '/api/status') return send(res, 200, jobs[u.searchParams.get('job')] || {state: 'error', message: 'job がありません'});
  if (u.pathname === '/api/render' && req.method === 'POST') {
    let body = ''; req.on('data', (c) => { body += c; if (body.length > 300e6) req.destroy(); }); req.on('end', () => {
      let j; try { j = JSON.parse(body); } catch { return send(res, 400, {error: 'bad json'}); }
      if (!IDS.includes(j.id)) return send(res, 400, {error: 'unknown template'});
      const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
      const propsFile = path.join(OUT, `.props_${stamp}.json`), name = `${j.id}_${stamp}.mp4`;
      fs.writeFileSync(propsFile, JSON.stringify(j.props || {}));
      const id = stamp; jobs[id] = {state: 'running', progress: 0};
      const p = spawn('npx', ['remotion', 'render', 'src/root.jsx', j.id, path.join('out', name), `--props=${propsFile}`], {cwd: ROOT});
      let log = '';
      const onData = (d) => { const s = d.toString(); log += s;
        for (const m of s.matchAll(/(Rendered|Encoded) (\d+)\/(\d+)/g)) jobs[id].progress = (m[1] === 'Rendered' ? 0 : 0.5) + 0.5 * Number(m[2]) / Number(m[3]); };
      p.stdout.on('data', onData); p.stderr.on('data', onData);
      p.on('close', (code) => { fs.rmSync(propsFile, {force: true});
        jobs[id] = code === 0 ? {state: 'done', progress: 1, file: name} : {state: 'error', message: log.split('\n').filter(Boolean).slice(-3).join(' / ')}; });
      send(res, 200, {job: id});
    });
    return;
  }
  send(res, 404, 'not found', 'text/plain');
}).listen(PORT, '127.0.0.1', () => console.log(`編集画面: http://localhost:${PORT}`));
