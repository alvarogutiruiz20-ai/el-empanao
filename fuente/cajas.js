/* ══ Los dibujos y las voces, que van en la página como texto suelto (build.py) ══
   Cada dibujo se convierte en una dirección corta (blob:) la primera vez que hace falta */
const ARTE={},VOZ={},cruda=k=>document.getElementById("z_"+k);
/* La portada sale antes de que llegue el final de la página. Quien necesite el resto espera a esto */
let entera=document.readyState!=="loading",faltaba=false;const cargado=entera?Promise.resolve():new Promise(y=>document.addEventListener("DOMContentLoaded",()=>{entera=true;y()},{once:true}));
const fijo=(k,value)=>{cruda(k)?.remove();Object.defineProperty(ARTE,k,{value});return value};
for(const k of NOMB)Object.defineProperty(ARTE,k,{configurable:true,enumerable:true,get(){const e=cruda(k);if(!e){faltaba=true;return""}const b=atob(e.textContent),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return fijo(k,URL.createObjectURL(new Blob([u],{type:"image/webp"})))}});
for(const k of NVOZ)Object.defineProperty(VOZ,k,{enumerable:true,get:()=>cruda("v_"+k)?.textContent||""});
/* La misma conversión, pero sin parar la pantalla */
const trae=async k=>{if(!cruda(k))await cargado;const e=cruda(k);if(e)try{const b=await(await fetch("data:image/webp;base64,"+e.textContent)).blob();if(cruda(k))fijo(k,URL.createObjectURL(b))}catch{}return ARTE[k]};
const telon=(...l)=>l.forEach(k=>document.documentElement.style.setProperty("--"+k,`url(${ARTE[k]})`));telon("cocina");
