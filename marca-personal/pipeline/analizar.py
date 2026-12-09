# Paso 2 del flujo: analiza uno o varios videos de Giselle (en el orden en que se unirán).
# Detecta pausas, transcribe CADA tramo con voz por separado (así no se inventan repeticiones),
# marca lo dudoso y escribe un borrador de cortes.
# Uso: python3 analizar.py carpeta_salida video1.mov [video2.mov ...]
# Salida: analisis.md (para leer), cortes.json (para cortar.py; editable)
import sys, os, re, json, subprocess, difflib, wave
import numpy as np
from faster_whisper import WhisperModel

out = sys.argv[1]; videos = sys.argv[2:]
os.makedirs(out, exist_ok=True)
MARGEN = 0.05          # segundos que se dejan a cada lado de cada tramo
PAUSA_MIN = 0.3        # pausas de esta duración o más se cortan
RUIDO = {"gracias por ver", "suscríbete", "subtítulos", "amara.org", "gracias por vernos"}
modelo = WhisperModel("medium", device="cpu", compute_type="int8")

def norm(t): return re.sub(r"[^a-záéíóúüñ0-9 ]", "", t.lower()).strip()

segmentos = []
for i, v in enumerate(videos):
    wav = os.path.join(out, f"audio_{i}.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", v, "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
    w = wave.open(wav); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    dur = len(a) / 16000
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", v, "-af", f"silencedetect=noise=-32dB:d={PAUSA_MIN}", "-vn", "-f", "null", "-"], capture_output=True, text=True).stderr
    ini = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r)]
    fin = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r)]
    pausas = list(zip(ini, fin + [dur] * (len(ini) - len(fin))))
    voz = []; cursor = 0.0
    for s, e in pausas:
        if s - cursor > 0.15: voz.append((cursor, s))
        cursor = e
    if dur - cursor > 0.15: voz.append((cursor, dur))
    for (s, e) in voz:
        seg = a[int(s * 16000):int(e * 16000)]
        res, _ = modelo.transcribe(seg, language="es", vad_filter=False, condition_on_previous_text=False, beam_size=5)
        texto = " ".join(x.text.strip() for x in res).strip()
        segmentos.append({"archivo": i, "ini": round(max(0, s - MARGEN), 2), "fin": round(min(dur, e + MARGEN), 2), "texto": texto, "marcas": [], "usar": True})

# Marcas
for k, sg in enumerate(segmentos):
    n = norm(sg["texto"])
    if not n or any(x in n for x in RUIDO) or (sg["fin"] - sg["ini"] < 0.6 and len(n.split()) < 2):
        sg["marcas"].append("ruido o vacío: no es voz real"); sg["usar"] = False
    if re.search(r"\d", sg["texto"]) or re.search(r"\b(uno|dos|tres|diez|veinte|cien|cientos|mil|millón)\b", n):
        sg["marcas"].append("cifra: confirmar con Giselle")
    if re.search(r"(?<![.¿¡] )(?<!^)\b[A-ZÁÉÍÓÚ][a-záéíóúñ]{2,}", sg["texto"]):
        sg["marcas"].append("nombre propio: confirmar escritura")
    if sg["texto"].rstrip().endswith(("...", "…")):
        sg["marcas"].append("frase cortada: posible intento fallido")
# Repetidos: si un tramo se parece mucho a uno posterior, se descarta el primero (la toma completa es la última)
for k, sg in enumerate(segmentos):
    n = norm(sg["texto"])
    for j in range(k + 1, min(k + 4, len(segmentos))):
        m = norm(segmentos[j]["texto"])
        if n and m and (difflib.SequenceMatcher(None, n, m[:len(n) + 15]).ratio() > 0.6 or m.startswith(n[:25])):
            sg["marcas"].append(f"repetido en el tramo {j + 1}: se descarta este y se queda el último"); sg["usar"] = False; break

json.dump({"archivos": videos, "segmentos": segmentos}, open(os.path.join(out, "cortes.json"), "w"), ensure_ascii=False, indent=1)
with open(os.path.join(out, "analisis.md"), "w") as f:
    f.write("# Análisis de voz\n\n")
    for k, sg in enumerate(segmentos, 1):
        f.write(f"{k}. [{'USAR' if sg['usar'] else 'QUITAR'}] archivo {sg['archivo'] + 1}, {sg['ini']} a {sg['fin']} s: {sg['texto']}\n")
        for m in sg["marcas"]: f.write(f"   - {m}\n")
    usados = [s for s in segmentos if s["usar"]]
    f.write(f"\nTramos usados: {len(usados)} de {len(segmentos)}. Duración estimada: {sum(s['fin'] - s['ini'] for s in usados):.1f} s\n")
print(open(os.path.join(out, "analisis.md")).read())
