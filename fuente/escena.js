/* ══ El sitio (cocina, nevera, sartén, mesa, aula) y lo que salta por el aire ══ */
const calma=matchMedia("(prefers-reduced-motion: reduce)").matches;
let sitio="",calmaSitio=1; /* la primera vez no suena nada */
const mueve=(e,k,o)=>{if(e&&!calma)return e.animate(k,typeof o==="number"?{duration:o,easing:"ease-out"}:o)};
function pasaA(k,callado){if(k===sitio)return;const a=sitio;sitio=k;document.body.dataset.sitio=k;
 if(calmaSitio||callado){calmaSitio=0;return}if(k==="dentro"){Son.toca("nevera")}else if(k==="horno")Son.toca("portón");else if(a==="horno")Son.toca("portón",1);else if(a==="dentro"&&k!=="puerta")Son.toca("cierra");else if(k==="sarten")Son.toca("sarten");else if(k==="aula")Son.toca("tiza")}
const Fx=(()=>{const cv=$("#fx"),c=cv.getContext("2d"),R=Math.random;let l=[],W=0,Hh=0,corre=false,ant=0,MAX=260,tope=1.5,lento=0;
 function mide(){const d=Math.min(devicePixelRatio||1,tope);W=innerWidth;Hh=innerHeight;cv.width=W*d;cv.height=Hh*d;c.setTransform(d,0,0,d,0,0)}
 const COL={miga:["#e9a23b","#c9721b","#f3c46a","#a4540f"],aceite:["#ffd54a","#f5b921","#fff0a8"],patata:["#f6c544","#e9a820","#ffe08a"],verde:["#5a9e3a","#7cc152"]};
 /* Cada color de humo se dibuja una vez y se estampa */
 const HU={},humo=s=>HU[s]??=(()=>{const h=document.createElement("canvas");h.width=h.height=64;const k=h.getContext("2d"),g=k.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,`rgba(${s},1)`);g.addColorStop(1,`rgba(${s},0)`);k.fillStyle=g;k.fillRect(0,0,64,64);return h})();
 function mas(o){if(l.length<MAX)l.push(o)}
 function migas(x,y,n=46){if(calma)return;for(let i=0;i<n;i++)mas({k:"miga",x:x+(R()-.5)*130,y:y-150-R()*170,vx:(R()-.5)*40,vy:180+R()*190,g:520,r:1.6+R()*3.4,a:R()*6,va:(R()-.5)*14,s:uno(COL.miga),v:1.5,suelo:y+34+R()*44});arranca()}
 function salta(x,y,f){for(let i=0;i<1+f*3;i++){const a=-Math.PI/2+(R()-.5)*1.9,v=90+R()*(150+f*240);mas({k:"gota",x:x+(R()-.5)*190,y:y+(R()-.5)*150,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:640,r:1+R()*2.6,s:uno(COL.aceite),v:.75})}
  if(R()<.5)mas({k:"humo",x:x+(R()-.5)*150,y:y-20,vx:(R()-.5)*16,vy:-34-R()*40-f*40,g:0,r:16+R()*22,cr:26,s:"255,250,240",v:1.7,op:.09+f*.09});arranca()}
 function fiesta(){if(calma)return;for(let i=0;i<Math.min(100,MAX*.6);i++)mas({k:"pata",x:R()*W,y:-20-R()*Hh*.7,vx:(R()-.5)*50,vy:120+R()*150,g:70,r:5+R()*4,a:R()*6,va:(R()-.5)*8,s:uno(R()<.8?COL.patata:COL.verde),v:5});arranca()}
 /* Rebozar por pasos: harina, huevo y pan rallado */
 function harina(x,y,n=16){if(calma)return;for(let i=0;i<n;i++)mas({k:"humo",x:x+(R()-.5)*110,y:y+(R()-.3)*110,vx:(R()-.5)*120,vy:-20-R()*60,g:0,r:12+R()*20,cr:46,s:"255,253,246",v:.7+R()*.6,op:.5});arranca()}
 function huevo(x,y){if(calma)return;for(let i=0;i<20;i++){const a=R()*6.3,v=60+R()*190;mas({k:"gota",x,y:y+(R()-.5)*60,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,g:700,r:2+R()*4,s:uno(["#ffc21f","#ffd65c","#ffae00"]),v:.8})}arranca()}
 /* Un puñado de migas que vuela de un sitio a otro */
 function vuela(x,y,a,b,f){if(calma)return f?.();for(let i=0;i<13;i++)mas({k:"viaje",x0:x+(R()-.5)*60,y0:y+(R()-.5)*50,x1:a+(R()-.5)*26,y1:b+(R()-.5)*20,x,y,al:60+R()*110,s:uno(COL.miga),r:2+R()*3.4,v:.72,T:.72,a:0,g:0,vx:0,vy:0,re:-i*.012});setTimeout(()=>f?.(),640);arranca()}
 function golpe(x,y,n=12){if(calma)return;for(let i=0;i<n;i++){const a=-Math.PI*R(),v=70+R()*160;mas({k:"miga",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:620,r:1.5+R()*2.6,a:R()*6,va:(R()-.5)*14,s:uno(COL.miga),v:.8})}arranca()}
 function burbuja(){mas({k:"burb",x:W*(.12+R()*.76),y:Hh*(.16+R()*.5),vx:0,vy:0,g:0,r:1,cr:6+R()*9,v:.5+R()*.6,s:"#fff3b0"});arranca()}
 function polvo(x,y,n=5){if(calma)return;for(let i=0;i<n;i++)mas({k:"miga",x:x+(R()-.5)*8,y,vx:(R()-.5)*26,vy:10+R()*40,g:90,r:.8+R()*1.3,a:0,va:0,s:"#eef3e6",v:.9});arranca()}
 function chispa(x,y){if(calma)return;for(let i=0;i<9;i++){const a=R()*6.3,v=40+R()*110;mas({k:"gota",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:60,r:1+R()*2,s:"#fffbe0",v:.55})}arranca()}
 function vapor(x,y){if(calma)return;mas({k:"humo",x:x+(R()-.5)*30,y,vx:(R()-.5)*12,vy:-26-R()*26,g:0,r:12,cr:20,s:"255,252,244",v:1.9,op:.13});arranca()}
 function pinta(n){const dt=Math.min(.05,(n-ant)/1000||.016);
  /* Si el móvil no da abasto, menos partículas y lienzo más pequeño */
  if(MAX>110){lento=Math.max(0,lento+(n-ant>26?1:-.5));if(lento>10){MAX=110;tope=Math.min(devicePixelRatio||1,1.5)*.5;mide()}}ant=n;c.clearRect(0,0,W,Hh);
  l=l.filter(p=>{p.v-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.suelo&&p.y>p.suelo){p.y=p.suelo;p.vy*=-.24;p.vx*=.5;p.va=0}if(p.cr)p.r+=p.cr*dt;if(p.a!=null)p.a+=p.va*dt;if(p.v<=0||p.y>Hh+40)return false;
   if(p.k==="viaje"){const u=Math.max(0,Math.min(1,1-p.v/p.T+p.re)),e=u*u*(3-2*u);p.x=p.x0+(p.x1-p.x0)*e;p.y=p.y0+(p.y1-p.y0)*e-Math.sin(u*Math.PI)*p.al}
   if(p.k==="burb"){c.globalAlpha=Math.min(.8,p.v*2);c.strokeStyle=p.s;c.lineWidth=1.2;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.stroke();c.globalAlpha=1;return true}
   if(p.k==="humo"){c.globalAlpha=p.op*Math.min(1,p.v);c.drawImage(humo(p.s),p.x-p.r,p.y-p.r,p.r*2,p.r*2);c.globalAlpha=1;return true}
   c.globalAlpha=Math.min(1,p.v*3);c.fillStyle=p.s;if(p.k==="gota"){c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}else{c.save();c.translate(p.x,p.y);c.rotate(p.a);if(p.k==="pata"){c.fillRect(-p.r*.35,-p.r*1.7,p.r*.7,p.r*3.4);c.fillStyle="#0002";c.fillRect(p.r*.1,-p.r*1.7,p.r*.25,p.r*3.4)}else{c.beginPath();c.moveTo(-p.r,0);c.lineTo(-p.r*.2,-p.r*.8);c.lineTo(p.r,-p.r*.1);c.lineTo(p.r*.3,p.r*.8);c.fill()}c.restore()}c.globalAlpha=1;return true})}
 function bucle(n){pinta(n);if(l.length)requestAnimationFrame(bucle);else{corre=false;c.clearRect(0,0,W,Hh);cv.style.display="none"}}
 function arranca(){if(!corre){corre=true;cv.style.display="";ant=performance.now();requestAnimationFrame(bucle)}}
 return{mide,migas,salta,fiesta,harina,huevo,vuela,golpe,burbuja,polvo,chispa,vapor,limpia(){l=[]}}})();
let nVira=0;
/* Aceite: salta más cuanto menos tiempo queda */
setInterval(()=>{const l=sitio==="sarten"&&!document.hidden?document.querySelectorAll(".fuego .fil"):[],e=l[Math.random()*l.length|0];if(!e){Son.x&&Son.F.fuego(0);nVira=0;return}const b=e.getBoundingClientRect(),f=P?.dur&&relojFin?1-Math.max(0,relojFin-Date.now())/(P.dur*1000):.3;$("#fondo").style.setProperty("--fu",f.toFixed(2));if(!calma){Fx.salta(b.left+b.width/2,b.top+b.height/2,f);if(Math.random()<.5)Fx.burbuja()}
 if(++nVira%34===20){mueve(e.closest(".vira"),[{transform:"none"},{transform:"translateY(-7rem) rotate(170deg) scale(1.08)",offset:.5,easing:"ease-in"},{transform:"rotate(360deg)",offset:.88},{transform:"rotate(360deg) scale(1.12,.86)",offset:.94},{transform:"rotate(360deg)"}],620);Son.toca("vuelta");setTimeout(()=>{if(sitio==="sarten")for(let i=0;i<5;i++)Fx.salta(b.left+b.width/2,b.bottom-20,1)},540)}
 if(Son.x?.state==="running")Son.F.fuego(.25+f*.75)},130);
/* ── La mosca de la cocina: va a su aire hasta que le dan con la chancla ── */
{const m=$("#mosca");let t=0,viva=true;const fuera=()=>!(v==="inicio"||v==="sala"&&(P?.f==="sala"||P?.f==="notas"))||calma||document.hidden;setInterval(()=>{if(!m.hidden&&fuera())m.hidden=true},300);
 addEventListener("scroll",()=>{if(!m.hidden&&viva)m.hidden=true},{passive:true});
 const va=()=>{clearTimeout(t);t=setTimeout(va,1500+Math.random()*3600);m.hidden=!viva||fuera();if(m.hidden)return;let x,y,n=0;do{x=20+Math.random()*(innerWidth-60);y=70+Math.random()*(innerHeight-190)}while(++n<12&&[[0,0],[-26,-26],[26,26],[-26,26],[26,-26]].some(([a,b])=>document.elementsFromPoint(x+13+a,y+13+b).some(e=>e!==m&&!m.contains(e)&&e.closest("button,input,label,.qr"))));if(n>=12){m.hidden=true;return}const b=m.getBoundingClientRect(),g=Math.atan2(y-b.top,x-b.left)*180/Math.PI+90;m.classList.add("vuela");m.style.translate=`${x}px ${y}px`;m.style.setProperty("--g",g+"deg");if(Math.random()<.35)Son.toca("mosca");setTimeout(()=>m.classList.remove("vuela"),900)};
 m.style.translate="60px 90px";t=setTimeout(va,2500);
 m.addEventListener("click",()=>{if(!viva)return;viva=false;const b=m.getBoundingClientRect(),c=$("#chancla"),x=b.left+b.width/2,y=b.top+b.height/2;c.removeAttribute("hidden");c.style.left=x+"px";c.style.top=y+"px";Son.toca("plaf");vibra(60);
  const a=mueve(c,[{transform:"translate(-50%,-50%) rotate(-70deg) scale(2.2)",opacity:0},{transform:"translate(-50%,-50%) rotate(8deg) scale(1)",opacity:1,offset:.3},{transform:"translate(-50%,-50%) rotate(8deg) scale(1)",opacity:1,offset:.7},{transform:"translate(-50%,-50%) rotate(-30deg) scale(1.5)",opacity:0}],620);setTimeout(()=>{m.classList.add("aplasta");Fx.golpe(x,y,6)},180);setTimeout(()=>c.setAttribute("hidden",""),600);
  setTimeout(()=>{m.hidden=true;m.classList.remove("aplasta")},1900);setTimeout(()=>{viva=true},14000)})}
/* Vaho en la nevera y vapor en los platos: una bocanada de vez en cuando, y entre medias el móvil descansa */
setInterval(()=>{if(document.hidden||calma||document.body.classList.contains("prisa"))return;
 if(sitio==="dentro")for(let i=0;i<4;i++)Fx.vapor(innerWidth*Math.random(),innerHeight*(.8+Math.random()*.2));
 const l=v==="inicio"?[$(".masc img")]:sitio==="mesa"?[...document.querySelectorAll(".emp .fil,.rey .fil")].slice(0,3):[];
 for(const e of l){if(!e)continue;const b=e.getBoundingClientRect();if(b.top<0||b.top>innerHeight)continue;for(let i=0;i<3;i++)setTimeout(()=>Fx.vapor(b.left+b.width*(.3+Math.random()*.4),b.top+b.height*.14),i*260);if(v==="inicio"&&Math.random()<.4)Fx.golpe(b.left+b.width/2,b.top+b.height*.5,3)}},4200);
document.documentElement.style.setProperty("--rayos",`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="-100 -100 200 200"><radialGradient id="g" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="92"><stop offset=".2" stop-color="#ffd54a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd54a" stop-opacity="0"/></radialGradient><path fill="url(#g)" d="${Array.from({length:15},(_,i)=>{const a=i*24*Math.PI/180,b=a+.2;return`M0 0L${100*Math.cos(a)} ${100*Math.sin(a)}L${100*Math.cos(b)} ${100*Math.sin(b)}z`}).join("")}"/></svg>`)}")`);
