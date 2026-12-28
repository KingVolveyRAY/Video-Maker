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
  AkadSceneProps,
  Scene01ViewerRequest,
  Scene02SincereWords,
  Scene03StickyNote,
  Scene04JasmineSwell,
  Scene05SaveTheDate,
  Scene06JasmineBouquet,
  Scene07SunToRainUmbrella,
} from "./components/AkadScenesAct1";
import {
  Scene08MeadowRun,
  Scene09AutumnLeaves,
  Scene10ProtectPromise,
  Scene11BlossomEmbrace,
  Scene12ProposalClimax,
  Scene13BrassCelebration,
} from "./components/AkadScenesAct2";
import { BotanicalKaraokeOverlay, BotanicalTopBar } from "./components/BotanicalHud";
import { AKAD, EASE, seeded } from "./utils/motion";

const SCENE_COMPONENTS: React.FC<AkadSceneProps>[] = [
  Scene01ViewerRequest,
  Scene02SincereWords,
  Scene03StickyNote,
  Scene04JasmineSwell,
  Scene05SaveTheDate,
  Scene06JasmineBouquet,
  Scene07SunToRainUmbrella,
  Scene08MeadowRun,
  Scene09AutumnLeaves,
  Scene10ProtectPromise,
  Scene11BlossomEmbrace,
  Scene12ProposalClimax,
  Scene13BrassCelebration,
];

const GlobalBotanicalPetals: React.FC<{ globalSec: number }> = ({ globalSec }) => {
  // Warm golden sunlit swell entering the chorus at 20.6s & requested meadow run at 36.2s
  const chorusWash = interpolate(globalSec, [20.1, 20.65, 21.5], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const meadowWash = interpolate(globalSec, [35.8, 36.25, 37.0], [0, 0.48, 0], {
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
        {Array.from({ length: 18 }).map((_, i) => {
          const x0 = seeded(i * 47 + 1) * 1080;
          const speed = 34 + seeded(i * 47 + 2) * 44;
          const phase = seeded(i * 47 + 3) * 1980;
          const y = ((globalSec * speed + phase) % 2000) - 40;
          const x = ((x0 + globalSec * 24 + Math.sin(globalSec * 1.4 + i) * 32) % 1120) - 20;
          const r = 3.2 + seeded(i * 47 + 4) * 4.5;
          const col = i % 3 === 0 ? AKAD.white : i % 3 === 1 ? AKAD.honeyBright : "#FFE4D6";
          return <circle key={i} cx={x} cy={y} r={r} fill={col} opacity={0.55} />;
        })}
      </svg>

      {chorusWash > 0.005 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${AKAD.white} 0%, ${AKAD.honeyBright} 55%, rgba(250,244,232,0) 100%)`,
            opacity: chorusWash,
            pointerEvents: "none",
          }}
        />
      )}

      {meadowWash > 0.005 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${AKAD.white} 0%, ${AKAD.skyHoney} 60%, rgba(250,244,232,0) 100%)`,
            opacity: meadowWash,
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
};

export const AkadStoryComposition: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalSec = globalFrame / fps;

  const openVeil = interpolate(globalSec, [0, 0.45], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const closeVeil = interpolate(globalSec, [82.2, 83.95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const veilOpacity = Math.max(openVeil, closeVeil);

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper, overflow: "hidden" }}>
      <Audio src={staticFile("akad-climax.mp3")} />

      {/* 13 Silky 60 FPS Continuous Dissolve Chapters (39f cubic crossfade + 12f tail buffer) */}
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

      <GlobalBotanicalPetals globalSec={globalSec} />

      {/* Subtle warm vintage vignette framing the bright sunlit botanical world */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(250,244,232,0) 62%, rgba(43, 30, 23, 0.22) 100%)",
          pointerEvents: "none",
        }}
      />

      <BotanicalTopBar />
      <BotanicalKaraokeOverlay />

      {veilOpacity > 0.004 && (
        <AbsoluteFill
          style={{
            backgroundColor: AKAD.paper,
            opacity: veilOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
