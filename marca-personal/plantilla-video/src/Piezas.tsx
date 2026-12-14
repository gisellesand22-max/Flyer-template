import React from "react";
import { Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FPS, PIXEL, POPPINS, popAt } from "./brand";
import anchos from "./anchos_poppins900.json";

// Piezas de estilo de Giselle (ver CLAUDE.md). Todo en segundos del video ya cortado.
// Reglas: sin rebote, aparición suave + sube 24 px, salida con desvanecido, stickers derechos, zoom suave.
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.out(Easing.cubic);
export const SH = "0 3px 22px rgba(0,0,0,0.6), 0 0 8px rgba(0,0,0,0.35)";
export const useT = () => useCurrentFrame() / FPS;

export const useIn = (at: number, to: number) => {
  const t = useT();
  const a = easeOut(interpolate(t, [at, at + 0.3], [0, 1], clampX));
  const out = interpolate(t, [to - 0.2, to], [1, 0], clampX);
  return { show: t >= at && t <= to, op: Math.min(1, a * 1.6) * out, dy: (1 - a) * 24 };
};

// ───────── Título del video: gigante, minúsculas, aqua, 60 px de margen, cada línea llena el ancho ─────────
const MARGEN = 60;
const emDe = (txt: string) => [...txt].reduce((s, c) => s + ((anchos as Record<string, number>)[c] ?? 0.6) - 0.035, 0);
export const tamanoLinea = (txt: string) => Math.floor((1080 - 2 * MARGEN) / emDe(txt));

export type TituloP = { lineas: string[]; hasta: number; y?: number; entradas?: number[] };
export const Titulo: React.FC<TituloP> = ({ lineas, hasta, y, entradas }) => {
  const sizes = lineas.map(tamanoLinea);
  const total = sizes.reduce((s, z) => s + z * 0.9, 0);
  let top = y ?? Math.min(1010, 1640 - total);
  return (
    <>
      {lineas.map((txt, i) => {
        const size = sizes[i];
        const at = entradas?.[i] ?? 0.2 + 0.35 * i;
        const el = <Linea key={i} text={txt} at={at} to={hasta} y={top} size={size} />;
        top += size * 0.9;
        return el;
      })}
    </>
  );
};
const Linea: React.FC<{ text: string; at: number; to: number; y: number; size: number }> = ({ text, at, to, y, size }) => {
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  return (
    <div style={{ position: "absolute", left: MARGEN, top: y, opacity: op, transform: `translateY(${dy}px)`, fontFamily: POPPINS, fontWeight: 900, fontSize: size, lineHeight: 0.9, letterSpacing: -size * 0.035, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

// ───────── Series ─────────
export type SerieP = { nombre: string; color: "aqua" | "profundo" | "blanco"; hasta: number; tiempos?: number[] };
const colorDe = (c: SerieP["color"]) => (c === "profundo" ? C.deep : c === "blanco" ? C.white : C.aqua);
export const Serie: React.FC<SerieP> = ({ nombre, color, hasta, tiempos }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  if (t > hasta) return null;
  const out = interpolate(t, [hasta - 0.2, hasta], [1, 0], clampX);
  const col = colorDe(color);
  const sombra = color === "profundo" ? undefined : SH;
  const word = (at: number, txt: string, pixel: boolean, size?: number, weight = 800, ls = -2) => {
    const p = popAt(frame, fps, at);
    return <span style={{ fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : weight, fontSize: size ?? (pixel ? 110 : 74), letterSpacing: pixel ? 3 : ls, color: col, textShadow: sombra, opacity: t >= at ? Math.min(1, p * 2) * out : 0, transform: `translateY(${(1 - p) * 24}px)`, display: "inline-block" }}>{txt}</span>;
  };
  const row = (y: number, a: [number, number], w1: string, w2: string) => (
    <div style={{ position: "absolute", right: 40, top: y, display: "flex", alignItems: "baseline", gap: 22 }}>
      {w1 && word(a[0], w1, false)}
      {w2 && word(a[1], w2, true)}
    </div>
  );
  const tm = tiempos ?? [0.15, 0.4, 0.65, 0.9];
  if (nombre === "ANOTHER DAY ANOTHER UPDATE") return <>{row(80, [tm[0], tm[1]], "ANOTHER", "DAY")}{row(200, [tm[2], tm[3]], "ANOTHER", "UPDATE")}</>;
  if (nombre === "TECH DONE GOOD") return <>{row(80, [tm[0], tm[1]], "TECH", "DONE")}{row(200, [tm[2], tm[3]], "GOOD", "")}</>;
  // TECH 0 DRAMA: centrado arriba, en una línea, a 120 px del borde
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 22 }}>
      {word(tm[0], "TECH", false, 46, 700, 8)}{word(tm[1], "0", true, 70)}{word(tm[2], "DRAMA", false, 46, 700, 8)}
    </div>
  );
};

// ───────── Iconos de línea aqua (genéricos, NO imitan apps de Apple) ─────────
const S = { fill: "none", stroke: C.aqua, strokeWidth: 12, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width="100%" height="100%" viewBox="0 0 240 240" style={{ filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.45))" }}>{children}</svg>
);
const campana = "M120 28 C80 28 62 60 62 100 V140 L40 180 H200 L178 140 V100 C178 60 160 28 120 28 Z M100 200 C104 216 136 216 140 200";
export const ICONOS: Record<string, React.ReactNode> = {
  filtro: <Svg><path {...S} d="M24 36 H216 L140 120 V196 L100 216 V120 Z" /></Svg>,
  desconocido: <Svg><circle {...S} cx="120" cy="76" r="40" /><path {...S} d="M40 216 C40 160 80 136 120 136 C160 136 200 160 200 216" /><text x="120" y="96" textAnchor="middle" fontFamily={PIXEL} fontWeight={700} fontSize="64" fill={C.aqua}>?</text></Svg>,
  conocido: <Svg><circle {...S} cx="100" cy="76" r="40" /><path {...S} d="M20 216 C20 160 60 136 100 136 C140 136 180 160 180 216" /><path {...S} d="M150 120 L180 150 L226 96" /></Svg>,
  campana: <Svg><path {...S} d={campana} /></Svg>,
  campanaNo: <Svg><path {...S} d={campana} /><line {...S} x1="26" y1="30" x2="214" y2="218" /></Svg>,
  onda: <Svg>{[40, 80, 120, 160, 200].map((x, i) => { const h = [50, 110, 160, 90, 40][i]; return <line key={x} {...S} x1={x} y1={120 - h / 2} x2={x} y2={120 + h / 2} />; })}</Svg>,
  chat: <Svg><path {...S} d="M30 40 H210 V160 H110 L60 206 V160 H30 Z" /><line {...S} x1="70" y1="86" x2="170" y2="86" /><line {...S} x1="70" y1="120" x2="140" y2="120" /></Svg>,
  pulso: <Svg><path {...S} d="M14 128 H72 L96 64 L132 192 L158 104 L174 128 H226" /></Svg>,
  temperatura: <Svg><rect {...S} x="92" y="24" width="56" height="130" rx="28" /><circle {...S} cx="120" cy="184" r="34" /><line {...S} x1="120" y1="80" x2="120" y2="176" /><line {...S} x1="176" y1="56" x2="206" y2="56" /><line {...S} x1="176" y1="92" x2="206" y2="92" /></Svg>,
  oxigeno: <Svg><path {...S} d="M120 20 C120 20 54 100 54 150 C54 188 84 216 120 216 C156 216 186 188 186 150 C186 100 120 20 120 20 Z" /><text x="120" y="172" textAnchor="middle" fontFamily={PIXEL} fontWeight={700} fontSize="64" fill={C.aqua}>O2</text></Svg>,
  movimiento: <Svg><path {...S} d="M120 20 V220 M20 120 H220 M120 20 L96 48 M120 20 L144 48 M120 220 L96 192 M120 220 L144 192 M20 120 L48 96 M20 120 L48 144 M220 120 L192 96 M220 120 L192 144" /></Svg>,
  luna: <Svg><path {...S} d="M170 30 C110 40 70 90 78 150 C86 200 140 226 190 206 C130 196 108 140 128 96 C138 74 152 50 170 30 Z" /></Svg>,
  recuperacion: <Svg><path {...S} d="M196 120 A76 76 0 1 1 164 58" /><path {...S} d="M150 28 L168 62 L132 74" /></Svg>,
  actividad: <Svg><path {...S} d="M136 18 L64 130 H116 L100 222 L176 106 H124 Z" /></Svg>,
  app: <Svg><rect {...S} x="62" y="16" width="116" height="208" rx="24" /><line {...S} x1="104" y1="40" x2="136" y2="40" /><line {...S} x1="92" y1="190" x2="92" y2="150" /><line {...S} x1="120" y1="190" x2="120" y2="110" /><line {...S} x1="148" y1="190" x2="148" y2="130" /></Svg>,
};

// ───────── Capas ─────────
export type Etiqueta = { texto: string; at: number; to: number; pixel?: boolean };
export const Grupo: React.FC<{ icono: string; at: number; to: number; lado?: "izq" | "der"; cy?: number; etiquetas: Etiqueta[] }> = ({ icono, at, to, lado = "izq", cy = 1260, etiquetas }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const cx = lado === "izq" ? 300 : 780;
  const sway = 6 * Math.sin((t - at) * 1.1);
  const lab = etiquetas.find((l) => t >= l.at && t <= l.to) || null;
  const lp = lab ? easeOut(interpolate(t, [lab.at, lab.at + 0.25], [0, 1], clampX)) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: cx - 120, top: cy - 120, width: 240, height: 240, opacity: op, transform: `translateY(${dy + sway}px)` }}>{ICONOS[icono]}</div>
      {lab && (
        <div style={{ position: "absolute", left: 60, width: 960, top: cy + 140, textAlign: "center", opacity: lp * op, transform: `translateY(${(1 - lp) * 24}px)`, fontFamily: lab.pixel ? PIXEL : POPPINS, fontWeight: lab.pixel ? 700 : 900, fontSize: lab.pixel ? 120 : 112, lineHeight: 1, letterSpacing: lab.pixel ? 3 : -3, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>{lab.texto}</div>
      )}
    </>
  );
};

export const Grande: React.FC<{ texto: string; at: number; to: number; y: number; tam: number; pixel?: boolean; x?: number; align?: "left" | "center" | "right"; tachadoAt?: number }> = ({ texto, at, to, y, tam, pixel, x = 60, align = "center", tachadoAt }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const pos: React.CSSProperties = align === "center" ? { left: 0, right: 0, textAlign: "center" } : align === "right" ? { right: 1080 - x, textAlign: "right" } : { left: x, textAlign: "left" };
  const sp = tachadoAt === undefined ? 0 : easeOut(interpolate(t, [tachadoAt, tachadoAt + 0.35], [0, 1], clampX));
  return (
    <div style={{ position: "absolute", top: y, ...pos, opacity: op, transform: `translateY(${dy}px)` }}>
      <span style={{ position: "relative", display: "inline-block", fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 900, fontSize: tam, lineHeight: 1, letterSpacing: pixel ? 3 : -tam * 0.03, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
        {texto}
        {tachadoAt !== undefined && <span style={{ position: "absolute", left: 0, top: "56%", height: tam * 0.07, width: `${sp * 100}%`, background: C.aqua, borderRadius: 99, boxShadow: SH }} />}
      </span>
    </div>
  );
};

// Captura recortada como sticker: DERECHO (sin inclinar), borde blanco, sombra, flota un poco
export const Sticker: React.FC<{ src: string; at: number; to: number; cx: number; cy: number; w: number; ratio: number }> = ({ src, at, to, cx, cy, w, ratio }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const h = w / ratio;
  const fy = 6 * Math.sin((t - at) * 1.05);
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity: op, transform: `translateY(${dy + fy}px)`, filter: "drop-shadow(0 14px 30px rgba(0,0,0,0.45))" }}>
      <div style={{ position: "absolute", inset: -10, background: "#fff", borderRadius: 74 }} />
      <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </div>
  );
};

// Lista de pasos en texto (número pixel + nombre)
export const Paso: React.FC<{ n: number; texto: string; at: number; to: number; y: number }> = ({ n, texto, at, to, y }) => {
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  return (
    <div style={{ position: "absolute", left: 60, top: y, opacity: op, transform: `translateY(${dy}px)`, display: "flex", alignItems: "baseline", gap: 26, textShadow: SH, color: C.aqua, whiteSpace: "nowrap" }}>
      <span style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 84, lineHeight: 1 }}>{n}</span>
      <span style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 66, lineHeight: 1, letterSpacing: -1.5 }}>{texto}</span>
    </div>
  );
};

// Grabación de pantalla recortada como sticker: DERECHA, borde blanco, esquinas redondeadas, sin audio.
// El archivo ya viene recortado y con lo privado difuminado; empieza a reproducirse en `at`.
export const Clip: React.FC<{ src: string; at: number; to: number; cx: number; cy: number; w: number; ratio: number }> = ({ src, at, to, cx, cy, w, ratio }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const h = w / ratio;
  const fy = 6 * Math.sin((t - at) * 1.05);
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity: op, transform: `translateY(${dy + fy}px)`, filter: "drop-shadow(0 14px 30px rgba(0,0,0,0.45))" }}>
      <div style={{ position: "absolute", inset: -10, background: "#fff", borderRadius: 50 }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 42, overflow: "hidden", background: "#000" }}>
        <Sequence from={Math.round(at * FPS)}>
          <OffthreadVideo src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      </div>
    </div>
  );
};
