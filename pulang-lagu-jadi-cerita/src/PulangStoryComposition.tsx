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
  Scene01CallInForest,
  Scene02CompassHome,
  Scene03LanternRoad,
  Scene04WarmMemories,
  SceneProps,
} from "./components/ScenesAct1";
import {
  Scene05LightDoor,
  Scene06RunToLight,
  Scene07Threshold,
  Scene08Homecoming,
} from "./components/ScenesAct2";
import { EASE, PULANG, seeded } from "./utils/motion";

const SCENE_COMPONENTS: React.FC<SceneProps>[] = [
  Scene01CallInForest,
  Scene02CompassHome,
  Scene03LanternRoad,
  Scene04WarmMemories,
  Scene05LightDoor,
  Scene06RunToLight,
  Scene07Threshold,
  Scene08Homecoming,
];

/**
 * Persistent Global Fireflies & Golden Climax Glow Washes driven continuously by globalSec.
 */
const GlobalAtmosphere: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  // Golden sunrise surge right into "Dengarkan suaranya, lihatlah terang" at 59.8s!
  const lightBridgeWash = interpolate(globalSec, [59.1, 59.85, 61.2], [0, 0.56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Gentle tranquil amber bloom when rock drops into clean guitar arpeggio at 89.8s
  const thresholdWash = interpolate(globalSec, [89.1, 89.85, 91.2], [0, 0.44, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  return (
    <>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {Array.from({ length: 16 }).map((_, i) => {
          const x0 = seeded(i * 53 + 1) * 1060 + 10;
          const speed = 20 + seeded(i * 53 + 2) * 24;
          const phase = seeded(i * 53 + 3) * 1960;
          const y = 1940 - ((globalSec * speed + phase) % 1960);
          const x = x0 + Math.sin(globalSec * 0.58 + i * 2.0) * 26;
          const r = 1.8 + seeded(i * 53 + 4) * 2.5;
          const pulse = 0.22 + 0.46 * (0.5 + 0.5 * Math.sin(globalSec * 2.0 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? "#FFF4CC" : "#CDEFF5"}
              opacity={pulse}
            />
          );
        })}
      </svg>

      {lightBridgeWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(255, 250, 220, 0.94) 0%, rgba(255, 208, 107, 0.48) 55%, rgba(255, 208, 107, 0) 100%)",
            opacity: lightBridgeWash,
            pointerEvents: "none",
          }}
        />
      )}

      {thresholdWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 65% 48%, rgba(255, 248, 215, 0.88) 0%, rgba(245, 166, 91, 0.36) 58%, rgba(245, 166, 91, 0) 100%)",
            opacity: thresholdWash,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

export const PulangStoryComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  const openingVeil = interpolate(globalSec, [0, 0.75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentleOut,
  });
  const closingVeil = interpolate(globalSec, [117.6, 119.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openingVeil, closingVeil);

  return (
    <AbsoluteFill style={{ backgroundColor: PULANG.nightStorm, overflow: "hidden" }}>
      <Audio src={staticFile("pulang-climax.mp3")} />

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

      <GlobalAtmosphere globalSec={globalSec} />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(8, 15, 26, 0.44) 100%)",
          pointerEvents: "none",
        }}
      />

      <TopSongPill />
      <KaraokeLyricsOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: PULANG.nightStorm,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
