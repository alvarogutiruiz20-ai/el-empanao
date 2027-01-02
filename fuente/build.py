"""Monta index.html a partir de esta carpeta.  Uso: python build.py
Las preguntas están en cole.js y monton.js; los textos de la abuela y del boletín, en textos.js."""
import base64, os
AQUI = os.path.dirname(os.path.abspath(__file__))
def texto(*p): return open(os.path.join(AQUI, *p), encoding='utf8').read()
def dato(tipo, *p): return 'data:%s;base64,%s' % (tipo, base64.b64encode(open(os.path.join(AQUI, *p), 'rb').read()).decode())
def foto(n): return dato('image/webp', 'arte', n + '.webp')
css = texto('estilo.css')
for k, n in {'LILITA': 'lilita-one-latin-400-normal', 'MANO': 'patrick-hand-latin-400-normal', 'NUNITO': 'nunito-latin-wght-normal', 'CIFRAS': 'lobster-cifras'}.items(): css = css.replace('%%' + k + '%%', dato('font/woff2', 'tipografias', n + '.woff2'))
enjs = ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'ab_furia', 'ab_risa', 'ab_ceja', 'tr0', 'tr1', 'tr2', 'tr3', 'tr4', 'tm0', 'tm1', 'tm2', 'tm3', 'tm4', 'chopped', 'papelplata', 'corona', 'fresa', 'limon', 'chuleta', 'empanao', 'cocina', 'portada', 'dentro', 'sarten', 'pizarra', 'horno', 'za_ok', 'za_feliz', 'za_pena', 'ru_cuenco', 'ru_plato', 'ru_luz', 'ru_punta', 'ru_bola', 'pa_tela', 'pa_ro', 'pa_rov', 'pa_ne', 'pa_nev', 'pa_ze', 'pa_zev', 'pa_cero', 'pa_num', 'pa_let', 'ch_2', 'ch_5', 'ch_10', 'cuarto', 'pu_nev', 'pu_hor', 'aula']
# Los dibujos y las voces van como texto suelto, que el navegador no lee hasta que hace falta. Los de la portada, antes del programa, y el resto detrás: así la portada sale sin esperar a que llegue todo
PRIMERO = ['portada', 'empanao', 'cocina']
CAR = os.path.join(AQUI, 'voces', 'cuki'); vocesl = [n[:-4] for n in sorted(os.listdir(CAR)) if n.endswith('.mp3')]
def suelto(k, b): return '<script type="text/plain" id="z_%s">%s</script>\n' % (k, b)
def dib(n): return suelto(n, foto(n).split(',')[1])
antes = ''.join(dib(n) for n in PRIMERO)
detras = ''.join(dib(n) for n in enjs if n not in PRIMERO) + ''.join(suelto('v_' + n, base64.b64encode(open(os.path.join(CAR, n + '.mp3'), 'rb').read()).decode()) for n in vocesl)
import json
js = 'const NOMB=%s,NVOZ=%s;\n' % (json.dumps(enjs, separators=(',', ':')), json.dumps(vocesl, separators=(',', ':'))) + 'const VDUR=' + texto('voces', 'duran.json') + ';\n'
js += '\n'.join(texto(n) for n in ['cajas.js', 'base.js', 'sonido.js', 'musica.js', 'cole.js', 'monton.js', 'textos.js', 'mesa.js', 'combinadas.js', 'pantallas.js', 'tutorial.js', 'escena.js', 'viaje.js', 'voces.js', 'ruleta.js', 'juego.js'])
html = texto('src.html')
for k, v in {'CSS': css, 'MQTT': texto('librerias', 'mqtt.min.js'), 'QR': texto('librerias', 'qrcode.js'), 'JS': js, 'ANTES': antes, 'DETRAS': detras}.items(): html = html.replace('%%' + k + '%%', v)
salida = os.path.join(AQUI, '..', 'index.html')
open(salida, 'w', encoding='utf8', newline='\n').write(html)
print('Listo:', os.path.normpath(salida), len(html))
