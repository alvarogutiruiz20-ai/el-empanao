"""Recorta los dibujos de las dos láminas exportadas (a.png, b.png) y los deja en arte/ sin fondo.
Uso: python corta.py carpeta_de_laminas"""
import sys, os
import cv2, numpy as np
from PIL import Image
D=sys.argv[1]; S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte'); E=4
A=np.array(Image.open(D+'/a.png').convert('RGB')); B=np.array(Image.open(D+'/b.png').convert('RGB'))
def zona(im,x,y,w,h): return im[y*E:(y+h)*E,x*E:(x+w)*E]
SOLO=sys.argv[2:]  # para rehacer solo algunos
def guarda(im,n,ancho,q=82):
    if SOLO and n not in SOLO: return
    im=Image.fromarray(im)
    if im.width>ancho: im=im.resize((ancho,round(im.height*ancho/im.width)),Image.LANCZOS)
    im.save(f'{S}/{n}.webp',quality=q,method=6); print(n,im.size,os.path.getsize(f'{S}/{n}.webp')//1024,'KB')
def suelta(c,paso=2,sombra=True,color=0,una=False,casco=0):
    """Quita el blanco de alrededor. La sombra suave pasa a negro transparente."""
    c=c.copy(); h,w=c.shape[:2]; g=cv2.GaussianBlur(c,(3,3),0); m=np.zeros((h+2,w+2),np.uint8)
    for x,y in [(2,2),(w-3,2),(2,h-3),(w-3,h-3),(w//2,2),(w//2,h-3)]:
        if g[y,x].min()>235: cv2.floodFill(g,m,(x,y),0,(paso,)*3,(paso,)*3,4|(255<<8)|cv2.FLOODFILL_MASK_ONLY)
    f=m[1:-1,1:-1]>0
    v=c.min(2).astype(float); sat=c.max(2)-c.min(2); f&=(sat<26)&(v>120)
    # Restos claros pegados al borde: sombra que la mancha no ha alcanzado
    cand=((sat<20)&(v>105)) if color else ((sat<12)&(v>222))
    if not casco:
        n,l=cv2.connectedComponents((cand|f).astype(np.uint8)); f=np.isin(l,np.unique(l[f])[np.unique(l[f])>0])
    n,l,st,_=cv2.connectedComponentsWithStats((~f).astype(np.uint8)); gr=np.zeros(f.shape,bool)
    for i in range(1,n):
        if st[i,4]>h*w*.00006: gr|=l==i
    if una: gr=l==1+np.argmax(st[1:,4])
    if casco:  # blanco sobre blanco: se rellena la silueta
        k=np.zeros(gr.shape,np.uint8); y0=int(h*casco); osc=gr&(np.arange(h)[:,None]>=y0)
        if casco>=1: osc=gr
        p=cv2.convexHull(np.argwhere(osc)[:,::-1].astype(np.int32)); cv2.fillConvexPoly(k,p,1); gr=(k>0)|gr
    f=~gr
    a=np.where(f,0,255).astype(np.uint8); a=cv2.erode(a,np.ones((3,3),np.uint8)); a=cv2.GaussianBlur(a,(3,3),0).astype(float)/255
    s=np.where(f&(sat<20),np.clip(1-v/250,0,1)*.9,0) if sombra else np.zeros_like(a)
    al=a+s*(1-a); rgb=c*(a/np.maximum(al,1e-4))[...,None]
    o=np.dstack([np.clip(rgb,0,255),al*255]).astype(np.uint8); o[al<.012]=0
    ys,xs=np.where(o[...,3]>8); return o[max(0,ys.min()-2):ys.max()+3,max(0,xs.min()-2):xs.max()+3]
def rejilla(z,cols,filas):
    h,w=z.shape[:2]; return [z[h*f//filas+6:h*(f+1)//filas-6,w*c//cols+6:w*(c+1)//cols-6] for f in range(filas) for c in range(cols)]
if __name__=='__main__':
    guarda(zona(A,0,0,260,460),'cocina',800,78); guarda(zona(A,266,0,260,460),'dentro',800,78); guarda(zona(A,532,0,262,347),'sarten',860,78)
    for n,c in zip(['ab_ok','ab_furia','ab_risa','ab_ceja'],rejilla(zona(A,0,468,390,390),2,2)): guarda(suelta(c),n,520)
    z=zona(A,0,862,390,259); r=rejilla(z,3,2); h,w=z.shape[:2]; r[5]=z[int(h*.46):-4,int(w*.65):-4]
    f=[suelta(c,color=i!=1,una=i<5,casco=1 if i==1 else 0) for i,c in enumerate(r)]
    a=f[3][...,3]; a=np.where(a>200,255,0).astype(np.uint8); ys,xs=np.where(a); a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    ys,xs=np.where(f[1][...,3]>200); q=f[1][ys.min():ys.max()+1,xs.min():xs.max()+1].copy(); q=q[:-6,4:-10]
    q[q[...,3]<250]=(247,245,243,255)
    q[...,3]=cv2.GaussianBlur(cv2.resize(a,(q.shape[1],q.shape[0]),interpolation=cv2.INTER_AREA),(3,3),0); f[1]=q
    for i,c in enumerate(f): guarda(c,'f%d'%i,380)
    o=rejilla(zona(A,396,862,390,259),3,2)
    for n,c in zip(['taper','moho','chopped','papelplata','corona'],o[:3]+o[4:]): guarda(suelta(c,color=n in('chopped','corona')),n,400)
    p=rejilla(zona(A,396,468,390,259),3,2)
    for n,c in zip(['fresa','limon'],p[:2]):  # solo el imán
        c=c[:int(c.shape[0]*.42)]; k=((c.max(2).astype(int)-c.min(2))>(58 if n=='fresa' else 95)).astype(np.uint8); _,l,st,_=cv2.connectedComponentsWithStats(k)
        k=cv2.morphologyEx((l==1+np.argmax(st[1:,4])).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); ys,xs=np.where(k)
        guarda(np.dstack([c,cv2.GaussianBlur(k*255,(5,5),0)])[ys.min():ys.max()+1,xs.min():xs.max()+1],n,150)
    for n,c in zip(['pizarra','boletin','chuleta'],p[3:]): guarda(suelta(c,color=n=='pizarra'),n,460)
    guarda(suelta(zona(B,0,468,390,390),color=1),'empanao',620)
