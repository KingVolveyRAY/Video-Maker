import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { NegoroAnginComposition } from "./NegoroAnginComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NegoroAnginLaguJadiCerita"
      component={NegoroAnginComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
