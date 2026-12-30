import React from "react";
import { Composition } from "remotion";
import { JahimUinComposition } from "./JahimUinComposition";

export const FPS = 60;
export const TOTAL_FRAMES = 1410; // 23.50 seconds @ 60 FPS — uncut full-song radio edit + 1:1 locked SFX

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KontenJahimUin60fps"
      component={JahimUinComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
