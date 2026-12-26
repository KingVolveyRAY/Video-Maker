import { Easing, interpolate } from "remotion";

/**
 * Distinct emotional palette for For Revenge - Untuk Siapa?:
 * Candlelight amber flame, deep ash-slate midnight, blooming crimson-coral rose,
 * cool moonlit cyan tears, and gentle sage-olive warmth for "Dia".
 */
export const US_PALETTE = {
  outline: "#181322",
  skin: "#FFF7F1",
  skinShade: "#EED6CE",
  blush: "#F290A2",
  tear: "#86E5FA",
  tearHighlight: "#E8FCFF",

  // Protagonist Damar (charcoal-slate jacket, warm ivory tee, deep espresso hair)
  damarHair: "#272133",
  damarHairShine: "#4E4366",
  damarJacket: "#353E59",
  damarJacketDark: "#242B40",
  damarShirt: "#F7EFE6",
  damarPants: "#202436",

  // Kirana (ivory knit dress, warm rose-coral shawl, blooming rose hair blossom)
  kiranaHair: "#4A2B36",
  kiranaHairShine: "#774759",
  kiranaDress: "#FFF2E4",
  kiranaShawl: "#E26C7D",
  kiranaShawlDark: "#B84C5E",

  // Dia (gentle sage-olive coat, warm chestnut hair, golden lantern)
  diaHair: "#3D322E",
  diaCoat: "#54766B",
  diaCoatDark: "#3B574E",
  diaScarf: "#F2D194",

  // Symbolic Accents
  flameCore: "#FFF8D4",
  flameGold: "#FFB84D",
  flameOrange: "#F07A3E",
  rose: "#E94E6B",
  roseBright: "#FF7D96",
  roseDeep: "#A12644",
  leaf: "#4C8C71",
  cream: "#FFF4E4",
  midnight: "#0E111E",
  slateMid: "#1E243B",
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
  periodSec = 3.3,
  amplitude = 0.017,
  phase = 0
): number => 1 + Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitude;

export const swayDeg = (
  globalSec: number,
  periodSec = 4.5,
  amplitudeDeg = 1.4,
  phase = 0
): number => Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitudeDeg;

export const blinkScaleY = (
  globalSec: number,
  periodSec = 3.9,
  offsetSec = 0.85
): number => {
  const cycle = (((globalSec + offsetSec) % periodSec) + periodSec) % periodSec;
  const dur = 0.16;
  if (cycle < dur) {
    return 1 - Math.sin((cycle / dur) * Math.PI) * 0.92;
  }
  return 1;
};

/** 79.5 BPM (half-time of 159 BPM) pulse synced to For Revenge - Untuk Siapa? */
export const rockPulse = (globalSec: number, offsetSec = 0): number => {
  const period = 60 / 79.5;
  const phase = (((globalSec + offsetSec) % period) + period) % period;
  return Math.exp(-(phase / period) * 4.4);
};
