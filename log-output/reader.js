const http = require('node:http');
const fs = require('node:fs');
http.createServer((req,res) => {
  if (req.method !== 'GET' || !['/','/log'].includes(req.url)) { res.writeHead(404); return res.end('Not found'); }
  try { const line = fs.readFileSync('/data/status.txt','utf8'); res.writeHead(200,{'Content-Type':'text/plain'}); res.end(line); }
  catch { res.writeHead(503); res.end('Waiting for writer'); }
}).listen(Number(process.env.PORT || 8080),'0.0.0.0');
