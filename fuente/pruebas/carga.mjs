/* Tiempo de apertura con la CPU frenada: primer dibujo y portada lista.  node carga.mjs url… */
import {b,mk} from './util.mjs';
for(const u of process.argv.slice(2)){const r=[];for(let i=0;i<5;i++){const p=await mk('about:blank');const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:6});await p.goto(u);await p.waitForSelector('[data-a="nueva:cole"]');
 r.push(await p.evaluate(async()=>{await new Promise(r=>setTimeout(r,900));const f=performance.getEntriesByName('first-contentful-paint')[0]?.startTime|0,n=performance.getEntriesByType('navigation')[0];return[f,n.domContentLoadedEventEnd|0,n.responseEnd|0]}));await p.context().close()}
 r.sort((a,b)=>a[0]-b[0]);console.log(u,'primer dibujo / lista / descarga',r[2],JSON.stringify(r))}await b.close();
