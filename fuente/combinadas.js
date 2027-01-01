/* ══ Las combinadas: la lista de la compra ══
   Cada uno apunta de 1 a 6 cosas que cree que van a pasar y se juega fichas a que salen todas. Se elige de quién, qué, cuántas veces y si es «o más», «justo» o «como mucho».
   Pronóstico: [qué, de quién ("*" es la mesa entera), cuántos, cómo (1 o más, 0 justo, -1 como mucho), extra (asignatura, nivel u otra persona)].
   PRON: d si se puede elegir el cómo; n [mínimo, máximo, con cuál empieza, de cuánto en cuánto]; x qué extra lleva; m si es de la mesa; c si solo es de Cole; fin si no se sabe hasta el final */
const PRON={tot:{d:1,n:[1,15,5,1]},aci:{d:1,n:[1,20,6,1]},seg:{n:[2,8,2,1]},ace:{n:[2,10,3,1]},lim:{n:[1,10,3,1]},niv:{c:1,d:1,n:[1,8,2,1],x:"n"},asi:{c:1,d:1,n:[1,4,1,1],x:"a"},piz:{c:1},emp:{d:1,n:[1,8,2,1]},cho:{},pto:{d:1,n:[5,80,15,5],fin:1},gan:{fin:1},fin:{fin:1},mas:{x:"p",fin:1},
 tod:{m:1,d:1,n:[1,6,1,1]},nad:{m:1,d:1,n:[1,8,1,1]},dur:{m:1,d:1,n:[5,40,15,1]}};
/* Las 16 asignaturas de las que más preguntas hay con los ajustes puestos */
const asigV={};const asigs=()=>asigV[+!!P.x.adul]??=(()=>{const n={};for(const q of LCOLE)if(apta(q,P.x))n[q.as]=(n[q.as]||0)+1;return Object.keys(n).sort((a,b)=>n[b]-n[a]||a.localeCompare(b)).slice(0,16).sort((a,b)=>a.localeCompare(b))})();
const sirve=k=>!(PRON[k].c&&!cole()||k==="cho"&&!P.x.chop||k==="piz"&&!P.x.piz||["tod","nad"].includes(k)&&P.pl.length<3);
/* ¿Ha salido ya? [1 sí, 0 todavía no se sabe, -1 no; cuántas lleva]. h: lo que ha ido fallando y acertando esa persona; c: cómo va la mesa */
function va([k,,n,d,x],h,fin,c){const cu=v=>d>0?[v>=n?1:fin?-1:0,Math.min(v,n)]:[v>n?-1:fin?d<0||v===n?1:-1:0,v],si=(b,v=0)=>[b?1:fin?-1:0,v],al=b=>[fin?b?1:-1:0,0],q=f=>{let t=0;for(const y of h)if(f(y))t++;return t},ra=f=>{let m=0,s=0;for(const y of h){s=!!y.f===f?s+1:0;if(s>m)m=s}return[m>=n?1:fin?-1:0,m>=n?n:s]};
 switch(k){case"tot":return cu(q(y=>y.f));case"aci":return cu(q(y=>!y.f));case"niv":return cu(q(y=>y.f&&y.n===x));case"asi":return cu(q(y=>y.f&&y.as===x));case"emp":return cu(q(y=>y.e));case"seg":return ra(true);case"ace":return ra(false);
  case"lim":{for(let i=0;i<Math.min(n,h.length);i++)if(h[i].f)return[-1,0];return h.length>=n?[1,n]:[fin?-1:0,h.length]}
  case"piz":return si(q(y=>y.p&&y.f));case"cho":return si(q(y=>y.z));case"pto":return fin?[d>0?c.p>=n?1:-1:d<0?c.p<=n?1:-1:Math.round(c.p)===n?1:-1,0]:[0,0];
  case"gan":return al(c.p===c.mx);case"fin":return al(c.p===c.mn&&c.p<c.mx);case"mas":return al(c.p>c.q);case"tod":return cu(c.tod);case"nad":return cu(c.nad);case"dur":return cu(c.r)}return[0,0]}
/* Cómo va en la partida de verdad */
const estado=(x,fin)=>va(x,H.hist[x[1]]||[],fin,{p:pj(x[1]).pts,q:pj(x[4]).pts,mx:maximo(),mn:minimo(),r:P.r,tod:H.mesa?.tod||0,nad:H.mesa?.nad||0});
const falta1=l=>l.some(x=>[x[1],...(PRON[x[0]].x==="p"?[x[4]]:[])].some(i=>i!=="*"&&!P.pl.some(p=>p.id===i&&p.on)));
function legal(l,de){if(!Array.isArray(l)||l.length>6)return false;const hay=i=>i!==de&&P.pl.some(p=>p.id===i),v=new Set;return l.every(x=>{const k=Array.isArray(x)&&x[0],o=Object.hasOwn(PRON,k)&&PRON[k];if(!o||!sirve(k)||v.has(clave3(x)))return false;v.add(clave3(x));const[,id,n,d,e]=x;
 return(o.m?id==="*":hay(id))&&(o.n?Number.isInteger(n)&&n>=o.n[0]&&n<=o.n[1]:n===0)&&(o.d?[1,0,-1].includes(d):d===1)&&(o.x==="n"?["P","E","G","B"].includes(e):o.x==="a"?asigs().includes(e):o.x==="p"?P.pl.some(p=>p.id===e)&&e!==id:e==="")})}
const clave3=x=>x[0]+x[1]+x[4];

/* ── Lo que paga ──
   Se juegan en un momento un montón de partidas de mentira con los que sois y los ajustes que hay, y se mira en cuántas sale todo lo apuntado a la vez.
   Así paga según lo difícil que sea de verdad, y dos cosas que van juntas (fallar 5 y fallar 3 seguidas) no se pagan como si no tuvieran que ver.
   Salen las mismas partidas en todos los móviles porque el azar arranca de lo mismo */
const SIM=900;let mun=null;
function mundo(){const ids=P.pl.map(p=>p.id),x=P.x,cl=P.modo+ids.join()+JSON.stringify(x);if(mun?.cl===cl)return mun;let s=7;for(const c of cl)s=Math.imul(s,31)+c.charCodeAt(0)|0;
 const az=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},C=cole(),M={},as={};for(const n of"PEGB")as[n]=LCOLE.filter(q=>q.n===n&&apta(q,x)).map(q=>q.as);
 return mun={cl,ids,az,C,x,as,l:[],precios:{},nota:(f,n,a,e,p,z)=>M[f+n+a+e+p+z]??={f,n,as:a,e,p,z}}}
function juega1(m){const{az,C,x,ids}=m,N=ids.length,h=ids.map(()=>[]),pt=ids.map(()=>INICIO),u=ids.map(()=>.55+.9*az()),top=x.tope;let r=0,tod=0,nad=0,dif=0,lp=0,ven=0,prox=2+(az()*2|0),rul=x.rul?top*(x.rulc||50)/100:1e9;const su=(i,n)=>{pt[i]=Math.max(0,pt[i]+n)};
 while(Math.max(...pt)<top&&r<60){r++;let n="",a="";if(C){if(x.sube)dif=Math.min(1,Math.max(dif,(Math.max(...pt)-INICIO)/(top-INICIO)));n=sorteo(niveles(x,dif),az());a=m.as[n][az()*m.as[n].length|0]}
  if(x.chop&&N>2&&!ven&&r>=prox){ven=x.vent}const f=i=>az()<Math.min(.95,(C?DIF[n]:.36)*u[i])?1:0,val=C?x.pri?NPT[n]:1:0;
  /* lo que se gana y se pierde apostando por el camino, a ojo */
  const jue=(i,q)=>{if(az()<q){const b=Math.min(4,Math.max(pt[i],1),.5+az()*3);su(i,az()<.44?b*1.15:-b)}};
  if(C&&x.piz&&!ven&&r>2&&lp!==r-1&&az()*100<(x.pizp||20)){lp=r;const i=az()*N|0,y=f(i);h[i].push(m.nota(y,n,a,0,1,0));su(i,y?-1:val);for(let k=0;k<N;k++)if(k!==i)jue(k,.9);continue}
  const y=ids.map((_,i)=>f(i)),ma=[];y.forEach((v,i)=>v&&ma.push(i));if(!C&&ma.length===N-1){y.fill(1);ma.length=0;for(let i=0;i<N;i++)ma.push(i)}if(ma.length===N)tod++;if(!ma.length)nad++;
  const em=x.sar===false?ma:ma.length?[ma[az()*ma.length|0]]:[],zc=ven&&az()<.12?az()*N|0:-1,bi=N-ma.length;
  for(let i=0;i<N;i++){const e=em.includes(i)?1:0;h[i].push(m.nota(y[i],n,a,e,0,zc===i?1:0));if(!y[i])su(i,C?val:Math.max(2,Math.round(bi*(.55+az()*.45))));if(e)su(i,-1);if(zc===i)su(i,-2);if(x.dir&&az()*100<x.dirp)jue(i,.7)}
  if(ven&&!--ven)prox=r+2+(az()*3|0);if(Math.max(...pt)>=rul){rul=1e9;for(let i=0;i<N;i++)jue(i,1)}}
 const mx=Math.max(...pt),mn=Math.min(...pt);return{h,pt,mx,mn,r,tod,nad}}
/* Se van jugando de poco en poco mientras se elige, para que el móvil no se pare */
function adelanta(){if(!P||P.f!=="lista")return;const m=mundo();for(let i=0;i<25&&m.l.length<SIM;i++)m.l.push(juega1(m));if(m.l.length<SIM)setTimeout(adelanta,30)}
/* Por cuánto multiplica lo que te juegas, si sale todo */
function precio(l){if(!l.length)return 1;const m=mundo(),k=JSON.stringify(l);if(m.precios[k])return m.precios[k];while(m.l.length<SIM)m.l.push(juega1(m));const ix=l.map(x=>[m.ids.indexOf(x[1]),m.ids.indexOf(x[4])]),uno=l.map(()=>0);let to=0;
 for(const g of m.l){let ok=1;for(let i=0;i<l.length;i++){const[a,b]=ix[i];if(va(l[i],g.h[a]||[],true,{p:Math.round(g.pt[a]),q:g.pt[b],mx:Math.round(g.mx),mn:Math.round(g.mn),r:g.r,tod:g.tod,nad:g.nad})[0]>0)uno[i]++;else ok=0}to+=ok}
 const su=uno.reduce((a,u)=>a*(u+.5)/(SIM+1),1),p=(to+3*su)/(SIM+3),c=Math.min(50,Math.max(1.1,.95/p));return m.precios[k]=c<10?r1(c):Math.round(c)}
/* Lo que te llevas: nunca más que el tope de lo que se puede ganar de una vez (ajuste) */
const premio=(l,n)=>{const t=limite(),g=Math.max(.1,r1(n*(precio(l)-1)));return t?Math.min(t,g):g};
/* Se rompe en cuanto una ya no puede salir, y se cobra en cuanto han salido todas. Si alguien de la lista se ha ido, se queda quieta y al final no cuenta */
function boletos(fin){for(const i in P.bo){const b=P.bo[i];if(b.roto||b.ok||!P.pl.some(p=>p.id===i))continue;if(falta1(b.l)){if(fin)b.anu=1;continue}b.es=b.l.map(x=>estado(x,fin));
 if(b.es.every(e=>e[0]>0)){b.ok=1;if(!fin)H.cola.push(i)}else if(!fin&&b.es.some(e=>e[0]<0)){b.roto=P.r;suma(P.gan??={},i,-b.m);P.rotos.push(i)}}}
/* Cerrarla a mitad: una parte del premio, según las que ya hayan salido */
const oferta=b=>r1(b.v*b.es.filter(e=>e[0]>0).length/b.l.length*.6),cerrable=b=>b&&!b.roto&&!b.ok&&P.r>2&&b.l.length>1&&oferta(b)>=.1;
/* De cuánto en cuánto se reparte, para no dar veinte toques */
const trozo=n=>n<=4?1:Math.ceil(n/4);
function cobra(i){const b=P.bo[i],g=!!b.ok,n=g?b.v:b.anu?0:b.m;P.gan={};P.rotos=[];if(!g){if(n)suma(P.gan,i,-n);b.roto=99}b.pag=1;escena("cobro",{da:{de:i,n},gana:g},g?45:0)}
const porCobrar=()=>{let i;while((i=H.cola.shift()))if(P.pl.some(p=>p.id===i)&&!P.bo[i].pag)return i};
function cobros(){if(!H.cobr){const q=H.cola;H.cobr=true;boletos(true);H.cola=[...q,...mezcla(Object.keys(P.bo).filter(i=>!P.bo[i].roto&&!P.bo[i].pag&&!q.includes(i)))]}
 const i=porCobrar();if(!i){H.cobr=false;return final()}cobra(i)}
