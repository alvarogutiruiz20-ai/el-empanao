"""Saca a la abuela de su lámina de Canva (misma fila sobre blanco y, a 520 de 794, sobre negro: restando sale la transparencia exacta).
Uso: python abuela.py lamina.png nombre1 nombre2…  (de izquierda a derecha)"""
import sys, os
import cv2, numpy as np
from PIL import Image
S=os.environ.get('SALIDA') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte'); nom=sys.argv[2:]
A=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float); e=A.shape[1]/794; h=int(446*e); y=round(520*e)
B,N=A[:h],A[y:y+h]
a=np.clip(1-(B-N).mean(2)/255,0,1); rgb=np.where(a[...,None]>.02,np.clip(N/np.maximum(a[...,None],.02),0,255),0)
T=np.dstack([rgb,np.where(a<.04,0,a)*255]).round().astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats((T[...,3]>40).astype(np.uint8)); z=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:len(nom)],key=lambda i:st[i,0])
for k,i in zip(nom,z):
    x,y,w,H,_=st[i]; o=T.copy(); o[cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))==0]=0; o=Image.fromarray(o[y:y+H,x:x+w])
    o=o.convert('RGBa').resize((round(o.width*760/o.height),760),Image.LANCZOS).convert('RGBA')
    o.save(f'{S}/{k}.webp',quality=86,method=6); print(k,o.size,os.path.getsize(f'{S}/{k}.webp')//1024,'KB')
