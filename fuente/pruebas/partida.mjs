/* Partida entera con varios móviles que tocan los botones de verdad.  node partida.mjs cole|monton [móviles] [tope] [ancho] [alto] */
import {b,er,mk,foto,U} from './util.mjs';
const [,,modo='cole',nM='5',tope='10',w='390',h='780']=process.argv,n=+nM,NOM=['Álvaro','Marta','Javi','Mari Carmen','Dani','Alejandro José','Luisa','Pepe','Ana','Rocío','Curro','Lola'];
const ini=`localStorage.setItem("em_o",JSON.stringify({v:2,tope:${tope},seg:20,def:10,rul:true,rulp:50,tapar:0}))`;
const H=await mk(U,+w,+h,ini);await foto(H,modo+'-00inicio');await H.click(`[data-a="nueva:${modo}"]`);await H.fill('#nombre',NOM[0]);await foto(H,modo+'-01crear');await H.click('[data-a=crea]');await H.waitForSelector('.qr');
const url=H.url(),ps=[H];for(let i=1;i<n;i++){const p=await mk(url,+w,+h);await p.fill('#nombre',NOM[i]);await p.click('[data-a=entra]');ps.push(p)}
for(const[i,p]of ps.entries())if(i<4){const f=await p.evaluateHandle(()=>document.querySelector('input[data-foto]'));void f}
await H.waitForFunction(n=>prueba.P().pl.length===n,n);await H.waitForTimeout(700);await foto(H,modo+'-02sala');await H.click('[data-a=empieza]');
const visto={},cuenta={};let ult='',t0=Date.now(),mal=0;
const paso=(p,i)=>p.evaluate(([i,modo])=>{const P=prueba.P(),yo=prueba.yo,q=s=>document.querySelector(s),c=s=>{const e=q(s);if(e&&!e.disabled){e.click();return 1}},al=l=>l[Math.random()*l.length|0],bo=s=>{const l=[...document.querySelectorAll(s)].filter(e=>!e.disabled);if(l.length){al(l).click();return 1}},f=P.f,ok=P.pl.find(x=>x.id===yo).ok;
 if(f==='lista'&&!ok){if(i===3)return c('[data-a=nocompra]');if(document.querySelectorAll('.papel li').length<2+i%3){bo('.tipos button');bo('[data-a^="quien:"]');bo('[data-a^="quien2:"]');bo('[data-a^="cuantas:"]');return c('[data-a=apuntapron]')}return c('[data-a=compra]')}
 if(f==='preg'&&!ok||f==='pizarra'&&P.pz===yo){if(q('.caras [data-a^="digo:"]'))return bo('[data-a^="digo:"]');const e=q('#resp');if(!e)return;const x=prueba.H()?.q,g=window.__q?.[P.q.t];const v=modo==='cole'?(Math.random()<.62&&g?g[0]:al(['Marte','42','un burro','Ronaldo','París','ni idea'])):al(['Rebujito','Cerveza','cervezas','7','Cádiz','jamón']);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));return c('.posit .bt')}
 if(['directo','apuesta','ruleta'].includes(f)&&!ok&&P.pz!==yo){if(!q('.monto:not(:disabled)')||Math.random()<.5){if(Math.random()<.9&&bo('.fis .fi'))return}}
 if(f==='ruleta'&&!ok){bo('[data-a^="riesgo:"]');bo('[data-a^="jugada:"]');return c('[data-a=tira]')}if(f==='otra'&&!ok)return c('[data-a="otra:'+(Math.random()<.9?1:0)+'"]');
 if(f==='directo'&&!ok)return Math.random()<.5?bo('[data-a^="directo:"]'):c('[data-a="directo:"]');if(f==='apuesta'&&!ok)return bo('[data-a^="apuesto:"]');
 if(f==='vota'&&!ok){bo('[data-a^="voto:"]');if(P.ven&&Math.random()<.6)bo('[data-a^="acuso:"]');return c('[data-a=vota]')}
 if(f==='cuela')return bo('[data-a^="endosa:"]');if(f==='cobro'&&P.gana)return c('[data-a=reparto]')||bo('[data-a^="doy:"]');
 if(i===0&&f!=='notas'){return c('[data-a=sig]')}},[i,modo]);
for(const p of ps)await p.evaluate(()=>{window.__q=Object.fromEntries(prueba.LCOLE.map(q=>[q.t,q.r]))});
while(Date.now()-t0<+(process.env.SEG||85)*1000){const S=await H.evaluate(()=>{const P=prueba.P();return{f:P.f,t:P.t,sub:(P.rev?'R':'')+(P.pz?'Z':'')+(P.ven?'V':'')+(P.caz?'C':'')+(P.mal?'M':'')+(P.rotos?.length?'X':'')+(P.tapa?'T':'')+(P.f==='cobro'?P.gana?'si':'no':''),n:P.rows?.length*1.15||0,pf:P.ordf?.length||0}});
 if(S.t!==ult){ult=S.t;cuenta[S.f]=(cuenta[S.f]||0)+1;const k=S.f+S.sub;if(!visto[k]&&Object.keys(visto).length<60){visto[k]=1;await H.waitForTimeout(S.f==='abre'?S.n*1000+1700:S.f==='res'?3300:S.f==='final'?S.pf*1300+5200:S.f==='preg'?(S.sub.includes('V')||S.sub.includes('R')?3300:900):S.f==='cobro'?2300:S.f==='gira'?7900:S.f==='recuento'?2000:S.f==='ruleta'?3600:900);await foto(ps[1],`${modo}-${S.f}${S.sub}`);if(['final','notas'].includes(S.f))await ps[1].screenshot({path:`${process.env.FOTOS||'/tmp/em'}/${modo}-${S.f}-larga.jpg`,type:'jpeg',quality:70,fullPage:true});
   const d=await ps[1].evaluate(()=>[...document.querySelectorAll('#app *')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&(b.right>innerWidth+3||b.left<-3)&&!e.closest('.platos,.rey,.reb')}).slice(0,3).map(e=>e.className+':'+e.textContent.slice(0,30)));if(d.length)console.log('SE SALE',k,d)}}
 if(S.f==='notas')break;await Promise.all(ps.map(paso));await H.waitForTimeout(130)}
const fin=await H.evaluate(()=>{const P=prueba.P();return{f:P.f,r:P.r,pts:P.pl.map(p=>p.n+' '+p.pts)}});console.log(modo,JSON.stringify(cuenta),JSON.stringify(fin),((Date.now()-t0)/1000|0)+'s','errores',[...new Set(er)].slice(0,6));await b.close();
