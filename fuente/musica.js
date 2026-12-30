/* ══ La música: piezas propias, escritas aquí nota a nota y tocadas en directo (sin archivos de audio) ══
   Cada pieza: p = segundos por paso, n = pasos por compás, m = melodía [nota MIDI, pasos] (0 es silencio), y toca(i, c, t, k) = lo que acompaña en el paso i del compás c */
const Mus=(()=>{const R=Math.random,h=m=>440*2**((m-69)/12);let z=null,vol=2,baja=0,bus,nivel=0;
 const A={Am:[57,60,64,69],G:[55,59,62,67],F:[53,57,60,65],E:[52,56,59,64],Dm:[50,57,62,65],E7:[52,56,62,64],C:[48,55,60,64],A:[57,61,64,69],C7:[48,58,64,67],Bb:[46,58,62,65],Gm:[43,58,62,67],Cm:[48,60,63,67],G7:[43,59,65,67],CM:[48,64,67,71],A7:[45,61,67,69],D7:[50,60,65,69],GG:[43,65,69,71]};
 const I={ /* instrumentos: (nota, cuándo, fuerza, duración) */
  cu:(m,t,v,o)=>Son.cuerda(h(m),t,v,{a:z.g,...o}),
  ras:(c,t,v,ab)=>(ab?[...c].reverse():c).forEach((m,i)=>I.cu(m,t+i*.013,v*(1-i*.08),{dur:.7,seca:.988})),
  pal:(t,v)=>{Son.ruido(1500,1.1,v,.001,.035,{t,a:z.g});Son.ruido(2700,1.4,v*.6,.001,.022,{t:t+.007,a:z.g})},
  caj:(t,v,g)=>{Son.tono(g?98:190,g?52:120,v,.002,g?.14:.06,{t,a:z.g});if(!g)Son.ruido(2400,.8,v*.5,.001,.05,{t,a:z.g})},
  cuch:(t,v)=>{Son.tono(1850,1700,v,.001,.025,{t,tipo:"triangle",a:z.g});Son.tono(2790,2600,v*.4,.001,.016,{t,a:z.g})},
  sil:(m,t,v,d)=>{Son.tono(h(m)*.985,h(m),v,.03,d,{t,vib:5.6,hon:.007,a:z.g});Son.ruido(h(m),9,v*.35,.03,d*.7,{t,a:z.g})},
  tuba:(m,t,v,d=.16)=>Son.tono(h(m),h(m)*.995,v,.012,d,{t,tipo:"sawtooth",paso:h(m)*3.2,a:z.g}),
  tro:(m,t,v,d)=>{Son.tono(h(m)*.99,h(m),v,.018,d,{t,tipo:"sawtooth",paso:h(m)*4.2,vib:5.5,hon:.006,a:z.g})},
  cla:(m,t,v,d)=>Son.tono(h(m),h(m),v,.012,d,{t,tipo:"square",paso:h(m)*2.6,vib:5,hon:.004,a:z.g}),
  flau:(m,t,v,d)=>{const f=h(m)*(1+(R()-.5)*.016);Son.tono(f*.99,f,v,.025,d,{t,tipo:"triangle",a:z.g});Son.ruido(f*2,4,v*.16,.01,.05,{t,a:z.g})},
  org:(m,t,v,d)=>{Son.tono(h(m),h(m),v,.03,d,{t,vib:6,hon:.006,a:z.g});Son.tono(h(m)*2,h(m)*2,v*.3,.03,d*.8,{t,a:z.g})},
  camp:(m,t,v,d=.7)=>{Son.tono(h(m),h(m),v,.002,d,{t,a:z.g});Son.tono(h(m)*4,h(m)*4,v*.18,.001,d*.3,{t,a:z.g})},
  plat:(t,v)=>Son.ruido(7800,.6,v,.001,.05,{t,a:z.g})};
 const pasodoble=(L,f)=>(i,c,t)=>{const a=A[L[c%L.length]];if(i%4===0){I.tuba((i?a[1]-12:a[0])-(a[0]>52?12:0),t,.3*f);if(f>.8)I.caj(t,.35,1)}if(i%4===2){I.ras(a.slice(1),t,.16*f);I.plat(t,.05*f)}if(i===5||i===7||i===6&&c%2)I.cuch(t,.09*f)};
 const RUMBA=["Am","G","F","E","Am","G","F","E","Dm","Am","E7","Am","Dm","Am","E7","Am"];
 const CANTO=[[76,2],[81,2],[81,2],[83,2],[84,4],[83,2],[81,2],[83,3],[81,1],[79,4],[79,2],[81,2],[83,4],[81,2],[81,2],[77,4],[77,2],[79,2],[81,4],[80,6],[0,2],[76,2],[77,2],[76,4],
  [76,2],[81,2],[81,2],[83,2],[84,4],[83,2],[81,2],[86,3],[84,1],[83,4],[79,2],[81,2],[83,4],[84,2],[83,2],[81,4],[77,2],[81,2],[79,2],[77,2],[76,8],[0,8],
  [86,4],[84,2],[81,2],[77,4],[81,4],[84,4],[83,2],[81,2],[76,8],[80,2],[80,2],[83,4],[86,4],[84,2],[83,2],[84,4],[81,4],[0,8],
  [86,2],[86,2],[89,4],[86,4],[84,2],[86,2],[84,2],[83,2],[81,4],[76,4],[81,4],[83,3],[81,1],[80,4],[76,2],[77,2],[80,4],[81,8],[0,8]];
 const PZ={
 /* Rumbita de la abuela: silba mientras cocina */
 cocina:{p:.137,n:16,v:.8,m:CANTO,voz:(m,t,d,w)=>w%2?I.cu(m-12,t,.42):I.sil(m,t,.13,d*.85),toca(i,c,t){const a=A[RUMBA[c%16]];
   if(i===0||i===6||i===10)I.cu(a[0]-(a[0]>52?12:0)+(i===6?7:0),t,.33,{dur:.6,brillo:900});
   if([3,6,10,12,14].includes(i))I.ras(a,t,i===12?.2:.14,i===6||i===14);if(i===4||i===12)I.pal(t,.3);if(i===7||i===15)I.pal(t,.1);if(i===0||i===10)I.caj(t,.38,1);if(i===8)I.caj(t,.16);if(c%16>7&&i%4===2)I.cuch(t,.07)}},
 /* Hilo musical de supermercado, para hacer la compra */
 lista:{p:.148,n:16,v:1.2,m:[[79,3],[76,3],[74,2],[71,4],[0,4],[76,3],[79,3],[77,2],[76,4],[73,4],[74,3],[77,3],[81,2],[84,6],[0,2],[83,3],[81,3],[79,2],[77,4],[74,4],[76,3],[79,3],[83,2],[81,4],[79,4],[76,6],[73,2],[79,8],[77,3],[76,3],[74,2],[77,4],[81,4],[79,3],[77,3],[74,2],[71,8]],
  voz:(m,t,d)=>I.org(m,t,.1,d*.8),toca(i,c,t,k,w){const a=A[["CM","A7","D7","GG"][c%4]];if(i===0||i===8)I.tuba(a[0]-12+12*(a[0]<46),t,.17,.3);if(i===6||i===14)I.tuba(a[0]-5+12*(a[0]<46),t,.12,.14);if([3,6,10,13].includes(i))a.slice(1).forEach(m=>I.camp(m,t,.045,.25));if(i%2===0)I.plat(t,i%4?.035:.018);if([0,3,6,10,12].includes(i))I.cuch(t,.05);
   if(!c&&!i&&w)[[76,0],[72,.28],[67,.56]].forEach(([m,d])=>I.camp(m+12,t+d,.09,.6))}},
 /* Pensar: el tictac y cuatro notas de puntillas */
 pensar:{p:.165,n:12,v:.75,m:[[74,3],[77,2],[76,1],[74,3],[69,3],[0,12],[74,3],[77,2],[76,1],[77,3],[82,3],[0,6],[81,2],[79,1],[76,3],[79,3],[82,2],[81,1],[79,3],[74,3],[77,3],[76,2],[74,1],[69,6],[73,3],[76,2],[79,1],[77,3],[76,3],[74,6],[0,6]],
  voz:(m,t,d,w)=>w%2?I.camp(m,t,.1,.5):I.cu(m,t,.36,{dur:.4,seca:.985}),toca(i,c,t){const b=[50,50,46,45,43,50,45,50][c%8];if(i===0)I.cu(b,t,.48,{dur:.5,seca:.99,brillo:1200});if(i===6)I.cu(b+7,t,.34,{dur:.5,seca:.99,brillo:1200});if(i%3===0)I.cuch(t,i%6?.035:.065);if(c%2&&i===5)I.cu(b+12,t,.2,{dur:.3})}},
 /* Hay chopped: música de espía de barrio */
 espia:{p:.148,n:16,v:.75,m:[[0,64],[76,4],[75,4],[71,8],[67,2],[71,2],[76,4],[78,8],[79,4],[78,4],[75,8],[71,2],[70,2],[71,8],[0,4]],voz:(m,t,d)=>{for(let k=0;k<d-.05;k+=.074)I.cu(m-12,t+k,.24*(1-k*.4),{dur:.25,brillo:4200})},
  toca(i,c,t){const b=[40,0,0,0,43,0,40,0,46,0,45,0,43,0,42,0][i];if(b)I.cu(b,t,.36,{dur:.45,seca:.99,brillo:1500});if(i===4||i===12)I.pal(t,.13);if(i%2===0)I.plat(t,.022);if(c%4===3&&i>11)I.cuch(t,.05)}},
 /* Dentro de la nevera: a ver qué hay */
 nevera:{p:.2,n:8,v:.7,m:[[0,8],[62,2],[65,2],[68,2],[71,2],[0,8],[70,2],[67,2],[64,2],[61,2]],voz:(m,t)=>I.camp(m+12,t,.06,.8),toca(i,c,t){const b=c%4<2?38:37;if(i===0||i===3)I.cu(b,t,.45,{dur:.6,seca:.992,brillo:900});if(i===6)I.cu(b+6,t,.28,{dur:.4,brillo:900});if(!i)[50,53,59].forEach(m=>Son.tono(h(m+(c%4<2?0:-1)),h(m+(c%4<2?0:-1)),.022,.5,1.1,{t,tipo:"triangle",vib:7,hon:.01,a:z.g}))}},
 /* En la sartén: bulería que se va acelerando */
 sarten:{p:.128,n:24,v:.6,m:[[0,48],[77,2],[76,2],[74,2],[72,2],[71,2],[69,2],[68,4],[71,4],[76,4],[72,2],[71,2],[69,2],[67,2],[65,2],[64,2],[65,4],[64,8]],voz:(m,t)=>I.cu(m-12,t,.4,{dur:.5}),
  toca(i,c,t){const k=[0,6,12,16,20].indexOf(i),L=c%2?["Am","G","F","F","E"]:["F","F","E","E","E"];if(k>=0){I.caj(t,.42,1);I.pal(t,.3);if(c%4<2)I.ras(A[L[k]],t,.26,k%2);else if(!(k%2))I.cu(A[L[k]][0],t,.35,{dur:.5,brillo:1100})}else if(i%2===0)I.pal(t,.13);if(i===23||i===11)I.caj(t,.13)}},
 /* Votar: cuchicheo con clarinete y tuba */
 vota:{p:.152,n:16,v:1.15,m:[[72,1],[0,1],[75,1],[0,1],[74,1],[0,1],[72,1],[0,1],[67,2],[68,2],[67,4],[0,8],[71,2],[74,2],[72,2],[71,2],[72,1],[0,1],[75,1],[0,1],[79,1],[0,1],[77,1],[0,1],[75,2],[74,2],[72,4],[71,2],[74,2],[72,4],[0,8]],voz:(m,t,d)=>I.cla(m-12,t,.1,d*.55),
  toca(i,c,t){const a=A[["Cm","G7","Cm","G7"][c%4]];if(i%8===0)I.tuba(a[0]<46?a[0]:a[0]-12,t,.28);if(i%8===4)I.tuba(43,t,.22);if(i%4===2)I.ras(a.slice(1),t,.1);if(i%4===2)I.cuch(t,.05)}},
 /* A la pizarra: la flauta dulce del cole, con su gallo de vez en cuando */
 aula:{p:.19,n:8,v:.7,m:[[77,2],[77,1],[79,1],[81,2],[77,2],[82,2],[81,2],[79,4],[79,2],[79,1],[81,1],[82,2],[79,2],[81,2],[84,2],[81,4],[77,2],[77,1],[79,1],[81,2],[77,2],[82,2],[86,2],[84,4],[84,1],[82,1],[81,1],[79,1],[76,2],[79,2],[77,6],[0,2]],voz:(m,t,d)=>{I.flau(m,t,.15,d*.8);if(R()<.035)Son.tono(h(m)*2,h(m)*2.2,.045,.01,.1,{t:t+d*.5,tipo:"triangle",a:z.g})},
  toca(i,c,t){const a=A[["F","Gm","C","F","F","Bb","C","F"][c%8]];if(i%4===0)I.cu(i?a[1]-12:a[0],t,.4,{dur:.5,brillo:1300});if(i%4===2)I.ras(a.slice(1),t,.14);if(i===0)I.caj(t,.2,1);if(i%2)I.cuch(t,.025)}},
 /* El casino del horno: swing de madrugada, contrabajo andando y clarinete */
 casino:{p:.118,n:12,v:.95,m:[[69,2],[72,1],[76,5],[75,1],[76,3],[74,2],[72,1],[69,6],[0,3],[65,2],[69,1],[74,5],[73,1],[74,3],[71,2],[68,1],[64,6],[0,3],[69,2],[72,1],[76,2],[79,1],[78,2],[77,1],[76,3],[77,2],[74,1],[71,2],[68,1],[69,6],[0,3],[76,2],[80,1],[83,3],[80,3],[81,6],[0,6]],
  voz:(m,t,d,w)=>w%2?I.camp(m,t,.07,.5):I.cla(m-12,t,.1,d*.7),toca(i,c,t){const q=c%8,B=[[45,48,52,51],[50,48,45,44],[50,53,57,56],[52,50,47,44],[45,48,52,51],[50,53,52,47],[45,43,41,40],[45,52,40,44]][q],a=A[["Am","Am","Dm","E7","Am","Dm","E7","Am"][q]];
   if(i%3===0)I.cu(B[i/3]-(B[i/3]>47?12:0),t,.5,{dur:.45,seca:.988,brillo:1000});if(i%3===0||i===5||i===11)I.plat(t,i%6===3?.06:.035);if(i===3||i===9)I.cuch(t,.05);if(i===5&&q%2===0||i===2&&q%2)a.slice(1).forEach(m=>I.camp(m+12,t,.035,.3))}},
 /* Sobremesa: pasodoble bajito mientras se ven los platos */
 mesa:{p:.17,n:8,v:1.15,m:[[72,2],[77,2],[81,2],[77,2],[84,3],[81,1],[77,4],[76,2],[79,2],[82,2],[79,2],[84,3],[82,1],[79,4],[82,2],[81,2],[79,2],[76,2],[79,3],[77,1],[76,4],[77,2],[76,2],[77,2],[79,2],[81,8],[82,3],[81,1],[82,4],[84,3],[81,1],[77,4],[79,2],[82,2],[81,2],[79,2],[77,4],[0,4]],voz:(m,t,d)=>I.cla(m,t,.085,d*.7),toca:pasodoble(["F","F","C7","C7","C7","C7","F","F","Bb","F","C7","F"],.7)},
 /* La fiesta del final */
 fiesta:{p:.158,n:8,v:.95,m:[[76,3],[77,1],[76,2],[74,2],[72,2],[71,1],[72,1],[74,2],[72,2],[71,3],[72,1],[71,2],[69,2],[68,6],[0,2],[76,3],[77,1],[76,2],[80,2],[83,2],[81,1],[80,1],[77,2],[76,2],[77,2],[74,2],[71,2],[68,2],[69,6],[0,2],[73,2],[76,2],[81,3],[80,1],[78,2],[76,2],[73,4],[74,2],[76,2],[80,3],[78,1],[76,2],[74,2],[71,4],[71,2],[74,2],[78,3],[76,1],[74,2],[73,2],[71,4],[73,2],[71,2],[69,2],[71,2],[69,6],[0,2]],
  voz:(m,t,d)=>{I.tro(m,t,.2,d*.75);I.tro(m-(m%12===8||m%12===11?3:4),t,.075,d*.7)},toca:pasodoble(["E","F","E","E","E","E","E7","Am","A","A","E7","E7","E7","E7","A","A"],1)},
 /* Las notas: la rumba del principio, ya de recogida */
 notas:{p:.215,n:16,v:.65,m:CANTO,voz:(m,t,d)=>I.sil(m,t,.11,d*.85),toca(i,c,t){const a=A[RUMBA[c%16]];if(i%2===0)I.cu(i?a[[0,1,2,3,2,3,2,1][i/2]]:a[0]-(a[0]>52?12:0),t,i?.2:.36,{dur:1})}}};
 for(const k in PZ){let s=0;const p=PZ[k];p.e=new Map();for(const[m,d]of p.m){if(m)p.e.set(s,[m,d]);s+=d}p.l=s;if(s%p.n)console.error("Compás cojo en",k,s,p.n)}
 function calla(s=.25){if(!z)return;const g=z.g;g.gain.setTargetAtTime(0,Son.x.currentTime,s/2);setTimeout(()=>g.disconnect(),s*3000+900);z=null}
 function tocaya(ac,hasta,k){while(z.t<hasta){const p=PZ[z.n],t=Math.max(0,z.t-ac.currentTime),e=p.e.get(z.i%p.l),w=z.i/p.l|0;p.toca(z.i%p.n,z.i/p.n|0,t,k,w);if(e)p.voz(e[0],t,e[1]*p.p*k,w);z.i++;z.t+=p.p*k}}
 function pon(n,k=1){const ac=Son.x;if(!ac||ac.state!=="running")return;if(document.hidden||!vol)n=null;
  if(!bus){bus=ac.createGain();bus.gain.value=0;Son.enchufa(bus)}
  const g=[0,.3,.62][vol]*(ac.currentTime<baja?.22:1);if(g!==nivel){bus.gain.setTargetAtTime(g,ac.currentTime,g<nivel?.05:.35);nivel=g}
  if((z?.n||null)!==(n||null)){calla();if(n){z={n,i:0,t:ac.currentTime+.12,g:ac.createGain()};z.g.gain.value=PZ[n].v;z.g.connect(bus)}}
  if(!z)return;if(z.t<ac.currentTime-.3)z.t=ac.currentTime+.06;tocaya(ac,ac.currentTime+.36,k)}
 return{pon,calla,PZ,get vol(){return vol},set vol(x){vol=x},get suena(){return z?.n||""},agacha(s){if(Son.x)baja=Math.max(baja,Son.x.currentTime+s)}}})();
