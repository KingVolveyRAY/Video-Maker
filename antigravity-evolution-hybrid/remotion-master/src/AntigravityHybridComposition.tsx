import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { sampleFft } from "./data/fftData";
import { AG, EASE } from "./components/AntigravityEmblem";
import {
  GlobalFloatingStardust,
  Scene01PorcelainLevitation,
  Scene02PeriodicTableJourney,
  Scene04VoxelAntigravity3D,
  Scene06PeriodicFinale,
} from "./components/ProceduralScenes";
import { FPS } from "./Root";

const X_FADE = 22; // Silky 22-frame (0.37s) momentum-matched crossfade

function fluidWindow(
  frame: number,
  startF: number,
  endF: number,
  fadeIn = true,
  fadeOut = true,
): { opacity: number; scale: number } {
  const opIn = fadeIn
    ? interpolate(frame, [startF, startF + X_FADE], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1;
  const opOut = fadeOut
    ? interpolate(frame, [endF - X_FADE, endF], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.inOut,
      })
    : 1;

  const scaleIn = fadeIn
    ? interpolate(frame, [startF, startF + X_FADE + 10], [0.968, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1.0;
  const scaleOut = fadeOut
    ? interpolate(frame, [endF - X_FADE, endF], [1.0, 1.032], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.inOut,
      })
    : 1.0;

  return {
    opacity: Math.min(opIn, opOut),
    scale: scaleIn * scaleOut,
  };
}

/**
 * GOOGLE ANTIGRAVITY PERIODIC TABLE EVOLUTION v3 (HYBRID: HYPERFRAMES + REMOTION 60 FPS)
 *
 * Verified Live Model Lineup (antigravity.google/docs/models.md + releases.json):
 *   1 H (Hydrogen) -> 18 Ar (Argon) -> 6 C (Carbon) -> 10 Ne (Neon) -> 2 He (Helium, TERBARU!)
 *
 * Unified Beat-Grid & 61-Hit CC0 Studio SFX Master (28.283s = 1697 frames @ 60 FPS):
 * - Act 1 (0.00-5.25s, Remotion): Official Antigravity + Gemini Logo -> "Dari Gemini 3.8" -> Obsidian Wave (5.00s boom)
 * - Act 2 (5.00-15.65s, Remotion): Living 18-Column Periodic Table Camera Journey introducing ALL 5 models ONE BY ONE
 * - Act 3 (15.40-19.60s, HyperFrames Clip A): Live 5-Model Orchestrator UI + CC0 Mechanical Keystrokes + 3 Subagents
 * - Act 4 (19.40-22.45s, Remotion): 3D Isometric Voxel Antigravity "A" Arch + Official Remotion Logo
 * - Act 5 (22.20-25.00s, HyperFrames Clip B): Dual-Pipeline Studio with Official HyperFrames + Remotion + Antigravity Logos
 * - Act 6 (24.80-28.28s, Remotion): 5-Element Spiral Finale -> Official Antigravity + 5 Periodic Cards -> Porcelain Loop
 */
export const AntigravityHybridComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const { bands, bass } = sampleFft(frame);

  // Exact beat-locked frame windows @ 60 FPS (total 1697 frames = 28.283s)
  const s1End = 316;    // 5.27s
  const s2Start = 300;  // 5.00s -> Periodic Table Overview + 5 One-by-One Model Spotlights
  const s2End = 944;    // 15.73s
  const s3Start = 924;  // 15.40s -> HyperFrames Clip A (4.20s = 252f -> ends 1176 = 19.60s)
  const s3Dur = 252;
  const s4Start = 1164; // 19.40s -> 3D Voxel Antigravity "A" Arch (ends 1348 = 22.47s)
  const s4End = 1348;
  const s5Start = 1332; // 22.20s -> HyperFrames Clip B (2.80s = 168f -> ends 1500 = 25.00s)
  const s5Dur = 168;
  const s6Start = 1488; // 24.80s -> 5-Element Periodic Finale + Porcelain Loop (ends 1697 = 28.28s)

  const w1 = fluidWindow(frame, 0, s1End, false, true);
  const w2 = fluidWindow(frame, s2Start, s2End, true, true);
  const w3 = fluidWindow(frame, s3Start, s3Start + s3Dur, true, true);
  const w4 = fluidWindow(frame, s4Start, s4End, true, true);
  const w5 = fluidWindow(frame, s5Start, s5Start + s5Dur, true, true);
  const w6 = fluidWindow(frame, s6Start, 1697, true, false);

  return (
    <AbsoluteFill style={{ backgroundColor: AG.darkBg }}>
      {/* 61-Hit CC0 Studio SFX + Music Mix (cinema-sfx-vfx) */}
      <Audio src={staticFile("antigravity-v3-periodic-mix.mp3")} />

      {frame <= s1End && (
        <AbsoluteFill style={{ opacity: w1.opacity }}>
          <Scene01PorcelainLevitation globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {frame >= s2Start && frame <= s2End && (
        <AbsoluteFill
          style={{
            opacity: w2.opacity,
            transform: `scale(${w2.scale.toFixed(4)})`,
          }}
        >
          <Scene02PeriodicTableJourney globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      <Sequence from={s3Start} durationInFrames={s3Dur}>
        <AbsoluteFill
          style={{
            opacity: w3.opacity,
            transform: `scale(${(
              w3.scale *
              interpolate(frame, [s3Start, s3Start + s3Dur], [0.99, 1.025], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            ).toFixed(4)})`,
          }}
        >
          <OffthreadVideo
            src={staticFile("hf_workspace_ui.mp4")}
            muted
            style={{ width: 1920, height: 1080, objectFit: "cover" }}
          />
        </AbsoluteFill>
      </Sequence>

      {frame >= s4Start && frame <= s4End && (
        <AbsoluteFill
          style={{
            opacity: w4.opacity,
            transform: `scale(${w4.scale.toFixed(4)})`,
          }}
        >
          <Scene04VoxelAntigravity3D globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      <Sequence from={s5Start} durationInFrames={s5Dur}>
        <AbsoluteFill
          style={{
            opacity: w5.opacity,
            transform: `scale(${(
              w5.scale *
              interpolate(frame, [s5Start, s5Start + s5Dur], [0.99, 1.025], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            ).toFixed(4)})`,
          }}
        >
          <OffthreadVideo
            src={staticFile("hf_hybrid_studio.mp4")}
            muted
            style={{ width: 1920, height: 1080, objectFit: "cover" }}
          />
        </AbsoluteFill>
      </Sequence>

      {frame >= s6Start && (
        <AbsoluteFill
          style={{
            opacity: w6.opacity,
            transform: `scale(${w6.scale.toFixed(4)})`,
          }}
        >
          <Scene06PeriodicFinale globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      <GlobalFloatingStardust globalSec={globalSec} bass={bass} />
    </AbsoluteFill>
  );
};
