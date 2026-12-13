import React from "react";
import { Composition } from "remotion";
import {
  DieForYouComposition,
  DieForYouSchema,
} from "./DieForYouComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DieForYouTypography"
        component={DieForYouComposition}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        schema={DieForYouSchema}
        defaultProps={{
          theme: "starboy-crimson",
          title: "Die For You",
          artist: "The Weeknd",
          filename: "die_for_you.js",
          enableSfx: true,
          audioFile: "die-for-you-30s.mp3",
          showIgStoryGuides: false,
        }}
      />
    </>
  );
};
