# Une el gancho (8.6 s) y el video largo (45.4 s), corta pausas y repeticiones y normaliza el audio.
# Uso: python3 scripts/cortar_silencios.py assets/gancho.mov assets/contenido.mov public/toma.mp4
import subprocess, sys, json
gancho, contenido, out = sys.argv[1:4]
# (archivo, inicio, fin) en segundos del original, con 0.05 s de margen por lado.
# Quitados del contenido: la falsa salida "tú y..." con su pausa (12.86 a 14.34),
# el primer intento de los pasos "Abre Ajustes, entra en Apps y luego..." (17.94 a 22.74),
# el final "gracias a que registré mi línea" (42.87 a 44.65, a petición de Giselle), el ruido final que la transcripción leyó
# como "Gracias por ver el video" y todas las pausas de 0.25 s o más.
segs = [(0,0.82,6.82),
        (1,0.66,6.14),(1,7.79,9.19),(1,9.71,12.86),(1,14.34,16.55),(1,16.89,17.94),
        (1,22.74,29.31),(1,31.11,35.31),(1,35.67,42.31)]
n=len(segs); f=[]
for i in (0,1):
    cnt=sum(1 for s in segs if s[0]==i)
    f.append(f"[{i}:v]fps=30,scale=1080:1920,format=yuv420p,split={cnt}"+"".join(f"[v{i}_{k}]" for k in range(cnt)))
    f.append(f"[{i}:a:0]aformat=sample_rates=48000:channel_layouts=stereo,asplit={cnt}"+"".join(f"[a{i}_{k}]" for k in range(cnt)))
ctr={0:0,1:0}; lab=[]
for j,(i,a,b) in enumerate(segs):
    k=ctr[i]; ctr[i]+=1; d=b-a
    f.append(f"[v{i}_{k}]trim={a}:{b},setpts=PTS-STARTPTS[x{j}]")
    f.append(f"[a{i}_{k}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={d-0.02:.3f}:d=0.02[y{j}]")
f.append("".join(f"[x{j}][y{j}]" for j in range(n))+f"concat=n={n}:v=1:a=1[v][a]")
f.append("[a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[an]")
subprocess.run(["ffmpeg","-v","error","-y","-i",gancho,"-i",contenido,"-filter_complex",";".join(f),"-map","[v]","-map","[an]","-c:v","libx264","-crf","16","-preset","medium","-c:a","aac","-b:a","192k",out],check=True)
t=0; bounds=[0.0]
for _,a,b in segs: t+=b-a; bounds.append(round(t,2))
print(json.dumps(bounds))
