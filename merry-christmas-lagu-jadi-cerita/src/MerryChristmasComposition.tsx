import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES, TOTAL_FRAMES } from "./data/storyboard";
import { KaraokeLyricsOverlay, TopSongPill } from "./components/HudAndLyrics";
import {
  Scene1TicketGaze,
  Scene2Carousel,
  Scene3DieSlow,
  Scene4HauntedHome,
} from "./components/ScenesPart1";
import {
  Scene5GoldenBoyAlone,
  Scene6PhoneDecline,
  Scene7FreedomWalk,
  Scene8AuroraSnowGlobe,
} from "./components/ScenesPart2";
import { EASE } from "./utils/motion";

const CROSSFADE_FRAMES = 12;

const CrossfadeScene: React.FC<{
  fadeIn?: boolean;
  children: React.ReactNode;
}> = ({ fadeIn = true, children }) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn
    ? interpolate(frame, [0, CROSSFADE_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1;

  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

/**
 * Impact glow flash right on the 9.1s Chorus entrance!
 */
const ChorusDropFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dropFrame = Math.round(9.1 * fps);

  const opacity = interpolate(
    frame,
    [dropFrame - 4, dropFrame, dropFrame + 14],
    [0, 0.68, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  if (opacity <= 0.005) return null;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #FFF6DE 0%, #FFB0C0 60%, rgba(255,176,192,0) 100%)",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

export const MerryChristmasComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  const scenes: React.ReactNode[] = [
    <Scene1TicketGaze key="s1" />,
    <Scene2Carousel key="s2" />,
    <Scene3DieSlow key="s3" />,
    <Scene4HauntedHome key="s4" />,
    <Scene5GoldenBoyAlone key="s5" />,
    <Scene6PhoneDecline key="s6" />,
    <Scene7FreedomWalk key="s7" />,
    <Scene8AuroraSnowGlobe key="s8" />,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#10182B", overflow: "hidden" }}>
      <Audio src={staticFile("merry-christmas-story.mp3")} />

      {SCENES.map((scene, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === SCENES.length - 1;
        const baseStart = Math.round(scene.startSec * fps);
        const baseEnd = Math.round(scene.endSec * fps);
        const from = isFirst ? 0 : Math.max(0, baseStart - Math.floor(CROSSFADE_FRAMES / 2));
        const end = isLast ? TOTAL_FRAMES : Math.min(TOTAL_FRAMES, baseEnd + Math.ceil(CROSSFADE_FRAMES / 2));
        const durationInFrames = Math.max(1, end - from);

        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
            <CrossfadeScene fadeIn={!isFirst}>{scenes[idx]}</CrossfadeScene>
          </Sequence>
        );
      })}

      <ChorusDropFlash />

      {/* Subtle cinema cold-indigo vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(8, 12, 26, 0.45) 100%)",
          pointerEvents: "none",
        }}
      />

      <TopSongPill />
      <KaraokeLyricsOverlay />
    </AbsoluteFill>
  );
};
