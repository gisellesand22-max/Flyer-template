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
10. **Retoque (solo si lo pide):** suavizado de piel de cara y cuello, y dientes un poco más blancos, con `marca-personal/componentes/retoque.py`. Es suave y natural. No se retoca el cuerpo ni el fondo.
