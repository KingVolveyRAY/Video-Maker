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
  Scene01RooftopSunset,
  Scene02CityStroll,
  Scene03VespaCruise,
  Scene04TwilightBistro,
  SceneProps,
} from "./components/ScenesAct1";
import {
  Scene05LanternBridge,
  Scene06FourMoreDays,
  Scene07CityPlazaDance,
  Scene08ForeverHome,
} from "./components/ScenesAct2";
import { EASE, KOTA, seeded } from "./utils/motion";

const SCENE_COMPONENTS: React.FC<SceneProps>[] = [
  Scene01RooftopSunset,
  Scene02CityStroll,
  Scene03VespaCruise,
  Scene04TwilightBistro,
  Scene05LanternBridge,
  Scene06FourMoreDays,
  Scene07CityPlazaDance,
  Scene08ForeverHome,
];

const GlobalAtmosphere: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  // Warm golden-rose glow right as Chorus 3 soars in after guitar solo at 50.2s
  const chorus3Wash = interpolate(globalSec, [49.5, 50.25, 51.6], [0, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  // Grand festival glow into Choir Chorus 4 at 74.6s
  const chorus4Wash = interpolate(globalSec, [73.9, 74.65, 76.0], [0, 0.45, 0], {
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
          const x0 = seeded(i * 59 + 1) * 1060 + 10;
          const speed = 18 + seeded(i * 59 + 2) * 22;
          const phase = seeded(i * 59 + 3) * 1960;
          const y = 1940 - ((globalSec * speed + phase) % 1960);
          const x = x0 + Math.sin(globalSec * 0.55 + i * 2.1) * 26;
          const r = 1.8 + seeded(i * 59 + 4) * 2.4;
          const pulse = 0.24 + 0.48 * (0.5 + 0.5 * Math.sin(globalSec * 2.0 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? "#FFF5CC" : "#FFD2DC"}
              opacity={pulse}
            />
          );
        })}
      </svg>

      {chorus3Wash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(255, 248, 220, 0.92) 0%, rgba(255, 200, 140, 0.42) 56%, rgba(255, 200, 140, 0) 100%)",
            opacity: chorus3Wash,
            pointerEvents: "none",
          }}
        />
      )}

      {chorus4Wash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(255, 244, 224, 0.9) 0%, rgba(242, 121, 143, 0.36) 56%, rgba(242, 121, 143, 0) 100%)",
            opacity: chorus4Wash,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

export const KotaIniComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  const openingVeil = interpolate(globalSec, [0, 0.65], [1, 0], {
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
    <AbsoluteFill style={{ backgroundColor: KOTA.twilightDeep, overflow: "hidden" }}>
      <Audio src={staticFile("kota-ini-climax.mp3")} />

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
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(16, 10, 30, 0.4) 100%)",
          pointerEvents: "none",
        }}
      />

      <TopSongPill />
      <KaraokeLyricsOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: KOTA.twilightDeep,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
