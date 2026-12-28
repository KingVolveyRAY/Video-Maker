import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { AkadStoryComposition } from "./AkadStoryComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AkadBotanicalStory60fps"
      component={AkadStoryComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
