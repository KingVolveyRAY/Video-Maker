import { Easing, interpolate } from "remotion";

/**
 * Cohesive emotional color system tailored exclusively for Last Child - Duka:
 * Deep velvet plum-indigo night, wounded rose-crimson, luminous cyan tears,
 * warm memory amber, and kintsugi starlight gold.
 */
export const DUKA = {
  outline: "#1B1128",
  skin: "#FFF6F0",
  skinShade: "#EED5CD",
  blush: "#F38FA3",
  tear: "#7BE6FA",
  tearHighlight: "#E4FBFF",

  // Protagonist Arka (midnight slate-navy coat, cream knit, crimson wrist ribbon)
  arkaHair: "#282242",
  arkaHairShine: "#544A7A",
  arkaCoat: "#3C4C74",
  arkaCoatDark: "#2B3759",
  arkaShirt: "#FFF3E4",
  arkaPants: "#262840",
  arkaRibbon: "#E55472",

  // Beloved Memory Nadia (warm dusk-amber dress, chestnut-plum hair, star clip)
  nadiaHair: "#4E2F44",
  nadiaHairShine: "#7B4F6B",
  nadiaDress: "#D98A6C",
  nadiaDressDark: "#B56A50",
  nadiaCardigan: "#F3C794",

  // Signature Emotional Accents
  crimson: "#F25A7A",
  crimsonDeep: "#A62B4D",
  crimsonGlow: "#FF85A1",
  gold: "#FFD26E",
  goldDeep: "#DE9A3C",
  cream: "#FFF3E0",
  wingLight: "#FFF9F0",
  wingShade: "#D6D9EE",
  nightDeep: "#120F24",
  nightMid: "#241E46",
  nightViolet: "#3E2E63",
};

export const EASE = {
  standard: Easing.bezier(0.22, 0.0, 0.14, 1.0),
  decelerate: Easing.bezier(0.0, 0.0, 0.2, 1.0),
  accelerate: Easing.bezier(0.4, 0.0, 1.0, 1.0),
  dreamy: Easing.inOut(Easing.sin),
  smooth: Easing.inOut(Easing.cubic),
  gentleOut: Easing.out(Easing.cubic),
};

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Smooth C1 Hermite step between edge0 and edge1 */
export const smoothStep = (x: number, edge0: number, edge1: number): number => {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/** Continuous eased progress over a time range in seconds (global or local) */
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

/** Deterministic pseudo-random in [0, 1) */
export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Smooth continuous breathing driven by global seconds (never resets across scenes) */
export const breatheY = (
  globalSec: number,
  periodSec = 3.2,
  amplitude = 0.018,
  phase = 0
): number => 1 + Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitude;

/** Smooth continuous gentle body sway driven by global seconds */
export const swayDeg = (
  globalSec: number,
  periodSec = 4.5,
  amplitudeDeg = 1.5,
  phase = 0
): number => Math.sin((globalSec / periodSec) * Math.PI * 2 + phase) * amplitudeDeg;

/** Natural smooth blink curve driven by global seconds */
export const blinkScaleY = (
  globalSec: number,
  periodSec = 3.8,
  offsetSec = 0.9
): number => {
  const cycle = ((globalSec + offsetSec) % periodSec + periodSec) % periodSec;
  const dur = 0.16;
  if (cycle < dur) {
    const u = cycle / dur;
    const dip = Math.sin(u * Math.PI);
    return 1 - dip * 0.92;
  }
  return 1;
};

/** 68.5 BPM musical heartbeat wave synced to Last Child - Duka (beat = 0.876s) */
export const beatWave = (globalSec: number, offsetSec = 0): number => {
  const period = 60 / 68.5;
  const phase = (((globalSec + offsetSec) % period) + period) % period;
  const u = phase / period;
  return Math.exp(-u * 4.2);
};
