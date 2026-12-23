const http=require('node:http');const fs=require('node:fs');
http.createServer(async(req,res)=>{
 if(req.method!=='GET'||!['/','/log'].includes(req.url)){res.writeHead(404);return res.end('Not found');}
 try{const status=fs.readFileSync('/data/status.txt','utf8');const p=await fetch(process.env.PING_URL||'http://ping-pong:8080/pongs',{signal:AbortSignal.timeout(5000)});if(!p.ok)throw Error('Ping service unavailable');const greeting=process.env.GREETER_URL ? await (await fetch(process.env.GREETER_URL,{signal:AbortSignal.timeout(5000)})).text() : '';res.end('file content: '+fs.readFileSync('/config/information.txt','utf8')+'\nenv variable: MESSAGE='+process.env.MESSAGE+'\n'+status+'. Ping / Pongs: '+await p.text()+'\nGreeter: '+greeting);}catch(e){console.error(e);res.writeHead(503);res.end('Waiting for services');}
}).listen(Number(process.env.PORT||8080),'0.0.0.0');
