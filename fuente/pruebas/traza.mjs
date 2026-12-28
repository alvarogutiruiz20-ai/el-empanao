/* Qué gasta: desglose de la pantalla dada.  node traza.mjs sala|nevera|corona|platos */
import {b,er,mk,U} from './util.mjs';import fs from 'fs';
const s=fs.readFileSync('mide.mjs','utf8');void s;
const q=process.argv[2];const G=await mk(U,390,780,`localStorage.setItem("em_o",JSON.stringify({tope:10,seg:60,def:25}))`);const c=await G.context().newCDPSession(G);
await G.click('[data-a="nueva:cole"]');await G.fill('#nombre','Álvaro');await G.click('[data-a=crea]');await G.waitForSelector('.qr');
await G.evaluate(()=>{const P=prueba.P(),q=P.pl[0];for(let i=1;i<8;i++)P.pl.push({...JSON.parse(JSON.stringify(q)),id:'abcde'+i,n:'Persona '+i,c:i});prueba.H().vis=new Proxy({},{get:()=>Date.now(),set:()=>true});prueba.cambio()});await G.waitForTimeout(3000);
const R=(f,o)=>G.evaluate(([f,o])=>{const P=prueba.P(),g=P.pl.map(p=>p.id);P.r=3;const x=eval('('+o+')')(P,g);prueba.llama('escena')(f,x,0);prueba.cambio()},[f,o]);
const ev=[];c.on('Tracing.dataCollected',e=>ev.push(...e.value));
if(q!=='sala')await G.evaluate(()=>{prueba.O.comb=false;prueba.P().x.comb=false;prueba.P().x.piz=false;prueba.P().x.dir=false;prueba.llama('empieza')();prueba.cambio()});await G.waitForTimeout(1500);
await c.send('Emulation.setCPUThrottlingRate',{rate:6});await c.send('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['devtools.timeline','disabled-by-default-devtools.timeline']}});
if(q==='nevera')await R('abre','(P,g)=>({rows:[{t:"París",ok:true,ids:g.slice(0,3)},{t:"Londres",ok:false,ids:g.slice(3,5)},{t:"un burro",ok:false,ids:g.slice(5)}],va:{},sol:"París",sa:g.slice(3),ord:g.slice(3),i:0})');
if(q==='corona'||q==='platos'){await G.evaluate(()=>{prueba.P().pl.forEach((p,i)=>p.pts=[3,10,6,1,4,7,2,5][i%8])});await R('final','(P,g)=>({ordf:[...g].sort((a,b)=>P.pl.find(p=>p.id===a).pts-P.pl.find(p=>p.id===b).pts)})');if(q==='corona')await G.waitForTimeout(12500)}
if(q==='corona'){}const t0=Date.now();await G.waitForTimeout(3000);const fin=new Promise(r=>c.once('Tracing.tracingComplete',r));await c.send('Tracing.end');await fin;
const corte=q==='corona'?Math.max(...ev.filter(e=>e.ts).map(e=>e.ts))-3e6:0,m={};for(const e of ev)if(e.ph==='X'&&e.ts>corte&&e.dur){(m[e.name]??=[0,0,0]);m[e.name][0]+=e.dur/1000;m[e.name][1]++;m[e.name][2]=Math.max(m[e.name][2],e.dur/1000)}
console.log(q);console.log(Object.entries(m).sort((a,b)=>b[1][0]-a[1][0]).slice(0,16).map(([k,v])=>k.padEnd(28)+v[0].toFixed(0).padStart(7)+' ms '+String(v[1]).padStart(6)+' veces, peor '+v[2].toFixed(0)).join('\n'));await b.close();
