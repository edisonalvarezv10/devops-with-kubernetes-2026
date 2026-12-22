const http=require('node:http');
const {Pool}=require('pg');
const pool=new Pool({connectionTimeoutMillis:1500});
let initialized=false;
async function database(){
  if(!initialized){
    await pool.query('CREATE TABLE IF NOT EXISTS counter (id integer PRIMARY KEY, count integer NOT NULL)');
    await pool.query('INSERT INTO counter(id,count) VALUES(1,0) ON CONFLICT DO NOTHING');
    initialized=true;
  }
}
http.createServer(async(req,res)=>{
  try{
    if(req.method!=='GET'){res.writeHead(405);return res.end();}
    await database();
    if(req.url==='/healthz'){await pool.query('SELECT 1');return res.end('ready');}
    if(req.url==='/pingpong'){const r=await pool.query('UPDATE counter SET count=count+1 WHERE id=1 RETURNING count-1 AS previous');return res.end('pong '+r.rows[0].previous);}
    if(req.url==='/pongs'){const r=await pool.query('SELECT count FROM counter WHERE id=1');return res.end(String(r.rows[0].count));}
    res.writeHead(404);res.end('Not found');
  }catch(e){initialized=false;console.error(e.message);res.writeHead(503);res.end('Database unavailable');}
}).listen(Number(process.env.PORT||8080),'0.0.0.0');
