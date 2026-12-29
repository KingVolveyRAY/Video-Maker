import React from "react";
import { Composition } from "remotion";
import { Recap2026Composition } from "./Recap2026Composition";
import { TOTAL_FRAMES } from "./data/montageSchedule";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Recap2026InFrames60fps"
      component={Recap2026Composition}
      durationInFrames={TOTAL_FRAMES}
      fps={60}
      width={1920}
      height={1080}
    />
  );
};
