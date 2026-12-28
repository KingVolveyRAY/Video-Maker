import React from "react";
import { Composition } from "remotion";
import { SameOldSongComposition } from "./SameOldSongComposition";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data/storyboard";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SameOldSongNoir60fps"
      component={SameOldSongComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
