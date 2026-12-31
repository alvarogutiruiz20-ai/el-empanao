"""Saca a la abuela de su lámina de Canva (misma fila sobre blanco y, a 520 de 794, sobre negro: restando sale la transparencia exacta).
Uso: python abuela.py lamina.png nombre1 nombre2…  (de izquierda a derecha)
Las gafas de culo de vaso se hacen aquí: los ojos se agrandan dentro del cristal y se le ponen los cercos del vidrio gordo. GAFAS = centro y radio de cada cristal, en la imagen ya a 760 de alto."""
import sys, os
import cv2, numpy as np
from PIL import Image
S=os.environ.get('SALIDA') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte'); nom=sys.argv[2:]
A=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float); e=A.shape[1]/794; h=int(446*e); y=round(520*e)
B,N=A[:h],A[y:y+h]
a=np.clip(1-(B-N).mean(2)/255,0,1); rgb=np.where(a[...,None]>.02,np.clip(N/np.maximum(a[...,None],.02),0,255),0)
T=np.dstack([rgb,np.where(a<.04,0,a)*255]).round().astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats((T[...,3]>40).astype(np.uint8)); z=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:len(nom)],key=lambda i:st[i,0])
GAFAS={'ab_ceja':[(150.3,158,31.2),(236.3,158.6,31.2)],'ab_risa':[(116.3,116.3,29.4),(193.8,92.8,28.6)],'ab_furia':[(196.2,248.9,28.6),(275.6,259.6,28.6)]}
def culo(o,k):  # o: RGBA a tamaño grande; lo mismo a escala
    e=o.shape[0]/760
    for cx,cy,r in GAFAS.get(k,[]):
        X,Y,R=cx*e,cy*e,r*e*.93
        y,x=np.mgrid[0:o.shape[0],0:o.shape[1]].astype(np.float32); d=np.hypot(x-X,y-Y)/R; m=np.clip((1-d)*R/(1.2*e),0,1)[...,None]
        f=np.where(d<1,1-.40*(1-np.clip(d,0,1)**2)**1.1,1).astype(np.float32)   # lupa: más en el centro
        z=cv2.remap(o[...,:3],(X+(x-X)*f).astype(np.float32),(Y+(y-Y)*f).astype(np.float32),cv2.INTER_CUBIC).astype(np.float32)
        an=np.arctan2(y-Y,x-X); luz=.55+.45*np.cos(an+2.2)
        for rr,w,s in((.955,.030,-70),(.90,.022,95),(.845,.022,-46),(.795,.018,70),(.745,.018,-26),(.70,.016,38)): z+=(s*np.exp(-((d-rr)/w)**2)*(luz if s>0 else 1))[...,None]
        z+=(26*np.clip(d,0,1)**5)[...,None]*np.array([.8,1,1.05])
        b=np.exp(-((d-.60)/.075)**2)*np.exp(-((an+2.25)/.42)**2)+.7*np.exp(-((d-.60)/.05)**2)*np.exp(-((an-.95)/.25)**2); z=z*(1-.75*b[...,None])+255*.75*b[...,None]
        o[...,:3]=np.clip(o[...,:3]*(1-m)+z*m,0,255)
    return o
for k,i in zip(nom,z):
    x,y,w,H,_=st[i]; o=T.copy(); o[cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))==0]=0; o=Image.fromarray(culo(o[y:y+H,x:x+w].copy(),k))
    o=o.convert('RGBa').resize((round(o.width*760/o.height),760),Image.LANCZOS).convert('RGBA')
    o.save(f'{S}/{k}.webp',quality=86,method=6); print(k,o.size,os.path.getsize(f'{S}/{k}.webp')//1024,'KB')
