import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire('/opt/node22/lib/node_modules/x.js')('playwright');
export const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox',...(process.env.TOQUE?[]:['--autoplay-policy=no-user-gesture-required'])]});
export const er=[],D=process.env.FOTOS||'/tmp/em';fs.mkdirSync(D,{recursive:true});export const U='http://localhost:9100/';
export const mk=async(u=U,w=390,h=780,ini='')=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});if(ini)await c.addInitScript(ini);const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>er.push(e.message+(e.stack||'').slice(0,300)));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&er.push(m.text()));await p.goto(u);return p};
export const foto=(p,n)=>p.screenshot({path:`${D}/${n}.jpg`,type:'jpeg',quality:78});

/* Toca para seguir hasta que cambie la escena */
export const sigue=async p=>{const t=await p.evaluate(()=>prueba.P().t);for(let i=0;i<60;i++){await p.evaluate(()=>document.querySelector('[data-a=sig]')?.click());await p.waitForTimeout(250);if(await p.evaluate(()=>prueba.P().t)!==t)return}throw Error('no sigue')};

/* La ruleta: dónde está cada sitio del tapete en la pantalla, arrastrar una ficha hasta él con el ratón y con el dedo (que la lleva levantada), y tocarlo */
export const sitio=(p,a)=>p.evaluate(a=>prueba.llama(`(()=>{const b=document.querySelector('.pano.vivo .pa').getBoundingClientRect(),[x,y]=dondeS('${a}');return[b.left+b.width*x/100,b.top+b.height*y/100]})()`),a);
const cen=async(p,s)=>{const b=await p.locator(s).boundingBox();return[b.x+b.width/2,b.y+b.height/2]};
export const arrastra=async(p,f,a,sin)=>{const[x,y]=await cen(p,typeof f==='number'?`.cajon [data-f="${f}"]`:f),[u,w]=Array.isArray(a)?a:await sitio(p,a);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y-20);await p.mouse.move(u,w,{steps:4});if(!sin){await p.mouse.up();await p.waitForTimeout(60)}};
export const dedo=async(p,f,a,sin)=>{const c=await p.context().newCDPSession(p),r=await p.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).fontSize)*5.4),[x,y]=await cen(p,typeof f==='number'?`.cajon [data-f="${f}"]`:f),[u,w]=await sitio(p,a),t=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});await t('touchStart',x,y);for(let k=1;k<=6;k++)await t('touchMove',x+(u-x)*k/6,y+(w+r-y)*k/6);if(!sin)await t('touchEnd');await p.waitForTimeout(60);return()=>t('touchEnd')};
export const toca=async(p,a)=>{const[x,y]=await sitio(p,a);await p.mouse.click(x,y);await p.waitForTimeout(60)};
