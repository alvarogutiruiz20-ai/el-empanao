/* ══ Las voces de Cuki y de la abuela ══
   Quien lleva la partida decide en cada escena qué se dice, en qué segundo y en qué móvil: P.vz = [[frase, de quién es el móvil, segundo]…].
   Así habla solo uno, y siempre el de quien le toca. Cada móvil cuenta si puede sonar (su); si el que toca no puede, habla otro */
const DICHO={ab_llega:"¡Está caliente la cabrona!",ab_tiesos1:"Cómo chupa la jodía, ¿eh?",ab_tiesos2:"¡Otra vez os ha dejado tiesos la perra!",ab_comer:"¡A comer, que se enfría!",ab_zapa:"¡Como te dé con la zapatilla!",ab_empanao1:"¡Ay, hijo mío, qué empanao estás!",ab_empanao2:"¡Otro empanao! ¡Si es que no sabéis ni mear!",ab_cruz:"Madre mía, qué cruz tengo con vosotros.",ab_listos:"Mira qué listos los cabrones. Hoy no se empana nadie.",ab_caz:"¡Ya decía yo que aquí olía a chopped, hijo de puta!",ab_ciega:"Os la han metido doblada y ni os habéis enterao.",hola:"Buenas noches. Soy Cuki. Esta noche llevo yo la mesa."};
const sonable=()=>+(!Son.mudo&&!document.hidden&&Son.x?.state==="running");
const dichoV=(...l)=>{const x=P?.vz?.find(x=>l.some(k=>x[0].startsWith(k)));return x?DICHO[x[0]]:""};
/* Lo reparte quien lleva la partida, al cambiar de escena. de: la escena de antes; tir: si venía de la ruleta */
function reparteVoz(de,tir){const f=P.f,l=[],T=H.vt??={},su=id=>id&&H.su?.[id]&&P.pl.some(p=>p.id===id&&p.on),
  gira1=(k,n)=>{T[k]=(T[k]??-1)+1;return T[k]%n},cada=(k,n)=>gira1("c_"+k,n)===0,
  otro=()=>{const q=P.pl.filter(p=>su(p.id));return q.length?q[gira1("r",q.length)].id:""},
  pon=(k,s,id)=>{const v=VOZ[k]?[k]:Object.keys(VOZ).filter(x=>x.replace(/\d$/,"")===k);if(!v.length)return;const c=v[gira1(k,v.length)],u=l.at(-1);l.push([c,su(id)?id:otro(),r1(Math.max(s,u?u[2]+VDUR[u[0]]+.6:0))])};
 const saluda=s=>{if(H.hola)return false;H.hola=1;pon("hola",s);return true};
 if(tir&&["gira","otra","recuento"].includes(de)&&!["gira","otra","recuento","ruleta"].includes(f)&&!(f==="acaba"&&P.banca?.length))pon("adios",.4);
 if(f==="lista")saluda(1);else if(f==="directo")saluda(.6);
 else if(f==="apuesta"){if(!saluda(4))pon("entra",4)}
 else if(f==="ruleta"){if(P.tir>1)pon("entra2",.7);else{if(!saluda(4))pon("entra",4);pon("ab_llega",4,P.pl.reduce((a,b)=>b.pts>a.pts?b:a).id)}}
 else if(f==="gira"){const r=P.rr;pon("bola",.7,r.reduce((a,b)=>b.n>a.n?b:a,r[0])?.de);if(r[0]?.g>0)pon("gana",8.8,r[0].de);else pon(cada("tiesos",2)?"ab_tiesos":"nadie",8.8,r.at(-1)?.de)}
 else if(f==="preg"){if(P.av)pon("ab_huele",1.5);if(P.dur>25&&P.r>1&&cada("frio",3))pon("ab_frio",P.dur-12)}
 else if(f==="abre"){if(P.rows?.length&&P.rows.every(r=>r.ok===false)&&cada("cruz",2))pon("ab_cruz",P.rows.length*1.15+1.3)}
 else if(f==="sarten"){if(!P.i&&cada("sarten",3))pon("ab_sarten",.7,P.ord[0])}
 else if(f==="vota"){if(cada("burrada",4))pon("ab_burrada",.9)}
 else if(f==="res"){const s=1.1+.7*((P.caz?1:0)+(P.mal?1:0)+(P.rotos?.length||0)+(P.pz?1:0)),e=P.emp||[];
  if(P.caz)pon("ab_caz",s,P.caz.id);else if(P.mal)pon("ab_zapa",s,P.mal.de[0]);else if(P.rotos?.length)pon("ab_zapa",s,P.rotos[0]);
  else if(e.length===1){if(cada("empanao",2))pon("ab_empanao",s,e[0])}else if(!e.length&&!P.rev&&cada("listos",2))pon("ab_listos",s)}
 else if(f==="cuela")pon("ab_ciega",1.1);
 else if(f==="acaba"){if(P.banca?.length)pon("banca",.9,P.banca[0]);else pon("ab_comer",1)}
 else if(f==="final"){const m=maximo();pon("ab_bien",P.ordf.filter(i=>pj(i).pts<m).length*1.3+6.3,P.pl.find(p=>p.pts===m).id)}
 P.vz=l;P.vr=otro()}
/* Cada móvil pone en hora lo suyo. Al cambiar de escena se calla lo que quede de la anterior */
let tVz=[],vzT=null,tF=0;function vocea(){tVz.forEach(clearTimeout);tVz=[];Son.calla();escondeV();const a=vzT;vzT=v==="sala"&&P&&dentro()?P.t:null;if(a===null||vzT===null||a===vzT||!P.vz)return;
 const van=(Date.now()-(host?H.t0:tF))/1000;for(const[k,id,s]of P.vz){if(van>s+.6)continue;tVz.push(setTimeout(()=>{if(id===yo)Son.toca("cuki",k);else if(host)Mus.agacha(VDUR[k]+.2);
  if(!k.startsWith("ab_"))gesto(VDUR[k]);else if(k==="ab_llega"||k.startsWith("ab_tiesos"))asoma(k==="ab_tiesos1"?"ceja":"risa",DICHO[k],VDUR[k])},Math.max(0,s-van)*1000))}}
/* Refunfuños y risas sin frase: también en un solo móvil */
const gruñe=(k,...a)=>{if((P?.vr||P?.pl[0]?.id)===yo)Son.toca(k,...a)};
/* La abuela asoma medio cuerpo en el hueco de Cuki: mientras habla, el bocadillo es suyo y no tapa nada más */
let tV=0;function escondeV(){clearTimeout(tV);const d=$("#vieja");document.body.classList.remove("conV");if(d.hidden)return;d.hidden=true;d.textContent=""}
function asoma(g,t,s){const c=document.querySelector("#app .cru:not(.gran)"),q=c?.querySelector("p");if(!q||!c.offsetHeight)return;const a=c.getBoundingClientRect(),b=q.getBoundingClientRect(),d=$("#vieja");
 d.style.cssText=`left:${b.left}px;top:${a.top-RM*.8}px;width:${a.right-b.left}px;height:${a.height+RM*.8}px`;d.innerHTML=`<p>${t}</p><div><img src="${AB(g)}" alt=""></div>`;d.hidden=false;document.body.classList.add("conV");
 if(!calma){d.querySelector("img").animate([{transform:"translateY(100%) rotate(10deg)"},{transform:"translateY(-6%) rotate(-4deg)",offset:.65},{transform:"none"}],{duration:420,easing:"ease-out"});d.querySelector("p").animate([{opacity:0,transform:"scale(.6)"},{opacity:0,transform:"scale(.6)",offset:.4},{opacity:1,transform:"scale(1.06)",offset:.8},{opacity:1,transform:"none"}],{duration:520,easing:"ease-out"});
  d.querySelector("div").animate(Array.from({length:Math.round(s/.18)},(_,i)=>({transform:`rotate(${i%2?2.5:-1.5}deg) translateY(${i%2?-3:0}%)`})).concat({transform:"none"}),{duration:s*1000,delay:380})}
 clearTimeout(tV);tV=setTimeout(escondeV,Math.max(2600,s*1000+900))}
