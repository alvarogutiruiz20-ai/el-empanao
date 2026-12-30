/* ══ Este móvil: quién juega, lo que quiere hacer y lo que se ve ══ */
let gente=disco.lee("gente",null);if(!Array.isArray(gente)||!gente[0]?.id)gente=[{id:azar(6),n:""}];gente=gente.slice(0,1);
const yo=gente[0].id;let v="inicio",modo="cole",visto=0,echado=false,kU=0,relojFin=0,yendo=false;
const FOTOS={},MIO=Object.assign({a:{},t:-1,foto:"",fh:""},rato.lee("mio",{}),{a:{},t:-1});
const guardaMio=()=>rato.pon("mio",{foto:MIO.foto,fh:MIO.fh});
const dentro=()=>host||!!P?.pl.some(p=>p.id===yo),vivo=()=>v==="sala"&&P&&!echado&&dentro(),llena=()=>P&&!dentro()&&P.pl.length>=16,ponReloj=()=>{relojFin=P.left?Date.now()+P.left:0};
function ponFoto(id,h,d){if(FOTOS[id]?.h===h)return;FOTOS[id]={h,d};let e=document.getElementById("e_"+id);if(!e){e=document.createElement("style");e.id="e_"+id;document.head.append(e)}e.textContent=`.f_${id}{background-image:url(${d})!important}`;recalienta(id)}
const N=id=>esc(pj(id).n),pv=()=>P?.pv?.[yo]||{};
/* Cara dibujada de quien no pone foto: un color por persona */
const carita=c=>{const h=(28+c*47)%360;return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 100 100"><path fill="hsl(${h},80%,64%)" d="M0 0h100v100H0z"/><ellipse cx="33" cy="42" rx="13" ry="15" fill="#fff"/><ellipse cx="67" cy="42" rx="13" ry="15" fill="#fff"/><circle cx="37" cy="47" r="6" fill="#321"/><circle cx="61" cy="38" r="6" fill="#321"/><path d="M20 32q13-8 26 0M54 32q13-8 26 0" stroke="hsl(${h},52%,38%)" stroke-width="6" fill="none"/><ellipse cx="50" cy="75" rx="15" ry="10" fill="#702"/><path d="M42 80q8 8 16 0z" fill="#e67"/></svg>`)}`};
{const e=document.createElement("style");e.textContent=Array.from({length:16},(_,c)=>`.k${c}{background-image:url("${carita(c)}")}`).join("");document.head.append(e)}
const cara=(id,c="")=>`<i class="cara k${pj(id).c%16} ${id?"f_"+id:""} ${c}"></i>`;
/* El nombre debajo de una cara; los de palabra larga van más pequeños para no partirse */
const rot=n=>`<b class="${n.split(" ").some(w=>w.length>9)?"ln":""}">${esc(n)}</b>`,filas=l=>[5,6,9].includes(l.length??l)?"f3":"";
const ficha=(id,c="")=>`<span class="ft ${c}">${cara(id)}<b>${N(id)}</b></span>`;
/* El filete se hornea una vez por persona y nivel: carne, cara y por encima el rebozado con un hueco que se va cerrando.
   Queda como una sola imagen, que un móvil flojo mueve sin despeinarse (antes eran tres capas con máscaras) */
const HORNO={},CARNE=[],reglas=document.head.appendChild(document.createElement("style")).sheet;let turno=Promise.resolve();
const carga=async s=>{const i=new Image();i.src=s;await i.decode();return i},fotoDe=id=>(id==="mia"||id===yo)&&MIO.foto||FOTOS[id]?.d||carita(pj(id).c%16);
/* Monta la imagen: f es la carne, q la cara y n el nivel. Va aparte, en segundo plano, para no parar la pantalla */
function asa(f,q,n,lienzo){const HUECO=[.36,.33,.31,.28,.25,.2],W=300,L=441,M=.12,z=n===5?1.14:1,[a,c]=lienzo(W*(1+2*M),L*(1+2*M)),e=Math.min(W/f.width,L/f.height)*z,w=f.width*e,h=f.height*e,X=a.width/2,Y=a.height/2,pon=c=>c.drawImage(f,X-w/2,Y-h/2,w,h);
 const corta=(c,x,y,r0,r1,w,h)=>{const r=c.createRadialGradient(x,y,r0,x,y,r1);r.addColorStop(0,"#000");r.addColorStop(1,"#0000");c.fillStyle=r;c.fillRect(0,0,w,h)};
 pon(c);const d=W*.62,[b,g]=lienzo(d,d),m=Math.min(q.width,q.height);g.drawImage(q,(q.width-m)/2,(q.height-m)/2,m,m,0,0,d,d);g.globalCompositeOperation="destination-in";corta(g,d/2,d/2,d*.41,d*.5,d,d);c.drawImage(b,X-W/2+W*.19,Y-L/2+L*.33);
 const[t,u]=lienzo(a.width,a.height),R=Math.hypot(W*.5,L*.54)*z;pon(u);u.globalCompositeOperation="destination-out";corta(u,X,Y+L*.04*z,R*(HUECO[n]-.05),R*HUECO[n],t.width,t.height);c.drawImage(t,0,0);
 const[s,v]=lienzo(a.width,a.height);v.shadowColor="#0006";v.shadowBlur=W*.05;v.shadowOffsetY=W*.045;v.drawImage(a,0,0);return s}
let pinche=null,pide=0;const debe={};
try{if(window.OffscreenCanvas&&window.createImageBitmap){pinche=new Worker(URL.createObjectURL(new Blob([`${asa};const F=[];onmessage=async e=>{const{k,f,q,n}=e.data;try{if(f)F[n]=f;const s=asa(F[n],q,n,(w,h)=>{const c=new OffscreenCanvas(w,h);return[c,c.getContext("2d")]});postMessage({k,b:await s.convertToBlob({type:"image/webp",quality:.92})})}catch(x){postMessage({k,x:String(x)})}}`],{type:"text/javascript"})));pinche.onmessage=e=>{debe[e.data.k]?.(e.data.b||null);delete debe[e.data.k]};pinche.onerror=()=>{pinche=null;for(const k in debe){debe[k](null);delete debe[k]}}}}catch{pinche=null}
async function monta(src,n){const q=await carga(src);
 if(pinche)try{const f=CARNE[n]?0:await createImageBitmap(await(await fetch(await trae("f"+n))).blob()),c=await createImageBitmap(q),k=++pide;CARNE[n]=1;const b=await new Promise(y=>{debe[k]=y;pinche.postMessage({k,f,q:c,n},f?[f,c]:[c])});if(b)return b}catch{}
 return new Promise(async y=>asa(await carga(ARTE["f"+n]),q,n,(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]}).toBlob(y,"image/webp",.92))}
function hornea(id,n){const src=fotoDe(id),k=id+"_"+n,o=HORNO[k];if(o?.src===src)return;const m=HORNO[k]={src};turno=turno.then(async()=>{if(HORNO[k]!==m)return;const l=URL.createObjectURL(await monta(src,n));await carga(l);reglas.insertRule(`.h_${k}{--im:url(${l})}`,reglas.cssRules.length);if(o?.url)setTimeout(()=>URL.revokeObjectURL(o.url),2000);m.url=l}).catch(e=>{console.error(e);if(HORNO[k]===m)delete HORNO[k]})}
const recalienta=id=>{for(const k in HORNO)if(k.startsWith(id+"_"))hornea(id,+k.slice(-1))};
/* Cuanto más atrás se va, más empanado: quien va primero está a la plancha */
const nivel=p=>{const x=P?.pl?(maximo()-p)/((P.x?.tope||25)*.55):0;return x<=0?0:x<.2?1:x<.45?2:x<.7?3:x<1?4:5};
const filete=(id,n,c="")=>{hornea(id,n);if(P?.r&&n<5)setTimeout(hornea,700,id,n+1);return`<span class="fil h_${id}_${n} ${c}"></span>`};
const AB=g=>ARTE["ab_"+(g==="ok"?"ceja":g)];
const abuela=(g,t,n="")=>`<div class="abu vie ${g}"><img src="${AB(g)}" alt=""><p>${t.split(" ").map((w,i)=>`<span style="--i:${i}">${w.replace("{n}",n)}</span>`).join(" ")}</p></div>`;
/* Texto que se va escribiendo palabra a palabra, a tiza o a lápiz */
const escrito=t=>{let k=0;return t.split(" ").map(w=>{const h=`<span class="esc" style="--k:${k};--l:${w.length}">${esc(w)}</span>`;k+=w.length+1;return h}).join(" ")};
const frase=k=>{const l=DICE[k];return l[(P?P.t+P.pl.length:0)%l.length]};
function habla(){if(!sec||yendo||!gente[0].n)return;const pl=P?.pl.find(p=>p.id===yo),k=kU=Math.max(Date.now(),kU+1),pide=!host&&P?P.pl.filter(p=>p.h&&FOTOS[p.id]?.h!==p.h).map(p=>p.id):[];
 const o={id:yo,n:gente[0].n,k,t:MIO.t,a:MIO.a,fh:MIO.fh,pide,su:sonable()};host?recibe(o):net?.di(o);
 if(pl&&MIO.foto&&pl.h!==MIO.fh&&Date.now()-(MIO.env||0)>1800){MIO.env=Date.now();const f={id:yo,foto:MIO.foto,h:MIO.fh};host?recibe(f):net?.di(f)}}
function oye(p){if(p.ft){const q=P?.pl.find(x=>x.id===p.ft);if(q&&q.h===p.h&&/^data:image\/(jpeg|webp);base64,[\w+/=]+$/.test(p.d))ponFoto(p.ft,p.h,p.d);return}
 if(!Array.isArray(p.pl)||P&&p.k<=P.k)return;visto=Date.now();
 if(p.adios||p.fuera?.includes(yo))$("#salida").hidden=true;
 if(p.adios){if(P?.f==="notas"){net?.fin();net=null;sec="";return} /* las notas se pueden seguir leyendo */
  echado="adios";Son.toca("apaga");P=p;net?.fin();net=null;rato.pon("en",null);return pinta()}
 if(p.fuera?.includes(yo)){echado=true;Son.toca("puerta");P=p;return pinta()}
 const nueva=!P||P.t!==p.t;if(nueva)tF=Date.now()-(p.te||0);P=p;ponReloj();pinta();if(nueva)habla()}
function quiero(o){if(MIO.t!==P.t){MIO.t=P.t;MIO.a={}}Object.assign(MIO.a,o);habla();pinta()}
const hecho=()=>MIO.t===P?.t?MIO.a:{};
let wl;async function despierta(){try{if(P&&!document.hidden&&(!wl||wl.released))wl=await navigator.wakeLock.request("screen")}catch{}}
document.addEventListener("visibilitychange",()=>{if(document.hidden){habla();Mus.calla(.05);Son.F.fuego?.(0);setTimeout(()=>document.hidden&&Son.duerme(1),500);return}Son.duerme(0);if(host&&H)for(const p of P.pl)H.vis[p.id]=Date.now();despierta();habla()});

/* ── Piezas ── */
const bt=(t,a,o="",c="")=>`<button class="bt ${c}" data-a="${a}" ${o}>${t}</button>`,txt=(t,a)=>`<button class="txt" data-a="${a}">${t}</button>`;
const cab=(a,b="")=>`<header><button class="volver" data-a="atras" aria-label="Volver atrás"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h2 class="${b&&!b.includes("reloj")?a.length>12?"lar":"":a.length>(b?14:17)?"lar":""}">${a}</h2>${b?`<span>${b}</span>`:""}</header>`,pie=(...x)=>`<div class="end">${x.join("")}</div>`;
const caj=(t,c="")=>`<div class="caj ${c}">${t}</div>`,largo=t=>t.length>85?"l":t.length>48?"m":"";
const NIV={P:"Primaria",E:"ESO",B:"Bachiller"},PK={C:"Colegas",K:"Picante",B:"Cosas de bar",A:"Andalucía"};
const etiq=q=>q.n?`${NIV[q.n]} · ${q.as}`:PK[q.pk]||"";
const nota=(t,e="",c="")=>`<div class="nota ${c}"><img class="iman" src="${ARTE.limon}" alt="">${e?`<small>${e}</small>`:""}<p class="${largo(t)}">${esc(t)}</p></div>`;
const caras=(l,sel,a,c="")=>`<div class="caras ${c} ${filas(l)}">${l.map(id=>`<button data-a="${a}:${id}" class="ft ${sel===id?"si":""}" aria-pressed="${sel===id}">${cara(id)}${rot(pj(id).n)}</button>`).join("")}</div>`;
const otros=()=>P.pl.filter(p=>p.id!==yo).map(p=>p.id);
const nombreIn=()=>`<input type="text" id="nombre" maxlength="14" autocomplete="off" autocapitalize="words" placeholder="Tu nombre" aria-label="Tu nombre">`;
const retrato=()=>`<div class="foto">${filete("mia",0,"gr")}<div><p>${MIO.foto?"Así de rico estás en crudo.":"Ponle tu cara al filete."}</p>${APP?.selfie?`<button class="mini" data-a="selfie">Hacerme un selfie</button>`:`<label class="mini">Hacerme un selfie<input type="file" accept="image/*" capture="user" data-foto></label>`}<label class="mini">Desde la galería<input type="file" accept="image/*" data-foto></label></div></div>`;
const sw=(k,n,d)=>`<button class="sw" role="switch" aria-checked="${!!O[k]}" data-a="ex:${k}"><span>${n}<small>${d}</small></span><i></i></button>`;
/* La meta: recomendada según cuántos hay en la sala, mientras no se elija otra */
const gentes=()=>P?.pl?.length||0,topeO=()=>O.tope||metaDe(gentes(),P?.modo||modo),mitad=t=>r1(t/2);
const metaAj=()=>{const r=metaDe(gentes(),P?.modo||modo),n=gentes();return`<div class="aj"><b>Puntos para ganar</b><div class="seg meta">${[0,15,25,40,60].map(x=>`<button data-a="op:tope:${x}" aria-pressed="${O.tope===x}">${x||`${r}<small>Recomendado</small>`}</button>`).join("")}</div><p class="ayu">${n>2?`Para ${n} se recomiendan ${r}. Cambia solo según vaya entrando gente.`:"Se recomienda según cuántos seáis, y cambia solo cuando entra gente."}</p></div>`};
const seg=(k,n,l,f=x=>x)=>`<div class="aj"><b>${n}</b><div class="seg">${l.map(x=>`<button data-a="op:${k}:${x}" aria-pressed="${O[k]===x}">${f(x)}</button>`).join("")}</div></div>`;
const enlace=()=>(!APP?location.origin+location.pathname:P.wifi?`http://${APP.ip()}/w`:WEB)+"#"+sec;
let ipV="";/* El código tarda en calcularse: se hace una vez por enlace y justo después de que salga la sala, no cada vez que entra alguien */
let qrD=["",""],qrE="";const qr=()=>{const l=enlace();if(qrD[0]===l)return qrD[1];if(qrE!==l){qrE=l;setTimeout(()=>{const q=qrcode(0,"M");q.addData(l);q.make();qrD=[l,q.createSvgTag({cellSize:4,margin:0,scalable:true})];qrE="";if(v==="sala")pinta()},260)}return`<svg viewBox="0 0 1 1"></svg>`};
const S={l:[],k:"seg",id:"",n:3,id2:"",voto:"",ac:"",da:{},va:[],nota:false,chu:false,edita:false,resp:null};
const reloj=()=>P.dur?`<b id="reloj" role="timer"></b>`:"";
const espera=l=>{const f=(l||vivos()).filter(p=>!p.ok);return`<div class="esp"><p class="c">${f.length?`Falta${f.length>1?"n":""} ${lista(f.map(p=>p.id===yo?"tú":esc(p.n)))}.`:"Ya están todos."}</p></div>`};
const ventana=()=>P.ven?`<div class="ven"><img src="${ARTE.chopped}" alt=""><p>${P.ven>1?`Hay chopped en estas ${P.ven} rondas`:"Última ronda con chopped"}</p></div>`:"";
const pun=n=>String(r1(n)).replace(".",","),mas=n=>(n>0?"+":n<0?"−":"")+pun(Math.abs(n)),plural2=(n,a,b)=>`${n} ${n===1?a:b}`,ptos=n=>`${pun(n)} ${n===1?"punto":"puntos"}`;

/* Pronósticos en palabras */
const pron=([k,id,n,id2])=>{const x=N(id),c=cole();return{seg:c?`${x} falla ${n} seguidas`:`${x} va a la sartén ${n} rondas seguidas`,tot:c?`${x} falla ${n} en total`:`${x} va a la sartén ${n} veces`,lim:c?`${x} acierta las ${n} primeras`:`${x} se libra de la sartén en las ${n} primeras`,emp:`${x} es el empanao de la ronda ${n} veces`,cho:`A ${x} le pillan de chopped`,mas:`${x} acaba con más puntos que ${N(id2)}`,fin:`${x} acaba siendo El Empanao`,pri:n>1?`${x} falla ${n} de primaria`:`${x} falla una de primaria`}[k]};
const TIPOS=()=>[["seg",cole()?"Falla seguidas":"Sartén seguidas",[2,3,4]],["tot",cole()?"Falla en total":"Sartén en total",[3,5,8]],["lim",cole()?"Acierta las primeras":"Se libra al principio",[3,5]],["emp","Empanao de la ronda",[2,3,4]],...(cole()?[["pri","Falla de primaria",[1,3]]]:[]),...(P.x.chop?[["cho","Le pillan de chopped"]]:[]),["mas","Más puntos que otro"],["fin","Acaba de empanao"]];
const renglon=(x,e)=>{const[a,n]=e||[0,0],m=x[2]>1&&["seg","tot","emp","pri","lim"].includes(x[0]);return`<li class="${a>0?"ta":a<0?"mal":""}"><span>${pron(x)}</span>${!a&&m&&e?`<em>${n} de ${x[2]}</em>`:""}</li>`};
const papel=(b,t)=>`<div class="papel"><img class="iman" src="${ARTE.fresa}" alt=""><h3>${t||"Lista de la compra"}</h3><ul>${b.l.map((x,i)=>renglon(x,b.es?.[i])).join("")}</ul><p class="vale">${b.roto?"Compra al suelo":b.cer?`Cerrada: cobras ${b.v>>1}`:`Vale ${ptos(b.v)}`}</p></div>`;
const platos=(l,c="")=>`<div class="platos ${l.length>8?"mu":""} ${c}">${l.map(id=>{const p=pj(id),g=P.gan?.[id]||0;return`<div class="plt ${id===yo?"yo":""}"><span class="plato">${P.tapa?`<img class="alu" src="${ARTE.papelplata}" alt="Tapado">`:filete(id,nivel(p.pts))}</span>${rot(p.n)}<i>${P.tapa?"?":pun(p.pts)}</i>${g?`<u class="${g<0?"me":""}">${mas(g)}</u>`:""}</div>`}).join("")}</div>`;
const sig=(t="Seguir",d=0)=>{S.sd=d;return[pie(bt(t,"sig")),{d}]};
/* Lo que hay dentro de cada táper: k va rotando para que no se repitan en la misma ronda */
const TP=(ok,k)=>ARTE[(ok?"tr":"tm")+k%5];
/* La nevera: cada balda es de unos puntos, de más a menos, con su etiqueta al principio. Caben dos táperes, o uno si es de mucha gente */
const enNevera=R=>R.map((r,i)=>[r,i]).sort(([a,i],[b,j])=>(b.pt||0)-(a.pt||0)||!!b.ok-!!a.ok||i-j).map(x=>x[0]);
const baldas=R=>{const B=[];enNevera(R).forEach((r,k)=>{const u=B[B.length-1],n=r.pt||0,g=r.ids.length>3;if(u&&u.n===n&&!u.g&&!g&&u.l.length<2)u.l.push(r);else B.push({k,n,g,l:[r]})});return B};
const talla=n=>n<3?"j2":n===4?"j4":n<7?"j6":n<10?"j9":"jj",largo2=t=>t.length>34?"l":t.length>15?"m":"";
const balda=(n,l)=>`<div class="bda ${n?"":"cero"}"><b class="pt">${n?"+"+pun(n):"0"}<small>${n===1?"punto":"puntos"}</small></b>${l.join("")}</div>`;
const taper=(ok,k,t,c,q,d,x="")=>`<div class="tup ${ok?"":"mo"} ${q.length>3?"gr":""}" style="--r:${d}s"><div class="quien">${q.join("")}</div><div class="cj"><img class="tp" src="${TP(ok,k+(P?.r||0)*2)}" alt=""><p class="dice ${c}"><span>${t}</span></p></div>${x}</div>`;
/* ── El casino del horno ──
 La zanahoria: g es la cara (ok, feliz, pena). Lo que dice cambia según las fichas que vas poniendo */
const crupier=(g,k,d=0)=>`<div class="abu cru ${g}"><img src="${ARTE["za_"+g]}" alt=""><p>${(DICE[k]?DICE[k][((P?P.t+P.pl.length:0)+d)%DICE[k].length]:k).split(" ").map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(" ")}</p></div>`;
const grande=(...a)=>crupier(...a).replace('class="abu','class="gran abu');
const invita=()=>{const n=S.mon||0;return n?n>=4?crupier("feliz","cr_todo"):crupier("ok",n<1?"cr_poco":"cr_ficha",Math.ceil(n)):crupier("ok","cr_hola")};
/* El tapete: se tocan las fichas y se van sumando. Tocar el montón lo quita */
const fic=(n,x="")=>`<i class="fi f${n*10}" ${x}><b>${pun(n)}</b></i>`;
const montones=n=>{const l=[];for(const f of[1,.5,.2])while(r1(n)>=f){l.push(f);n=r1(n-f)}if(n>0)l.push(n);return l};
const tapete=()=>{const p=pj(yo),n=S.mon||0,t=techo(p);return`<div class="tapete"><p>${p.pts<=0?"Estás a cero: la casa te fía 1":n?n>=t?t<4?"Va todo lo que tienes":"4 es lo máximo":"Sigue sumando o elige":`Toca las fichas para sumar${P.tapa?"":`. <span>Tienes ${pun(p.pts)}</span>`}`}</p><div class="fis"><button class="monto" data-a="ficha:0" aria-label="${n?`Te juegas ${pun(n)}. Tocar para quitarlo`:"Aún no te juegas nada"}" ${n?"":"disabled"}><span>${montones(n).slice(0,8).map((f,i)=>`<i class="can f${[2,5,10].includes(f*10)?f*10:2}" style="--i:${i}"></i>`).join("")}</span><b>${pun(n)}</b>${n?`<em>Quitar</em>`:""}</button>${FICHAS.map(f=>`<button class="fi f${f*10}" data-a="ficha:${f}" aria-label="Añadir ${pun(f)}" ${n>=t?"disabled":""}><b>${pun(f)}</b></button>`).join("")}</div></div>`};
const jugado=(t,n,c)=>caj(`<p class="c">Te juegas ${t}. Si aciertas, ganas <b>${pun(gana(n,c))}</b>.</p>`);
/* La ruleta: cómo se llama cada sitio del tapete */
const JUG={r:"Rojo",n:"Negro",p:"Par",i:"Impar",f:"Del 1 al 18",g:"Del 19 al 36",d1:"Del 1 al 12",d2:"Del 13 al 24",d3:"Del 25 al 36",c1:"Primera columna",c2:"Segunda columna",c3:"Tercera columna"};
const nomS=a=>{const l=SITIO[a][0],n=l.length;return JUG[a]||(n===1?`El ${a}`:n===2?`Entre el ${l[0]} y el ${l[1]}`:n===3?`Fila ${l[0]}, ${l[1]} y ${l[2]}`:n===4?`Esquina ${l[0]}, ${l[1]}, ${l[2]} y ${l[3]}`:`Dos filas, del ${l[0]} al ${l[5]}`)};
/* Con su preposición: «0,5 al 17», «0,2 entre 17 y 20» */
const aS=a=>{const n=SITIO[a][0].length,c=corS(a);return n===1||a==="r"||a==="n"?"al "+c:n===2||n===6?c:n===3||n===4||/\d/.test(c)?"a la "+c:"a "+c};
/* Lo que canta la mesa cuando sale */
const canta=k=>k?`¡El ${k}! ${ROJOS.includes(k)?"Rojo":"Negro"}, ${k%2?"impar":"par"} y ${k<19?"del 1 al 18":"del 19 al 36"}.`:"¡El cero!";
/* Lo mismo, corto, para cuando hay varias seguidas */
const corS=a=>String(({r:"rojo",n:"negro",p:"par",i:"impar",f:"mitad 1-18",g:"mitad 19-36",d1:"docena 1-12",d2:"docena 13-24",d3:"docena 25-36",c1:"1.ª columna",c2:"2.ª columna",c3:"3.ª columna"})[a]||(l=>[,l[0],`entre ${l[0]} y ${l[1]}`,`fila ${l[0]}-${l[2]}`,`esquina ${l[0]}-${l[3]}`,,`del ${l[0]} al ${l[5]}`][l.length])(SITIO[a][0])).replace(/\d+-\d+/,m=>`<i class="nw">${m}</i>`);
const colorR=n=>+n?ROJOS.includes(+n)?"ro":"ne":"ze",colorF=n=>n>=1?1:n>=.5?.5:.2;
const PX=x=>+((x+1.24)/4.24*100).toFixed(2),PY=y=>+(y/14*100).toFixed(2),dondeS=a=>[PX(SITIO[a][1]),PY(SITIO[a][2])];
const CELDAS=(()=>{const c=(x,y,w,h,k,o,t)=>`<i class="ce ${k}" ${o} style="left:${PX(x)}%;top:${PY(y)}%;width:${(w/4.24*100).toFixed(2)}%;height:${(h/14*100).toFixed(2)}%">${t}</i>`;let h=c(0,0,3,1,"ze",'data-n="0"',"<b>0</b>");
 for(let n=1;n<37;n++)h+=c((n-1)%3,1+((n-1)/3|0),1,1,colorR(n),`data-n="${n}"`,`<b>${n}</b>`);
 [["f","1 a 18"],["p","Par"],["r","Rojo"],["n","Negro"],["i","Impar"],["g","19 a 36"]].forEach(([k,t],i)=>h+=c(-1.24,1+i*2,.62,2,"la "+(k==="r"?"ro":k==="n"?"ne":""),`data-s="${k}"`,`<b>${t}<u>×2</u></b>`));
 for(const k of[0,1,2])h+=c(-.62,1+k*4,.62,4,"la",`data-s="d${k+1}"`,`<b>${["1 a 12","13 a 24","25 a 36"][k]}<u>×3</u></b>`)+c(k,13,1,1,"co",`data-s="c${k+1}"`,"<b>×3</b>");return h})();
/* Fichas puestas: se juntan las del mismo sitio. nue: la que acaba de caer */
const enTapete=(l,nue)=>junta(l).map(([a,n])=>{const[x,y]=dondeS(a);return`<i class="fp f${colorF(n)*10} ${a===nue?"nue":""} ${n>1?"dos3":""}" data-p="${a}" style="left:${x}%;top:${y}%"><b>${pun(n)}</b></i>`}).join("");
const tono16=id=>`hsl(${(28+pj(id).c*47)%360} 75% 48%)`;
/* Las de los demás, con su inicial. Si coinciden en un sitio se abren en abanico */
const ajenas=f=>{const c={};return Object.entries(f||{}).map(([id,l])=>l.map(([a])=>{const[x,y]=dondeS(a),k=c[a]=(c[a]??-1)+1;return`<i class="fo ${id===yo?"mia":""}" style="left:calc(${x}% + ${(k%3-(k?1:0))*1.1+(k?0:0)}rem);top:calc(${y}% - ${(k/3|0)*.7}rem);--c:${tono16(id)}">${esc(pj(id).n[0]||"")}</i>`}).join("")).join("")};
/* Dónde se pone la ficha para cada jugada de dentro, en pequeño, y lo que paga. Siempre a la vista encima del tapete */
const MINI=[[1,[4],15,17],[2,[4,5],20,17],[3,[3,4,5],0,17],[4,[0,1,3,4],10,11],[6,[0,1,2,3,4,5],0,11]].map(([n,l,x,y])=>`<span aria-label="${n===1?"Un número":n+" números"}, multiplica por ${36/n}"><svg viewBox="-4 0 34 23" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<rect x="${i%3*10}" y="${(i/3|0)*11+.5}" width="9.4" height="10.4" rx="1.4" fill="${l.includes(i)?"#ffce4a":"#ffffff2e"}"/>`).join("")}<circle cx="${x}" cy="${y}" r="4.2" fill="#c9342a" stroke="#fff" stroke-width="1.5"/></svg>×${36/n}</span>`).join("");
const leyenda=()=>`<div class="mini5">${MINI}</div>`;
const pano=(dentro,vivo,num)=>`<div class="pano ${vivo?"vivo":""}"><div class="lee" aria-live="polite">${leyenda()}</div><div class="pa" ${vivo?`role="application" aria-label="Tapete de la ruleta. Arrastra una ficha a donde quieras."`:""}>${CELDAS}<i class="marca" hidden></i>${dentro}</div></div>`;
const pagas=()=>caj(P.rdir.length?`<h3>Las apuestas</h3>${(y=>y&&!y.no?crupier(y.ok?"feliz":"pena",y.ok?"cr_gana":"cr_pierde"):"")(P.rdir.find(x=>x.de===yo))}<ul class="pagas">${P.rdir.map(x=>`<li>${cara(x.de)}<span><b>${N(x.de)}</b>${x.no?"No ha apostado":P.pz?`${pun(x.n)} a que ${x.x?"acierta":"falla"} <small>×${pun(x.c)}</small>`:`${pun(x.n)} a ${N(x.a)} <small>×${pun(x.c)}</small>`}</span><u class="${x.ok?"":"me"}">${x.g?mas(x.g):"0"}</u></li>`).join("")}</ul>`:`<p>Nadie ha apostado.</p>`);
/* Sin botón: se toca la pantalla entera (o el dibujo). La pista solo sale si pasan unos segundos y nadie ha tocado */
const pista=(t,a="sig")=>pie(`<button class="pista som" data-a="${a}">${t}</button>`),toca=(t="Toca para seguir",d=0)=>{S.sd=d;return[pista(t),{d:d+2.4}]};

/* ── Pantallas: cada una devuelve [clase, fondo, trozos…]. Solo se cambia el trozo que es distinto ── */
const letras=[..."Empanao"].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join("");
const V={
inicio(){const g=disco.lee("mesa"),s=g&&g.P?.v===REGLAS&&Date.now()-g.k<216e5;return["cover","cocina",`<h1 aria-label="El Empanao"><span>El</span><b aria-hidden="true">${letras}</b><b aria-hidden="true">${letras}</b></h1>`,`<div class="masc"><button data-a="masc" aria-label="Tocar al empanao"><img src="${ARTE.empanao}" alt="Un filete empanado con cara de no enterarse de nada"><img class="pere" src="${ARTE.empanao}" alt=""><i class="parp"></i><i class="parp der"></i><i class="baba"></i></button><p id="dicho" hidden></p></div>`,
 pie(s?bt("Seguir la partida","sigue","","ama"):"",`<div class="dos">${bt("Versión <b>Cole</b>","nueva:cole")}${bt("Versión <b>Montón</b>","nueva:monton","","azu")}</div>`,s?`<div class="dos">${txt("Cancelar la de antes","olvida")}${txt("Cómo se juega","ve:reglas")}</div>`:txt("Cómo se juega","ve:reglas"))]},
crear(){const f=modo==="cole";return["","cocina",cab(f?"Versión Cole":"Versión Montón"),caj(`<p>${f?"Preguntas de primaria, ESO y bachiller. A la sartén va quien falla.":"Aquí no hay respuesta buena. A la sartén va quien no pone lo mismo que nadie."}</p>`),caj(nombreIn()+retrato()),
 APP?caj(sw("wifi","Jugar sin internet","Este móvil conecta a los demás por wifi. Tenéis que estar todos en la misma, o en la zona wifi de este móvil.")):"",pie(bt("Abrir la cocina","crea"))]},
entrar(){return["","cocina",cab(P?cole()?"Versión Cole":"Versión Montón":"El Empanao"),caj(`<p>${llena()?"La cocina está llena: ya hay 16. Si se va alguien, podrás entrar.":P?`En la cocina: ${lista(P.pl.map(p=>esc(p.n)))}.`:"Buscando la cocina…"}</p>`),caj(nombreIn()+retrato()),pie(bt("Entrar","entra",llena()?"disabled":""))]},
ajustes(){return["","cocina",cab("Ajustes"),caj(metaAj()+seg("seg","Tiempo para contestar",[20,30,45,0],x=>x?x+" s":"Sin límite")+seg("apu","Tiempo para apostar",[10,20,30,60],x=>x+" s")+`<p class="ayu">Si todos dais a listo antes, no se espera.</p>`+seg("tapar","Tapar los puntos",[0,1,2],x=>["Nunca","Al final","Siempre"][x])),
 cole()?"":caj(`<h3>Preguntas</h3>${sw("C","Colegas","Sobre vosotros.")}${sw("K","Picante","Para no jugar con la familia.")}${sw("B","Cosas de bar","De todo un poco.")}${sw("A","Andalucía","Feria, calor y abuelas.")}`),
 caj(sw("sar","La sartén",O.sar?"Los que fallan caen juntos, se defienden en voz alta y votáis la más mierda.":"Quitada: todos los que fallan se empanan y pierden 1 punto. Al final, los que pierden se doran en la sartén.")+(O.sar?seg("def","Tiempo por filete",[10,15,25],x=>x+" s"):"")),
 caj(sw("comb","Combinadas","Cada uno hace su lista de la compra con lo que cree que va a pasar.")+sw("chop","El chopped","A uno le sale otra pregunta y tiene que disimular.")+(O.chop?seg("vent","Rondas de aviso",[2,3,4]):"")+sw("dir","Apuesta rápida","A veces, antes de abrir la nevera, te juegas tus puntos a quién la ha liado.")),
 caj(sw("val","Dar por buena","Si una respuesta mala también valía, la votáis en la nevera y puntúa.")+(O.val?seg("valt","Hace falta que lo digan",[50,100],x=>x===50?"Más de la mitad":"Todos los demás"):"")),
 caj(sw("rul","La ruleta del horno",O.rul1?"Cuando alguien llega a la mitad de los puntos, se abre el casino y jugáis todos.":"Cuando alguien llega a la mitad de los puntos, votáis si abre el casino. Si sale que sí, jugáis todos.")+(O.rul?sw("rul1","La primera, obligatoria",O.rul1?"Se abre sola, sin votar. Las demás tiradas sí se votan.":"Quitada: la primera también se vota.")+seg("ruln","Tiradas como mucho",[1,2,3])+seg("rulp",O.rul1?"Síes para repetir":"Síes para abrir y para repetir",[50,60,80,100],x=>x+" %")+sw("lim","Límite por casilla",O.lim?`Puesto: paga lo de verdad, pero en ningún sitio cabe tanto como para ganar más de ${pun(mitad(topeO()))} puntos de una vez.`:"Quitado: quien acierte un número con muchas fichas puede ganar la partida de golpe."):"")),
 cole()?caj(sw("pri","Las difíciles valen más","Acertar una de primaria da 1 punto, de la ESO 2 y de bachiller 3.")+sw("piz","A la pizarra","Sale uno solo y los demás tienen que jugarse puntos a si acierta o falla.")+sw("chu","La chuleta","Una vez por partida puedes copiar a otro.")):caj(sw("rev","Ronda al revés","A veces puntúa el raro y el montón se queda a cero.")),`<p class="c som">Voces: elevenlabs.io</p>`,sinGuardar()?pie(bt("Guardar cambios","guarda"),`<p class="c som">Si no los guardas, se pierden al cerrar la app.</p>`):pie(bt("Todo guardado","guarda","disabled"))]},
sala(){if(P&&(P.v||1)!==REGLAS)return["","cocina",cab("Hay que actualizar"),abuela("ceja",`${N(P.pl[0]?.id)} lleva una versión antigua de la app. Que instale la nueva o cree la partida desde la web.`)];if(P&&dentro())return PASO[P.f]();const[g,t]=llena()?["ceja","No cabéis más. Ya hay 16 en la cocina. Si se va alguien, entras tú."]:P?.f==="notas"?["ok","Están viendo las notas. Si empiezan otra partida, entras en cuanto abran."]:["ceja",P?"Pasa, pasa, que te abro.":"Espera, que busco la cocina."];
 return["","cocina",cab(P?"Esperando sitio":"El Empanao"),abuela(g,t),`<div class="olla" role="status" aria-label="Conectando"><i></i><i></i><i></i></div>`]}};

const PASO={
sala(){const n=vivos().length,wf=host&&P.wifi&&APP;if(wf)ipV=APP.ip();return["","cocina",cab(cole()?"Versión Cole":"Versión Montón",plural2(P.pl.length,"filete","filetes")),
 host?`<div class="caj qrc">${wf&&!ipV?`<p>Este móvil no está en ninguna wifi. Enciende la zona wifi o conéctalo a una.</p><button class="mini" data-a="ajuswifi">Abrir los ajustes</button>`:`<div class="qr">${qr()}</div><p>${wf?"Conectaos a la misma wifi que este móvil y escaneadlo.":"Escaneadlo con la cámara para entrar."}</p>${wf?"":`<button class="mini" data-a="comparte">Mandar el enlace</button>`}`}</div>`:abuela("ok",frase("sala")),
 `<div class="crudos ${filas(P.pl)}">${P.pl.map((p,i)=>`<div class="${p.on?"":"off"}" data-id="${p.id}">${filete(p.id,0,"baila b"+i%4)}${rot(p.n)}${host&&p.id!==yo?`<button class="x" data-a="echa:${p.id}" aria-label="Echar a ${esc(p.n)}">×</button>`:""}</div>`).join("")}</div>`,
 host?pie(bt(n<3?`Falta${(3-n)>1?"n":""} ${3-n} para empezar`:"¡A cocinar!","empieza",n<3?"disabled":""),`<div class="dos">${txt("Ajustes","ve:ajustes")}${txt("Cómo se juega","ve:reglas")}</div>`):pie(`<p class="c som">Empieza ${esc(P.pl[0]?.n||"")} cuando estéis todos.</p>`,txt("Cómo se juega","ve:reglas"))]},

lista(){if(pj(yo).ok||hecho().bo){const b=P.bo[yo];return["lst","puerta",cab("La compra está hecha"),crupier(b?"feliz":"ok",b?"cr_pegada":"cr_sin"),b?papel(b):caj(`<p class="c">Sin lista. Hoy comes de lo que haya.</p>`),espera(),host?pie(txt("Empezar sin esperar","sinesperar")):""]}
 const T=TIPOS(),t=T.find(x=>x[0]===S.k)||T[0],l=otros(),v2=vale(S.l),puede=S.id&&(S.k!=="mas"||S.id2&&S.id2!==S.id);
 return["lst "+(S.l.length?"con":""),"puerta",cab(S.l.length?"Tu lista":"Tu lista de la compra",S.l.length?`${S.l.length} de 4`:""),
 crupier(S.l.length>1?"feliz":"ok",S.l.length>3?"cr_llena":S.l.length>1?"cr_vale":S.l.length?"cr_una":dichoV("hola")||"cr_lista"),
 `<div class="papel"><img class="iman" src="${ARTE.fresa}" alt=""><h3>Combinada secreta</h3>${S.l.length?`<ul>${S.l.map((x,i)=>`<li><span class="${S.nuevo===i?"boli":""}">${pron(x)}</span><button class="x" data-a="quitapron:${i}" aria-label="Quitar">×</button></li>`).join("")}</ul>`:`<p>De 2 a 4 cosas que vayan a pasar. Si aciertas todas, robas puntos.</p>`}<p class="vale">${v2?`Si sale, robas ${pun(v2)}. Si no, pierdes ${pun(v2)}.`:S.l.length?"Falta otra por lo menos":""}</p></div>`,
 S.l.length<4?`<div class="caj arma"><div class="tipos">${T.map(x=>`<button data-a="tipo:${x[0]}" aria-pressed="${x[0]===S.k}">${x[1]}</button>`).join("")}</div>${caras(l,S.id,"quien")}${S.k==="mas"?`<p>…acaba con más puntos que…</p>${caras(l.filter(i=>i!==S.id),S.id2,"quien2")}`:""}${t[2]?`<div class="seg">${t[2].map(n=>`<button data-a="cuantas:${n}" aria-pressed="${S.n===n}">${n}</button>`).join("")}</div>`:""}</div>`:"",
 (ap=>pie(S.l.length<2?ap:S.l.length>3?bt("Pegarla en la nevera","compra"):`<div class="dos">${ap}${bt("Pegarla","compra")}</div>`,S.l.length?"":txt("Hoy no apuesto","nocompra")))(bt("Apuntar","apuntapron",puede?"":"disabled","ama"))]},

preg(){const m=pv(),q=P.q,ok=pj(yo).ok,ch=m.ch,c=cole(),t=ch?m.q:q.t,mia=hecho().r?.[0]??"",copia=P.pl.filter(p=>p.ok&&p.id!==yo).map(p=>p.id),edita=S.edita===P.t||m.av&&!ok&&S.visto!==P.t+":"+m.av.length;
 return["","puerta",cab(`Ronda ${P.r}`,reloj()),ch?`<div class="ven"><img src="${ARTE.chopped}" alt=""><p><b>Eres el chopped.</b> Tu pregunta es otra. Contéstala y disimula.</p></div>`:ventana(),P.rev?`<div class="ven rev"><p><b>Ronda al revés.</b> Puntúa el raro. El montón se queda a cero.</p></div>`:"",
 nota(t,etiq(q)),
 m.av?`<div class="ven av"><img src="${ARTE.chuleta}" alt=""><p><b>${lista(m.av.map(N))} te ha${m.av.length>1?"n":""} copiado.</b> Cambia la tuya para hundirle, o déjala igual.</p></div>`:"",
 m.cu?`<div class="ven av"><img src="${ARTE.chuleta}" alt=""><p><b>${N(m.cu[0])} ha puesto «${esc(q.ti==="gente"?pj(m.cu[1]).n:m.cu[1])}».</b> Y ya sabe que le has copiado.</p></div>`:"",
 ok&&!edita?`<button class="posit puesto" data-a="cambia"><p>${esc(q.ti==="gente"?pj(mia).n:mia)}</p><small>Toca el pósit para cambiarla</small></button>`
 :q.ti==="gente"?`<div class="posit ancho"><p class="ay">Toca a quien sea:</p>${caras(vivos().map(p=>p.id),mia,"digo")}</div>`
 :`<form class="posit" data-f="resp"><textarea id="resp" rows="2" maxlength="60" enterkeyhint="send" autocomplete="off" autocapitalize="sentences" placeholder="${q.ti==="num"||q.ti==="año"?"Pon un número":"Tu respuesta"}" aria-label="Tu respuesta" ${q.ti==="num"||q.ti==="año"?'inputmode="text"':""}></textarea>${bt("Pegar en la nevera","pega","","ama")}</form>`,
 c&&P.x.chu&&!pj(yo).chu&&!ok?S.chu===P.t?caj(copia.length?`<p>¿A quién copias? Se va a enterar.</p>${caras(copia,"","copia")}`:`<p class="c">Todavía no ha contestado nadie.</p>`):`<button class="txt chu" data-a="chuleta"><img src="${ARTE.chuleta}" alt="">Sacar la chuleta</button>`:"",
 `<div class="pegaos ${P.pl.length>5?"mas":""}">${vivos().map(p=>`<span class="${p.ok?"si":""}" data-id="${p.id}">${cara(p.id)}</span>`).join("")}</div>`]},

directo(){const h=hecho();const ya=pj(yo).ok||h.d!=null;return["cas","horno",cab("El casino del horno",reloj()),ya?nota(P.q.t,etiq(P.q),"peq"):invita(),ya?"":nota(P.q.t,etiq(P.q),"peq"),ya?(h.d?.[0]?jugado(`${pun(h.d[1])} a que ${N(h.d[0])} va a la sartén`,h.d[1],P.cu[h.d[0]]):"")+espera()+grande(h.d?.[0]?"feliz":"pena",h.d?.[0]?"cr_hecho":"Otra vez será. La puerta del horno, siempre abierta."):caj(`<h3 class="c">¿Quién va a ir a la sartén?</h3>${tapete()}<div class="caras cuo ${filas(otros())}">${otros().map(id=>`<button data-a="directo:${id}" class="ft">${cara(id)}${rot(pj(id).n)}<em>×${pun(P.cu[id])}</em>${S.mon?`<small>${mas(gana(S.mon,P.cu[id]))}</small>`:""}</button>`).join("")}</div>`),ya?"":pie(txt("No me la juego","directo:"))]},

abre(){const R=P.rows,pz=P.pz,paso=1.15,fin=R.length*paso+.9,m=pv(),tx=t=>P.q.ti==="gente"?pj(t).n:t,n=P.sa.length;
 return["","dentro",cab(pz?"A la pizarra":P.rev?"Ronda al revés":"¿Qué habéis puesto?"),ventana(),nota(P.q.t,etiq(P.q),"peq"),m.ch?`<div class="ven yo"><p>Esta era la pregunta de los demás. <b>Ve pensando qué dices.</b></p></div>`:"",
 ...baldas(R).map(({k,n:pt,l})=>[balda(pt,l.map((r,x)=>taper(r.ok,k+x,r.t?esc(tx(r.t)):"En blanco",largo2(tx(r.t||"")),r.ids.map(id=>`<span>${cara(id)}<b>${N(id)}</b></span>`),.7+(k+x)*paso,(r.va?`<small>La dais por buena</small>`:"")+(!r.ok&&valen()&&r.t?(l=>l.length?`<button class="val" data-a="valida:${l.join()}" aria-pressed="${S.va.includes(l[0])}">Dar por buena${P.va[l[0]]?` ${P.va[l[0]]}/${hacenFalta(l[0])}`:""}</button>`:"")(r.ids.filter(id=>id!==yo)):"")))),{d:.5+k*paso,c:"balda"}]),
 P.sol?[`<div class="sol"><small>La buena era</small><p>${esc(P.sol)}</p></div>`,{d:fin}]:"",dichoV("ab_")?[abuela("ceja",dichoV("ab_")),{d:fin+.4}]:"",
 sig(pz||P.rev?"Seguir":n>1||n&&P.ven?"¡A la sartén!":"Seguir",fin+.3)]},

/* Solo si lleva la partida un móvil con una versión de antes de la 1.23, que los freía de uno en uno */
sarten(){const id=P.ord[P.i],r=P.rows.find(x=>x.ids.includes(id)),t=r?.t||"",yoS=id===yo;return["fri","sarten",cab(yoS?"¡A la sartén!":`${N(id)}, a la sartén`,reloj()),ventana(),
 `<div class="fuego"><div class="bur grita">${t?`«${esc(P.q.ti==="gente"?pj(t).n:t)}»`:"No ha puesto nada"}</div><button class="vira" data-a="sig" aria-label="Sacar de la sartén">${filete(id,nivel(pj(id).pts),"salta")}</button></div>`,
 caj(`<p class="q">${esc(P.q.t)}</p><p><b>${yoS?"Defiende tu respuesta en voz alta para que no te voten.":`${N(id)} la defiende en voz alta.`}</b>${yoS?"":" Luego votáis la más mierda, que pierde 1 punto."}${P.ord.length>1?` ${P.i+1} de ${P.ord.length}.`:""}</p>`),[pista("Toca el filete para sacarlo"),{d:4}]]},

vota(){const h=hecho(),ya=pj(yo).ok||h.v,mio=S.voto||h.v?.[0]||"",n=conSar()?P.sa.length:0,uno=n===1,yoS=n>0&&P.sa.includes(yo),fijo=uno||P.ven&&ya;
 const frito=(i,k)=>{const r=P.rows.find(x=>x.ids.includes(i)),t=r?.t?P.q.ti==="gente"?pj(r.t).n:r.t:"En blanco";return`<button class="frito ${mio===i?"si":""}" style="--i:${k}" data-a="voto:${i}" aria-pressed="${mio===i}" ${i===yo||fijo?"disabled":""}><span class="bur ${largo2(t)}">${esc(t)}</span><span class="vira">${filete(i,nivel(pj(i).pts),"salta")}</span><b>${i===yo?"Tú":N(i)}</b>${mio===i?"<u>Tu voto</u>":""}</button>`};
 return["fri",n?"sarten":"mesa",cab(yoS?"¡A la sartén!":n?"A la sartén":"A votar",reloj()),ventana(),
 n?`<div class="fuego junta ${talla(n)} ${P.ven?"cho":""}">${P.sa.map(frito).join("")}</div>`:abuela("ceja",frase("espera")),
 n?caj(`<p class="q">${esc(P.q.t)}</p><p><b>${uno?`${yoS?"Has fallado solo tú":"Solo pringa "+N(P.sa[0])}: empanao directo.`:mio?`Has votado a ${N(mio)}.`:yoS?"Defiende la tuya en voz alta.":"Que se defiendan en voz alta."}</b>${uno?"":mio?P.ven?"":" Puedes cambiarlo hasta que estén todos.":" Toca el filete de la más mierda: pierde 1 punto."}</p>`):"",
 !ya&&P.ven?`<div class="caj acu"><h3><img src="${ARTE.chopped}" alt="">¿Hueles a chopped?</h3><p>Si le pilláis entre la mayoría, 1 punto para cada uno. Si no era, lo perdéis.</p>${caras(otros(),S.ac,"acuso")}</div>`:"",
 ya?espera():P.ven?pie(bt("Votar","vota",n>1&&!S.voto?"disabled":"")):""]},

apuesta(){const y=P.pz===yo,h=hecho();const ya=pj(yo).ok||h.ap!=null;return["cas","horno",cab(y?"Apuestan por ti":"El casino del horno",reloj()),y||ya?"":invita(),`<div class="sale con"><div class="piz mini2"><div><small>${escrito(NIV[P.q.n])}</small><h3>${escrito(P.q.as)}</h3></div></div>${filete(P.pz,nivel(pj(P.pz).pts))}</div>`,`<div class="sale"><p class="c">${y?"Te toca salir. Los demás se están jugando sus puntos a si la fallas.":`Sale <b>${N(P.pz)}</b>. ¿Se la sabe?${P.est?.[1]?`<small>Lleva ${plural2(P.est[0],"fallo","fallos")} en ${plural2(P.est[1],"pregunta","preguntas")}.</small>`:""}`}</p></div>`,
 y?espera(vivos().filter(p=>p.id!==P.pz))+grande("ok","cr_mira"):ya?(h.ap?jugado(`${pun(h.ap[1])} a que ${h.ap[0]?"acierta":"falla"}`,h.ap[1],P.cu[h.ap[0]]):"")+espera(vivos().filter(p=>p.id!==P.pz))+grande("feliz","cr_hecho"):caj(tapete()),y||ya?"":pie(`<div class="dos">${[1,0].map(k=>bt(`${k?"Acierta":"Falla"} <b>×${pun(P.cu[k])}</b><small>${S.mon?`ganas ${pun(gana(S.mon,P.cu[k]))}`:"pon fichas antes"}</small>`,"apuesto:"+k,"",k?"ver cu":"cu")).join("")}</div>`,`<p class="c som">Hay que jugársela. Quien no apuesta pierde 1.</p>`)]},
/* La ruleta: se arrastran las fichas al tapete, o se toca, y se da a listo. El tapete entero a la vista */
ruleta(){const h=hecho(),p=pj(yo),ya=p.ok||h.ru,cero=p.pts<=0,l=fs(),t=techo(p),n=sumaR(l),q=vivos().filter(x=>x.pts>0),f={...P.fic};if(ya&&h.ru)f[yo]=h.ru;
 if(cero||ya)return["cas rlt","horno",cab(P.x.ruln>1?`Tirada ${P.tir} de ${P.x.ruln}`:"La ruleta",reloj()),crupier(cero?"pena":"feliz",cero?"cr_cero":"cr_hecho"),pano(ajenas(f),false),`${ya&&h.ru?caj(`<p class="c">Te juegas ${ptos(sumaR(h.ru))}<br>${h.ru.map(([a,n])=>`<b class="nb">${pun(n)}</b> ${aS(a)}`).join(" · ")}</p>`):""}${espera(q)}`];
 return["cas rlt","horno",cab(P.x.ruln>1?`Tirada ${P.tir} de ${P.x.ruln}`:"La ruleta",reloj()),n?n>=4?crupier("feliz","cr_todo"):crupier("ok",n<1?"cr_poco":"cr_ficha",l.length):crupier("ok",P.tir>1?"cr_hola":"cr_como"),pano(enTapete(l,S.nue),true),
 `<div class="cajon"><button class="deh" data-a="${l.length?"deshaz":"repite2"}" ${l.length||S.ulR&&legalR(S.ulR,p)?"":"disabled"} aria-label="${l.length?"Quitar la última ficha":"Poner lo mismo que antes"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="${l.length?"M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 12":"M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"}"/></svg><small>${l.length?"Deshacer":"Igual"}</small></button>${FICHAS.map(f=>`<button class="fi f${f*10}" data-f="${f}" aria-pressed="${(S.fsel||.5)===f}" aria-label="Ficha de ${pun(f)}. Arrástrala al tapete" ${n>=t?"disabled":""}><b>${pun(f)}</b></button>`).join("")}${bt(n?`Listo<small>${pun(n)} de ${pun(t)}</small>`:`Pon fichas<small>tienes ${pun(p.pts)}</small>`,"tira",n?"":"disabled","ver cu")}</div>`]},
gira(){const y=P.rr.find(x=>x.de===yo),d=TIRO.ve,k=P.num,g=y?.g>0;return["cas gir","horno",cab(P.x.ruln>1?`Tirada ${P.tir} de ${P.x.ruln}`:"La ruleta"),
 ruletaH(k,"",`<b class="sale2 ${colorR(k)}">${k}</b>`),
 y?`<div class="mias" style="--dd:${d}s">${y.l.map(([a,n])=>`<span class="${SITIO[a][0].includes(k)?"si":"no"}">${corS(a)} <b>${pun(n)}</b></span>`).join("")}</div>`:"",
 [crupier(y?g?"feliz":"pena":"ok",y?g?"cr_gana":"cr_pierde":canta(k)),{d:d+.9}],
 [caj(`<h3 class="c canta">${canta(k)}</h3><ul class="pagas ${P.rr.length>7?"dob":""}">${P.rr.map(x=>`<li>${cara(x.de)}<span><b>${N(x.de)}</b>${x.b.length?x.b.map(([a])=>`${corS(a)} <em>×${pagaR(a)}</em>`).join(", "):x.c?"1 al rojo, de la zanahoria":`${pun(x.n)} en juego`}</span><u class="${x.g>0?"":"me"}">${x.g?mas(x.g):"0"}</u></li>`).join("")}</ul>`),{d:d+1.1}],toca("Toca para seguir",d+1.6)]},
otra(){const h=hecho(),ya=pj(yo).ok||h.ot!=null,q=P.x.ruln-P.tir,z=!P.tir;return["cas",z?"dentro":"horno",cab(z?"¿Ruleta?":"¿Otra tirada?",reloj()),caj(`<p class="c">${z?"Alguien va por la mitad de los puntos y el casino puede abrir. Si sale que sí, jugáis todos.":q>1?`Quedan ${q} tiradas como mucho.`:"Sería la última."} Hace falta que diga que sí el <b>${P.x.rulp} %</b>.</p>${P.tapa?"":`<p class="c">Tienes ${ptos(pj(yo).pts)}.</p>`}`),(ya?espera():"")+grande("ok",z?"cr_abre":"cr_otra"),ya?"":pie(`<div class="dos">${bt(z?"Sí, vamos":"Otra","otra:1","","ver")}${bt(z?"Hoy no":"Yo me planto","otra:0")}</div>`)]},
recuento(){const x=P.vot;return["cas",P.tir?"horno":"dentro",cab("El recuento"),`<div class="caj vot"><h3 class="c">${x.s} de ${x.n} ${x.s===1?"quiere":"quieren"} ${P.tir?"otra":"ruleta"}</h3><div class="barra" style="--q:${x.q}%;--m:${P.x.rulp}%"><i class="${x.ok?"":"me"}"></i><u></u><b>${x.q} %</b></div><p class="c">Hacía falta el ${P.x.rulp} %.</p></div>`,[grande(x.ok?"feliz":"pena",x.ok?"cr_si":"cr_no"),{d:1.4}],toca("Toca para seguir",2.3)]},
pizarra(){const y=P.pz===yo;return["","aula",cab(y?"Te toca":`${N(P.pz)} en la pizarra`,reloj()),`<div class="piz"><div><small>${etiq(P.q)}</small><p class="${largo(P.q.t)}">${escrito(P.q.t)}</p></div></div>`,
 y?`<form class="posit" data-f="resp"><textarea id="resp" rows="2" maxlength="60" enterkeyhint="send" autocomplete="off" placeholder="Tu respuesta" aria-label="Tu respuesta"></textarea>${bt("Escribirla","pega","","ama")}</form>`:abuela("ceja","Y vosotros, calladitos."),y?"":`<div class="sale">${filete(P.pz,nivel(pj(P.pz).pts),"salta")}</div>`]},

res(){const l=[],e=P.emp||[],b=P.bo[yo],solo=e.length===1,g=P.gan||{};let d=.3;const pon=(h,c="")=>{l.push([h,{d,c}]);d+=.7};
 if(P.caz)pon(`<div class="caz">${filete(P.caz.id,nivel(pj(P.caz.id).pts))}<img src="${ARTE.chopped}" alt=""><h3>¡${N(P.caz.id)} era el chopped!</h3><p>Su pregunta era «${esc(P.caz.cq)}». 1 punto para ${lista(P.caz.de.map(N))}.</p></div>`);
 if(P.mal)pon(caj(`<p><b>${N(P.mal.id)} no era el chopped.</b> ${P.mal.de.length>1?"Pierden":"Pierde"} 1 punto ${lista(P.mal.de.map(N))}.</p>`));
 if(P.pz){const f=e.length;pon(`<div class="emp">${filete(P.pz,nivel(pj(P.pz).pts),f?"cae":"salta")}<h3>${f?`${N(P.pz)} ha fallado`:`${N(P.pz)} se la sabía`}</h3></div>`);pon(pagas())}
 else if(P.rev)pon(P.sa.length?`<div class="emp"><h3>El montón, a cero</h3><p>${lista(P.sa.map(N))} no se ${P.sa.length>1?"llevan":"lleva"} nada.</p></div>`:`<div class="emp"><h3>Nadie ha coincidido</h3><p>Puntúa todo el mundo.</p></div>`);
 else if(e.length)pon(`<div class="emp"><div class="fls">${e.map(i=>filete(i,nivel(pj(i).pts),"cae")).join("")}</div><h3>${solo?`${N(e[0])}, empanao de la ronda`:conSar()?`Empate de empanaos: ${lista(e.map(N))}`:`Se empanan ${lista(e.map(N))}`}</h3></div>`);
 else pon(`<div class="emp"><h3>Hoy no se empana nadie</h3></div>`);
 if(!P.pz&&P.rdir.length)pon(pagas());
 for(const i of P.rotos)pon(`<div class="rota">${papel(P.bo[i],`A ${N(i)} se le cae la compra`)}<p>Pierde ${ptos(P.bo[i].v)}.</p></div>`);
 const k=P.caz?"caz":P.mal?"mal":P.rotos.length?"roto":P.rev?"rev":e.length>1?"varios":e.length?"uno":"bien";
 l.push([abuela(P.caz||P.mal||P.rotos.length?"furia":e.length?"risa":"ok",dichoV("ab_")||frase(k),solo?N(e[0]):""),{d}]);
 return["","mesa",cab(`Ronda ${P.r}`,P.tapa?"Platos tapados":`Hasta ${P.x.tope} puntos`),...l,[platos([...P.pl].sort((a,b)=>P.tapa?a.c-b.c:b.pts-a.pts).map(p=>p.id)),{d:d+.3}],toca("Toca para seguir",d+.4)]},

cuela(){const c=P.re,y=c.id===yo;return["","mesa",cab("Se la ha colado",reloj()),`<div class="caz">${filete(c.id,nivel(pj(c.id).pts))}<img src="${ARTE.chopped}" alt=""><h3>${N(c.id)} era el chopped</h3><p>En la ronda ${c.r} le salió «${esc(c.cq)}» en vez de «${esc(c.q)}».</p></div>`,[abuela("furia",dichoV("ab_")||frase("cuela")),{d:.8}],
 y?[caj(`<h3>¿A quién le quitas ${ptos(P.da.n)}?</h3>${caras(otros(),"","endosa")}`),{d:1}]:[`<p class="c som">${N(c.id)} elige a quién le quita ${ptos(P.da.n)}.</p>`,{d:1}]]},
regalo(){const l=Object.entries(P.qu||{});return["","mesa",cab("Al bolsillo"),`<div class="emp"><div class="fls">${filete(P.da.de,nivel(pj(P.da.de).pts),"salta")}</div><h3>${N(P.da.de)} se lleva ${ptos(P.da.n)}</h3><p>Se los quita a ${lista(l.map(([i])=>N(i)))}.</p></div>`,P.cb?"":platos([...P.pl].sort((a,b)=>P.tapa?a.c-b.c:b.pts-a.pts).map(p=>p.id)),toca("Toca para seguir",.8)]},
acaba(){const b=P.banca||[];return["","mesa",cab(b.length?"¡La banca salta!":"¡A comer!"),b.length?`<div class="banca"><img src="${ARTE.za_feliz}" alt=""><div><h3>${lista(b.map(N))} ${b.length>1?"llegan":"llega"} a la meta en la ruleta</h3><p>Con el ${P.num}, y a lo grande.</p></div></div>`:abuela("ok",dichoV("ab_")||frase("acaba")),`<div class="platos tap">${P.pl.map(p=>`<div class="plt"><span class="plato"><img class="alu" src="${ARTE.papelplata}" alt=""></span>${rot(p.n)}</div>`).join("")}</div>`,caj(`<p>${Object.values(P.bo).some(b=>!b.roto)?"Primero se cobran las listas de la compra que quedan. Todavía puede cambiar todo.":"Vamos a destapar los platos."}</p>`),toca("Toca los platos para destaparlos",.8)]},
cobro(){const{de,n}=P.da,b=P.bo[de],y=de===yo,s=Object.values(S.da).reduce((a,x)=>a+x,0);return["","mesa",cab(y?"Tu lista":`La lista de ${N(de)}`,reloj()),papel({...b,roto:0},`La compra de ${N(de)}`),
 [`<div class="sello ${P.gana?"si":""}">${P.gana?"¡Cobra!":"¡Al suelo!"}</div>`,{d:1.2}],
 P.gana?y?[caj(`<h3>Llévate ${ptos(n)}</h3><p>Toca a quién se los quitas. Quedan ${n-s}.</p><div class="caras ${filas(otros())}">${otros().map(i=>`<button class="ft ${S.da[i]?"si":""}" data-a="doy:${i}">${cara(i)}${rot(pj(i).n)}${S.da[i]?`<u>−${S.da[i]}</u>`:""}</button>`).join("")}</div>${s?txt("Empezar otra vez","nodoy"):""}`),{d:1.7}]:[`<p class="c som">${N(de)} elige a quién le quita ${ptos(n)}.</p>`,{d:1.7}]:[caj(`<p class="c">${y?"Pierdes":`${N(de)} pierde`} ${ptos(n)}.</p>`),{d:1.7}],P.gana?"":toca("Toca para seguir",1.9)]},

final(){const l=P.ordf,n=l.length,mx=pj(l[n-1]).pts,mn=pj(l[0]).pts,ulti=i=>pj(i).pts===mn,u=l.filter(i=>pj(i).pts===mx),r=l.filter(i=>pj(i).pts<mx),pa=1.3,tu=r.length*pa+2.6;const fr=!conSar()&&r.length;return["fin",fr?"sarten":"mesa",cab(fr?"¡A dorarse!":"Los platos"),
 ...(fr?[`<div class="fuego junta dora ${talla(r.length)}">${r.map((i,k)=>`<span class="frito ${ulti(i)?"ulti":""}" style="--i:${k};--t:${.8+k*pa}s"><span class="vira">${filete(i,ulti(i)?5:Math.min(4,Math.max(1,nivel(pj(i).pts))),"salta")}</span><b>${N(i)}</b><em>${pun(pj(i).pts)}</em></span>`).join("")}</div>`,[`<div class="emp"><h3>${lista(l.filter(ulti).map(N))}, ${l.filter(ulti).length>1?"los empanaos":"el empanao"} de la noche</h3></div>`,{d:r.length*pa+.7}]]:r.map((i,k)=>[`<div class="puesto ${ulti(i)?"ulti":""}">${`<span class="plato">${filete(i,ulti(i)?5:Math.min(4,nivel(pj(i).pts)))}<img class="alu pela" src="${ARTE.papelplata}" alt=""></span>`}<div><b>${N(i)}</b><p>${ulti(i)?"El empanao de la noche":["Casi a la plancha","Vuelta y vuelta","Rebozado fino","Crujiente","Bien de pan rallado"][Math.min(4,nivel(pj(i).pts))]}</p></div><i>${pun(pj(i).pts)}</i></div>`,{d:.6+k*pa,c:"desta"}])),
 [`<div class="rey"><i class="rayos"></i>${u.map(i=>`<div><img class="cor" src="${ARTE.corona}" alt="">${filete(i,0,"gordo")}</div>`).join("")}<h2>${lista(u.map(N))}</h2><p>${u.length>1?"Ganan":"Gana"} con ${ptos(mx)}, a la plancha y sin una miga</p></div>`,{d:tu,c:"corona"}],
 [abuela(r.length?"risa":"ok",frase(r.length?"final":"empate"),r.length?N(l[0]):""),{d:tu+1}],toca(cole()?"Toca para ver las notas":"Toca para ver las almas gemelas",tu+1.4)]},

notas(){const l=[yo,...otros()].filter(i=>P.pl.some(p=>p.id===i)),li=Object.entries(P.bo),al=P.alm||[];return["","mesa",cab(cole()?"Boletín de notas":"Almas gemelas"),
 ...(cole()?l.map(i=>boletin(i)):[al.length&&al[0][2]?caj(`<div class="alm">${filete(al[0][0],3)}<i class="cora"></i>${filete(al[0][1],3)}</div><h3 class="c">${N(al[0][0])} y ${N(al[0][1])}</h3><p class="c">${plural2(al[0][2],"respuesta igual","respuestas iguales")}. ${ALMA.mucho[P.t%3]}</p>`):caj(`<p class="c">No habéis coincidido en nada. ¿Seguro que os conocéis?</p>`),
  caj(`<h3>Con quién coincides más</h3><ul class="par">${l.map(i=>{const m=al.filter(x=>x.includes(i))[0],o=m&&(m[0]===i?m[1]:m[0]);return`<li><b>${N(i)}</b><span>${m&&m[2]?`con ${N(o)}, ${plural2(m[2],"vez","veces")}`:ALMA.poco[pj(i).c%3]}</span></li>`}).join("")}</ul>`)]),
 li.length?caj(`<h3>El pique: quién apostó contra quién</h3>${li.map(([i,b])=>`<div class="piq"><b>${N(i)}</b> <small>${b.ok?b.cer?"cerró y cobró la mitad":"cobró":"se le cayó"}</small><ul>${b.l.map((x,k)=>renglon(x,b.es[k])).join("")}</ul></div>`).join("")}`):"",
 P.burr?.length?caj(`<h3>Lo que se ha dicho esta noche</h3>${P.burr.slice(-10).map(b=>`<div class="bur2"><p>«${esc(b.t)}»</p><small>${N(b.id)}, a «${esc(b.q)}»</small></div>`).join("")}`):"",
 host?pie(bt("Otra partida","revancha"),txt("Cerrar la cocina","cancela")):pie(txt("Salir","salirme"))]}};
function boletin(i){const b=P.bol[i]||[],s=b.reduce((a,x)=>a+x[2],0),t=b.reduce((a,x)=>a+x[3],0),m=t?s/t*10:0,c=pj(i).c,x=(l,k)=>l[(k*7+c*3+P.t)%l.length],g=m<3?0:m<5?1:m<7?2:m<9?3:4;
 return`<div class="bol"><header>${cara(i)}<div><small>IES La Fritanga</small><h3>${N(i)}</h3></div><b class="med ${m<5?"sus":""}">${(m>=10?"10":m.toFixed(1).replace(".",","))}</b></header><table>${b.map(([a,n],k)=>`<tr><th>${a}</th><td class="${n<5?"sus":""}">${n}</td><td>${x(NOTA[n<3?0:n<5?1:n<7?2:n<9?3:4],k)}</td></tr>`).join("")}</table><p class="tut"><small>El tutor</small>${x(TUTOR[g],2).replaceAll("{n}",N(i))}</p></div>`}
V.fuera=()=>["","cocina",cab(echado==="adios"?"Cocina cerrada":"Fuera de la cocina"),caj(`<p>${echado==="adios"?`${esc(P.pl[0]?.n||"Quien la creó")} ha cancelado la partida.`:"Te han sacado de la partida."}</p>`),pie(bt("Volver al inicio","salir"))];

/* Lo que se pregunta al volver atrás con una partida abierta */
const salida=()=>{const juega=!["sala","notas"].includes(P.f);return host?`<h3>${juega?"¿Qué hacemos con la partida?":"¿Cancelas la partida?"}</h3><p>${juega?"Si volvéis a la sala, seguís todos dentro y se empieza de cero. Si la cancelas, se cierra para todos.":"Se cierra para todos."}</p>${juega?bt("Volver a la sala","alasala","","azu"):""}${bt("Cancelar la partida","cancela")}${bt(juega?"Seguir jugando":"Quedarme","quedo","","ama")}`
 :`<h3>¿Te sales de la partida?</h3><p>${juega?"Los demás siguen sin ti. ":""}Si te arrepientes, vuelve a entrar con el mismo QR.</p>${bt("Salirme","salirme")}${bt(juega?"Seguir jugando":"Quedarme","quedo","","ama")}`};
