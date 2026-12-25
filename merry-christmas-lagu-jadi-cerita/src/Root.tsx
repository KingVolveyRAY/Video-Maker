import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { MerryChristmasComposition } from "./MerryChristmasComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MerryChristmasLaguJadiCerita"
      component={MerryChristmasComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
