/* Rendimiento de cada pantalla con la CPU frenada (como un móvil flojo): fotogramas por segundo, tiempo ocupado y tirones.  node mide.mjs [freno] [personas] */
import {b,er,mk,U} from './util.mjs';const X=+(process.argv[2]||6),N=+(process.argv[3]||8);
const H=await mk(U,390,780,`localStorage.setItem("em_o",JSON.stringify({v:3,tope:10,seg:60,def:25}))`);const G=H;
const c=await G.context().newCDPSession(G);await c.send('Performance.enable');
const M=async()=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
const T=[];const mide=async(n,s=2.2)=>{await c.send('Emulation.setCPUThrottlingRate',{rate:X});await G.evaluate(()=>{window.fr=[];let a=performance.now();window.sig=1;const f=n=>{fr.push(n-a);a=n;if(window.sig)requestAnimationFrame(f)};requestAnimationFrame(f)});const a=await M();const t=Date.now();await G.waitForTimeout(s*1000);const d=await M();const w=d.Timestamp-a.Timestamp;const f=await G.evaluate(()=>{window.sig=0;return fr.slice(1)});await c.send('Emulation.setCPUThrottlingRate',{rate:1});
 T.push({pantalla:n,fps:Math.round(f.length/f.reduce((x,y)=>x+y,0)*1000),peor:Math.round(Math.max(...f)),ocupado:Math.round((d.TaskDuration-a.TaskDuration)/w*100)+'%',js:Math.round((d.ScriptDuration-a.ScriptDuration)/w*100)+'%',estilo:Math.round((d.RecalcStyleDuration-a.RecalcStyleDuration)/w*100)+'%',caja:Math.round((d.LayoutDuration-a.LayoutDuration)/w*100)+'%',nodos:d.Nodes})};
await c.send('Emulation.setCPUThrottlingRate',{rate:X});await G.reload();T.push({pantalla:'carga',ms:await G.evaluate(()=>Math.round(performance.now()))});await c.send('Emulation.setCPUThrottlingRate',{rate:1});await G.mouse.click(5,5);await G.waitForTimeout(800);
await mide('inicio');await G.click('[data-a="nueva:cole"]');await G.fill('#nombre','Álvaro');await mide('crear',1.2);await G.click('[data-a=crea]');await G.waitForSelector('.qr');await G.waitForTimeout(300);
await G.evaluate(n=>{const P=prueba.P(),q=P.pl[0];for(let i=1;i<n;i++){const id='abcde'+i;P.pl.push({...JSON.parse(JSON.stringify(q)),id,n:'Persona '+i,c:i})}prueba.H().vis=new Proxy({},{get:()=>Date.now(),set:()=>true});prueba.cambio()},N);
await mide('sala');await G.evaluate(()=>{prueba.O.comb=false;prueba.P().x.comb=false;prueba.P().x.piz=false;prueba.P().x.dir=false;prueba.llama('empieza')();prueba.cambio()});await G.waitForTimeout(200);
if(await G.evaluate(()=>prueba.P().f==='lista')){await mide('lista',1.4);await G.evaluate(()=>{prueba.llama('ronda')();prueba.cambio()})}
await mide('pregunta',2.6);const R=(f,o)=>G.evaluate(([f,o])=>{const P=prueba.P(),g=P.pl.map(p=>p.id);const x=eval('('+o+')')(P,g);prueba.llama('escena')(f,x,0);prueba.cambio()},[f,o]);
const filas='(P,g)=>({rows:[{t:"París",ok:true,ids:g.slice(0,3)},{t:"Londres",ok:false,ids:g.slice(3,5)},{t:"un burro",ok:false,ids:g.slice(5)}],va:{},sol:"París",sa:g.slice(3),ord:g.slice(3),i:0})';
await R('abre',filas);await mide('nevera',5);await R('sarten','(P,g)=>({ord:g.slice(3),i:0,sa:g.slice(3)})');await mide('sarten',3.5);await R('vota','(P,g)=>({})');await mide('votar',1.2);
await R('res','(P,g)=>({emp:[g[3]],gan:{[g[3]]:1},rotos:[],rdir:[]})');await mide('resultado',4.5);
await G.evaluate(()=>{prueba.P().pl.forEach((p,i)=>p.pts=[3,10,6,1,4,7,2,5][i%8])});await R('final','(P,g)=>({ordf:[...g].sort((a,b)=>P.pl.find(p=>p.id===a).pts-P.pl.find(p=>p.id===b).pts)})');await mide('final (platos)',4);await G.waitForTimeout(8500);await mide('final (corona)',2.5);
await G.evaluate(()=>{const P=prueba.P();P.f='res';prueba.llama('fin')?.();}).catch(()=>{});
console.table(T);console.log([...new Set(er)]);await b.close();
