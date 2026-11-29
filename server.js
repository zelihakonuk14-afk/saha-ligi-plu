// Saha Ligi Plus Online - lightweight room/presence server
// Node.js 20+; install dependencies with: npm install
const http = require('http');
const { WebSocketServer, WebSocket } = require('ws');
const crypto = require('crypto');
const PORT = process.env.PORT || 3000;
const rooms = new Map();
const server = http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/plain; charset=utf-8'});res.end('Saha Ligi Plus Online server is running.');});
const wss = new WebSocketServer({server, maxPayload: 64 * 1024});
function send(ws,obj){if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(obj));}
function publish(room){const peers=[...room.clients].filter(c=>c.readyState===WebSocket.OPEN).map(c=>({id:c.pid,presence:c.presence||{}}));for(const c of room.clients)send(c,{type:'peers',peers});if(!room.clients.size)rooms.delete(room.name);}
wss.on('connection',ws=>{
  ws.pid=crypto.randomBytes(6).toString('hex');ws.room=null;ws.presence={};
  ws.on('message',raw=>{let m;try{m=JSON.parse(raw.toString())}catch{return}
    if(m.type==='join'){
      const name=String(m.room||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40);
      if(!name)return send(ws,{type:'error',message:'Geçersiz oda kodu'});
      let room=rooms.get(name);if(!room){room={name,clients:new Set()};rooms.set(name,room)}
      if(room.clients.size>=2)return send(ws,{type:'error',message:'Bu oda dolu (en fazla 2 oyuncu)'});
      ws.room=room;room.clients.add(ws);send(ws,{type:'joined',id:ws.pid});publish(room);return;
    }
    if(!ws.room)return;
    if(m.type==='presence'){
      const data=m.data||{};ws.presence={...ws.presence,...data};publish(ws.room);
    } else if(m.type==='leave')ws.close();
  });
  ws.on('close',()=>{if(ws.room){ws.room.clients.delete(ws);publish(ws.room);ws.room=null}});
});
server.listen(PORT,()=>console.log(`Saha Ligi Plus Online listening on ${PORT}`));
