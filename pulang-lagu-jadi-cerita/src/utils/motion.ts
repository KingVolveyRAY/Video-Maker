import { Easing, interpolate } from "remotion";

/**
 * Distinct emotional palette for For Revenge - Pulang:
 * Deep ocean-forest storm indigo transitioning to guiding golden sunbeam amber,
 * moss-teal traveler parka, terracotta-honey warmth of Home, and peaceful dawn gold.
 */
export const PULANG = {
  outline: "#151926",
  skin: "#FFF6EE",
  skinShade: "#EED6C8",
  blush: "#F2949C",
  tear: "#86E5FA",
  tearHighlight: "#EAFCFF",

  // Protagonist Kai (moss-teal traveler parka, cream backpack, ochre scarf)
  kaiHair: "#232536",
  kaiHairShine: "#4A5270",
  kaiParka: "#38686A",
  kaiParkaDark: "#24474A",
  kaiBackpack: "#D9B382",
  kaiScarf: "#E68A5C",
  kaiPants: "#242D3E",

  // Home Welcoming Figure (warm cream cardigan & soft terracotta shawl)
  homeHair: "#45333A",
  homeShawl: "#D47A63",
  homeDress: "#FFF1DC",

  // Guiding Light & Home Warmth Accents
  beaconCore: "#FFFCE0",
  gold: "#FFD06B",
  amber: "#F59E42",
  terracotta: "#D96B52",
  skyTeal: "#6DC4C8",
  cream: "#FFF4E2",
  nightStorm: "#0C1624",
  forestDeep: "#142436",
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
  periodSec = 4.4,
  amplitudeDeg = 1.4,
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

/** 88.5 BPM rock pulse synced to For Revenge - Pulang */
export const pulangPulse = (globalSec: number, offsetSec = 0): number => {
  const period = 60 / 88.5;
  const phase = (((globalSec + offsetSec) % period) + period) % period;
  return Math.exp(-(phase / period) * 4.2);
};
