import React from "react";
import { Composition } from "remotion";
import {
  MerryChristmasComposition,
  MerryChristmasSchema,
} from "./MerryChristmasComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MerryChristmasMusicUI"
        component={MerryChristmasComposition}
        durationInFrames={1680}
        fps={60}
        width={1080}
        height={1920}
        schema={MerryChristmasSchema}
        defaultProps={{
          audioFile: "merry-christmas-chorus.mp3",
          enableSfx: true,
          showIgStoryGuides: false,
        }}
      />
    </>
  );
};
