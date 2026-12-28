/* ══ Sonidos, todos sintetizados aquí mismo: no hay ni un archivo de audio ══ */
const vibra=x=>{try{if(!Son.mudo)navigator.vibrate?.(x)}catch{}};
const Son=(()=>{const R=Math.random;let ac,sal,eco,ru,F={},mudo=false,frito=null;
 function abre(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();sal=ac.createGain();const c=ac.createDynamicsCompressor();sal.connect(c).connect(ac.destination);
   ru=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
   const n=ac.sampleRate*.7|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const e=b.getChannelData(k);for(let i=0;i<n;i++)e[i]=(R()*2-1)*(1-i/n)**3.6}eco=ac.createConvolver();eco.buffer=b;const g=ac.createGain();g.gain.value=.2;eco.connect(g).connect(sal)}
  if(ac.state!=="running")ac.resume()}
 const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(1e-4,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(1e-4,t+a+d)};
 const sale=(n,o)=>{n.connect(sal);if(o.eco!==0)n.connect(eco)};
 function ruido(f,q,v,a,d,o={}){const t=ac.currentTime+(o.t||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ru;b.type=o.tipo||"bandpass";b.frequency.setValueAtTime(f,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+a+d);b.Q.value=q;env(g,t,v,a,d);s.connect(b).connect(g);sale(g,o);s.loop=true;s.start(t,R());s.stop(t+a+d+.05)}
 function tono(f,f2,v,a,d,o={}){const t=ac.currentTime+(o.t||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.tipo||"sine";s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,v,a,d);let n=s;if(o.vib){const l=ac.createOscillator(),m=ac.createGain();l.frequency.value=o.vib;m.gain.value=f*(o.hon||.02);l.connect(m).connect(s.frequency);l.start(t);l.stop(t+a+d+.05)}if(o.paso){const w=ac.createBiquadFilter();w.type="lowpass";w.frequency.value=o.paso;s.connect(w);n=w}n.connect(g);sale(g,o);s.start(t);s.stop(t+a+d+.05)}
 function cuerda(f,t0,v=.5,o={}){const n=Math.round(ac.sampleRate/f),N=ac.sampleRate*(o.dur||1.4)|0,b=ac.createBuffer(1,N,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=R()*2-1;const k=(o.seca||.994)/2;for(let i=n+1;i<N;i++)d[i]=(d[i-n]+d[i-n-1])*k;
  const s=ac.createBufferSource(),g=ac.createGain(),w=ac.createBiquadFilter(),t=ac.currentTime+t0;s.buffer=b;w.type="lowpass";w.frequency.value=o.brillo||3400;g.gain.setValueAtTime(v,t);s.connect(w).connect(g);sale(g,o);s.start(t)}
 const metal=(f,t,v=.2,d=.7)=>[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]].forEach(([k,g],i)=>tono(f*k,f*k*.995,v*g,.001,d/(1+i*.5),{t}));
 const golpe=(t,f=140,v=.8)=>{tono(f,f*.45,v,.003,.13,{t});ruido(f*8,1.2,v*.5,.001,.05,{t})};
 /* La abuela refunfuña: sílabas con dos formantes, sin decir nada */
 function habla(n=6,f=210,g=1){let t=0;const V=[[730,1250],[480,1900],[300,2300],[480,900],[330,800]];for(let i=0;i<n;i++){const[a,b]=uno(V),T=ac.currentTime+t,d=.08+R()*.07,h=f*(1+(R()-.4)*.28);for(const[q,v]of[[a,.5],[b,.28]]){const s=ac.createOscillator(),w=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(h,T);s.frequency.linearRampToValueAtTime(h*(i===n-1?.75:.96),T+d);w.type="bandpass";w.frequency.value=q;w.Q.value=6;env(e,T,v*.55*g,.015,d);s.connect(w).connect(e);sale(e,{});s.start(T);s.stop(T+d+.08)}if(R()<.5)ruido(3200,1.5,.05*g,.004,.03,{t});t+=d+.03+(R()<.15?.12:0)}}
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
 papel(){for(let i=0;i<6;i++)ruido(2300+R()*3000,1.3,.05+R()*.08,.01,.04+R()*.05,{t:i*.045})},
 tacha(){for(let i=0;i<9;i++)ruido(2700+i*170+R()*300,2.6,.13,.006,.035,{t:i*.032,eco:0});},
 imán(){tono(1500,900,.16,.001,.04,{tipo:"triangle"});ruido(3000,2,.3,.001,.02)},
 toca(){tono(520,760,.18,.002,.05,{tipo:"triangle"});ruido(1800,1.4,.18,.001,.03)},
 taper(i=0){golpe(0,190+i*14,.5);tono(640+i*55,560+i*55,.16,.002,.09,{tipo:"triangle"});ruido(1500,1,.2,.001,.05)},
 bien(){[659.3,784,1046.5].forEach((f,i)=>metal(f,i*.08,.13,.6))},
 moho(){tono(150,88,.3,.03,.42,{tipo:"sawtooth",paso:500,vib:19,hon:.09});for(let i=0;i<5;i++)tono(190+R()*170,420+R()*200,.13,.01,.05,{t:.1+i*.09})},
 sarten(){metal(420,0,.4,1);golpe(0,150,1);ruido(5200,.5,.6,.02,1.4,{t:.1,f2:3200})},
 chup(){for(let i=0;i<16;i++)ruido(3000+R()*4500,2,.1+R()*.2,.002,.03+R()*.03,{t:R()*.7})},
 chancla(){ruido(2600,.6,.05,.1,.12,{f2:900});ruido(1300,.6,2,.001,.07,{t:.2});tono(210,80,1,.001,.08,{t:.2})},
 abuela(n=6){habla(n)},furia(){habla(8,265,1.5);setTimeout(()=>F.chancla(),620)},
 risa(){for(let i=0;i<7;i++){const t=i*.15;for(const[q,v]of[[780,.4],[1300,.24]]){const T=ac.currentTime+t,s=ac.createOscillator(),w=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(330-i*13,T);s.frequency.exponentialRampToValueAtTime(230-i*8,T+.1);w.type="bandpass";w.frequency.value=q;w.Q.value=5;env(e,T,v,.01,.1);s.connect(w).connect(e);sale(e,{});s.start(T);s.stop(T+.2)}ruido(1800,.8,.08,.01,.06,{t:t+.08})}},
 empana(){for(let i=0;i<18;i++)ruido(2000+R()*3800,1.8,.12+R()*.16,.002,.025,{t:i*.028+R()*.02});golpe(.5,120,.8);ruido(4800,.6,.35,.03,.7,{t:.55})},
 aviso(){for(let k=0;k<3;k++){tono(740,740,.18,.01,.12,{t:k*.34,tipo:"sawtooth",paso:1700});tono(523,523,.18,.01,.12,{t:k*.34+.16,tipo:"sawtooth",paso:1700})}},
 chopped(){[196,185,174.6,164.8].forEach((f,i)=>tono(f,f*.98,.24,.02,i>2?.8:.16,{t:i*.2,tipo:"sawtooth",paso:800,vib:6}));ruido(320,1.5,.5,.004,.16,{t:.62});tono(95,60,.6,.003,.2,{t:.62})},
 pillado(){F.sarten();setTimeout(()=>F.charanga(1),350)},
 redoble(s=1.3){const n=s/.045|0;for(let i=0;i<n;i++)ruido(300+R()*80,1.5,.09+i/n*.25,.002,.045,{t:i*.045,eco:0});metal(3000,s,.16,1)},
 campana(){metal(1320,0,.35,1.4);metal(1320,.35,.35,1.6)},
 tiza(){for(let i=0;i<7;i++)ruido(3400+R()*1200,5,.14,.004,.05,{t:i*.09+R()*.03,eco:0})},
 roto(){[0,.05,.12,.2,.31].forEach(t=>metal(1500+R()*2600,t,.16,.3));golpe(0,130,.9);tono(420,95,.2,.02,.75,{t:.2,tipo:"sawtooth",paso:1200})},
 aluminio(){for(let i=0;i<20;i++)ruido(4200+R()*4200,2.2,.05+R()*.13,.002,.03+R()*.03,{t:i*.032+R()*.03})},
 plato(i=0){metal(1150+i*70,0,.2,.8);golpe(0,210,.35)},
 moneda(){metal(2300,0,.13,.4);metal(3050,.08,.13,.5)},
 susurro(){for(let i=0;i<5;i++)ruido(3600+R()*1800,1.6,.09,.02,.07,{t:i*.11,eco:0})},
 pasos(){[[330,0],[415.3,.12],[493.9,.24],[659.3,.36]].forEach(([f,t])=>cuerda(f,t,.4));cuerda(164.8,0,.5)},
 guitarra(){[[164.8,0],[329.6,.16],[349.2,.32],[329.6,.48],[293.7,.64],[261.6,.8],[246.9,.96],[329.6,1.28]].forEach(([f,t])=>cuerda(f,t,.42));[164.8,246.9,329.6,415.3].forEach((f,i)=>cuerda(f,1.6+i*.025,.34));[0,.32,.64,.96,1.28,1.6].forEach(t=>{ruido(1700,1,.35,.001,.03,{t});})},
 fuego(v=0){if(!ac)return;if(!v){if(frito){const f=frito;frito=null;f.g.gain.setTargetAtTime(1e-4,ac.currentTime,.15);setTimeout(()=>f.s.stop(),900)}return}
  if(!frito){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ru;s.loop=true;b.type="highpass";b.frequency.value=2600;g.gain.value=1e-4;s.connect(b).connect(g).connect(sal);s.start();frito={s,g}}frito.g.gain.setTargetAtTime(mudo||document.hidden?1e-4:.03+v*.13,ac.currentTime,.2);if(R()<.3+v*.5&&!mudo)for(let i=0;i<3;i++)ruido(2500+R()*5000,3,.06+v*.2*R(),.001,.025,{t:R()*.2,eco:0})}};
 return{abre,F,get x(){return ac},sal:()=>sal,get mudo(){return mudo},set mudo(x){mudo=x;if(x&&ac)F.fuego(0)},
 toca(n,...a){if(mudo||!ac||ac.state!=="running"||document.hidden)return;try{F[n](...a)}catch(e){console.error(n,e)}}}})();
