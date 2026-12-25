import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES, TOTAL_FRAMES } from "./data/storyboard";
import { KaraokeLyricsOverlay, TopSongPill } from "./components/HudAndLyrics";
import {
  Scene1Menepi,
  Scene2CafeWindow,
  Scene3SangPengganti,
  Scene4YakinkankuSurrender,
} from "./components/ScenesA";
import {
  Scene5Melupakanmu,
  Scene6DewasaMirror,
  Scene7MerelakanmuLanterns,
  Scene8SempurnaSunrise,
} from "./components/ScenesB";
import { EASE } from "./utils/motion";

const CROSSFADE_FRAMES = 14;

/**
 * Wraps each scene with silky crossfade fade-in/fade-out over overlapping frames
 */
const CrossfadeScene: React.FC<{
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  children: React.ReactNode;
}> = ({ durationInFrames, fadeIn = true, fadeOut = true, children }) => {
  const frame = useCurrentFrame();

  const inOp = fadeIn
    ? interpolate(frame, [0, CROSSFADE_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1;

  const outOp = fadeOut
    ? interpolate(frame, [durationInFrames - CROSSFADE_FRAMES, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1;

  return <AbsoluteFill style={{ opacity: Math.min(inOp, outOp) }}>{children}</AbsoluteFill>;
};

/**
 * Subtle warm white-gold bloom flash right on the 29.35s Chorus Crash!
 */
const ChorusDropFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dropFrame = Math.round(29.35 * fps);

  const opacity = interpolate(
    frame,
    [dropFrame - 5, dropFrame, dropFrame + 14],
    [0, 0.72, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  if (opacity <= 0.005) return null;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #FFF8E3 0%, #FFD699 55%, rgba(255,214,153,0) 100%)",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

export const SeranaStoryComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  const sceneComponents: React.ReactNode[] = [
    <Scene1Menepi key="s1" />,
    <Scene2CafeWindow key="s2" />,
    <Scene3SangPengganti key="s3" />,
    <Scene4YakinkankuSurrender key="s4" />,
    <Scene5Melupakanmu key="s5" />,
    <Scene6DewasaMirror key="s6" />,
    <Scene7MerelakanmuLanterns key="s7" />,
    <Scene8SempurnaSunrise key="s8" />,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#1B122B", overflow: "hidden" }}>
      {/* Beat-locked 60s Serana audio track */}
      <Audio src={staticFile("serana-story.mp3")} />

      {/* 8 Sequential Story Scenes with Smooth Overlap Crossfades */}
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
            <CrossfadeScene
              durationInFrames={durationInFrames}
              fadeIn={!isFirst}
              fadeOut={false}
            >
              {sceneComponents[idx]}
            </CrossfadeScene>
          </Sequence>
        );
      })}

      {/* Chorus drop cinematic glow flash */}
      <ChorusDropFlash />

      {/* Subtle warm cinematic vignette framing edges without darkening center story */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(16, 8, 28, 0.42) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Signature Top Pill HUD & Lower-Third Word-by-Word Karaoke Lyrics */}
      <TopSongPill />
      <KaraokeLyricsOverlay />
    </AbsoluteFill>
  );
};
