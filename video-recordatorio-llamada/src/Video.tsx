import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Base } from "./Layers";
import { Clip, Grande, Grupo, Paso, Serie, Sticker, Titulo, clampX, useT } from "./Piezas";
import guion from "../guion.json";

// Todo el contenido sale de guion.json (ver marca-personal/plantilla-video/guion.ejemplo.json).
type Capa = Record<string, any>;
export const Video: React.FC = () => {
  const t = useT();
  const zoom: [number, number][] = guion.zoom as [number, number][];
  const z = interpolate(t, zoom.map((k) => k[0]), zoom.map((k) => k[1]), { ...clampX, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 600px" }}>
        <Base />
      </AbsoluteFill>
      {(guion.capas as Capa[]).map((c, i) => {
        switch (c.tipo) {
          case "grande": return <Grande key={i} texto={c.texto} at={c.at} to={c.to} y={c.y} tam={c.tam} pixel={c.pixel} x={c.x} align={c.align} tachadoAt={c.tachadoAt} />;
          case "grupo": return <Grupo key={i} icono={c.icono} at={c.at} to={c.to} lado={c.lado} cy={c.cy} etiquetas={c.etiquetas} />;
          case "sticker": return <Sticker key={i} src={c.src} at={c.at} to={c.to} cx={c.cx} cy={c.cy} w={c.w} ratio={c.ratio} />;
          case "clip": return <Clip key={i} src={c.src} at={c.at} to={c.to} cx={c.cx} cy={c.cy} w={c.w} ratio={c.ratio} />;
          case "paso": return <Paso key={i} n={c.n} texto={c.texto} at={c.at} to={c.to} y={c.y} />;
          default: return null;
        }
      })}
      <Serie nombre={guion.serie} color={guion.serieColor as "aqua" | "profundo" | "blanco"} hasta={guion.tTitulos} />
      <Titulo lineas={guion.titulo} hasta={guion.tTitulos} y={(guion as any).tituloY} />
    </AbsoluteFill>
  );
};
