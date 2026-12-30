"""Saca los diez táperes cerrados de su lámina de Canva (fila de arriba, comida rica: tr0-tr4; la de abajo, basura: tm0-tm4).
La lámina va sobre blanco y, a 520 de 794, sobre negro: restando sale la transparencia exacta.  Uso: python taperes.py lamina.png"""
import sys, os
import cv2, numpy as np
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
A=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float); e=A.shape[1]/794; h=int(446*e); y=round(520*e)
B,N=A[:h],A[y:y+h]
a=np.clip(1-(B-N).mean(2)/255,0,1); rgb=np.where(a[...,None]>.02,np.clip(N/np.maximum(a[...,None],.02),0,255),0)
T=np.dstack([rgb,np.where(a<.04,0,a)*255]).round().astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats((T[...,3]>40).astype(np.uint8)); z=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:10],key=lambda i:(st[i,1]>h/2.4,st[i,0]))
for k,i in enumerate(z):
    x,y,w,H,_=st[i]; o=T.copy(); o[cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))==0]=0; o=Image.fromarray(o[y:y+H,x:x+w])
    o=o.convert('RGBa').resize((260,round(H*260/w)),Image.LANCZOS).convert('RGBA'); f=f'{S}/{"tr" if k<5 else "tm"}{k%5}.webp'
    o.save(f,quality=84,method=6); print(f[-8:],o.size,os.path.getsize(f)//1024,'KB')
