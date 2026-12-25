import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/dialogueData";
import { NusantaraComposition } from "./NusantaraComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NusantaraSkyCitadel2099"
      component={NusantaraComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
