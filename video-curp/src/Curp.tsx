import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FPS, PIXEL, POPPINS, popAt } from "./brand";
import { Base, Person } from "./Layers";

// Tú a pantalla completa con palabras alrededor y animaciones encima de ti. Sin split screen.
// Todos los tiempos están en segundos del video ya cortado (27.5 s).
const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
// Se quitó la primera toma de "En general estos sistemas" (1.415 s, en el segundo 8.38).
// Todos los tiempos de este archivo están escritos en la línea de tiempo anterior al corte;
// `aViejo` convierte el tiempo real del video nuevo a esa línea de tiempo.
const CORTE = 8.38;
const QUITADO = 1.415;
const aViejo = (t: number) => (t < CORTE ? t : t + QUITADO);
const frameViejo = (f: number) => aViejo(f / FPS) * FPS;
const useT = () => aViejo(useCurrentFrame() / FPS);

// ───────── Zoom del video ─────────
// Suave y continuo, sin saltos en los cortes ni golpes de zoom en las palabras.
const END_NUEVO = 26.05;
const zoomAt = (t: number) =>
  interpolate(t, [0, 4.4, 10.6, 11.2, 18.6, 19.2, END_NUEVO], [1.0, 1.0, 1.07, 1.0, 1.07, 1.0, 1.06], { ...clampX, easing: Easing.inOut(Easing.sin) });

// ───────── Texto ─────────
type TxP = {
  text: string; at: number; to: number; y: number; size: number;
  x?: number; align?: "left" | "center" | "right"; pixel?: boolean; weight?: number; color?: string; grow?: boolean;
};
// Palabra que entra con aparición suave y sube 24 px con frenado (sin rebote ni cambio de tamaño).
const Tx: React.FC<TxP> = ({ text, at, to, y, size, x = 40, align = "center", pixel, weight = 900, color = C.aqua, grow = true }) => {
  const frame = frameViejo(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < at || t > to) return null;
  const p = popAt(frame, fps, at);
  const out = interpolate(t, [to - 0.2, to], [0, 1], clampX);
  const pos: React.CSSProperties =
    align === "center" ? { left: 0, right: 0, textAlign: "center" } :
    align === "right" ? { right: 1080 - x, textAlign: "right" } : { left: x, textAlign: "left" };
  const origin = align === "center" ? "50% 60%" : align === "right" ? "100% 60%" : "0% 60%";
  return (
    <div
      style={{
        position: "absolute", top: y, ...pos, opacity: Math.min(1, p * 2) * (1 - out), transform: `translateY(${(1 - p) * 24}px)`, transformOrigin: origin, textShadow: color === C.deep ? undefined : "0 3px 20px rgba(0,0,0,0.45)",
        fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : weight, fontSize: size, lineHeight: 1,
        letterSpacing: pixel ? 4 : -size * 0.03, color, whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

const Scene: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  if (t < a || t > b) return null;
  const op = interpolate(t, [a, a + 0.15, b - 0.15, b], [0, 1, 1, 0], clampX);
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};

// Ilustración centrada sobre tu camiseta: entra con rebote en `at` y sale con zoom en `to`
const Ov: React.FC<{ at: number; to: number; size?: number; cy?: number; children: React.ReactNode }> = ({ at, to, size = 400, cy = 1260, children }) => {
  const frame = frameViejo(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < at || t > to) return null;
  const p = popAt(frame, fps, at, 12);
  const out = interpolate(t, [to - 0.16, to], [0, 1], clampX);
  return (
    <div style={{ position: "absolute", left: 540 - size / 2, top: cy - size / 2, width: size, height: size, opacity: Math.min(1, p * 2) * (1 - out), transform: `translateY(${(1 - p) * 24}px)` }}>
      {children}
    </div>
  );
};

// ───────── Ilustraciones (línea aqua, 400 x 400) ─────────
const A = C.aqua;
const DARK = "rgba(11,94,102,0.6)";
const sv = { width: "100%", height: "100%", viewBox: "0 0 400 400" } as const;

const Fingerprint: React.FC<{ scan: number; mini?: boolean }> = ({ scan }) => (
  <svg {...sv}>
    <defs><clipPath id="fpc"><rect x="50" y="20" width="300" height="360" rx="60" /></clipPath></defs>
    <rect x="50" y="20" width="300" height="360" rx="60" fill={DARK} stroke={A} strokeWidth="10" />
    <g clipPath="url(#fpc)">
      <g fill="none" stroke={A} strokeWidth="12" strokeLinecap="round">
        {[26, 54, 82, 110, 138, 166].map((r, i) => (
          <circle key={r} cx="200" cy="215" r={r} strokeDasharray={`${50 + i * 24} ${24 + i * 8}`} transform={`rotate(${i * 53} 200 215)`} />
        ))}
      </g>
      <rect x="40" y={10 + scan * 350} width="320" height="14" fill={C.white} opacity="0.9" />
    </g>
  </svg>
);

const Eye: React.FC<{ pulse: number }> = ({ pulse }) => (
  <svg {...sv}>
    <path d="M24 200 Q200 30 376 200 Q200 370 24 200 Z" fill={DARK} stroke={A} strokeWidth="12" strokeLinejoin="round" />
    <circle cx="200" cy="200" r="84" fill="none" stroke={A} strokeWidth="10" />
    {Array.from({ length: 24 }).map((_, i) => (
      <line key={i} x1="200" y1="132" x2="200" y2="150" stroke={A} strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 15} 200 200)`} />
    ))}
    <circle cx="200" cy="200" r={30 + 8 * pulse} fill={A} />
    <circle cx="226" cy="174" r="11" fill={C.white} />
  </svg>
);

const FaceScan: React.FC<{ t: number }> = ({ t }) => {
  const pts = [[160, 175], [240, 175], [200, 220], [168, 268], [232, 268]];
  const scan = (Math.sin(t * 6) + 1) / 2;
  return (
    <svg {...sv}>
      {[[40, 40, 1, 1], [360, 40, -1, 1], [40, 360, 1, -1], [360, 360, -1, -1]].map(([x, y, dx, dy], i) => (
        <path key={i} d={`M${x} ${y + 70 * dy} V${y} H${x + 70 * dx}`} fill="none" stroke={A} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <ellipse cx="200" cy="205" rx="92" ry="122" fill={DARK} stroke={A} strokeWidth="8" strokeDasharray="22 14" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={interpolate(t, [0.1 + i * 0.12, 0.3 + i * 0.12], [0, 11], clampX)} fill={A} />
      ))}
      <line x1="80" x2="320" y1={80 + scan * 250} y2={80 + scan * 250} stroke={C.white} strokeWidth="8" opacity="0.85" />
    </svg>
  );
};

const Signature: React.FC<{ draw: number }> = ({ draw }) => (
  <svg {...sv}>
    <rect x="20" y="90" width="360" height="220" rx="36" fill={DARK} stroke={A} strokeWidth="8" />
    <path d="M50 240 C 80 120, 110 120, 120 210 S 160 300, 180 190 S 220 110, 250 205 S 310 290, 350 150" fill="none" stroke={A} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    <line x1="50" y1="275" x2="350" y2="275" stroke={A} strokeWidth="5" strokeDasharray="12 10" opacity="0.7" />
  </svg>
);

const Digits: React.FC<{ t: number }> = ({ t }) => (
  <svg {...sv}>
    <rect x="20" y="20" width="360" height="360" rx="40" fill={DARK} stroke={A} strokeWidth="8" />
    {Array.from({ length: 5 }).map((_, col) =>
      Array.from({ length: 8 }).map((__, row) => {
        const n = Math.abs(Math.floor((row * 37 + col * 91 + Math.floor(t * 9) * (col + 3)) * 7919)) % 10;
        const y = 70 + row * 42;
        return <text key={`${col}-${row}`} x={64 + col * 68} y={y} fontFamily={PIXEL} fontWeight={700} fontSize="40" fill={(row + col) % 4 === 0 ? C.white : A}>{n}</text>;
      })
    )}
  </svg>
);

const Compare: React.FC<{ check: number }> = ({ check }) => (
  <svg {...sv}>
    {[110, 290].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="170" r="84" fill={DARK} stroke={A} strokeWidth="10" />
        {[20, 42, 64].map((r, i) => (
          <circle key={r} cx={cx} cy="170" r={r} fill="none" stroke={A} strokeWidth="10" strokeDasharray={`${34 + i * 14} ${20 + i * 6}`} transform={`rotate(${i * 61} ${cx} 170)`} />
        ))}
      </g>
    ))}
    <path d="M165 175 H235" stroke={A} strokeWidth="10" strokeLinecap="round" />
    <path d="M110 320 L180 380 L300 270" fill="none" stroke={C.white} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - check} />
  </svg>
);

const Camera: React.FC = () => (
  <svg {...sv}>
    <path d="M140 90 L160 60 H240 L260 90" fill="none" stroke={A} strokeWidth="10" strokeLinejoin="round" />
    <rect x="30" y="90" width="340" height="240" rx="36" fill={DARK} stroke={A} strokeWidth="10" />
    <circle cx="200" cy="215" r="82" fill="none" stroke={A} strokeWidth="12" />
    <circle cx="200" cy="215" r="44" fill={A} />
    <circle cx="178" cy="195" r="10" fill={C.white} />
    <rect x="300" y="116" width="40" height="22" rx="8" fill={A} />
  </svg>
);

const Shield: React.FC<{ check: number }> = ({ check }) => (
  <svg {...sv}>
    <path d="M200 24 L340 78 V192 C340 280 282 340 200 378 C118 340 60 280 60 192 V78 Z" fill={DARK} stroke={A} strokeWidth="12" strokeLinejoin="round" />
    <path d="M125 205 L180 258 L282 150" fill="none" stroke={C.white} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - check} />
  </svg>
);

const hash = (i: number, j: number) => Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1;
const QR: React.FC<{ reveal: number }> = ({ reveal }) => {
  const N = 21, m = 16, o = 32;
  const finder = (i: number, j: number) => [[0, 0], [0, N - 7], [N - 7, 0]].some(([a, b]) => i >= a && i < a + 7 && j >= b && j < b + 7);
  return (
    <svg {...sv}>
      <rect x="10" y="10" width="380" height="380" rx="28" fill={C.white} />
      {Array.from({ length: N }).flatMap((_, i) =>
        Array.from({ length: N }).map((__, j) => {
          const inF = finder(i, j);
          let on = hash(i, j) > 0.5;
          if (inF) {
            const [a, b] = [[0, 0], [0, N - 7], [N - 7, 0]].find(([a2, b2]) => i >= a2 && i < a2 + 7 && j >= b2 && j < b2 + 7)!;
            const di = i - a, dj = j - b;
            on = di === 0 || di === 6 || dj === 0 || dj === 6 || (di >= 2 && di <= 4 && dj >= 2 && dj <= 4);
          }
          const shown = i / N < reveal;
          return on && shown ? <rect key={`${i}-${j}`} x={o - 6 + j * m} y={o - 6 + i * m} width={m} height={m} fill={C.deep} /> : null;
        })
      )}
    </svg>
  );
};

const Lock: React.FC = () => (
  <svg {...sv}>
    <path d="M110 180 V120 C110 70 150 36 200 36 S290 70 290 120 V180" fill="none" stroke={A} strokeWidth="26" strokeLinecap="round" />
    <rect x="60" y="170" width="280" height="210" rx="40" fill={DARK} stroke={A} strokeWidth="12" />
    <circle cx="200" cy="262" r="26" fill={A} />
    <rect x="190" y="270" width="20" height="60" rx="10" fill={A} />
  </svg>
);

// ───────── Títulos del inicio (0 a 4.4 s): se quedan para tomar la portada ─────────
// El video se queda con su fondo natural. La serie va arriba a la derecha (pared, aqua profundo)
// y el título del video va grande sobre tu playera negra (aqua).
const T_TITLES = 4.4;
const SerieTitulo: React.FC = () => {
  const frame = frameViejo(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const row = (at1: number, at2: number, w2: string, y: number) => {
    const p1 = popAt(frame, fps, at1), p2 = popAt(frame, fps, at2);
    return (
      <div style={{ position: "absolute", right: 40, top: y, display: "flex", alignItems: "baseline", gap: 22 }}>
        <span style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 74, letterSpacing: -2, color: C.deep, opacity: t >= at1 ? Math.min(1, p1 * 2) : 0, transform: `translateY(${(1 - p1) * 24}px)` }}>ANOTHER</span>
        <span style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 110, letterSpacing: 3, color: C.deep, opacity: t >= at2 ? Math.min(1, p2 * 2) : 0, transform: `translateY(${(1 - p2) * 24}px)` }}>{w2}</span>
      </div>
    );
  };
  return (
    <>
      {row(0.0, 0.24, "DAY", 80)}
      {row(0.82, 0.94, "UPDATE", 200)}
    </>
  );
};
const Titulos: React.FC = () => (
  <Scene a={0} b={T_TITLES}>
    <SerieTitulo />
    <Tx text="CURP" at={0.3} to={T_TITLES} y={925} x={60} align="left" size={290} grow={false} />
    <Tx text="biométrica," at={0.5} to={T_TITLES} y={1190} x={60} align="left" size={138} pixel grow={false} />
    <Tx text="la tecnología detrás" at={0.7} to={T_TITLES} y={1355} x={60} align="left" size={90} weight={700} grow={false} />
  </Scene>
);

// ───────── Palabras alrededor de ti ─────────
// DETRÁS de ti (aqua, gigantes, justo arriba de tu cabeza; tu cabeza tapa un poco la parte baja)
const BY = 285;
const BEHIND: TxP[] = [
  { text: "huellas", at: 4.58, to: 5.3, y: BY, size: 200 },
  { text: "iris", at: 5.4, to: 6.45, y: BY, size: 260 },
  { text: "foto", at: 6.58, to: 7.06, y: BY, size: 230 },
  { text: "cara", at: 7.06, to: 7.52, y: BY, size: 260 },
  { text: "firma", at: 7.62, to: 7.88, y: BY, size: 200 },
  { text: "DIGITAL", at: 7.88, to: 8.45, y: BY, size: 200, pixel: true },
  { text: "convierten", at: 10.94, to: 11.8, y: BY, size: 160 },
  { text: "CÓDIGO", at: 12.42, to: 12.7, y: BY, size: 210, pixel: true },
  { text: "numérico", at: 12.68, to: 13.3, y: BY, size: 175 },
  { text: "comparan", at: 13.6, to: 14.55, y: BY, size: 175 },
  { text: "guardado", at: 14.62, to: 15.2, y: BY, size: 190 },
  { text: "identificas", at: 15.52, to: 16.5, y: BY, size: 140 },
  { text: "foto", at: 17.16, to: 17.95, y: BY, size: 270 },
  { text: "nadie", at: 18.08, to: 18.54, y: BY, size: 230 },
  { text: "POR TI", at: 18.82, to: 19.3, y: BY, size: 210, pixel: true },
  { text: "código", at: 20.12, to: 20.38, y: BY, size: 170 },
  { text: "QR", at: 20.38, to: 21.0, y: BY - 15, size: 320, pixel: true },
  { text: "valida", at: 21.34, to: 21.86, y: BY, size: 230 },
  { text: "llave", at: 21.86, to: 22.45, y: BY, size: 260 },
  { text: "difícil", at: 22.92, to: 23.2, y: BY, size: 210 },
  { text: "falsificar", at: 23.2, to: 24.05, y: BY, size: 175 },
  { text: "GRATIS", at: 25.58, to: 26.5, y: BY, size: 250, pixel: true },
  { text: "voluntaria", at: 26.76, to: 27.5, y: BY, size: 165 },
];
// DELANTE: palabras chicas a los lados y arriba (aqua profundo sobre la pared)
const SIDE = { color: C.deep, weight: 700 } as const;
const FRONT: TxP[] = [
  { text: "10", at: 4.46, to: 5.3, y: 400, x: 40, align: "left", size: 150, pixel: true, color: C.deep },
  { text: "ojos", at: 5.82, to: 6.45, y: 400, x: 1040, align: "right", size: 90, ...SIDE },
  { text: "estos sistemas", at: 10.5, to: 10.92, y: 285, size: 100, ...SIDE },
  { text: "en general", at: 9.84, to: 10.45, y: 400, x: 40, align: "left", size: 70, ...SIDE },
  { text: "cada rasgo", at: 11.46, to: 12.42, y: 400, x: 40, align: "left", size: 66, ...SIDE },
  { text: "te toman", at: 16.68, to: 17.16, y: 400, x: 40, align: "left", size: 70, ...SIDE },
  { text: "se haga", at: 18.22, to: 18.82, y: 400, x: 40, align: "left", size: 70, ...SIDE },
  { text: "además", at: 19.52, to: 20.12, y: 400, x: 40, align: "left", size: 70, ...SIDE },
  { text: "muy", at: 22.76, to: 22.92, y: 400, x: 40, align: "left", size: 80, ...SIDE },
  { text: "sigue siendo", at: 24.86, to: 25.58, y: 400, x: 40, align: "left", size: 66, ...SIDE },
];

// ───────── Composición ─────────
export const Video: React.FC = () => {
  const t = useT();
  const z = zoomAt(useCurrentFrame() / FPS);
  const flash = interpolate(t, [17.14, 17.2, 17.5], [0, 0.85, 0], clampX);
  return (
    <AbsoluteFill style={{ background: C.white }}>
      {/* Tú a pantalla completa, con tu fondo natural. Las palabras gigantes van detrás de tu cabeza */}
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 600px" }}>
        <Base />
        {BEHIND.map((w, i) => <Tx key={i} color={C.mid} {...w} />)}
        <Person />
      </AbsoluteFill>

      {/* Palabras chicas a los lados */}
      {t > 4.4 && FRONT.map((w, i) => <Tx key={i} {...w} />)}

      {/* Animaciones encima de ti */}
      <Ov at={4.46} to={5.3}><Fingerprint scan={((t - 4.46) * 1.6) % 1} /></Ov>
      <Ov at={5.4} to={6.5}><Eye pulse={(Math.sin(t * 9) + 1) / 2} /></Ov>
      <Ov at={6.58} to={7.55}><FaceScan t={t - 6.58} /></Ov>
      <Ov at={7.62} to={8.5}><Signature draw={interpolate(t, [7.7, 8.3], [0, 1], { ...clampX, easing: ease })} /></Ov>
      <Ov at={12.2} to={13.35}><Digits t={t} /></Ov>
      <Ov at={13.6} to={15.2}><Compare check={interpolate(t, [14.3, 14.8], [0, 1], { ...clampX, easing: ease })} /></Ov>
      <Ov at={16.68} to={17.95}><Camera /></Ov>
      <Ov at={18.3} to={19.45}><Shield check={interpolate(t, [18.6, 19.05], [0, 1], { ...clampX, easing: ease })} /></Ov>
      <Ov at={20.2} to={22.4}><QR reveal={interpolate(t, [20.3, 21.4], [0, 1], clampX)} /></Ov>
      <Ov at={22.92} to={24.05}><Lock /></Ov>
      <AbsoluteFill style={{ background: C.white, opacity: flash }} />

      {/* Títulos del inicio */}
      <Titulos />
    </AbsoluteFill>
  );
};
