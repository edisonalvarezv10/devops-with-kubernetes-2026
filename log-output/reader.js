const http = require('node:http');
const fs = require('node:fs');
http.createServer((req,res) => {
  if (req.method !== 'GET' || !['/','/log'].includes(req.url)) { res.writeHead(404); return res.end('Not found'); }
  try { const line = fs.readFileSync('/data/status.txt','utf8'); res.writeHead(200,{'Content-Type':'text/plain'}); let count = '0'; try { count = fs.readFileSync('/shared/count.txt','utf8').trim(); } catch (e) { if(e.code !== 'ENOENT') throw e; } res.end(line + '. Ping / Pongs: ' + count); }
  catch { res.writeHead(503); res.end('Waiting for writer'); }
}).listen(Number(process.env.PORT || 8080),'0.0.0.0');
