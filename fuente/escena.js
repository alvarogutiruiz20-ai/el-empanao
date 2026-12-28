/* ══ El sitio (cocina, nevera, sartén, mesa, aula) y lo que salta por el aire ══ */
const calma=matchMedia("(prefers-reduced-motion: reduce)").matches;
let sitio="";
function pasaA(k){if(k===sitio)return;const a=sitio;sitio=k;document.body.dataset.sitio=k;
 if(k==="dentro"){Son.toca("nevera");setTimeout(()=>Fx.niebla(),250)}else if(a==="dentro"&&k!=="puerta")Son.toca("cierra");else if(k==="sarten")Son.toca("sarten");else if(k==="aula")Son.toca("tiza")}
const Fx=(()=>{const cv=$("#fx"),c=cv.getContext("2d"),R=Math.random;let l=[],W=0,Hh=0,corre=false,ant=0;const MAX=260;
 function mide(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;Hh=innerHeight;cv.width=W*d;cv.height=Hh*d;c.setTransform(d,0,0,d,0,0)}
 const COL={miga:["#e9a23b","#c9721b","#f3c46a","#a4540f"],aceite:["#ffd54a","#f5b921","#fff0a8"],patata:["#f6c544","#e9a820","#ffe08a"],verde:["#5a9e3a","#7cc152"]};
 function mas(o){if(l.length<MAX)l.push(o)}
 function migas(x,y,n=46){if(calma)return;for(let i=0;i<n;i++)mas({k:"miga",x:x+(R()-.5)*130,y:y-150-R()*170,vx:(R()-.5)*40,vy:180+R()*190,g:520,r:1.6+R()*3.4,a:R()*6,va:(R()-.5)*14,s:uno(COL.miga),v:1.5,suelo:y+34+R()*44});arranca()}
 function salta(x,y,f){for(let i=0;i<1+f*3;i++){const a=-Math.PI/2+(R()-.5)*1.9,v=90+R()*(150+f*240);mas({k:"gota",x:x+(R()-.5)*190,y:y+(R()-.5)*150,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:640,r:1+R()*2.6,s:uno(COL.aceite),v:.75})}
  if(R()<.5)mas({k:"humo",x:x+(R()-.5)*150,y:y-20,vx:(R()-.5)*16,vy:-34-R()*40-f*40,g:0,r:16+R()*22,cr:26,s:"255,250,240",v:1.7,op:.09+f*.09});arranca()}
 function niebla(){if(calma)return;for(let i=0;i<34;i++)mas({k:"humo",x:R()*W,y:Hh*(.55+R()*.5),vx:(R()-.5)*60,vy:20+R()*46,g:0,r:40+R()*60,cr:40,s:"235,246,255",v:1.8+R(),op:.17});arranca()}
 function fiesta(){if(calma)return;for(let i=0;i<120;i++)mas({k:"pata",x:R()*W,y:-20-R()*Hh*.7,vx:(R()-.5)*50,vy:120+R()*150,g:70,r:5+R()*4,a:R()*6,va:(R()-.5)*8,s:uno(R()<.8?COL.patata:COL.verde),v:5});arranca()}
 function pinta(n){const dt=Math.min(.05,(n-ant)/1000||.016);ant=n;c.clearRect(0,0,W,Hh);
  l=l.filter(p=>{p.v-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.suelo&&p.y>p.suelo){p.y=p.suelo;p.vy*=-.24;p.vx*=.5;p.va=0}if(p.cr)p.r+=p.cr*dt;if(p.a!=null)p.a+=p.va*dt;if(p.v<=0||p.y>Hh+40)return false;
   if(p.k==="humo"){const o=p.op*Math.min(1,p.v),g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,`rgba(${p.s},${o})`);g.addColorStop(1,`rgba(${p.s},0)`);c.fillStyle=g;c.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2);return true}
   c.globalAlpha=Math.min(1,p.v*3);c.fillStyle=p.s;if(p.k==="gota"){c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}else{c.save();c.translate(p.x,p.y);c.rotate(p.a);if(p.k==="pata"){c.fillRect(-p.r*.35,-p.r*1.7,p.r*.7,p.r*3.4);c.fillStyle="#0002";c.fillRect(p.r*.1,-p.r*1.7,p.r*.25,p.r*3.4)}else{c.beginPath();c.moveTo(-p.r,0);c.lineTo(-p.r*.2,-p.r*.8);c.lineTo(p.r,-p.r*.1);c.lineTo(p.r*.3,p.r*.8);c.fill()}c.restore()}c.globalAlpha=1;return true})}
 function bucle(n){pinta(n);if(l.length)requestAnimationFrame(bucle);else{corre=false;c.clearRect(0,0,W,Hh)}}
 function arranca(){if(!corre){corre=true;ant=performance.now();requestAnimationFrame(bucle)}}
 return{mide,migas,salta,niebla,fiesta,limpia(){l=[]}}})();
/* Aceite: salta más cuanto menos tiempo queda */
setInterval(()=>{const e=sitio==="sarten"&&!document.hidden&&$(".fuego .fil");if(!e){Son.x&&Son.F.fuego(0);return}const b=e.getBoundingClientRect(),f=P?.dur&&relojFin?1-Math.max(0,relojFin-Date.now())/(P.dur*1000):.3;if(!calma)Fx.salta(b.left+b.width/2,b.top+b.height/2,f);if(Son.x?.state==="running")Son.F.fuego(.25+f*.75)},130);
