import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { MothToAFlameComposition } from "./MothToAFlameComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MothToAFlameInteractivePOV"
      component={MothToAFlameComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
