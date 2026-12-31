import React from "react";
import { Composition, Still } from "remotion";
import { JahimUinComposition } from "./JahimUinComposition";
import { JahimCoverReels9x16, JahimCoverFeed4x5 } from "./JahimCover";
import { JahimTengilTeaser } from "./JahimTengilTeaser";

export const FPS = 60;
export const TOTAL_FRAMES = 1407; // 23.45s main cyberpunk body -> seamlessly concatenated with 5.50s official HIMTI closing bumper = 28.95s master!
export const TENGIL_TEASER_FRAMES = 1071; // 17.85s tengil fake-out teaser -> + 5.50s official HIMTI closing bumper = 23.35s master!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KontenJahimUin60fps"
        component={JahimUinComposition}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TeaserKepoJahimIG"
        component={JahimTengilTeaser}
        durationInFrames={TENGIL_TEASER_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Still
        id="CoverJahimReels9x16"
        component={JahimCoverReels9x16}
        width={1080}
        height={1920}
      />
      <Still
        id="CoverJahimFeed4x5"
        component={JahimCoverFeed4x5}
        width={1080}
        height={1350}
      />
    </>
  );
};
