/* «Cada vez más difícil»: qué niveles salen según lo que lleve quien va ganando, que no vuelve atrás y que sin el ajuste salen mezcladas.  node dificultad.mjs */
import {b,er,mk,U} from './util.mjs';let mal=0;const ok=(t,x)=>{if(!x)mal++;console.log(x?'bien ':'MAL  ',t)};
const p=await mk(U);await p.click('[data-a="nueva:cole"]');await p.fill('#nombre','A');await p.click('[data-a=crea]');await p.waitForSelector('.qr');const e=s=>p.evaluate(s=>prueba.llama(s),s);
await e(`(()=>{for(let i=0;i<3;i++)P.pl.push({id:'00000000000'+(i+1),n:'J'+i,h:'',on:true,pts:3,ok:false,c:i+1});O.comb=false;empieza()})()`);
const mira=(pts,s,a=false)=>e(`(()=>{P.x.sube=${s};P.x.adul=${a};P.x.tope=25;P.pl[0].pts=${pts};const n={P:0,E:0,G:0,B:0,raras:0};for(let i=0;i<1000;i++){const q=saca();n[q.n]++;if(!apta(q,P.x))n.raras++}for(const k in n)n[k]=Math.round(n[k]/10);return n})()`),t=n=>`primaria ${n.P} %, ESO ${n.E} %, cultura general ${n.G} %, bachiller ${n.B} %`;
await e('H.dif=0');const a=await mira(3,true),m=await mira(14,true),z=await mira(25,true),v=await mira(4,true),q=await mira(23,false);
ok('al empezar: '+t(a),a.P>60&&a.B<12);ok('por la mitad: '+t(m),m.P>10&&m.P<30&&m.E>15&&m.G>15&&m.B>20);ok('al final: '+t(z),z.P===0&&z.B>60);ok('si pierde puntos no vuelve a primaria: '+t(v),v.P===0);ok('quitado, mezcladas: '+t(q),Math.min(q.P,q.E,q.G,q.B)>18);
const o=n=>n.G>n.E&&n.E>n.P&&n.P>n.B&&!n.raras;await e('H.dif=0');const s1=await mira(3,true,true),s2=await mira(13,true,true),s3=await mira(24,true,true),s4=await mira(3,false,true);
ok('adulto al empezar: '+t(s1),s1.G>s1.P&&s1.B<4);ok('adulto por la mitad, en el orden que pidió: '+t(s2),o(s2));ok('adulto al final: '+t(s3),s3.G>50&&s3.B<25);ok('adulto sin subir, en el orden que pidió: '+t(s4),o(s4));
ok('dan 1, 2, 2,5 y 3',await e(`(()=>{P.x.pri=true;return ['P','E','G','B'].map(n=>{H.q={n};P.rev=false;const r=[{ok:true,ids:[1]}];puntua(r);return r[0].pt}).join()})()`)==='1,2,2.5,3');
console.log(mal?'MAL '+mal:'todo bien',er);await b.close();
