import {Aedes} from 'aedes';import {WebSocketServer,createWebSocketStream} from 'ws';import http from 'http';import fs from 'fs';
for(const p of [9101,9102]){const a=await Aedes.createBroker();const s=new WebSocketServer({port:p,handleProtocols:x=>[...x][0]});s.on('connection',w=>{const t=createWebSocketStream(w);t.on('error',()=>{});a.handle(t)})}
const D=process.env.JUEGO||'/mnt/project-files/empanao';
http.createServer((q,r)=>{const f=q.url.split(/[?#]/)[0]==='/icono.png'?'/icono.png':'/index.html';r.setHeader('content-type',f.endsWith('png')?'image/png':'text/html');try{r.end(fs.readFileSync(D+f))}catch{r.statusCode=404;r.end()}}).listen(9100)
