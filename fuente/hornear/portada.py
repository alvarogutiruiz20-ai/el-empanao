"""Hornea el fondo de la portada: la cocina de cocina-portada.webp (Canva MAHfSx8LT34: nevera, encimera con el horno debajo y la abuela fregando de espaldas), con las notas de la nevera y más pared, suelo y lados para que tape cualquier pantalla.  python portada.py
Medidas en píxeles de cocina-portada.webp. En estilo.css, 1 px de aquí son 0,0297 em de .masc; el centro es x=750 y .masc empieza en y=455."""
import os, numpy as np, cv2
from PIL import Image
A=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(A,'..','arte'); AR,AB,LA,F=1500,700,620,.66
OS=[29,15,6]  # en lo que se funde por abajo y por los lados (el mismo #1d0f06 de .cocip)
def lee(n): a=np.array(Image.open(n if n[0]=='/' else f'{S}/{n}.webp').convert('RGBA')).astype(np.float32); return a[...,:3],a[...,3:]/255
I,_=lee(os.path.abspath(f'{A}/cocina-portada.webp')); H,W=I.shape[:2]; bor=lambda z,s:cv2.GaussianBlur(z,(0,0),s)
az=np.random.default_rng(7)

# ---- las notas de la nevera: papel con rayas onduladas en vez de letras
K=4; luz=bor(I,16).mean(2); luz=luz/np.percentile(luz[500:1400,100:460],70)  # la luz de la ventana también les da a ellas
def nota(x,y,w,h,g,c,lin,tin=(47,58,92),iman=None,cuad=False,gr=2.3):
    global I
    P=np.ones((h*K,w*K,3),np.float32)*np.array(c,np.float32); yy=np.linspace(0,1,h*K)[:,None,None]; P*=1.03-.10*yy**2; P+=bor(az.normal(0,1,P.shape[:2]).astype(np.float32),2)[...,None]*9
    if cuad:
        for i in range(0,w*K,12*K): P[:,i:i+3]*=np.array([.86,.92,.97])
        for i in range(0,h*K,12*K): P[i:i+3]*=np.array([.86,.92,.97])
    m=int(w*.11); Y=int(h*(.24 if iman else .19)); paso=(h-Y-h*.10)/lin
    for l in range(lin):
        u=(w-2*m)*(az.uniform(.45,.65) if l==lin-1 else az.uniform(.88,1)); t=np.linspace(0,u,900); lo=paso*az.uniform(.62,.78)
        am=paso*.21*(1+.35*np.sin(t/u*az.uniform(5,9)+az.uniform(0,6))); fa=np.cumsum(1+.28*np.sin(t/lo*1.7+az.uniform(0,6)))*(t[1]-t[0])/lo*2*np.pi
        p=np.stack([m+t,Y+l*paso+am*np.sin(fa)+1.2*np.sin(t/u*4+l)],1)*K; cv2.polylines(P,[p.round().astype(np.int32)],False,tin,int(gr*K),cv2.LINE_AA)
    a=np.ones((h*K,w*K),np.float32); M=cv2.getRotationMatrix2D((w*K/2,h*K/2),g,1/K); M[:,2]+=np.array([x+w/2-w*K/2,y+h/2-h*K/2])
    o=cv2.warpAffine(cv2.GaussianBlur(P,(0,0),1.6),M,(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE); a=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),1.6,borderType=cv2.BORDER_CONSTANT),M,(W,H),flags=cv2.INTER_LINEAR)
    s=np.zeros_like(a); s[6:,4:]=a[:-6,:-4]; q=np.zeros_like(a); q[13:,7:]=a[:-13,:-7]; I*=(1-np.maximum(bor(s,3)*.34,bor(q,9)*.30))[...,None]
    I=I*(1-a[...,None])+o*np.clip(luz,.62,1.12)[...,None]*np.array([1,.965,.89])*a[...,None]
    if iman:
        X,Z,R=int(x+w/2+az.uniform(-4,4)),int(y+h*.075),13; b=np.zeros((H,W),np.float32); cv2.circle(b,(X+4,Z+6),R,1,-1,cv2.LINE_AA); I*=1-bor(b,4)[...,None]*.5
        gy,gx=np.mgrid[0:H,0:W].astype(np.float32); d=np.hypot(gx-X,gy-Z); b=np.clip(R+.5-d,0,1)[...,None]; br=np.clip(1-np.hypot(gx-X+4,gy-Z+5)/6,0,1)[...,None]; I=I*(1-b)+(np.array(iman)*(1.05-.35*(d/R)[...,None]**2)+br*150)*b
AM,RO,VE,BL=(250,216,96),(244,160,158),(176,206,150),(250,244,228)
nota(116,548,186,226,2.6,BL,5,iman=(196,42,34),cuad=True)
nota(318,560,122,122,-4,AM,4)
nota(120,822,124,124,-3.5,RO,4)
nota(262,985,170,214,-2.2,(246,236,206),6,tin=(88,58,40),iman=(46,104,168))
nota(112,1012,118,118,4,AM,4)
nota(140,1216,122,122,-3,VE,4)

# ---- la sombra del filete en los fogones
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); I*=1-(.62*np.exp(-((xx-703)/86)**4-((yy-911)/15)**2))[...,None]

# ---- más pared, más suelo y más lados
f=bor(I[:40].mean(0)[None],12)[0]; g=I[:215,230:1560]; d=g-bor(g,9); d=np.concatenate([d[:,::-1],d,d[:,::-1]],1)[:,1100:1100+W]  # solo el grano del yeso; las manchas grandes, al azar, para que no se note que se repite
R=lambda e:cv2.resize(az.normal(0,1,(AR//e+3,W//e+3)).astype(np.float32),(W,AR),interpolation=cv2.INTER_CUBIC)[...,None]
T=np.repeat(f[None],AR,0)*(1+(.022*R(240)+.014*R(90))*np.clip(np.linspace(AR/260,0,AR),0,1)[:,None,None])+np.concatenate([d[::-1],d]*4)[-AR:]; q=np.linspace(1,0,170)[:,None,None]; z=I[:170]-np.repeat(f[None],170,0); z=(z-(z-bor(z,9))*q)[::-1]; T[-170:]+=(bor(z,6))*(1-q)
T*=(1-.62*np.clip(np.linspace(1.05,0,AR),0,1)**1.1)[:,None,None]
s=I[H-300:]; B=np.concatenate([s[::-1],s,s[::-1]])[:AB]; k=np.clip((np.arange(AB)+40)/(AB-200),0,1)[:,None,None]**1.1; B=B*(1-k)+np.array(OS)*k; I=np.concatenate([T,I,B])
def lado(z,n0,n1):  # sigue por el lado con el trozo de la orilla en espejo, sin repetir la nevera ni a la abuela, y se funde en lo oscuro
    q=np.concatenate([z[:,::-1],z]*(LA//(2*z.shape[1])+1),1)[:,:LA]; k=np.clip((np.arange(LA)-n0)/(n1-n0),0,1)[None,:,None]**.9; return q*(1-k)+np.array(OS)*k
I=np.concatenate([lado(I[:,:70][:,::-1],0,120)[:,::-1],I,lado(I[:,1425:],20,420)],1)
I=cv2.resize(I,None,fx=F,fy=F,interpolation=cv2.INTER_AREA); Image.fromarray(I.clip(0,255).round().astype(np.uint8)).save(f'{S}/portada.webp',quality=78,method=6); print(I.shape,os.path.getsize(f'{S}/portada.webp')//1024,'KB')
