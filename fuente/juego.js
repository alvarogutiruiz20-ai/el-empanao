/* ══ Pintar, tocar y sonar ══ */
/* Todo se mide en rem: 39 de ancho, y se encoge un poco en móviles bajitos. Con el teclado abierto no cambia. */
let RM=10;function mide(){const w=Math.min(innerWidth>=600?innerWidth*.86:innerWidth,innerWidth>=600?700:460),h=innerHeight,e=document.activeElement;Fx.mide();if(mide.w===w&&e&&/INPUT|TEXTAREA/.test(e.tagName))return;mide.w=w;RM=Math.max(7.6,Math.min(w/39,h/72));document.documentElement.style.fontSize=RM+"px"}
let trozos=[],clave="",ultT=0;
function pinta(){if(!v)return;const k0=vivo()?P.f+P.t:v;if(ultT!==k0){ultT=k0;S.voto=S.ac=S.ru="";S.mon=0;S.ulR=MIO.a?.ru||S.ulR;S.fs=null;S.da={};S.va=[];S.edita=false;S.chu=false;if(!P||P.f!=="sala")S.nota=false}
 const[c,fondo,...b]=(echado?V.fuera:V[v])(),a=$("#app"),nueva=k0!==clave,foco=document.activeElement?.id,quito=nueva&&/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"");
 const vi=nueva?traslado(fondo):0;if(nueva){vocea();APP?.color?.(...v==="inicio"?["#66472c","#7d4521"]:["#7a4a22","#7a4a22"])}efectos();a.className=c;pasaA(fondo,vi);document.body.classList.toggle("mon",P?!cole():modo==="monton");
 if(nueva){if(arr)suelta(false);if(quito)document.activeElement.blur();funde(a);trozos=[];clave=k0;scrollTo(0,0);setTimeout(pulso,600)}
 b.forEach((x,i)=>{const[h,o={}]=Array.isArray(x)?x:[x];if(trozos[i]===h)return;let d=a.children[i];if(!d){d=document.createElement("div");d.className="t "+(o.c||"");const de=(o.d??i*.05)+Math.max(0,vi-.1)+"s";d.style.animationDelay=de;d.style.setProperty("--d",de);a.append(d)}else{d.style.setProperty("--d","0s");d.classList.add("ya")}
  const f=d.querySelector(".caras"),sx=f?.scrollLeft;d.innerHTML=h;trozos[i]=h;if(sx&&d.querySelector(".caras"))d.querySelector(".caras").scrollLeft=sx;
  for(const e of d.querySelectorAll("textarea,input[type=text]")){if(e.id==="nombre")e.value=gente[0].n;if(e.id==="resp"&&S.resp?.[0]===P.t)e.value=S.resp[1]}
  if(foco&&!nueva&&d.querySelector("#"+foco))$("#"+foco).focus()});
 const oj=$("#ojea");if(oj){const x=pv().cu?.[1];oj.textContent=x||"(todavía nada)";oj.classList.toggle("nada",!x)}
 while(a.children.length>b.length)a.lastChild.remove();trozos.length=b.length;estrena(nueva);
 const bo=vivo()&&P.bo[yo],bl=$("#lista");bl.hidden=!bo||P.f==="pizarra"&&P.pz===yo||["sala","lista","final","notas","cobro","ruleta","gira","otra","recuento"].includes(P.f);
 if(bo){const s=JSON.stringify([bo.es,bo.roto,bo.cer]),n=bo.es.filter(e=>e[0]>0).length;bl.querySelector("b").textContent=bo.roto?"×":`${n}/${bo.l.length}`;bl.classList.toggle("rota",!!bo.roto);if(pinta.bo&&pinta.bo!==s){bl.classList.remove("mira");void bl.offsetWidth;bl.classList.add("mira");if(n>(pinta.n||0))setTimeout(()=>Son.toca("tacha"),1700)}pinta.bo=s;pinta.n=n}
 const h=$("#hoja");h.hidden=!(S.nota&&bo);if(S.nota&&bo){const t=papel(bo)+(cerrable(bo)?P.f==="res"?bt(`Cerrar y cobrar ${pun(oferta(bo))} ya`,"cerrar","","ama"):`<p class="c som">Puedes cerrarla y cobrar ${pun(oferta(bo))} cuando salga el resultado de la ronda.</p>`:"");if(h.dataset.h!==t){h.dataset.h=t;h.innerHTML=`<div>${t}</div>`}}}

/* La pantalla de antes se queda un suspiro encima y se funde */
let fant=null;function funde(a){fant?.remove();fant=null;const y=scrollY;if(calma||!clave||!a.children.length||a.querySelector(".cal")){a.textContent="";return}
 const f=fant=document.createElement("div");f.className="fant "+a.className;f.setAttribute("aria-hidden","true");f.inert=true;f.style.top=-y+"px";f.append(...a.childNodes);for(const e of f.querySelectorAll("[id],[data-a],[data-id]")){e.removeAttribute("id");e.removeAttribute("data-a");e.removeAttribute("data-id")}
 a.after(f);f.animate([{opacity:1},{opacity:0}],{duration:190,easing:"ease-out",fill:"forwards"}).onfinish=()=>{f.remove();if(fant===f)fant=null}}
/* Lo que acaba de aparecer entra con gracia: el filete que cae en la encimera, quien ya ha pegado su respuesta… */
let vistos=new Set();
function estrena(nueva){const l=new Set();if(vivo()){if(P.f==="sala")for(const e of document.querySelectorAll(".crudos>div")){const k="s"+e.dataset.id;l.add(k);if(!vistos.has(k)){const r=nueva?l.size*90:0;mueve(e,[{transform:"translateY(-75vh) rotate(-40deg)"},{transform:"none",offset:.55,easing:"ease-out"},{transform:"scale(1.18,.72) translateY(1.4rem)",offset:.66},{transform:"translateY(-1.6rem) scale(.95,1.06)",offset:.82},{transform:"none"}],{duration:760,delay:r,fill:"backwards",easing:"ease-in"});setTimeout(()=>{Son.toca("plof");const b=e.getBoundingClientRect();Fx.harina(b.left+b.width/2,b.bottom-20,7)},r+430)}}
  for(const e of document.querySelectorAll(".pegaos .si,.plt.yo.listo")){const k=P.t+e.dataset.id;l.add(k);if(!vistos.has(k)&&!nueva)mueve(e,[{transform:"scale(1.7) rotate(-14deg)"},{transform:"scale(.86) rotate(4deg)",offset:.6},{transform:"none"}],360)}}
 for(const e of document.querySelectorAll(".med,.sello"))if(!e.ojo){e.ojo=1;ojo?ojo.observe(e):e.classList.add("pum")}
 vistos=l}
/* Las notas del boletín se estampan cuando llegas a verlas */
const ojo=window.IntersectionObserver&&new IntersectionObserver(l=>{for(const x of l)if(x.isIntersecting&&x.target.matches(".med")){ojo.unobserve(x.target);x.target.classList.add("pum");setTimeout(()=>{Son.toca("sello");vibra(30)},230)}},{threshold:.6});

/* ── Lo que suena y salta cuando la partida cambia ── */
let ya=null,tCartel=0,tm=[];const luego=(s,f)=>tm.push(setTimeout(f,s*1000));
function cartel(h,ms=2300){const c=$("#cartel");c.innerHTML=h;c.hidden=false;c.classList.remove("va");void c.offsetWidth;c.classList.add("va");clearTimeout(tCartel);tCartel=setTimeout(()=>{c.hidden=true},ms)}
function caeMigas(){for(const e of document.querySelectorAll(".fil.cae")){const b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;Fx.harina(x,y);luego(.32,()=>Fx.huevo(x,y));luego(.6,()=>Fx.migas(x,y))}}
/* Los puntos salen volando hasta el plato de cada uno */
const centro=e=>{const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]};
function vuelaPuntos(){const l=[...document.querySelectorAll(".plt>u")];l.forEach((u,i)=>luego(i*.16,()=>{const o=document.querySelector(".emp .fil,.caz .fil,.emp h3,.caj"),d=u.closest(".plt")?.querySelector(".plato");if(!o||!d)return;Fx.vuela(...centro(o),...centro(d),()=>{Son.toca("punto",i);mueve(d,[{transform:"scale(1.22,.86)"},{transform:"scale(.92,1.08)",offset:.5},{transform:"none"}],320)})}))}
const esperaPlatos=()=>{const e=document.querySelector(".platos")?.parentNode;return e?parseFloat(e.style.animationDelay)||0:0};
const FIRMA={P:"primaria",E:"eso",G:"colegas",B:"bachiller",mC:"colegas",mK:"picante",mB:"bar",mA:"andalucía"},firma=q=>FIRMA[q.n||"m"+q.pk];
let tE=0;function efectos(){clearTimeout(tE);if(vj){tE=setTimeout(efectos,viajando()*1000+30);return}const a=ya;if(!P||!dentro()||v!=="sala"&&!a){ya=null;return}ya={f:P.f,t:P.t,n:P.pl.length,on:P.pl.filter(p=>p.on).length,va:Object.values(P.va||{}).reduce((s,x)=>s+x,0),ok:P.pl.filter(p=>p.ok).length,av:pv().av?.length||0,cu:pv().cu?.[2]??-1,r:P.r,rot:Object.values(P.bo).filter(b=>b.roto).length};if(!a||v!=="sala")return;
 if(P.pl.length>a.n)Son.toca("timbre");else if(P.pl.length<a.n||ya.on<a.on)Son.toca("puerta");else if(ya.on>a.on)Son.toca("vale");
 if(P.t===a.t){if(ya.ok>a.ok)Son.toca({preg:"posit",lista:"imán",vota:"pincha",apuesta:"ficha",directo:"ficha",ruleta:"ficha",otra:"ficha"}[P.f]||"toca");if(ya.va>a.va)Son.toca("vale");if(ya.av>a.av){Son.toca("susurro");vibra([80,60,80]);chiva()}if(ya.cu!==a.cu)Son.toca(["susurro","papel","goma"][ya.cu]);return}
 tm.forEach(clearTimeout);tm=[];Fx.limpia();escondeV();const f=P.f;if(f==="otra"&&!P.tir||P.x.rul1&&!P.tir&&P.x.rul&&maximo()>=saleR()&&f==="res"||f==="res"&&cole()&&P.x.piz)calienta();
 if(f==="lista"){Son.toca("casino");setTimeout(adelanta,500)}if(a.f==="preg"&&P.pl.some(p=>p.on&&!p.ok)&&["abre","directo"].includes(f))Son.toca("horno");
 if(f==="preg"){Son.toca("papel");luego(.28,()=>Son.toca("imán"));if(!P.av&&!P.rev)luego(.55,()=>Son.toca(firma(P.q)));
  if(P.av){cartel(`<img src="${ARTE.chopped}" alt=""><h2>¡Ojo!</h2><p>En las próximas ${P.ven} rondas hay chopped.</p>`,2900);Son.toca("aviso");vibra([200,100,200])}
  else if(P.rev){cartel(`<h2>Ronda al revés</h2><p>Puntúa el raro. El montón se queda a cero.</p>`,2400);Son.toca("aviso")}
  if(pv().ch)luego(P.av?3:.4,()=>{Son.toca("chopped");vibra([60,60,60,60,200])})}
 if(["directo","apuesta","ruleta"].includes(f))luego(.1,()=>Son.toca("casino"));
 if(f==="apuesta")luego(.9,()=>{Son.toca("escribe",(NIV[P.q.n]+P.q.as).length*.045+.2);tizas()});
 if(f==="ruleta"&&P.tir===1&&calma){cartel(`<img src="${ARTE.za_feliz}" alt=""><h2>¡Al casino!</h2><p>Jugáis todos. Arrastra tus fichas al mantel.</p>`,2300);vibra([120,60,120,60,300])}
 if(f==="gira"){const se=P.t*3+P.tir,J=tiro(P.num,se),ve=TIRO.ve;luego(0,()=>{giraRueda(P.num,se);Son.toca("ruleta",J)});for(const t of J.golpes)luego(t,()=>vibra(18));luego(J.tq,()=>vibra(45));luego(ve,()=>{const y=P.rr.find(x=>x.de===yo);Son.toca(y?y.g>0?"premio":"rastrillo":"campana");if(y?.g>0){Fx.fiesta();vibra([80,40,80,40,200])}baja()});luego(ve+.8,baja);luego(ve+1.4,baja)}
 if(f==="recuento"){Son.toca("redoble",1.1);luego(1.4,()=>{Son.toca(P.vot.ok?"premio":"apaga")})}
 if(f==="pizarra"){Son.toca("goma");luego(.35,()=>{Son.toca("escribe",Math.min(3,P.q.t.length*.03+.2));tizas()})}
 if(f==="abre")enNevera(P.rows).forEach((r,i,R)=>luego(.75+i*1.15,()=>{Son.toca(r.ok?"taper":"moho",i);const e=document.querySelectorAll(".tup .cj")[i];if(e){mueve(e,r.ok?[{transform:"translateY(-3rem) rotate(-12deg)"},{transform:"scale(1.18,.8)",offset:.45},{transform:"none"}]:[0,1,2,3,4,5].map(k=>({transform:`rotate(${k%2?9:-9}deg) scale(${1.15-k*.03})`})).concat({transform:"none"}),520);if(r.ok)luego(.25,()=>Fx.chispa(...centro(e)))}if(i&&r.ok===false&&R[i-1].ok)gruñe("abuela",3)}));
 if(f==="abre"&&P.sol)luego(P.rows.length*1.15+.95,()=>Son.toca("bien"));
 if(f==="sarten"&&a.f==="sarten")Son.toca("sarten");if(f==="sarten"&&P.ord[P.i]===yo)vibra([200,80,200]);
 if(f==="vota"){if(P.sa.includes(yo))vibra([200,80,200]);if(!P.sa.length){Son.toca("pincha");luego(.12,()=>Son.toca("plato",1))}
  P.sa.slice(0,8).forEach((_,i)=>luego(.32+i*(P.sa.length>9?.08:P.sa.length>6?.11:.16),()=>{Son.toca("plof");const e=document.querySelectorAll(".junta .fil")[i];if(e)Fx.salta(...centro(e),1)}))}
 if(f==="res"){luego(.05,()=>luego(esperaPlatos()+.5,vuelaPuntos));let d=.3;if(P.caz){Son.toca("pillado");d+=.7}if(P.mal){Son.toca("roto");d+=.7}if((P.emp||[]).length)luego(d+.25,()=>{Son.toca("empana");caeMigas();if(P.emp.includes(yo))vibra(300)});else if(!P.caz&&!P.mal)luego(d,()=>Son.toca("bien"));
  luego(d+.9,()=>{const g=P.caz||P.mal||P.rotos.length?"furia":(P.emp||[]).length?"risa":"abuela";if(!P.vz?.length)gruñe(g,7);else if(g==="furia")luego(1.6,()=>Son.toca("chancla"))});if(P.rotos.length)luego(d+1.1,()=>Son.toca("roto"));if(P.rdir.some(x=>x.de===yo&&x.g>0))luego(d+1.3,()=>Son.toca("moneda"));if(P.tapa)luego(d+1.6,()=>Son.toca("aluminio"))}
 if(f==="cuela"){Son.toca("chopped");luego(.9,()=>P.vz?.length?0:gruñe("furia"))}
 if(f==="regalo"){luego(.3,()=>{Son.toca("empana");caeMigas()});luego(1.5,vuelaPuntos)}
 if(f==="acaba"&&P.banca?.length){cartel(`<img src="${ARTE.za_feliz}" alt=""><h2>¡La banca salta!</h2><p>${lista(P.banca.map(N))} ${P.banca.length>1?"llegan":"llega"} a la meta con el ${P.num}.</p>`,3600);Son.toca("premio");luego(.5,()=>Son.toca("premio"));luego(2.7,()=>Son.toca("charanga",1));for(const t of[0,1.3,2.6])luego(t,()=>Fx.fiesta());vibra([120,60,120,60,120,60,500])}else if(f==="acaba"){Son.toca("campana");luego(.8,()=>Son.toca("aluminio"))}
 if(f==="cobro"){Son.toca("redoble",1.15);luego(1.25,()=>{Son.toca("sello");vibra(80);mueve($("#app"),[{transform:"translate(.6rem,.5rem)"},{transform:"translate(-.5rem,-.3rem)"},{transform:"none"}],180)});luego(1.45,()=>Son.toca(P.gana?"moneda":"roto"))}
 if(f==="final"){const n=P.ordf.length,mx=Math.max(...P.pl.map(p=>p.pts)),r=P.ordf.filter(i=>pj(i).pts<mx).length,tu=r*1.3+2.6;for(let k=0;k<r;k++)luego(.6+k*1.3,()=>{if(!conSar()){Son.toca("vuelta");const e=document.querySelectorAll(".dora .fil")[k];if(e)for(let q=0;q<4;q++)Fx.salta(...centro(e),1);return}Son.toca("plato",k);luego(.42,()=>Son.toca("pela"));baja()});luego(tu-1.5,()=>{Son.toca("redoble",1.4);baja()});luego(tu,()=>{Son.toca("corona");luego(.55,()=>Son.toca("charanga",1));Fx.fiesta();luego(2.6,()=>Fx.fiesta());baja();vibra([200,80,200,80,500])});luego(tu+1,()=>baja());if(!P.vz?.length)luego(tu+3.7,()=>gruñe("risa"))}
 if(f==="notas")Son.toca("cartas");if(f==="sala")Son.toca("pasos")}
/* Polvo de tiza siguiendo lo que se escribe */
function tizas(){[...document.querySelectorAll(".piz .esc")].forEach(e=>{const k=+e.style.getPropertyValue("--k");luego(.1+k*.03,()=>{const b=e.getBoundingClientRect();Fx.polvo(b.right,b.bottom,4)})})}
/* ── Qué música toca ahora. En la partida suena solo en el móvil que la lleva; en los menús, en el de cada uno ── */
function sintonia(){if(yendo||echado)return null;if(v==="inicio"||v==="crear"||!P||host&&v!=="sala")return"cocina";if(!host)return v==="entrar"?"cocina":null;
 const s=(Date.now()-tPaso)/1000,r=(P.ordf?.length||1)-1;return{sala:"cocina",lista:s>2.6&&"lista",preg:s>(P.av?3:1.2)&&(P.ven?"espia":"pensar"),directo:s>.8&&"casino",ruleta:s>(P.tir>1?.8:3)&&"casino",otra:"casino",gira:s>7.5&&"casino",abre:s>1.2&&"nevera",sarten:"sarten",vota:P.sa?.length&&(l=>l.filter(p=>p.ok).length*2<l.length)(P.pl.filter(p=>vota1(p.id)))?"sarten":"vota",apuesta:s>1&&"casino",pizarra:s>.8&&"aula",res:s>4.5&&"mesa",regalo:s>2.5&&"mesa",cuela:s>3&&"mesa",acaba:s>1.5&&"nevera",final:s>r*1.3+6.2&&"fiesta",notas:"notas"}[P.f]||null}
let tPaso=0,tClave="";setInterval(()=>{const k=P?P.t+P.f:v;if(k!==tClave){tClave=k;tPaso=Date.now()}const q=relojFin&&P?.dur?Math.max(0,relojFin-Date.now())/1000:99;
 Mus.pon(sintonia(),P?.f==="sarten"&&P.dur?.72+.36*Math.min(1,q/P.dur):["preg","directo","apuesta","pizarra","vota","ruleta"].includes(P?.f)&&q<10?.62+q*.038:1)},60);
const baja=()=>setTimeout(()=>{const l=[...document.querySelectorAll("#app>.t")].filter(e=>+getComputedStyle(e).opacity>.03&&e.offsetHeight),e=l.at(-1);if(e){const b=e.getBoundingClientRect();if(b.bottom>innerHeight-10)scrollBy({top:b.bottom-innerHeight+20,behavior:calma?"auto":"smooth"})}},120);
let ultC=0,ultS=0,tReloj=Date.now(),tNada=0;
/* Al perder o recuperar internet se tira la conexión vieja, que si no tarda casi un minuto en darse cuenta */
addEventListener("offline",()=>net?.corta?.());addEventListener("online",()=>net?.corta?.());
setInterval(()=>{const e=$("#reloj"),q=relojFin?Math.max(0,relojFin-Date.now()):0,s=Math.ceil(q/1000);
 if(e){const x=relojFin?String(s):"";if(e.textContent!==x)e.textContent=x;e.style.setProperty("--q",P.dur?q/(P.dur*1000):0);e.classList.toggle("ya",s<=5&&q>0)}document.body.classList.toggle("prisa",!!e&&s<=5&&q>0&&vivo()&&["preg","directo","pizarra"].includes(P.f)&&!pj(yo).ok);
 if(relojFin&&s!==ultS&&vivo()){if(P.f==="preg"&&s<=5&&s>0&&!pj(yo).ok)Son.toca("pita",5-s);else if(s<=5&&s>0&&["pizarra","sarten","vota","directo","ruleta","apuesta"].includes(P.f))Son.toca("tic")}ultS=s;
 if(vivo()&&P.f==="preg"&&relojFin&&s!==ultC){ultC=s;if(!daTiempo(relojFin)&&document.querySelector("[data-a=chuleta],[data-a^=\"copia:\"]"))pinta()}
 destraba();sordo();const nada=net&&!net.on()&&(host||Date.now()-tCo>6000),p=!host&&P&&!echado&&v==="sala"&&Date.now()-visto>8000;
 /* Si quien lleva la partida se queda sin internet, el reloj se para: nadie pierde tiempo por eso */
 if(host&&H?.fin&&nada&&P.f!=="sala"){H.fin+=Date.now()-tReloj;relojFin=H.fin}tReloj=Date.now();if(!nada)tNada=0;else tNada||=Date.now();
 const t=!sec||v!=="sala"||yendo||echado?"":nada&&Date.now()-tNada>1500?host&&P.f!=="sala"?"Te has quedado sin internet. El reloj está parado hasta que vuelva.":"Sin conexión. Buscando señal…":!nada&&p?`${P.pl[0]?.n||"Quien lleva la partida"} se ha quedado sin conexión. En cuanto vuelva, seguimos.`:"";if($("#net").textContent!==t)$("#net").textContent=t;
 if(APP&&host&&P?.wifi&&P.f==="sala"&&v==="sala"&&ipV!==APP.ip())pinta()},200);

/* ── La foto: se elige, se encuadra con el dedo y se encoge a 240x240 antes de salir del móvil ── */
let enc=null;const pinza=(x,a,b)=>Math.max(a,Math.min(b,x));
function abreFoto(src){const i=new Image();i.onload=()=>{enc={i,z:1,x:0,y:-.12};$("#zoom").value=1;$("#encuadre").hidden=false;dibujaFoto()};i.onerror=()=>aviso("Esa foto no se puede abrir. Prueba con otra.");i.src=src}
function dibujaFoto(cv=$("#recorte"),n=480){const c=cv.getContext("2d"),{i,z}=enc,w=i.naturalWidth,h=i.naturalHeight,l=Math.min(w,h)/z,mx=(w-l)/2,my=(h-l)/2;enc.x=pinza(enc.x,-1,1);enc.y=pinza(enc.y,-1,1);cv.width=cv.height=n;c.drawImage(i,mx+enc.x*mx,my+enc.y*my,l,l,0,0,n,n)}
{const cv=$("#recorte");let p=null;cv.addEventListener("pointerdown",e=>{p=[e.clientX,e.clientY,enc.x,enc.y];cv.setPointerCapture(e.pointerId)});cv.addEventListener("pointermove",e=>{if(!p)return;const{i,z}=enc,l=Math.min(i.naturalWidth,i.naturalHeight)/z,k=l/cv.clientWidth,mx=(i.naturalWidth-l)/2,my=(i.naturalHeight-l)/2;if(mx)enc.x=p[2]-(e.clientX-p[0])*k/mx;if(my)enc.y=p[3]-(e.clientY-p[1])*k/my;dibujaFoto()});for(const n of["pointerup","pointercancel"])cv.addEventListener(n,()=>p=null)}
function guardaFoto(){const c=document.createElement("canvas");dibujaFoto(c,240);let q=.74,d;do{d=c.toDataURL("image/jpeg",q);q-=.1}while(d.length>26000&&q>.2);MIO.foto=d;MIO.fh=azar(4);MIO.env=0;guardaMio();miCara();$("#encuadre").hidden=true;enc=null;Son.toca("empana");const r=$(".foto .fil");pinta();if(r){Fx.harina(...centro($(".foto .fil")));luego(.35,()=>Fx.golpe(...centro($(".foto .fil")||document.body),16))}habla()}
function miCara(){$("#micara").textContent=MIO.foto?`.f_mia,.f_${yo}{background-image:url(${MIO.foto})!important}`:"";recalienta("mia");recalienta(yo)}
window.fotoApp=d=>{if(/^data:image\/jpeg;base64,/.test(d))abreFoto(d)};
let tA=0,tA2=0;function aviso(t){const e=$("#aviso");Son.toca("eh");mueve(e,[{transform:"translateX(-1.2rem)"},{transform:"translateX(1rem)"},{transform:"translateX(-.6rem)"},{transform:"none"}],260);e.textContent=t;e.hidden=false;clearTimeout(tA);tA=setTimeout(()=>e.hidden=true,3400)}

/* ── Entradas ── */
document.addEventListener("input",e=>{const t=e.target;if(t.matches("textarea,input[type=text]"))Son.toca("lapiz");if(t.id==="zoom"&&Date.now()-(tA2||0)>70){tA2=Date.now();Son.toca("tic")}if(t.id==="nombre")gente[0].n=limpia(t.value,14);if(t.id==="zoom"){enc.z=+t.value;dibujaFoto()}if(t.id==="resp"){S.resp=[P.t,t.value];chiva()}});
/* Si me están copiando, lo que voy escribiendo sale en directo */
let tChi=0;function chiva(){tChi||=setTimeout(()=>{tChi=0;const e=$("#resp");if(!e||P?.f!=="preg"||!pv().av)return;if(MIO.t!==P.t){MIO.t=P.t;MIO.a={}}if((MIO.a.w??"")!==e.value){MIO.a.w=e.value.slice(0,60);habla()}},220)}
let elige=null; /* se guarda la entrada para que no se pierda si la pantalla se repinta con la galería abierta */
document.addEventListener("click",e=>{const t=e.target;if(t.matches?.("[data-foto]"))(elige=t).onchange=()=>{if(!t.files[0])return;abreFoto(URL.createObjectURL(t.files[0]));t.value=""}},true);
document.addEventListener("submit",e=>{e.preventDefault();A.pega()});
document.addEventListener("keydown",e=>{if(e.target.id==="resp"&&e.key==="Enter"&&!e.shiftKey){e.preventDefault();A.pega()}});
const contesta=t=>{S.edita=false;S.chu=false;S.visto=vaV();S.resp=[P.t,t];quiero({r:[t,azar(3)]})};
const nombre=()=>{gente[0].n=limpia(gente[0].n,14);if(!gente[0].n){$("#nombre").focus();aviso("Pon tu nombre para entrar.");return false}disco.pon("gente",gente);rato.pon("gente",gente);return true};
let hs="";async function conecta(){hs=sec;net?.fin();await cargado;librerias();net=await red(sec,host,host?recibe:oye,()=>host?emite():habla());history.replaceState(history.state,"","#"+sec);despierta();habla();pinta()}
/* Mientras habla, Cuki da saltitos */
const gesto=s=>{if(calma)return;for(const e of document.querySelectorAll("#app .cru img,#app .banca img")){const n=Math.max(2,Math.round(s/.2));for(let i=0;i<n;i++)e.animate([{transform:"none"},{transform:`translateY(-${3+i%3*1.5}%) scale(.98,1.03) rotate(${i%2?2:-2}deg)`},{transform:"none"}],{duration:200,delay:i*200,composite:"add",easing:"ease-in-out"})}};
const voz=i=>Son.toca("quien",pj(i).c);let tD=0,tR=0;
/* Lo que dice el filete de la portada al tocarlo. Es lo único que se mueve ahí: la abuela friega de espaldas y Cuki no sale (lo pidió Álvaro) */
const TONTO=[["¿Eh?","eh"],["¿Qué día es hoy?","eh"],["<i>Buaaah…</i>","bostezo"],["¿Ya hemos empezado?","eh"],["Huele a mí.","huele"],["<i>¡Brrrp!</i>","eructo"],["¿Alguien ha dicho pan?","eh"],["Ah, que era una pregunta.","eh"],["Se me ha ido.","bostezo"]];
/* Con qué suena cada botón. Vacío: ya suena lo que pasa después */
const DEDO={ficha:"",directo:"",tira:"",otra:"",deshaz:"rastrillo",repite2:"",sinfichas:"",paso:"papel",nota:"",vota:"",doy:"",endosa:"",cancela:"",olvida:"",salirme:"",masc:"",mudo:"",fuera:"",quien:"",quien2:"",digo:"",copia:"",voto:"",acuso:"",reparto:"",apuntapron:"",compra:"",chuleta:"",apuesto:"",cerrar:"",guardafoto:"cámara",selfie:"cámara",atras:"atrás",quedo:"atrás",cierrafoto:"atrás",op:"rueda",desp:"papel",guarda:"imán",mus:"rueda",cuantas:"rueda",ex:"luz",crea:"gas",entra:"timbre",empieza:"sarten",sigue:"gas",tipo:"cartas",quitapron:"goma",extra:"cartas",como:"rueda",nodoy:"goma",cambia:"goma",valida:"vale",comparte:"cartas",sig:"plato",nueva:"gas",ve:"papel",sonido:"luz",revancha:"gas",nocompra:"goma",pega:"boli",sinesperar:"campana"};
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
const A={
ve(x){if(x==="reglas"){paso=0;abierto=""}v=x;pinta();scrollTo(0,0)},paso(d){const n=paso+ +d;if(n<0)return;if(n>=base().length+!!extras().length)return A.atras();paso=n;pinta();scrollTo(0,0)},desp(g){abierto=abierto===g?"":g;pinta();if(abierto)setTimeout(()=>{const e=$(".des.si");if(e)scrollTo({top:Math.max(0,scrollY+e.getBoundingClientRect().top-$("header").offsetHeight-10),behavior:calma?"auto":"smooth"})},30)},nueva(m){modo=m;v="crear";pinta()},
op(k,x){O[k]=+x;if(host)ajustes();pinta()},guarda(){disco.pon("o",O);pinta()},ex(k){O[k]=!O[k];if(k==="wifi")disco.pon("o",{...guardado(),wifi:O.wifi});if(host)ajustes();pinta()},
crea(){if(!nombre())return;sec=azar(8);host=true;mesaNueva(modo);ajustes();v="sala";rato.pon("en",sec);conecta()},
sigue(){const g=disco.lee("mesa");if(!g||g.P?.v!==REGLAS)return pinta();sec=g.sec;P=g.P;H=g.H;H.fotos={};host=true;if(P.r)O={...O,...P.x,tope:P.x.tope===metaDe(P.pl.length)?O.tope:P.x.tope};for(const p of P.pl){H.vis[p.id]=Date.now();p.h=""}if(H.fin)H.fin=Date.now()+(P.left||9000);ponReloj();gente[0].n||=P.pl.find(p=>p.id===yo)?.n||"";miCara();v="sala";return conecta()},
entra(){if(!nombre())return;v="sala";rato.pon("en",sec);habla();pinta()},
selfie(){APP.selfie()},cierrafoto(){$("#encuadre").hidden=true;enc=null},guardafoto(){guardaFoto()},ajuswifi(){APP.ajustes()},
async comparte(){const t="Entra a El Empanao: ";if(APP)return APP.comparte(t+enlace());try{if(navigator.share)await navigator.share({title:"El Empanao",text:"Entra a la partida",url:enlace()});else{await navigator.clipboard.writeText(enlace());aviso("Enlace copiado.")}}catch{}},
echa(i){const h=$("#salida");h.dataset.k="";h.innerHTML=`<div class="caj"><h3>¿Echar a ${N(i)}?</h3><p>No podrá volver a entrar en esta partida.</p>${bt("Echar","fuera:"+i)}${bt("Que se quede","quedo","","ama")}</div>`;h.hidden=false},
fuera(i){$("#salida").hidden=true;Son.toca("chancla");P.pl=P.pl.filter(p=>p.id!==i);P.fuera.push(i);cambio()},
sonido(){const h=$("#salida");if(!h.hidden&&h.dataset.k==="son")return A.quedo();h.dataset.k="son";h.innerHTML=`<div class="caj"><h3>Sonido</h3><div class="aj"><b>Música</b><div class="seg">${["Sin música","Flojita","Normal"].map((x,i)=>`<button data-a="mus:${i}" aria-pressed="${Mus.vol===i}">${x}</button>`).join("")}</div></div><button class="sw" role="switch" aria-checked="${!Son.mudo}" data-a="mudo"><span>Efectos<small>Todo lo que cruje, salpica y refunfuña.</small></span><i></i></button>${P&&!host?`<p>En la partida la música sale del móvil de ${esc(P.pl[0]?.n||"quien la lleva")}.</p>`:""}${bt("Listo","quedo","","ama")}</div>`;h.hidden=false},
repite(){$("#salida").dataset.k="";A.sonido()},mus(n){Mus.vol=+n;disco.pon("mus",+n);altavoz();A.repite()},mudo(){Son.mudo=!Son.mudo;disco.pon("mudo",Son.mudo);altavoz();if(!Son.mudo)Son.toca("vale");A.repite()},
/* El de la portada también tiene su vida */
masc(){const L=TONTO,e=$(".emp0"),d=$("#dicho");if(!e)return;const i=S.mk=((S.mk??-1)+1)%L.length,[t,s]=L[i],m=e.parentNode.getBoundingClientRect();clearTimeout(tD);Son.calla();
 d.innerHTML=t;d.hidden=false;const c=e.getBoundingClientRect(),x=c.left+c.width/2-m.left,w=d.offsetWidth,l=Math.max(0,Math.min(m.width-w,x-w/2));d.style.cssText=`text-align:center;text-wrap:balance;left:${l}px;top:${c.top-m.top-RM*1.2}px;--f:${Math.max(RM*2.4,Math.min(w-RM*2.4,x-l))}px`;
 mueve(d,[{transform:"translate(0,-80%) scale(.4)",opacity:0},{transform:"translate(0,-100%) scale(1)",opacity:1}],{duration:260,easing:"cubic-bezier(.3,1.7,.5,1)"});Son.toca(s);vibra(20);
 mueve(e,[{transform:"none"},{transform:"scale(1.09,.88)",offset:.2},{transform:"scale(.94,1.09) rotate(-5deg)",offset:.45},{transform:"scale(1.03,.97) rotate(4deg)",offset:.7},{transform:"none"}],520);{const[x,y]=centro(e);Fx.golpe(x,y,14)}
 tD=setTimeout(()=>{const d=$("#dicho");if(d)d.hidden=true},2300)},
empieza(){if(vivos().length>2){empieza();cambio()}},sinesperar(){if(P.f==="lista"){ronda();cambio()}},
vela(q){const e=[...document.querySelectorAll(".arma "+q)].pop();if(e)scrollBy({top:Math.max(0,e.getBoundingClientRect().bottom-innerHeight*.74),behavior:calma?"auto":"smooth"})},
tipo(k){S.k=k||"";const o=PRON[k];S.d=1;S.id2="";if(o?.n){S.n=o.n[2];/* se empieza por una que tenga gracia: la primera que pague el doble */if(!o.x)for(let n=o.n[0];n<=o.n[1];n+=o.n[3])if(precio([[k,S.id,n,1,""]])>=1.9){S.n=n;break}}pinta();A.vela(k?".asi,.cuan,.caras,.tipos":".tipos")},quien(i){if(i!=="*")voz(i);S.id=i;if(S.id2===i)S.id2="";if(!TIPOS().some(t=>t[0]===S.k)){S.k="";S.id2=""}pinta();A.vela(".asi,.tipos")},quien2(i){voz(i);S.id2=i;pinta();A.vela(".asi")},extra(x){S.id2=x;pinta();A.vela(".asi")},como(d){S.d=+d;pinta()},cuantas(n){const o=PRON[S.k].n;S.n=Math.max(o[0],Math.min(o[1],S.n+ +n*o[3]));pinta()},
apuntapron(){const x=armado();if(!x)return;if(S.l.some(y=>clave3(y)===clave3(x)))return aviso("Eso ya lo tienes apuntado. Quítalo para cambiarlo.");S.l=[...S.l,x];S.mon||=Math.min(1,techo(pj(yo)));S.id=S.id2=S.k="";S.nuevo=S.l.length-1;Son.toca("boli",.55);pinta();S.nuevo=-1;scrollTo({top:0,behavior:calma?"auto":"smooth"})},
quitapron(i){S.l=S.l.filter((_,k)=>k!=i);pinta()},compra(){Son.toca("posit");quiero({bo:S.l,bm:S.mon});S.l=[]},nocompra(){S.l=[];quiero({bo:[]})},
nota(){S.nota=!S.nota;Son.toca("papel");pinta()},cerrar(){Son.toca("moneda");quiero({cer:1});S.nota=false;pinta()},
pega(){const e=$("#resp"),t=limpia(e?.value,60);if(!t){e?.focus();return aviso("Pon algo, aunque sea una burrada.")}contesta(t)},digo(i){voz(i);contesta(i)},cambia(){S.edita=P.t;S.resp=[P.t,P.q.ti==="gente"?"":hecho().r?.[0]||""];pinta()},
chuleta(){S.chu=P.t;Son.toca("susurro");pinta()},copia(i){voz(i);S.chu=false;quiero({ch:i})},
ficha(n){S.mon=+n?r1(Math.min(techo(pj(yo)),(S.mon||0)+ +n)):0;Son.toca(+n?"ficha":"rastrillo",S.mon);pinta();mueve($(+n?".monto":".fis"),[{transform:"scale(1.12,.9)"},{transform:"none"}],180)},
directo(i=""){if(i&&!S.mon)return A.sinfichas();if(i)Son.toca("fichas");quiero({d:i?[i,S.mon]:0})},apuesto(x){if(!S.mon)return A.sinfichas();Son.toca("fichas");quiero({ap:[+x,S.mon]})},
sinfichas(){aviso("Toca primero las fichas que te juegas.");mueve($(".fis"),[{transform:"scale(1.08)"},{transform:"none"}],260)},
deshaz(){S.fs=fs().slice(0,-1);apuntaF()},repite2(){S.fs=S.ulR.map(x=>[...x]);Son.toca("fichas");apuntaF()},tira(){const l=junta(fs());if(!l.length)return;Son.toca("fichas");quiero({ru:l})},otra(x){Son.toca(+x?"fichas":"rastrillo");quiero({ot:+x})},
valida(i){const l=i.split(",");S.va=S.va.includes(l[0])?S.va.filter(x=>!l.includes(x)):[...S.va,...l];quiero({va:S.va})},
voto(i){if(!P.ven){Son.toca("pincha");S.voto=i;quiero({v:[i,""]})}else{S.voto=i;Son.toca("pincha");pinta()}mueve($(".frito.si .vira"),[{transform:"translateX(1.2rem) rotate(1.5deg)"},{transform:"translateX(-.7rem)"},{transform:"none"}],240)},acuso(i){S.ac=S.ac===i?"":i;if(S.ac)Son.toca("huele");pinta()},vota(){Son.toca("posit");quiero({v:[S.voto,S.ac]})},
endosa(i){Son.toca("chancla");quiero({da:{[i]:P.da.n}})},doy(i){const su=()=>r1(Object.values(S.da).reduce((a,x)=>a+x,0)),n=P.da.n,s=su();if(s>=n)return;S.da={...S.da,[i]:r1((S.da[i]||0)+Math.min(trozo(n),r1(n-s)))};Son.toca("punto",Object.keys(S.da).length);if(su()===n){const t=P.t;clearTimeout(tR);tR=setTimeout(()=>{if(P?.t===t&&su()===n)A.reparto()},1300)}pinta()},nodoy(){clearTimeout(tR);S.da={};pinta()},reparto(){Son.toca("chancla");quiero({da:S.da})},
/* Un toque antes de que salga todo no cuenta (si no, se quedaría guardado y saltaría después) */
sig(){if(Date.now()-tPaso<(P.f==="sarten"?1:Math.max(1,S.sd||0))*1000)return;quiero({sig:1})},revancha(){P.pl=P.pl.filter(p=>p.on);limpiaPartida();escena("sala");cambio()},
/* Atrás: cierra lo que esté abierto encima, vuelve a la pantalla de antes o pregunta. Da false si ya no hay más atrás */
atras(){const h=$("#salida");if(yendo)return true;if(!$("#encuadre").hidden)return A.cierrafoto(),true;if(!h.hidden)return A.quedo(),true;if(S.nota)return A.nota(),true;
 if(v==="inicio")return false;if(v==="crear")return A.ve("inicio"),true;if(v==="ajustes"||v==="reglas")return A.ve(P?"sala":"inicio"),true;
 if(v==="entrar"||!P||echado||!sec)return A.salir(),true;
 if(S.chu===P.t){S.chu=false;pinta();return true}if(S.edita===P.t){S.edita=false;pinta();return true}
 h.dataset.k="";h.innerHTML=`<div class="caj">${salida()}</div>`;h.hidden=false;h.querySelector(".bt.ama").focus({preventScroll:true});return true},
quedo(){$("#salida").hidden=true},alasala(){A.quedo();S.l=[];A.revancha()},
/* Avisa a los demás varias veces, por si se pierde alguno, y se va */
async cancela(){if(yendo)return;yendo=true;Son.calla();Mus.calla(.15);Son.toca("apaga");const h=$("#salida");h.innerHTML=`<div class="caj"><p class="c">Cerrando la cocina…</p></div>`;h.hidden=false;for(let i=0;i<20&&!net?.on();i++)await pausa(150);P.adios=1;for(let i=0;i<4;i++){P.k=Math.max(Date.now(),P.k+1);net?.di(P);await pausa(170)}A.salir()},
async olvida(){await A.sigue();A.cancela()},
async salirme(){if(yendo)return;yendo=true;Mus.calla(.15);Son.toca("puerta");for(let i=0;i<3&&sec;i++){kU=Math.max(Date.now(),kU+1);net?.di({id:yo,k:kU,adios:1});await pausa(140)}A.salir()},
salir(){yendo=true;net?.fin();net=null;if(host)disco.pon("mesa",null);rato.pon("en",null);sec="";location.replace(location.pathname)}};
const altavoz=()=>{const b=$("#mudo");b.classList.toggle("no",Son.mudo&&!Mus.vol)};
document.addEventListener("pointerdown",()=>Son.abre(),true);document.addEventListener("touchend",()=>Son.abre(),true);
document.addEventListener("click",e=>{Son.abre();const b=e.target.closest("[data-a]");if(!b){if(e.target.closest("#hoja"))A.nota();else if(e.target.closest("#salida,#encuadre")){if(e.target.id==="salida"&&!yendo)A.quedo()}else if(v==="reglas"&&paso<base().length){const d=e.clientX<innerWidth*.25?-1:1;if(d>0||paso){Son.toca("papel");A.paso(d)}}else if(v!=="reglas"&&tocable()){Son.toca(P.f==="acaba"?"pela":"plato");A.sig()}return}if(b.disabled||b.type==="submit"&&b.form)return;if(!entera&&!/^(masc|sonido)$/.test(b.dataset.a)){b.classList.add("cargando");cargado.then(()=>{b.classList.remove("cargando");if(b.isConnected)b.click()});return}const[f,...x]=b.dataset.a.split(":");const y=x[0]==="1"||b.getAttribute("aria-checked")==="false",s=f in DEDO?DEDO[f]:"toca";if(s)Son.toca(s,y);A[f](...x)});
/* La cabecera y el botón de abajo siempre a mano: cuando hay más pantalla por arriba o por abajo se les pone fondo */
function bordes(){const e=$("#app"),q=e.offsetTop+e.offsetHeight-innerHeight-scrollY;document.body.classList.toggle("bajado",scrollY>6);document.body.classList.toggle("queda",q>8)}
addEventListener("scroll",bordes,{passive:true});addEventListener("resize",bordes);window.ResizeObserver&&new ResizeObserver(bordes).observe($("#app"));
/* En las pantallas de solo mirar se sigue tocando en cualquier sitio, cuando ya ha salido todo */
const tocable=()=>vivo()&&$("#hoja").hidden&&(["res","regalo","acaba","final","gira","recuento"].includes(P.f)||P.f==="cobro"&&!P.gana)&&Date.now()-tPaso>Math.max(1,S.sd||0)*1000;
/* Tocar cualquier filete: se queja y suelta migas */
document.addEventListener("click",e=>{const f=e.target.closest(".fil");if(!f||e.target.closest("button,label"))return;const[x,y]=centro(f);Son.toca("plof");Fx.golpe(x,y,8);mueve(f,[{scale:"1"},{scale:"1.14 .84"},{scale:".93 1.1"},{scale:"1"}],360)});
addEventListener("resize",mide);Son.mudo=disco.lee("mudo",false);Mus.vol=disco.lee("mus",Son.mudo?0:2);altavoz();miCara();
{const h=location.hash.slice(1);if(/^[0-9a-f]{16}$/.test(h)){const g=disco.lee("mesa");if(g?.sec===h&&g.P?.v===REGLAS)A.sigue();else{sec=h;v=rato.lee("en")===h&&gente[0].n?"sala":"entrar";conecta()}}}
mide();pinta();S.titulo=1;
/* La app enseña la portada mientras se abre, en el mismo sitio donde quedó la última vez: se le dice dónde está y que ya puede quitarla */
document.body.classList.add("lista");if(APP?.lista)requestAnimationFrame(()=>requestAnimationFrame(()=>{const r=$(".cocip img")?.getBoundingClientRect();APP.lista(r?[r.left,r.top,r.width].map(x=>x.toFixed(1)).join():"")}));
if(!entera)cargado.then(()=>{if(faltaba){trozos=[];pinta()}});
addEventListener("hashchange",()=>{if(location.hash.slice(1)!==hs)location.reload()});
/* El botón de atrás del móvil: en la app lo manda Android; en el navegador se deja una entrada de más en el historial y se recoge al volver */
window.atras=()=>A.atras();
if(!APP){const arma=()=>{if(history.state!=="em"&&!yendo)history.pushState("em","",location.pathname+location.search+(hs?"#"+hs:""))};document.addEventListener("click",arma,true);
 addEventListener("popstate",()=>{if(history.state==="em")return;if(A.atras())arma();else history.back()})}
/* Todo lo que se pueda dejar hecho se hace en la portada, de trocito en trocito y solo cuando el móvil está libre, para que ninguna pantalla se pare la primera vez que se abre */
const DIB={},cueceD=async k=>{if(DIB[k])return;const i=DIB[k]=new Image();i.src=await trae(k);await i.decode().catch(()=>{})},cuelga=async k=>{await cueceD(k);telon(k)},rato1=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:1200}):setTimeout(f,50);
/* L1, en cuanto se abre: lo primero la conexión, que es lo único que para el móvil un momento (ahí no se nota, la portada se mueve sola), y luego lo de «Cómo se juega» y el sonido. L2, ya en la sala, esperando a la gente: lo de la partida. Todo a la vez en la portada llenaba la memoria de los móviles y se quedaban parados al cambiar de pantalla */
{const L1=[traeLibrerias,...Array.from({length:4},()=>()=>Son.prepara()),()=>cuelga("dentro"),...["tr0","tm1","tr1","tm2","limon"].map(k=>()=>cueceD(k)),()=>cuelga("sarten"),...[["ejc",1],["ejm",2],["ejc",2],["ejl",0],["ejr",2],["ejc",5]].map(([i,n])=>()=>hornea(i,n)),...["fresa","pizarra","horno","aula"].map(k=>()=>trae(k).then(()=>telon(k)))],
 L2=["tr2","tr3","tr4","tm0","tm3","tm4","chopped","chuleta","papelplata","corona","za_ok","za_feliz","za_pena","ab_ceja","ab_risa","ab_furia","ru_cuenco","ru_plato","ru_luz","ru_punta","ru_bola"].map(k=>()=>cueceD(k));
 let toque=0;addEventListener("pointerdown",()=>{toque=Date.now()},true);
 const va=async()=>{const L=L1.length?L1:v==="sala"?L2:null;if(L&&!L.length)return;if(!L||fant||Date.now()-toque<1100)return setTimeout(va,L?250:900);try{await L.shift()()}catch(e){console.error(e)}setTimeout(()=>rato1(va),40)};cargado.then(()=>setTimeout(()=>rato1(va),150))}
/* Si dos pantallas seguidas van a tirones de verdad, se quitan los adornos que no paran */
let nLento=0,mirando=0;function pulso(){if(mirando||calma||document.hidden||document.body.classList.contains("flojo"))return;mirando=1;const l=[];let u=0;const g=n=>{if(u)l.push(n-u);u=n;if(l.length<40)return requestAnimationFrame(g);mirando=0;l.sort((a,b)=>a-b);if(document.hidden||l[24]<27)nLento=0;else if(++nLento>1)document.body.classList.add("flojo")};requestAnimationFrame(g)}
if(LOCAL)window.prueba={P:()=>P,H:()=>H,O,Son,Mus,Fx,acierta,mismo,numero,LCOLE,LMON,estado,precio,premio,cambio,pinta,yo,llama:(f)=>eval(f)};
