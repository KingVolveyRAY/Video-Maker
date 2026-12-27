import { Easing, interpolate } from "remotion";
import { AUDIO_FPS, BANDS_12, BASS_ENV, MID_ENV, RMS_ENV } from "../data/audioEnvelope";

/**
 * Midnight Flame Editorial & Interactive 3AM Phone POV Palette
 * Strict 3-color + neutral identity: Obsidian Noir, Molten Crimson, Incandescent Gold, Editorial Ivory.
 */
export const FLAME = {
  obsidian: "#070607",
  charcoal: "#130E10",
  surface: "#1B1417",
  surfaceLight: "#271C20",
  border: "rgba(255, 224, 194, 0.14)",
  borderHot: "rgba(232, 40, 59, 0.55)",
  crimson: "#E8283B",
  crimsonDeep: "#8E1022",
  ember: "#FF5E2B",
  gold: "#FFB038",
  goldHot: "#FFE8B8",
  ivory: "#F6F2EB",
  muted: "#B4A6A0",
  greenFlag: "#22C55E",
  greenBg: "#0D2418",
  daylightCard: "#F3EFE8",
  daylightInk: "#171413",
};

export const EASE = {
  smooth: Easing.bezier(0.42, 0, 0.58, 1),
  snappy: Easing.bezier(0.16, 1, 0.3, 1),
  editorial: Easing.bezier(0.22, 1, 0.36, 1),
  punch: Easing.bezier(0.12, 0.9, 0.2, 1),
  inOutExpo: Easing.bezier(0.76, 0, 0.24, 1),
};

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const mix = (a: number, b: number, t: number): number => a + (b - a) * clamp01(t);

export const secProg = (
  sec: number,
  startSec: number,
  endSec: number,
  easing: (t: number) => number = EASE.editorial
): number => {
  if (endSec <= startSec) return sec >= startSec ? 1 : 0;
  return interpolate(sec, [startSec, endSec], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

/** Deterministic pseudo-random in [0, 1) */
export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

/** Exact 120 BPM quarter-note pulse [0..1] peaking sharply on each 0.5s beat */
export const beatPulse120 = (globalSec: number, phaseOffset = 0): number => {
  const frac = ((globalSec * 2.0 + phaseOffset) % 1 + 1) % 1;
  return Math.pow(Math.max(0, 1 - frac * 2.2), 2.0);
};

export interface AudioFrameData {
  bass: number;
  mid: number;
  rms: number;
  bands: number[];
}

/** Smoothly reads real extracted 30 FPS FFT & RMS audio data at any globalSec */
export const getAudioAt = (globalSec: number): AudioFrameData => {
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
