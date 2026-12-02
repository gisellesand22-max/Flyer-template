# Corta silencios y repeticiones de la toma original y normaliza el audio.
# Uso: python3 scripts/cortar_silencios.py assets/original.mov public/toma.mp4
import subprocess, sys, json
src, out = sys.argv[1], sys.argv[2]
# Tramos con voz (ffmpeg silencedetect, -32 dB, pausas de 0.3 s o más), con 0.06 s de margen por lado.
# Se quitaron: la primera toma del gancho "Apple por fin va a vender piezas de sus productos" (original 0.77 a 3.74),
# el primer "Se te rompió" (original 12.04 a 12.92), el arranque falso "Para el ex-" (23.90 a 24.40),
# el primer "después" de "25 días después, después de su lanzamiento" (37.02 a 37.25),
# la primera toma de "Para el iPhone Duo hay pantalla exterior" (24.87 a 26.83) y las pausas, incluida una de 10 s (38.2 a 48.4).
segs = [(4.13,8.39),(12.92,19.28),(19.60,21.50),(21.86,23.90),(28.33,33.11),(33.42,37.02),(37.25,38.29),(48.36,50.61)]
n=len(segs); f=[]
f.append(f"[0:v]fps=30,scale=1080:1920,format=yuv420p,split={n}"+"".join(f"[v{i}]" for i in range(n)))
f.append(f"[0:a:0]aformat=sample_rates=48000:channel_layouts=stereo,asplit={n}"+"".join(f"[a{i}]" for i in range(n)))
for i,(a,b) in enumerate(segs):
    d=b-a
    f.append(f"[v{i}]trim={a}:{b},setpts=PTS-STARTPTS[x{i}]")
    f.append(f"[a{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={d-0.02:.3f}:d=0.02[y{i}]")
f.append("".join(f"[x{i}][y{i}]" for i in range(n))+f"concat=n={n}:v=1:a=1[v][a]")
f.append("[a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[an]")
subprocess.run(["ffmpeg","-v","error","-y","-i",src,"-filter_complex",";".join(f),"-map","[v]","-map","[an]","-c:v","libx264","-crf","16","-preset","medium","-c:a","aac","-b:a","192k",out],check=True)
t=0; bounds=[0.0]
for a,b in segs: t+=b-a; bounds.append(round(t,2))
print(json.dumps(bounds))
