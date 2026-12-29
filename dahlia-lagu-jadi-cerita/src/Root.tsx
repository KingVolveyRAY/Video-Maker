import React from "react";
import { Composition } from "remotion";
import { DahliaComposition } from "./DahliaComposition";
import { FPS, TOTAL_FRAMES } from "./data/storyboard";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DahliaLaguJadiCerita60fps"
      component={DahliaComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
