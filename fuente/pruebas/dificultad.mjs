/* «Cada vez más difícil»: qué niveles salen según lo que lleve quien va ganando, que no vuelve atrás y que sin el ajuste salen mezcladas.  node dificultad.mjs */
import {b,er,mk,U} from './util.mjs';let mal=0;const ok=(t,x)=>{if(!x)mal++;console.log(x?'bien ':'MAL  ',t)};
const p=await mk(U);await p.click('[data-a="nueva:cole"]');await p.fill('#nombre','A');await p.click('[data-a=crea]');await p.waitForSelector('.qr');const e=s=>p.evaluate(s=>prueba.llama(s),s);
await e(`(()=>{for(let i=0;i<3;i++)P.pl.push({id:'00000000000'+(i+1),n:'J'+i,h:'',on:true,pts:3,ok:false,c:i+1});O.comb=false;empieza()})()`);
const mira=(pts,s)=>e(`(()=>{P.x.sube=${s};P.x.tope=25;P.pl[0].pts=${pts};const n={P:0,E:0,B:0};for(let i=0;i<600;i++)n[saca().n]++;for(const k in n)n[k]=Math.round(n[k]/6);return n})()`),t=n=>`primaria ${n.P} %, ESO ${n.E} %, bachiller ${n.B} %`;
await e('H.dif=0');const a=await mira(3,true),m=await mira(12.5,true),z=await mira(23,true),v=await mira(4,true),q=await mira(23,false);
ok('al empezar: '+t(a),a.P>60&&a.B<12);ok('por la mitad: '+t(m),m.P>15&&m.P<40&&m.E>30&&m.B>15);ok('al final: '+t(z),z.P===0&&z.B>60);ok('si pierde puntos no vuelve a primaria: '+t(v),v.P===0);ok('quitado, mezcladas: '+t(q),Math.min(q.P,q.E,q.B)>25);
console.log(mal?'MAL '+mal:'todo bien',er);await b.close();
