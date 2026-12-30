import React from "react";
import { Composition } from "remotion";
import { DifaAttireComposition } from "./DifaAttireComposition";

export const FPS = 60;
export const TOTAL_FRAMES = 1560; // 26.00 seconds @ 60 FPS — Vertical 9:16 Reels/Story

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DifaAttireMotion60fps"
      component={DifaAttireComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
