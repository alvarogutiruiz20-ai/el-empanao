import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire('/opt/node22/lib/node_modules/x.js')('playwright');
export const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
export const er=[],D=process.env.FOTOS||'/tmp/em';fs.mkdirSync(D,{recursive:true});export const U='http://localhost:9100/';
export const mk=async(u=U,w=390,h=780,ini='')=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});if(ini)await c.addInitScript(ini);const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>er.push(e.message+(e.stack||'').slice(0,300)));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&er.push(m.text()));await p.goto(u);return p};
export const foto=(p,n)=>p.screenshot({path:`${D}/${n}.jpg`,type:'jpeg',quality:78});

/* Toca para seguir hasta que cambie la escena */
export const sigue=async p=>{const t=await p.evaluate(()=>prueba.P().t);for(let i=0;i<60;i++){await p.evaluate(()=>document.querySelector('[data-a=sig]')?.click());await p.waitForTimeout(250);if(await p.evaluate(()=>prueba.P().t)!==t)return}throw Error('no sigue')};
