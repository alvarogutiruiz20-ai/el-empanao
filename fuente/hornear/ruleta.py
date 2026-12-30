"""Hornea la ruleta: el cuenco quieto (ru_cuenco), el plato que gira (ru_plato), los brillos que no giran (ru_luz) y la bola (ru_bola).
Todo sale de un perfil de alturas con luz calculada. Uso: python ruleta.py   (necesita fonttools y brotli para la letra)"""
import os, io, sys
import numpy as np, cv2
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
AQ=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(AQ,'..','arte')
RUEDA=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]
ROJOS={1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36}
N=1800; SAL=900; SEG=2*np.pi/37
y,x=np.mgrid[0:N,0:N]; x=(x+.5)/N*2-1; y=(y+.5)/N*2-1; r=np.hypot(x,y); an=np.arctan2(x,-y)%(2*np.pi)  # 0 arriba, a favor del reloj
rng=np.random.default_rng(7)
def liso(a,b,t): t=np.clip((t-a)/(b-a),0,1); return t*t*(3-2*t)
def banda(a,b,s=.003): return liso(a-s,a+s,r)*(1-liso(b-s,b+s,r))
def ruido(sx,sy,n=N):
    z=rng.normal(size=(n,n)).astype(np.float32); z=gaussian_filter(z,(sy,sx),mode='wrap'); return z/z.std()
def polar(z):  # veta que da la vuelta con el aro
    return cv2.remap(z.astype(np.float32),((an/(2*np.pi))*(N-1)).astype(np.float32),(r/1.42*(N-1)).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def madera(base,osc,v):
    v=v[...,None]; return np.array(base)*(1-v)+np.array(osc)*v
def luz(h,L,esp,bri,amb=.42):
    gy,gx=np.gradient(h,2/N); n=np.dstack([-gx,-gy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True)
    L=np.array(L,float); L/=np.linalg.norm(L); d=np.clip(n@L,0,1); H=L+np.array([0,0,1]); H/=np.linalg.norm(H); s=np.clip(n@H,0,1)**bri*esp; return amb+(1-amb)*d,s,n
veta=polar(ruido(150,1.5)); vet2=polar(ruido(60,5))
AR=.985
# ── Cuenco ──
def perfil(pts): return np.interp(r,[p[0] for p in pts],[p[1] for p in pts])
h=perfil([(0,0),(.64,.0),(.665,.012),(.76,.075),(.775,.078),(.80,.066),(.835,.07),(.862,.13),(.875,.142),(.93,.15),(.965,.142),(AR,.1),(1.42,.1)])
h=cv2.GaussianBlur(h.astype(np.float32),(0,0),5)
# Ocho topes de latón, alternando de pie y tumbados
top=np.zeros_like(r); 
for k in range(8):
    a=k*np.pi/4+np.pi/8; u=x*np.sin(a)-y*np.cos(a)-.715; w=x*np.cos(a)+y*np.sin(a); l1,l2=(.042,.018) if k%2 else (.018,.042)
    t=np.clip(1-np.abs(u)/l1-np.abs(w)/l2,0,1); top=np.maximum(top,t)
ht=h+top*.06
v=np.clip(.45+.2*veta+.12*vet2,0,1)
c=madera([150,74,28],[74,28,9],v)
pista=banda(.775,.862); c=c*(1-pista[...,None])+madera([122,62,28],[84,36,14],np.clip(.4+.2*veta,0,1))*pista[...,None]
lat=np.clip(banda(.866,.878,.002)+banda(.655,.668,.002)+banda(.948,.956,.002)*.85+(top>.02),0,1)
c=c*(1-lat[...,None])+np.array([226,176,84])*lat[...,None]
d,s,n=luz(ht,(-.55,-.75,1.0),1,26,.36); d2,s2,_=luz(ht,(.6,.7,.9),1,60,.4)
osc=1-.55*np.exp(-((r-.795)/.02)**2)-.35*np.exp(-((r-.66)/.03)**2)
out=c*(d*1.12*osc)[...,None]+np.array([255,232,196])*(s*(.34+.5*lat)+s2*.16)[...,None]
# reflejo de las brasas por abajo
out+=np.array([255,96,20])*(np.clip(n[...,1],0,1)*np.clip(y,0,1)*.9)[...,None]
alfa=1-liso(AR-.002,AR+.003,r); alfa*=liso(.628,.634,r)*1.0
def guarda(rgb,a,nom,q=88,sal=SAL):
    im=np.dstack([np.clip(rgb,0,255),np.clip(a,0,1)*255]); pm=im.copy(); pm[...,:3]*=pm[...,3:]/255; pm=cv2.resize(pm.astype(np.float32),(sal,sal),interpolation=cv2.INTER_AREA); al=np.maximum(pm[...,3:],1e-3); pm[...,:3]=np.where(pm[...,3:]>.5,pm[...,:3]/al*255,0)
    Image.fromarray(pm.clip(0,255).round().astype(np.uint8)).save(f'{S}/{nom}.webp',quality=q,method=6,alpha_quality=92); print(nom,os.path.getsize(f'{S}/{nom}.webp')//1024,'KB')
guarda(out,alfa,'ru_cuenco')
# ── Plato ── con la luz desde arriba, para que al girar no se le note
i=np.floor((an+SEG/2)/SEG).astype(int)%37; da=((an+SEG/2)%SEG)-SEG/2; dl=np.abs(np.abs(da)-SEG/2)*r   # distancia al tabique
nums=np.array(RUEDA)[i]; roj=np.isin(nums,list(ROJOS)); ver=nums==0
col=np.where(ver[...,None],[26,126,58],np.where(roj[...,None],[196,32,22],[27,23,22])).astype(float)
g=madera([150,80,34],[86,38,14],np.clip(.4+.2*veta,0,1))
ani=banda(.548,.642,.002); bol=banda(.432,.548,.002)
g=g*(1-ani[...,None])+col*ani[...,None]*1.02
fondo=(.36+.5*liso(.432,.5,r)*(1-.45*liso(.5,.548,r)))*(1-.55*np.exp(-(dl/.011)**2)); g=g*(1-bol[...,None])+(col*.9+10)*(fondo*bol)[...,None]
tab=np.clip(1-liso(.0028,.0046,dl),0,1)*(banda(.432,.552,.002)); fil=np.clip(1-liso(.0012,.0026,dl),0,1)*banda(.55,.642,.002)
aro=np.clip(banda(.418,.434,.002)+banda(.545,.551,.0015)+banda(.640,.650,.0015),0,1)
bron=np.array([240,196,110]); w=np.clip(tab+fil*.85+aro,0,1); lum=(.72+.4*np.exp(-((r-.426)/.006)**2)+.25*np.exp(-(dl/.0014)**2)*tab); g=g*(1-w[...,None])+bron*(w*lum)[...,None]
# cono con marquetería de latón y sombra hacia el centro
con=1-liso(.414,.42,r); g=np.where((con>0)[...,None],g*(.62+.5*liso(.24,.41,r))[...,None],g)
ray=np.abs((an/(2*np.pi)*12)%1-.5)/12*2*np.pi*r; m=np.clip(1-liso(.003,.0055,ray),0,1)*banda(.3,.405,.004); g=g*(1-m[...,None])+bron*.8*m[...,None]
im=Image.fromarray(np.clip(g,0,255).astype(np.uint8)).convert('RGB')
f=TTFont(os.path.join(AQ,'..','tipografias','lilita-one-latin-400-normal.woff2')); f.flavor=None; b=io.BytesIO(); f.save(b); b.seek(0); L=ImageFont.truetype(b,int(N*.0385))
for k,num in enumerate(RUEDA):
    q=Image.new('L',(160,160)); ImageDraw.Draw(q).text((80,80),str(num),font=L,fill=255,anchor='mm'); q=q.rotate(-k*360/37,resample=Image.BICUBIC); a=k*SEG; R=.597*N/2; px,py=N/2+R*np.sin(a),N/2-R*np.cos(a)
    im.paste((255,250,238),(round(px-80),round(py-80)),q)
g=np.array(im).astype(float)
# El huevo frito del centro
rb=.262+.022*np.sin(3*an+.6)+.014*np.sin(5*an+2)+.008*np.sin(9*an+1); t=np.clip((rb-r)/rb,0,1); hu=(r<rb)
he=.05*(1-(1-np.clip(t/.32,0,1))**2)+.006*ruido(26,26)*np.clip(t*4,0,1); yx,yy=x+.012,y+.008; ry=np.hypot(yx,yy); ye=np.clip(1-(ry/.105)**2,0,1); he+=.085*np.sqrt(ye)
he=cv2.GaussianBlur(he.astype(np.float32),(0,0),2.2); d,s,_=luz(he,(-.12,-.2,1.6),1,46,.5)
cl=np.array([255,251,238])*np.ones((N,N,1)); bor=np.exp(-(t/.07)**2); cl=cl*(1-bor[...,None])+np.array([206,140,58])*bor[...,None]; cl=cl*(1-.3*np.exp(-((t-.16)/.05)**2))[...,None]*[1,.98,.94]
ym=(1-liso(.101,.108,ry)); cl=cl*(1-ym[...,None])+(np.array([255,178,18])*(1-.28*(ry/.105)**2)[...,None]+[0,14,8])*ym[...,None]
e=cl*(d*1.06)[...,None]+255*(s*.55*(.35+ym))[...,None]
som=np.exp(-(np.clip(r-rb,0,1)/.03)**1.3)*.6*(r>=rb); g*=(1-som)[...,None]; ah=1-liso(-.003,.003,r-rb); g=g*(1-ah[...,None])+e*ah[...,None]
guarda(g,1-liso(.644,.652,r),'ru_plato')
# ── Luz quieta por encima del plato: claro arriba a la izquierda, oscuro abajo a la derecha, y sombra del cuenco ──
hp=perfil([(0,.09),(.25,.085),(.41,.03),(.43,-.02),(.5,-.03),(.548,-.004),(.645,.02),(1.42,.02)]); hp=cv2.GaussianBlur(hp.astype(np.float32),(0,0),6); d,s,_=luz(hp,(-.55,-.75,1.0),1,30,.3)
o=np.clip(.86-d,0,1)*1.15+.5*np.exp(-((.65-r)/.022)**2)*np.clip(.55+(-x*.5-y*.7),0,1); cla=np.clip(s*.55,0,1); den=(r>.27)*1.0; den=cv2.GaussianBlur(den.astype(np.float32),(0,0),14); o*=den; cla*=den
a=np.clip(o+cla,0,.8); rgb=(np.array([255,240,214])*cla[...,None])/np.maximum(o+cla,1e-4)[...,None]; guarda(rgb,a*(1-liso(.644,.652,r)),'ru_luz',80,600)
# ── La bola: marfil con brillo ──
M=256; yy,xx=np.mgrid[0:M,0:M]; xx=(xx+.5)/M*2-1; yy=(yy+.5)/M*2-1; q=np.hypot(xx,yy)/.96; z=np.sqrt(np.clip(1-q*q,0,1)); nn=np.dstack([xx/.96,yy/.96,z]); L1=np.array([-.5,-.62,.75]); L1/=np.linalg.norm(L1); d=np.clip(nn@L1,0,1); H=L1+[0,0,1]; H/=np.linalg.norm(H); s=np.clip(nn@H,0,1)**60; reb=np.clip(nn@np.array([.4,.85,.1]),0,1)**2
bl=np.array([255,250,238])*(.4+.66*d)[...,None]+255*s[...,None]*.9+np.array([255,120,40])*(reb*.22)[...,None]; al=1-liso(.965,1,q)
Image.fromarray(np.dstack([bl.clip(0,255),al*255]).astype(np.uint8)).resize((96,96),Image.LANCZOS).save(f'{S}/ru_bola.webp',quality=90,method=6)
# vista previa
if len(sys.argv)>1:
    F=Image.new('RGBA',(SAL,SAL),(40,14,8,255))
    for n in('ru_cuenco','ru_plato','ru_luz'): F.alpha_composite(Image.open(f'{S}/{n}.webp').convert('RGBA').resize((SAL,SAL)))
    F.convert('RGB').save(sys.argv[1],quality=90)
