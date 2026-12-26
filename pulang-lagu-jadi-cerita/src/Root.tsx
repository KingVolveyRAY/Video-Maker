import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { PulangStoryComposition } from "./PulangStoryComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PulangLaguJadiCerita"
      component={PulangStoryComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
