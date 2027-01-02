"""Hornea la ruleta exprimidor con Blender (pip install bpy): ru_cuenco (el cuenco dorado con pico y asa), ru_plato (las franjas que giran, vistas desde arriba),
ru_luz (los brillos, que no giran) y ru_punta (24 dibujos de la punta girando 36 grados, en 6 x 4). El garbanzo, ru_bola, sale de la lámina de Canva (crupier.py).
La cámara mira siempre con 43 grados de inclinación y sin perspectiva: en ruleta.js es INC. Un radio de 1 en el juego es 1,115 aquí.
Uso: python exprimidor.py carpeta_de_paso [muestras]"""
import bpy, sys, os, math, io, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from mathutils import Vector
T=os.path.abspath(sys.argv[1]); SA=int(sys.argv[2]) if len(sys.argv)>2 else 40; AQ=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(AQ,'..','arte'); os.makedirs(T,exist_ok=True)
RUEDA=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]
ROJOS={1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36}; G=2*math.pi/37; U=1.115; INC=43; FR=24
# ── Los colores de las franjas y los números ──
from fontTools.ttLib import TTFont; from fontTools.varLib.instancer import instantiateVariableFont
f=TTFont(glob.glob(os.path.join(AQ,'..','tipografias','nunito*'))[0]); f.flavor=None; instantiateVariableFont(f,{'wght':900}).save(T+'/n.ttf')
N=4096; L=1.12; y,x=np.mgrid[0:N,0:N]; x=((x+.5)/N*2-1)*L; y=(1-(y+.5)/N*2)*L; r=np.hypot(x,y); A=np.arctan2(x,y); a=(A+G/2)%(2*np.pi); n=np.array(RUEDA)[(a/G).astype(int)%37]
c=np.where((n==0)[...,None],[10,105,46],np.where(np.isin(n,list(ROJOS))[...,None],[176,12,14],[13,11,13])).astype(float); px=N/2/L
d=np.abs(np.abs(a%G-G/2)-G/2)*r; q=np.clip((.0036-d)*px,0,1); c=c*(1-q[...,None])+np.array([232,176,84.])*q[...,None]
dd=(a%G-G/2)*r; w=.036*(r/.70); e=np.hypot(dd,np.maximum(np.abs(r-.70)-.135+w,0))-w; q=np.clip((.0068-np.abs(e-.0062))*px,0,1)*(r>.4); c=c*(1-q[...,None])+np.array([255,196,76.])*q[...,None]
Image.fromarray((q*255).astype(np.uint8)).save(T+'/metal.png'); im=Image.fromarray(c.astype(np.uint8)); F=ImageFont.truetype(T+'/n.ttf',400)
for i,v in enumerate(RUEDA):
    t=Image.new('L',(700,500),0); ImageDraw.Draw(t).text((350,250),str(v),font=F,fill=255,anchor='mm'); t=t.crop(t.getbbox()); s=.135*px/t.height; t=t.resize((int(min(t.width*s,.136*px)),int(t.height*s)),Image.LANCZOS)
    m=Image.new('L',(700,700),0); m.paste(t,((700-t.width)//2,(700-t.height)//2)); an=i*G; im.paste((255,251,240),(int((math.sin(an)*.945/L+1)*N/2-350),int((1-math.cos(an)*.945/L)*N/2-350)),m.rotate(180-math.degrees(an),Image.BICUBIC))
im.save(T+'/plato.png')
# ── La escena ──
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
def malla(nom,X,Y,Z,uv=None):
    X,Y,Z=np.broadcast_arrays(X,Y,Z); m,n=X.shape; v=np.stack([X,Y,Z],-1).reshape(-1,3); i=np.arange(m-1)[:,None]*n; j=np.arange(n)[None]; k=(j+1)%n
    f=np.stack([i+j,i+n+j,i+n+k,i+k],-1).reshape(-1,4); me=bpy.data.meshes.new(nom); me.vertices.add(len(v)); me.vertices.foreach_set('co',v.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel())
    me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(len(f))*4); me.update(); me.validate(); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    if uv: u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',(v[f.ravel()][:,:2]/(2*uv)+.5).ravel())
    o=bpy.data.objects.new(nom,me); sc.collection.objects.link(o); return o
def mat(nom,col,rug=.25,tex=None,coat=.6,bump=None,metal=0):
    m=bpy.data.materials.new(nom); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']
    for k,v in {'Base Color':(*col,1),'Roughness':rug,'Coat Weight':coat,'Coat Roughness':.08,'Metallic':metal}.items(): b.inputs[k].default_value=v
    def img(p): i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(p); return i
    if tex: t.links.new(img(tex).outputs[0],b.inputs['Base Color']); i=img(T+'/metal.png'); i.image.colorspace_settings.name='Non-Color'; t.links.new(i.outputs[0],b.inputs['Metallic'])
    if bump: n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bump[0]; p=t.nodes.new('ShaderNodeBump'); p.inputs['Strength'].default_value=bump[1]; p.inputs['Distance'].default_value=.02; t.links.new(n.outputs[0],p.inputs['Height']); t.links.new(p.outputs[0],b.inputs['Normal'])
    return m
gaj=mat('g',(1,1,1),.2,T+'/plato.png',.8); zumo=mat('z',(.95,.3,.01),.08,coat=1); oro=mat('o',(1,.68,.2),.2,metal=1,bump=(5,.05)); neg=mat('n',(0,0,0),.16,coat=1)
M=37*(64 if {'plato'}&set(sys.argv[3].split(',') if len(sys.argv)>3 else ['plato']) else 24); a=np.arange(M)/M*2*math.pi
# la punta: 10 gajos
r=np.concatenate([np.linspace(.001,.05,16),np.linspace(.052,.36,190)])[:,None]; g=((a+np.pi/10)%(2*np.pi)/(np.pi/5)).astype(int)%10; u=((a-g*np.pi/5+np.pi)%(2*np.pi)-np.pi)/(np.pi/10)
H=np.interp(r,[0,.02,.06,.12,.19,.26,.31,.345,.36],[.47,.465,.44,.375,.28,.175,.095,.03,.0]); Z=H+np.minimum(.12,.8*r*np.pi/10)*(1-ss(.31,.36,r))*((1-np.abs(u)**1.9)-.62)
punta=malla('punta',r*np.sin(a),r*np.cos(a),Z); t2=np.linspace(0,2*np.pi,17)[:,None]; aro=malla('aro',(.368+.013*np.cos(t2))*np.sin(a[::4]),(.368+.013*np.cos(t2))*np.cos(a[::4]),.004+.012*np.sin(t2))
# el plato, con un agujero por franja
r=np.linspace(.355,1.08,520)[:,None]; d=((a+G/2)%G-G/2)*r; w=.036*(r/.70); e=np.hypot(d,np.maximum(np.abs(r-.70)-.135+w,0))-w
Z=np.maximum(-.1*(1-ss(-.010,.003,e))+.011*np.exp(-((e-.0062)/.0055)**2)-.006*np.exp(-(np.abs(np.abs(d)-G/2*r)/.004)**2),-.11)+.02*ss(1.03,1.08,r)
plato=malla('plato',r*np.sin(a),r*np.cos(a),Z,L); liso=malla('liso',r*np.sin(a[::8]),r*np.cos(a[::8]),.02*ss(1.03,1.08,r))
bpy.ops.mesh.primitive_circle_add(radius=.9,fill_type='NGON',vertices=128,location=(0,0,-.085)); zu=bpy.context.object
# el cuenco, con pico y asa
P=np.array([[1.02,-.08],[1.06,-.03],[1.075,.02],[1.086,.034],[1.1,.036],[1.115,.022],[1.115,-.01],[1.10,-.09],[1.06,-.17],[.95,-.26],[.82,-.31],[.7,-.33],[.68,-.37],[.0,-.37]])
from scipy.ndimage import gaussian_filter
from scipy.interpolate import PchipInterpolator as PI
t=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; tt=np.linspace(0,t[-1],260); pr=PI(t,P[:,0])(tt)[:,None]; pz=PI(t,P[:,1])(tt)[:,None]; b=np.arange(720)/720*2*np.pi
sp=np.exp(-(((b-math.radians(302)+np.pi)%(2*np.pi)-np.pi)/.13)**2); lab=np.clip((pz+.10)/.12,0,1)**1.3*(pr>1.06); cu=malla('cuenco',(pr+.15*sp*lab)*np.sin(b),(pr+.15*sp*lab)*np.cos(b),pz-.03*sp*lab)
cv=bpy.data.curves.new('asa','CURVE'); cv.dimensions='3D'; s=cv.splines.new('BEZIER'); s.bezier_points.add(3); cv.bevel_depth=.05; cv.bevel_resolution=10; cv.resolution_u=24
for p,q in zip(s.bezier_points,[(1.09,0,-.04),(1.35,0,-.05),(1.33,0,-.22),(1.02,0,-.2)]): p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
asa=bpy.data.objects.new('asa',cv); sc.collection.objects.link(asa); asa.rotation_euler[2]=math.radians(43)
for o,m in((punta,oro),(aro,oro),(plato,gaj),(liso,neg),(zu,zumo),(cu,oro),(asa,oro)): o.data.materials.append(m)
wo=bpy.data.worlds.new('w'); sc.world=wo; wo.use_nodes=True; fo=wo.node_tree.nodes['Background'].inputs; fo[0].default_value=(1,.88,.7,1)
LU=[]
def area(p,e,t,c): l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=t; l.color=c; o=bpy.data.objects.new('l',l); o.location=p; sc.collection.objects.link(o); o.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler(); return o
LU=[area((-2.2,1.6,3),95,1.3,(1,.93,.82)),area((2.6,-1.4,2.2),34,1.8,(1,.75,.5)),area((0,-3,1.2),16,1.5,(1,.5,.2))]; CE=area((0,0,4),150,3.2,(1,.95,.88)); AT=area((-1.1,3.2,3.3),60,1.5,(1,.95,.88))
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
sc.render.engine='CYCLES'; sc.cycles.use_denoising=True; sc.cycles.max_bounces=5; sc.render.film_transparent=True; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.35; sc.render.image_settings.color_mode='RGBA'; sc.render.use_persistent_data=True
def foto(nom,ve,inc,ext,W,luces,mundo=.35,sa=SA,oculto=()):
    for o in(punta,aro,plato,liso,zu,cu,asa): o.hide_render=o not in ve and o not in oculto; o.visible_camera=o not in oculto
    for l in LU+[CE,AT]: l.hide_render=l not in luces
    fo[1].default_value=mundo; i=math.radians(inc); co.location=(0,-math.sin(i)*8,math.cos(i)*8); co.rotation_euler=(i,0,0); cam.ortho_scale=2*ext; sc.render.resolution_x=sc.render.resolution_y=W; sc.cycles.samples=sa; sc.render.filepath=f'{T}/{nom}.png'; bpy.ops.render.render(write_still=True); return Image.open(f'{T}/{nom}.png').convert('RGBA')
def oro2(im): z=np.array(im).astype(float); z[...,:3]=np.clip((z[...,:3]-128)*1.32+118,0,255); return Image.fromarray(z.round().astype(np.uint8))  # el dorado, con más contraste
def guarda(im,nom,q=86): im=oro2(im) if nom in('ru_punta','ru_cuenco') else im; im.save(f'{S}/{nom}.webp',quality=q,method=6,alpha_quality=92); print(nom,im.size,os.path.getsize(f'{S}/{nom}.webp')//1024,'KB',flush=True)
QUE=sys.argv[3].split(',') if len(sys.argv)>3 else ['cuenco','plato','luz','punta']
if 'punta' in QUE:
    K=320; H=Image.new('RGBA',(K*6,K*4))
    for k in range(FR): punta.rotation_euler[2]=-math.radians(36*k/FR); H.paste(foto('p%02d'%k,(punta,aro),INC,.40,K,LU,sa=max(12,SA//2)),(k%6*K,k//6*K))
    punta.rotation_euler[2]=0; guarda(H,'ru_punta',82)
if 'cuenco' in QUE: guarda(foto('cuenco',(cu,asa),INC,1.4,1000,LU,oculto=(liso,)),'ru_cuenco')
if 'luz' in QUE:
    z=np.array(foto('luz',(liso,),INC,U,700,LU+[AT],0,oculto=(aro,))).astype(float); v=gaussian_filter(np.clip(z[...,:3].max(2)/255-.03,0,1),14)*(z[...,3]/255); guarda(Image.fromarray(np.dstack([np.full(v.shape+(3,),[255,240,215.]),np.minimum(v*.6,.42)*255]).astype(np.uint8)),'ru_luz',80)
if 'plato' in QUE: # el esmalte sin brillo, que el brillo no gira y va en ru_luz
    b=gaj.node_tree.nodes['Principled BSDF'].inputs; b['Coat Weight'].default_value=0; b['Specular IOR Level'].default_value=0; b['Roughness'].default_value=.3; z=zumo.node_tree.nodes['Principled BSDF'].inputs; z['Coat Weight'].default_value=0; z['Specular IOR Level'].default_value=0; z['Base Color'].default_value=(.13,.026,.003,1)
    guarda(foto('plato2',(plato,zu),0,U,1200,[CE],.45,oculto=(punta,)),'ru_plato',88)
