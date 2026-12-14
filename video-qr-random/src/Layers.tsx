import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";

// Video de Giselle ya cortado y retocado (con audio)
export const Base: React.FC = () => (
  <AbsoluteFill>
    <OffthreadVideo src={staticFile("toma_retoque.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </AbsoluteFill>
);
