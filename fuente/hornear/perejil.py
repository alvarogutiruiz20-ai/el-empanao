"""Quita el blanco que quedó en empanao.webp entre las hojas del perejil, entre los brazos y el cuerpo y debajo: cada punto se separa en hoja y fondo blanco.
Uso: python perejil.py original.webp   (el de antes está en versiones/filete-blanco-1.19/)"""
import sys, os
import numpy as np, cv2
from PIL import Image
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','arte')
A=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32); H=int(A.shape[1]*.222)
P=A[:H]; rgb,al=P[...,:3],P[...,3]/255; mn=rgb.min(2)
verde=(rgb[...,1]>rgb[...,0]*.98)|(mn>150)                              # el rebozado de abajo no se toca
hoja=(mn<95)&(al>.95); blanco=(mn>165)&(al>.1)&verde
cerca=cv2.dilate((blanco|(al<.5)).astype(np.uint8),np.ones((5,5)))>0    # solo los bordes con blanco o con el aire
_,lab=cv2.distanceTransformWithLabels((~hoja).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
c=np.zeros((lab.max()+1,3),np.float32); c[lab[hoja]]=rgb[hoja]; F=c[lab]
d=255-F; a=np.clip(((255-rgb)*d).sum(2)/np.maximum((d*d).sum(2),1),0,1); a=np.where(a<.16,0,np.where(a>.93,1,a))
toca=cerca&verde&~hoja; na=np.where(toca,np.minimum(a,al),al); nrgb=np.where((toca&(a<1))[...,None],F,rgb)
A[:H]=np.dstack([nrgb,na*255])
# los huecos de los brazos: lo casi blanco que toca el aire o lo encierra el brazo, solo en esa franja (los ojos y la baba quedan fuera)
h,w=A.shape[:2]; y,x=np.mgrid[:h,:w]; z=(y>h*.55)&(y<h*.83)&((x<w*.3)|(x>w*.7)); rgb,al=A[...,:3].copy(),A[...,3]/255; mn,mx=rgb.min(2),rgb.max(2)
masa=(mn<95)&(al>.95); blanco=z&(mn>185)&(al>.1); _,lab=cv2.distanceTransformWithLabels((~masa).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
c=np.zeros((lab.max()+1,3),np.float32); c[lab[masa]]=rgb[masa]; F=c[lab]; d=255-F; a=np.clip(((255-rgb)*d).sum(2)/np.maximum((d*d).sum(2),1),0,1); a=np.where(a<.16,0,np.where(a>.93,1,a))
t=z&(cv2.dilate(blanco.astype(np.uint8),np.ones((5,5)))>0)&~masa; A[...,:3]=np.where((t&(a<1))[...,None],F,rgb); al=np.where(t,np.minimum(a,al),al)
# debajo: el resto de fondo se vuelve sombra
b=(y>h*.93)&(mx-mn<62)&(mn>60)&(al>.02); A[...,:3]=np.where(b[...,None],20,A[...,:3]); su=cv2.GaussianBlur(np.where(b,np.maximum(al*(1-mn/255),.3),np.minimum(al,.4)).astype(np.float32),(0,0),4); A[...,3]=np.where(b|((y>h*.93)&(al<.6)),su*np.clip((h-y)/(h*.03),0,1),al)*255
o=Image.fromarray(A.round().clip(0,255).astype(np.uint8)); f=S+'/empanao.webp'
o.save(f,quality=88,method=6); print(o.size,os.path.getsize(f)//1024,'KB')
