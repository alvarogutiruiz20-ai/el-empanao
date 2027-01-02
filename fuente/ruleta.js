/* ══ La ruleta que gira y el tapete donde se arrastran las fichas ══ */
/* El viaje de la bola, calculado hacia atrás desde el número que ha salido: con los mismos datos sale el mismo viaje en todos los móviles.
 Ángulos en radianes, 0 arriba y a favor del reloj. El plato gira a favor y la bola al revés. Radios: 1 es el borde de la madera (ver hornear/exprimidor.py) */
const TIRO={fin:8.4,ve:7.9},RB=.915,RQ=.689; /* cuándo se para el plato y cuándo se canta el número. RB: por dónde corre el garbanzo; RQ: dónde se queda, en el agujero, pegado al número */
function tiro(num,sem=1){let s=(sem*7919+num*104729)%233280;const az=()=>(s=(s*9301+49297)%233280)/233280,G=2*Math.PI/37,T=TIRO.fin,p=.9,w0=3.3,su=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
 const an=RUEDA.indexOf(num)*G,pl=t=>Math.PI-an-w0*T/(p+1)*Math.max(0,1-t/T)**(p+1); /* el número acaba delante */
 /* Botes: [dónde pega, contado en casillas desde la suya; radio; cuánto tarda en llegar el siguiente; altura] */
 const c0=6.5+(az()*4|0),B=[[c0,.76,.44+az()*.06,.15],[c0-4+(az()<.5?1:0),.735,.31,.085],[-.5,.712,.19,.04],[.42,.698,.12,.014],[0,RQ,0,0]];
 const t1=5.5+az()*.35,td=t1-1.2,xk=.56;let t=t1;const ct=B.map(b=>{const y=t;t+=b[2];return y}),tq=ct.at(-1),wb=2.6,w1=11.5,f1=pl(t1)+an+B[0][0]*G;
 const suelo=r=>r>.76?.02:r<.70?0:.02*(r-.70)/.06;
 function en(t){let f,r,h=0;
  if(t<t1){const u=t1-t;f=f1+wb*u+(w1-wb)*u**2.25/(2.25*t1**1.25);const x=(t-td)/(t1-td);r=RB+(t<td?.004*Math.sin(t*19)*su(t/td):0);if(x>0){r-=(RB-B[0][1])*x**1.8;const k=(x-xk)/.3;if(k>0&&k<1){const q=Math.sin(Math.PI*k);r+=.045*q;h=.07*q}}}
  else if(t<tq){let i=0;while(t>=ct[i+1])i++;const a=B[i],b=B[i+1],u=(t-ct[i])/a[2];f=pl(t)+an+(a[0]+(b[0]-a[0])*u)*G;h=a[3]*4*u*(1-u);r=a[1]+(b[1]-a[1])*u+h*.3}
  else{const u=t-tq;r=RQ;f=pl(t)+an+.16*G*Math.sin(u*26)*Math.exp(-u*7)}
  return{f,r,h,z:suelo(r)+h}}
 return{pl,en,td,t1,tq,golpes:[td+xk*(t1-td),...ct.slice(0,4)]}}
/* La cámara: siempre con la misma inclinación, la de los dibujos (43 grados, sin perspectiva), se acerca a ver los botes y se echa atrás al cantar el número. [segundo, tamaño, subida] */
const INC=43*Math.PI/180,CAM=[[0,.94,0],[3.6,1,0],[5.1,1.04,-1],[6.5,1.5,-22],[7.9,1.58,-24],[8.9,1,0]];
const camara=t=>{let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]))),k=u*u*(3-2*u);return[1,2].map(j=>a[j]+(b[j]-a[j])*k)};
const AMP=1.5; /* se dibuja más grande y se encoge, para que al acercarse no se vea borroso */
/* La punta son 24 dibujos, en 6 x 4, de sus 36 grados: cada gajo es igual que el de al lado */
const PUN=24,puntaT=a=>{const k=Math.floor(((a/(Math.PI/5)%1+1)%1)*PUN)%PUN;return`translate(${(-k%6*100/6).toFixed(3)}%,${-(k/6|0)*25}%)`};
const ruletaH=(num,c="",x="")=>`<div class="rul ${c}" ${num!=null?`data-num="${num}"`:""}><div class="cam"><i class="canto"></i><img class="cue" src="${ARTE.ru_cuenco}" alt=""><img class="pla" src="${ARTE.ru_plato}" alt=""><img class="luz" src="${ARTE.ru_luz}" alt=""><i class="diana"></i><i class="somb"></i><i class="pun"><img src="${ARTE.ru_punta}" alt=""></i>${[3,2,1].map(i=>`<img class="bolita es" style="--e:${i}" src="${ARTE.ru_bola}" alt="">`).join("")}<img class="bolita" src="${ARTE.ru_bola}" alt=""></div>${x}</div>`;
/* Todo va por transformaciones ya calculadas, que las mueve la gráfica: aunque el móvil esté ocupado no da tirones */
let girando=null;function giraRueda(num,sem,ya=0){girando=null;const R=document.querySelector(".rul[data-num]");if(!R)return null;const J=tiro(num,sem),c=R.querySelector(".cam"),W=c.offsetWidth/2,N=calma?0:ya,F=10,pasos=F*60,K={cam:[],pla:[],pun:[],bol:[],som:[],mia:[]},mi=document.querySelector(".mias"),
  /* Mientras gira hay sitio de sobra: la rueda baja a la mesa y al cantar el número sube para dejar ver quién gana */
  so=Math.max(0,Math.min(RM*24,innerHeight-(mi||R).getBoundingClientRect().bottom-RM*2.5)),ab=t=>{const u=Math.max(0,Math.min(1,(t-7.9)/1));return calma?0:1-u*u*(3-2*u)};
 let rod=0,fa,pa;for(let i=calma?pasos:0;i<=pasos;i++){const t=i/60,o=calma?0:i/pasos,[ta,su]=camara(calma?F:t),b=J.en(t),co=Math.cos(INC),tn=Math.tan(INC),x=Math.sin(b.f)*b.r*W,y=-Math.cos(b.f)*b.r*W,ex=1+Math.max(0,b.h)*1.6;
  if(t<J.tq)rod+=Math.min(.34,Math.abs(b.f-(fa??b.f))*b.r/.085);fa=b.f;
  const pu=puntaT(J.pl(t));if(pu!==pa){pa=pu;K.pun.push({offset:o,transform:pu,easing:"steps(1,end)"})}
  if(calma||i%3===0)K.cam.push({offset:o,transform:`translateY(${(su*W*2/100+so*.55*ab(t)).toFixed(1)}px) scale(${(ta/AMP).toFixed(4)},${(ta/AMP*co).toFixed(4)})`});
  if(!calma&&i%3===0)K.mia.push({offset:o,transform:`translateY(${(so*ab(t)).toFixed(1)}px)`});
  if(i%2===0)K.pla.push({offset:o,transform:`rotate(${J.pl(t).toFixed(4)}rad)`});
  K.bol.push({offset:o,transform:`translate(${x.toFixed(1)}px,${(y-(b.z+.04)*W*tn).toFixed(1)}px) scale(${ex.toFixed(3)},${(ex/co).toFixed(3)}) rotate(${rod.toFixed(2)}rad)`});
  if(calma||i%2===0)K.som.push({offset:o,opacity:(.62-Math.min(.4,b.h*3)).toFixed(2),transform:`translate(${(x+b.h*W*.35+W*.008).toFixed(1)}px,${(y+b.h*W*.3+W*.01).toFixed(1)}px) scale(${(1+b.h*2.4).toFixed(3)})`})}
 if(!calma)K.pun.push({...K.pun.at(-1),offset:1});
 const L=[[c,K.cam],[R.querySelector(".pla"),K.pla],[R.querySelector(".pun img"),K.pun],[R.querySelector(".somb"),K.som],...[...R.querySelectorAll(".bolita")].map(e=>[e,+e.style.getPropertyValue("--e")&&!calma?K.bol.filter((_,i)=>i%2===0):K.bol,(+e.style.getPropertyValue("--e")||0)*22])];
 if(mi&&!calma)L.push([mi,K.mia]);
 if(calma){for(const[e,k]of L){const{offset,...z}=k[0];Object.assign(e.style,z)}return J}
 girando={num,sem,t0:performance.now()-N,W};
 for(const[e,k,d=0]of L){e.getAnimations().forEach(a=>a.cancel());const a=e.animate(k,{duration:F*1000,fill:"both"});a.currentTime=N-d;if(d){const q=e.animate([{opacity:.42-d/90,offset:0},{opacity:.42-d/90,offset:.3},{opacity:0,offset:(J.td+.7)/F},{opacity:0,offset:1}],{duration:F*1000,fill:"both"});q.currentTime=N}}
 return J}
addEventListener("resize",()=>{if(girando&&P?.f==="gira"){const c=document.querySelector(".rul .cam");if(c&&c.offsetWidth/2!==girando.W)giraRueda(girando.num,girando.sem,performance.now()-girando.t0)}});

/* ── El tapete ── S.fs es lo que llevas puesto: [[sitio, puntos], …] en el orden en que lo has ido soltando */
const DONDE=Object.fromEntries(Object.entries(SITIO).map(([k,[,x,y]])=>[x+","+y,k])),fs=()=>S.fs??=(hecho().rb||[]).map(x=>[...x]);
/* Qué sitio hay debajo de un punto de la pantalla. k es lo gorda que es la raya entre casillas: arrastrando se ve dónde va y puede ser ancha; tocando a ciegas, más fina */
function sitioEn(x,y,k=.25){const e=document.querySelector(".pano.vivo .pa");if(!e)return"";const b=e.getBoundingClientRect(),u=(x-b.left)/b.width*4.24-1.24,w=(y-b.top)/b.height*14,ent=(a,b)=>Math.max(0,Math.min(b,Math.floor(a)));
 if(u<-1.4||u>3.2||w<-.5||w>14.5)return"";
 if(u<-.13)return w<.9||w>13.1?"":u<-.62?["f","p","r","n","i","g"][ent((w-1)/2,5)]:"d"+(1+ent((w-1)/4,2));
 if(w>=13)return"c"+(1+ent(u,2));
 const me=t=>Math.abs(t-Math.round(t))<k?Math.round(t):Math.floor(t)+.5;let hx=Math.max(0,me(u)),hy=me(w);if(hx>=3)hx=2.5;if(hy>=13)hy=12.5;if(hy<1)return"0";return DONDE[hx+","+hy]||""}
const tag=(a,n)=>`<b>×${pagaR(a)}</b> ${n?`ganas ${pun(gR(a,n))}`:"no cabe"}`;
/* Lo que se lee arriba mientras apuntas: qué números cubre, por cuánto multiplica, lo que ganas y lo que cabe */
const reza=(a,n,h)=>`<b>${nomS(a)}</b><span>${n?`Multiplica <b>×${pagaR(a)}</b>. Con ${pun(n)} ganas <b>${pun(gR(a,n))}</b>. Aquí cabe hasta ${pun(h)}.`:`Multiplica <b>×${pagaR(a)}</b>, pero ahí ya no cabe más.`}</span>`;
let arr=null;const vivoP=()=>vivo()&&P.f==="ruleta"&&document.querySelector(".pano.vivo")||null;
function alumbra(a){const o=vivoP();if(!o)return;const l=a?SITIO[a][0]:[];for(const e of o.querySelectorAll("[data-n]"))e.classList.toggle("on",l.includes(+e.dataset.n));for(const e of o.querySelectorAll("[data-s]"))e.classList.toggle("on",e.dataset.s===a);
 const m=o.querySelector(".marca");m.hidden=!a;if(a){const[x,y]=dondeS(a);m.style.left=x+"%";m.style.top=y+"%"}}
function coge(e,n,de){const f=document.createElement("i");f.className="fi volad f"+colorF(n)*10;f.innerHTML=`<b>${pun(n)}</b><em></em>`;f.style.cssText="opacity:0";document.body.append(f);
 arr={n,de,g:f,x0:e.clientX,y0:e.clientY,mv:false,id:e.pointerId,dedo:e.pointerType!=="mouse",a:null,l:de?fs().filter(x=>x[0]!==de):fs()}}
function muevef(e){const r=arr,dx=e.clientX-r.x0,dy=e.clientY-r.y0;if(!r.mv){if(Math.hypot(dx,dy)<7)return;r.mv=true;r.g.style.opacity=1;document.querySelector(".pano.vivo")?.classList.add("arr");if(r.de)document.querySelector(`.pano .fp[data-p="${r.de}"]`)?.classList.add("fue")}
 const x=e.clientX,y=e.clientY-(r.dedo?RM*5.4:0),a=sitioEn(x,y);r.x=x;r.y=y;r.g.style.transform=`translate(${x}px,${y}px)`;
 if(a!==r.a){r.a=a;const h=a?hueco(r.l,a,pj(yo)):0,n=r.k=a?Math.min(r.n,h):0,o=vivoP();alumbra(a);if(o)o.querySelector(".lee").innerHTML=a?reza(a,n,h):leyenda();r.g.querySelector("b").textContent=pun(n||r.n);r.g.querySelector("em").innerHTML=a?tag(a,n):r.de?"Suelta fuera para quitarla":"";r.g.classList.toggle("no",!!a&&!n);r.g.classList.toggle("izq",x>innerWidth*.68);r.g.classList.toggle("der",x<innerWidth*.32);if(a){Son.toca("tic");vibra(5)}}}
function suelta(ok){const r=arr;arr=null;if(!r)return;const o=vivoP();alumbra("");o?.classList.remove("arr");if(o)o.querySelector(".lee").innerHTML=leyenda();o?.querySelector(".fue")?.classList.remove("fue");
 const fin=()=>r.g.remove();if(!r.mv||!ok||!o||pj(yo).ok){fin();return r}
 if(r.a&&r.k){const[x,y]=dondeS(r.a),b=o.querySelector(".pa").getBoundingClientRect(),X=b.left+b.width*x/100,Y=b.top+b.height*y/100;if(calma)fin();else{r.g.querySelector("em").innerHTML="";r.g.animate([{transform:`translate(${r.x}px,${r.y}px)`},{transform:`translate(${X}px,${Y}px) scale(.5)`,opacity:.9}],{duration:130,easing:"ease-in",fill:"forwards"}).onfinish=fin}poneF(r.a,r.k,r.de);return null}
 if(r.a)noCabe(r.l);else if(r.de){S.fs=r.l;Son.toca("rastrillo");apuntaF()}
 if(calma)fin();else r.g.animate([{},{transform:`translate(${r.x0}px,${r.y0}px) scale(.6)`,opacity:0}],{duration:200,easing:"ease-out",fill:"forwards"}).onfinish=fin;return null}
/* Guarda lo puesto y se lo cuenta a quien lleva la partida: si se acaba el tiempo, vale lo que haya */
const junta=l=>{const m=new Map;for(const[a,n]of l)m.set(a,r1((m.get(a)||0)+n));return[...m]};
function apuntaF(){quiero({rb:junta(fs())})}
function poneF(a,n,de){S.fs=de?fs().filter(x=>x[0]!==de):fs();S.fs=[...S.fs,[a,n]];S.nue=a;Son.toca("ficha",sumaR(S.fs));vibra(14);apuntaF();S.nue="";}
function noCabe(l){const p=pj(yo),t=techo(p);aviso(sumaR(l)>=t-1e-9?t<4?"Ya está puesto todo lo que tienes.":"Ya están los 4 puntos puestos.":"Ahí no cabe más: es el tope de lo que se puede ganar.");mueve(document.querySelector(".pano.vivo .pa"),[{transform:"translateX(-.5rem)"},{transform:"translateX(.5rem)"},{transform:"none"}],180)}
/* Un primer dedo nuevo quiere decir que el de antes ya no está: en iPhone, si la pantalla cambia con la ficha en la mano, el aviso de soltarla no llega y no se podía coger ninguna más */
document.addEventListener("pointerdown",e=>{if(arr&&e.isPrimary)suelta(false);if(arr||e.button>0||!vivoP()||pj(yo).ok||!$("#salida").hidden)return;const f=e.target.closest(".cajon [data-f]"),pa=e.target.closest(".pano.vivo .pa");if(!f&&!pa)return;
 if(f){S.fsel=+f.dataset.f;for(const b of document.querySelectorAll(".cajon [data-f]"))b.setAttribute("aria-pressed",b===f);coge(e,S.fsel,"");Son.toca("tic")}
 else{const q=e.target.closest(".fp")?.dataset.p,s=q&&r1(fs().filter(x=>x[0]===q).reduce((a,x)=>a+x[1],0));coge(e,q?s:S.fsel||.5,q||"")}
 arr.pa=!!pa},{passive:true});
document.addEventListener("pointermove",e=>{if(arr&&e.pointerId===arr.id)muevef(e)},{passive:true});
/* Un toque sin arrastrar pone ahí la ficha elegida */
document.addEventListener("pointerup",e=>{if(!arr||e.pointerId!==arr.id)return;const r=suelta(true);if(r&&r.pa&&!r.mv&&!pj(yo).ok){const a=r.de||sitioEn(e.clientX,e.clientY,.17);if(!a)return;const h=hueco(fs(),a,pj(yo)),n=Math.min(S.fsel||.5,h);if(n)poneF(a,n);else noCabe(fs())}});
document.addEventListener("pointercancel",e=>{if(arr&&e.pointerId===arr.id)suelta(false)});
