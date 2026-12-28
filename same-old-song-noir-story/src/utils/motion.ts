import { Easing, interpolate } from "remotion";
import { AUDIO_ENVELOPE, AUDIO_FRAMES } from "../data/audioEnvelope";

/**
 * XO Trilogy Noir Editorial Palette (The Weeknd - Same Old Song)
 * 3 Core Colors: Deep Obsidian Ink, Midnight Silver-Slate, Warm Champagne Gold
 * Deliberate Accent: Velvet Crimson (#D7263D) for chorus drop & emotional tension
 */
export const NOIR = {
  bgDeep: "#07080B",
  obsidian: "#0D0F14",
  slateMid: "#1B212E",
  silverSoft: "#D6DCE6",
  silverDim: "#8B95A5",
  champagne: "#E8C98F",
  champagneBright: "#F7E4BA",
  crimson: "#D7263D",
  crimsonSoft: "#F25C71",
  rainBlue: "#93B7D8",
  white: "#F8F9FB",
} as const;

export const EASE = {
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
  gentle: Easing.bezier(0.37, 0, 0.63, 1),
  snappy: Easing.bezier(0.16, 1, 0.3, 1),
  dissolve: Easing.bezier(0.45, 0, 0.55, 1),
} as const;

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

export function cinematicFade(
  globalSec: number,
  enterSec: number,
  exitSec: number,
  fadeDur = 0.45
): number {
  const fIn = interpolate(globalSec, [enterSec, enterSec + fadeDur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const fOut = interpolate(globalSec, [exitSec - fadeDur, exitSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  return Math.min(fIn, fOut);
}
