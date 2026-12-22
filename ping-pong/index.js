const http = require('node:http');
let count=0;
http.createServer((req,res)=>{
 res.setHeader('Content-Type','text/plain');
 if(req.method==='GET'&&req.url==='/pingpong')return res.end('pong '+count++);
 if(req.method==='GET'&&req.url==='/pongs')return res.end(String(count));
 res.writeHead(404);res.end('Not found');
}).listen(Number(process.env.PORT||8080),'0.0.0.0');
