import React from "react";
import { AbsoluteFill } from "remotion";
import { C, PIXEL, POPPINS } from "./brand";
import { Base } from "./Layers";

// Estilo de la referencia: centrado arriba, línea chica en blanco, nombre del video grande en aqua,
// y el resto en blanco. Sombra suave para que se lea sobre árboles y cielo.
const SOFT = "0 2px 18px rgba(0,0,0,0.45)";
const GLOW = "0 2px 22px rgba(0,0,0,0.5)";
const center: React.CSSProperties = { position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1 };

const Serie: React.FC<{ y: number }> = ({ y }) => (
  <div style={{ ...center, top: y, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 16, textShadow: SOFT }}>
    <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 46, letterSpacing: 8, color: C.white }}>TECH</span>
    <span style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 70, color: C.white }}>0</span>
    <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 46, letterSpacing: 8, color: C.white }}>DRAMA</span>
  </div>
);

// A. Como la referencia: "No es que" (blanco) / CHATGPT (aqua, enorme) / "sepa todo" (blanco)
export const RefA: React.FC = () => (
  <AbsoluteFill style={{ background: C.white }}>
    <Base />
    <Serie y={120} />
    <div style={{ ...center, top: 222, fontFamily: POPPINS, fontWeight: 600, fontSize: 64, color: C.white, textShadow: SOFT }}>No es que</div>
    <div style={{ ...center, top: 296, fontFamily: POPPINS, fontWeight: 900, fontSize: 196, letterSpacing: -6, color: C.aqua, textShadow: GLOW }}>ChatGPT</div>
    <div style={{ ...center, top: 520, fontFamily: POPPINS, fontWeight: 600, fontSize: 64, color: C.white, textShadow: SOFT }}>sepa <span style={{ fontFamily: PIXEL, fontWeight: 700, fontSize: 84, color: C.white }}>TODO</span></div>
  </AbsoluteFill>
);

// B. El nombre completo del video en aqua, en dos líneas, y solo la serie en blanco
export const RefB: React.FC = () => (
  <AbsoluteFill style={{ background: C.white }}>
    <Base />
    <Serie y={120} />
    <div style={{ ...center, top: 230, fontFamily: POPPINS, fontWeight: 900, fontSize: 124, letterSpacing: -4, color: C.aqua, textShadow: GLOW }}>No es que</div>
    <div style={{ ...center, top: 356, fontFamily: POPPINS, fontWeight: 900, fontSize: 168, letterSpacing: -5, color: C.aqua, textShadow: GLOW }}>ChatGPT</div>
    <div style={{ ...center, top: 540, fontFamily: POPPINS, fontWeight: 900, fontSize: 124, letterSpacing: -4, color: C.aqua, textShadow: GLOW }}>sepa todo</div>
  </AbsoluteFill>
);
