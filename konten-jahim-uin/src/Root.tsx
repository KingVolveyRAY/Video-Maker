import React from "react";
import { Composition } from "remotion";
import { JahimUinComposition } from "./JahimUinComposition";

export const FPS = 60;
export const TOTAL_FRAMES = 1080; // Exact 18.00s seamless loop ("Coming Soon • Jahim Day", all 8/8 real photos!)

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
