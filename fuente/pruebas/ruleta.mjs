/* La ruleta obligatoria: cuándo salta, quién juega, el tope, la votación y las tiradas */
import {b,er,mk,sigue,foto,U} from './util.mjs';
const ok=(n,c)=>console.log(c?'bien ':'MAL  ',n),P=p=>p.evaluate(()=>prueba.P()),es=(p,f)=>p.waitForFunction(f=>prueba.P()?.f===f,f),e=(s)=>H.evaluate(s=>prueba.llama(s),s);
const H=await mk(U,390,780,'localStorage.setItem("em_o",JSON.stringify({v:2,tope:25,chop:false,comb:false,piz:false,dir:false,tapar:0,rul:true}))');await H.click('[data-a="nueva:cole"]');await H.fill('#nombre','Álvaro');await H.click('[data-a=crea]');await H.waitForSelector('.qr');const u=H.url(),ps=[H];for(const n of['Marta','Javi','Dani']){const p=await mk(u);await p.fill('#nombre',n);await p.click('[data-a=entra]');ps.push(p)}
await H.waitForFunction(()=>prueba.P().pl.length===4);await H.click('[data-a=empieza]');for(const p of ps)await es(p,'preg');
await e('P.pl[0].pts=12;finRonda();cambio()');ok('con 12 de 25 todavía no salta',(await P(H)).f==='preg');
await e('[12.5,3,.7,0].forEach((x,i)=>P.pl[i].pts=x);finRonda();cambio()');for(const p of ps)await es(p,'ruleta');ok('salta a la mitad de la meta',true);await H.waitForTimeout(400);
ok('quien está a cero no tiene fichas',!(await ps[3].$('.fis')));ok('sin fichas no se puede apostar',await ps[1].evaluate(()=>document.querySelector('[data-a=tira]').disabled));
await e('window.__d=dado;dado=undefined').catch(()=>{});
const pon=async(p,r,a,...f)=>{for(const x of f)await p.click(`.fis [data-a="ficha:${x}"]`);await p.click(`[data-a="riesgo:${r}"]`);await p.click(`[data-a="jugada:${a}"]`);await p.click('[data-a=tira]')};
await H.waitForTimeout(3200);await H.evaluate(()=>{Math.__r=Math.random;Math.random=()=>17.5/37});
await pon(H,2,'17',1,1,1,1);await pon(ps[1],1,'d2',.5,.2);await H.waitForTimeout(300);ok('espera a que falta',(await P(H)).f==='ruleta');
await pon(ps[2],0,'r',1);for(const p of ps)await es(p,'gira');let s=await P(H);ok('sale el 17',s.num===17);
ok('4 al 17 gana el tope, 12,5; 0,7 a la segunda docena gana 1,4; 0,7 al rojo se pierde; a cero no juega '+JSON.stringify(s.pl.map(p=>p.pts)),s.pl.map(p=>p.pts).join()==='25,4.4,0,0');
ok('no se puede saltar mientras gira',await H.evaluate(async()=>{prueba.P();document.querySelector('[data-a=sig]')?.click();await new Promise(r=>setTimeout(r,300));return prueba.P().f==='gira'}));
await H.waitForTimeout(7300);await foto(H,'ru-gana');await foto(ps[1],'ru-gana2');await sigue(H);for(const p of ps)await es(p,'otra');
for(const[i,p]of ps.entries())await p.click(`[data-a="otra:${i<3?1:0}"]`);await es(H,'recuento');s=await P(H);ok('3 de 4 es 75 %: no hay otra',!s.vot.ok&&s.vot.q===75);await H.waitForTimeout(2600);await foto(H,'ru-no');await sigue(H);await es(H,'acaba');ok('quien ha llegado a la meta gana al cerrar el casino',true);
await e('[13,3,2,1].forEach((x,i)=>P.pl[i].pts=x);P.tir=0;finRonda();cambio()');for(let t=1;t<=3;t++){for(const p of ps)await es(p,'ruleta');if(t===1){await H.waitForTimeout(3300);await e('H.fin=Date.now()-1')}else for(const p of ps)if(await p.$('.fis'))await pon(p,0,'n',.2);await es(H,'gira');s=await P(H);if(t===1)ok('a quien no elige, la zanahoria le pone 1 al rojo',s.rr.every(x=>x.a==='r'&&x.n===1&&x.c));await H.waitForTimeout(7300);await sigue(H);if(t<3){await es(H,'otra');for(const p of ps){await es(p,'otra');await p.click('[data-a="otra:1"]')}await es(H,'recuento');if(t===1){await H.waitForTimeout(2500);await foto(H,'ru-si');await sigue(H)}else await H.waitForFunction(()=>prueba.P().f!=='recuento',null,{timeout:9000})}}
s=await P(H);ok('tres tiradas como mucho y sigue la partida: '+s.f+' '+s.tir,s.tir===3&&s.f==='preg');await e('P.pl[0].pts=14;finRonda();cambio()');ok('no vuelve a saltar',(await P(H)).f==='preg');
await e('P.tir=0;O.rul=false;ajustes();finRonda();cambio()');ok('apagada no salta',(await P(H)).f==='preg');console.log('errores',er);await b.close();
