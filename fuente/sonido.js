/* ══ Sonidos, sintetizados aquí mismo. Lo único grabado es la voz de Cuki (elevenlabs.io), en voces/ ══ */
const vibra=x=>{try{if(!Son.mudo)navigator.vibrate?.(x)}catch{}};
/* Con todos en la misma sala, lo que lleva melodía suena solo en el móvil que lleva la partida: desacompasado sería un horror */
const SOLO={guitarra:1,charanga:1,primaria:1,eso:1,bachiller:1,colegas:1,picante:1,bar:1,andalucía:1,horno:1};
/* Y estos bajan la música un momento para que se oigan */
const AGACHA={guitarra:2.6,charanga:3,pillado:3.6,redoble:1.6,aviso:1.4,chopped:1.6,risa:1.3,furia:1.2,abuela:.8,empana:1.1,roto:1,campana:1,horno:1,bostezo:1.2,nevera:.9,corona:1.2};
const Son=(()=>{const R=Math.random;let ac,pre,ruR,ecoR,sal,eco,ru,F={},mudo=false,frito=null,dice=null,nCuki=0,tA=0;const OIDO={};
 const lee=k=>{const t=atob(VOZ[k]),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return new Promise((si,no)=>ac.decodeAudioData(u.buffer,si,no)).then(b=>OIDO[k]=b)};
 /* El sonido se monta por trozos en los ratos libres de la portada: hacerlo en el primer toque dejaba la pantalla parada. Hasta que alguien toca, ac no existe y nada suena */
 const monta=[()=>{const C=window.AudioContext||window.webkitAudioContext;if(C)pre=new C()},
  ()=>{ruR=pre.createBuffer(1,pre.sampleRate*2,pre.sampleRate);const d=ruR.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1},
  ()=>{const n=pre.sampleRate*.7|0,b=pre.createBuffer(2,n,pre.sampleRate),h=new Float32Array(n);for(let i=0;i<n;i++){const x=1-i/n;h[i]=x*x*x*Math.sqrt(x)}for(let k=0;k<2;k++){const e=b.getChannelData(k);for(let i=0;i<n;i++)e[i]=(R()*2-1)*h[i]}ecoR=b},
  ()=>{sal=pre.createGain();sal.connect(pre.createDynamicsCompressor()).connect(pre.destination);eco=pre.createConvolver();eco.buffer=ecoR;const g=pre.createGain();g.gain.value=.2;eco.connect(g).connect(sal)}];
 const prepara=()=>{const f=monta.shift();if(f)f();if(!pre)monta.length=0;return monta.length};
 function abre(){if(!ac){while(prepara());if(!pre)return;ru=ruR;ac=pre}
  /* En iPhone la web se calla con el interruptor de silencio si no se pide esto (iOS 17 o más) */
  const z=navigator.audioSession,q=mudo&&!Mus.vol?"ambient":"playback";if(z&&z.type!==q)try{z.type=q}catch{}
  if(ac.state!=="running"){tA=Date.now();ac.resume()}}
 const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(1e-4,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(1e-4,t+a+d)};
 const sale=(n,o)=>{n.connect(o.a||sal);if(o.eco!==0&&!o.a)n.connect(eco)};const MC=new Map(),enchufa=n=>{n.connect(sal);n.connect(eco)};
 function ruido(f,q,v,a,d,o={}){const t=ac.currentTime+(o.t||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ru;b.type=o.tipo||"bandpass";b.frequency.setValueAtTime(f,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+a+d);b.Q.value=q;env(g,t,v,a,d);s.connect(b).connect(g);sale(g,o);s.loop=true;s.start(t,R());s.stop(t+a+d+.05)}
 function tono(f,f2,v,a,d,o={}){const t=ac.currentTime+(o.t||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.tipo||"sine";s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,v,a,d);let n=s;if(o.vib){const l=ac.createOscillator(),m=ac.createGain();l.frequency.value=o.vib;m.gain.value=f*(o.hon||.02);l.connect(m).connect(s.frequency);l.start(t);l.stop(t+a+d+.05)}if(o.paso){const w=ac.createBiquadFilter();w.type="lowpass";w.frequency.value=o.paso;s.connect(w);n=w}n.connect(g);sale(g,o);s.start(t);s.stop(t+a+d+.05)}
 function cuerda(f,t0,v=.5,o={}){const q=[f|0,o.dur,o.seca].join();let b=MC.get(q);if(!b){const n=Math.floor(ac.sampleRate/f-.5),fr=ac.sampleRate/f-.5-n,N=ac.sampleRate*(o.dur||1.4)|0;b=ac.createBuffer(1,N,ac.sampleRate);const d=b.getChannelData(0),k=o.seca||.994,m=ac.sampleRate*.05;let s=0;for(let i=0;i<n;i++)s+=d[i]=R()*2-1;for(let i=0;i<n;i++)d[i]-=s/n;
   /* retardo con decimales para que afine también en agudos */for(let i=n+2;i<N;i++)d[i]=(d[i-n]*(1-fr)*.5+d[i-n-1]*.5+d[i-n-2]*fr*.5)*k;for(let i=0;i<m;i++)d[N-1-i]*=i/m;MC.set(q,b)}
  const s=ac.createBufferSource(),g=ac.createGain(),w=ac.createBiquadFilter(),t=ac.currentTime+t0;s.buffer=b;w.type="lowpass";w.frequency.value=o.brillo||3400;g.gain.setValueAtTime(v,t);s.connect(w).connect(g);sale(g,o);s.start(t)}
 const metal=(f,t,v=.2,d=.7)=>[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]].forEach(([k,g],i)=>f*k<19000&&tono(f*k,f*k*.995,v*g,.001,d/(1+i*.5),{t}));
 const golpe=(t,f=140,v=.8)=>{tono(f,f*.45,v,.003,.13,{t});ruido(f*8,1.2,v*.5,.001,.05,{t})};
 /* La abuela refunfuña: sílabas con dos formantes, sin decir nada */
 function habla(n=6,f=210,g=1){let t=0;const V=[[730,1250],[480,1900],[300,2300],[480,900],[330,800]];for(let i=0;i<n;i++){const[a,b]=uno(V),T=ac.currentTime+t,d=.08+R()*.07,h=f*(1+(R()-.4)*.28);for(const[q,v]of[[a,.5],[b,.28]]){const s=ac.createOscillator(),w=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(h,T);s.frequency.linearRampToValueAtTime(h*(i===n-1?.75:.96),T+d);w.type="bandpass";w.frequency.value=q;w.Q.value=6;env(e,T,v*1.25*g,.015,d);s.connect(w).connect(e);sale(e,{});s.start(T);s.stop(T+d+.08)}if(R()<.5)ruido(3200,1.5,.05*g,.004,.03,{t});t+=d+.03+(R()<.15?.12:0)}}
 const trompa=(f,t,d,v=.13)=>{tono(f*.985,f,v,.02,d,{t,tipo:"sawtooth",paso:f*5,vib:5.5,hon:.008});tono(f*2.01,f*2,v*.25,.02,d,{t,tipo:"square",paso:f*6})};
 const bombo=t=>{tono(95,42,.7,.003,.16,{t});},platillo=t=>ruido(7500,.7,.1,.001,.07,{t});
 /* Charanga propia, corta (n vueltas) */
 function charanga(n=1){const b=.17,M=[[392,1],[523.3,1],[659.3,1],[784,2],[659.3,1],[784,2],[880,1],[784,1],[659.3,1],[587.3,2],[659.3,1],[523.3,3]];for(let r=0;r<n;r++){let t=r*17*b;for(const[f,k]of M){trompa(f,t,k*b*.8);trompa(f*.749,t,k*b*.8,.06);t+=k*b}for(let i=0;i<16;i+=2){bombo((r*17+i)*b);platillo((r*17+i+1)*b)}}}
 F={charanga,
 nevera(){golpe(0,75,1);ruido(500,.7,.5,.01,.18,{t:.02});ruido(1400,.5,.16,.15,.9,{t:.1,f2:500});for(let i=0;i<4;i++)metal(1900+R()*1400,.14+i*.06,.05,.3);tono(58,58,.12,.4,1.8,{t:.3,tipo:"triangle"})},
 cierra(){ruido(700,.6,.2,.05,.2);golpe(.22,68,1.3);for(let i=0;i<5;i++)metal(1700+R()*1700,.25+i*.05,.06,.35)},
 pita(k=0){tono(2050,2050,.13+k*.02,.004,.09,{tipo:"square",paso:4200,eco:0});tono(2050,2050,.13+k*.02,.004,.09,{t:.15,tipo:"square",paso:4200,eco:0})},
 tic(){ruido(3800,5,.1,.001,.02,{eco:0})},
 posit(){ruido(1800,.8,1,.001,.05);tono(170,70,.6,.002,.08);ruido(3500,1.2,.18,.01,.09,{t:.06})},
 papel(){for(let i=0;i<6;i++)ruido(2300+R()*3000,1.3,.1+R()*.12,.01,.04+R()*.05,{t:i*.045})},
 tacha(){for(let i=0;i<9;i++)ruido(2700+i*170+R()*300,2.6,.24,.006,.035,{t:i*.032,eco:0});},
 imán(){tono(1500,900,.16,.001,.04,{tipo:"triangle"});ruido(3000,2,.3,.001,.02)},
 toca(){tono(520,760,.18,.002,.05,{tipo:"triangle"});ruido(1800,1.4,.18,.001,.03)},
 taper(i=0){golpe(0,190+i*14,.5);tono(640+i*55,560+i*55,.16,.002,.09,{tipo:"triangle"});ruido(1500,1,.2,.001,.05)},
 bien(){[659.3,784,1046.5].forEach((f,i)=>metal(f,i*.08,.13,.6))},
 moho(){tono(150,88,.3,.03,.42,{tipo:"sawtooth",paso:500,vib:19,hon:.09});for(let i=0;i<5;i++)tono(190+R()*170,420+R()*200,.13,.01,.05,{t:.1+i*.09})},
 sarten(){metal(420,0,.4,1);golpe(0,150,1);ruido(5200,.5,.6,.02,1.4,{t:.1,f2:3200})},
 chup(){for(let i=0;i<16;i++)ruido(3000+R()*4500,2,.1+R()*.2,.002,.03+R()*.03,{t:R()*.7})},
 chancla(){ruido(2600,.6,.05,.1,.12,{f2:900});ruido(1300,.6,2,.001,.07,{t:.2});tono(210,80,1,.001,.08,{t:.2})},
 abuela(n=6){habla(n)},furia(){habla(8,265,1.5);setTimeout(()=>F.chancla(),620)},
 risa(){for(let i=0;i<7;i++){const t=i*.15;for(const[q,v]of[[780,.4],[1300,.24]]){const T=ac.currentTime+t,s=ac.createOscillator(),w=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(330-i*13,T);s.frequency.exponentialRampToValueAtTime(230-i*8,T+.1);w.type="bandpass";w.frequency.value=q;w.Q.value=5;env(e,T,v*2,.01,.1);s.connect(w).connect(e);sale(e,{});s.start(T);s.stop(T+.2)}ruido(1800,.8,.08,.01,.06,{t:t+.08})}},
 empana(){for(let i=0;i<18;i++)ruido(2000+R()*3800,1.8,.12+R()*.16,.002,.025,{t:i*.028+R()*.02});golpe(.5,120,.8);ruido(4800,.6,.35,.03,.7,{t:.55})},
 aviso(){for(let k=0;k<3;k++){tono(740,740,.18,.01,.12,{t:k*.34,tipo:"sawtooth",paso:1700});tono(523,523,.18,.01,.12,{t:k*.34+.16,tipo:"sawtooth",paso:1700})}},
 chopped(){[196,185,174.6,164.8].forEach((f,i)=>tono(f,f*.98,.24,.02,i>2?.8:.16,{t:i*.2,tipo:"sawtooth",paso:800,vib:6}));ruido(320,1.5,.5,.004,.16,{t:.62});tono(95,60,.6,.003,.2,{t:.62})},
 pillado(){F.sarten();if(host)setTimeout(()=>F.charanga(1),350)},
 redoble(s=1.3){const n=s/.045|0;for(let i=0;i<n;i++)ruido(300+R()*80,1.5,.09+i/n*.25,.002,.045,{t:i*.045,eco:0});metal(3000,s,.16,1)},
 campana(){metal(1320,0,.35,1.4);metal(1320,.35,.35,1.6)},
 tiza(){for(let i=0;i<7;i++)ruido(3400+R()*1200,5,.14,.004,.05,{t:i*.09+R()*.03,eco:0})},
 roto(){[0,.05,.12,.2,.31].forEach(t=>metal(1500+R()*2600,t,.16,.3));golpe(0,130,.9);tono(420,95,.2,.02,.75,{t:.2,tipo:"sawtooth",paso:1200})},
 aluminio(){for(let i=0;i<20;i++)ruido(4200+R()*4200,2.2,.05+R()*.13,.002,.03+R()*.03,{t:i*.032+R()*.03})},
 plato(i=0){metal(1150+i*70,0,.2,.8);golpe(0,210,.35)},
 /* El casino: una ficha suena más aguda cuanto más alto es el montón */
 ficha(n=1){const k=1+n*.05;[0,.028].forEach((t,i)=>{tono((2650+i*420)*k,(2500+i*400)*k,.16,.001,.035,{t,tipo:"triangle"});ruido(5200,2.4,.24,.001,.018,{t})})},
 fichas(){for(let i=0;i<7;i++){const t=i*.045+R()*.02;tono(2500+R()*900,2350+R()*800,.12,.001,.03,{t,tipo:"triangle"});ruido(5000+R()*900,2.4,.2,.001,.018,{t})}golpe(.33,150,.4)},
 rastrillo(){ruido(1500,.8,.24,.05,.3,{f2:2600});for(let i=0;i<6;i++)tono(2300+R()*700,2100+R()*600,.07,.001,.03,{t:.06+i*.05,tipo:"triangle"})},
 casino(){[1046.5,1318.5,1568,2093].forEach((f,i)=>metal(f,i*.07,.1,.5));for(let i=0;i<4;i++)tono(2500+R()*600,2400+R()*500,.1,.001,.03,{t:.36+i*.05,tipo:"triangle"})},
 premio(){[784,988,1174.7,1568].forEach((f,i)=>metal(f,i*.09,.17,.7));for(let i=0;i<14;i++)metal(2200+R()*1500,.35+i*.055,.07,.25)},
 /* La bola rueda por el aro cada vez más despacio, choca con un tope, pega sus botes y se queda en su casilla. J viene de tiro(): suena justo cuando se ve */
 ruleta(J){const{td,t1,tq,golpes}=J,G=(t,v)=>{tono(2300+R()*300,1700,v,.001,.05,{t,tipo:"triangle"});tono(3900+R()*500,3100,v*.4,.001,.03,{t,tipo:"triangle"});ruido(3400,2,v*1.1,.001,.022,{t})};
  ruido(1150,1.1,.13,.25,td-.2,{f2:520,eco:0});ruido(300,.9,.12,.3,td+.4,{f2:170,eco:0});let t=.05;while(t<td){const u=t/td;tono(1250+R()*260-u*350,1050-u*250,.035+.03*u,.001,.02,{t,tipo:"triangle",eco:0});t+=.035+.075*u*u}
  ruido(520,1.2,.08,.02,t1-td,{t:td,f2:900,eco:0});golpes.forEach((g,i)=>G(g,[.17,.26,.2,.15,.1][i]));G(tq,.12);G(tq+.09,.06);for(let k=0;k<5;k++)tono(1900,1700,.02,.001,.015,{t:tq+.3+k*.2+k*k*.02,tipo:"triangle",eco:0})},
 /* Dice una frase grabada (Cuki o la abuela). Una nueva corta la de antes */
 cuki(k){if(!VOZ[k])return;const n=++nCuki,va=b=>{if(n!==nCuki||mudo||document.hidden)return;F.calla();const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=1.25;s.connect(g).connect(sal);s.start();dice={s,g};s.onended=()=>{if(dice?.s===s)dice=null};Mus.agacha(b.duration+.15)};
  const b=OIDO[k];if(b)va(b);else lee(k).then(va).catch(()=>{})},
 calla(){if(dice){const d=dice,t=ac.currentTime;dice=null;d.g.gain.setTargetAtTime(1e-4,t,.03);d.s.stop(t+.2)}},
 vuelo(){ruido(240,.8,.5,.5,.6,{f2:1100})},
 campanilla(){metal(1568,0,.22,1);metal(2093,.09,.24,1.3)},
 portón(x){if(x){ruido(420,.8,.4,.02,.2);golpe(.16,84,1);return}metal(720,0,.07,.3);ruido(260,.9,.5,.08,.4,{f2:620});golpe(.34,66,.9);ruido(3800,.5,.14,.2,.9,{t:.3,f2:1500})},
 moneda(){metal(2300,0,.13,.4);metal(3050,.08,.13,.5)},
 susurro(){for(let i=0;i<5;i++)ruido(3600+R()*1800,1.6,.09,.02,.07,{t:i*.11,eco:0})},
 pasos(){[[330,0],[415.3,.12],[493.9,.24],[659.3,.36]].forEach(([f,t])=>cuerda(f,t,.4));cuerda(164.8,0,.5)},
 guitarra(){[[164.8,0],[329.6,.16],[349.2,.32],[329.6,.48],[293.7,.64],[261.6,.8],[246.9,.96],[329.6,1.28]].forEach(([f,t])=>cuerda(f,t,.42));[164.8,246.9,329.6,415.3].forEach((f,i)=>cuerda(f,1.6+i*.025,.34));[0,.32,.64,.96,1.28,1.6].forEach(t=>{ruido(1700,1,.35,.001,.03,{t});})},
 /* Lo que hace cada dedo */
 atrás(){ruido(900,.8,.22,.02,.09,{f2:420});tono(300,210,.1,.004,.07)},
 rueda(){[0,.05].forEach(t=>{ruido(2600,4,.22,.001,.02,{t,eco:0});tono(900,800,.06,.001,.02,{t,tipo:"square",paso:1500,eco:0})})},
 luz(x){tono(x?420:640,x?640:400,.13,.002,.06,{tipo:"triangle"});ruido(2100,2,.3,.001,.025)},
 gas(){[0,.16,.32].forEach(t=>ruido(4200,3,.28,.001,.018,{t}));ruido(300,.5,.8,.05,.45,{t:.4,f2:700});tono(70,110,.35,.05,.3,{t:.4})},
 cartas(){for(let i=0;i<4;i++)ruido(1900+i*500,1.1,.14,.006,.04,{t:i*.05});ruido(700,.7,.3,.04,.3,{t:.22,f2:3800})},
 timbre(){metal(784,0,.2,.7);metal(622.3,.24,.2,1)},
 plof(){tono(210,62,.55,.003,.13);ruido(620,.8,.6,.003,.09);ruido(1500,.9,.16,.004,.12,{t:.05,f2:500})},
 puerta(){ruido(520,3,.1,.12,.3,{f2:900});golpe(.4,80,.9);metal(2100,.45,.03,.2)},
 apaga(){tono(330,120,.13,.01,.32,{tipo:"triangle"});ruido(1300,.5,.2,.02,.32,{f2:250});golpe(.42,72,.8)},
 quien(h=0){const f=196*2**((h*5%12)/12);for(const[q,v]of[[620,.4],[1150,.22]]){const T=ac.currentTime,s=ac.createOscillator(),w=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(f,T);s.frequency.exponentialRampToValueAtTime(f*1.35,T+.13);w.type="bandpass";w.frequency.setValueAtTime(q*.8,T);w.frequency.linearRampToValueAtTime(q*1.3,T+.1);w.Q.value=5;env(e,T,v*2.6,.012,.12);s.connect(w).connect(e);sale(e,{});s.start(T);s.stop(T+.2)}},
 pincha(){ruido(5200,3,.35,.001,.03);metal(2650,.005,.1,.35);ruido(700,.8,.5,.002,.06,{t:.03})},
 huele(){[0,.2,.4].forEach((t,i)=>ruido(1900+i*200,1.3,.2,.05,.07,{t,f2:3300}))},
 goma(){for(let i=0;i<4;i++)ruido(i%2?1200:900,3,.24,.02,.05,{t:i*.075,eco:0})},
 lapiz(){ruido(3000+R()*1500,3,.055,.004,.03,{eco:0})},
 cámara(){ruido(3500,1.5,.5,.001,.02);ruido(1500,1,.35,.001,.05,{t:.07});tono(1200,1900,.05,.01,.12,{t:.16})},
 horno(){[0,.09,.18,.27,.36,.45].forEach(t=>metal(2093,t,.12,.25));metal(1568,.6,.22,1.3)},
 vale(){tono(520,780,.14,.004,.07,{tipo:"triangle"});tono(780,1040,.12,.004,.1,{t:.07,tipo:"triangle"})},
 sello(){golpe(0,92,1.1);ruido(900,.7,.7,.001,.06);ruido(2600,1.5,.1,.02,.07,{t:.08})},
 punto(k=0){tono(620*2**(k*2/12),930*2**(k*2/12),.16,.003,.07,{tipo:"triangle"});ruido(3200,1.8,.26,.001,.03)},
 escribe(s=1){for(let t=0;t<s;t+=.075+R()*.07){ruido(3300+R()*1500,5,.12+R()*.06,.003,.045,{t,eco:0});if(R()<.4)tono(250,190,.1,.001,.02,{t,eco:0})}},
 boli(s=.5){for(let t=0;t<s;t+=.05+R()*.03)ruido(2500+R()*1400,3,.08,.006,.03,{t,eco:0})},
 vuelta(){ruido(500,.7,.28,.12,.22,{f2:2200});ruido(700,.7,.7,.003,.1,{t:.52});ruido(5200,.5,.5,.01,.7,{t:.53,f2:3000})},
 bostezo(){for(const[q,v]of[[520,.36],[950,.2]]){const T=ac.currentTime,s=ac.createOscillator(),w=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(120,T);s.frequency.linearRampToValueAtTime(205,T+.45);s.frequency.linearRampToValueAtTime(92,T+1.25);w.type="bandpass";w.frequency.setValueAtTime(q*.6,T);w.frequency.linearRampToValueAtTime(q*1.35,T+.5);w.frequency.linearRampToValueAtTime(q*.55,T+1.2);w.Q.value=5;env(e,T,v,.3,.95);s.connect(w).connect(e);sale(e,{});s.start(T);s.stop(T+1.4)}},
 eructo(){tono(105,68,.4,.02,.42,{tipo:"sawtooth",paso:520,vib:31,hon:.2});ruido(300,1.5,.35,.02,.35)},
 eh(){habla(2,128,1.1)},
 mosca(){tono(215,190,.035,.08,.5,{tipo:"sawtooth",paso:1500,vib:11,hon:.05,eco:0})},
 plaf(){ruido(1300,.6,1.6,.001,.06);golpe(0,150,.8);tono(900,190,.1,.01,.25,{t:.09,tipo:"triangle"})},
 pela(){for(let i=0;i<13;i++)ruido(3800+i*260+R()*1500,2.2,.06+R()*.12,.002,.03,{t:i*.027});},
 corona(){tono(1500,420,.12,.02,.5,{tipo:"triangle"});metal(1046.5,.62,.3,1.1);metal(1568,.68,.22,1.2)},
 /* Cada tipo de pregunta tiene su firma */
 primaria(){[[1046.5,0],[1318.5,.11],[1568,.22],[1318.5,.33]].forEach(([f,t])=>{tono(f,f,.13,.001,.22,{t});tono(f*3.9,f*3.9,.03,.001,.07,{t})})},
 eso(){for(let i=0;i<16;i++)metal(i%2?1760:1660,i*.035,.05,.14)},
 bachiller(){[[220,0],[261.6,.07],[329.6,.14],[440,.21],[415.3,.42]].forEach(([f,t])=>cuerda(f,t,.4,{brillo:6000}))},
 colegas(){[330,300,280].forEach((f,i)=>tono(f*1.2,f,.12,.01,.06,{t:i*.1,tipo:"sawtooth",paso:900,vib:9,hon:.06}))},
 picante(){tono(900,1900,.11,.05,.2);tono(1000,2100,.11,.04,.13,{t:.34});tono(2100,850,.11,.01,.32,{t:.5})},
 bar(){metal(1870,0,.16,.6);metal(2240,.03,.14,.7);ruido(2600,.8,.1,.05,.35,{t:.14,f2:900})},
 andalucía(){[0,.09,.15,.21,.36,.45,.51,.57,.72].forEach((t,i)=>{tono(i%4?1500:1150,i%4?1400:1080,.14,.001,.025,{t,tipo:"triangle"});ruido(2800,2,.16,.001,.02,{t})})},
 fuego(v=0){if(!ac)return;if(!v){if(frito){const f=frito;frito=null;f.g.gain.setTargetAtTime(1e-4,ac.currentTime,.15);setTimeout(()=>f.s.stop(),900)}return}
  if(!frito){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ru;s.loop=true;b.type="highpass";b.frequency.value=2600;g.gain.value=1e-4;s.connect(b).connect(g).connect(sal);s.start();frito={s,g}}frito.g.gain.setTargetAtTime(mudo||document.hidden?1e-4:.03+v*.13,ac.currentTime,.2);if(R()<.3+v*.5&&!mudo)for(let i=0;i<3;i++)ruido(2500+R()*5000,3,.06+v*.2*R(),.001,.025,{t:R()*.2,eco:0})}};
 return{duerme(x){if(!ac)return;if(x)ac.suspend();else ac.resume()},abre,prepara,F,ruido,tono,cuerda,enchufa,get x(){return ac},sal:()=>sal,get mudo(){return mudo},set mudo(x){mudo=x;if(x&&ac){F.fuego(0);nCuki++;F.calla()}},
 /* Deja sus frases listas antes de que hagan falta */
 afina(){if(ac)Object.keys(VOZ).reduce((p,k)=>p.then(()=>OIDO[k]||lee(k)).catch(()=>{}),Promise.resolve())},calla(){nCuki++;if(ac)F.calla()},
 toca(n,...a){if(mudo||!ac||document.hidden)return;
  /* el primer toque: el sonido tarda un instante en arrancar, se le espera */
  if(ac.state!=="running"){if(Date.now()-tA<300){const t=tA;tA=0;ac.resume().then(()=>{if(Date.now()-t<1200)Son.toca(n,...a)}).catch(()=>{})}return}if(!host&&SOLO[n]&&P)return;if(AGACHA[n])Mus.agacha(AGACHA[n]);try{F[n](...a)}catch(e){console.error(n,e)}}}})();
