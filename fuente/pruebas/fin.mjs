/* Escenas del final, puestas a mano */
import {b,er,mk,sigue,U} from './util.mjs';const [,,modo='cole']=process.argv,D=process.env.FOTOS;
const H=await mk(U,390,780,`localStorage.setItem("em_o",JSON.stringify({v:3,tope:10,seg:20,def:10}))`);await H.click(`[data-a="nueva:${modo}"]`);await H.fill('#nombre','Álvaro');await H.click('[data-a=crea]');await H.waitForSelector('.qr');const ps=[H];
for(const n of['Marta','Javi','Mari Carmen']){const p=await mk(H.url());await p.fill('#nombre',n);await p.click('[data-a=entra]');ps.push(p)}
await H.waitForFunction(()=>prueba.P().pl.length===4);await H.waitForTimeout(400);const G=ps[1];let k=0;const f=async(n,p=G)=>p.screenshot({path:`${D}/${String(k++).padStart(2,'0')}${n}.jpg`,type:'jpeg',quality:70});
await H.click('[data-a=empieza]');await H.waitForTimeout(500);
await H.evaluate(()=>{const P=prueba.P(),g=P.pl.map(p=>p.id);[3,10,6,1].forEach((x,i)=>P.pl[i].pts=x);P.bo[g[1]]={l:[["lim",g[0],3,1,""],["lim",g[2],3,1,""]],es:[[1,3],[1,2]],m:1,c:6,v:5,roto:0,cer:0};P.r=9;for(const i of g)prueba.H().hist[i]=[1,2,3].map(r=>({r,f:0,n:"",as:"",p:0}));prueba.llama('escena')("acaba",{burr:[]})});await H.evaluate(()=>prueba.cambio());
const seq=async(l,n)=>{const q=Date.now();for(const t of l){const w=t-(Date.now()-q);if(w>0)await H.waitForTimeout(w);await f(n)}};
await seq([500,1200],'acaba');for(let j=0;j<4;j++){const F=await H.evaluate(()=>prueba.P().f);if(F!=='acaba'&&F!=='cobro'&&F!=='regalo')break;if(F==='cobro'){await seq([600,1450,2300],'cobro');if(await G.$('[data-a^="doy:"]')){for(let z=0;z<4;z++)await G.evaluate(()=>document.querySelector('[data-a^="doy:"]')?.click());await f('doy');await H.waitForFunction(()=>prueba.P().f!=='cobro')}else await sigue(H)}else{if(F==='regalo')await seq([1100,2000],'regalo');await sigue(H)}await H.waitForTimeout(120)}
await H.waitForFunction(()=>prueba.P().f==='final');await seq([1500,2200,4200,6700,7600,9600],'final');const m=[];for(let i=0;i<3;i++){m.push(await H.evaluate(()=>prueba.Mus.suena));await H.waitForTimeout(700)}
await sigue(H);await H.waitForFunction(()=>prueba.P().f==='notas');await seq([450,1300,2100],'notas');await G.evaluate(()=>scrollBy(0,700));await H.waitForTimeout(300);await f('notas');m.push(await H.evaluate(()=>prueba.Mus.suena));
await H.click('[data-a=atras]');await H.waitForTimeout(400);await f('salir',H);console.log(modo,m,[...new Set(er)]);await b.close();
