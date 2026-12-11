---
name: editar-video
description: Edita un video nuevo de Giselle de principio a fin con su estilo (corte de silencios y repeticiones, retoque de piel y dientes, título gigante, serie, capas, render) y lo prepara para publicar en Buffer. Úsalo cuando Giselle suba o mande un video nuevo, o pida editar, cortar, titular o publicar uno.
---

# Editar un video de Giselle

Antes de empezar lee `CLAUDE.md` (estilo, presets, reglas de stickers y hashtags) y `marca-personal/brandbook.md`. Responde siempre en español, sin guiones largos, sin jerga y sin inventar datos. Si algo no está claro (nombre, cifra, año), pregúntale.

Hay **3 puntos de revisión**. No sigas al siguiente sin la aprobación de Giselle: guion, video final y hora de publicación.

## Entrada

Los videos viven en la carpeta de Drive "GISELLE CONTEN" (ID `1vVihXmPlPFo-zHW8AYtgbKVRRjB1-X0w`), con una subcarpeta por serie. La serie sale de la subcarpeta donde Giselle sube el video:

| Subcarpeta | ID | Serie |
|---|---|---|
| ANOTHER DAY ANOTHER UPDATE | `1u1A-VTetSAaG5zTbj_Az1Qn_VWgGpVXQ` | `ANOTHER DAY ANOTHER UPDATE` |
| TECH 0 DRAMA | `1VsUEBshdOvJY239wmYIWtK_X7ub5bdoA` | `TECH 0 DRAMA` |
| TECH DONE GOOD | `1aoRJd9pDeBCeaQSpRIDIPE5cN3W8hSP5` | `TECH DONE GOOD` |

No hay tarea programada: Giselle avisa en el chat cuando sube algo ("subí un video"). Entonces busca los archivos nuevos con `search_files` (`'<ID de la subcarpeta>' in parents`, ordenados por fecha de modificación) y empieza por el paso 1. Si el video está fuera de una subcarpeta, pregunta la serie.

El título sale de lo que dice el video: propón uno y apruébalo con ella en el punto de revisión 1. Si renombró el archivo con el título, usa ese nombre tal cual. El nombre que pone el iPhone (primeras palabras del audio) no sirve como título. Nunca publiques un título que ella no haya visto.

Si subió un gancho y el contenido del mismo video, el nombre indica el orden (`1 gancho`, `2 contenido`); si no, pregunta o usa la hora de grabación del nombre.

Descarga de Drive: `curl -L -o assets/contenido.mov "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t"`.

## Pasos

1. **Carpeta del video:** `bash marca-personal/pipeline/nuevo_video.sh <nombre>`. Crea `video-<nombre>/` desde `marca-personal/plantilla-video`. Los originales van en `assets/`.
2. **Analizar:** `python3 marca-personal/pipeline/analizar.py video-<nombre>/analisis video-<nombre>/assets/*.mov`. Escribe `analisis.md` y `cortes.json`. Revisa las marcas: repetidos, frases cortadas, cifras, nombres. El análisis detecta tramos enteros; una falsa salida dentro de un tramo ("tú y…") se corrige a mano editando `ini` y `fin` en `cortes.json`.
3. **PUNTO DE REVISIÓN 1:** muéstrale el guion final tramo por tramo y las dudas. Espera su aprobación o cambios.
4. **Cortar:** `python3 marca-personal/pipeline/cortar.py video-<nombre>/analisis/cortes.json video-<nombre>/public/toma.mp4`. Genera `tiempos.json`. Transcribe el resultado (`analizar.py` sobre `toma.mp4`) y comprueba que no queden repeticiones ni pausas.
5. **Retoque:** primero la silueta, `python3 marca-personal/pipeline/matte.py public/toma.mp4 public/matte marca-personal/modelos/rvm_mobilenetv3_fp32.onnx`, luego `python3 marca-personal/pipeline/retoque.py public/toma.mp4 public/matte marca-personal/modelos/face_detection_yunet.onnx public/toma_retoque.mp4`. Siempre con el preset guardado (piel 0.2, dientes 1.0).
6. **Guion de la composición:** escribe `guion.json` (modelo: `marca-personal/plantilla-video/guion.ejemplo.json`). Los segundos salen de las palabras de `tiempos.json`. Reglas:
   1. Título del video: `titulo` es una lista de líneas en minúsculas; el tamaño se calcula solo para llenar el ancho con 60 px de margen.
   2. `serie` y `serieColor`: `aqua` si el fondo de arriba es oscuro, `profundo` si es claro.
   3. Capas: `grande`, `grupo` (icono con etiquetas), `sticker`, `paso`. Iconos disponibles en `Piezas.tsx`. Nunca dibujes iconos de apps de Apple.
   4. Capturas de Giselle: recórtalas como stickers (borde blanco, esquinas redondeadas), derechas, y difumina números de teléfono. Si faltan capturas de pasos de iPhone, pídeselas y mientras tanto usa `paso` en texto.
   5. Zoom suave y continuo. Sin rebote. Sin fondo azul ni tinte.
7. **Render:** `cd video-<nombre> && npm run render` y `npm run portada`. Revisa cuadros del resultado antes de enviarlo (títulos legibles, márgenes, nada tapa la cara).
8. **PUNTO DE REVISIÓN 2:** envía el video y la portada a Giselle. Aplica sus correcciones y vuelve a renderizar.
9. **Textos:** título de YouTube, caption y hashtags (ver abajo). Solo con lo que ella dice.
10. **Publicar en Buffer:** ver abajo. **PUNTO DE REVISIÓN 3:** confirma con ella la hora y las redes antes de programar.
11. **Aprender:** cada corrección de Giselle se guarda como regla en `CLAUDE.md` y se hace commit y push a la rama de desarrollo.

## Textos y hashtags

1. Título de YouTube: la frase de búsqueda natural, por ejemplo "Cómo filtrar llamadas de números desconocidos en iPhone".
2. Caption: la frase clave en la primera línea (es lo que se lee antes de "ver más"), una explicación corta con lo que ella dice, los pasos numerados si los hay y una pregunta final. Nada que ella no haya dicho.
3. Hashtags: base `#technology #ia #vibecoding #claude`, serie (`#AnotherDayAnotherUpdate`, `#Tech0Drama`, `#TechDoneGood`) y 1 o 2 del tema.

## Publicar en Buffer

1. `get_account` para la organización y la hora actual; `list_channels` para los canales. Nunca adivines IDs.
2. Sube el video desde el disco: `upload_asset` con `file: {name, size}` (máximo 100 MB, tamaño exacto en bytes). Devuelve una URL; sube con `curl --fail-with-body -X PUT --data-binary "@<ruta>" "<url>"`. Revisa con `list_assets` hasta que esté `ready`. Si pesa más de 100 MB, comprímelo con ffmpeg.
3. Carga el esquema de `create_post` con ToolSearch y crea una publicación por canal (TikTok, YouTube Shorts, Facebook Reels, según los canales conectados) con el video por `id`.
4. Modo programado con `dueAt` en la zona horaria de la cuenta, siempre en el futuro respecto de `currentTime`.
5. Informa a Giselle qué quedó programado, en qué red y a qué hora.
