import { Easing, interpolate } from "remotion";
import { AUDIO_ENVELOPE, AUDIO_FRAMES } from "../data/audioEnvelope";

/**
 * 80s Indonesian Retro School Storybook Palette ("Putih Abu-Abu 1987")
 * Core 3 colors: Chalkboard Slate Green, Lined Notebook Cream, Warm Afternoon Ochre
 * Deliberate Accent: Semut Merah / OSIS Crimson + Chalk Butter Yellow
 */
export const SCHOOL = {
  // Chalkboard Slate Green family
  boardDeep: "#18332C",
  boardMid: "#22473D",
  boardLight: "#2F5E51",
  boardFrame: "#8C5A34",
  boardFrameDark: "#633E22",

  // Lined Notebook Paper family
  paperCream: "#FAF3E0",
  paperWarm: "#F2E6C8",
  paperLineBlue: "#B9D3E6",
  paperMarginRed: "#D96A68",

  // Warm Afternoon School Corridor Ochre
  corridorSun: "#F6D49B",
  corridorWall: "#EFE3C6",
  corridorOchre: "#E39B56",
  corridorShadow: "#B67342",

  // Putih Abu-Abu Uniform Neutrals
  shirtWhite: "#FBFBF8",
  uniformGrey: "#7D8FA3",
  uniformGreyDark: "#5B6D82",
  ink: "#231D1A",
  inkSoft: "#4A3F38",

  // Deliberate Accents
  antCrimson: "#D63D36",
  antCrimsonDeep: "#9E2520",
  chalkYellow: "#F7D060",
  chalkSoft: "#FFF4CE",
  chalkPink: "#F2A1A1",
  leafGreen: "#527B58",
  skyDay: "#CAE4F2",
  skySunset: "#F7B977",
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

/** Smooth 73.83 BPM nostalgic pop-ballad sway (returns -1..1) */
export function retroSway(globalSec: number, mult = 1, phase = 0): number {
  const bpm = 73.83;
  return Math.sin((globalSec * (bpm / 60) * Math.PI * 2) * mult + phase);
}

/** Clamped smooth 0..1 progress between two timestamps in seconds */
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

/** Smooth enter opacity + gentle upward rise for cards/props */
export function cardReveal(globalSec: number, enterSec: number, durSec = 0.55) {
  const p = progressSec(globalSec, enterSec, enterSec + durSec, EASE.smooth);
  return {
    opacity: p,
    y: interpolate(p, [0, 1], [18, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    scale: interpolate(p, [0, 1], [0.95, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  };
}
