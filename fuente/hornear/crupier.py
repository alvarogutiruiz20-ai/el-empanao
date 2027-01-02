"""Saca de las láminas de Canva (DAHfKu0Pm8c) a Cuki, la galleta crupier, el garbanzo y las chapas.
Cada lámina lleva lo mismo dos veces, sobre blanco (arriba) y sobre negro (abajo): restando una de otra sale la transparencia exacta.
Cuki va como za_ok, za_feliz y za_pena (de cuando era zanahoria); en la lámina sonríe también en la tercera, y aquí se le da la vuelta a la boca.
Uso: python crupier.py cuki.png chapas.png garbanzo.png   (páginas 2 y 3 a 2400 de ancho; el garbanzo, ya recortado)"""
import sys, os
import cv2, numpy as np
from PIL import Image, ImageFilter, ImageDraw
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
def saca(f,nn=3):
    A=np.array(Image.open(f).convert('RGB')).astype(float); h=A.shape[0]//2; B,N=A[:h],A[h:2*h]
    a=np.clip(1-(B-N).mean(2)/255,0,1); rgb=np.where(a[...,None]>.02,np.clip(N/np.maximum(a[...,None],.02),0,255),0)
    T=np.dstack([rgb,np.where(a<.04,0,a)*255]).round().astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats((T[...,3]>40).astype(np.uint8))
    for i in sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:nn],key=lambda i:st[i,0]):
        x,y,w,k,_=st[i]; o=T.copy(); o[cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))==0]=0; yield Image.fromarray(o[y:y+k,x:x+w])
def guarda(o,n,alto,q=88):
    o=o.convert('RGBa').resize((round(o.width*alto/o.height),alto),Image.LANCZOS).convert('RGBA'); o.save(f'{S}/{n}.webp',quality=q,method=6); print(n,o.size,os.path.getsize(f'{S}/{n}.webp')//1024,'KB')
for n,o in zip(['za_ok','za_feliz','za_pena'],saca(sys.argv[1])):
    if n=='za_pena':
        c=(262,436,390,494); p=o.crop(c).transpose(Image.FLIP_TOP_BOTTOM); m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((11,8,p.width-12,p.height-9),16,fill=255); o.paste(p,(c[0],c[1]+2),m.filter(ImageFilter.GaussianBlur(5)))
    guarda(o,n,620)
for n,o in zip(['ch_2','ch_5','ch_10'],saca(sys.argv[2])): guarda(o,n,240)
guarda(Image.open(sys.argv[3]).convert('RGBA'),'ru_bola',132)
