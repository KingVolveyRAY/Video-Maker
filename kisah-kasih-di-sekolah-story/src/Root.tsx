import React from "react";
import { Composition } from "remotion";
import { KisahKasihComposition } from "./KisahKasihComposition";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KisahKasihSekolah60fps"
      component={KisahKasihComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
