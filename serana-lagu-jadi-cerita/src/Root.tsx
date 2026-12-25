import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { SeranaStoryComposition } from "./SeranaStoryComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SeranaLaguJadiCerita"
      component={SeranaStoryComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
