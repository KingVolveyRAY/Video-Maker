import React from "react";
import { Composition } from "remotion";
import { PortfolioCyberMotion } from "./PortfolioCyberMotion";
import { PortfolioDevUniverse } from "./PortfolioDevUniverse";

export const FPS = 60;
export const TOTAL_FRAMES = 1680; // 28.00s @ 60 FPS CFR (original synth version)
export const UNIVERSE_FRAMES = 1404; // 23.40s @ 60 FPS CFR (user song 3D parallax dev-universe version!)

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RayhanPortfolioCyberpunk60fps"
        component={PortfolioCyberMotion}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayhanDevUniverse60fps"
        component={PortfolioDevUniverse}
        durationInFrames={UNIVERSE_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
