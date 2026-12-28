import { Easing, interpolate } from "remotion";
import { AUDIO_ENVELOPE, AUDIO_FRAMES } from "../data/audioEnvelope";

/**
 * Malibu Midnight-to-Dawn Dream-Pop Palette (LANY - Stuck)
 * 3 Core Colors: Pacific Midnight Indigo, Malibu Rose-Pink, Coastal Cyan
 * Accent: Warm Dawn Peach-Gold for sunrise & glowing heart tether
 */
export const STUCK = {
  nightDeep: "#070E24",
  indigoDark: "#0E1B3D",
  indigoMid: "#1B2E63",
  indigoSoft: "#2D458A",

  rose: "#F472B6",
  roseHot: "#FB7185",
  roseSoft: "#FBCFE8",

  cyan: "#38BDF8",
  cyanSoft: "#BAE6FD",
  mint: "#67E8F9",

  peach: "#FDBA74",
  gold: "#FBBF24",
  cream: "#F8FAFC",
  ink: "#090D1C",
} as const;

export const EASE = {
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
  gentle: Easing.bezier(0.37, 0, 0.63, 1),
  snappy: Easing.bezier(0.16, 1, 0.3, 1),
  dissolve: Easing.bezier(0.45, 0, 0.55, 1),
} as const;

export function mix(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export interface AudioSample60 {
  rms: number;
  bass: number;
  mid: number;
  bands: number[];
}

export function getAudio60(frame: number): AudioSample60 {
  const idx = Math.max(0, Math.min(AUDIO_FRAMES - 1, Math.round(frame)));
  const row = AUDIO_ENVELOPE[idx];
  return {
    rms: row[0] / 100,
    bass: row[1] / 100,
    mid: row[2] / 100,
    bands: [
      row[3] / 100,
      row[4] / 100,
      row[5] / 100,
      row[6] / 100,
      row[7] / 100,
      row[8] / 100,
      row[9] / 100,
      row[10] / 100,
      row[11] / 100,
      row[12] / 100,
      row[13] / 100,
      row[14] / 100,
    ],
  };
}

/** 89.10 BPM Dream-Pop Pulse (-1..1) */
export function dreamPulse(globalSec: number, mult = 1, phase = 0): number {
  const bpm = 89.1;
  return Math.sin(globalSec * (bpm / 60) * Math.PI * 2 * mult + phase);
}

export function progressSec(
  globalSec: number,
  startSec: number,
  endSec: number,
  easing: (t: number) => number = EASE.smooth
): number {
  if (endSec <= startSec) return globalSec >= startSec ? 1 : 0;
  return interpolate(globalSec, [startSec, endSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
}

export function cardReveal(globalSec: number, enterSec: number, durSec = 0.55) {
  const p = progressSec(globalSec, enterSec, enterSec + durSec, EASE.smooth);
  return {
    opacity: p,
    y: interpolate(p, [0, 1], [18, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    scale: interpolate(p, [0, 1], [0.94, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  };
}
