import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/poppins/900.css";
import "@fontsource/pixelify-sans/700.css";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Entrada suave SIN rebote: de 0 a 1 en 0.3 s con frenado, a partir del segundo `at`
export const popAt = (frame: number, fps: number, at: number, _damping = 0) =>
  Easing.out(Easing.cubic)(interpolate(frame - at * fps, [0, 0.3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

// Paleta del brandbook: aqua (principal) y sus variaciones, más blanco
export const C = {
  aqua: "#7FE3E8",
  deep: "#0B5E66",
  mid: "#1A9AA3",
  light: "#E4F4F5",
  white: "#FFFFFF",
};
export const POPPINS = "Poppins, sans-serif";
// Pixelify Sans hace de fuente pixel mientras se define Pixel Baru (ver brandbook).
// Se eligió sobre Silkscreen porque su N y su 0 se leen bien.
export const PIXEL = "'Pixelify Sans', monospace";

export const FPS = 30;
export const FRAMES = 1104;

// Entrada suave sin rebote (versión con hook)
export const usePop = (at: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return popAt(frame, fps, at);
};
