"""Saca la zanahoria crupier de su lámina de Canva y la deja en arte/ como za_ok, za_feliz y za_pena.
La lámina lleva la misma fila de tres dos veces, sobre blanco (arriba) y sobre negro (a 520 de 794): restando una de otra sale la transparencia exacta.
Uso: python crupier.py lamina.png"""
import sys, os
import cv2, numpy as np
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
A=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float); e=A.shape[1]/794; h=int(446*e); y=round(520*e)
B,N=A[:h],A[y:y+h]
a=np.clip(1-(B-N).mean(2)/255,0,1); rgb=np.where(a[...,None]>.02,np.clip(N/np.maximum(a[...,None],.02),0,255),0)
T=np.dstack([rgb,np.where(a<.04,0,a)*255]).round().astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats((T[...,3]>40).astype(np.uint8)); z=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:3],key=lambda i:st[i,0])
for n,i in zip(['za_ok','za_feliz','za_pena'],z):
    x,y,w,k,_=st[i]; o=T.copy(); o[cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))==0]=0; o=Image.fromarray(o[y:y+k,x:x+w])
    o=o.convert('RGBa').resize((round(o.width*680/o.height),680),Image.LANCZOS).convert('RGBA')
    o.save(f'{S}/{n}.webp',quality=88,method=6); print(n,o.size,os.path.getsize(f'{S}/{n}.webp')//1024,'KB')
