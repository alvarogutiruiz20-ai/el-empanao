"""Recorta silencios, iguala el volumen y pasa a mp3 las frases que usa el juego.  Uso: python montar.py
../../voces-originales/ = los audios de ElevenLabs y las frases sueltas (fuera de fuente/, no se publican); cuki/ = lo que lleva la app"""
import os, wave, subprocess
import numpy as np
SR=44100; AQUI=os.path.dirname(os.path.abspath(__file__)); D=lambda *p:os.path.join(AQUI,*p)
QUE={'hola':1,'entra1':2,'entra2':3,'bola1':4,'bola2':5,'bola3':6,'gana1':7,'gana2':8,'nadie1':9,'nadie2':10,'banca':11,'adios':12}
db=lambda v:20*np.log10(max(v,1e-9))
def rms(x): n=SR//50; return np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1))
os.makedirs(D('cuki'),exist_ok=True)
for k,i in QUE.items():
    w=wave.open(D('..','..','voces-originales','frases','cuki-%03d.wav'%i)); x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
    e=rms(x); on=np.where(e>10**(-42/20))[0]; n=SR//50; x=x[max(0,on[0]*n-int(.03*SR)):(on[-1]+1)*n+int(.08*SR)].copy()
    e=rms(x); lv=db(np.sqrt((e[e>e.max()*.1]**2).mean())); y=x*10**(min(max(-15-lv,-8),9)/20)
    t,lim=.63,10**(-1/20); a=np.abs(y); y=np.where(a>t,np.sign(y)*(t+(lim-t)*np.tanh((a-t)/(lim-t))),y)
    f=int(.008*SR); y[:f]*=np.linspace(0,1,f); f=int(.05*SR); y[-f:]*=np.linspace(1,0,f)
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-b:a','56k','-ar',str(SR),D('cuki',k+'.mp3')],input=(np.clip(y,-1,1)*32767).astype('<i2').tobytes(),check=True)
    print(k,'%.2f s'%(len(y)/SR),'%.1f dB'%lv)
