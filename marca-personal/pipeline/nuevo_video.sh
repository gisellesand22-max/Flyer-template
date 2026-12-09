#!/bin/bash
# Crea la carpeta de un video nuevo a partir de la plantilla.
# Uso: bash marca-personal/pipeline/nuevo_video.sh nombre   (crea video-nombre/ en la raíz del repositorio)
set -e
RAIZ="$(cd "$(dirname "$0")/../.." && pwd)"
D="$RAIZ/video-$1"
[ -e "$D" ] && { echo "Ya existe $D"; exit 1; }
cp -r "$RAIZ/marca-personal/plantilla-video" "$D"
mkdir -p "$D/assets" "$D/output" "$D/public/stickers"
cp "$D/guion.ejemplo.json" "$D/guion.json"
(cd "$D" && npm install --no-audit --no-fund --silent)
echo "Listo: $D. Siguiente: analizar.py con los videos de Giselle."
