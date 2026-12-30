/* Cientos de partidas simuladas a toda velocidad: cuántas rondas duran, qué pesan las apuestas y que las cuentas cuadren.  node equilibrio.mjs [tope] */
import {b,er,mk,U} from './util.mjs';const p=await mk(U);const T=+(process.argv[2]||25),RUL=process.argv[3]!=='no';
const r=await p.evaluate(([T,RUL])=>prueba.llama(`(()=>{const out=[];const RUL=${RUL};host=true;sec='';const real=guardaMesa;guardaMesa=()=>{};
for(const m of['cole','monton'])for(const n of[3,5,8,12]){const R=[],mal=[];let ap=0,apg=0,apn=0,ac=0,gb=0,gt=0,pri=[],dif=[],cu=[],rob=0,tir=0,rs=0,rg=0;for(let k=0;k<40;k++){
 mesaNueva(m);O.tope=${T};O.comb=k%2===0;O.rul=RUL;O.rulp=80;O.ruln=3;P.pl=Array.from({length:n},(_,i)=>({id:('00000000000'+i.toString(16)).slice(-12),n:'J'+i,h:'',on:true,pts:3,ok:false,c:i}));const hab=P.pl.map(()=>.35+Math.random()*.4);const ids=P.pl.map(p=>p.id);H.vis=new Proxy({},{get:()=>Date.now()});empieza();
 const azarF=i=>{const t=techo(pj(i));let n=0;for(let k=0;k<1+Math.random()*4;k++)n=r1(Math.min(t,n+FICHAS[Math.random()*3|0]));return n};const juega=(i,a)=>jugada({id:i,t:P.t},a);let g=0;while(P.f!=='notas'&&g++<3000){H.t0=0;const f=P.f,q=H.q;
  if(f==='lista'){for(const i of ids){const o=ids.filter(x=>x!==i),l=[['fin',o[0],0,''],['mas',o[1],0,o[0]]];juega(i,{bo:Math.random()<.5?l:[]})}ronda()}
  else if(f==='preg'){ids.forEach((i,k)=>{let t;if(q.ti==='gente')t=ids[Math.random()*Math.min(n,4)|0];else if(m==='cole')t=Math.random()<hab[k]*({P:1.35,E:1,B:.75}[q.n])?q.r[0]:'zz'+Math.random();else if(q.ti==='num')t=String(1+(Math.random()*8|0));else t=Math.random()<.75?['tomate','lechuga','cebolla','ajo'][Math.min(3,-Math.log(Math.random())*1.3|0)]:'raro'+Math.random();juega(i,{r:[t,Math.random()]})});if(P.f==='preg')cierra()}
  else if(f==='directo'){for(const i of ids)if(Math.random()<.7){const o=ids.filter(x=>x!==i),x=o[Math.random()*o.length|0],z=azarF(i);cu.push(P.cu[x]);juega(i,{d:[x,z]})}if(P.f==='directo')abre()}
  else if(f==='apuesta'){for(const i of ids)if(i!==P.pz)juega(i,{ap:[Math.random()*2|0,azarF(i)]});if(P.f==='apuesta')aPizarra()}
  else if(f==='pizarra')juega(P.pz,{r:[Math.random()<hab[ids.indexOf(P.pz)]?q.r[0]:'zz',Math.random()]});
  else if(f==='vota'){for(const i of ids)juega(i,{v:[P.sa.filter(x=>x!==i)[Math.random()*P.sa.length|0]||'',P.ven&&Math.random()<.4?ids[Math.random()*n|0]:'']});if(P.f==='vota')cuenta()}
  else if(f==='ruleta'){tir++;for(const i of ids)if(Math.random()<.9)juega(i,{ru:[['r','n','p','i','d1','d2','d3',String(Math.random()*37|0)][Math.random()*8|0],azarF(i)]});if(P.f==='ruleta')gira();for(const x of P.rr){rs+=x.n;rg+=x.g}}
  else if(f==='otra'){for(const i of ids)juega(i,{ot:Math.random()<.85?1:0});if(P.f==='otra')recuento()}
  else if(f==='cuela'||f==='cobro'&&P.gana){reparte(null);rob++}
  else{if(f==='res'){for(const x of P.rdir)if(!x.no){ap+=x.n;apg+=x.g;apn++;ac+=x.ok}}juega(ids[0],{sig:1})}
  for(const p of P.pl)if(!(p.pts>=0)||Math.abs(p.pts*10-Math.round(p.pts*10))>1e-6)mal.push(f+p.pts)}
 if(P.f!=='notas')mal.push('atasco '+P.f);R.push(P.r);const s=P.pl.map(p=>p.pts).sort((a,b)=>b-a);dif.push(s[0]-s[1]);pri.push(s.at(-1));gt+=s[0]}
 R.sort((a,b)=>a-b);const med=l=>+(l.reduce((a,x)=>a+x,0)/l.length).toFixed(1);out.push({modo:m,n,rondas:R[20],min:R[0],max:R.at(-1),ganador:med([gt/40]),ultimo:med(pri),ventaja:med(dif),apuestas:+(apn/40).toFixed(1),acierta:Math.round(ac/apn*100)+'%',saldo:(apg/ap*100|0)+'%',tiradas:+(tir/40).toFixed(1),ruleta:rs?(rg/rs*100|0)+'%':'',cuota:cu.length?med(cu):0,mal:[...new Set(mal)].slice(0,3).join()})}return out})()`),[T,RUL]);
console.table(r);console.log(er);await b.close();
