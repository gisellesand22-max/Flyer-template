import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FPS, PIXEL, POPPINS, popAt } from "./brand";
import { Base } from "./Layers";

// Serie TECH DONE GOOD. Video "wearable sin suscripción" (Luna Band). Giselle a pantalla completa, fondo natural.
// Los eventos se escriben con el segundo del video ORIGINAL (donde ella dice cada palabra) y `cut` lo convierte al video cortado.
const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.out(Easing.cubic);

// Tramos con voz del original que se conservan (mismos de scripts/cortar_silencios.py)
const SEGS: [number, number][] = [[0.86, 4.64], [4.94, 8.36], [8.59, 11.68], [12.0, 14.11], [14.44, 17.92], [18.66, 21.48], [22.09, 27.87], [28.1, 29.14], [29.74, 36.1]];
const cut = (o: number) => {
  let acc = 0;
  for (const [a, b] of SEGS) {
    if (o < a) return acc;
    if (o <= b) return acc + (o - a);
    acc += b - a;
  }
  return acc;
};
const END = cut(36.1);
const T_TITLES = 4.5; // los dos títulos se quedan hasta aquí

// Zoom suave y continuo
const zoomAt = (t: number) => interpolate(t, [0, 4.4, 11, 12.5, 20, 21.5, END], [1.0, 1.0, 1.06, 1.0, 1.06, 1.0, 1.05], { ...clampX, easing: Easing.inOut(Easing.sin) });

const useT = () => useCurrentFrame() / FPS;
const SH = "0 3px 22px rgba(0,0,0,0.5)";

// Aparición suave, sube 24 px con frenado. Sale con desvanecido.
const useIn = (at: number, to: number) => {
  const t = useT();
  const a = easeOut(interpolate(t, [at, at + 0.3], [0, 1], clampX));
  const out = interpolate(t, [to - 0.2, to], [1, 0], clampX);
  return { show: t >= at && t <= to, p: a, op: Math.min(1, a * 1.6) * out, dy: (1 - a) * 24 };
};

// ───────── Título del video: gigante, minúsculas, aqua, márgenes de 60 px ─────────
const TituloLinea: React.FC<{ text: string; at: number; y: number; size: number; pixel?: boolean }> = ({ text, at, y, size, pixel }) => {
  const { show, op, dy } = useIn(at, T_TITLES);
  if (!show) return null;
  return (
    <div style={{ position: "absolute", left: 60, top: y, opacity: op, transform: `translateY(${dy}px)`, fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 900, fontSize: size, lineHeight: 0.9, letterSpacing: pixel ? 2 : -size * 0.035, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};
const TITULO_Y = 1010;
const Titulo: React.FC = () => (
  <>
    <TituloLinea text="wearable" at={cut(1.52) - 0.1} y={TITULO_Y} size={200} />
    <TituloLinea text="sin" at={cut(1.94) - 0.1} y={TITULO_Y + 175} size={270} />
    <TituloLinea text="suscripción" at={cut(3.5)} y={TITULO_Y + 395} size={160} />
  </>
);

// ───────── Serie TECH DONE GOOD: arriba a la derecha, aqua profundo, dos filas ─────────
const SerieTitulo: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  if (t > T_TITLES) return null;
  const out = interpolate(t, [T_TITLES - 0.2, T_TITLES], [1, 0], clampX);
  const word = (at: number, txt: string, pixel: boolean) => {
    const p = popAt(frame, fps, at);
    return <span style={{ fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 800, fontSize: pixel ? 110 : 74, letterSpacing: pixel ? 3 : -2, color: C.deep, opacity: t >= at ? Math.min(1, p * 2) * out : 0, transform: `translateY(${(1 - p) * 24}px)` }}>{txt}</span>;
  };
  const row = (a1: number, a2: number, w1: string, w2: string, y: number) => (
    <div style={{ position: "absolute", right: 40, top: y, display: "flex", alignItems: "baseline", gap: 22 }}>
      {word(a1, w1, false)}
      {word(a2, w2, true)}
    </div>
  );
  return (
    <>
      {row(0.15, 0.4, "TECH", "DONE", 80)}
      {row(0.65, 0.9, "GOOD", "", 200)}
    </>
  );
};

// ───────── Iconos de línea aqua ─────────
const S = { fill: "none", stroke: C.aqua, strokeWidth: 12, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width="100%" height="100%" viewBox="0 0 240 240" style={{ filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.45))" }}>{children}</svg>
);
const IcPulso = () => <Svg><path {...S} d="M14 128 H72 L96 64 L132 192 L158 104 L174 128 H226" /></Svg>;
const IcTemp = () => <Svg><rect {...S} x="92" y="24" width="56" height="130" rx="28" /><circle {...S} cx="120" cy="184" r="34" /><line {...S} x1="120" y1="80" x2="120" y2="176" /><line {...S} x1="176" y1="56" x2="206" y2="56" /><line {...S} x1="176" y1="92" x2="206" y2="92" /></Svg>;
const IcOxi = () => <Svg><path {...S} d="M120 20 C120 20 54 100 54 150 C54 188 84 216 120 216 C156 216 186 188 186 150 C186 100 120 20 120 20 Z" /><text x="120" y="172" textAnchor="middle" fontFamily={PIXEL} fontWeight={700} fontSize="64" fill={C.aqua}>O2</text></Svg>;
const IcMov = () => <Svg><path {...S} d="M120 20 V220 M20 120 H220 M120 20 L96 48 M120 20 L144 48 M120 220 L96 192 M120 220 L144 192 M20 120 L48 96 M20 120 L48 144 M220 120 L192 96 M220 120 L192 144" /></Svg>;
const IcLuna = () => <Svg><path {...S} d="M170 30 C110 40 70 90 78 150 C86 200 140 226 190 206 C130 196 108 140 128 96 C138 74 152 50 170 30 Z" /></Svg>;
const IcRecup = () => <Svg><path {...S} d="M196 120 A76 76 0 1 1 164 58" /><path {...S} d="M150 28 L168 62 L132 74" /></Svg>;
const IcAct = () => <Svg><path {...S} d="M136 18 L64 130 H116 L100 222 L176 106 H124 Z" /></Svg>;
const IcApp = () => <Svg><rect {...S} x="62" y="16" width="116" height="208" rx="24" /><line {...S} x1="104" y1="40" x2="136" y2="40" /><line {...S} x1="92" y1="190" x2="92" y2="150" /><line {...S} x1="120" y1="190" x2="120" y2="110" /><line {...S} x1="148" y1="190" x2="148" y2="130" /></Svg>;

// Grupo: icono arriba y una o dos palabras abajo, sobre ella. Alterna izquierda y derecha. Sin cajas.
type Lab = { text: string; at: number; to: number; pixel?: boolean };
const Grupo: React.FC<{ icon: React.ReactNode; at: number; to: number; cx: number; labels: Lab[]; cy?: number }> = ({ icon, at, to, cx, labels, cy = 1290 }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const sway = 6 * Math.sin((t - at) * 1.1);
  const lab = labels.find((l) => t >= l.at && t <= l.to) || null;
  const lp = lab ? easeOut(interpolate(t, [lab.at, lab.at + 0.25], [0, 1], clampX)) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: cx - 120, top: cy - 120, width: 240, height: 240, opacity: op, transform: `translateY(${dy + sway}px) rotate(${2 * Math.sin((t - at) * 0.9)}deg)` }}>{icon}</div>
      {lab && (
        <div style={{ position: "absolute", left: 60, width: 960, top: cy + 140, textAlign: "center", opacity: lp * op, transform: `translateY(${(1 - lp) * 24}px)`, fontFamily: lab.pixel ? PIXEL : POPPINS, fontWeight: lab.pixel ? 700 : 900, fontSize: lab.pixel ? 120 : 112, lineHeight: 1, letterSpacing: lab.pixel ? 3 : -3, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
          {lab.text}
        </div>
      )}
    </>
  );
};

// Texto suelto grande (con raya opcional que se dibuja de izquierda a derecha)
const Big: React.FC<{ text: string; at: number; to: number; y: number; size: number; pixel?: boolean; x?: number; align?: "left" | "center" | "right"; strikeAt?: number }> = ({ text, at, to, y, size, pixel, x = 60, align = "center", strikeAt }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const pos: React.CSSProperties = align === "center" ? { left: 0, right: 0, textAlign: "center" } : align === "right" ? { right: 1080 - x, textAlign: "right" } : { left: x, textAlign: "left" };
  const sp = strikeAt === undefined ? 0 : easeOut(interpolate(t, [strikeAt, strikeAt + 0.35], [0, 1], clampX));
  return (
    <div style={{ position: "absolute", top: y, ...pos, opacity: op, transform: `translateY(${dy}px)` }}>
      <span style={{ position: "relative", display: "inline-block", fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 900, fontSize: size, lineHeight: 1, letterSpacing: pixel ? 3 : -size * 0.03, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
        {text}
        {strikeAt !== undefined && <span style={{ position: "absolute", left: 0, top: "56%", height: size * 0.07, width: `${sp * 100}%`, background: C.aqua, borderRadius: 99, boxShadow: SH }} />}
      </span>
    </div>
  );
};

// Foto del producto con inclinación suave (sin rebote)
const Foto: React.FC<{ src: string; at: number; to: number; cx: number; cy: number; w: number; ratio: number; ph?: number }> = ({ src, at, to, cx, cy, w, ratio, ph = 0 }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const s = t - at;
  const ry = 8 * Math.sin(s * 1.2 + ph), rx = 3.5 * Math.sin(s * 0.9 + ph + 1), rz = 1.6 * Math.sin(s * 0.8 + ph + 2), fy = 10 * Math.sin(s * 1.05 + ph);
  const h = w / ratio;
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity: op, transform: `translateY(${dy + fy}px) perspective(1500px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, borderRadius: 30, overflow: "hidden", boxShadow: "0 28px 70px rgba(0,0,0,0.4)" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

export const Video: React.FC = () => {
  const t = useT();
  const z = zoomAt(t);
  const L = 300, R = 780; // centros izquierdo y derecho de los grupos
  return (
    <AbsoluteFill style={{ background: C.white }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 600px" }}>
        <Base />
      </AbsoluteFill>

      {/* Producto */}
      <Foto src="producto/luna_band.png" at={cut(5.2)} to={cut(7.7)} cx={800} cy={1330} w={300} ratio={364 / 693} />
      <Big text="luna" at={cut(5.3)} to={cut(7.7)} y={1190} size={190} x={60} align="left" />
      <Big text="BAND" at={cut(5.6)} to={cut(7.7)} y={1380} size={190} x={60} align="left" pixel />
      <Grupo icon={<IcApp />} at={cut(7.75)} to={cut(9.4)} cx={R} cy={1250} labels={[{ text: "app", at: cut(7.9), to: cut(9.4), pixel: true }]} />

      {/* Sensores */}
      <Grupo icon={<IcPulso />} at={cut(9.55)} to={cut(12.0)} cx={L} labels={[{ text: "sensor de luz", at: cut(9.6), to: cut(10.75) }, { text: "pulso", at: cut(10.75), to: cut(12.0), pixel: true }]} />
      <Grupo icon={<IcTemp />} at={cut(12.45)} to={cut(14.4)} cx={R} labels={[{ text: "temperatura", at: cut(12.5), to: cut(13.7) }, { text: "piel", at: cut(13.7), to: cut(14.4), pixel: true }]} />
      <Grupo icon={<IcOxi />} at={cut(14.8)} to={cut(16.1)} cx={L} labels={[{ text: "oxígeno", at: cut(14.85), to: cut(15.35) }, { text: "sangre", at: cut(15.35), to: cut(16.1), pixel: true }]} />
      <Grupo icon={<IcMov />} at={cut(16.15)} to={cut(18.4)} cx={R} labels={[{ text: "acelerómetro", at: cut(16.2), to: cut(17.4), pixel: true }, { text: "movimientos", at: cut(17.45), to: cut(18.4) }]} />

      {/* Datos */}
      <Grupo icon={<IcLuna />} at={cut(19.85)} to={cut(20.4)} cx={L} labels={[{ text: "sueño", at: cut(19.88), to: cut(20.4) }]} />
      <Grupo icon={<IcRecup />} at={cut(20.3)} to={cut(21.12)} cx={R} labels={[{ text: "recuperación", at: cut(20.34), to: cut(21.12), pixel: true }]} />
      <Grupo icon={<IcAct />} at={cut(21.05)} to={cut(22.3)} cx={L} labels={[{ text: "actividad", at: cut(21.06), to: cut(22.3) }]} />

      {/* Precio y suscripción */}
      <Big text="$150" at={cut(22.4)} to={cut(24.2)} y={1130} size={330} pixel />
      <Big text="dólares" at={cut(23.28)} to={cut(24.2)} y={1470} size={120} />
      <Big text="mensualidad" at={cut(24.1)} to={cut(27.0)} y={1250} size={150} strikeAt={cut(24.7)} />
      <Big text="Whoop" at={cut(27.6)} to={cut(32.0)} y={1130} size={270} pixel />
      <Big text="cientos de" at={cut(29.06)} to={cut(32.0)} y={1440} size={110} />
      <Big text="dólares al año" at={cut(30.2)} to={cut(32.0)} y={1550} size={110} />
      <Big text="mejor opción" at={cut(32.08)} to={cut(33.4)} y={1250} size={140} />
      <Big text="suscripción" at={cut(33.5)} to={cut(36.1)} y={1250} size={160} strikeAt={cut(34.3)} />

      <SerieTitulo />
      <Titulo />
    </AbsoluteFill>
  );
};
