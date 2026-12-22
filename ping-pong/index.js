const http = require('node:http');
let count = 0;
http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/pingpong') { res.writeHead(200, {'Content-Type':'text/plain'}); res.end('pong ' + count++); }
  else { res.writeHead(404); res.end('Not found'); }
}).listen(Number(process.env.PORT || 8080), '0.0.0.0');
