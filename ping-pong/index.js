const http = require('node:http');
const fs = require('node:fs');
const path = '/shared/count.txt';
let count = 0;
try { count = Number(fs.readFileSync(path,'utf8')); } catch (e) { if(e.code !== 'ENOENT') throw e; }
http.createServer((req,res) => {
  if (req.method === 'GET' && req.url === '/pingpong') {
    const current = count;
    fs.writeFileSync(path + '.tmp', String(current + 1)); fs.renameSync(path + '.tmp', path); count++;
    res.writeHead(200,{'Content-Type':'text/plain'}); res.end('pong ' + current);
  } else { res.writeHead(404); res.end('Not found'); }
}).listen(Number(process.env.PORT || 8080),'0.0.0.0');
