"""Saca los iconos: la cara del empanao en grande.  Uso: python3 icono.py"""
import os
from PIL import Image, ImageDraw, ImageEnhance
A = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(A, '..'); W = os.path.join(F, '..'); R = os.path.join(F, 'android', 'res', 'mipmap-xxxhdpi')
m = Image.open(os.path.join(F, 'arte', 'empanao.webp')).convert('RGBA')
CX, CY, LADO = .5, .425, .6   # centro de la cara y ancho del recorte, sobre el ancho y alto del dibujo
def cara(n, zoom=1):
    """Recorte cuadrado de n píxeles alrededor de la cara"""
    l = m.width * LADO / zoom; x, y = m.width * CX - l / 2, m.height * CY - l / 2
    c = m.transform((n, n), Image.AFFINE, (l / n, 0, x, 0, l / n, y), Image.BICUBIC); a = c.getchannel('A')
    c = ImageEnhance.Contrast(ImageEnhance.Brightness(c.convert('RGB')).enhance(1.16)).enhance(1.06).convert('RGBA')   # más dorado, para que de lejos no se vea marrón
    c.putalpha(a); return c
def rayos(n):
    o = Image.new('RGBA', (n * 2, n * 2), (245, 184, 48, 255)); d = ImageDraw.Draw(o)
    for k in range(12): d.pieslice((-n, -n, 3 * n, 3 * n), k * 30, k * 30 + 15, fill=(255, 211, 92, 255))
    return o.resize((n, n), Image.LANCZOS)
g = rayos(512); g.alpha_composite(cara(512)); g = g.convert('RGB')
g.save(os.path.join(W, 'icono.png')); g.resize((192, 192), Image.LANCZOS).save(os.path.join(R, 'icono.png'))
# En Android el fondo va aparte y solo se ve seguro el círculo del centro (66 de 108)
cara(432, .7).save(os.path.join(R, 'icono_dibujo.png'))
