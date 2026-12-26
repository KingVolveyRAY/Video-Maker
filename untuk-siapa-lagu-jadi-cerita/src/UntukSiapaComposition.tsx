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
  Scene01Overture,
  Scene02Menyita,
  Scene03Nyalamu,
  Scene04Cermin,
  Scene05Menukar,
  Scene06Pergi,
  SceneProps,
} from "./components/ScenesPartA";
import {
  Scene07Bunga,
  Scene08Bayangan,
  Scene09Badai,
  Scene10Dunia,
  Scene11UntukSiapa,
  Scene12Epilogue,
} from "./components/ScenesPartB";
import { EASE, seeded, US_PALETTE } from "./utils/motion";

const SCENE_COMPONENTS: React.FC<SceneProps>[] = [
  Scene01Overture,
  Scene02Menyita,
  Scene03Nyalamu,
  Scene04Cermin,
  Scene05Menukar,
  Scene06Pergi,
  Scene07Bunga,
  Scene08Bayangan,
  Scene09Badai,
  Scene10Dunia,
  Scene11UntukSiapa,
  Scene12Epilogue,
];

/**
 * Persistent Global Dust & Dramatic Rock Eruption / Coda Wash driven continuously by globalSec.
 */
const GlobalAtmosphere: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  // Massive warm scarlet-gold bloom right as the rock band explodes at 111.5s!
  const rockExplosionWash = interpolate(globalSec, [110.85, 111.55, 112.9], [0, 0.68, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });

  // Hushed twilight breath as the rock band drops away into quiet piano at 166.2s
  const codaDropWash = interpolate(globalSec, [165.6, 166.3, 167.6], [0, 0.42, 0], {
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
          const x0 = seeded(i * 47 + 1) * 1060 + 10;
          const speed = 18 + seeded(i * 47 + 2) * 22;
          const phase = seeded(i * 47 + 3) * 1960;
          const y = 1940 - ((globalSec * speed + phase) % 1960);
          const x = x0 + Math.sin(globalSec * 0.52 + i * 2.0) * 24;
          const r = 1.8 + seeded(i * 47 + 4) * 2.4;
          const pulse = 0.2 + 0.44 * (0.5 + 0.5 * Math.sin(globalSec * 1.8 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? "#FFECC4" : "#D4E4FF"}
              opacity={pulse}
            />
          );
        })}
      </svg>

      {rockExplosionWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(255, 246, 215, 0.94) 0%, rgba(255, 138, 156, 0.52) 55%, rgba(255, 138, 156, 0) 100%)",
            opacity: rockExplosionWash,
            pointerEvents: "none",
          }}
        />
      )}

      {codaDropWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(210, 226, 255, 0.55) 0%, rgba(14, 17, 30, 0.72) 85%)",
            opacity: codaDropWash,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

/**
 * Master Full-Version (190.0s / 3m 10s), 30 FPS (5,700 frames) Continuous Storytelling Composition.
 * Zero hard cuts, zero dark dips, zero frozen frames: 12 chapters connected with 36f (1.20s)
 * matched-motion cubic cross-dissolves and continuous globalSec animation.
 */
export const UntukSiapaComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  const openingVeil = interpolate(globalSec, [0, 1.4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentleOut,
  });
  const closingVeil = interpolate(globalSec, [186.8, 189.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openingVeil, closingVeil);

  return (
    <AbsoluteFill style={{ backgroundColor: US_PALETTE.midnight, overflow: "hidden" }}>
      {/* Uncut full-version 3m10s master audio */}
      <Audio src={staticFile("untuk-siapa-full.mp3")} />

      {/* 12 Seamless Story Chapters */}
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

      {/* Subtle cinema slate edge vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(10, 11, 22, 0.45) 100%)",
          pointerEvents: "none",
        }}
      />

      <TopSongPill />
      <KaraokeLyricsOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: US_PALETTE.midnight,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
