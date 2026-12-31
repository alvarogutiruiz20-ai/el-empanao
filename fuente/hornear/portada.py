"""Hornea el fondo de la portada: la cocina entera con la nevera cerrada y el horno abierto con el casino dentro. Sale de cuarto, pu_nev, pu_hor, horno y la ruleta.  python portada.py
Medidas en píxeles de cuarto.webp; se añaden AR por arriba, AB por abajo y LA a cada lado para que tape cualquier pantalla."""
import os, numpy as np, cv2
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte'); AR,AB,LA,F=1500,900,620,.6
OS=[29,15,6]  # en lo que se funde por abajo y por los lados (el mismo #1d0f06 de .esc)
def lee(n): a=np.array(Image.open(f'{S}/{n}.webp').convert('RGBA')).astype(np.float32); return a[...,:3],a[...,3:]/255
C,ca=lee('cuarto'); H,W=C.shape[:2]
# dentro del horno: el casino, con la ruleta encima de la mesa
h,_=lee('horno'); x0,x1,y0,y1=1250,1756,832,1800; e=(y1-y0)/h.shape[0]*1.02; h=cv2.resize(h,None,fx=e,fy=e,interpolation=cv2.INTER_AREA); q=(h.shape[1]-(x1-x0))//2; D=np.zeros_like(C)
def pon(I,o,a,x,y): z=I[y:y+o.shape[0],x:x+o.shape[1]]; z[:]=z*(1-a)+o*a
D[y0:y1,x0:x1]=h[:y1-y0,q:q+x1-x0]
r=np.zeros((900,900,3),np.float32); ra=np.zeros((900,900,1),np.float32)
for n in('ru_plato','ru_cuenco'):
    o,a=lee(n); r=r*(1-a)+o*a; ra=ra+a*(1-ra)
w,al=300,112; r=cv2.resize(r*ra,(w,al),interpolation=cv2.INTER_AREA); ra=cv2.resize(ra,(w,al),interpolation=cv2.INTER_AREA)[...,None]; r=r/np.maximum(ra,1e-3)
X,Y=(x0+x1)//2-w//2,1512; so=np.zeros((H,W),np.float32); cv2.ellipse(so,(X+w//2,Y+al//2+16),(w//2+8,al//2+6),0,0,360,.75,-1); D*=1-cv2.GaussianBlur(so,(0,0),9)[...,None]; pon(D,r*1.12,ra,X,Y)
D[y0:y1,x0:x1]*=1.18
I=C*ca+D*(1-ca)
# la nevera, cerrada
n,na=lee('pu_nev'); pon(I,n,na,205,605)
# la puerta del horno, abierta hacia nosotros
p,pa=lee('pu_hor'); ph,pw=p.shape[:2]; M=cv2.getPerspectiveTransform(np.float32([[pw,0],[0,0],[0,ph],[pw,ph]]),np.float32([[1764,822],[1884,772],[1884,1892],[1764,1814]]))
so=np.zeros((H,W),np.float32); cv2.fillConvexPoly(so,np.int32([[1760,1850],[1880,1920],[1900,1935],[1770,1880]]),.6); I*=1-cv2.GaussianBlur(so,(0,0),12)[...,None]
o=cv2.warpPerspective(p*pa,M,(W,H),flags=cv2.INTER_AREA); a=cv2.warpPerspective(pa,M,(W,H),flags=cv2.INTER_AREA)[...,None]; I=I*(1-a)+o*(.62+.0*a)
# luz de neón en la pared, encima del horno
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); I=I+np.array([255,46,92])*(.30*np.exp(-((xx-1503)/330)**2-((yy-440)/150)**2))[...,None]
# más pared y más suelo
u=np.clip((350-np.arange(H))/350,0,1)[:,None,None]; I=I*((1-.30*u**1.2)/(1-.62*u**1.2))
g=I[:370]; d=(g-cv2.GaussianBlur(g,(0,0),45,borderType=cv2.BORDER_REFLECT)); f=cv2.GaussianBlur(I[:6].mean(0)[None],(0,0),45)[0]; T=np.repeat(f[None],AR,0)+np.concatenate([d[::-1],d,d[::-1],d,d[::-1]])[-AR:]; T*=(1-.35*np.linspace(1,0,AR)**1.5)[:,None,None]
s=I[H-330:]; B=np.concatenate([s[::-1],s,s[::-1]])[:AB]; k=np.clip((np.arange(AB)-60)/(AB-60),0,1)[:,None,None]**1.4; B=B*(1-k)+np.array(OS)*k
I=np.concatenate([T,I,B])
def lado(I):  # sigue la pared hacia la derecha: la ristra en espejo y el trozo de la repisa, sin repetir la nevera ni el horno
    a,b=I[:,:206],I[:,775:1240].copy(); q=lambda z:cv2.GaussianBlur(z,(0,0),25); g=(q(a)[:,-40:].mean(1,keepdims=True)+8)/(q(b)[:,:40].mean(1,keepdims=True)+8); b*=1+(np.clip(g,.5,2)-1)*np.linspace(1,.25,b.shape[1])[None,:,None]; k=np.linspace(0,1,40)[None,:,None]; return np.concatenate([a[:,:-40],a[:,-40:]*(1-k)+b[:,:40]*k,b[:,40:]],1)[:,:LA]
k=np.clip((np.arange(LA)-150)/(LA-150),0,1)[None,:,None]**1.2; o=lado(I)*(1-k)+np.array(OS)*k; I=np.concatenate([o[:,::-1],I,o],1)
I=cv2.resize(I,None,fx=F,fy=F,interpolation=cv2.INTER_AREA); Image.fromarray(I.clip(0,255).round().astype(np.uint8)).save(f'{S}/portada.webp',quality=74,method=6); print(I.shape,os.path.getsize(f'{S}/portada.webp')//1024,'KB')
