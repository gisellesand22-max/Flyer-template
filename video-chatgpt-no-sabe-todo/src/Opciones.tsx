import React from "react";
import { AbsoluteFill } from "remotion";
import { C, PIXEL, POPPINS } from "./brand";
import { Base } from "./Layers";

// Cuatro formas de escribir "TECH 0 DRAMA" para que se diferencie del título del video.
// El título del video (aqua, grande, a la izquierda) es el mismo en las cuatro.
const SH = "0 3px 20px rgba(0,0,0,0.5)";
const base: React.CSSProperties = { position: "absolute", whiteSpace: "nowrap", lineHeight: 1, textShadow: SH };

const TituloVideo: React.FC<{ y?: number; x?: number }> = ({ y = 232, x = 60 }) => (
  <>
    <div style={{ ...base, top: y, left: x, fontFamily: POPPINS, fontWeight: 700, fontSize: 68, letterSpacing: -2, color: C.aqua }}>No es que</div>
    <div style={{ ...base, top: y + 60, left: x, fontFamily: POPPINS, fontWeight: 900, fontSize: 208, letterSpacing: -6, color: C.aqua }}>ChatGPT</div>
    <div style={{ ...base, top: y + 296, left: x, fontFamily: POPPINS, fontWeight: 700, fontSize: 92, letterSpacing: -3, color: C.aqua }}>sepa</div>
    <div style={{ ...base, top: y + 268, left: x + 230, fontFamily: PIXEL, fontWeight: 700, fontSize: 180, letterSpacing: 4, color: C.aqua }}>TODO</div>
  </>
);

const Fondo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: C.white }}>
    <Base />
    {children}
  </AbsoluteFill>
);

const PX = (size: number, color: string): React.CSSProperties => ({ fontFamily: PIXEL, fontWeight: 700, fontSize: size, color, lineHeight: 1 });
const PP = (size: number, color: string, w = 800): React.CSSProperties => ({ fontFamily: POPPINS, fontWeight: w, fontSize: size, letterSpacing: -size * 0.03, color, lineHeight: 1 });

// A. Cinta aqua profundo de lado a lado arriba, con el texto en blanco y el 0 en pixel aqua
export const OpcionA: React.FC = () => (
  <Fondo>
    <TituloVideo y={230} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, height: 118, background: C.deep, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, boxShadow: "0 8px 28px rgba(0,0,0,0.35)" }}>
      <span style={PP(68, C.white)}>TECH</span>
      <span style={PX(112, C.aqua)}>0</span>
      <span style={PP(68, C.white)}>DRAMA</span>
    </div>
  </Fondo>
);

// B. Píldora blanca con borde aqua profundo y sombra aqua, el 0 dentro de un círculo aqua
export const OpcionB: React.FC = () => (
  <Fondo>
    <TituloVideo y={230} />
    <div style={{ position: "absolute", top: 78, left: 60, display: "flex", alignItems: "center", gap: 18, background: C.white, border: `7px solid ${C.deep}`, borderRadius: 999, padding: "14px 34px 14px 38px", boxShadow: `10px 10px 0 ${C.aqua}` }}>
      <span style={PP(58, C.deep)}>TECH</span>
      <span style={{ width: 78, height: 78, borderRadius: 999, background: C.aqua, display: "flex", alignItems: "center", justifyContent: "center", ...PX(54, C.deep) }}>0</span>
      <span style={PP(58, C.deep)}>DRAMA</span>
    </div>
  </Fondo>
);

// C. Ventana de computadora en pixel: barra de título con tres puntos y la serie adentro
export const OpcionC: React.FC = () => (
  <Fondo>
    <TituloVideo y={290} />
    <div style={{ position: "absolute", top: 70, left: 60, width: 560, background: C.white, border: `6px solid ${C.deep}`, borderRadius: 18, boxShadow: `10px 10px 0 ${C.aqua}`, overflow: "hidden" }}>
      <div style={{ background: C.deep, height: 40, display: "flex", alignItems: "center", gap: 10, padding: "0 16px" }}>
        {[C.aqua, C.mid, C.light].map((c, i) => <span key={i} style={{ width: 16, height: 16, borderRadius: 99, background: c }} />)}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 16, padding: "20px 20px 24px" }}>
        <span style={PX(54, C.deep)}>TECH</span>
        <span style={{ ...PX(92, C.deep), background: C.aqua, padding: "0 10px 4px" }}>0</span>
        <span style={PX(54, C.deep)}>DRAMA</span>
      </div>
    </div>
  </Fondo>
);

// D. Sello inclinado en aqua con borde, en dos líneas: "TECH 0" arriba y "DRAMA" abajo
export const OpcionD: React.FC = () => (
  <Fondo>
    <TituloVideo y={290} />
    <div style={{ position: "absolute", top: 66, right: 60, transform: "rotate(-4deg)", background: C.aqua, border: `7px solid ${C.deep}`, borderRadius: 26, padding: "14px 30px 18px", boxShadow: `9px 9px 0 ${C.deep}`, textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 14 }}>
        <span style={PP(54, C.deep, 900)}>TECH</span>
        <span style={PX(80, C.deep)}>0</span>
      </div>
      <div style={{ ...PP(78, C.deep, 900), marginTop: 2 }}>DRAMA</div>
    </div>
  </Fondo>
);
