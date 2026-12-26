import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { DukaStoryComposition } from "./DukaStoryComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DukaLaguJadiCerita"
      component={DukaStoryComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
