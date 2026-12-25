import { Easing, interpolate } from "remotion";

export const WINTER = {
  outline: "#1E1428",
  skin: "#FFF7F2",
  blush: "#F494A3",
  tear: "#7CE6F7",
  gold: "#FFD166",
  goldDeep: "#E09F3E",
  crimson: "#C94058",
  crimsonDark: "#962B41",
  crimsonBright: "#FF6B85",
  pine: "#2F6B54",
  pineDark: "#1E4A3A",
  pineBright: "#4B9474",
  cream: "#FFF1DC",
  snow: "#F4F9FF",
  ice: "#BCE6FF",
  midnight: "#12192E",
  noelHair: "#4A312C",
  goldenHair: "#EAB84B",
  goldenCoat: "#C99238",
};

export const EASE = {
  standard: Easing.bezier(0.2, 0, 0, 1),
  decelerate: Easing.bezier(0, 0, 0, 1),
  accelerate: Easing.bezier(0.3, 0, 1, 1),
  dreamy: Easing.inOut(Easing.sin),
  smooth: Easing.inOut(Easing.cubic),
  bouncy: Easing.out(Easing.back(1.5)),
};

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

export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const breatheY = (
  frame: number,
  fps: number,
  periodSec = 3.0,
  amplitude = 0.022,
  phase = 0
): number => 1 + Math.sin((frame / fps / periodSec) * Math.PI * 2 + phase) * amplitude;

export const swayDeg = (
  frame: number,
  fps: number,
  periodSec = 4.0,
  amplitudeDeg = 1.8,
  phase = 0
): number => Math.sin((frame / fps / periodSec) * Math.PI * 2 + phase) * amplitudeDeg;

export const blinkScaleY = (
  frame: number,
  fps: number,
  periodSec = 3.5,
  offsetSec = 0.8
): number => {
  const cycle = (frame / fps + offsetSec) % periodSec;
  const dur = 0.15;
  if (cycle < dur) {
    const u = cycle / dur;
    const dip = u < 0.5 ? u * 2 : (1 - u) * 2;
    return 1 - dip * 0.92;
  }
  return 1;
};

/** 112 BPM pulse synced to Merry Christmas, Please Don't Call */
export const beatWave = (frame: number, fps: number, offset = 0): number => {
  const period = 60 / 112;
  const phase = ((frame / fps + offset) % period) / period;
  return Math.exp(-phase * 5.0);
};
