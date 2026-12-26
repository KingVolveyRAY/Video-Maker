import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  CROSSFADE_FRAMES,
  SCENES,
  TAIL_BUFFER_FRAMES,
  TOTAL_FRAMES,
} from "./data/storyboard";
import { KaraokeLyricsOverlay, TopSongPill } from "./components/HudAndLyrics";
import {
  Scene01BalconyGrief,
  Scene02CrackedHeart,
  Scene03TearsCarved,
  Scene04PartingChimes,
  Scene05BrokenWings,
  SceneProps,
} from "./components/ScenesAct1";
import {
  Scene06SearchStars,
  Scene07WakingDream,
  Scene08TearsLake,
  Scene09WarmShadow,
  Scene10BeautifulSorrow,
} from "./components/ScenesAct2";
import { DUKA, EASE, seeded } from "./utils/motion";

const SCENE_COMPONENTS: React.FC<SceneProps>[] = [
  Scene01BalconyGrief,
  Scene02CrackedHeart,
  Scene03TearsCarved,
  Scene04PartingChimes,
  Scene05BrokenWings,
  Scene06SearchStars,
  Scene07WakingDream,
  Scene08TearsLake,
  Scene09WarmShadow,
  Scene10BeautifulSorrow,
];

/**
 * Persistent Global Atmospheric Dust & Chorus Drop Luminescence.
 * Runs continuously on globalSec (0..120s) so fine atmospheric particles NEVER jump
 * or reset across scene dissolves!
 */
const GlobalAtmosphere: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  // Warm golden-rose emotional bloom right on the Chorus explosion at 67.6s
  const chorusWash = interpolate(globalSec, [67.05, 67.6, 68.75], [0, 0.56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Gentle golden swell right on the final soaring "kita~~~" peak at 107.8s
  const finaleWash = interpolate(globalSec, [107.3, 107.9, 109.1], [0, 0.36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <>
      {/* Continuous drifting ambient dust motes across all 7,200 frames */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {Array.from({ length: 18 }).map((_, i) => {
          const x0 = seeded(i * 41 + 1) * 1060 + 10;
          const speed = 20 + seeded(i * 41 + 2) * 24;
          const phase = seeded(i * 41 + 3) * 1960;
          const y = 1940 - ((globalSec * speed + phase) % 1960);
          const x = x0 + Math.sin(globalSec * 0.55 + i * 2.1) * 26;
          const r = 1.8 + seeded(i * 41 + 4) * 2.6;
          const pulse = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(globalSec * 1.9 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? "#FFF4D6" : "#DCEBFF"}
              opacity={pulse}
            />
          );
        })}
      </svg>

      {/* Chorus Drop Soft Glow Wash */}
      {chorusWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(255, 245, 220, 0.92) 0%, rgba(255, 178, 198, 0.45) 55%, rgba(255, 178, 198, 0) 100%)",
            opacity: chorusWash,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Finale Soaring Gold Wash */}
      {finaleWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(255, 246, 210, 0.85) 0%, rgba(255, 210, 110, 0.35) 58%, rgba(255, 210, 110, 0) 100%)",
            opacity: finaleWash,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

/**
 * Master 2-Minute (120.0s), 60 FPS (7,200 frames) Continuous Storytelling Composition.
 * Architecture guarantees:
 * - Zero hard cuts or empty dark dips between scenes (66-frame 1.10s C1 cubic cross-dissolve + 14f tail buffer)
 * - Zero frozen cameras or reset particle loops (all scenes run smoothly on continuous globalSec)
 * - Smooth velvet fade-in (0.0s-1.1s) and fade-out (117.6s-120.0s) synced to the audio fades
 */
export const DukaStoryComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  // Silky opening fade-in & closing fade-out matched cleanly to audio fade curves
  const openingVeilOpacity = interpolate(globalSec, [0, 1.15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentleOut,
  });
  const closingVeilOpacity = interpolate(globalSec, [117.4, 119.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openingVeilOpacity, closingVeilOpacity);

  return (
    <AbsoluteFill style={{ backgroundColor: DUKA.nightDeep, overflow: "hidden" }}>
      {/* Unbroken 120.0s master track */}
      <Audio src={staticFile("duka-story.mp3")} />

      {/* 10 Continuous Story Chapters with 1.10s (66f) matched-motion dissolves */}
      {SCENES.map((scene, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === SCENES.length - 1;
        const baseStart = Math.round(scene.startSec * fps);
        const baseEnd = Math.round(scene.endSec * fps);

        const renderStart = isFirst ? 0 : Math.max(0, baseStart - Math.floor(CROSSFADE_FRAMES / 2));
        const renderEnd = isLast
          ? TOTAL_FRAMES
          : Math.min(TOTAL_FRAMES, baseEnd + Math.ceil(CROSSFADE_FRAMES / 2) + TAIL_BUFFER_FRAMES);

        if (globalFrame < renderStart || globalFrame > renderEnd) {
          return null;
        }

        const localFrame = globalFrame - renderStart;
        const opacity = isFirst
          ? 1
          : interpolate(localFrame, [0, CROSSFADE_FRAMES], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.smooth,
            });

        // Subtle matched camera settle during dissolve so transitions feel fluid like a single lens
        const dissolveScale = isFirst
          ? 1
          : interpolate(localFrame, [0, CROSSFADE_FRAMES], [1.016, 1.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.gentleOut,
            });

        const SceneComp = SCENE_COMPONENTS[idx];

        return (
          <AbsoluteFill
            key={scene.id}
            style={{
              opacity,
              transform: dissolveScale !== 1 ? `scale(${dissolveScale.toFixed(5)})` : undefined,
              transformOrigin: "50% 50%",
            }}
          >
            <SceneComp globalSec={globalSec} />
          </AbsoluteFill>
        );
      })}

      {/* Continuous global stardust + chorus drop glow */}
      <GlobalAtmosphere globalSec={globalSec} />

      {/* Warm velvet cinema edge vignette framing the story without darkening focal characters */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(12, 7, 26, 0.44) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Signature Top Pill & Zero-Jump Word-by-Word Karaoke Lyrics */}
      <TopSongPill />
      <KaraokeLyricsOverlay />

      {/* Silky Velvet Bookend Fade-In / Fade-Out */}
      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: DUKA.nightDeep,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
