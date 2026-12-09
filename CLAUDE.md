# Instrucciones para este repositorio

Repositorio de videos de Giselle (contenido de IA, tecnología y wearables para TikTok). La guía completa de marca está en `marca-personal/brandbook.md`. Léela antes de editar un video nuevo.

## Título de la serie: ANOTHER DAY ANOTHER UPDATE

Se escribe siempre exactamente así, en todos los videos de esta serie. Código listo para copiar: `marca-personal/componentes/SerieAnotherDay.tsx`.

1. Texto en mayúsculas, en dos filas, alineado a la derecha, arriba a la derecha del video (1080 x 1920):
   1. Fila 1: `ANOTHER` + `DAY`
   2. Fila 2: `ANOTHER` + `UPDATE`
2. `ANOTHER`: Poppins ExtraBold (800), 74 px, interletrado -2 px.
3. `DAY` y `UPDATE`: fuente pixel (Pixelify Sans Bold 700), 110 px, interletrado 3 px.
4. Las filas van a 80 px y 200 px del borde superior, a 40 px del borde derecho. Las palabras de cada fila van alineadas por la línea base, con 22 px entre ellas.
5. Color: aqua profundo `#0B5E66` sobre fondos claros (pared). Aqua `#7FE3E8` solo si el fondo es oscuro.
6. Animación: cada palabra entra con aparición suave y sube 24 px con frenado, sin rebote ni cambio de tamaño, en el segundo exacto en que Giselle la dice. Orden: ANOTHER, DAY, ANOTHER, UPDATE.
7. Se queda en pantalla al inicio junto con el título del video (hasta unos 4 segundos), para poder tomar la captura de portada.
8. Si Giselle no dice la frase en el audio, aparece igual al inicio con los tiempos por defecto del componente.
9. No se cambia el fondo del video: nada de fondo azul, tinte o degradado.

### Estilo completo aprobado de esta serie (video CURP biométrica, versión 3, 1 de diciembre)

Código de referencia: `video-curp/src/Curp.tsx`, componentes `SerieTitulo` y `Titulos`. Giselle a pantalla completa con su fondo natural y este orden de títulos:

1. **Serie** (arriba a la derecha, aqua profundo): como en los puntos de arriba. Entra palabra por palabra cuando ella la dice.
2. **Título del video** (abajo a la izquierda, sobre su ropa oscura, a 60 px del borde izquierdo), en aqua `#7FE3E8` con sombra suave:
   1. Palabra principal en Poppins ExtraBold (Poppins 900) 290 px, a 925 px del borde superior. Ejemplo: "CURP".
   2. Palabra de apoyo en fuente pixel 138 px, a 1190 px. Ejemplo: "biométrica,".
   3. Frase final en Poppins Bold 90 px, a 1355 px. Ejemplo: "la tecnología detrás".
3. Los dos títulos se quedan unos 4.4 segundos al inicio, para tomar la portada. Salen con desvanecido.
4. Todo lo demás del video sigue las reglas generales de abajo: palabras clave alrededor, animaciones sobre ella, zoom suave, sin rebotes.

## Título de la serie: TECH 0 DRAMA

Se escribe siempre así (estilo aprobado el 1 de diciembre, tomado de una referencia de TikTok). Código de referencia: `video-chatgpt-no-sabe-todo/src/Sabe.tsx`, componente `Titulos`.

1. Centrado arriba, en tres bloques, con el título del video debajo de la serie:
   1. Serie: `TECH` + `0` + `DRAMA` en una sola línea, en **blanco**, a 120 px del borde superior. `TECH` y `DRAMA` en Poppins Bold 46 px con interletrado 8 px; el `0` en fuente pixel (Pixelify Sans) 70 px.
   2. Línea chica del título en **blanco** (Poppins SemiBold 64 px), por ejemplo "No es que".
   3. Palabra clave del título en **aqua** `#7FE3E8`, muy grande (Poppins Black 196 px, interletrado -6 px). Es el nombre del video.
   4. Cierre del título en blanco (Poppins SemiBold 64 px) con una palabra en pixel de 84 px, por ejemplo "sepa TODO".
2. Sombra suave detrás del texto (`0 2px 18px rgba(0,0,0,0.5)`) para que se lea sobre árboles o cielo.
3. Aparece con desvanecido suave (sin rebote) y se queda unos 5 segundos al inicio, junto con el título del video, para tomar la portada.
4. Si Giselle no dice "Tech 0 Drama" en el audio, no se sincroniza con la voz.
5. La apertura va sobre su video con el fondo natural. No usar fondo azul, mapa ni degradado (en Google Maps y el tráfico se quitaron). Si su cabeza queda cerca de los títulos, se baja la palabra principal para que no tape su cara.

## Reglas generales de estilo (resumen)

1. Aqua `#7FE3E8` es el color principal. Variaciones: aqua profundo `#0B5E66`, aqua medio `#1A9AA3`, aqua claro `#E4F4F5`. Nunca el antiguo Tinta `#0E2F3A`.
2. Fuentes: Poppins y pixel (Pixelify Sans). En títulos grandes, la C en pixel se lee como O: usa Poppins para "CURP" y similares.
3. Giselle a pantalla completa con su fondo natural. Palabras alrededor (arriba, a los lados, detrás de su cabeza), con tamaños muy distintos y animaciones encima de ella.
4. Split screen solo en algunas tomas, nunca en todo el video.
5. Se cortan los silencios y se quitan las palabras repetidas.
6. Escribe en español, sin guiones largos ni jerga, y no inventes datos: si algo del audio no está claro (un año, un nombre), pregúntale en vez de ponerlo en pantalla.
7. **Fondo: nunca teñir ni difuminar el fondo con color aqua.** Solo se puede cambiar el fondo si es una imagen (por ejemplo un mapa) y solo si Giselle lo pide. Por defecto el fondo de su video se queda natural.
8. **Animaciones sin rebote.** El texto entra con aparición suave y sube un poco con frenado, y sale con desvanecido. No hay resortes ni efectos de salto, y el texto no crece ni se encoge.
9. **Zoom suave y continuo.** Acercamiento lento y alejamiento suave. Nunca cambia de tamaño en los cortes ni da golpes de zoom en palabras clave.
10. **Retoque de piel y dientes: se aplica siempre con el preset guardado.** Es el nivel que Giselle aprobó en el video "No es que ChatGPT sepa todo" y se usa igual en todos sus videos, con `marca-personal/pipeline/retoque.py`.

## Presets (valores guardados)

| Preset | Valor | Notas |
|---|---|---|
| Suavizado de piel (`SUAVE`) | **0.2** (escala de 0 a 1) | Un filtro bilateral (9, 30, 7) mezclado al 20% sobre cara y cuello. 0.6 y 0.3 fueron rechazados por demasiado suaves. |
| Escala con el tamaño de la cara (`REF_CARA`) | **173 px** | Ancho de cara del video de ChatGPT, donde se aprobó el nivel. El filtro se escala con el ancho real de la cara (`k = ancho / 173`, entre 1 y 3.5). Sin esto, en videos con la cara grande (unos 410 px en Google Maps y CURP) la piel se veía con mucha textura. |
| Dientes (`DIENTES`) | **1.0** | Solo se aclaran los píxeles de dientes, con menos saturación y un poco más de brillo. |
| Alcance | Cara y cuello, y dientes | No se retoca el cuerpo ni el fondo. |

Uso: `python3 marca-personal/pipeline/retoque.py public/toma.mp4 public/matte marca-personal/modelos/face_detection_yunet.onnx public/toma_retoque.mp4`. Detector de caras YuNet, que se baja de https://huggingface.co/opencv/face_detection_yunet. Si Giselle dice que se ve con mucha textura o muy plástica, se ajusta `SUAVE` (por ejemplo 0.3 más suave, 0.15 menos) y se guarda aquí.

## Hashtags de Giselle (guardados el 3 de diciembre)

Cuando Giselle pida textos o captions para publicar, usa estos hashtags como base, junto con los del tema del video y el de su serie:

1. **Base fija:** `#technology #ia #vibecoding #claude`
2. **Serie:** `#AnotherDayAnotherUpdate` para esa serie y `#Tech0Drama` para Tech 0 Drama.
3. **Del tema:** 1 o 2 etiquetas específicas del video (por ejemplo `#GoogleMaps`, `#CURP`, `#iPhoneDuo`).
4. Los textos de publicación salen solo de lo que Giselle dice en el video. Sin guiones largos y sin datos inventados. Si algo del audio no está claro (un año, un nombre), pregúntale.

## Título del video: estilo gigante (aprobado por Giselle el 4 de diciembre)

Referencia: una captura de TikTok con la palabra "my claude dashboard" enorme. Aplica al TÍTULO DEL VIDEO en todas las series. El título de la serie sigue siendo el de cada serie, arriba. Código de referencia: `video-wearable-sin-pantalla/src/Wear.tsx`, componente `Titulo`.

1. Minúsculas, en 2 a 4 líneas apiladas, con muy poco espacio entre líneas (interlineado 0.9).
2. Mega grande: cada línea llega casi de borde a borde, con **60 px de margen a cada lado**. Poppins Black (900), aqua `#7FE3E8`, interletrado de -3.5% del tamaño. Ejemplo (video wearable): "wearable" 200 px, "sin" 270 px, "suscripción" 160 px.
3. Sombra suave (`0 3px 22px rgba(0,0,0,0.5)`) para que se lea sobre su ropa clara.
4. **Sin estrellas ni elementos extras.** No se pone en pixel: en tamaño grande la S pixel se lee mal.
5. Va abajo, sobre su ropa, debajo de la cara (arriba de 1010 px en una toma como esta). Se ajusta para no tapar la cara ni salirse de los márgenes.
6. Cada línea entra cuando ella dice la palabra, con aparición suave y sube 24 px, sin rebote. Se queda hasta unos 4.5 segundos, para la portada.

## Serie TECH DONE GOOD (propuesta del 4 de diciembre, falta que Giselle la apruebe)

Dos filas arriba a la derecha, como ANOTHER DAY: `TECH` (Poppins 800, 74 px) + `DONE` (pixel 110 px) y debajo `GOOD` (Poppins 800, 74 px), alineadas a la derecha, aqua profundo `#0B5E66`, fila 1 a 80 px y fila 2 a 200 px del borde superior. Se quedan hasta unos 4.5 segundos junto con el título.

## Stickers y capturas (reglas de Giselle, 9 de diciembre)

1. **Siempre derechos.** Ningún sticker, captura o tarjeta se inclina ni se gira. Solo pueden aparecer con desvanecido y flotar un poco hacia arriba y abajo. (La inclinación con perspectiva que se usó en videos anteriores ya no se usa.)
2. **Iconos de iPhone: solo los reales.** No dibujar iconos que imiten apps de Apple (Ajustes, Teléfono, Apps). Se usan capturas reales de su iPhone, recortadas como stickers con borde blanco y esquinas redondeadas. Si faltan, se le piden y mientras tanto los pasos van en texto.
3. **Privacidad:** los números de teléfono de las capturas se difuminan con un desenfoque neutro (nunca aqua) hasta que no se puedan leer.
4. Texto de la serie sobre fondo oscuro arriba (techo, árboles): aqua `#7FE3E8` con sombra, no aqua profundo.

## Flujo automático de edición (9 de diciembre)

Para cada video nuevo se usa la skill `editar-video` (`.claude/skills/editar-video/SKILL.md`), con los scripts de `marca-personal/pipeline/` y la plantilla `marca-personal/plantilla-video/`, que arma todo desde un `guion.json`. Hay tres puntos de revisión con Giselle: guion, video final y hora de publicación en Buffer. Los modelos de silueta y de caras están en `marca-personal/modelos/`.
