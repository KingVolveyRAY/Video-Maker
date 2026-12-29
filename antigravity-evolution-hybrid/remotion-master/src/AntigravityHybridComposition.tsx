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
  Scene01LightIntroEclipse,
  Scene02ParticleMorph,
  Scene04TokenCounter,
  Scene06Voxel3DFromCode,
  Scene08EmblemFinale,
} from "./components/ProceduralScenes";
import { FPS } from "./Root";

const FADE = 10; // Crisp 10-frame (0.16s) commercial cross-dissolve

function windowOpacity(frame: number, startF: number, endF: number, fadeIn = true, fadeOut = true): number {
  const opIn = fadeIn
    ? interpolate(frame, [startF, startF + FADE], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1;
  const opOut = fadeOut
    ? interpolate(frame, [endF - FADE, endF], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.smooth,
      })
    : 1;
  return Math.min(opIn, opOut);
}

/**
 * GOOGLE ANTIGRAVITY 2.0 EVOLUTION COMMERCIAL (HYBRID: HYPERFRAMES + REMOTION 60 FPS)
 *
 * Architecture:
 * - Remotion procedural acts: Intro Eclipse (0-5.3s), 460-Particle 1.0->2.0 Morph (5.3-9.6s),
 *   1.000.000 Token Counter + Physics Cards (13.8-16.6s), Real 3D Isometric Voxel Prism (19.3-21.8s),
 *   Emblem Spin Finale & Seamless Loop (24.4-28.28s).
 * - HyperFrames pre-rendered 60fps GSAP UI clips composited via <OffthreadVideo>:
 *   Prompt Composer UI (9.6-13.8s), Parallel Subagents Swarm (16.6-19.3s),
 *   Meta Hybrid Studio Window (21.8-24.4s).
 */
export const AntigravityHybridComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const globalSec = frame / FPS;
  const { bands, bass } = sampleFft(frame);

  // Exact frame ranges @ 60fps (total 1697 frames = 28.283s)
  const s1End = 324;      // 5.40s (overlaps slightly into s2)
  const s2Start = 316;    // 5.27s
  const s2End = 582;      // 9.70s
  const s3Start = 576;    // 9.60s -> HyperFrames Clip A (4.20s = 252f)
  const s3Dur = 252;      // ends 828 (13.80s)
  const s4Start = 824;    // 13.73s
  const s4End = 1002;     // 16.70s
  const s5Start = 996;    // 16.60s -> HyperFrames Clip B (2.70s = 162f)
  const s5Dur = 162;      // ends 1158 (19.30s)
  const s6Start = 1154;   // 19.23s
  const s6End = 1314;     // 21.90s
  const s7Start = 1308;   // 21.80s -> HyperFrames Clip C (2.60s = 156f)
  const s7Dur = 156;      // ends 1464 (24.40s)
  const s8Start = 1460;   // 24.33s -> ends 1697 (28.28s)

  return (
    <AbsoluteFill style={{ backgroundColor: AG.darkBg }}>
      <Audio src={staticFile("ref-audio.mp3")} />

      {/* ACT 1: Remotion Porcelain Halftone -> "Bye, 1.0" -> Dark Eclipse Wipe */}
      {frame <= s1End && (
        <AbsoluteFill style={{ opacity: windowOpacity(frame, 0, s1End, false, true) }}>
          <Scene01LightIntroEclipse globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* ACT 2: Remotion Procedural 460-Particle Morph (1.0 -> 2.0) */}
      {frame >= s2Start && frame <= s2End && (
        <AbsoluteFill style={{ opacity: windowOpacity(frame, s2Start, s2End, true, true) }}>
          <Scene02ParticleMorph globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* ACT 3: HyperFrames 60fps UI Scene A - Antigravity 2.0 Prompt Composer */}
      <Sequence from={s3Start} durationInFrames={s3Dur}>
        <AbsoluteFill
          style={{
            opacity: windowOpacity(frame, s3Start, s3Start + s3Dur, true, true),
            transform: `scale(${interpolate(frame, [s3Start, s3Start + s3Dur], [1.0, 1.03], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }).toFixed(4)})`,
          }}
        >
          <OffthreadVideo
            src={staticFile("hf_prompt_ui.mp4")}
            muted
            style={{ width: 1920, height: 1080, objectFit: "cover" }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ACT 4: Remotion Procedural 1.000.000 Token Counter + Physics Flying Cards */}
      {frame >= s4Start && frame <= s4End && (
        <AbsoluteFill style={{ opacity: windowOpacity(frame, s4Start, s4End, true, true) }}>
          <Scene04TokenCounter globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* ACT 5: HyperFrames 60fps UI Scene B - Multi-Agent Parallel Swarm */}
      <Sequence from={s5Start} durationInFrames={s5Dur}>
        <AbsoluteFill
          style={{
            opacity: windowOpacity(frame, s5Start, s5Start + s5Dur, true, true),
            transform: `scale(${interpolate(frame, [s5Start, s5Start + s5Dur], [1.0, 1.025], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }).toFixed(4)})`,
          }}
        >
          <OffthreadVideo
            src={staticFile("hf_swarm_tasks.mp4")}
            muted
            style={{ width: 1920, height: 1080, objectFit: "cover" }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ACT 6: Remotion Procedural 3D Isometric Voxel Antigravity Prism */}
      {frame >= s6Start && frame <= s6End && (
        <AbsoluteFill style={{ opacity: windowOpacity(frame, s6Start, s6End, true, true) }}>
          <Scene06Voxel3DFromCode globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}

      {/* ACT 7: HyperFrames 60fps UI Scene C - Meta Hybrid Studio Window ("Video ini juga.") */}
      <Sequence from={s7Start} durationInFrames={s7Dur}>
        <AbsoluteFill
          style={{
            opacity: windowOpacity(frame, s7Start, s7Start + s7Dur, true, true),
            transform: `scale(${interpolate(frame, [s7Start, s7Start + s7Dur], [1.0, 1.03], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }).toFixed(4)})`,
          }}
        >
          <OffthreadVideo
            src={staticFile("hf_studio_meta.mp4")}
            muted
            style={{ width: 1920, height: 1080, objectFit: "cover" }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ACT 8: Remotion Emblem Spin Finale & Porcelain Loop Out */}
      {frame >= s8Start && (
        <AbsoluteFill style={{ opacity: windowOpacity(frame, s8Start, 1697, true, false) }}>
          <Scene08EmblemFinale globalSec={globalSec} bass={bass} bands={bands} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
