const http = require('node:http');
const fs = require('node:fs/promises');
const port = Number(process.env.PORT);
const cache = process.env.CACHE_FILE;
const ttl = Number(process.env.CACHE_TTL_MS);
let pending; let healthy=true;
const refresh = async () => {
  const response = await fetch(process.env.IMAGE_URL, {signal: AbortSignal.timeout(30000)});
  if (!response.ok) throw new Error('Image request failed: ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(cache + '.tmp', bytes); await fs.rename(cache + '.tmp', cache); return bytes;
};
async function image() {
  try { const stat = await fs.stat(cache); if (Date.now() - stat.mtimeMs < ttl) return fs.readFile(cache); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  if (!pending) pending = refresh().finally(() => { pending = undefined; });
  try { return await pending; } catch (e) { try { return await fs.readFile(cache); } catch { throw e; } }
}
const page = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Todo app</title><body><h1>Todo app</h1><img src="/image" alt="Daily inspiration" width="480"><form id="todoForm"><label>New todo <input name="todo" maxlength="140" required></label><button type="submit">Send</button></form><button id="breakApp">Break app</button><ul id="todos"></ul><script>const form=document.getElementById("todoForm"),list=document.getElementById("todos");async function load(){const r=await fetch("/todos");const tasks=await r.json();list.replaceChildren(...tasks.map(t=>{const li=document.createElement("li");li.textContent=t.text+" ";if(t.done){li.style.textDecoration="line-through";}const b=document.createElement("button");b.textContent=t.done?"Undo":"Done";b.onclick=async()=>{const r=await fetch("/todos/"+t.id,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({done:!t.done})});if(r.ok)await load();};li.appendChild(b);return li;}));}form.addEventListener("submit",async e=>{e.preventDefault();const r=await fetch("/todos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:form.elements.todo.value})});if(r.ok){form.reset();await load();}else{alert("Could not create todo");}});document.getElementById("breakApp").onclick=async()=>{await fetch("/break",{method:"POST"});document.body.textContent="App unavailable, waiting for restart";};load().catch(console.error);</script></body></html>';
http.createServer(async (req,res) => {if(req.url==='/livez'){res.writeHead(healthy?200:500);return res.end(healthy?'ok':'broken');} if(req.url==='/break'&&req.method==='POST'){healthy=false;res.writeHead(200);return res.end('broken');} if(!healthy){res.writeHead(503);return res.end('Unavailable');} if(req.url==='/healthz'){try{const check=await fetch('http://todo-backend:8080/healthz',{signal:AbortSignal.timeout(2000)});res.writeHead(check.ok?200:503);return res.end('health');}catch(e){console.error(e.message);res.writeHead(503);return res.end('Database unavailable');}}
  try {
    if (req.method === 'GET' && req.url === '/') { res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}); return res.end(page); }
    if (req.method === 'GET' && req.url === '/image') { const bytes = await image(); res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'no-cache'}); return res.end(bytes); }
    res.writeHead(404); res.end('Not found');
  } catch (e) { console.error(e); res.writeHead(503); res.end('Image unavailable'); }
}).listen(port,'0.0.0.0',()=>console.log('Server started in port '+port));
