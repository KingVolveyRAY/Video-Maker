import React from "react";
import { Composition } from "remotion";
import { PortfolioCyberMotion } from "./PortfolioCyberMotion";
import { PortfolioDevUniverse } from "./PortfolioDevUniverse";
import { PortfolioLuxuryShowcase } from "./PortfolioLuxuryShowcase";

export const FPS = 60;
export const TOTAL_FRAMES = 1680; // 28.00s @ 60 FPS CFR (original synth version)
export const UNIVERSE_FRAMES = 1404; // 23.40s @ 60 FPS CFR (previous version)
export const LUXURY_FRAMES = 2160; // 36.00s @ 60 FPS CFR (30.50s luxury showcase + 5.50s custom luxury closing bumper!)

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
      <Composition
        id="RayhanLuxuryShowcase60fps"
        component={PortfolioLuxuryShowcase}
        durationInFrames={LUXURY_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
