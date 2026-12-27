import { Easing, interpolate } from "remotion";

/**
 * Romantic Golden-Hour Indie City Palette for Nadhif Basalamah - Kota Ini Tak Sama Tanpamu:
 * Warm apricot sunset, periwinkle twilight sky, blush rose romance, mint Vespa & cozy cream.
 */
export const KOTA = {
  outline: "#221830",
  skin: "#FFF6EF",
  skinShade: "#F0D5C8",
  blush: "#F799A8",

  // Aldi (cream knit cardigan, sky-blue collar, warm espresso hair)
  aldiHair: "#332638",
  aldiHairShine: "#634C6B",
  aldiCardigan: "#F4E6D2",
  aldiCardiganDark: "#DEC7AA",
  aldiShirt: "#7EB2D9",
  aldiPants: "#39445E",

  // Lara (apricot-blush sundress, butter-yellow ribbon beret, chestnut wavy hair)
  laraHair: "#4E303D",
  laraHairShine: "#7F5266",
  laraDress: "#F28D95",
  laraDressDark: "#D66C78",
  laraBeret: "#FFE08C",

  // City & Sunset Accents
  gold: "#FFD670",
  apricot: "#F6A175",
  rose: "#F2798F",
  mint: "#6BC2B8",
  mintDark: "#4B9990",
  cream: "#FFF6E8",
  twilightDeep: "#1B1B3A",
  twilightMid: "#3E3466",
  sunsetMauve: "#8A5478",
};

export const EASE = {
  standard: Easing.bezier(0.22, 0.0, 0.14, 1.0),
  gentleOut: Easing.out(Easing.cubic),
  accelerate: Easing.in(Easing.cubic),
  dreamy: Easing.inOut(Easing.sin),
  smooth: Easing.inOut(Easing.cubic),
};

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

export const secProg = (
  sec: number,
  startSec: number,
  endSec: number,
  easing: (t: number) => number = EASE.smooth
): number =>
  interpolate(sec, [startSec, endSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const breatheY = (
  globalSec: number,
  periodSec = 3.1,
  amplitude = 0.018,
  phase = 0
): number => 1 + Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitude;

export const swayDeg = (
  globalSec: number,
  periodSec = 4.0,
  amplitudeDeg = 1.6,
  phase = 0
): number => Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitudeDeg;

export const blinkScaleY = (
  globalSec: number,
  periodSec = 3.7,
  offsetSec = 0.8
): number => {
  const cycle = (((globalSec + offsetSec) % periodSec) + periodSec) % periodSec;
  const dur = 0.15;
  if (cycle < dur) {
    return 1 - Math.sin((cycle / dur) * Math.PI) * 0.92;
  }
  return 1;
};

/** 82.5 BPM sweet indie-pop sway pulse synced to Kota Ini Tak Sama Tanpamu */
export const indiePulse = (globalSec: number, offsetSec = 0): number => {
  const period = 60 / 82.5;
  const phase = (((globalSec + offsetSec) % period) + period) % period;
  return Math.exp(-(phase / period) * 3.8);
};
