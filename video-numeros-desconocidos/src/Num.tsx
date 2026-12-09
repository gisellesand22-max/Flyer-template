import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FPS, PIXEL, POPPINS, popAt } from "./brand";
import { Base } from "./Layers";

// Serie TECH DONE GOOD. Video "Filtrar llamadas desconocidas". Tiempos en segundos del video ya cortado (36.8 s).
const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.out(Easing.cubic);
const END = 36.8;
const T_TITLES = 4.6; // los dos títulos se quedan hasta aquí
const SH = "0 3px 22px rgba(0,0,0,0.6), 0 0 8px rgba(0,0,0,0.35)";

const zoomAt = (t: number) => interpolate(t, [0, 4.6, 11, 12.5, 20, 21.5, 29, 31, END], [1.0, 1.0, 1.06, 1.0, 1.0, 1.05, 1.0, 1.0, 1.05], { ...clampX, easing: Easing.inOut(Easing.sin) });
const useT = () => useCurrentFrame() / FPS;

// Aparición suave, sube 24 px con frenado. Sale con desvanecido.
const useIn = (at: number, to: number) => {
  const t = useT();
  const a = easeOut(interpolate(t, [at, at + 0.3], [0, 1], clampX));
  const out = interpolate(t, [to - 0.2, to], [1, 0], clampX);
  return { show: t >= at && t <= to, p: a, op: Math.min(1, a * 1.6) * out, dy: (1 - a) * 24 };
};

// ───────── Título del video, gigante, minúsculas, aqua, 60 px de margen ─────────
const TituloLinea: React.FC<{ text: string; at: number; y: number; size: number }> = ({ text, at, y, size }) => {
  const { show, op, dy } = useIn(at, T_TITLES);
  if (!show) return null;
  return (
    <div style={{ position: "absolute", left: 60, top: y, opacity: op, transform: `translateY(${dy}px)`, fontFamily: POPPINS, fontWeight: 900, fontSize: size, lineHeight: 0.9, letterSpacing: -size * 0.035, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};
const TY = 960;
const Titulo: React.FC = () => (
  <>
    <TituloLinea text="filtrar" at={0.2} y={TY} size={340} />
    <TituloLinea text="llamadas" at={0.55} y={TY + 300} size={205} />
    <TituloLinea text="desconocidas" at={0.9} y={TY + 490} size={134} />
  </>
);

// ───────── Serie TECH DONE GOOD ─────────
const SerieTitulo: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  if (t > T_TITLES) return null;
  const out = interpolate(t, [T_TITLES - 0.2, T_TITLES], [1, 0], clampX);
  const word = (at: number, txt: string, pixel: boolean) => {
    const p = popAt(frame, fps, at);
    return <span style={{ fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 800, fontSize: pixel ? 110 : 74, letterSpacing: pixel ? 3 : -2, color: C.aqua, textShadow: SH, opacity: t >= at ? Math.min(1, p * 2) * out : 0, transform: `translateY(${(1 - p) * 24}px)` }}>{txt}</span>;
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
const IcFiltro = () => <Svg><path {...S} d="M24 36 H216 L140 120 V196 L100 216 V120 Z" /></Svg>;
const IcDesconocido = () => <Svg><circle {...S} cx="120" cy="76" r="40" /><path {...S} d="M40 216 C40 160 80 136 120 136 C160 136 200 160 200 216" /><text x="120" y="96" textAnchor="middle" fontFamily={PIXEL} fontWeight={700} fontSize="64" fill={C.aqua}>?</text></Svg>;
const IcCampanaNo = () => <Svg><path {...S} d="M120 28 C80 28 62 60 62 100 V140 L40 180 H200 L178 140 V100 C178 60 160 28 120 28 Z" /><path {...S} d="M100 200 C104 216 136 216 140 200" /><line {...S} x1="26" y1="30" x2="214" y2="218" /></Svg>;
const IcCampana = () => <Svg><path {...S} d="M120 28 C80 28 62 60 62 100 V140 L40 180 H200 L178 140 V100 C178 60 160 28 120 28 Z" /><path {...S} d="M100 200 C104 216 136 216 140 200" /></Svg>;
const IcOnda = () => <Svg>{[40, 80, 120, 160, 200].map((x, i) => { const h = [50, 110, 160, 90, 40][i]; return <line key={x} {...S} x1={x} y1={120 - h / 2} x2={x} y2={120 + h / 2} />; })}</Svg>;
const IcChat = () => <Svg><path {...S} d="M30 40 H210 V160 H110 L60 206 V160 H30 Z" /><line {...S} x1="70" y1="86" x2="170" y2="86" /><line {...S} x1="70" y1="120" x2="140" y2="120" /></Svg>;
const IcConocido = () => <Svg><circle {...S} cx="100" cy="76" r="40" /><path {...S} d="M20 216 C20 160 60 136 100 136 C140 136 180 160 180 216" /><path {...S} d="M150 120 L180 150 L226 96" /></Svg>;

// ───────── Componentes ─────────
type Lab = { text: string; at: number; to: number; pixel?: boolean };
const Grupo: React.FC<{ icon: React.ReactNode; at: number; to: number; cx: number; labels: Lab[]; cy?: number }> = ({ icon, at, to, cx, labels, cy = 1260 }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const sway = 6 * Math.sin((t - at) * 1.1);
  const lab = labels.find((l) => t >= l.at && t <= l.to) || null;
  const lp = lab ? easeOut(interpolate(t, [lab.at, lab.at + 0.25], [0, 1], clampX)) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: cx - 120, top: cy - 120, width: 240, height: 240, opacity: op, transform: `translateY(${dy + sway}px)` }}>{icon}</div>
      {lab && (
        <div style={{ position: "absolute", left: 60, width: 960, top: cy + 140, textAlign: "center", opacity: lp * op, transform: `translateY(${(1 - lp) * 24}px)`, fontFamily: lab.pixel ? PIXEL : POPPINS, fontWeight: lab.pixel ? 700 : 900, fontSize: lab.pixel ? 120 : 112, lineHeight: 1, letterSpacing: lab.pixel ? 3 : -3, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
          {lab.text}
        </div>
      )}
    </>
  );
};

const Big: React.FC<{ text: string; at: number; to: number; y: number; size: number; pixel?: boolean; x?: number; align?: "left" | "center" | "right" }> = ({ text, at, to, y, size, pixel, x = 60, align = "center" }) => {
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const pos: React.CSSProperties = align === "center" ? { left: 0, right: 0, textAlign: "center" } : align === "right" ? { right: 1080 - x, textAlign: "right" } : { left: x, textAlign: "left" };
  return (
    <div style={{ position: "absolute", top: y, ...pos, opacity: op, transform: `translateY(${dy}px)`, fontFamily: pixel ? PIXEL : POPPINS, fontWeight: pixel ? 700 : 900, fontSize: size, lineHeight: 1, letterSpacing: pixel ? 3 : -size * 0.03, color: C.aqua, textShadow: SH, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

// Captura recortada como sticker: borde blanco, sombra e inclinación suave (sin rebote)
const Sticker: React.FC<{ src: string; at: number; to: number; cx: number; cy: number; w: number; ratio: number; rot?: number; ph?: number }> = ({ src, at, to, cx, cy, w, ratio, rot = 0, ph = 0 }) => {
  const t = useT();
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  const s = t - at;
  const h = w / ratio;
  const fy = 6 * Math.sin(s * 1.05 + ph); // solo flota un poco, sin inclinar
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, opacity: op, transform: `translateY(${dy + fy}px)`, filter: "drop-shadow(0 14px 30px rgba(0,0,0,0.45))" }}>
      <div style={{ position: "absolute", inset: -10, background: "#fff", borderRadius: 74 }} />
      <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </div>
  );
};

// Paso de la lista: número en pixel y nombre, cada uno cuando ella lo dice
const Paso: React.FC<{ n: number; label: string; at: number; to: number; y: number }> = ({ n, label, at, to, y }) => {
  const { show, op, dy } = useIn(at, to);
  if (!show) return null;
  return (
    <div style={{ position: "absolute", left: 60, top: y, opacity: op, transform: `translateY(${dy}px)`, display: "flex", alignItems: "baseline", gap: 26, textShadow: SH, color: C.aqua, whiteSpace: "nowrap" }}>
      <span style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 84, lineHeight: 1 }}>{n}</span>
      <span style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 66, lineHeight: 1, letterSpacing: -1.5 }}>{label}</span>
    </div>
  );
};

export const Video: React.FC = () => {
  const t = useT();
  const z = zoomAt(t);
  const L = 300, R = 780;
  return (
    <AbsoluteFill style={{ background: C.white }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 600px" }}>
        <Base />
      </AbsoluteFill>

      {/* Gancho: llamadas silenciadas (tu captura, recortada) */}
      <Sticker src="stickers/notif1.png" at={4.7} to={6.0} cx={540} cy={1120} w={840} ratio={1118 / 252} />
      <Sticker src="stickers/notif2.png" at={5.0} to={6.0} cx={540} cy={1270} w={840} ratio={1118 / 252} ph={1} />
      <Sticker src="stickers/notif3.png" at={5.3} to={6.0} cx={540} cy={1420} w={840} ratio={1118 / 252} ph={2} />

      {/* Cómo funciona */}
      <Big text="filtrar" at={6.56} to={9.1} y={1090} size={260} x={60} align="left" />
      <Big text="llamadas" at={7.06} to={9.1} y={1330} size={190} x={60} align="left" />
      <Grupo icon={<IcDesconocido />} at={9.7} to={11.4} cx={L} labels={[{ text: "no guardado", at: 10.2, to: 11.4 }]} />
      <Grupo icon={<IcCampanaNo />} at={11.55} to={12.9} cx={R} labels={[{ text: "no suena", at: 11.9, to: 12.9 }]} />
      <Grupo icon={<IcOnda />} at={13.1} to={16.0} cx={L} labels={[{ text: "Siri", at: 13.1, to: 14.0, pixel: true }, { text: "nombre", at: 14.0, to: 15.06 }, { text: "por qué llama", at: 15.06, to: 16.0 }]} />
      <Grupo icon={<IcChat />} at={16.2} to={18.3} cx={R} labels={[{ text: "respuesta", at: 16.7, to: 17.9 }, { text: "decidir", at: 17.9, to: 18.3, pixel: true }]} />

      {/* Pasos */}
      <Big text="PASOS" at={18.36} to={19.3} y={1150} size={300} pixel />
      <Paso n={1} label="Ajustes" at={19.5} to={25.9} y={1235} />
      <Paso n={2} label="Apps" at={20.42} to={25.9} y={1320} />
      <Paso n={3} label="Teléfono" at={21.3} to={25.9} y={1405} />
      <Paso n={4} label="Filtrar llamadas" at={22.16} to={25.9} y={1490} />
      <Paso n={5} label="Solicitar motivo de llamada" at={24.5} to={25.9} y={1575} />
      <Sticker src="stickers/desconocidos.png" at={22.2} to={25.8} cx={540} cy={1060} w={820} ratio={1108 / 340} />

      {/* Cierre */}
      <Grupo icon={<IcConocido />} at={26.9} to={28.4} cx={L} labels={[{ text: "conocido", at: 27.0, to: 28.4 }]} />
      <Grupo icon={<IcCampana />} at={29.3} to={30.1} cx={R} labels={[{ text: "suena normal", at: 29.4, to: 30.1 }]} />
      <Sticker src="stickers/silenciar.png" at={30.25} to={32.5} cx={420} cy={1280} w={640} ratio={1108 / 697} />
      <Big text="activado" at={32.6} to={34.3} y={1250} size={190} pixel />
      <Big text="20" at={34.92} to={END} y={1060} size={340} pixel />
      <Big text="llamadas diarias" at={35.12} to={END} y={1420} size={120} />
      <Big text="nadie hablaba" at={36.0} to={END} y={1560} size={100} />

      <SerieTitulo />
      <Titulo />
    </AbsoluteFill>
  );
};
