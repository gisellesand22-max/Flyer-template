import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FPS, PIXEL, POPPINS, popAt } from "./brand";
import { Base, Person } from "./Layers";

// Serie ANOTHER DAY ANOTHER UPDATE: Giselle a pantalla completa con su fondo natural (estilo CURP v3).
// Tiempos en segundos del video ya cortado (27.9 s). Sin rebotes, zoom suave y continuo.
const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.out(Easing.cubic);
// Se quitaron cuatro repeticiones del audio. Todos los tiempos de este archivo están escritos en la línea de tiempo
// anterior a los cortes; `aViejo` convierte el tiempo real del video nuevo a esa línea de tiempo.
//   1. primer "Se te rompió" (0.88 s, en el segundo 4.26)
//   2. arranque falso "Para el ex-" (0.50 s, en el segundo 14.56 del video nuevo)
//   3. primer "después" de "25 días después, después de su lanzamiento" (0.23 s, en el 22.94)
const CORTES: [number, number][] = [[4.26, 0.88], [14.56, 0.5], [22.94, 0.23]];
const aViejo = (t: number) => t + CORTES.reduce((acc, [c, L]) => acc + (t >= c ? L : 0), 0);
const frameViejo = (f: number) => aViejo(f / FPS) * FPS;
// Segundo real del video nuevo en que aparece algo escrito en la línea de tiempo vieja
const aNuevo = (t: number) => t - ([[5.14, 0.88], [15.94, 0.5], [24.55, 0.23]] as [number, number][]).reduce((acc, [fin, L]) => acc + (t >= fin ? L : 0), 0);
const END = 26.23;
const T_TITLES = 5.9; // (línea vieja) los dos títulos se quedan hasta aquí: unos 0.8 s después de que ella termina la serie

// ───────── Zoom suave y continuo ─────────
const zoomAt = (t: number) =>
  interpolate(t, [0, 5.4, 12.1, 12.7, 20.0, 20.6, END], [1.0, 1.0, 1.07, 1.0, 1.07, 1.0, 1.06], { ...clampX, easing: Easing.inOut(Easing.sin) });

// ───────── Texto ─────────
type TxP = {
  text: string; at: number; to: number; y: number; size: number;
  x?: number; align?: "left" | "center" | "right"; pixel?: boolean; weight?: number; color?: string;
};
// Aparición suave y sube 24 px con frenado (sin rebote ni cambio de tamaño). Sale con desvanecido.
const Tx: React.FC<TxP> = ({ text, at, to, y, size, x = 40, align = "center", pixel, weight = 900, color = C.aqua }) => {
  const frame = frameViejo(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < at || t > to) return null;
  const p = popAt(frame, fps, at);
  const out = interpolate(t, [to - 0.2, to], [0, 1], clampX);
  const pos: React.CSSProperties =
    align === "center" ? { left: 0, right: 0, textAlign: "center" } :
    align === "right" ? { right: 1080 - x, textAlign: "right" } : { left: x, textAlign: "left" };
  return (
    <div
      style={{
        position: "absolute", top: y, ...pos, opacity: Math.min(1, p * 2) * (1 - out), transform: `translateY(${(1 - p) * 24}px)`,
        textShadow: color === C.deep ? undefined : "0 3px 20px rgba(0,0,0,0.45)",
        fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : weight, fontSize: size, lineHeight: 1,
        letterSpacing: pixel ? 4 : -size * 0.03, color, whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

// Serie en dos filas, arriba a la derecha, aqua profundo. Cada palabra entra cuando ella la dice.
const SerieTitulo: React.FC<{ t1: number[]; until: number }> = ({ t1, until }) => {
  const frame = frameViejo(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t > until) return null;
  const out = interpolate(t, [until - 0.2, until], [1, 0], clampX);
  const word = (at: number, txt: string, pixel: boolean) => {
    const p = popAt(frame, fps, at);
    return (
      <span style={{ fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 800, fontSize: pixel ? 110 : 74, letterSpacing: pixel ? 3 : -2, color: C.deep, opacity: t >= at ? Math.min(1, p * 2) * out : 0, transform: `translateY(${(1 - p) * 24}px)` }}>{txt}</span>
    );
  };
  const row = (a1: number, a2: number, w2: string, y: number) => (
    <div style={{ position: "absolute", right: 40, top: y, display: "flex", alignItems: "baseline", gap: 22 }}>
      {word(a1, "ANOTHER", false)}
      {word(a2, w2, true)}
    </div>
  );
  return (
    <>
      {row(t1[0], t1[1], "DAY", 80)}
      {row(t1[2], t1[3], "UPDATE", 200)}
    </>
  );
};

// Título del video: palabra principal enorme, palabra de apoyo en pixel y frase final (CLAUDE.md)
const Titulo: React.FC = () => (
  <>
    <Tx text="Apple" at={0.1} to={T_TITLES} y={925} x={60} align="left" size={290} />
    <Tx text="te vende" at={0.3} to={T_TITLES} y={1190} x={60} align="left" size={138} pixel />
    <Tx text="piezas del iPhone Duo" at={0.5} to={T_TITLES} y={1355} x={60} align="left" size={78} weight={700} />
  </>
);

// ───────── Tarjetas con fotos y videos de Apple, con movimiento suave de "celular en la mano" ─────────
type CardP = { at: number; to: number; kind: "video" | "img"; src: string; w?: number; cx?: number; cy?: number; ph?: number; ratio?: number };
const Card: React.FC<CardP> = ({ at, to, kind, src, w = 860, cx = 540, cy = 1360, ph = 0, ratio = 16 / 9 }) => {
  const frame = frameViejo(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < at || t > to) return null;
  const a = easeOut(interpolate(t, [at, at + 0.3], [0, 1], clampX));
  const out = interpolate(t, [to - 0.25, to], [1, 0], clampX);
  const s = t - at;
  // Movimiento lento: se inclina y flota como un celular que se mueve suavemente en la mano
  const ry = 6 * Math.sin(s * 1.25 + ph), rx = 3.5 * Math.sin(s * 0.95 + ph + 1), rz = 1.6 * Math.sin(s * 0.8 + ph + 2), dy = 10 * Math.sin(s * 1.05 + ph);
  const h = w / ratio;
  return (
    <div
      style={{
        position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity: Math.min(a, out),
        transform: `translateY(${(1 - a) * 24 + dy}px) perspective(1500px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        borderRadius: 34, overflow: "hidden", boxShadow: "0 28px 70px rgba(0,0,0,0.38)", background: C.white,
      }}
    >
      {kind === "video" ? (
        <Sequence from={Math.round(aNuevo(at) * FPS)} layout="none">
          <OffthreadVideo muted src={staticFile(`apple/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      ) : (
        <Img src={staticFile(`apple/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      )}
    </div>
  );
};

// ───────── Ilustraciones sobre ti (línea aqua) ─────────
const A = C.aqua, DK = "rgba(11,94,102,0.6)";
const Ov: React.FC<{ at: number; to: number; size?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ at, to, size = 380, cx = 540, cy = 1300, children }) => {
  const t = aViejo(useCurrentFrame() / FPS);
  if (t < at || t > to) return null;
  const a = easeOut(interpolate(t, [at, at + 0.3], [0, 1], clampX));
  const out = interpolate(t, [to - 0.25, to], [1, 0], clampX);
  const dy = 8 * Math.sin((t - at) * 1.2);
  return (
    <div style={{ position: "absolute", left: cx - size / 2, top: cy - size / 2, width: size, height: size, opacity: Math.min(a, out), transform: `translateY(${(1 - a) * 24 + dy}px) rotate(${2 * Math.sin((t - at) * 0.9)}deg)` }}>
      {children}
    </div>
  );
};
const sv = { width: "100%", height: "100%", viewBox: "0 0 400 400" } as const;
const Llave: React.FC = () => (
  <svg {...sv}>
    <g transform="rotate(-40 200 200)">
      <path d="M150 40 H190 V110 H210 V40 H250 V140 C250 165 235 180 220 188 V340 C220 366 180 366 180 340 V188 C165 180 150 165 150 140 Z" fill={DK} stroke={A} strokeWidth="14" strokeLinejoin="round" />
    </g>
  </svg>
);
const Desarmador: React.FC = () => (
  <svg {...sv}>
    <g transform="rotate(35 200 200)">
      <rect x="160" y="40" width="80" height="150" rx="34" fill={DK} stroke={A} strokeWidth="14" />
      <rect x="188" y="190" width="24" height="150" fill={A} />
      <path d="M186 340 L214 340 L206 372 L194 372 Z" fill={A} />
      {[70, 100, 130].map((y) => <line key={y} x1="172" y1={y} x2="228" y2={y} stroke={A} strokeWidth="8" strokeLinecap="round" />)}
    </g>
  </svg>
);
const Manual: React.FC = () => (
  <svg {...sv}>
    <path d="M200 90 C150 62 90 62 40 80 V320 C90 302 150 302 200 330 C250 302 310 302 360 320 V80 C310 62 250 62 200 90 Z" fill={DK} stroke={A} strokeWidth="14" strokeLinejoin="round" />
    <line x1="200" y1="90" x2="200" y2="330" stroke={A} strokeWidth="10" />
    {[130, 170, 210].map((y) => <g key={y}><line x1="70" y1={y} x2="170" y2={y + 8} stroke={A} strokeWidth="9" strokeLinecap="round" /><line x1="230" y1={y + 8} x2="330" y2={y} stroke={A} strokeWidth="9" strokeLinecap="round" /></g>)}
  </svg>
);

// ───────── Guion en pantalla ─────────
const BY = 285; // altura de las palabras gigantes detrás de tu cabeza
const BEHIND: TxP[] = [
  { text: "plegable", at: 6.7, to: 7.3, y: BY, size: 220 },
  { text: "pieza", at: 8.3, to: 9.0, y: BY, size: 290 },
  { text: "tú", at: 9.54, to: 9.86, y: BY, size: 330, pixel: true },
  { text: "REPAIR", at: 11.04, to: 11.6, y: BY, size: 240, pixel: true },
  { text: "originales", at: 12.72, to: 13.6, y: BY, size: 210 },
  { text: "manual", at: 14.42, to: 14.92, y: BY, size: 250 },
  { text: "DUO", at: 16.5, to: 16.9, y: BY - 10, size: 330, pixel: true },
  { text: "exterior", at: 17.24, to: 17.9, y: BY, size: 230 },
  { text: "interior", at: 18.14, to: 18.8, y: BY, size: 240 },
  { text: "baterías", at: 18.92, to: 19.5, y: BY, size: 230 },
  { text: "cámara", at: 19.52, to: 20.0, y: BY, size: 250 },
  { text: "trasero", at: 20.36, to: 20.9, y: BY, size: 250 },
  { text: "rápidas", at: 21.6, to: 22.2, y: BY, size: 250 },
  { text: "25", at: 23.64, to: 24.3, y: BY - 20, size: 340, pixel: true },
  { text: "lanzamiento", at: 25.04, to: 25.7, y: BY + 20, size: 160 },
  { text: "celular", at: 27.3, to: 27.9, y: BY, size: 260 },
];
const SIDE = { color: C.deep, weight: 700 } as const;
const FRONT: TxP[] = [
  { text: "pantalla", at: 5.92, to: 6.7, y: 100, size: 170 , color: C.mid },
  { text: "iPhone", at: 6.48, to: 7.3, y: 400, x: 40, align: "left", size: 70, ...SIDE },
  { text: "vender", at: 8.0, to: 8.7, y: 100, size: 170 , color: C.mid },
  { text: "la cambies tú", at: 9.18, to: 9.86, y: 100, size: 110 , color: C.mid },
  { text: "Self", at: 10.26, to: 11.0, y: 100, size: 180 , color: C.mid },
  { text: "Service", at: 10.66, to: 11.5, y: 270, size: 160, pixel: true , color: C.mid },
  { text: "Apple vende", at: 11.7, to: 12.7, y: 100, size: 120 , color: C.mid },
  { text: "herramientas", at: 13.68, to: 14.4, y: 100, size: 150 , color: C.mid },
  { text: "reparación", at: 14.92, to: 15.4, y: 100, size: 160, color: C.mid },
  { text: "pantalla", at: 16.92, to: 17.9, y: 100, size: 140 , color: C.mid },
  { text: "pantalla", at: 17.98, to: 18.9, y: 100, size: 140 , color: C.mid },
  { text: "BATERÍAS", at: 18.92, to: 19.5, y: 100, size: 110, pixel: true , color: C.mid },
  { text: "vidrio", at: 20.06, to: 20.9, y: 100, size: 170 , color: C.mid },
  { text: "las más", at: 21.14, to: 21.6, y: 400, x: 40, align: "left", size: 70, ...SIDE },
  { text: "a la venta", at: 22.86, to: 23.4, y: 100, size: 150 , color: C.mid },
  { text: "días", at: 24.1, to: 24.9, y: 440, x: 1040, align: "right", size: 120 , color: C.mid },
  { text: "después de su", at: 24.56, to: 25.04, y: 400, x: 40, align: "left", size: 66, ...SIDE },
  { text: "No sé", at: 25.74, to: 26.3, y: 100, size: 150 , color: C.mid },
  { text: "te animarías", at: 26.48, to: 27.14, y: 100, size: 150 , color: C.mid },
];

// ───────── Composición ─────────
export const Video: React.FC = () => {
  const tr = useCurrentFrame() / FPS; // tiempo real del video nuevo
  const t = aViejo(tr); // tiempo en la línea vieja, donde están escritos los eventos
  const z = zoomAt(tr);
  return (
    <AbsoluteFill style={{ background: C.white }}>
      {/* Tú a pantalla completa con tu fondo natural; las palabras gigantes van detrás de tu cabeza */}
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 600px" }}>
        <Base />
        {BEHIND.map((w, i) => <Tx key={i} color={C.mid} {...w} />)}
        <Person />
      </AbsoluteFill>

      {t > T_TITLES && FRONT.map((w, i) => <Tx key={i} {...w} />)}

      {/* Fotos y videos del iPhone Duo (sitio oficial de Apple) */}
      <Card at={6.0} to={7.4} kind="video" src="c_interior.mp4" ph={0} />
      <Card at={7.5} to={9.85} kind="video" src="c_interno.mp4" ph={1.4} />
      <Card at={16.85} to={17.92} kind="video" src="c_exterior.mp4" w={760} ph={0.6} />
      <Card at={17.96} to={18.88} kind="video" src="c_interior.mp4" w={760} ph={2.1} />
      <Card at={18.9} to={19.5} kind="video" src="c_interno.mp4" w={760} ph={3.3} />
      <Card at={19.52} to={20.9} kind="video" src="c_camara.mp4" w={760} ph={4.2} />
      <Card at={20.95} to={23.3} kind="img" src="hero.jpg" w={800} ratio={1932 / 1280} ph={5.1} />

      {/* Ilustraciones sobre ti */}
      <Ov at={11.9} to={13.0}><Llave /></Ov>
      <Ov at={13.7} to={14.45}><Desarmador /></Ov>
      <Ov at={14.45} to={15.4}><Manual /></Ov>

      {/* Títulos del inicio: la serie se escribe cuando ella la dice */}
      <SerieTitulo t1={[2.7, 2.92, 3.48, 3.7]} until={T_TITLES} />
      <Titulo />
    </AbsoluteFill>
  );
};
