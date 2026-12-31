"""Monta index.html a partir de esta carpeta.  Uso: python build.py
Las preguntas están en cole.js y monton.js; los textos de la abuela y del boletín, en textos.js."""
import base64, os
AQUI = os.path.dirname(os.path.abspath(__file__))
def texto(*p): return open(os.path.join(AQUI, *p), encoding='utf8').read()
def dato(tipo, *p): return 'data:%s;base64,%s' % (tipo, base64.b64encode(open(os.path.join(AQUI, *p), 'rb').read()).decode())
def foto(n): return dato('image/webp', 'arte', n + '.webp')
css = texto('estilo.css')
for k, n in {'LILITA': 'lilita-one-latin-400-normal', 'MANO': 'patrick-hand-latin-400-normal', 'NUNITO': 'nunito-latin-wght-normal'}.items(): css = css.replace('%%' + k + '%%', dato('font/woff2', 'tipografias', n + '.woff2'))
enjs = ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'ab_furia', 'ab_risa', 'ab_ceja', 'tr0', 'tr1', 'tr2', 'tr3', 'tr4', 'tm0', 'tm1', 'tm2', 'tm3', 'tm4', 'chopped', 'papelplata', 'corona', 'fresa', 'limon', 'chuleta', 'empanao', 'cocina', 'portada', 'dentro', 'sarten', 'pizarra', 'horno', 'za_ok', 'za_feliz', 'za_pena', 'ru_cuenco', 'ru_plato', 'ru_luz', 'ru_bola', 'cuarto', 'pu_nev', 'pu_hor', 'aula']
# Cada imagen se convierte en una dirección corta (blob:) la primera vez que hace falta, para que abrir la app no espere por todas
js = 'const ARTE={},CRUDO={' + ','.join('%s:"%s"' % (n, foto(n).split(',')[1]) for n in enjs) + '};for(const k in CRUDO)Object.defineProperty(ARTE,k,{configurable:true,enumerable:true,get(){const b=atob(CRUDO[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const value=URL.createObjectURL(new Blob([u],{type:"image/webp"}));delete CRUDO[k];Object.defineProperty(ARTE,k,{value});return value}});\n/* La misma conversión, pero sin parar la pantalla */const trae=async k=>{if(k in CRUDO)try{const b=await(await fetch("data:image/webp;base64,"+CRUDO[k])).blob();if(k in CRUDO){delete CRUDO[k];Object.defineProperty(ARTE,k,{value:URL.createObjectURL(b)})}}catch{}return ARTE[k]};\nconst telon=(...l)=>l.forEach(k=>document.documentElement.style.setProperty("--"+k,`url(${ARTE[k]})`));telon("cocina");\n'
# La voz de Cuki: cada frase es un mp3 corto (voces/montar.py)
js += 'const VOZ={' + ','.join('%s:"%s"' % (n[:-4], base64.b64encode(open(os.path.join(AQUI, 'voces', 'cuki', n), 'rb').read()).decode()) for n in sorted(os.listdir(os.path.join(AQUI, 'voces', 'cuki'))) if n.endswith('.mp3')) + '};\nconst VDUR=' + texto('voces', 'duran.json') + ';\n'
js += '\n'.join(texto(n) for n in ['base.js', 'sonido.js', 'musica.js', 'cole.js', 'monton.js', 'textos.js', 'mesa.js', 'pantallas.js', 'tutorial.js', 'escena.js', 'viaje.js', 'voces.js', 'ruleta.js', 'juego.js'])
html = texto('src.html')
for k, v in {'CSS': css, 'MQTT': texto('librerias', 'mqtt.min.js'), 'QR': texto('librerias', 'qrcode.js'), 'JS': js}.items(): html = html.replace('%%' + k + '%%', v)
salida = os.path.join(AQUI, '..', 'index.html')
open(salida, 'w', encoding='utf8', newline='\n').write(html)
print('Listo:', os.path.normpath(salida), len(html))
