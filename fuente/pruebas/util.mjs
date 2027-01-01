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

/* Señales de que un estilo se ha colado donde no era (lo de «París» en negro, 1.24-1.28, y las caras del boletín en rojo): letras que no se leen sobre su propio fondo, caras sin cara y sombras más grandes que la pantalla */
export const raro=p=>p.evaluate(()=>{const n=c=>{const m=c.match(/[\d.]+/g).map(Number);return{r:m.slice(0,3),a:m[3]??1}},lu=r=>r.map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),o=new Set,nom=e=>(e.className||e.tagName)+':'+e.textContent.trim().slice(0,20);
 for(const e of document.querySelectorAll('#app *,#hoja *,#lista *')){if(e.closest('.fant,[hidden]')||!e.getClientRects().length)continue;const s=getComputedStyle(e);
  if(e.matches('.cara')&&!e.closest('.mesa')&&!/url\(/.test(s.backgroundImage))o.add('SIN CARA '+nom(e.parentElement));
  if(!e.closest('.cocip')&&s.boxShadow!=='none'&&s.boxShadow.match(/-?[\d.]+px/g).some(v=>Math.abs(parseFloat(v))>innerWidth))o.add('SOMBRA '+nom(e));
  if(s.textShadow==='none'&&s.position!=='absolute'&&[...e.childNodes].some(t=>t.nodeType===3&&t.data.trim())){let q=e,f;while(q&&q.id!=='app'){const z=getComputedStyle(q);if(z.backgroundImage!=='none')break;const c=n(z.backgroundColor);if(c.a>.9){f=c.r;break}q=q.parentElement}if(f){const a=lu(n(s.color).r),b=lu(f),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<2.6)o.add('NO SE LEE '+nom(e)+' '+k.toFixed(1))}}}
 return[...o]});
