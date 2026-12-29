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
  Scene02ModelEvolutionCascade,
  Scene04VoxelAntigravity3D,
  Scene06WeightlessFinale,
} from "./components/ProceduralScenes";
import { FPS } from "./Root";

const X_FADE = 24; // Silky 24-frame (0.40s) momentum-matched crossfade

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
    ? interpolate(frame, [startF, startF + X_FADE + 12], [0.968, 1.0], {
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
 * GOOGLE ANTIGRAVITY EVOLUTION COMMERCIAL v2 (HYBRID: HYPERFRAMES + REMOTION 60 FPS)
 *
 * Unified Beat-Grid & Multi-Layer Cinema SFX Master (28.283s = 1697 frames @ 60 FPS):
 * - Act 1 (0.00-5.40s, Remotion): Official Levitating Google Antigravity Logo -> "Dari Gemini 3.8" -> Obsidian Wave (5.00s boom)
 * - Act 2 (5.07-11.53s, Remotion): 420-Particle Morph 3.8 -> Hydrogen (6.48s) -> Argon (7.28s) -> Carbon (8.08s) -> NEON Drop (8.80s)
 * - Act 3 (11.20-15.60s, HyperFrames Clip A): Live Antigravity Orchestrator UI (Model Switcher + Typing + 3 Parallel Subagents)
 * - Act 4 (15.30-19.93s, Remotion): Depth-Sorted 3D Isometric Voxel Sculpture of the Official Antigravity "A" Arch
 * - Act 5 (19.60-24.00s, HyperFrames Clip B): Dual-Engine HyperFrames + Remotion Studio Timeline
 * - Act 6 (23.67-28.28s, Remotion): 4-Model Spiral Convergence -> Official Antigravity Finale -> Seamless Porcelain Loop
 */
export const AntigravityHybridComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const { bands, bass } = sampleFft(frame);

  // Exact beat-locked frame windows @ 60 FPS (total 1697 frames = 28.283s)
  const s1End = 324;    // 5.40s (obsidian wave completes at 5.14s on 5.00s boom)
  const s2Start = 304;  // 5.07s
  const s2End = 692;    // 11.53s
  const s3Start = 672;  // 11.20s -> HyperFrames Clip A (4.40s = 264f -> ends 936 = 15.60s)
  const s3Dur = 264;
  const s4Start = 918;  // 15.30s -> 3D Voxel Antigravity "A" Arch (hits on 15.62s swoosh + boom)
  const s4End = 1196;   // 19.93s
  const s5Start = 1176; // 19.60s -> HyperFrames Clip B (4.40s = 264f -> ends 1440 = 24.00s)
  const s5Dur = 264;
  const s6Start = 1420; // 23.67s -> 4-Model Spiral Finale (boom at 24.55s, loop out 27.45-28.28s)

  const w1 = fluidWindow(frame, 0, s1End, false, true);
  const w2 = fluidWindow(frame, s2Start, s2End, true, true);
  const w3 = fluidWindow(frame, s3Start, s3Start + s3Dur, true, true);
  const w4 = fluidWindow(frame, s4Start, s4End, true, true);
  const w5 = fluidWindow(frame, s5Start, s5Start + s5Dur, true, true);
  const w6 = fluidWindow(frame, s6Start, 1697, true, false);

  return (
    <AbsoluteFill style={{ backgroundColor: AG.darkBg }}>
      {/* Multi-Layer Cinematic Music + 30+ Beat-Locked SFX Mix */}
      <Audio src={staticFile("antigravity-cinema-mix.mp3")} />

      {/* ACT 1: Porcelain Levitation -> Official Antigravity Logo -> "Dari Gemini 3.8" -> Obsidian Wave */}
      {frame <= s1End && (
        <AbsoluteFill style={{ opacity: w1.opacity }}>
          <Scene01PorcelainLevitation globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* ACT 2: Real Model Evolution Cascade (3.8 -> Hydrogen -> Argon -> Carbon -> NEON) */}
      {frame >= s2Start && frame <= s2End && (
        <AbsoluteFill
          style={{
            opacity: w2.opacity,
            transform: `scale(${w2.scale.toFixed(4)})`,
          }}
        >
          <Scene02ModelEvolutionCascade globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* ACT 3: HyperFrames 60 FPS UI Clip A - Antigravity Orchestrator Workspace */}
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

      {/* ACT 4: Procedural 3D Isometric Voxel Google Antigravity "A" Arch */}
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

      {/* ACT 5: HyperFrames 60 FPS UI Clip B - Dual-Engine HyperFrames + Remotion Studio */}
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

      {/* ACT 6: 4-Model Spiral Convergence -> Official Antigravity Finale -> Porcelain Loop */}
      {frame >= s6Start && (
        <AbsoluteFill
          style={{
            opacity: w6.opacity,
            transform: `scale(${w6.scale.toFixed(4)})`,
          }}
        >
          <Scene06WeightlessFinale globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* Continuous Persistent Living Stardust Binding All 6 Hybrid Acts */}
      <GlobalFloatingStardust globalSec={globalSec} bass={bass} />
    </AbsoluteFill>
  );
};
