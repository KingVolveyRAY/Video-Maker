import { Easing, interpolate } from "remotion";
import { AUDIO_FPS, BANDS_12, BASS_ENV, MID_ENV, RMS_ENV } from "../data/audioEnvelope";

/**
 * Sunlit Botanical Storybook & Vintage Scrapbook Daylight Palette
 * First bright warm-daylight aesthetic in the studio: Warm Ivory Paper, Sage Eucalyptus,
 * Sunlit Honey Gold, Terracotta Rose, and Espresso Ink.
 */
export const AKAD = {
  paper: "#FAF4E8",
  paperWarm: "#F4E8D1",
  skyDay: "#DCEFD8",
  skyHoney: "#FCE6B8",
  skyRain: "#CBD7DF",
  sageLight: "#A6C5A2",
  sage: "#6F9471",
  olive: "#47664B",
  meadow: "#80A974",
  meadowDark: "#537A52",
  honey: "#E8A838",
  honeyBright: "#FFD466",
  terracotta: "#C8624B",
  rose: "#D97C7C",
  espresso: "#2B1E17",
  espressoSoft: "#594336",
  white: "#FFFDF9",
};

export const EASE = {
  silky: Easing.bezier(0.38, 0, 0.22, 1),
  smooth: Easing.bezier(0.42, 0, 0.58, 1),
  gentleOut: Easing.bezier(0.18, 0.9, 0.25, 1),
  snappy: Easing.bezier(0.16, 1, 0.3, 1),
  bounceSoft: Easing.bezier(0.2, 1.15, 0.32, 1),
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

/** Joyful 90.7 BPM folk bounce pulse [0..1] */
export const folkPulse = (globalSec: number): number => {
  const frac = ((globalSec * (90.67 / 60)) % 1 + 1) % 1;
  return Math.pow(Math.max(0, 1 - frac * 2.1), 2.0);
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
