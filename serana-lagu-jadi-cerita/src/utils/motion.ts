import { Easing, interpolate } from "remotion";

export const PALETTE = {
  outline: "#26162D",
  skin: "#FFF7F2",
  blush: "#F597A5",
  tear: "#6DE1F2",
  tearHighlight: "#E4FBFF",
  gold: "#FFD166",
  amber: "#FF9F43",
  cream: "#FFE9C4",
  rakaHair: "#2D253B",
  rakaSweater: "#5A88A5",
  rakaSweaterDark: "#456C85",
  rakaScarf: "#F2B84B",
  rakaScarfDark: "#D6972E",
  rakaPants: "#342E49",
  seraHair: "#3B2534",
  seraCardigan: "#D87A82",
  seraCardiganDark: "#B95D66",
  seraSkirt: "#F2DEC0",
  penggantiHair: "#302A40",
  penggantiJacket: "#6D8B74",
  penggantiJacketDark: "#536E59",
  heartBlue: "#7E8CE0",
  heartMagenta: "#E85D88",
  heartGold: "#FFD166",
};

export const EASE = {
  standard: Easing.bezier(0.2, 0, 0, 1),
  decelerate: Easing.bezier(0, 0, 0, 1),
  accelerate: Easing.bezier(0.3, 0, 1, 1),
  dreamy: Easing.inOut(Easing.sin),
  bouncy: Easing.out(Easing.back(1.6)),
  smooth: Easing.inOut(Easing.cubic),
};

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const prog = (
  frame: number,
  startFrame: number,
  endFrame: number,
  easing: (t: number) => number = EASE.standard
) =>
  interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Deterministic pseudo-random in [0, 1) */
export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Symmetric breathing scaleY around bottom-center pivot (svg-character-animator recipe)
 */
export const breatheY = (
  frame: number,
  fps: number,
  periodSec = 3.2,
  amplitude = 0.022,
  phase = 0
): number => {
  const t = (frame / fps / periodSec) * Math.PI * 2 + phase;
  return 1 + Math.sin(t) * amplitude;
};

/**
 * Gentle bottom-pivot sway angle in degrees
 */
export const swayDeg = (
  frame: number,
  fps: number,
  periodSec = 4.2,
  amplitudeDeg = 1.8,
  phase = 0
): number => {
  const t = (frame / fps / periodSec) * Math.PI * 2 + phase;
  return Math.sin(t) * amplitudeDeg;
};

/**
 * Realistic periodic eye blink multiplier: 1 = open, dips smoothly to 0.08 every `periodSec`
 */
export const blinkScaleY = (
  frame: number,
  fps: number,
  periodSec = 3.4,
  offsetSec = 0.9
): number => {
  const sec = frame / fps + offsetSec;
  const cycle = sec % periodSec;
  const blinkDur = 0.16;
  if (cycle < blinkDur) {
    const u = cycle / blinkDur;
    // Triangle close-open curve
    const dip = u < 0.5 ? u * 2 : (1 - u) * 2;
    return 1 - dip * 0.92;
  }
  return 1;
};

/**
 * Soft music-synced pulse (~78 BPM = 0.769s per beat)
 */
export const beatWave = (frame: number, fps: number, offset = 0): number => {
  const beatPeriod = 60 / 78;
  const phase = ((frame / fps + offset) % beatPeriod) / beatPeriod;
  return Math.exp(-phase * 5.2);
};
