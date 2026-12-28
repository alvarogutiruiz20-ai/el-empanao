/* Una partida Cole o Montón: de cada pantalla, 3 momentos del móvil 2 */
import {b,er,mk,U} from './util.mjs';import fs from 'fs';
const [,,modo='cole']=process.argv,D=process.env.FOTOS;const NOM=['Álvaro','Marta','Javi','Mari Carmen'];
const ini=`localStorage.setItem("em_o",JSON.stringify({tope:10,seg:20,def:10,pic:1}))`;
const H=await mk(U,390,780,ini);await H.click(`[data-a="nueva:${modo}"]`);await H.fill('#nombre',NOM[0]);await H.click('[data-a=crea]');await H.waitForSelector('.qr');const ps=[H];
for(let i=1;i<4;i++){const p=await mk(H.url(),390,780);await p.fill('#nombre',NOM[i]);await p.click('[data-a=entra]');ps.push(p)}
const G=ps[1];await H.waitForFunction(()=>prueba.P().pl.length===4);const f=async n=>G.screenshot({path:`${D}/${n}.jpg`,type:'jpeg',quality:70});await H.waitForTimeout(150);await f('00sala-a');await H.waitForTimeout(700);await f('00sala-b');
const L=await H.evaluate(()=>Object.keys(prueba));const T={lista:[300,1200],preg:[250,900,3300],abre:[1200,2300,5200],sarten:[500,3100,8500],vota:[600],apuesta:[700,1500],pizarra:[600,1700],res:[700,1100,1700,2600,3100],acaba:[1500],final:[1600,2300,5400,8000],notas:[900,2200],cobro:[1000,2000],regalo:[900,2000],cuela:[1200]};
const src=fs.readFileSync('partida.mjs','utf8'),paso=eval(src.slice(src.indexOf('(p,i)=>p.evaluate'),src.indexOf('for(const p of ps)await p.evaluate')).replace(/;\s*$/,''));
for(const p of ps)await p.evaluate(()=>{window.__q=Object.fromEntries(prueba.LCOLE.map(q=>[q.t,q.r]))});
await H.click('[data-a=empieza]');let ult='',ve={},mus={},t0=Date.now();
while(Date.now()-t0<+(process.env.SEG||50)*1000){const S=await H.evaluate(()=>{const P=prueba.P();return{f:P.f,t:P.t,k:P.f+(P.rev?'R':'')+(P.ven?'V':'')+(P.pz?'Z':'')}});
 if(S.t!==ult){ult=S.t;if(!ve[S.k]&&T[S.f]){ve[S.k]=1;let q=Date.now();for(const[i,t]of T[S.f].entries()){const w=t-(Date.now()-q);if(w>0)await H.waitForTimeout(w);await f(String(Object.keys(ve).length).padStart(2,'0')+S.k+'-'+i)}}
  mus[S.k]=await H.evaluate(()=>prueba.Mus.suena)}
 if(S.f==='notas')break;await Promise.all(ps.map(paso));await H.waitForTimeout(100)}
console.log(modo,Object.keys(ve).join(' '),JSON.stringify(mus),[...new Set(er)]);await b.close();
