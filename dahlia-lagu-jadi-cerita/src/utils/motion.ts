import { Easing } from "remotion";
import { sampleFft } from "../data/fftData";

export const DAHLIA = {
  forestDeep: "#0B1D16",
  forestMid: "#133025",
  forestGlow: "#1F503C",
  sageSoft: "#A9C8B6",
  plumNight: "#1E0F28",
  plumMid: "#371A49",
  terracotta: "#C85A32",
  terracottaLight: "#E57A4B",
  crimson: "#D92B4B",
  crimsonHot: "#FF4D6D",
  crimsonDeep: "#8A152C",
  roseSoft: "#FF9EB0",
  marigold: "#F5A623",
  amberWarm: "#FFD166",
  cream: "#FDF5E6",
  creamMuted: "#E8DAC3",
  skinMain: "#F3CCA8",
  skinShadow: "#DCA982",
  skinLight: "#FBE0C6",
  ink: "#120D14",
} as const;

export const EASE = {
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
  gentle: Easing.bezier(0.37, 0, 0.63, 1),
  dissolve: Easing.bezier(0.45, 0, 0.55, 1),
  enter: Easing.bezier(0.16, 1, 0.3, 1),
} as const;

export interface AudioSample60 {
  bands: number[];
  bass: number;
  mid: number;
  treble: number;
  energy: number;
}

export function getAudio60(frame: number): AudioSample60 {
  const { bands, bass } = sampleFft(frame);
  const mid = (bands[3] + bands[4] + bands[5] + bands[6]) * 0.25;
  const treble = (bands[8] + bands[9] + bands[10] + bands[11]) * 0.25;
  const energy = Math.min(1, bass * 0.45 + mid * 0.38 + treble * 0.17);
  return { bands, bass, mid, treble, energy };
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function mix(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) {
    return x >= edge1 ? 1 : 0;
  }
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function sceneProgress(globalSec: number, startSec: number, endSec: number): number {
  return clamp01((globalSec - startSec) / Math.max(0.001, endSec - startSec));
}
