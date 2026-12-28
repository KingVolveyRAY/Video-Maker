import React from "react";
import { Composition } from "remotion";
import { StuckComposition } from "./StuckComposition";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LanyStuckDreamPop60fps"
      component={StuckComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
