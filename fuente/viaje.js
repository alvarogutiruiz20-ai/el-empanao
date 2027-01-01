/* ══ De la nevera al horno, y vuelta: una sola pared (cuarto) con dos huecos, cada uno con su puerta y su interior detrás, y una cámara ══
   Solo cuando van todos a la vez. Todo se mide en la unidad de cocina.webp: la nevera en x 0-800 y el horno en 800-1600; sobran 280 por arriba y por abajo */
const NEV={x:180,y:222,w:437,h:996,iw:800,ih:1415},HOR={x:1004,y:390,w:396,h:766,iw:800,ih:1425},ALT=280,DV=3.5,DR=2.8;
let vj=null; /* el viaje en marcha: {fin, acaba} */
const viajando=()=>vj?Math.max(0,vj.fin-Date.now())/1000:0;
const sua=(t,a,b)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*t*(t*(t*6-15)+10)};
/* Dónde mira la cámara en el segundo t de la ida (la vuelta es la misma al revés) */
function guion(den){const w=innerWidth,h=innerHeight,dentroDe=o=>1.03*Math.max(w/o.w,h/o.h),cen=o=>[o.x+o.w/2,o.y+o.h/2],ln=Math.log;
 const zn=dentroDe(NEV),zh=dentroDe(HOR),ba=Math.max(w/800,h/1415),z0=den?zn:ba*1.62,za=Math.max(w/1500,h/1930),zp=Math.max(za*1.05,Math.min(w/540,h/1120)),[nx,ny]=den?cen(NEV):[400-w*.00617/ba,707.5],[hx,hy]=cen(HOR);
 const a=den?0:-.05; /* desde fuera se empieza justo donde está el fondo «puerta»: ampliado 1,62 */
 return{zn,zh,cam(t){const lz=ln(z0)+(ln(za)-ln(z0))*sua(t,a,1.15)+(ln(zp)-ln(za))*sua(t,1,2.05)+(ln(zh)-ln(zp))*sua(t,2.25,DV+.05),z=Math.exp(lz);
  let x=nx+(hx-nx)*sua(t,.4,1.85),y=ny+(700-ny)*sua(t,0,1.1)+(hy-20-700)*sua(t,1,2.1)+20*sua(t,2.3,3.2);const mx=w/2/z,my=h/2/z;
  x=Math.min(1600-mx,Math.max(mx,x));y=Math.min(1415+ALT-my,Math.max(my-ALT,y));return`translate(${(w/2-x*z).toFixed(2)}px,${(h/2-y*z).toFixed(2)}px) scale(${z.toFixed(4)})`}}}
let cajaV=null;function montaViaje(){if(cajaV)return cajaV;const d=cajaV=document.createElement("div");d.id="viaje";d.hidden=true;d.setAttribute("aria-hidden","true");
 d.innerHTML=`<div class="mundo"><img class="fn" src="${ARTE.dentro}" alt=""><img class="fh" src="${ARTE.horno}" alt=""><img class="za" src="${ARTE.za_feliz}" alt=""><img class="cu" src="${ARTE.cuarto}" alt=""><i class="res"></i><div class="hoja3 n"><div><i></i><img src="${ARTE.pu_nev}" alt=""></div></div><div class="hoja3 h"><div><i></i><img src="${ARTE.pu_hor}" alt=""></div></div></div><i class="fog"></i><p></p>`;
 $("#fondo").after(d);d.onclick=()=>vj?.acaba(true);return d}
/* Deja las imágenes descifradas antes de que hagan falta */
const calienta=()=>{Son.afina();if(calma||sinViaje)return;for(const e of montaViaje().querySelectorAll("img"))e.decode?.().catch(()=>{})};
/* El viaje pide mucha memoria a la gráfica. En móviles muy justos, o si el anterior fue a tirones, se entra al horno con un fundido */
let sinViaje=navigator.deviceMemory<=2||!!rato.lee("sinv",0);
function vigila(yo){let u=0,n=0,g=0;const t0=performance.now(),f=t=>{if(u)g=Math.max(g,t-u);u=t;n++;if(vj===yo)return requestAnimationFrame(f);const s=(performance.now()-t0)/1000;if(!document.hidden&&s>1&&(n/s<14||g>900)){sinViaje=true;rato.pon("sinv",1)}};requestAnimationFrame(f)}
function viaje(ida,den,rotulo){if(calma||sinViaje||document.body.classList.contains("flojo")||!Element.prototype.animate||document.hidden)return 0;vj?.acaba();
 const d=montaViaje(),q=s=>d.querySelector(s),G=guion(den),T=ida?DV:DR,N=70,w=innerWidth,h=innerHeight,an=[];d.hidden=false;d.style.opacity="";
 for(const[o,z,e]of[[NEV,G.zn,".fn"],[HOR,G.zh,".fh"]]){const k=Math.max(Math.max(w/o.iw,h/o.ih)/z,o.w/o.iw,o.h/o.ih),W=o.iw*k,H=o.ih*k,b=e===".fh"?Math.max(o.y+o.h,o.y+o.h/2+h/2/z):o.y+o.h/2+H/2;q(e).style.cssText=`width:${W}px;height:${H}px;left:${o.x+o.w/2-W/2}px;top:${b-H}px`}
 const pista=(e,f)=>an.push(q(e).animate(Array.from({length:N+1},(_,i)=>f(i/N*DV)),{duration:T*1000,direction:ida?"normal":"reverse",fill:"both",easing:"linear"}));
 pista(".mundo",t=>({transform:G.cam(t)}));
 pista(".n>div",t=>({transform:`rotateY(${den?-118*(1-sua(t,.12,.95)):0}deg)`}));
 /* la puerta del horno cae por su peso: pasa de largo, rebota y se queda */
 pista(".h>div",t=>{const u=Math.max(0,t-1.95),c=Math.min(1,(u/.62)**2),r=u>.62?Math.exp(-(u-.62)*6)*Math.abs(Math.sin((u-.62)*11))*9:0;return{transform:`rotateX(${(-97*c+r).toFixed(2)}deg)`}});
 pista(".res",t=>({opacity:sua(t,1.95,2.6)}));pista(".fog",t=>({opacity:.55*sua(t,2,2.5)*(1-sua(t,2.6,3.4))}));
 pista(".za",t=>{const u=t-2.3;return{transform:u<0?"translateY(60%) scale(.9)":`translateY(${(-9*Math.abs(Math.sin(u*7.5))).toFixed(2)}%) scale(${(1+.03*Math.sin(u*15)).toFixed(3)}) rotate(${(3*Math.sin(u*7.5)).toFixed(2)}deg)`,opacity:sua(t,2.2,2.4)}});
 const p=q("p");p.innerHTML=ida&&rotulo||"";if(ida)an.push(p.animate([{opacity:0,transform:"translateY(2rem) scale(.7)"},{opacity:1,transform:"scale(1.06)",offset:.35},{opacity:1,transform:"none"}],{duration:520,delay:2450,fill:"both",easing:"ease-out"}));
 document.body.classList.add("envia");const ts=[],en=(t,f)=>ts.push(setTimeout(f,(ida?t:(DV-t)*T/DV)*1000));
 if(ida){if(den)en(.5,()=>Son.toca("cierra"));en(.75,()=>Son.toca("vuelo"));en(1.93,()=>Son.toca("portón"));en(2.5,()=>{Son.toca("campanilla");vibra([40,50,90])})}else{en(2.45,()=>Son.toca("portón",1));en(1.8,()=>Son.toca("vuelo"));if(den)en(1,()=>Son.toca("nevera"))}
 const yo=vj={fin:Date.now()+T*1000,acaba(corta){if(vj!==yo)return;const resto=viajando();vj=null;clearTimeout(yo.r);ts.forEach(clearTimeout);document.body.classList.remove("envia");
  if(corta&&resto>.05)for(const x of $("#app").getAnimations?.({subtree:true})||[])try{x.currentTime+=resto*1000}catch{}
  if(corta)efectos();const s=d.animate([{opacity:1},{opacity:0}],{duration:260,easing:"ease-out",fill:"forwards"});const ya=()=>{if(s.hecho)return;s.hecho=1;if(!vj)d.hidden=true;s.cancel();if(!vj)an.forEach(a=>a.cancel())};s.onfinish=ya;setTimeout(ya,600)}};
 yo.r=setTimeout(()=>yo.acaba(),T*1000);vigila(yo);return T}
/* ¿Toca viajar? Solo si van todos: a la ruleta y a apostar por quien sale a la pizarra. Quien apuesta porque quiere entra con un fundido */
let dentroH=false;function traslado(k){if(k===sitio||v!=="sala"||!P||calmaSitio){if(vj&&(v!=="sala"||!P||k!==sitio))vj.acaba();if(k!=="horno")dentroH=false;return 0}
 if(k==="horno"){if(!["ruleta","apuesta"].includes(P.f))return 0;dentroH=true;return viaje(true,sitio==="dentro",P.f==="ruleta"?"<b>¡Al casino!</b>Jugáis todos":`<b>¡Al casino!</b>${P.pz===yo?"Sales a la pizarra":N(P.pz)+" sale a la pizarra"}`)}
 if(sitio==="horno"&&dentroH){dentroH=false;return viaje(false,k==="dentro")}return 0}
