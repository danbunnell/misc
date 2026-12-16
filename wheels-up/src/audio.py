import numpy as np,wave
a=np.zeros(42*22050)
for i,t in enumerate([0,4,9,13,17,21,25,29,33,38]):
 f=wave.open(str(i)+'.wav');y=np.frombuffer(f.readframes(f.getnframes()),dtype='int16');a[t*22050:t*22050+len(y)]=y
for t,h in [(0,523),(.16,659),(.32,784),(10,784),(10.25,659),(10.5,523),(10.75,392),(16.89,523),(28.54,659),(31.8,784),(40.5,523),(40.7,659),(40.9,784),(41.1,1046)]:
 u=np.arange(16000)/22050;a[int(t*22050):int(t*22050)+len(u)]+=3300*np.sin(6.283*h*u)*np.exp(-7*u)*(1-np.exp(-300*u))
with wave.open('song.wav','wb') as f:f.setparams((1,2,22050,0,'NONE',''));f.writeframes(a.clip(-32767,32767).astype('int16').tobytes())
