import React from "react";
import { Composition } from "remotion";
import { PortfolioCyberMotion } from "./PortfolioCyberMotion";

export const FPS = 60;
export const TOTAL_FRAMES = 1680; // 28.00s @ 60 FPS CFR

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RayhanPortfolioCyberpunk60fps"
      component={PortfolioCyberMotion}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
