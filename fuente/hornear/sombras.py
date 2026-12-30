"""Restos de fondo blanco pegados al borde (la sombra de debajo): se vuelven sombra de verdad, negra y transparente.
Uso: python sombras.py carpeta_con_los_originales nombre…"""
import sys, os
import numpy as np, cv2
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
# dónde está el resto en cada dibujo y cuánto color puede tener, para no morder lo que sí es del dibujo
ZONA={'chuleta':(27,lambda x,y:x+y>1.04),'f0':(48,lambda x,y:y>.8),'corona':(46,lambda x,y:y>.93),'pizarra':(46,lambda x,y:y>.905)}
for n in sys.argv[2:]:
    A=np.array(Image.open(f'{sys.argv[1]}/{n}.webp').convert('RGBA')).astype(np.float32); rgb,al=A[...,:3],A[...,3]/255
    mx,mn=rgb.max(2),rgb.min(2); c,z=ZONA[n]; y,x=np.mgrid[:A.shape[0],:A.shape[1]]; z=z(x/A.shape[1],y/A.shape[0]); gris=z&(mx-mn<c)&(mn>130)&(al>.85); aire=al<=.85
    g=cv2.copyMakeBorder((gris|aire).astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT,value=1); _,l=cv2.connectedComponents(g,connectivity=4); m=(l==l[0,0])[1:-1,1:-1]&gris
    borde=(cv2.dilate(m.astype(np.uint8),np.ones((3,3)))>0)&~m&z&(mx-mn<c+10)&(mn>150)&(al>.02)
    k=m|borde|(z&(al>.02)&(al<=.85)&(mn>90)&(mx-mn<c+10)); na=np.where(k,al*(1-mn/255),al); A=np.dstack([np.where(k[...,None],20,rgb),na*255])
    Image.fromarray(A.round().clip(0,255).astype(np.uint8)).save(f'{S}/{n}.webp',quality=88,method=6); print(n,int(k.sum()),os.path.getsize(f'{S}/{n}.webp')//1024,'KB')
