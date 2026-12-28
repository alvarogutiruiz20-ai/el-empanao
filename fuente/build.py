"""Monta index.html a partir de esta carpeta.  Uso: python build.py
Las preguntas están en cole.js y monton.js; los textos de la abuela y del boletín, en textos.js."""
import base64, os
AQUI = os.path.dirname(os.path.abspath(__file__))
def texto(*p): return open(os.path.join(AQUI, *p), encoding='utf8').read()
def dato(tipo, *p): return 'data:%s;base64,%s' % (tipo, base64.b64encode(open(os.path.join(AQUI, *p), 'rb').read()).decode())
def foto(n): return dato('image/webp', 'arte', n + '.webp')
css = texto('estilo.css')
for k, n in {'LILITA': 'lilita-one-latin-400-normal', 'MANO': 'patrick-hand-latin-400-normal', 'NUNITO': 'nunito-latin-wght-normal'}.items(): css = css.replace('%%' + k + '%%', dato('font/woff2', 'tipografias', n + '.woff2'))
css = ':root{' + ''.join('--%s:url(%s);' % (n, foto(n)) for n in ['cocina', 'dentro', 'sarten', 'pizarra', 'fresa']) + '}\n' + css
enjs = ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'ab_ok', 'ab_furia', 'ab_risa', 'ab_ceja', 'taper', 'moho', 'chopped', 'papelplata', 'corona', 'fresa', 'limon', 'chuleta', 'empanao']
# Cada imagen se convierte una vez en una dirección corta (blob:), para no repetirla entera en cada pantalla
js = 'const ARTE={' + ','.join('%s:"%s"' % (n, foto(n)) for n in enjs) + '};for(const k in ARTE){const b=atob(ARTE[k].split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);ARTE[k]=URL.createObjectURL(new Blob([u],{type:"image/webp"}))}\n'
js += '\n'.join(texto(n) for n in ['base.js', 'sonido.js', 'musica.js', 'cole.js', 'monton.js', 'textos.js', 'mesa.js', 'pantallas.js', 'escena.js', 'juego.js'])
html = texto('src.html')
for k, v in {'CSS': css, 'MQTT': texto('librerias', 'mqtt.min.js'), 'QR': texto('librerias', 'qrcode.js'), 'JS': js}.items(): html = html.replace('%%' + k + '%%', v)
salida = os.path.join(AQUI, '..', 'index.html')
open(salida, 'w', encoding='utf8', newline='\n').write(html)
print('Listo:', os.path.normpath(salida), len(html))
