"""El mantel de croché de la abuela, por piezas: la tela con su puntilla (pa_tela), las casillas (pa_ro, pa_ne, pa_ze y las de pie, con v), el cero (pa_cero) y lo bordado (pa_num, pa_let).
Sale de la lámina de ganchillo de Canva (DAHfKu0Pm8c, página 4, a 2400 de ancho).  Uso: python mantel.py croche.png"""
import sys, os, glob
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
K=2400/1932; S=np.array(Image.open(sys.argv[1]).convert('RGB')); CW,CH=300,130
box=lambda x0,y0,x1,y1:S[round(y0*K):round(y1*K),round(x0*K):round(x1*K)]
INT={'ro':box(304,279,828,801),'ne':box(1102,279,1626,801),'ze':box(304,1083,828,1606),'cr':box(1122,1098,1606,1592)}
def parche(c,w,h,e=.62):
    s=INT[c]; s=cv2.resize(s,None,fx=e,fy=e,interpolation=cv2.INTER_AREA); H,W=s.shape[:2]
    def eje(n,N): # esquinas enteras y, si falta, se repite el centro
        if n<=N: return np.r_[0:n-n//2,N-n//2:N]
        m=np.arange(N//3,2*N//3); q=n-N+len(m); return np.r_[0:N//3,np.resize(np.r_[m,m[::-1]],q),2*N//3:N]
    return s[eje(h,H)][:,eje(w,W)]
def redondo(w,h,r):
    m=Image.new('L',(w*3,h*3),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w*3-1,h*3-1),r*3,fill=255); return m.resize((w,h),Image.LANCZOS)
# mantel crema con puntilla, estirado repitiendo ondas
x0,y0,x1,y1=[round(v*K) for v in(1004,984,1722,1706)]; q=S[y0:y1,x0:x1]; lum=q.astype(float)@[.3,.59,.11]; sat=q.max(2).astype(int)-q.min(2)
al=((lum>128)).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(al); al=(l==1+np.argmax(st[1:,4])).astype(np.uint8)*255; al=cv2.morphologyEx(al,cv2.MORPH_CLOSE,np.ones((5,5))); al=cv2.GaussianBlur(al,(0,0),1.1)
q=np.dstack([q,al]); e=.62; q=cv2.resize(q,None,fx=e,fy=e,interpolation=cv2.INTER_AREA); H,W=q.shape[:2]; per=104.5*K*e; bor=round(92*K*e)
GW,GH=round(4.24*CW),14*CH; M=30; TW,TH=GW+2*M+2*bor-20,GH+2*M+2*bor-20
def eje(n,N):
    c=round(N/2-per/2*3); d=round(per*3); reps=round((n-(N-d))/per/1.0); reps=max(reps,1); z=np.r_[0:c,np.concatenate([np.arange(c,c+d)]*(reps//3+1))[:round(reps*per)],c+d:N]; return z
b=q[eje(TH,H)][:,eje(TW,W)]; b=cv2.resize(b,(TW,TH),interpolation=cv2.INTER_AREA)
im=Image.fromarray(b)
# relleno de punto crema por dentro
rel=parche('cr',TW-2*bor+16,TH-2*bor+16); im.paste(Image.fromarray(rel),(bor-8,bor-8),redondo(rel.shape[1],rel.shape[0],14))
OX,OY=bor-10+M,bor-10+M
from fontTools.ttLib import TTFont; from fontTools.varLib.instancer import instantiateVariableFont
AQ=os.path.dirname(os.path.abspath(__file__)); AR=os.path.join(AQ,'..','arte'); tf=TTFont(glob.glob(os.path.join(AQ,'..','tipografias','nunito*'))[0]); tf.flavor=None; instantiateVariableFont(tf,{'wght':900}).save('/tmp/nun900.ttf')
F=lambda s:ImageFont.truetype('/tmp/nun900.ttf',s)
hilo=parche('cr',900,900,.5)
def texto(t,x,y,s,col='cl',rot=0):
    # bordado a mano: hilos gordos en diagonal, con las puntas asomando, relieve y sombra
    c=Image.new('L',(900,360),0); ImageDraw.Draw(c).text((450,180),t,font=F(s),fill=255,anchor='mm',stroke_width=3 if s>90 else 0); c=c.rotate(rot,expand=True,resample=Image.BICUBIC); w,h=c.size; P=(round(x-w/2),round(y-h/2))
    a=np.array(c).astype(np.float32)/255; yy,xx=np.mgrid[0:h,0:w].astype(np.float32); per=8.5 if s>90 else 6.; f=(yy*.9+xx*.44)/per; fr=f%1; k=np.floor(f).astype(int); rng=np.random.default_rng(len(t)+int(x)+int(y)); J=rng.normal(0,1.5 if s>90 else .8,6000).astype(np.float32)[k%6000]; var=rng.normal(0,.05,6000)[k%6000]
    a=cv2.remap(a,xx+J*.9,yy-J*.44,cv2.INTER_LINEAR); hi=np.sin(np.pi*fr); a=np.clip((cv2.GaussianBlur(a,(0,0),.7)-.42+.10*(hi-.5))*4,0,1)
    dt=cv2.distanceTransform((a>.5).astype(np.uint8),cv2.DIST_L2,5); z=np.sqrt(np.clip(1-(1-np.clip(dt/9,0,1))**2,0,1)); lu=(.48+.60*hi**.8)*(.72+.30*z)+var
    B={'cl':(255,249,234),'am':(255,206,84)}[col]; fib=.05*np.sin((xx*.9-yy*.44)*1.1+J*3); tx=np.clip(np.array(B)*np.clip(lu+fib,.25,1.12)[...,None]+0*(hi**4*z)[...,None],0,255).astype(np.uint8); c=Image.fromarray((a*255).astype(np.uint8))
    so=Image.new('L',c.size,0); so.paste(c,(3,5)); so=so.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3.5)); o=c.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.4)); so=so.point(lambda v:v*.9)
    Q=(10,6,4); im.paste(Q,P,so); im.paste(Q,P,o.point(lambda v:v*.92)); im.paste(Image.fromarray(tx),P,c)
def guarda(o,n,q=84,e=1): o=o.resize((round(o.width*e),round(o.height*e)),Image.LANCZOS) if e!=1 else o; o.save(f'{AR}/{n}.webp',quality=q,method=6); print(n,o.size,os.path.getsize(f'{AR}/{n}.webp')//1024,'KB')
guarda(im,'pa_tela',80,.5)
for c in('ro','ne','ze'):
    for v,(w,h) in(('',(286,116)),('v',(172,246))): q0=parche(c,w,h).astype(float); t=.55 if c=='ze' else .62; guarda(Image.fromarray(np.clip(q0*t+q0.mean((0,1))*(1-t-(.12 if c=='ze' else 0)),0,255).astype(np.uint8)),'pa_'+c+v,80)
# El cero: media flor de ganchillo
w,h=3*CW-14,CH-6; Q=2; R=((w/2)**2+h*h)/(2*h); yy,xx=np.mgrid[0:h*Q,0:w*Q]/Q; r=np.hypot(xx-w/2,yy-R); a=np.arctan2(xx-w/2,R-yy); d=R-r; arc=a*R
ond=7-7*np.abs(np.cos(arc*np.pi/72)); gz=cv2.resize(INT['ze'],None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA); cz=cv2.resize(INT['cr'],None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA); th,tw=gz.shape[:2]
def tri(v,n): v=v%(2*n); return np.where(v>=n,2*n-1-v,v).astype(np.float32)
mx=90+tri(arc+2000,tw-180); my=4+tri(d,h+4)
g=cv2.remap(gz,mx,my,cv2.INTER_LINEAR).astype(float); cr=cv2.remap(cz,mx,my,cv2.INTER_LINEAR).astype(float)
aro=(np.abs(d-27)<6); g=np.where(aro[...,None],cr*1.03,g*(1-.35*np.exp(-((np.abs(d-27)-7)/2.5)**2))[...,None]); m=np.clip((d-ond)*Q,0,1)
p=Image.fromarray(np.dstack([g.clip(0,255),m*255.]).astype(np.uint8)).resize((w,h),Image.LANCZOS); p.putalpha(Image.fromarray(np.minimum(np.array(p.split()[3]),np.array(redondo(w,h+20,16))[20:])))
guarda(p,'pa_cero',84)
# Los números y los letreros, bordados, en dos láminas: 6 x 7 (0 a 36 y el x3) y 3 x 3
im=Image.new('RGBA',(1800,910),(0,0,0,0)); base=im
def lam(w,h): global im; im=Image.new('RGBA',(w,h),(0,0,0,0))
for n in range(37): texto(str(n),(n%6+.5)*300,(n//6+(.56 if n==0 else .5))*130-2,96 if n==0 else 108)
texto('×3',1.5*300,6.5*130-2,92,'am'); guarda(im,'pa_num',82,.8)
lam(558,780)
for i,t in enumerate(['1-18','Par','Rojo','Negro','Impar','19-36','1-12','13-24','25-36']):
    X,Y=i%3*186,(i//3+.5)*260; texto(t,X+64,Y,(80 if len(t)<5 else 72) if i<6 else 84,'cl',90); texto('×2' if i<6 else '×3',X+139,Y,62 if i<6 else 66,'am',90)
guarda(im,'pa_let',84)
