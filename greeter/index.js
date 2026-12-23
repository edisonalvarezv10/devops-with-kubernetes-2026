const http = require('node:http');
http.createServer((req,res)=>{ if(req.method!=='GET'){res.statusCode=405;return res.end();}res.end('Hello from '+process.env.VERSION); }).listen(8080,'0.0.0.0');
