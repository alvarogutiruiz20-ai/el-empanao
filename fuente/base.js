/* ══ Utilidades y conexión ══ */
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const hex=b=>[...b].map(x=>x.toString(16).padStart(2,"0")).join(""),azar=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const caja=s=>({lee(k,d){try{return JSON.parse(s().getItem("em_"+k))??d}catch{return d}},pon(k,v){try{v==null?s().removeItem("em_"+k):s().setItem("em_"+k,JSON.stringify(v))}catch{}}}),rato=caja(()=>sessionStorage);
/* En la app, lo guardado vive en la propia app y no solo en la página: si otro juego ocupa el puerto 8765, la página cambia de dirección y el navegador lo olvidaría todo */
const CAJON=(a=>a?.lee&&{getItem:k=>a.lee(k)||localStorage.getItem(k),setItem(k,v){a.guarda(k,v);localStorage.setItem(k,v)},removeItem(k){a.guarda(k,"null");localStorage.removeItem(k)}})(window.EmpanaoApp),disco=caja(()=>CAJON||localStorage);
if(CAJON)try{for(const k of Object.keys(localStorage))if(k.startsWith("em_")&&!window.EmpanaoApp.lee(k))window.EmpanaoApp.guarda(k,localStorage.getItem(k))}catch{}
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},uno=a=>a[Math.random()*a.length|0];
const lista=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" y "+l.at(-1);
/* Las librerías van dentro de la página, pero no se leen hasta que hacen falta */
let puestas=false;function librerias(){if(puestas)return;puestas=true;const e=document.createElement("script");e.textContent=document.getElementById("libs").textContent;document.head.append(e);document.getElementById("libs").remove()}
/* En los ratos libres se leen en segundo plano; si alguien entra a una partida antes, librerias las pone al momento */
function traeLibrerias(){if(puestas)return;const e=document.createElement("script"),t=document.getElementById("libs");e.src=URL.createObjectURL(new Blob([t.textContent],{type:"text/javascript"}));e.onload=()=>{if(!puestas){puestas=true;t.remove()}};document.head.append(e)}
/* Mensajes cifrados por dos servidores públicos a la vez. La clave va en el enlace, detrás de la almohadilla, y no sale de los móviles.
   En la app de Android, el móvil que crea la partida puede hacer de servidor por wifi, sin internet: los demás abren la página que sirve, en /w. */
const APP=window.EmpanaoApp,LOCAL=!APP&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const SERV=LOCAL?["ws://127.0.0.1:9101","ws://127.0.0.1:9102"]:["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const WEB="https://alvarogutiruiz20-ai.github.io/el-empanao/",porWifi=()=>APP?!!P?.wifi:location.pathname==="/w";
function redWifi(sec,host,llega,listo){let w,vivo=true,t=0;
 const abre=()=>{w=new WebSocket(`ws://${location.host}/ws/${sec}/${host?"h":"c"}`);w.onopen=listo;w.onmessage=e=>{try{llega(JSON.parse(e.data))}catch(x){console.error(x)}};w.onclose=()=>{if(vivo)t=setTimeout(abre,1200)}};abre();
 return{on:()=>w.readyState===1,corta(){clearTimeout(t);w.onclose=w.onmessage=null;w.close();abre()},fin(){vivo=false;clearTimeout(t);w.close();APP?.wifi(false)},di(o){if(w.readyState===1)w.send(JSON.stringify(o))}}}
async function red(sec,host,llega,listo){
 if(APP)APP.wifi(porWifi());
 if(porWifi())return redWifi(sec,host,llega,listo);
 const te=new TextEncoder,h=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode(s+sec)));
 const sala="empanao/"+hex(await h("sala:")).slice(0,32),key=await crypto.subtle.importKey("raw",await h("clave:"),"AES-GCM",false,["encrypt","decrypt"]),oye=sala+(host?"/c":"/h"),dice=sala+(host?"/h":"/c");
 librerias();const cs=SERV.map(u=>{const c=mqtt.connect(u,{clientId:"em"+azar(9),reconnectPeriod:1500,connectTimeout:9000,keepalive:30,clean:true,queueQoSZero:false});
  c.on("connect",()=>{c.subscribe(oye,{qos:0});setTimeout(listo,150)});c.on("error",()=>{});
  c.on("message",async(_,d)=>{let o;try{d=new Uint8Array(d);o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},key,d.slice(12))))}catch{return}llega(o)});return c});
 return{on:()=>navigator.onLine!==false&&cs.some(c=>c.connected),corta(){cs.forEach(c=>c.stream?.destroy?.())},fin(){cs.forEach(c=>c.end(true))},
  async di(o){const iv=crypto.getRandomValues(new Uint8Array(12)),e=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,te.encode(JSON.stringify(o)))),m=new Uint8Array(12+e.length);m.set(iv);m.set(e,12);for(const c of cs)if(c.connected)c.publish(dice,m,{qos:0})}}}
