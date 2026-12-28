import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  CROSSFADE_FRAMES,
  SCENES,
  TAIL_BUFFER_FRAMES,
  TOTAL_FRAMES,
} from "./data/storyboard";
import {
  Scene01ApartmentClash,
  Scene02SplitBlame,
  Scene03DoorwayCry,
  Scene04BalconyFilm,
  Scene05TurnBack,
  Scene06HandsReach,
  Scene07GoldenBloom,
  SnoozeSceneProps,
} from "./components/SnoozeScenesAct1";
import {
  Scene08AlarmDismiss,
  Scene09DroptopRide,
  Scene10RooftopDance,
  Scene11VinylSpin,
  Scene12StarlitEmbrace,
  Scene13OceanHorizon,
  Scene14SunriseEpilogue,
} from "./components/SnoozeScenesAct2";
import { LofiKaraokeOverlay, LofiTopBar } from "./components/LofiHud";
import { EASE, getAudio60, seeded, SNOOZE } from "./utils/motion";

const SCENE_LIST: React.FC<SnoozeSceneProps>[] = [
  Scene01ApartmentClash,
  Scene02SplitBlame,
  Scene03DoorwayCry,
  Scene04BalconyFilm,
  Scene05TurnBack,
  Scene06HandsReach,
  Scene07GoldenBloom,
  Scene08AlarmDismiss,
  Scene09DroptopRide,
  Scene10RooftopDance,
  Scene11VinylSpin,
  Scene12StarlitEmbrace,
  Scene13OceanHorizon,
  Scene14SunriseEpilogue,
];

const GlobalGoldenMotes: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  const { bass } = getAudio60(globalSec);

  // Warm golden sunrise bloom flash right as the Final Chorus opens at 26.1s!
  const chorusBloom = interpolate(globalSec, [25.55, 26.15, 27.2], [0, 0.65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {Array.from({ length: 22 }).map((_, i) => {
          const x0 = seeded(i * 53 + 1) * 1080;
          const speed = 28 + seeded(i * 53 + 2) * 42;
          const phase = seeded(i * 53 + 3) * 1980;
          const y = 1960 - ((globalSec * speed + phase) % 2000);
          const x = ((x0 + Math.sin(globalSec * 0.9 + i) * 28) % 1080 + 1080) % 1080;
          const r = (2.0 + seeded(i * 53 + 4) * 3.4) * (1 + bass * 0.25);
          const alpha = 0.22 + 0.52 * (0.5 + 0.5 * Math.sin(globalSec * 2.6 + i));
          const col = i % 2 === 0 ? SNOOZE.goldGlow : SNOOZE.peachSoft;
          return <circle key={i} cx={x} cy={y} r={r} fill={col} opacity={alpha} />;
        })}
      </svg>

      {chorusBloom > 0.005 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${SNOOZE.goldGlow} 0%, ${SNOOZE.peach} 55%, rgba(27,17,36,0) 100%)`,
            opacity: chorusBloom,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

export const SnoozeStoryComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  const openVeil = interpolate(globalSec, [0, 0.45], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const closeVeil = interpolate(globalSec, [75.2, 76.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openVeil, closeVeil);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep, overflow: "hidden" }}>
      <Audio src={staticFile("snooze-climax.mp3")} />

      {/* 14 Silky 60 FPS Continuous Dissolve Chapters (42f cubic crossfade + 12f tail buffer) */}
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
              easing: EASE.silky,
            });

        const dissolveScale = isFirst
          ? 1
          : interpolate(localFrame, [0, CROSSFADE_FRAMES], [1.018, 1.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.gentleOut,
            });

        const SceneComp = SCENE_LIST[idx];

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

      {/* Continuous 60fps floating golden dust motes & chorus bloom */}
      <GlobalGoldenMotes globalSec={globalSec} />

      {/* Warm velvet plum lower cinematic feather behind lyrics + subtle edge vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(27,17,36,0.42) 0%, rgba(27,17,36,0) 16%, rgba(27,17,36,0) 64%, rgba(27,17,36,0.72) 75%, rgba(27,17,36,0.96) 86%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(20, 10, 28, 0.48) 100%)",
          pointerEvents: "none",
        }}
      />

      <LofiTopBar />
      <LofiKaraokeOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: SNOOZE.plumDeep,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
