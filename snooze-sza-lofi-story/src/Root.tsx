import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";
import { SnoozeStoryComposition } from "./SnoozeStoryComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SnoozeLofiStory60fps"
      component={SnoozeStoryComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
