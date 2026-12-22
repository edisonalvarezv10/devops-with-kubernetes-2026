const http = require('node:http');
const port = Number(process.env.PORT || 8080);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
const server = http.createServer((req, res) => { res.writeHead(404); res.end('Not found'); });
server.listen(port, '0.0.0.0', () => console.log('Server started in port ' + port));
