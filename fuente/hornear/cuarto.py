"""Hornea el viaje de la nevera al horno a partir de la cocina: cuarto (toda la pared, con la nevera y el horno sin puerta), pu_nev y pu_hor (las dos puertas).
El horno nace de la nevera en espejo: se le quita el tirador, se esmalta en rojo y se le pone mando, puerta y cristal. Uso: python cuarto.py
Medidas en la unidad de cocina.webp (800x1415): la nevera va en x 0-800 y el horno en 800-1600; EX es lo que se añade por arriba y por abajo."""
import os, numpy as np, cv2
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte'); K=2.5; F=1.25; EX=280
rng=np.random.default_rng(4)
C=np.array(Image.open(f'{S}/cocina.webp').convert('RGB')).astype(np.float32); H,W=C.shape[:2]
def sube(a): return cv2.resize(a,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC).clip(0,255)
M=C[:,::-1].copy()
# ── Horno: fuera tirador ──
a,b=188,254; t=np.linspace(0,1,b-a)[None,:,None]; z=M[455:750]; z[:,a:b]=cv2.GaussianBlur(z[:,a-6:a].mean(1,keepdims=True),(1,9),0).reshape(-1,1,3)*(1-t)+cv2.GaussianBlur(z[:,b:b+6].mean(1,keepdims=True),(1,9),0).reshape(-1,1,3)*t; M[455:750]=z
# ── Silueta de la nevera, a mano ──
SI=np.array([(168.5,212),(170,201),(173,189),(179,176),(187,168),(198,159),(211,154.6),(225,151.4),(255,149.4),(305,148.2),(400,147.6),(500,149),(530,149.4),(560,151),(580,153.6),(596,158),(610,164),(622,173),(630,185),(634.4,197),(636,209),(636.8,221),(636.8,1192),(635,1206),(630,1219),(616,1229),(590,1233),(530,1235),(400,1236),(305,1235.6),(235,1234.6),(195,1231.6),(181,1227),(173,1219),(169,1208),(167.4,1196),(167.4,221)])
A=sube(M); m=np.zeros(A.shape[:2],np.uint8); cv2.fillPoly(m,[np.round(SI*K*16).astype(np.int32)],255,cv2.LINE_AA,4); m=(cv2.GaussianBlur(m.astype(np.float32),(0,0),1.6)/255)[...,None]
# ── Esmalte rojo con la misma luz ──
L=(A@np.array([.3,.59,.11],np.float32))/255; t=np.clip((L-.5)/.42,0,1.15)[...,None]
rojo=np.array([74,8,8])*(1-t)+np.array([205,38,26])*t+np.array([60,64,50])*np.clip(t-.86,0,1)*1.3; rojo*=np.clip(L/.5,0,1)[...,None]
A=A*(1-m)+rojo*m
h,w=A.shape[:2]; y,x=np.mgrid[0:h,0:w].astype(np.float32); x=(x+.5)/K; y=(y+.5)/K
def caja(x0,y0,x1,y1,r):  # distancia: negativa dentro
    qx=np.abs(x-(x0+x1)/2)-(x1-x0)/2+r; qy=np.abs(y-(y0+y1)/2)-(y1-y0)/2+r
    return np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-r
def cub(d,s=.5): return np.clip(.5-d/s/2,0,1)[...,None]
def pon(I,c,a): return I*(1-a)+np.asarray(c,np.float32)*a
def canto(d,anc):  # luz de un borde redondeado: viene de arriba a la derecha
    gy,gx=np.gradient(d,1/K); k=np.clip(1+d/anc,0,1); return ((gx*.45-gy*.9)*k)[...,None]
def cromo(d,anc,v=None):
    v=canto(d,anc) if v is None else v; e=.5+.5*v; return np.interp(e,[0,.2,.42,.5,.62,.8,1],[40,92,60,150,236,190,255])*np.array([1,.965,.91],np.float32)
def sombra(I,d,dy,bl,f):
    q=np.clip(.5-d/2,0,1).astype(np.float32); q=cv2.GaussianBlur(np.roll(q,int(dy*K),0),(0,0),bl*K); return I*(1-f*q[...,None])
def bola(cx,cy,r): return np.hypot(x-cx,y-cy)-r
# ── Mandos ──
d=caja(198,230,606,350,26); A=sombra(A,d,3,4,.45); A=pon(A,cromo(d,7),cub(d)); d=caja(204,236,600,344,21)
A=pon(A,np.array([244,229,200])*(1.0-.16*((y-236)/108))[...,None]+canto(d,5)*-40,cub(d))
for cx,gi in((240,-.6),(302,.5),(502,-.2),(564,.9)):
    d=bola(cx,290,25); A=sombra(A,d,5,4,.5); A=pon(A,cromo(d,6),cub(d)); d=bola(cx,290,20); A=pon(A,np.array([34,28,28])*(1.5-.9*((y-270)/40))[...,None]+canto(d,6)*70,cub(d))
    u=(x-cx)*np.cos(gi)+(y-290)*np.sin(gi); v=-(x-cx)*np.sin(gi)+(y-290)*np.cos(gi); e=np.maximum(np.abs(u)-2,np.abs(v+9)-9); A=pon(A,[250,240,220],cub(e))
d=bola(402,290,47); A=sombra(A,d,4,5,.5); A=pon(A,cromo(d,7),cub(d)); d=bola(402,290,40); an=np.arctan2(x-402,-(y-290)); r=np.hypot(x-402,y-290)
aro=np.where((np.floor((an+np.pi)/(2*np.pi/20)).astype(int)%2)[...,None],[190,30,22],[28,24,24]).astype(np.float32); A=pon(A,aro,cub(d)); A=pon(A,[250,241,222],cub(bola(402,290,27)))
u=(x-402)*np.cos(.7)+(y-290)*np.sin(.7); v=-(x-402)*np.sin(.7)+(y-290)*np.cos(.7); A=pon(A,[180,28,20],cub(np.maximum(np.abs(u)-2.2+np.maximum(-v,0)*.05,np.abs(v+10)-14))); A=pon(A,cromo(bola(402,290,6),5),cub(bola(402,290,6)))
# ── Marco de la boca ──
d=caja(186,372,618,1174,36); A=sombra(A,d,0,3,.55); A=pon(A,[26,16,14],cub(d)); lum=np.array([255,120,40])*np.clip(1-np.abs(caja(204,390,600,1156,24))/9,0,1)[...,None]*.35; A=A+lum*cub(d)
SIN=A.copy(); d=caja(204,390,600,1156,24); hueco=cub(d)
# ── Puerta ──
P=np.zeros_like(A); d=caja(188,374,616,1172,34); pa=cub(d); base=cv2.GaussianBlur(rojo.astype(np.float32),(0,0),14*K); P=base*1.06+canto(d,9)*70
e=caja(214,400,590,1146,24); P=P+np.exp(-(e/3)**2)[...,None]*-38+np.exp(-((e+4)/2.4)**2)[...,None]*26
v=caja(238,486,566,1112,30); P=sombra(P,v,3,5,.5); P=pon(P,cromo(v,9),cub(v)); v=caja(247,495,557,1103,23)
I=np.array(Image.open(f'{S}/horno.webp').convert('RGB')).astype(np.float32); iw,ih=I.shape[1],I.shape[0]; I=cv2.GaussianBlur(I,(0,0),7)
mx=((x-247)/310*iw*.94+iw*.03).astype(np.float32); my=((y-495)/608*ih*.94+ih*.03).astype(np.float32); G=cv2.remap(I,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
G=G*.62+np.array([255,104,24])*(.34*np.exp(-((y-520)/170)**2)+.26*np.exp(-((y-1090)/190)**2)+.07)[...,None]
G=G*(.45+.55*np.clip(-v/34,0,1))[...,None]
for k in((x-y*.42)-70,):
    G=G+255*(.13*np.clip(1-np.abs(k-20)/46,0,1)**.5+.07*np.clip(1-np.abs(k-98)/15,0,1)**.5)[...,None]*np.clip(-v/6,0,1)[...,None]
P=pon(P,G,cub(v))
for bx in(252,552): d=caja(bx-15,424,bx+15,466,12); P=sombra(P,d,7,5,.5); P=pon(P,cromo(d,9),cub(d))
d=caja(226,430,578,458,14); P=sombra(P,d,12,7,.55); P=pon(P,cromo(d,14,((444-y)/14)[...,None].clip(-1,1)),cub(d))
# ── Toda la pared ──
B=sube(C); osc=lambda I:I
# hueco de la nevera: el marco claro y la goma
X=lambda x0,y0,x1,y1,r:caja(x0,y0,x1,y1,r)
NE=B.copy(); dn=X(165,205,632,1234,16); nb=cub(dn); B2=B.copy(); B2=pon(B2,np.array([226,208,176])*(1-.0002*y)[...,None],cub(X(166,207,631,1233,16))); q=X(176,218,621,1222,20); B2=pon(B2,[120,104,84],cub(q)); hn=cub(X(180,222,617,1218,18))
def pared(izq,der,ai,ad):
    I=np.concatenate([izq,der],1); al=np.concatenate([ai,ad],1)[...,0]; E=int(EX*K); W2=I.shape[1]
    f0=I[:6].mean(0); f1=cv2.GaussianBlur(f0[None],(0,0),60)[0]; ro=np.abs(f0-f1).max(1); ro=cv2.GaussianBlur((ro>26).astype(np.float32)[None],(0,0),3)[0][None,:,None]
    n=cv2.GaussianBlur(rng.normal(size=(E,W2)).astype(np.float32),(0,0),9); n=n/n.std()*2.2; n2=cv2.GaussianBlur(rng.normal(size=(E,W2)).astype(np.float32),(0,0),70); n=n+n2/n2.std()*5
    ar=np.repeat(f1[None],E,0)*(1-ro)+np.repeat(f0[None],E,0)*ro+n[...,None]; k=int(40*K); u=np.linspace(0,1,k)[:,None,None]; ar[-k:]=ar[-k:]*(1-u)+np.repeat(f0[None],k,0)*u
    s=I[int(1290*K):]; ab=np.concatenate([s[::-1],s,s[::-1]])[:E]
    I=np.concatenate([ar,I,ab]); al=np.pad(al,((E,E),(0,0))); T=I.shape[0]; yy=(np.arange(T)/K-EX)[:,None,None]
    I=I*(1-.62*np.clip(-yy/EX,0,1)**1.2)*(1-.5*np.clip((yy-1330)/(1415+EX-1330),0,1))
    X2,Y2=np.meshgrid(np.arange(W2)/K,yy[:,0,0]); I=I+np.array([255,110,30])*(.34*np.exp(-((X2-1202)/210)**2-((Y2-1330)/70)**2))[...,None]   # la luz del horno en el suelo
    return I,al
def guarda(I,a,nom,q):
    pm=np.dstack([I.clip(0,255)*a[...,None],a*255]).astype(np.float32); f=F/K; pm=cv2.resize(pm,None,fx=f,fy=f,interpolation=cv2.INTER_AREA); al=np.maximum(pm[...,3:]/255,1e-3); pm[...,:3]/=al
    Image.fromarray(pm.clip(0,255).round().astype(np.uint8)).save(f'{S}/{nom}.webp',quality=q,method=6,alpha_quality=90); print(nom,pm.shape[1],pm.shape[0],os.path.getsize(f'{S}/{nom}.webp')//1024,'KB')
I,ah=pared(B2,SIN,hn,hueco); guarda(I,1-ah,'cuarto',80)
def recorta(I,a,x0,y0,x1,y1): return I[int(y0*K):int(y1*K),int(x0*K):int(x1*K)],a[int(y0*K):int(y1*K),int(x0*K):int(x1*K),0]
guarda(*recorta(NE,nb,164,204,634,1236),'pu_nev',84); guarda(*recorta(P,pa,186,372,618,1174),'pu_hor',86)
