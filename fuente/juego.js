/* ══ Pintar, tocar y sonar ══ */
/* Todo se mide en rem: 39 de ancho, y se encoge un poco en móviles bajitos. Con el teclado abierto no cambia. */
let RM=10;function mide(){const w=Math.min(innerWidth,460),h=innerHeight,e=document.activeElement;Fx.mide();if(mide.w===w&&e&&/INPUT|TEXTAREA/.test(e.tagName))return;mide.w=w;RM=Math.max(7.6,Math.min(w/39,h/72));document.documentElement.style.fontSize=RM+"px"}
let trozos=[],clave="",ultT=0;
function pinta(){if(!v)return;const k0=vivo()?P.f+P.t:v;if(ultT!==k0){ultT=k0;S.voto=S.ac="";S.da={};S.va=[];S.edita=false;S.chu=false;if(!P||P.f!=="sala")S.nota=false}
 const[c,fondo,...b]=(echado?V.fuera:V[v])(),a=$("#app"),nueva=k0!==clave,foco=document.activeElement?.id,quito=nueva&&/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"");
 efectos();a.className=c;pasaA(fondo);document.body.classList.toggle("mon",P?!cole():modo==="monton");
 if(nueva){if(quito)document.activeElement.blur();a.textContent="";trozos=[];clave=k0;scrollTo(0,0)}
 b.forEach((x,i)=>{const[h,o={}]=Array.isArray(x)?x:[x];if(trozos[i]===h)return;let d=a.children[i];if(!d){d=document.createElement("div");d.className="t "+(o.c||"");d.style.animationDelay=(o.d??i*.05)+"s";a.append(d)}
  const f=d.querySelector(".caras"),sx=f?.scrollLeft;d.innerHTML=h;trozos[i]=h;if(sx&&d.querySelector(".caras"))d.querySelector(".caras").scrollLeft=sx;
  for(const e of d.querySelectorAll("textarea,input[type=text]")){if(e.id==="nombre")e.value=gente[0].n;if(e.id==="resp"&&S.resp?.[0]===P.t)e.value=S.resp[1]}
  if(foco&&!nueva&&d.querySelector("#"+foco))$("#"+foco).focus()});
 while(a.children.length>b.length)a.lastChild.remove();trozos.length=b.length;
 const bo=vivo()&&P.bo[yo],bl=$("#lista");bl.hidden=!bo||["sala","lista","final","notas","cobro"].includes(P.f);
 if(bo){const s=JSON.stringify([bo.es,bo.roto,bo.cer]),n=bo.es.filter(e=>e[0]>0).length;bl.querySelector("b").textContent=bo.roto?"×":`${n}/${bo.l.length}`;bl.classList.toggle("rota",!!bo.roto);if(pinta.bo&&pinta.bo!==s){bl.classList.remove("mira");void bl.offsetWidth;bl.classList.add("mira");if(n>(pinta.n||0))setTimeout(()=>Son.toca("tacha"),1700)}pinta.bo=s;pinta.n=n}
 const h=$("#hoja");h.hidden=!(S.nota&&bo);if(S.nota&&bo){const t=papel(bo)+(cerrable(bo)?P.f==="res"?bt(`Cerrar y cobrar ${bo.v>>1}`,"cerrar","","ama"):`<p class="c som">Podrás cerrarla cuando salga el resultado de la ronda.</p>`:"")+txt("Guardar","nota");if(h.dataset.h!==t){h.dataset.h=t;h.innerHTML=`<div>${t}</div>`}}}

/* ── Lo que suena y salta cuando la partida cambia ── */
let ya=null,tCartel=0,tm=[];const luego=(s,f)=>tm.push(setTimeout(f,s*1000));
function cartel(h,ms=2300){const c=$("#cartel");c.innerHTML=h;c.hidden=false;c.classList.remove("va");void c.offsetWidth;c.classList.add("va");clearTimeout(tCartel);tCartel=setTimeout(()=>{c.hidden=true},ms)}
function caeMigas(){for(const e of document.querySelectorAll(".fil.cae")){const b=e.getBoundingClientRect();Fx.migas(b.left+b.width/2,b.top+b.height/2)}}
function efectos(){const a=ya;if(!P||v!=="sala"&&!a){ya=null;return}ya={f:P.f,t:P.t,n:P.pl.length,ok:P.pl.filter(p=>p.ok).length,av:pv().av?.length||0,r:P.r,rot:Object.values(P.bo).filter(b=>b.roto).length};if(!a||v!=="sala")return;
 if(P.f==="sala"&&P.pl.length>a.n)Son.toca("plato",P.pl.length);
 if(P.t===a.t){if(ya.ok>a.ok&&(P.f==="preg"||P.f==="lista"))Son.toca("posit");if(ya.av>a.av){Son.toca("susurro");vibra([80,60,80])}return}
 tm.forEach(clearTimeout);tm=[];Fx.limpia();const f=P.f;
 if(f==="lista")Son.toca("guitarra");
 if(f==="preg"){if(a.f!=="dentro")Son.toca("papel");
  if(P.av){cartel(`<img src="${ARTE.chopped}" alt=""><h2>¡Ojo!</h2><p>En las próximas ${P.ven} rondas hay chopped.</p>`,2900);Son.toca("aviso");vibra([200,100,200])}
  else if(P.rev){cartel(`<h2>Ronda al revés</h2><p>Se salva el raro. Pringa el montón.</p>`,2400);Son.toca("aviso")}
  if(pv().ch)luego(P.av?3:.4,()=>{Son.toca("chopped");vibra([60,60,60,60,200])})}
 if(f==="directo")Son.toca("campana");
 if(f==="apuesta")Son.toca("campana");
 if(f==="abre")P.rows.forEach((r,i)=>luego(.75+i*1.15,()=>{Son.toca(r.ok?"taper":"moho",i);if(i&&r.ok===false&&P.rows[i-1].ok)Son.toca("abuela",3)}));
 if(f==="abre"&&P.sol)luego(P.rows.length*1.15+.95,()=>Son.toca("bien"));
 if(f==="sarten"&&a.f==="sarten")Son.toca("sarten");if(f==="sarten"&&P.ord[P.i]===yo)vibra([200,80,200]);
 if(f==="vota")Son.toca("papel");
 if(f==="res"){let d=.3;if(P.caz){Son.toca("pillado");d+=.7}if(P.mal){Son.toca("roto");d+=.7}if((P.emp||[]).length)luego(d+.25,()=>{Son.toca("empana");caeMigas();if(P.emp.includes(yo))vibra(300)});else if(!P.caz&&!P.mal)luego(d,()=>Son.toca("bien"));
  luego(d+.9,()=>Son.toca(P.caz||P.mal||P.rotos.length?"furia":(P.emp||[]).length?"risa":"abuela"));if(P.rotos.length)luego(d+1.1,()=>Son.toca("roto"));if(P.tapa)luego(d+1.6,()=>Son.toca("aluminio"))}
 if(f==="cuela"){Son.toca("chopped");luego(.9,()=>Son.toca("furia"))}
 if(f==="regalo")luego(.3,()=>{Son.toca("empana");caeMigas()});
 if(f==="acaba"){Son.toca("campana");luego(.8,()=>Son.toca("aluminio"))}
 if(f==="cobro"){Son.toca("redoble",1.15);luego(1.25,()=>Son.toca(P.gana?"moneda":"roto"))}
 if(f==="final"){const n=P.ordf.length,mx=Math.max(...P.pl.map(p=>p.pts)),r=P.ordf.filter(i=>pj(i).pts<mx).length,tu=r*1.3+2.6;for(let k=0;k<r;k++)luego(.6+k*1.3,()=>{Son.toca("aluminio");Son.toca("plato",k);baja()});luego(tu-1.5,()=>{Son.toca("redoble",1.4);baja()});luego(tu,()=>{Son.toca("charanga",2);Fx.fiesta();baja();vibra([200,80,200,80,500])});luego(tu+1,()=>{Son.toca("risa");baja()})}
 if(f==="notas")Son.toca("papel");if(f==="sala")Son.toca("pasos")}
const baja=()=>setTimeout(()=>{const l=[...document.querySelectorAll("#app>.t")].filter(e=>+getComputedStyle(e).opacity>.03&&e.offsetHeight),e=l.at(-1);if(e){const b=e.getBoundingClientRect();if(b.bottom>innerHeight-10)scrollBy({top:b.bottom-innerHeight+20,behavior:calma?"auto":"smooth"})}},120);
let ultS=0;setInterval(()=>{const e=$("#reloj"),q=relojFin?Math.max(0,relojFin-Date.now()):0,s=Math.ceil(q/1000);
 if(e){e.textContent=relojFin?s:"";e.style.setProperty("--q",P.dur?q/(P.dur*1000):0);e.classList.toggle("ya",s<=5&&q>0)}
 if(relojFin&&s!==ultS&&vivo()){if(P.f==="preg"&&s<=5&&s>0&&!pj(yo).ok)Son.toca("pita",5-s);else if(s<=5&&s>0&&["pizarra","sarten","directo"].includes(P.f))Son.toca("tic")}ultS=s;
 const p=!host&&P&&!echado&&v==="sala"&&Date.now()-visto>10000,t=!sec||v!=="sala"?"":net&&!net.on()?"Sin conexión. Buscando señal…":p?`Se ha perdido el móvil de ${P.pl[0]?.n||"quien lleva la partida"}. Que lo desbloquee y abra el juego.`:"";if($("#net").textContent!==t)$("#net").textContent=t;
 if(APP&&host&&P?.wifi&&P.f==="sala"&&v==="sala"&&ipV!==APP.ip())pinta()},200);

/* ── La foto: se elige, se encuadra con el dedo y se encoge a 240x240 antes de salir del móvil ── */
let enc=null;const pinza=(x,a,b)=>Math.max(a,Math.min(b,x));
function abreFoto(src){const i=new Image();i.onload=()=>{enc={i,z:1,x:0,y:-.12};$("#zoom").value=1;$("#encuadre").hidden=false;dibujaFoto()};i.onerror=()=>aviso("Esa foto no se puede abrir. Prueba con otra.");i.src=src}
function dibujaFoto(cv=$("#recorte"),n=480){const c=cv.getContext("2d"),{i,z}=enc,w=i.naturalWidth,h=i.naturalHeight,l=Math.min(w,h)/z,mx=(w-l)/2,my=(h-l)/2;enc.x=pinza(enc.x,-1,1);enc.y=pinza(enc.y,-1,1);cv.width=cv.height=n;c.drawImage(i,mx+enc.x*mx,my+enc.y*my,l,l,0,0,n,n)}
{const cv=$("#recorte");let p=null;cv.addEventListener("pointerdown",e=>{p=[e.clientX,e.clientY,enc.x,enc.y];cv.setPointerCapture(e.pointerId)});cv.addEventListener("pointermove",e=>{if(!p)return;const{i,z}=enc,l=Math.min(i.naturalWidth,i.naturalHeight)/z,k=l/cv.clientWidth,mx=(i.naturalWidth-l)/2,my=(i.naturalHeight-l)/2;if(mx)enc.x=p[2]-(e.clientX-p[0])*k/mx;if(my)enc.y=p[3]-(e.clientY-p[1])*k/my;dibujaFoto()});for(const n of["pointerup","pointercancel"])cv.addEventListener(n,()=>p=null)}
function guardaFoto(){const c=document.createElement("canvas");dibujaFoto(c,240);let q=.74,d;do{d=c.toDataURL("image/jpeg",q);q-=.1}while(d.length>26000&&q>.2);MIO.foto=d;MIO.fh=azar(4);MIO.env=0;guardaMio();miCara();$("#encuadre").hidden=true;enc=null;Son.toca("empana");pinta();habla()}
function miCara(){$("#micara").textContent=MIO.foto?`.f_mia,.f_${yo}{background-image:url(${MIO.foto})!important;filter:none!important}`:""}
window.fotoApp=d=>{if(/^data:image\/jpeg;base64,/.test(d))abreFoto(d)};
let tA=0;function aviso(t){const e=$("#aviso");e.textContent=t;e.hidden=false;clearTimeout(tA);tA=setTimeout(()=>e.hidden=true,3400)}

/* ── Entradas ── */
document.addEventListener("input",e=>{const t=e.target;if(t.id==="nombre")gente[0].n=limpia(t.value,14);if(t.id==="zoom"){enc.z=+t.value;dibujaFoto()}if(t.id==="resp")S.resp=[P.t,t.value]});
let elige=null; /* se guarda la entrada para que no se pierda si la pantalla se repinta con la galería abierta */
document.addEventListener("click",e=>{const t=e.target;if(t.matches?.("[data-foto]"))(elige=t).onchange=()=>{if(!t.files[0])return;abreFoto(URL.createObjectURL(t.files[0]));t.value=""}},true);
document.addEventListener("submit",e=>{e.preventDefault();A.pega()});
document.addEventListener("keydown",e=>{if(e.target.id==="resp"&&e.key==="Enter"&&!e.shiftKey){e.preventDefault();A.pega()}});
const contesta=t=>{S.edita=false;S.chu=false;S.visto=P.t+":"+(pv().av?.length||0);S.resp=null;quiero({r:[t,azar(3)]})};
const nombre=()=>{gente[0].n=limpia(gente[0].n,14);if(!gente[0].n){$("#nombre").focus();aviso("Pon tu nombre para entrar.");return false}disco.pon("gente",gente);rato.pon("gente",gente);return true};
let hs="";async function conecta(){hs=sec;net?.fin();net=await red(sec,host,host?recibe:oye,()=>host?emite():habla());history.replaceState(history.state,"","#"+sec);despierta();habla();pinta()}
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
const A={
ve(x){v=x;pinta();scrollTo(0,0)},nueva(m){modo=m;v="crear";pinta()},
op(k,x){O[k]=+x;disco.pon("o",O);if(host)ajustes();pinta()},ex(k){O[k]=!O[k];disco.pon("o",O);if(host)ajustes();pinta()},
crea(){if(!nombre())return;sec=azar(8);host=true;mesaNueva(modo);ajustes();v="sala";rato.pon("en",sec);conecta()},
sigue(){const g=disco.lee("mesa");if(!g)return pinta();sec=g.sec;P=g.P;H=g.H;H.fotos={};host=true;for(const p of P.pl){H.vis[p.id]=Date.now();p.h=""}if(H.fin)H.fin=Date.now()+(P.left||9000);ponReloj();gente[0].n||=P.pl.find(p=>p.id===yo)?.n||"";miCara();v="sala";return conecta()},
entra(){if(!nombre())return;v="sala";rato.pon("en",sec);habla();pinta()},
selfie(){APP.selfie()},cierrafoto(){$("#encuadre").hidden=true;enc=null},guardafoto(){guardaFoto()},ajuswifi(){APP.ajustes()},
async comparte(){const t="Entra a El Empanao: ";if(APP)return APP.comparte(t+enlace());try{if(navigator.share)await navigator.share({title:"El Empanao",text:"Entra a la partida",url:enlace()});else{await navigator.clipboard.writeText(enlace());aviso("Enlace copiado.")}}catch{}},
fuera(i){P.pl=P.pl.filter(p=>p.id!==i);P.fuera.push(i);cambio()},mudo(){Son.mudo=!Son.mudo;disco.pon("mudo",Son.mudo);altavoz()},
empieza(){if(vivos().length>2){empieza();cambio()}},sinesperar(){if(P.f==="lista"){ronda();cambio()}},
tipo(k){S.k=k;const n=TIPOS().find(x=>x[0]===k)[2];if(n&&!n.includes(S.n))S.n=n[0];if(!n)S.n=0;pinta()},quien(i){S.id=i;if(S.id2===i)S.id2="";pinta()},quien2(i){S.id2=i;pinta()},cuantas(n){S.n=+n;pinta()},
apuntapron(){const n=TIPOS().find(x=>x[0]===S.k)[2],x=[S.k,S.id,n?S.n:0,S.k==="mas"?S.id2:""];if(S.l.some(y=>y[0]===x[0]&&y[1]===x[1]&&y[3]===x[3]))return aviso("Eso ya lo tienes apuntado.");S.l=[...S.l,x];S.id=S.id2="";Son.toca("tacha");pinta()},
quitapron(i){S.l=S.l.filter((_,k)=>k!=i);pinta()},compra(){Son.toca("imán");quiero({bo:S.l});S.l=[]},nocompra(){S.l=[];quiero({bo:[]})},
nota(){S.nota=!S.nota;Son.toca("papel");pinta()},cerrar(){Son.toca("moneda");quiero({cer:1});S.nota=false;pinta()},
pega(){const e=$("#resp"),t=limpia(e?.value,60);if(!t){e?.focus();return aviso("Pon algo, aunque sea una burrada.")}contesta(t)},digo(i){contesta(i)},cambia(){S.edita=P.t;S.resp=[P.t,P.q.ti==="gente"?"":hecho().r?.[0]||""];pinta()},
chuleta(){S.chu=P.t;Son.toca("susurro");pinta()},copia(i){S.chu=false;quiero({ch:i})},
directo(i=""){if(i)Son.toca("moneda");quiero({d:i})},apuesto(x){if(x!=="2")Son.toca("moneda");quiero({ap:+x})},
valida(i){const l=i.split(",");S.va=S.va.includes(l[0])?S.va.filter(x=>!l.includes(x)):[...S.va,...l];quiero({va:S.va})},
voto(i){S.voto=i;pinta()},acuso(i){S.ac=S.ac===i?"":i;pinta()},vota(){Son.toca("posit");quiero({v:[S.voto,S.ac]})},
endosa(i){Son.toca("chancla");quiero({da:{[i]:1}})},doy(i){const s=Object.values(S.da).reduce((a,x)=>a+x,0);if(s>=P.da.n)return;S.da={...S.da,[i]:(S.da[i]||0)+1};Son.toca("chancla");pinta()},nodoy(){S.da={};pinta()},reparto(){quiero({da:S.da})},
sig(){quiero({sig:1})},revancha(){P.pl=P.pl.filter(p=>p.on);limpiaPartida();escena("sala");cambio()},
/* Atrás: cierra lo que esté abierto encima, vuelve a la pantalla de antes o pregunta. Da false si ya no hay más atrás */
atras(){const h=$("#salida");if(yendo)return true;if(!$("#encuadre").hidden)return A.cierrafoto(),true;if(!h.hidden)return A.quedo(),true;if(S.nota)return A.nota(),true;
 if(v==="inicio")return false;if(v==="crear")return A.ve("inicio"),true;if(v==="ajustes"||v==="reglas")return A.ve(P?"sala":"inicio"),true;
 if(v==="entrar"||!P||echado||!sec)return A.salir(),true;
 if(S.chu===P.t){S.chu=false;pinta();return true}if(S.edita===P.t){S.edita=false;pinta();return true}
 h.innerHTML=`<div class="caj">${salida()}</div>`;h.hidden=false;h.querySelector(".bt.ama").focus({preventScroll:true});return true},
quedo(){$("#salida").hidden=true},alasala(){A.quedo();S.l=[];A.revancha()},
/* Avisa a los demás varias veces, por si se pierde alguno, y se va */
async cancela(){if(yendo)return;yendo=true;const h=$("#salida");h.innerHTML=`<div class="caj"><p class="c">Cerrando la cocina…</p></div>`;h.hidden=false;for(let i=0;i<20&&!net?.on();i++)await pausa(150);P.adios=1;for(let i=0;i<4;i++){P.k=Math.max(Date.now(),P.k+1);net?.di(P);await pausa(170)}A.salir()},
async olvida(){await A.sigue();A.cancela()},
async salirme(){if(yendo)return;yendo=true;for(let i=0;i<3&&sec;i++){kU=Math.max(Date.now(),kU+1);net?.di({id:yo,k:kU,adios:1});await pausa(140)}A.salir()},
salir(){yendo=true;net?.fin();net=null;if(host)disco.pon("mesa",null);rato.pon("en",null);sec="";location.replace(location.pathname)}};
const altavoz=()=>{const b=$("#mudo");b.classList.toggle("no",Son.mudo);b.setAttribute("aria-label",Son.mudo?"Activar el sonido":"Quitar el sonido")};
document.addEventListener("pointerdown",()=>Son.abre(),true);document.addEventListener("touchend",()=>Son.abre(),true);
document.addEventListener("click",e=>{Son.abre();const b=e.target.closest("[data-a]");if(!b){if(e.target.id==="hoja")A.nota();if(e.target.id==="salida"&&!yendo)A.quedo();return}if(b.disabled||b.type==="submit"&&b.form)return;const[f,...x]=b.dataset.a.split(":");if(!["nota","vota","doy","endosa","cancela"].includes(f))Son.toca("toca");A[f](...x)});
addEventListener("resize",mide);Son.mudo=disco.lee("mudo",false);altavoz();miCara();
{const h=location.hash.slice(1);if(/^[0-9a-f]{16}$/.test(h)){if(disco.lee("mesa")?.sec===h)A.sigue();else{sec=h;v=rato.lee("en")===h&&gente[0].n?"sala":"entrar";conecta()}}}
mide();pinta();addEventListener("hashchange",()=>{if(location.hash.slice(1)!==hs)location.reload()});
/* El botón de atrás del móvil: en la app lo manda Android; en el navegador se deja una entrada de más en el historial y se recoge al volver */
window.atras=()=>A.atras();
if(!APP){const arma=()=>{if(history.state!=="em"&&!yendo)history.pushState("em","",location.pathname+location.search+(hs?"#"+hs:""))};document.addEventListener("click",arma,true);
 addEventListener("popstate",()=>{if(history.state==="em")return;if(A.atras())arma();else history.back()})}
if(LOCAL)window.prueba={P:()=>P,H:()=>H,O,Son,Fx,acierta,mismo,numero,LCOLE,LMON,estado,vale,cambio,pinta,yo,llama:(f)=>eval(f)};
