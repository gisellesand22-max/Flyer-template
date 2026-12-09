# Paso 4 del flujo: une y corta según cortes.json, normaliza el audio y deja la toma lista.
# Uso: python3 cortar.py cortes.json public/toma.mp4
# También escribe tiempos.json con el segundo de inicio de cada tramo en el video final.
import subprocess, sys, json, os
cj, out = sys.argv[1:3]
d = json.load(open(cj))
archivos = d["archivos"]; segs = [s for s in d["segmentos"] if s.get("usar", True)]
n = len(segs); f = []
por_archivo = {}
for s in segs: por_archivo[s["archivo"]] = por_archivo.get(s["archivo"], 0) + 1
for i, cnt in por_archivo.items():
    f.append(f"[{i}:v]fps=30,scale=1080:1920,format=yuv420p,split={cnt}" + "".join(f"[v{i}_{k}]" for k in range(cnt)))
    f.append(f"[{i}:a:0]aformat=sample_rates=48000:channel_layouts=stereo,asplit={cnt}" + "".join(f"[a{i}_{k}]" for k in range(cnt)))
ctr = {}
for j, s in enumerate(segs):
    i = s["archivo"]; k = ctr.get(i, 0); ctr[i] = k + 1; a, b = s["ini"], s["fin"]; dd = b - a
    f.append(f"[v{i}_{k}]trim={a}:{b},setpts=PTS-STARTPTS[x{j}]")
    f.append(f"[a{i}_{k}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={dd - 0.02:.3f}:d=0.02[y{j}]")
f.append("".join(f"[x{j}][y{j}]" for j in range(n)) + f"concat=n={n}:v=1:a=1[v][a]")
f.append("[a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[an]")
cmd = ["ffmpeg", "-v", "error", "-y"]
for v in archivos: cmd += ["-i", v]
cmd += ["-filter_complex", ";".join(f), "-map", "[v]", "-map", "[an]", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-c:a", "aac", "-b:a", "192k", out]
subprocess.run(cmd, check=True)
t = 0.0; tiempos = []
for s in segs:
    tiempos.append({"texto": s["texto"], "desde": round(t, 2), "hasta": round(t + s["fin"] - s["ini"], 2), "orig": [s["archivo"], s["ini"], s["fin"]]}); t += s["fin"] - s["ini"]
json.dump({"duracion": round(t, 2), "tramos": tiempos}, open(os.path.join(os.path.dirname(out) or ".", "tiempos.json"), "w"), ensure_ascii=False, indent=1)
print(f"Listo: {out}, {t:.1f} s")
