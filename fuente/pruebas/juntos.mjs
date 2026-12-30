/* Cuatro móviles de verdad: caen todos juntos, se cambia el voto, acaba al votar todos, el empate lo pierden los dos, y la misma ronda sin sartén.  node juntos.mjs */
import {b,er,mk,U} from './util.mjs';let mal=0;const ok=(t,x)=>{if(!x)mal++;console.log(x?'bien ':'MAL  ',t)};
for(const sar of[true,false]){const H=await mk(U,390,780,`localStorage.setItem("em_o",JSON.stringify({v:3,comb:false,chop:false,rul:false,dir:false,rev:false,val:false,tapar:0,seg:60,sar:${sar}}))`);
 await H.click('[data-a="nueva:monton"]');await H.fill('#nombre','A');await H.click('[data-a=crea]');await H.waitForSelector('.qr');const ps=[H];for(const n of['B','C','D']){const p=await mk(H.url());await p.fill('#nombre',n);await p.click('[data-a=entra]');ps.push(p)}
 await H.waitForFunction(()=>prueba.P().pl.length===4);await H.click('[data-a=empieza]');const f=(p,x)=>p.waitForFunction(x=>prueba.P()?.f===x,x);for(const p of ps)await f(p,'preg');
 await H.evaluate(()=>prueba.llama("P.q=H.q={...LMON.find(q=>q.ti!=='gente'&&q.ti!=='num')};cambio()"));await H.waitForTimeout(500);
 for(const[i,p]of ps.entries()){await p.waitForSelector('#resp');await p.fill('#resp',['mesa','pera','cuerda','nube'][i]);await p.click('.posit .bt')}await f(H,'abre');await H.waitForTimeout(6800);await H.evaluate(()=>document.querySelector('[data-a=sig]').click());
 const e=()=>H.evaluate(()=>{const P=prueba.P();return{f:P.f,emp:P.emp,pts:P.pl.map(p=>p.pts),ids:P.pl.map(p=>p.id),sa:P.sa.length,dur:P.dur}});
 if(sar){for(const p of ps)await p.waitForSelector('.junta .frito');await H.waitForTimeout(1300);ok('los cuatro a la vez en los cuatro móviles',(await Promise.all(ps.map(p=>p.locator('.junta .frito').count()))).every(n=>n===4));let s=await e();ok('80 segundos para cuatro',s.dur===80);
  const v=(p,i)=>p.locator(`[data-a="voto:${s.ids[i]}"]`).tap();await v(ps[0],1);await v(ps[1],0);await v(ps[2],3);await H.waitForTimeout(600);ok('mientras falte uno, se sigue',(await e()).f==='vota');await v(ps[2],1);await ps[2].waitForTimeout(500);ok('se puede cambiar el voto',await ps[2].evaluate(i=>document.querySelector('.frito.si')?.dataset.a==='voto:'+i,s.ids[1]));await v(ps[3],0);
  await f(H,'res');s=await e();ok('empate: pierden los dos',s.emp.length===2&&s.pts.join()==='2,2,3,3')}
 else{await f(H,'res');const s=await e();ok('sin sartén: ni defensa ni votos, se empanan todos y pierden 1',s.emp.length===4&&s.pts.join()==='2,2,2,2')}
 for(const p of ps)await p.close()}
console.log(mal?'MAL '+mal:'todo bien',er);await b.close();
