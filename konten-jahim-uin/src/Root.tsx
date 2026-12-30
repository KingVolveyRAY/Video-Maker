import React from "react";
import { Composition } from "remotion";
import { JahimUinComposition } from "./JahimUinComposition";

export const FPS = 60;
export const TOTAL_FRAMES = 1407; // 23.45s main cyberpunk body -> seamlessly concatenated with 5.50s official HIMTI closing bumper = 28.95s master!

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
