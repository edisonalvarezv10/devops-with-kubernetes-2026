const http = require('node:http');
const port = Number(process.env.PORT || 8080);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
const page = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Todo app</title><body><h1>Todo app</h1><p>Kubernetes project</p></body></html>';
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') { res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}); res.end(page); }
  else { res.writeHead(404); res.end('Not found'); }
});
server.listen(port, '0.0.0.0', () => console.log('Server started in port ' + port));
