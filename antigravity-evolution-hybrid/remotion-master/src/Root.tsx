import React from "react";
import { Composition } from "remotion";
import { AntigravityHybridComposition } from "./AntigravityHybridComposition";

export const FPS = 60;
export const TOTAL_FRAMES = 1697; // 28.283s exact match to reference audio

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AntigravityEvolutionHybrid60fps"
      component={AntigravityHybridComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
