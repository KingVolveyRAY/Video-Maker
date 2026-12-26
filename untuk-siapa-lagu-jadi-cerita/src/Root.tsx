import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { UntukSiapaComposition } from "./UntukSiapaComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="UntukSiapaLaguJadiCerita"
      component={UntukSiapaComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
