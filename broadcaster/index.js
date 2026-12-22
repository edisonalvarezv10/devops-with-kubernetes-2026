const http=require('node:http');const {connect,StringCodec}=require('nats');
async function main(){
 const nc=await connect({servers:process.env.NATS_URL});const sc=StringCodec();
 const sub=nc.subscribe('todos.events',{queue:'todo-broadcasters'});await nc.flush();
 http.createServer((req,res)=>res.end('ready')).listen(8080,'0.0.0.0');
 for await(const m of sub){
  const event=JSON.parse(sc.decode(m.data)); const payload={user:'bot',message:'Todo '+event.action+': '+event.todo.text,eventId:event.id};
  try{if(process.env.WEBHOOK_URL){const r=await fetch(process.env.WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error(r.status);}console.log(JSON.stringify(payload));}catch(e){console.error(e.message);}
 }
}main().catch(e=>{console.error(e);process.exit(1)});
