import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { KotaIniComposition } from "./KotaIniComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KotaIniTakSamaTanpamu"
      component={KotaIniComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
