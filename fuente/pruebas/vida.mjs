import {b,er,mk,foto,U} from './util.mjs';
const p=await mk(U);await p.evaluate(()=>document.body.click());await p.waitForTimeout(400);await foto(p,'c0');await p.waitForTimeout(1200);await foto(p,'c1');await p.evaluate(()=>document.querySelector('[data-a=masc]').click());await p.waitForTimeout(400);await foto(p,'c2');
await p.waitForTimeout(1500);const m=await p.evaluate(()=>{const e=document.querySelector('#mosca');const r=e.hidden;e.click();return r});await p.waitForTimeout(260);await foto(p,'c3');console.log('mosca oculta',m,'música',await p.evaluate(()=>[prueba.Son.x?.state]));
await p.click('#mudo');await p.waitForTimeout(400);await foto(p,'c4');await p.click('[data-a="mus:1"]');await p.click('#salida [data-a=quedo]');
await p.click('[data-a="nueva:cole"]');await p.fill('#nombre','Ana');await p.waitForTimeout(300);await foto(p,'c5');console.log(await p.evaluate(()=>document.querySelector('.masc')?1:0));console.log([...new Set(er)]);await b.close();
