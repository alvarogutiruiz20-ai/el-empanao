"""Recorta la zanahoria crupier de su lámina (tres poses sobre blanco) y la deja en arte/ como za_ok, za_feliz y za_pena.
Uso: python crupier.py lamina.png"""
import sys, os
import cv2, numpy as np
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
A=np.array(Image.open(sys.argv[1]).convert('RGB')); e=A.shape[1]/794; A=A[:int(443*e)]
def corta(c):
    h,w=c.shape[:2]; mn=c.min(2).astype(int); sat=c.max(2).astype(int)-mn
    # El fondo es blanco casi puro y unido a los bordes de arriba y los lados. La camisa tiene sombra, así que no llega a 252
    b=(mn>=251).astype(np.uint8); n,l=cv2.connectedComponents(b,connectivity=4)
    borde=set(l[0,:])|set(l[:,0])|set(l[:,-1])|set(l[-1,:]); f=np.isin(l,[i for i in borde if i])&(b>0)
    # Huecos blancos entre las hojas
    _,l,st,_=cv2.connectedComponentsWithStats((mn>=246).astype(np.uint8),connectivity=4)
    ho=np.zeros((h,w),bool); lim=int(h*.24)
    for i in range(1,len(st)):
        if st[i,1]+st[i,3]<lim and st[i,4]>12: ho|=l==i
    f|=ho
    # Sombra gris del suelo, a los lados de la zanahoria
    y0=int(h*.93); s=np.zeros((h,w),bool); s[y0:]=(sat[y0:]<16)&(mn[y0:]>150); n,l=cv2.connectedComponents((s|f).astype(np.uint8)); f|=np.isin(l,np.unique(l[f]))&s
    g=(~f).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(g); g=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
    a=cv2.erode(g*255,np.ones((5,5),np.uint8)); a=cv2.GaussianBlur(a,(0,0),1.1).astype(float)/255
    # Quita el velo blanco del borde de las hojas: color = (pixel - blanco*(1-a))/a
    rgb=np.clip((c.astype(float)-255*(1-a[...,None]))/np.maximum(a[...,None],.15),0,255)
    m=np.zeros((h,w)); m[:lim]=1; ve=(m>0)&(a>0)&(mn>120)&(sat<70)  # hoja lavada por el blanco
    k=np.where(ve,np.clip((255-mn)/135.,0,1),1); a=a*k; rgb=np.where(ve[...,None],np.clip((c-255*(1-k[...,None]))/np.maximum(k[...,None],.2),0,255),rgb)
    o=np.dstack([rgb,a*255]).round().astype(np.uint8); ys,xs=np.where(o[...,3]>20); return o[ys.min():ys.max()+1,xs.min():xs.max()+1]
W=A.shape[1]; b=(A[:int(len(A)*.9)].min(2)<240).sum(0)  # sin la sombra del suelo, que las une
c1,c2=[int(W*k)-90+int(np.argmin(b[int(W*k)-90:int(W*k)+90])) for k in (.32,.652)]
z=[]
for u,v in ((0,c1),(c1,c2),(c2,W)):
    x=np.where(b[u:v])[0]+u; z.append((int(x[0]),int(x[-1])))
print(z)
for n,(x0,x1) in zip(['za_ok','za_feliz','za_pena'],z):
    o=Image.fromarray(corta(A[:,max(0,x0-40):x1+41])); o=o.resize((round(o.width*620/o.height),620),Image.LANCZOS); o.save(f'{S}/{n}.webp',quality=84,method=6); print(n,o.size,os.path.getsize(f'{S}/{n}.webp')//1024,'KB')
