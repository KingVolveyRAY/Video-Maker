import { Easing, interpolate } from "remotion";
import { AUDIO_FPS, BANDS_12, BASS_ENV, MID_ENV, RMS_ENV } from "../data/audioEnvelope";

/**
 * 90s Golden-Hour Lofi R&B Anime Palette (Sunset Peach / Velvet Plum / Warm Cream / Terracotta Gold)
 * Distinct warm dreamlike identity contrasting prior dark-navy & obsidian-crimson projects.
 */
export const SNOOZE = {
  plumDeep: "#1B1124",
  plumMid: "#331D40",
  plumWarm: "#532B52",
  terracotta: "#C85A4A",
  peach: "#F29B7B",
  peachSoft: "#FFD2B8",
  gold: "#F9C76B",
  goldGlow: "#FFF0C8",
  cream: "#FDF5EC",
  lavender: "#C9B1E8",
  ink: "#1E1122",
  rose: "#E86A82",
  mintOk: "#4ADE80",
};

export const EASE = {
  silky: Easing.bezier(0.38, 0, 0.22, 1),
  smooth: Easing.bezier(0.42, 0, 0.58, 1),
  gentleOut: Easing.bezier(0.18, 0.9, 0.25, 1),
  snappy: Easing.bezier(0.16, 1, 0.3, 1),
  dreamy: Easing.bezier(0.25, 0.1, 0.25, 1),
};

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const mix = (a: number, b: number, t: number): number => a + (b - a) * clamp01(t);

export const secProg = (
  sec: number,
  startSec: number,
  endSec: number,
  easing: (t: number) => number = EASE.silky
): number => {
  if (endSec <= startSec) return sec >= startSec ? 1 : 0;
  return interpolate(sec, [startSec, endSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

/** Lush R&B 71.8 BPM soft groove pulse [0..1] */
export const groovePulse = (globalSec: number): number => {
  const frac = ((globalSec * (71.8 / 60)) % 1 + 1) % 1;
  return Math.pow(Math.max(0, 1 - frac * 1.9), 2.2);
};

export interface AudioFrame60 {
  bass: number;
  mid: number;
  rms: number;
  bands: number[];
}

export const getAudio60 = (globalSec: number): AudioFrame60 => {
  const maxIdx = BASS_ENV.length - 1;
  const f = Math.max(0, Math.min(maxIdx, globalSec * AUDIO_FPS));
  const i0 = Math.floor(f);
  const i1 = Math.min(maxIdx, i0 + 1);
  const t = f - i0;

  const bass = BASS_ENV[i0] * (1 - t) + BASS_ENV[i1] * t;
  const mid = MID_ENV[i0] * (1 - t) + MID_ENV[i1] * t;
  const rms = RMS_ENV[i0] * (1 - t) + RMS_ENV[i1] * t;
  const b0 = BANDS_12[i0];
  const b1 = BANDS_12[i1];
  const bands = b0.map((v, k) => (v * (1 - t) + b1[k] * t) / 99);

  return { bass, mid, rms, bands };
};
