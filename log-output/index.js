const { randomUUID } = require('node:crypto');
const http = require('node:http');
const id = randomUUID();
const status = () => new Date().toISOString() + ': ' + id;
console.log(status());
setInterval(() => console.log(status()), 5000);
http.createServer((req, res) => {
  if (req.method === 'GET' && ['/', '/log'].includes(req.url)) { res.writeHead(200, {'Content-Type':'text/plain'}); res.end(status()); }
  else { res.writeHead(404); res.end('Not found'); }
}).listen(Number(process.env.PORT || 8080), '0.0.0.0');
