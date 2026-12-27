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
  Scene01Kenangan,
  Scene02AboveClouds,
  Scene03Windmills,
  Scene04CanalStranger,
  SceneProps,
} from "./components/ScenesAct1";
import {
  Scene05TulipGarden,
  Scene06GoblogkuSayang,
  Scene07ViolinSigh,
  Scene08PianoOutro,
} from "./components/ScenesAct2";
import { ANGIN, EASE, seeded } from "./utils/motion";

const SCENE_COMPONENTS: React.FC<SceneProps>[] = [
  Scene01Kenangan,
  Scene02AboveClouds,
  Scene03Windmills,
  Scene04CanalStranger,
  Scene05TulipGarden,
  Scene06GoblogkuSayang,
  Scene07ViolinSigh,
  Scene08PianoOutro,
];

const GlobalAtmosphere: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  // Dramatic warm-frost burst right into the Final Chorus "Kepisah benua Negara Angin" at 48.6s!
  const chorusDropWash = interpolate(globalSec, [47.9, 48.65, 50.0], [0, 0.56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  // Soft moonlit sigh wash when solo violin enters at 109.2s
  const violinWash = interpolate(globalSec, [108.5, 109.25, 110.5], [0, 0.36, 0], {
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
          const x0 = seeded(i * 61 + 1) * 1060 + 10;
          const speed = 22 + seeded(i * 61 + 2) * 24;
          const phase = seeded(i * 61 + 3) * 1960;
          const y = ((globalSec * speed + phase) % 1960);
          const x = ((x0 + globalSec * 28 + Math.sin(globalSec * 0.7 + i) * 24) % 1100) - 10;
          const r = 1.8 + seeded(i * 61 + 4) * 2.5;
          const pulse = 0.22 + 0.48 * (0.5 + 0.5 * Math.sin(globalSec * 2.0 + i));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 2 === 0 ? "#E6F5FF" : "#FFEAB5"}
              opacity={pulse}
            />
          );
        })}
      </svg>

      {chorusDropWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(255, 246, 215, 0.92) 0%, rgba(230, 70, 98, 0.38) 56%, rgba(230, 70, 98, 0) 100%)",
            opacity: chorusDropWash,
            pointerEvents: "none",
          }}
        />
      )}

      {violinWash > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(215, 240, 255, 0.6) 0%, rgba(14, 25, 46, 0.55) 85%)",
            opacity: violinWash,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

export const NegoroAnginComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  const openingVeil = interpolate(globalSec, [0, 0.75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentleOut,
  });
  const closingVeil = interpolate(globalSec, [122.7, 123.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openingVeil, closingVeil);

  return (
    <AbsoluteFill style={{ backgroundColor: ANGIN.nightBlue, overflow: "hidden" }}>
      <Audio src={staticFile("negoro-angin-climax.mp3")} />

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
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(8, 16, 32, 0.44) 100%)",
          pointerEvents: "none",
        }}
      />

      <TopSongPill />
      <KaraokeLyricsOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: ANGIN.nightBlue,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
