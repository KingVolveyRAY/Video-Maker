import React from "react";
import { Composition } from "remotion";
import { ArakArakanComposition } from "./ArakArakanComposition";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ArakArakanCinematic"
      component={ArakArakanComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
