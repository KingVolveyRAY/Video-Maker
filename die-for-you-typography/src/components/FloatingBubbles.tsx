import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { EditorTheme } from "../theme";

type BubbleSpec = {
  readonly id: number;
  readonly startFrame: number;
  readonly duration: number;
  readonly startX: number; // percentage 0..100
  readonly startY: number; // percentage 0..115
  readonly riseY: number; // percentage upward travel
  readonly driftX: number; // px horizontal sine amplitude
  readonly driftPhase: number;
  readonly size: number; // px diameter
  readonly opacityPeak: number;
};

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function generateBubbles(): readonly BubbleSpec[] {
  const rand = seededRandom(20260413);
  const result: BubbleSpec[] = [];
  let id = 0;

  // Burst 1: Intro floating orbs (frames 0..110) — mirrors Typography Konten.mp4 opening
  for (let i = 0; i < 24; i++) {
    result.push({
      id: id++,
      startFrame: Math.floor(rand() * 34),
      duration: 62 + Math.floor(rand() * 48),
      startX: 16 + rand() * 68,
      startY: 52 + rand() * 48,
      riseY: 42 + rand() * 38,
      driftX: 12 + rand() * 26,
      driftPhase: rand() * Math.PI * 2,
      size: 16 + rand() * 38,
      opacityPeak: 0.45 + rand() * 0.4,
    });
  }

  // Burst 2: Mid-song subtle ambient floaters (frames 200..680)
  for (let i = 0; i < 18; i++) {
    result.push({
      id: id++,
      startFrame: 200 + Math.floor(rand() * 450),
      duration: 90 + Math.floor(rand() * 60),
      startX: 10 + rand() * 80,
      startY: 75 + rand() * 35,
      riseY: 55 + rand() * 35,
      driftX: 16 + rand() * 24,
      driftPhase: rand() * Math.PI * 2,
      size: 14 + rand() * 28,
      opacityPeak: 0.28 + rand() * 0.26,
    });
  }

  // Burst 3: Chorus peak + Zoom-out finale burst (frames 745..900)
  for (let i = 0; i < 32; i++) {
    result.push({
      id: id++,
      startFrame: 745 + Math.floor(rand() * 75),
      duration: 85 + Math.floor(rand() * 65),
      startX: 8 + rand() * 84,
      startY: 45 + rand() * 65,
      riseY: 45 + rand() * 42,
      driftX: 14 + rand() * 30,
      driftPhase: rand() * Math.PI * 2,
      size: 18 + rand() * 42,
      opacityPeak: 0.48 + rand() * 0.38,
    });
  }

  return result;
}

const BUBBLES = generateBubbles();

export const FloatingBubbles: React.FC<{
  readonly theme: EditorTheme;
}> = ({ theme }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {BUBBLES.map((b) => {
        const localFrame = frame - b.startFrame;
        if (localFrame < 0 || localFrame > b.duration) {
          return null;
        }
        const progress = localFrame / b.duration;
        const opacity = interpolate(
          progress,
          [0, 0.16, 0.72, 1],
          [0, b.opacityPeak, b.opacityPeak * 0.85, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        const yPercent = b.startY - progress * b.riseY;
        const xOffset = Math.sin(progress * Math.PI * 2.2 + b.driftPhase) * b.driftX;
        const scale = interpolate(
          progress,
          [0, 0.18, 0.85, 1],
          [0.45, 1, 1.06, 0.75],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

        return (
          <div
            key={b.id}
            style={{
              position: "absolute",
              left: `${b.startX}%`,
              top: `${yPercent}%`,
              width: b.size,
              height: b.size,
              borderRadius: "50%",
              opacity,
              translate: `${xOffset.toFixed(1)}px 0px`,
              scale: `${scale.toFixed(3)}`,
              background: `radial-gradient(circle at 32% 28%, ${theme.bubbleSpecular} 0%, ${theme.bubbleCore} 38%, rgba(255,255,255,0.03) 76%, ${theme.bubbleRim} 100%)`,
              border: `1.2px solid ${theme.bubbleRim}`,
              boxShadow: `inset 0 -3px 8px ${theme.bubbleCore}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
