import React from "react";
import { Composition } from "remotion";
import { FPS } from "./brand";
import { Video } from "./Video";
import guion from "../guion.json";

export const Root: React.FC = () => (
  <Composition id="Video" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(guion.duracion * FPS)} />
);
