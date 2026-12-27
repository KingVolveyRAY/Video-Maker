import { Easing, interpolate } from "remotion";

/**
 * Distinct Dutch-Winter & Javanese-Warmth Palette for Denny Caknan - Negoro Angin:
 * Delft-frost winter blue, camel winter coat, Dutch windmill wood & crimson tulip,
 * icy cyan tears, and warm amber Javanese nostalgia.
 */
export const ANGIN = {
  outline: "#171B2C",
  skin: "#FFF6EE",
  skinShade: "#EED5C8",
  blush: "#F2909E",
  tear: "#8AE8FF",
  tearHighlight: "#ECFDFF",

  // Bagas (camel winter trench coat, deep navy scarf, warm espresso hair)
  bagasHair: "#272334",
  bagasHairShine: "#4E4766",
  bagasCoat: "#C99664",
  bagasCoatDark: "#A37246",
  bagasScarf: "#29466E",
  bagasPants: "#222B3E",

  // Rara (ivory-burgundy European wool coat, soft chestnut wavy hair)
  raraHair: "#4A2E39",
  raraHairShine: "#774B5C",
  raraCoat: "#8E3A50",
  raraCoatDark: "#69283B",
  raraScarf: "#F6E7D4",

  // Symbolic Dutch-Winter Accents
  tulipRed: "#E64662",
  tulipBright: "#FF7890",
  tulipGold: "#FFC95C",
  tulipLeaf: "#3E7D63",
  gold: "#FFD26E",
  frost: "#D7F0FF",
  cream: "#FFF4E4",
  nightBlue: "#0E192E",
  canalBlue: "#1A2E4C",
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
  periodSec = 3.2,
  amplitude = 0.017,
  phase = 0
): number => 1 + Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitude;

export const swayDeg = (
  globalSec: number,
  periodSec = 4.3,
  amplitudeDeg = 1.5,
  phase = 0
): number => Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitudeDeg;

export const blinkScaleY = (
  globalSec: number,
  periodSec = 3.8,
  offsetSec = 0.8
): number => {
  const cycle = (((globalSec + offsetSec) % periodSec) + periodSec) % periodSec;
  const dur = 0.16;
  if (cycle < dur) {
    return 1 - Math.sin((cycle / dur) * Math.PI) * 0.92;
  }
  return 1;
};

/** 64.5 BPM / 129 BPM koplo-pop beat wave synced to Denny Caknan - Negoro Angin */
export const anginPulse = (globalSec: number, offsetSec = 0): number => {
  const period = 60 / 64.5;
  const phase = (((globalSec + offsetSec) % period) + period) % period;
  return Math.exp(-(phase / period) * 4.0);
};
