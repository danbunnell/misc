from piper import PiperVoice,SynthesisConfig
import wave,subprocess
v=PiperVoice.load('en_US-lessac-medium.onnx')
for i,s in enumerate(["Hello, monster truck! Your wheels are up in the air!", "Look! The truck stays still, but the wheel goes round and round!", "Let's peek inside! Here come the pieces.", "This blue bar is the axle. It stays still.", "See the tiny balls? They roll inside the bearing.", "The middle stays still. The outside spins!", "The orange wheel fits around the bearing.", "And the big, bumpy tire hugs the wheel!", "Round and round! Can you see the white star spin?", "Your turn! Give the wheel a spin!"]):
 with wave.open(f'{i}.wav','wb') as f:v.synthesize_wav(s,f,syn_config=SynthesisConfig(length_scale=1.08))
 with wave.open(f'{i}.wav') as f:print(i,f.getnframes()/f.getframerate())
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{i}.wav','-b:a','64k',f'{i}.mp3'])
