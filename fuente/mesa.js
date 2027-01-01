/* ══ El móvil que lleva la partida ══
 P: lo que ven todos. H: lo que solo sabe este móvil (respuestas antes de abrir la nevera, quién es el chopped, votos, fotos).
 pv: lo que solo enseña el móvil de cada uno (la pregunta del chopped, la chuleta). */
let P=null,H=null,net=null,sec="",host=false;
/* Aquí gana quien más puntos tiene. Se empieza con 3 para poder apostar, van con un decimal y nunca bajan de 0 */
const REGLAS=3,INICIO=3,NPT={P:1,E:2,B:3},r1=x=>Math.round(x*10)/10;
const SERIE={tope:0,seg:30,sar:true,def:15,apu:30,gam:true,comb:true,chop:true,vent:3,tapar:1,pri:true,sube:true,piz:true,pizp:20,chu:true,chun:1,rev:true,dir:true,dirp:20,val:true,valt:50,C:true,K:true,B:true,A:true,rul:false,rul1:false,rulc:50,rulp:80,ruln:3,lim:true,wifi:false};
/* Lo que se toca en Ajustes vale mientras la app esté abierta; con «Guardar cambios» se queda para siempre */
const guardado=()=>({...SERIE,...disco.lee("o",{}),v:REGLAS}),sinGuardar=()=>{const g=guardado();return Object.keys(g).some(k=>g[k]!==O[k])};
let O={...SERIE,...disco.lee("o",{})};if(O.v!==REGLAS){O.v=REGLAS;O.tope=SERIE.tope}
/* Los de los ejemplos de «Cómo se juega» */
const EJ={ejl:{n:"Lola",c:2,pts:0},ejc:{n:"Curro",c:4,pts:0},ejr:{n:"Rocío",c:6,pts:0},ejm:{n:"Manu",c:1,pts:0}};
const pj=id=>P?.pl.find(p=>p.id===id)||EJ[id]||{n:"Alguien",id:"",c:0,pts:0},vivos=()=>P.pl.filter(p=>p.on),cole=()=>P?.modo==="cole";
const limpia=(s,n)=>String(s||"").replace(/\s+/g," ").trim().slice(0,n),dado=n=>Math.random()*n|0;
let eK=0,eT=0;
function emite(){if(!host||!P)return;const e=Date.now()-eK;if(e<160){eT||=setTimeout(()=>{eT=0;emite()},165-e);return}
 P.left=H.fin?Math.max(0,H.fin-Date.now()):0;P.te=Date.now()-(H.t0||0);eK=P.k=Math.max(Date.now(),(P.k||0)+1);guardaMesa();net?.di(P)}
let gT=0;function guardaMesa(){gT||=setTimeout(()=>{gT=0;if(host&&P)disco.pon("mesa",P.f==="notas"||P.adios?null:{sec,P,H:{...H,fotos:{},vis:{}},k:Date.now()})},500)}
function cambio(){if(host&&P.f==="sala")ajustes();if(host)P.left=H.fin?Math.max(0,H.fin-Date.now()):0;ponReloj();emite();pinta()}
/* Cambia de escena. seg: segundos de reloj (0, sin reloj) */
const escena=(f,o={},seg=0)=>{const de=P.f,tir=P.tir;P.f=f;P.t++;P.pl.forEach(p=>p.ok=false);H.fin=seg?Date.now()+seg*1000:0;P.dur=seg;H.t0=Date.now();Object.assign(P,o);reparteVoz(de,tir)};
const mesaNueva=modo=>{P={v:REGLAS,modo,f:"sala",t:1,k:0,pl:[],fuera:[],r:0,x:{},pv:{},bo:{},wifi:!!(APP&&O.wifi)};H={ult:{},vis:{},fotos:{},env:{},us:[]};limpiaPartida()};
/* La meta recomendada, si no se ha elegido a mano (tope 0). En Cole lo que se gana no depende de cuántos seáis; en Montón, cuantos más, más puntos por ronda */
const metaDe=(n,m=P?.modo)=>m==="cole"||n<5?25:n<8?40:60;
const ajustes=()=>{P.x=Object.fromEntries(Object.keys(SERIE).map(k=>[k,O[k]]));if(!O.gam)for(const k of['comb','dir','piz','rul'])P.x[k]=false;P.x.tope||=metaDe(P.pl.length)};
function limpiaPartida(){Object.assign(P,{r:0,tir:0,nor:0,banca:[],ven:0,tapa:false,bo:{},pv:{},gan:null,q:null,pz:"",rev:false,burr:[]});Object.assign(H,{ru:{},rb:{},ot:{},hist:{},coi:{},chu:{},cho:null,uch:"",hola:0,vt:{},prox:2+dado(2),cr:0,lp:0,dif:0,fin:0,cola:[]});P.pl.forEach(p=>{p.pts=INICIO;p.chu=0})}

/* ── Preguntas ── */
const LCOLE=COLE.trim().split("\n").map(l=>{const[n,as,t,r,ti,c]=l.split("|");return{n,as,t,r:r.split(";"),ti,c}}),LMON=MONTON.trim().split("\n").map(l=>{const[pk,ti,t,c]=l.split("|");return{pk,ti,t,c}});
const packs=()=>{const l=["C","K","B","A"].filter(k=>P.x[k]);return l.length?l:["C","B"]};
/* Cada vez más difícil (ajuste): según lo que lleve quien va ganando, de casi todo primaria a casi todo bachiller, pasando por la ESO. Nunca vuelve atrás */
function nivelQ(){const m=Math.max(0,...P.pl.map(p=>p.pts)),x=H.dif=Math.min(1,Math.max(H.dif||0,(m-INICIO)/Math.max(1,P.x.tope-INICIO))),p=Math.max(0,.7-x),b=.05+.75*x**1.3,r=Math.random();return r<p?"P":r<p+b?"B":"E"}
function saca(){const l=cole()?LCOLE:LMON.filter(q=>packs().includes(q.pk)),k=cole()?"n":"pk",g=cole()&&P.x.sube?nivelQ():uno([...new Set(l.map(q=>q[k]))]);let us=new Set(H.us),q=l.filter(x=>x[k]===g&&!us.has(x.t));
 if(!q.length){H.us=H.us.filter(t=>!l.some(x=>x.t===t&&x[k]===g));q=l.filter(x=>x[k]===g)}const x=uno(q);H.us.push(x.t);if(H.us.length>420)H.us=H.us.slice(-300);disco.pon("us",H.us);return x}
/* Al chopped, casi siempre una parecida para que su respuesta cuele como fallo; a veces, una bestia del mismo tipo */
function paraChopped(q){if(q.c&&Math.random()<.74)return{...q,t:q.c};const l=(cole()?LCOLE:LMON.filter(x=>packs().includes(x.pk))).filter(x=>x.ti===q.ti&&x.t!==q.t&&x.t!==q.c&&!(cole()&&acierta(q,x.r[0])));return l.length?uno(l):{...q,t:q.c||q.t}}

/* ── ¿Es lo mismo? Sin tildes, sin artículos, con alguna falta de ortografía ── */
const PAL="cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte veintiuno veintidos veintitres veinticuatro veinticinco veintiseis veintisiete veintiocho veintinueve treinta".split(" ");
const DEC={treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,mil:1000};
function norma(s){s=String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/(\d)\.(?=\d{3}\b)/g,"$1").replace(/[«»"'“”‘’´`¿?¡!()…:;_*#%€&~^]|\p{Extended_Pictographic}|\u200d/gu," ").replace(/[.,]+(?=\s|$)/g," ").replace(/\s+/g," ").trim();
 let a;do{a=s;s=s.replace(/^(el|la|los|las|un|una|unos|unas|lo|en|de|del|al|a) (?=\S)/,"")}while(a!==s);return s}
const ORD="cero primer segund tercer cuart quint sext septim octav noven decim".split(" ");
function numero(s){s=norma(s).replace(/^menos /,"-");if(/bajo cero/.test(s))s="-"+s.replace("-","");if(/^(medio|mitad)$/.test(s))return .5;const od=ORD.findIndex((o,i)=>i&&s.startsWith(o));if(od>0)return od;const d=s.match(/-?\d+(?:[.,]\d+)?(?:\/\d+)?/);if(d){const[a,b]=d[0].replace(",",".").split("/");return b?a/b:+a}
 const n=s.startsWith("-")?-1:1;let v=0,m=0,hay=0;for(const w of s.replace("-","").split(" ")){const i=w==="un"?1:PAL.indexOf(w.replace(/un$/,"uno")),c=/^(dos|tres|cuatro|quin|seis|sete|nove)(?:cient[oa]s|ient[oa]s)$/.exec(w);
  if(w==="y"&&hay)continue;if(w==="mil"){v+=(m||1)*1000;m=0}else if(w==="ciento"||w==="cien")m+=100;else if(c)m+=100*{dos:2,tres:3,cuatro:4,quin:5,seis:6,sete:7,nove:9}[c[1]];else if(w==="ochocientos"||w==="ochocientas")m+=800;else if(DEC[w])m+=DEC[w];else if(i>=0)m+=i;else break;hay=1}return hay?n*(v+m):NaN}
function dista(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}
/* Da igual en singular que en plural (nube y nubes, flor y flores, luz y luces) y con o sin artículo por medio (ir a la boda, ir a las bodas) */
const raiz=w=>{if(/\d/.test(w)||w.length<4&&!/[aeiou]s?$/.test(w))return w;const quita=(x,r)=>x.length>3&&r.test(x)?x.slice(0,-1):x;w=quita(w,/s$/);w=quita(w,/e$/);return quita(w,/s$/).replace(/c$/,"z")};
/* Lo que no cambia lo que has puesto: «un paraguas», «mi paraguas», «el paraguas mío» y «con ese paraguas» son «paraguas». Nunca se queda en nada */
const ARTI=/^(el|la|lo|los|las|un|una|uno|unos|unas|mi|mis|tu|tus|su|sus|nuestr[oa]s?|vuestr[oa]s?)$/,DELANTE=/^(a|al|en|con|de|del|para|por|est[ea]|est[oa]s|es[ea]|es[oa]s|aquel|aquell[oa]s?|algun|algun[oa]s?)$/,DETRAS=/^(mi[oa]s?|tuy[oa]s?|suy[oa]s?)$/;
const pela=l=>{l=l.map(x=>x==="al"?"a":x==="del"?"de":x);const u=l.length-1;l=l.filter((x,i)=>i===u||!ARTI.test(x));while(l.length>1&&DETRAS.test(l[l.length-1]))l.pop();while(l.length>1&&DELANTE.test(l[0]))l.shift();return l};
const plural=s=>pela(s.replace(/-/g," ").split(" ").filter(Boolean)).map(raiz).join(" "),ROM=/\b[ivx]+$/;
/* Una letra bailada es una falta, pero no si es la primera («madre» y «padre») ni, al juntar respuestas, la que cambia de «hermano» a «hermana» */
const sale=s=>s.replace(/^h(?=[aeiou])/,"").replace(/^ll/,"y").replace(/^v/,"b").replace(/^(q|k)/,"c").replace(/^z|^c(?=[ei])/,"s").replace(/^g(?=[ei])/,"j")[0];
function mismo(a,b,falta=true){a=norma(a);b=norma(b);if(!a||!b)return false;const x=plural(a),y=plural(b);if(a===b||x===y||x.length>3&&x.replace(/ /g,"")===y.replace(/ /g,""))return true;if(!falta||/\d/.test(a+b)||ROM.test(a)||ROM.test(b))return false;if(sale(x)!==sale(y)||falta===2&&x.slice(0,-1)===y.slice(0,-1)&&/[ao]$/.test(x)&&/[ao]$/.test(y))return false;const l=Math.min(a.length,b.length);return dista(a,b)<=(l>=11?2:l>=5?1:0)||dista(x,y)<=(Math.min(x.length,y.length)>=6?1:0)}
function acierta(q,s){if(!limpia(s,60))return false;if(q.ti==="num"){const n=numero(s);return q.r.some(r=>{const x=numero(r);return Math.abs(x-n)<1e-6})}
 const n=norma(s).split(" "),w=plural(norma(s)).split(" ");return q.r.some(r=>{if(mismo(r,s,q.as!=="Inglés"))return true;const t=norma(r);return t.length>3&&n.length<=6&&!n.includes("no")&&plural(t).split(" ").every(x=>w.includes(x))})}

/* ── La partida ── */
function empieza(){P.pl=P.pl.filter(p=>p.on);ajustes();limpiaPartida();H.us=disco.lee("us",[]);if(P.x.comb)escena("lista");else ronda()}
function ronda(){const deCasa=["gira","recuento"].includes(P.f)&&P.tir;ajustes();P.r++;for(const p of P.pl)p.pts=+p.pts||0;const x=P.x,n=vivos().length;P.av=false;
 if(P.ven>1)P.ven--;else{P.ven=0;if(x.chop&&n>2&&P.r>=H.prox){P.ven=x.vent;P.av=true;H.cho=null;H.cr=P.r+dado(x.vent)}}
 H.resp={};H.rn={};H.w={};H.chs=[];H.va={};H.d={};H.ap={};H.no=[];H.ob=[];Object.assign(P,{pv:{},gan:null,emp:[],caz:null,mal:null,rotos:[],rdir:[],rows:[],sa:[],va:{},pz:"",rev:false,dir:false,sol:"",nadie:false});
 const q=H.q=saca();
 if(!P.ven&&P.r>2&&H.lp!==P.r-1){if(cole()&&x.piz&&Math.random()*100<(x.pizp||20)){H.lp=P.r;const l=vivos().filter(p=>p.id!==H.upz);P.pz=H.upz=uno(l.length?l:vivos()).id;H.ob=vivos().map(p=>p.id);const f=falla(P.pz,q);return escena("apuesta",{q:{n:q.n,as:q.as},cu:{1:cuota(1-f),0:cuota(f)},est:lleva(P.pz)},paraApostar()+4)}
  if(!cole()&&x.rev&&q.ti!=="num"&&Math.random()<.26){H.lp=P.r;P.rev=true}}
 if(!P.rev&&x.dir&&P.r>1&&Math.random()*100<x.dirp)P.dir=true;
 if(P.ven&&P.r>=H.cr&&!H.cho){const l=vivos().filter(p=>p.id!==H.uch),c=uno(l.length?l:vivos()),cq=paraChopped(q);H.uch=c.id;H.cho={id:c.id,r:P.r,q:q.t,cq:cq.t,pts:0};P.pv[c.id]={ch:1,q:cq.t}}
 escena("preg",{q:{t:q.t,n:q.n,as:q.as,ti:q.ti,pk:q.pk}},x.seg&&x.seg+(deCasa?3:0))}
const todos=(l=vivos())=>l.length>0&&l.every(p=>p.ok);
function mira(){ // ¿han terminado ya todos?
 if(P.f==="lista"&&todos())return ronda();if(P.f==="preg"&&todos())return cierra();if(P.f==="directo"&&todos())return abre();if(P.f==="vota"&&todos())return cuenta();
 if(P.f==="apuesta"&&todos(vivos().filter(p=>p.id!==P.pz)))return aPizarra();
 if(P.f==="ruleta"&&todos(vivos().filter(p=>p.pts>0)))return gira();if(P.f==="otra"&&todos())return recuento()}
function vence(){H.fin=0;const f=P.f;if(f==="preg")cierra();else if(f==="directo")abre();else if(f==="apuesta")aPizarra();else if(f==="pizarra")abre();else if(f==="sarten")aFreir();else if(f==="vota")cuenta();else if(f==="cuela"||f==="cobro")reparte(null);else if(f==="ruleta")gira();else if(f==="otra")recuento();else if(f==="recuento")trasVoto()}
function cierra(){if(P.dir)escena("directo",{cu:Object.fromEntries(P.pl.map(p=>[p.id,cuota(falla(p.id,H.q))]))},paraApostar());else abre()}
/* ── Las cuotas: lo probable que es que alguien falle, según lo que ha pasado en esta partida ──
 Parte de lo que suele fallarse en ese nivel, se corrige con lo que lleva fallado el grupo y luego con lo que lleva cada uno.
 En Cole, lo de la misma asignatura cuenta doble. Con pocos datos manda el punto de partida */
const DIF={P:.28,E:.45,B:.6},limpio=i=>(H.hist[i]||[]).filter(h=>!h.c);
function media(n){const l=P.pl.flatMap(p=>limpio(p.id)).filter(h=>h.n===n);return(l.reduce((a,h)=>a+h.f,0)+10*(DIF[n]||.38))/(l.length+10)}
function falla(i,q){let o=2,e=2;for(const h of limpio(i)){const w=q.as&&h.as===q.as?2:1;o+=w*h.f;e+=w*media(h.n)}return Math.min(.92,Math.max(.08,media(q.n)*o/e))}
const cuota=p=>Math.min(9,Math.max(1.1,r1(.95/p))),lleva=i=>{const l=limpio(i);return[l.reduce((a,h)=>a+h.f,0),l.length]};
/* Fichas de 0,2, de 0,5 y de 1, que se van sumando: hasta 4 de tus puntos, o los que tengas. A quien está a cero le fía 1 la casa: si pierde, no debe nada */
const FICHAS=[.2,.5,1],techo=p=>p.pts<=0?1:Math.min(4,p.pts),cabe=(p,n)=>typeof n==="number"&&n>=.1&&n<=techo(p)&&r1(n)===n,gana=(n,c)=>Math.max(.1,r1(n*((c||1.1)-1)));
const paga=(g,de,a,ok,[x,n],c,fi)=>P.rdir.push({de,a,ok,x,n,c,g:ok?suma(g,de,gana(n,c)):fi?0:suma(g,de,-n)});
/* En la pizarra es obligatorio apostar: quien estaba y no lo ha hecho pierde 1. A quien se le ha ido la conexión, no */
function aPizarra(){const q=H.q;H.no=(H.ob||[]).filter(i=>i!==P.pz&&H.ap[i]==null&&pj(i).on&&(i===yo||Date.now()-(H.vis[i]||0)<8000));escena("pizarra",{q:{t:q.t,n:q.n,as:q.as,ti:q.ti}},(P.x.seg||30)+3)}

/* La nevera se abre: se juntan las respuestas iguales y se ve quién pringa */
function abre(){const q=H.q,ids=P.pz?[P.pz]:vivos().map(p=>p.id).filter(i=>H.resp[i]!=null||pj(i).on),R=i=>H.resp[i]||"";let g=[];
 if(P.pz||cole()){const b=ids.filter(i=>acierta(q,R(i))),m=mezcla(ids.filter(i=>!b.includes(i)));if(b.length)g.push({t:q.r[0],ids:b,ok:true});for(const i of m){const x=R(i)&&g.find(y=>!y.ok&&y.t&&y.ids.some(j=>q.ti==="num"&&!isNaN(numero(R(i)))?numero(R(j))===numero(R(i)):mismo(R(j),R(i),2)));x?x.ids.push(i):g.push({t:R(i),ids:[i],ok:false})}P.sol=q.r[0];P.sa=m}
 else{const num=q.ti==="num";for(const i of ids){const t=R(i),x=t&&g.find(y=>y.t&&(q.ti==="gente"?y.t===t:num&&!isNaN(numero(t))?numero(y.t)===numero(t):y.ids.some(j=>!(num&&!isNaN(numero(R(j))))&&mismo(R(j),t,2))));x?x.ids.push(i):g.push({t,ids:[i]})}
  if(P.rev){const mx=Math.max(...g.filter(y=>y.t).map(y=>y.ids.length),0);g.forEach(y=>y.ok=!(mx>1&&y.t&&y.ids.length===mx))}
  else if(num){const v=g.map(y=>numero(y.t)),s=ids.map(i=>numero(R(i))).filter(x=>!isNaN(x)).sort((a,b)=>a-b),md=s.length?(s[s.length-1>>1]+s[s.length>>1])/2:0,ds=v.map(x=>isNaN(x)?1/0:Math.abs(x-md)),mx=Math.max(...ds);g.forEach((y,k)=>y.ok=ds[k]<mx||mx===0)}
  else g.forEach(y=>y.ok=!!y.t&&y.ids.length>1);
  g.sort((a,b)=>P.rev?a.ok===b.ok?a.ids.length-b.ids.length:a.ok?-1:1:(b.ok-a.ok)||b.ids.length-a.ids.length);P.sa=g.filter(y=>!y.ok).flatMap(y=>y.ids);
  for(const y of g)for(const a of y.ids)for(const b of y.ids)if(a<b)H.coi[a+b]=(H.coi[a+b]||0)+1}
 for(const y of g)if(!y.ok&&y.t&&!P.rev&&q.ti!=="gente"&&q.ti!=="num")P.burr=[...P.burr,{t:y.t,q:q.t,id:y.ids[0]}].slice(-24);
 puntua(g);escena("abre",{rows:g,va:{}})}
/* Lo que se lleva cada uno de la fila: en Montón, tantos puntos como gente haya puesto lo mismo; en Cole, según el nivel.
 Al revés, los raros se llevan tantos como gente haya en el montón */
function puntua(g=P.rows){const n=cole()?P.x.pri?NPT[H.q.n]:1:0,mx=Math.max(1,...g.filter(y=>!y.ok&&y.t).map(y=>y.ids.length));for(const y of g)y.pt=!y.ok?0:cole()?n:P.rev?y.t?mx:0:y.va?1:y.ids.length}
/* «Dar por buena» (con ajuste): con más de la mitad de los demás, o con todos, se libra */
const valen=()=>P.x.val!==false&&!P.rev,hacenFalta=i=>{const n=vivos().filter(p=>p.id!==i).length;return Math.max(1,P.x.valt===100?n:(n>>1)+1)};
function validez(){let c=false;const n={};for(const i of P.sa){n[i]=Object.entries(H.va).filter(([de,l])=>de!==i&&l.includes(i)&&pj(de).on).length}
 for(const i of[...P.sa])if(n[i]>=hacenFalta(i)){P.sa=P.sa.filter(x=>x!==i);const y=P.rows.find(r=>r.ids.includes(i));if(y.ids.length>1){y.ids=y.ids.filter(x=>x!==i);P.rows.push({t:y.t,ids:[i],ok:true,va:1})}else{y.ok=true;y.va=1}P.burr=P.burr.filter(b=>b.id!==i||b.q!==H.q.t);c=true}if(c)puntua();
 if(JSON.stringify(n)!==JSON.stringify(P.va)){P.va=n;c=true}return c}
/* Suma o resta, sin bajar de cero. Devuelve lo que ha cambiado de verdad */
const suma=(g,i,n)=>{const p=pj(i),a=p.pts=+p.pts||0;n=+n||0;const d=r1((p.pts=Math.max(0,r1(a+n)))-a);g[i]=r1((g[i]||0)+d);if(!g[i])delete g[i];return d};
function trasAbrir(){const g=P.gan={},cero=i=>pj(i).pts<=0,fia=Object.fromEntries(P.pl.map(p=>[p.id,cero(p.id)]));for(const y of P.rows)if(y.pt)for(const i of y.ids)suma(g,i,y.pt);
 if(P.pz){const f=P.sa.includes(P.pz);apunta(P.pz,f,true);for(const i in H.ap){if(!P.pl.some(p=>p.id===i))continue;const x=H.ap[i];paga(g,i,P.pz,!!x[0]===!f,x,P.cu[x[0]],fia[i])}for(const i of H.no||[])if(P.pl.some(p=>p.id===i)){P.rdir.push({de:i,a:P.pz,ok:false,no:1,g:suma(g,i,-1)})}if(f){suma(g,P.pz,-1);P.emp=[P.pz]}return resultado()}
 if(!P.rev)for(const p of vivos())apunta(p.id,P.sa.includes(p.id));
 for(const de in H.d){const x=H.d[de];if(!x||!P.pl.some(p=>p.id===de))continue;paga(g,de,x[0],P.sa.includes(x[0]),x,P.cu[x[0]],fia[de])}
 if(P.rev)return resultado();
 if(!P.ven){if(!P.sa.length){P.nadie=true;return resultado()}if(P.sa.length===1||!conSar())return empanaos(P.sa)}
 P.sa=mezcla(P.sa);aFreir()}
/* Todos los que pringan, juntos en la sartén: se defienden hablando y mientras se vota tocando el filete. Acaba cuando han votado todos */
/* Tiempo para apostar; si todos dan antes a listo, no se espera (mira). Los 4 de más son el viaje de la nevera al horno */
const paraApostar=()=>P.x.apu||30;const conSar=()=>P.x.sar!==false;function aFreir(){const n=conSar()?P.sa.length:0;const jur=n>1?vivos().filter(p=>!P.sa.includes(p.id)).length:0;escena("vota",{jur},n?Math.min(120,20+n*P.x.def):45);if(jur&&!P.ven)P.pl.forEach(p=>{if(P.sa.includes(p.id))p.ok=true})}
/* Quien está en la sartén no vota la más mierda (con chopped, sí puede acusar). Si han caído todos (jur a 0), votan todos menos a sí mismos */
const vota1=i=>!P.jur||!P.sa.includes(i);
const apunta=(id,fallo,piz)=>(H.hist[id]??=[]).push({r:P.r,f:fallo?1:0,n:H.q.n,as:H.q.as,p:piz?1:0,c:H.cho?.r===P.r&&H.cho.id===id?1:0});
const marca=(id,k)=>{const h=H.hist[id];if(h?.length)h.at(-1)[k]=1};
const primeros=c=>{const m=Math.max(0,...Object.values(c));return m?Object.keys(c).filter(i=>c[i]===m):[]};
function cuenta(){const v={},a={};H.v??={};for(const de in H.v){const[x,y]=H.v[de];if(P.sa.includes(x)&&x!==de)v[x]=(v[x]||0)+1;if(y&&y!==de&&P.pl.some(p=>p.id===y))(a[y]??=[]).push(de)}
 const emp=P.sa.length===1||!conSar()?P.sa:primeros(v).length?primeros(v):P.sa,ac=Object.entries(a).sort((x,y)=>y[1].length-x[1].length)[0];
 if(P.ven&&ac&&ac[1].length>(vivos().filter(p=>p.id!==ac[0]).length)/2)H.ac=ac;else H.ac=null;P.vo=v;empanaos(emp)}
function empanaos(l){const g=P.gan??={},c=H.cho;P.emp=l;for(const i of l){const d=suma(g,i,-1);marca(i,"e");if(c&&c.r===P.r&&c.id===i)c.pts=-d}
 if(H.ac){const[id,de]=H.ac;H.ac=null;if(c&&c.id===id){suma(g,id,l.includes(id)?-1:-2);for(const i of de)suma(g,i,1);(H.hist[id]??=[]).at(-1)&&marca(id,"z");P.caz={...c,de};c.caz=1}else{P.mal={id,de};for(const i of de)suma(g,i,-1)}}
 resultado()}
function resultado(){H.v={};boletos();tapa();escena("res")}
const maximo=()=>Math.max(0,...P.pl.map(p=>p.pts)),minimo=()=>Math.min(...P.pl.map(p=>p.pts)),tapa=()=>{P.tapa=P.x.tapar===2||P.x.tapar===1&&(P.tapa||maximo()>=Math.ceil(P.x.tope*2/3))};
function sigue(){const c=H.cho,fin=maximo()>=P.x.tope;if(c?.caz||P.ven===1||fin){const v=P.ven;if(v){P.ven=0;H.prox=P.r+2+dado(3);H.cho=null;if(c&&!c.caz&&pj(c.id).id){if(c.pts)pj(c.id).pts=r1(pj(c.id).pts+c.pts);return escena("cuela",{da:{de:c.id,n:2},re:c},30)}}}finRonda()}
/* Cuándo sale la ruleta: al llegar alguien al 25, al 50 o al 75 % de la meta */
const saleR=(x=P.x,t=x.tope)=>r1(t*(x.rulc||50)/100),cuantoR=(x=P?.x||O)=>({25:"una cuarta parte",75:"tres cuartas partes"})[x.rulc]||"la mitad";
const finRonda=()=>maximo()>=P.x.tope?escena("acaba",{burr:P.burr}):P.x.rul&&!P.tir&&!P.nor&&maximo()>=saleR()?P.x.rul1?ruleta():escena("otra",{},25):ronda();

/* ── La ruleta del horno ── Se abre una vez por partida, cuando alguien llega a la parte de la meta que diga el ajuste. Juegan todos.
 Es una ruleta europea de verdad (37 casillas), con el tapete entero, y paga como las de verdad.
 Un sitio del tapete es la lista de números que cubre: "17", "17-20" (entre dos), "16-17-18" (fila), "17-18-20-21" (esquina), "16-17-…-21" (dos filas),
 y fuera: r rojo, n negro, p par, i impar, f 1 a 18, g 19 a 36, d1 d2 d3 docenas y c1 c2 c3 columnas. Paga 36 entre los números que cubre.
 SITIO[id]=[números, x, y] con x,y en casillas: las columnas van de 0 a 3 y las filas de 0 (el cero) a 13 (el ×3 de cada columna) */
const RUEDA=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],ROJOS=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
const SITIO=(()=>{const s={},T=[...Array(36).keys()].map(i=>i+1),pon=(l,x,y,k=l.join("-"))=>s[k]=[l,x,y];pon([0],1.5,.5);
 for(const n of T){const c=(n-1)%3,f=(n-1)/3|0;pon([n],c+.5,f+1.5);if(c<2)pon([n,n+1],c+1,f+1.5);if(f<11)pon([n,n+3],c+.5,f+2);if(c<2&&f<11)pon([n,n+1,n+3,n+4],c+1,f+2);if(!c){pon([n,n+1,n+2],0,f+1.5);if(f<11)pon([0,1,2,3,4,5].map(k=>n+k),0,f+2)}}
 for(const n of[1,2,3])pon([0,n],n-.5,1);pon([0,1,2],1,1);pon([0,2,3],2,1);pon([0,1,2,3],0,1);
 [["f",n=>n<19],["p",n=>n%2===0],["r",n=>ROJOS.includes(n)],["n",n=>!ROJOS.includes(n)],["i",n=>n%2],["g",n=>n>18]].forEach(([k,f],i)=>pon(T.filter(f),-.93,2+i*2,k));
 for(const k of[0,1,2]){pon(T.filter(n=>n>k*12&&n<=k*12+12),-.31,3+k*4,"d"+(k+1));pon(T.filter(n=>n%3===(k+1)%3),k+.5,13.5,"c"+(k+1))}return s})();
const hayS=a=>typeof a==="string"&&Object.hasOwn(SITIO,a),pagaR=a=>36/SITIO[a][0].length,gR=(a,n)=>r1(n*(pagaR(a)-1)),sumaR=l=>r1(l.reduce((s,x)=>s+x[1],0));
/* El límite de la mesa: paga lo de verdad, pero ningún número puede dar más que esto. Así un pelotazo te mete en la partida y no la acaba de golpe */
const limite=(x=P.x)=>x.lim?r1(x.tope/2):0;
const siSale=(l,k)=>r1(l.reduce((s,[a,n])=>s+(SITIO[a][0].includes(k)?gR(a,n):0),0));
/* Cuánto cabe todavía en un sitio, con lo que ya hay puesto (l) y lo que tiene */
function hueco(l,a,p){const m=limite();let n=r1(techo(p)-sumaR(l));if(m)for(const k of SITIO[a][0])n=Math.min(n,(m-siSale(l,k))/(pagaR(a)-1));return Math.max(0,Math.floor(n*10+1e-6)/10)}
function legalR(l,p){if(!Array.isArray(l)||!l.length||l.length>40)return false;const s=[];for(const x of l){if(!Array.isArray(x)||!hayS(x[0])||typeof x[1]!=="number"||x[1]<.1||r1(x[1])!==x[1]||x[1]>hueco(s,x[0],p)+1e-9)return false;s.push([x[0],x[1]])}return s}
function ruleta(){H.ru={};H.rb={};H.ot={};escena("ruleta",{tir:P.tir+1,gan:null,fic:{}},paraApostar()+(P.tir?0:4))}
/* No va más. Vale lo que cada uno tenga puesto en el tapete aunque no haya dado a listo; a quien no ha puesto nada, la zanahoria le pone 1 al rojo. Quien está a cero, mira */
function gira(){const num=dado(37),g=P.gan={},rr=[];for(const p of P.pl){let x=H.ru[p.id]||legalR(H.rb[p.id],p),c=0;if(!x){if(!p.on||p.pts<=0)continue;x=[["r",Math.min(1,p.pts)]];c=1}
  const n=sumaR(x),b=x.filter(y=>SITIO[y[0]][0].includes(num)),k=r1(b.reduce((s,y)=>s+y[1]+gR(...y),0)-n);rr.push({de:p.id,l:x,n,b,c,g:suma(g,p.id,k)})}
 rr.sort((a,b)=>b.g-a.g);P.banca=rr.filter(x=>x.g>0&&pj(x.de).pts>=P.x.tope).map(x=>x.de);tapa();escena("gira",{num,rr,fic:{}})}
/* Si alguien llega a la meta en la ruleta, ha ganado: no hay más tiradas */
const trasGiro=()=>maximo()>=P.x.tope?finRonda():P.tir<P.x.ruln&&P.pl.some(p=>p.on&&p.pts>0)?escena("otra",{},25):finRonda();
/* Quien no contesta cuenta como que no */
function recuento(){H.ot??={};const l=vivos(),s=l.filter(p=>H.ot[p.id]).length,q=l.length?s/l.length*100:0;escena("recuento",{vot:{s,n:l.length,q:Math.round(q),ok:q>=P.x.rulp-1e-6}},6)}
/* La primera también se vota. Si sale que no, no se vuelve a preguntar en toda la partida */
const trasVoto=()=>{if(P.vot.ok)return ruleta();if(!P.tir)P.nor=1;finRonda()};
/* Quien gana unos puntos se los quita a los demás. r: {id:n} o null (al azar, si no contesta) */
function reparte(r){const{de,n}=P.da,l=P.pl.filter(p=>p.id!==de).map(p=>p.id);if(!r){r={};for(let i=0;i<n;i++){const x=uno(l);r[x]=(r[x]||0)+1}}const g={};suma(g,de,n);for(const i in r)suma(g,i,-r[i]);tapa();const cb=P.f==="cobro";escena("regalo",{gan:g,cb,qu:r})}

/* ── Las combinadas: la lista de la compra ──
 Pronóstico: [tipo, id, n, id2]. PESO dice lo difícil que es cada uno. */
const PESO={seg:{2:1,3:2,4:3},tot:{3:1,5:2,8:3},lim:{3:1,5:2},emp:{2:1,3:2,4:3},pri:{1:1,3:2},cho:2,mas:1,fin:2};
const peso=([k,,n])=>typeof PESO[k]==="number"?PESO[k]:PESO[k]?.[n]||0,vale=l=>{const s=l.reduce((a,x)=>a+peso(x),0);return l.length<2?0:s<=3?2:s<=5?3:4};
function legal(l,de){if(!Array.isArray(l)||l.length>4||l.length===1)return false;const hay=i=>i!==de&&P.pl.some(p=>p.id===i),v=new Set;return l.every(x=>{const c=Array.isArray(x)&&x.join();if(!c||v.has(x[0]+x[1]+(x[3]||""))||!peso(x)||!hay(x[1])||x[0]==="mas"&&(!hay(x[3])||x[3]===x[1])||x[0]==="pri"&&!cole()||x[0]==="cho"&&!P.x.chop)return false;v.add(x[0]+x[1]+(x[3]||""));return true})}
function estado([k,id,n,id2],fin){const h=(H.hist[id]||[]),p=P.pl.find(x=>x.id===id);if(!p||fin&&!p.on)return[1,n||1];const o=(c,m)=>[c>=m?1:fin?-1:0,Math.min(c,m)];
 if(k==="seg"){let m=0,c=0;for(const x of h){c=x.f?c+1:0;m=Math.max(m,c)}return[m>=n?1:fin?-1:0,m>=n?n:c]}
 if(k==="tot")return o(h.filter(x=>x.f).length,n);if(k==="emp")return o(h.filter(x=>x.e).length,n);if(k==="pri")return o(h.filter(x=>x.f&&x.n==="P").length,n);if(k==="cho")return o(h.filter(x=>x.z).length,1);
 if(k==="lim"){const l=h.slice(0,n);return l.some(x=>x.f)?[-1,0]:l.length>=n?[1,n]:[fin?-1:0,l.length]}
 if(k==="mas")return[fin?p.pts>pj(id2).pts?1:-1:0,0];if(k==="fin")return[fin?p.pts===minimo()&&p.pts<maximo()?1:-1:0,0];return[0,0]}
function boletos(fin){for(const i in P.bo){const b=P.bo[i];if(b.roto||b.cer||!P.pl.some(p=>p.id===i))continue;b.es=b.l.map(x=>estado(x,fin));if(!fin&&b.es.some(e=>e[0]<0)){b.roto=P.r;suma(P.gan??={},i,-b.v);P.rotos.push(i)}}}
const cerrable=b=>b&&!b.roto&&!b.cer&&P.r>2&&b.es.filter(e=>e[0]>0).length>=Math.ceil(b.l.length/2);
function cobros(){if(!H.cobr){H.cobr=true;boletos(true);H.cola=mezcla(Object.keys(P.bo).filter(i=>!P.bo[i].roto&&P.pl.some(p=>p.id===i)));P.rotos=[]}
 const i=H.cola.shift();if(!i){H.cobr=false;return final()}const b=P.bo[i],g=b.cer||b.es.every(e=>e[0]>0),n=b.cer?b.v>>1:b.v;P.gan={};if(!g){suma(P.gan,i,-n);b.roto=99}else b.ok=1;escena("cobro",{da:{de:i,n},gana:g},g?45:0)}
function final(){P.ordf=[...P.pl].sort((a,b)=>a.pts-b.pts||a.n.localeCompare(b.n)).map(p=>p.id);P.tapa=false;notas();escena("final")}
function notas(){P.bol={};if(cole())for(const p of P.pl){const m={};for(const h of H.hist[p.id]||[])if(!h.c){const a=m[h.as]??=[0,0];a[1]++;if(!h.f)a[0]++}P.bol[p.id]=Object.entries(m).map(([a,[b,t]])=>[a,Math.round(b/t*10),b,t])}
 P.alm=[];if(!cole()){const l=P.pl.map(p=>p.id);for(const a of l)for(const b of l)if(a<b)P.alm.push([a,b,H.coi[a+b]||0]);P.alm.sort((a,b)=>b[2]-a[2])}}

/* ── Lo que hace cada uno ── */
/* La chuleta: 3 s de aviso a quien copian, 5 s viendo en directo lo que escribe, y nunca en los 5 últimos. Por eso no se saca si no quedan al menos los 13.
   Al cortarse, al copiado se le vuelve a abrir la suya para que la cambie; si en 5 s no toca nada, se queda como estaba.
   En pv: cu=[a quién, qué pone, 0 avisando / 1 mirando / 2 cortada] para quien copia; av (quiénes) y avs (cómo va cada uno) para el copiado */
const CHU=[3000,5000,5000],daTiempo=(fin,m=0)=>!fin||fin-Date.now()>=CHU[0]+CHU[1]+CHU[2]-m,quedanChu=p=>cole()&&P.x.chu&&(p.chu||0)<(P.x.chun||1);
function mirones(){let c=false;for(const x of H.chs||[]){const e=Date.now()-x.t0,q=pj(x.a),cu=P.pv[x.de]?.cu,av=P.pv[x.a];if(!cu)continue;if(cu[2]===2){if(!q.ok&&H.resp[x.a]&&!x.ya&&Date.now()-Math.max(x.c||0,H.wt||0)>CHU[2]){x.ya=1;q.ok=true;c=true}continue}const st=e<CHU[0]?0:e<CHU[0]+CHU[1]&&(!H.fin||H.fin-Date.now()>CHU[2])?1:2,tx=st===1?(q.ok?H.resp[x.a]:H.w[x.a]??H.resp[x.a])||"":"";
 if(cu[1]!==tx||cu[2]!==st){P.pv[x.de]={...P.pv[x.de],cu:[x.a,tx,st]};if(av)P.pv[x.a]={...av,avs:{...av.avs,[x.de]:st}};if(st===2){x.c=Date.now();q.ok=false}c=true}}return c}
function jugada(m,a){const p=pj(m.id),f=P.f,hay=i=>P.pl.some(x=>x.id===i);
 if(f==="lista"&&!p.ok&&a.bo&&legal(a.bo,m.id)){if(a.bo.length)P.bo[m.id]={l:a.bo,v:vale(a.bo),es:a.bo.map(()=>[0,0])};p.ok=true;return 1}
 if(f==="preg"||f==="pizarra"&&m.id===P.pz){let c;
  if(a.r&&H.rn[m.id]!==a.r[1]){H.rn[m.id]=a.r[1];const t=limpia(a.r[0],60);if(t){H.resp[m.id]=H.q.ti==="gente"&&!hay(t)?"":t;if(f==="pizarra")return abre(),1;p.ok=true;c=1}}
  if(f==="preg"&&typeof a.w==="string"&&P.pv[m.id]?.av&&H.w[m.id]!==limpia(a.w,60)){H.w[m.id]=limpia(a.w,60);H.wt=Date.now()}
  if(f==="preg"&&a.ch&&a.ch!==m.id&&hay(a.ch)&&!p.ok&&!P.pv[m.id]?.cu&&quedanChu(p)&&daTiempo(H.fin,500)){p.chu=(p.chu||0)+1;H.chs.push({de:m.id,a:a.ch,t0:Date.now()});P.pv[m.id]={...P.pv[m.id],cu:[a.ch,"",0]};const v=P.pv[a.ch];P.pv[a.ch]={...v,av:[...(v?.av||[]),m.id],avs:{...v?.avs,[m.id]:0}};pj(a.ch).ok=false;c=1}
  if(f==="preg"&&mirones())c=1;
  return c}
 if(f==="directo"&&!p.ok&&a.d!=null){if(Array.isArray(a.d)&&a.d[0]!==m.id&&hay(a.d[0])&&cabe(p,a.d[1]))H.d[m.id]=[a.d[0],a.d[1]];p.ok=true;return 1}
 if(f==="apuesta"&&!p.ok&&a.ap!=null&&m.id!==P.pz){if(!Array.isArray(a.ap)||a.ap[0]!==0&&a.ap[0]!==1||!cabe(p,a.ap[1]))return;H.ap[m.id]=[a.ap[0],a.ap[1]];p.ok=true;return 1}
 if(f==="ruleta"&&!p.ok&&p.pts>0){if(Array.isArray(a.rb))H.rb[m.id]=a.rb;const l=a.ru&&legalR(a.ru,p);if(l){H.ru[m.id]=P.fic[m.id]=l;p.ok=true;return 1}return}
 if(f==="otra"&&!p.ok&&a.ot!=null){H.ot[m.id]=a.ot?1:0;p.ok=true;return 1}
 if(f==="abre"&&valen()&&Array.isArray(a.va)){H.va[m.id]=a.va.filter(i=>i!==m.id&&P.sa.includes(i));if(validez())return 1}
 if(f==="vota"&&(!p.ok||!P.ven)&&Array.isArray(a.v)&&(P.ven||vota1(m.id))){const x=vota1(m.id)&&P.sa.includes(a.v[0])&&a.v[0]!==m.id?a.v[0]:"",y=P.ven&&hay(a.v[1])&&a.v[1]!==m.id?a.v[1]:"";H.v??={};/* sin chopped se puede cambiar el voto hasta que estén todos */if(p.ok&&(H.v[m.id]?.[0]===x||!x))return;H.v[m.id]=[x,y];p.ok=true;return 1}
 if((f==="cuela"||f==="cobro"&&P.gana)&&m.id===P.da.de&&a.da){const r={};let s=0;for(const i in a.da)if(i!==m.id&&hay(i)&&a.da[i]>0){r[i]=a.da[i]|0;s+=r[i]}if(s===P.da.n)return reparte(r),1}
 if(f==="res"&&a.cer&&cerrable(P.bo[m.id])){P.bo[m.id].cer=1;return 1}
 if(a.sig&&Date.now()-H.t0>(f==="abre"?600+P.rows.length*500:f==="gira"?9000:f==="recuento"?2200:900)){
  if(f==="abre")return trasAbrir(),1;if(f==="sarten")return aFreir(),1;if(f==="res")return sigue(),1;if(f==="gira")return trasGiro(),1;if(f==="recuento")return trasVoto(),1;if(f==="regalo")return P.cb?cobros():finRonda(),1;if(f==="acaba")return cobros(),1;if(f==="cobro"&&!P.gana)return cobros(),1;if(f==="final")return escena("notas"),1}}

/* ── Llega lo que quiere hacer un móvil (el propio incluido) ── */
function recibe(m){if(!P||!m.id||P.fuera.includes(m.id))return;
 if(m.foto){if(typeof m.foto==="string"&&/^data:image\/(jpeg|webp);base64,[\w+/=]+$/.test(m.foto)&&m.foto.length<90000&&P.pl.some(p=>p.id===m.id)){H.fotos[m.id]={h:m.h,d:m.foto};pj(m.id).h=m.h;ponFoto(m.id,m.h,m.foto);cambio()}return}
 if((H.ult[m.id]||0)>=m.k)return;H.ult[m.id]=m.k;H.vis[m.id]=Date.now();(H.su??={})[m.id]=m.su;
 if(m.adios){const q=P.pl.find(x=>x.id===m.id);if(!q)return;H.vis[m.id]=0;if(P.f==="sala")P.pl=P.pl.filter(x=>x!==q);else q.on=false;mira();return cambio()} /* se ha salido */
 let p=P.pl.find(x=>x.id===m.id),c=false;const n=limpia(m.n,14);
 if(!p){if(!n||P.pl.length>=16||P.f==="notas"||!/^[0-9a-f]{12}$/.test(m.id))return;const l=P.pl.map(x=>x.pts).sort((a,b)=>a-b);p={id:m.id,n,h:"",on:true,pts:P.r?l[l.length>>1]||0:INICIO,ok:false,c:[...Array(16).keys()].find(i=>!P.pl.some(x=>x.c===i))};let i=2;while(P.pl.some(x=>x.n===p.n))p.n=n+" "+i++;P.pl.push(p);if(P.f==="directo")P.cu={...P.cu,[p.id]:cuota(falla(p.id,H.q))};c=true}
 if(!p.on){p.on=true;c=true}
 if(!m.h&&p.h&&!m.fh){p.h="";c=true}
 for(const id of m.pide||[]){const f=H.fotos[id];if(f&&Date.now()-(H.env[id]||0)>1500){H.env[id]=Date.now();net?.di({ft:id,h:f.h,d:f.d})}}
 if(m.t===P.t&&m.a&&jugada(m,m.a))c=true;
 const t=P.t;mira();if(P.t!==t)c=true;
 if(c)cambio()}
setInterval(()=>{if(!sec)return;habla();if(host&&P){let c=false;for(const p of P.pl){const on=p.id===yo||Date.now()-(H.vis[p.id]||0)<15000;if(p.on!==on){p.on=on;c=true}}if(c){mira();cambio()}else emite()}},2500);
setInterval(()=>{if(!host||!P)return;if(H.fin&&Date.now()>H.fin){vence();cambio()}else if(P.f==="preg"&&H.chs?.length&&mirones()){mira();cambio()}},200);
