const http = require('node:http');
const fs = require('node:fs/promises');
const port = Number(process.env.PORT || 8080);
const cache = '/cache/image.jpg';
const ttl = 10 * 60 * 1000;
let pending;
const refresh = async () => {
  const response = await fetch('https://picsum.photos/1200', {signal: AbortSignal.timeout(30000)});
  if (!response.ok) throw new Error('Image request failed: ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(cache + '.tmp', bytes); await fs.rename(cache + '.tmp', cache); return bytes;
};
async function image() {
  try { const stat = await fs.stat(cache); if (Date.now() - stat.mtimeMs < ttl) return fs.readFile(cache); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  if (!pending) pending = refresh().finally(() => { pending = undefined; });
  try { return await pending; } catch (e) { try { return await fs.readFile(cache); } catch { throw e; } }
}
const page = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Todo app</title><body><h1>Todo app</h1><img src="/image" alt="Daily inspiration" width="480"><form onsubmit="return false"><label>New todo <input name="todo" maxlength="140" required></label><button type="submit">Send</button></form><ul><li>Learn Kubernetes</li><li>Deploy the todo application</li><li>Review cluster logs</li></ul></body></html>';
http.createServer(async (req,res) => {
  try {
    if (req.method === 'GET' && req.url === '/') { res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}); return res.end(page); }
    if (req.method === 'GET' && req.url === '/image') { const bytes = await image(); res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'no-cache'}); return res.end(bytes); }
    res.writeHead(404); res.end('Not found');
  } catch (e) { console.error(e); res.writeHead(503); res.end('Image unavailable'); }
}).listen(port,'0.0.0.0',()=>console.log('Server started in port '+port));
