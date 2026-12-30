"""Recorta la zanahoria crupier de su lámina (tres caras sobre blanco) y la deja en arte/ como za_ok, za_feliz y za_pena.
Uso: python crupier.py lamina.png"""
import sys, os
import cv2, numpy as np
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
A=np.array(Image.open(sys.argv[1]).convert('RGB')); e=A.shape[1]/794; A=A[:int(443*e)]
def corta(c):
    h,w=c.shape[:2]; mn=c.min(2).astype(int); sat=c.max(2).astype(int)-mn
    # Fondo: lo que no tiene color (blanco y la sombra gris del suelo) y llega hasta el borde. La zanahoria es toda de color
    b=((sat<26)&(mn>120)).astype(np.uint8); n,l=cv2.connectedComponents(b,connectivity=4)
    borde=set(l[0,:])|set(l[:,0])|set(l[:,-1])|set(l[-1,:]); f=np.isin(l,[i for i in borde if i])&(b>0)
    # Huecos blancos entre las hojas
    lim=int(h*.3); _,l,st,_=cv2.connectedComponentsWithStats(((sat<26)&(mn>=225)).astype(np.uint8),connectivity=4)
    for i in range(1,len(st)):
        if st[i,1]+st[i,3]<lim and st[i,4]>8: f|=l==i
    g=(~f).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(g); g=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
    a=cv2.erode(g*255,np.ones((3,3),np.uint8)); a=cv2.GaussianBlur(a,(0,0),1.1).astype(float)/255
    # Quita el velo blanco del borde: color = (pixel - blanco*(1-a))/a
    rgb=np.clip((c.astype(float)-255*(1-a[...,None]))/np.maximum(a[...,None],.15),0,255)
    m=np.zeros((h,w)); m[:lim]=1; ve=(m>0)&(a>0)&(mn>110)&(sat<90)&(c[...,1]>=c[...,0])  # hoja lavada por el blanco
    k=np.where(ve,np.clip((255-mn)/150.,0,1),1); a=a*k; rgb=np.where(ve[...,None],np.clip((c-255*(1-k[...,None]))/np.maximum(k[...,None],.2),0,255),rgb)
    o=np.dstack([rgb,a*255]).round().astype(np.uint8); ys,xs=np.where(o[...,3]>20); return o[ys.min():ys.max()+1,xs.min():xs.max()+1]
W=A.shape[1]; col=A.max(2).astype(int)-A.min(2); b=(col>40).sum(0)>3
x=np.where(b)[0]; z=[]; u=x[0]
for p,q in zip(x,x[1:]):
    if q-p>30: z.append((int(u),int(p))); u=q
z.append((int(u),int(x[-1]))); z=sorted(sorted(z,key=lambda t:t[0]-t[1])[:3]); print(z)
for n,(x0,x1) in zip(['za_ok','za_feliz','za_pena'],z):
    o=Image.fromarray(corta(A[:,max(0,x0-40):x1+41])); o=o.resize((round(o.width*620/o.height),620),Image.LANCZOS); o.save(f'{S}/{n}.webp',quality=86,method=6); print(n,o.size,os.path.getsize(f'{S}/{n}.webp')//1024,'KB')
