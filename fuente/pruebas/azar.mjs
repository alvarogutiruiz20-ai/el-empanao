/* Cientos de partidas solo con el motor (sin pantallas), jugando al azar, para cazar bloqueos.  node azar.mjs [partidas] */
import fs from 'fs';import vm from 'vm';
const F=process.env.FUENTE||'/mnt/project-files/empanao/fuente',N=+process.argv[2]||300;let AHORA=1e12;
const el=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:el,apply:()=>el,set:()=>true});
const D=class extends Date{static now(){return AHORA}};
const C=vm.createContext({console,Math,JSON,Date:D,crypto:globalThis.crypto,TextEncoder,TextDecoder,URL,URLSearchParams,setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},sessionStorage:{getItem:()=>null,setItem(){},removeItem(){}},location:{hash:'',hostname:'x',pathname:'/',href:'http://x/',origin:'http://x'},navigator:{},document:el,addEventListener(){},requestAnimationFrame(){},mqtt:el,qrcode:el});C.window=C;
const src=['base.js','cole.js','monton.js','textos.js','mesa.js','combinadas.js'].map(f=>fs.readFileSync(F+'/'+f,'utf8')).join('\n');
vm.runInContext(src+`
;var reparteVoz,yo='';ponReloj=pinta=emite=guardaMesa=reparteVoz=function(){};globalThis.T={jugada:(m,a)=>jugada(m,a),mira,vence,nueva(modo,n,o){O={...SERIE,...o};mesaNueva(modo);P.pl=[...Array(n)].map((_,i)=>({id:(i+'aaaaaaaaaaaa').slice(0,12),n:'J'+i,h:'',on:true,pts:0,ok:false,c:i}));host=true;empieza()},P:()=>P,H:()=>H,TI:()=>Object.keys(PRON).filter(sirve),PRON,asigs:()=>asigs(),cabe:(p,n)=>cabe(p,n),LCOLE,LMON,cambio,saca:saca};`,C);
const T=C.T,r=n=>Math.random()*n|0,al=l=>l[r(l.length)];const st={};const reg=(k,v)=>{(st[k]??=[]).push(v)};
for(let g=0;g<N;g++){const modo=g%2?'cole':'monton',n=2+r(8),o={tope:al([10,15,20]),comb:r(4)>0,chop:r(5)>0,tapar:r(3),piz:r(4)>0,chu:r(4)>0,rev:r(4)>0,dir:r(4)>0};T.nueva(modo,n,o);const cu={},e={bo:0,ga:0,ro:0};let pasos=0,ini=AHORA,ult='';
 while(T.P().f!=='notas'){const P=T.P(),H=T.H();if(++pasos>20000){console.log('BLOQUEO',modo,n,P.f,P.r,JSON.stringify(P.pl));process.exit(1)}
  if(P.t+P.f!==ult){ult=P.t+P.f;cu[P.f]=(cu[P.f]||0)+1;if(P.rev&&P.f==='preg')cu.rev=(cu.rev||0)+1;if(P.f==='res'){if(P.caz)cu.caz=(cu.caz||0)+1;if(P.mal)cu.mal=(cu.mal||0)+1}}
  AHORA+=700;const p=al(P.pl),i=p.id,ot=P.pl.filter(x=>x!==p).map(x=>x.id),a={},f=P.f;H.vis[i]=AHORA;if(r(400)===0)p.on=!p.on||P.pl.filter(x=>x.on).length<=2;
  if(p.on){if(f==='lista'){const l=[];for(let k=0;k<1+r(4);k++){const t=al(T.TI()),o=T.PRON[t],d=al(ot),x=[t,o.m?'*':d,o.n?o.n[0]+r((o.n[1]-o.n[0])/o.n[3]+1)*o.n[3]:0,o.d?al([1,0,-1]):1,o.x==='n'?al(['P','E','G','B']):o.x==='a'?al(T.asigs()):o.x==='p'?al(P.pl.filter(x=>x.id!==d)).id:''];if(!l.some(y=>y[0]+y[1]+y[4]===x[0]+x[1]+x[4]))l.push(x)}a.bm=1;a.bo=r(6)?l:[]}
  if(f==='preg'||f==='pizarra'){const q=T.LCOLE.find(x=>x.t===H.q.t);a.r=[H.q.ti==='gente'?al(P.pl).id:modo==='cole'&&r(100)<60?q.r[0]:al(['a','bolo','7','12','casa','perro']),P.t+'x'];if(r(6)===0)a.ch=al(ot)}
  if(f==='directo')a.d=r(2)?al(ot):'';if(f==='apuesta')a.ap=r(2);if(f==='abre')a.va=r(4)?[]:[al(ot)];if(f==='vota')a.v=[al(P.sa.length?P.sa:ot),r(2)?al(ot):''];if((f==='cuela'||f==='cobro')&&P.da){const d={};for(let k=0;k<P.da.n;k++){const x=al(ot);d[x]=(d[x]||0)+1}a.da=d}
  if(f==='res'&&r(30)===0)a.cer=1;if(i===P.pl[0].id&&r(3)===0)a.sig=1;T.jugada({id:i},a);T.mira()}
  else if(i===P.pl[0].id)p.on=true;
  const Q=T.P();for(const x of Q.pl)if(!(x.pts>=0&&Math.abs(x.pts*10-Math.round(x.pts*10))<1e-6)){console.log('PUNTOS RAROS',modo,Q.f,Q.r,JSON.stringify(x));process.exit(1)}
  if(T.H().fin&&AHORA>T.H().fin)T.vence()}
 const P=T.P(),b=Object.values(P.bo);reg(modo+' rondas a '+o.tope,P.r);if(o.comb){reg('listas',b.length);reg('rotas a mitad',b.filter(x=>x.roto&&x.roto<99).length);reg('ganadas',b.filter(x=>x.ok).length)}for(const k of['caz','mal','cuela','rev','pizarra','directo','sarten'])reg(modo+' '+k,cu[k]||0)}
for(const k in st)console.log(k.padEnd(24),(st[k].reduce((a,b)=>a+b,0)/st[k].length).toFixed(2));
