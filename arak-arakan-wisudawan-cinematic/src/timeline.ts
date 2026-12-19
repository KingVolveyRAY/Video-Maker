import { Easing, interpolate } from "remotion";

export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1950; // 32.50 seconds @ 60 FPS

// Key structural audio landmarks measured directly from HEAVENLY JUMPSTYLE
export const TITLE_START_FRAME = 88; // 1.47s - first heavenly synth chord
export const TITLE_END_FRAME = 456; // 7.60s - dissolves into real "WELCOME WISUDAWAN" banner
export const PREDROP_START_FRAME = 766; // 12.77s - 4-beat pre-drop build kicks
export const DROP_FRAME = 896; // 14.933s - MASSIVE JUMPSTYLE BASS DROP
export const OUTRO_FRAME = 1754; // 29.233s - bass releases into ethereal synth exhale

// Exact 60 FPS kick peak frames measured via sub-bass onset detection (130 BPM)
export const KICK_FRAMES: readonly number[] = [
  766, 809, 838, 865,
  896, 923, 951, 979, 1006, 1034, 1062, 1090,
  1118, 1145, 1173, 1201, 1228, 1256, 1283, 1311,
  1339, 1366, 1394, 1422, 1450, 1477, 1505, 1533,
  1561, 1588, 1616, 1644, 1671, 1699, 1727, 1754,
];

// Major 4-beat downbeat impact frames (trigger anamorphic flare streak + strong pulse)
export const MAJOR_IMPACT_FRAMES: readonly number[] = [
  896, 1006, 1118, 1228, 1339, 1450, 1561, 1671, 1754,
];

// Exact 150ms silence breaths inside the drop for dramatic shutter-freeze flashes
export const SILENCE_GAP_1 = { start: 994, end: 1006 } as const;
export const SILENCE_GAP_2 = { start: 1438, end: 1450 } as const;

export type GradePreset =
  | "prologue-crimson"
  | "flare-inferno"
  | "corridor-noir"
  | "golden-exhale";

export type CameraMotion =
  | "push-in"
  | "pull-out"
  | "drift-left"
  | "drift-right"
  | "punch-settle";

export type PortraitShot = {
  readonly id: string;
  readonly kind: "portrait";
  readonly from: number;
  readonly durationInFrames: number;
  readonly src: string;
  readonly trimBeforeSeconds: number;
  readonly playbackRate: number;
  readonly grade: GradePreset;
  readonly motion: CameraMotion;
  readonly impactCut: boolean;
  readonly flashColor?: "crimson" | "white-gold" | "none";
};

export type ScopeShot = {
  readonly id: string;
  readonly kind: "scope";
  readonly from: number;
  readonly durationInFrames: number;
  readonly src: string;
  readonly trimBeforeSeconds: number;
  readonly playbackRate: number;
  readonly grade: GradePreset;
  readonly impactCut: boolean;
  readonly flashColor?: "crimson" | "white-gold" | "none";
};

export type DualShot = {
  readonly id: string;
  readonly kind: "dual";
  readonly from: number;
  readonly durationInFrames: number;
  readonly top: {
    readonly src: string;
    readonly trimBeforeSeconds: number;
    readonly playbackRate: number;
  };
  readonly bottom: {
    readonly src: string;
    readonly trimBeforeSeconds: number;
    readonly playbackRate: number;
  };
  readonly grade: GradePreset;
  readonly flashColor?: "crimson" | "white-gold" | "none";
};

export type TriptychShot = {
  readonly id: string;
  readonly kind: "triptych";
  readonly from: number;
  readonly durationInFrames: number;
  readonly panels: readonly [
    { readonly src: string; readonly trimBeforeSeconds: number; readonly playbackRate: number },
    { readonly src: string; readonly trimBeforeSeconds: number; readonly playbackRate: number },
    { readonly src: string; readonly trimBeforeSeconds: number; readonly playbackRate: number },
  ];
  readonly grade: GradePreset;
  readonly flashColor?: "crimson" | "white-gold" | "none";
};

export type TimelineShot = PortraitShot | ScopeShot | DualShot | TriptychShot;

export const TIMELINE_SHOTS: readonly TimelineShot[] = [
  // =========================================================================
  // ACT I — ETHEREAL ANAMORPHIC PROLOGUE (0.00s - 12.77s, frames 0 - 766)
  // =========================================================================
  {
    id: "act1-arms-silhouette",
    kind: "portrait",
    from: 0,
    durationInFrames: 202, // 0.00s - 3.37s
    src: "clips/p_v11_arms.mp4",
    trimBeforeSeconds: 0.0,
    playbackRate: 0.62,
    grade: "prologue-crimson",
    motion: "push-in",
    impactCut: false,
    flashColor: "none",
  },
  {
    id: "act1-flag-march",
    kind: "portrait",
    from: 202,
    durationInFrames: 212, // 3.37s - 6.90s
    src: "clips/p_v12_flag.mp4",
    trimBeforeSeconds: 0.2,
    playbackRate: 0.72,
    grade: "prologue-crimson",
    motion: "drift-right",
    impactCut: false,
    flashColor: "none",
  },
  {
    id: "act1-welcome-banner-handoff",
    kind: "portrait",
    from: 414,
    durationInFrames: 226, // 6.90s - 10.67s (title dissolves -> real "WELCOME WISUDAWAN" banner!)
    src: "clips/p_v12_banner.mp4",
    trimBeforeSeconds: 0.1,
    playbackRate: 0.78,
    grade: "prologue-crimson",
    motion: "push-in",
    impactCut: false,
    flashColor: "none",
  },
  {
    id: "act1-corridor-anamorphic-scope",
    kind: "scope",
    from: 640,
    durationInFrames: 126, // 10.67s - 12.77s (wide rotated corridor of flares & students!)
    src: "clips/w_v12_corridor.mp4",
    trimBeforeSeconds: 0.2,
    playbackRate: 0.85,
    grade: "corridor-noir",
    impactCut: true,
    flashColor: "crimson",
  },

  // =========================================================================
  // PRE-DROP TENSION ESCALATION (12.77s - 14.93s, frames 766 - 896)
  // 4 rapid rhythmic hits climbing into a blinding flare flash!
  // =========================================================================
  {
    id: "predrop-1-crowd-arms",
    kind: "portrait",
    from: 766,
    durationInFrames: 43, // 12.77s - 13.48s
    src: "clips/p_v09_crowd1.mp4",
    trimBeforeSeconds: 0.3,
    playbackRate: 1.05,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "predrop-2-flare-sky",
    kind: "portrait",
    from: 809,
    durationInFrames: 29, // 13.48s - 13.97s
    src: "clips/p_v11_flare1.mp4",
    trimBeforeSeconds: 0.2,
    playbackRate: 1.15,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "predrop-3-banner-wide",
    kind: "scope",
    from: 838,
    durationInFrames: 27, // 13.97s - 14.42s
    src: "clips/w_v12_banner.mp4",
    trimBeforeSeconds: 0.3,
    playbackRate: 1.0,
    grade: "corridor-noir",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "predrop-4-blinding-flare",
    kind: "scope",
    from: 865,
    durationInFrames: 31, // 14.42s - 14.93s (hits blinding white-hot flare right before drop!)
    src: "clips/w_v10_flash.mp4",
    trimBeforeSeconds: 0.7,
    playbackRate: 1.15,
    grade: "flare-inferno",
    impactCut: true,
    flashColor: "white-gold",
  },

  // =========================================================================
  // ACT II — HEAVENLY JUMPSTYLE DROP (14.93s - 29.23s, frames 896 - 1754)
  // Full-bleed IMAX Vertical + Anamorphic Split-Screen Triptychs + Silence Flashes
  // =========================================================================
  {
    id: "drop-01-towering-flame",
    kind: "portrait",
    from: 896,
    durationInFrames: 55, // Beats 0-2 (DROP EXPLOSION!)
    src: "clips/p_v11_flare1.mp4",
    trimBeforeSeconds: 2.0,
    playbackRate: 1.1,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "white-gold",
  },
  {
    id: "drop-02-flag-mosh",
    kind: "portrait",
    from: 951,
    durationInFrames: 55, // Beats 2-4 (ends with silence-gap 1 freeze-flash!)
    src: "clips/p_v09_flag.mp4",
    trimBeforeSeconds: 0.4,
    playbackRate: 1.15,
    grade: "flare-inferno",
    motion: "push-in",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "drop-03-triptych-inferno",
    kind: "triptych",
    from: 1006,
    durationInFrames: 56, // Beats 4-6 (SLAMS IN after Silence Gap 1!)
    panels: [
      { src: "clips/w_v11_arms_wide.mp4", trimBeforeSeconds: 0.4, playbackRate: 1.15 },
      { src: "clips/w_v12_corridor.mp4", trimBeforeSeconds: 2.2, playbackRate: 1.15 },
      { src: "clips/w_v10_smoke.mp4", trimBeforeSeconds: 0.8, playbackRate: 1.15 },
    ],
    grade: "corridor-noir",
    flashColor: "white-gold",
  },
  {
    id: "drop-04-crowd-bounce",
    kind: "portrait",
    from: 1062,
    durationInFrames: 56, // Beats 6-8
    src: "clips/p_v09_flag.mp4",
    trimBeforeSeconds: 4.0,
    playbackRate: 1.2,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "drop-05-crimson-smoke-wall",
    kind: "portrait",
    from: 1118,
    durationInFrames: 55, // Beats 8-10
    src: "clips/p_v11_smoke.mp4",
    trimBeforeSeconds: 0.5,
    playbackRate: 1.05,
    grade: "flare-inferno",
    motion: "pull-out",
    impactCut: true,
    flashColor: "white-gold",
  },
  {
    id: "drop-06-dual-anamorphic-stack",
    kind: "dual",
    from: 1173,
    durationInFrames: 55, // Beats 10-12 (2-panel symmetric wide cinema stack!)
    top: { src: "clips/w_v11_flare_wide.mp4", trimBeforeSeconds: 0.4, playbackRate: 1.15 },
    bottom: { src: "clips/w_v12_corridor.mp4", trimBeforeSeconds: 4.6, playbackRate: 1.15 },
    grade: "corridor-noir",
    flashColor: "crimson",
  },
  {
    id: "drop-07-jumpstyle-crowd",
    kind: "portrait",
    from: 1228,
    durationInFrames: 55, // Beats 12-14
    src: "clips/p_v09_jump.mp4",
    trimBeforeSeconds: 0.3,
    playbackRate: 1.18,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "white-gold",
  },
  {
    id: "drop-08-torch-and-flag",
    kind: "portrait",
    from: 1283,
    durationInFrames: 56, // Beats 14-16
    src: "clips/p_v11_flare1.mp4",
    trimBeforeSeconds: 3.8,
    playbackRate: 1.05,
    grade: "flare-inferno",
    motion: "push-in",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "drop-09-banner-silhouettes-peak",
    kind: "portrait",
    from: 1339,
    durationInFrames: 55, // Beats 16-18 (2nd half surge!)
    src: "clips/p_v12_banner.mp4",
    trimBeforeSeconds: 1.8,
    playbackRate: 1.15,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "white-gold",
  },
  {
    id: "drop-10-golden-crowd-chant",
    kind: "portrait",
    from: 1394,
    durationInFrames: 56, // Beats 18-20 (ends with silence-gap 2 shutter snap!)
    src: "clips/p_v09_jump.mp4",
    trimBeforeSeconds: 3.4,
    playbackRate: 1.15,
    grade: "flare-inferno",
    motion: "drift-left",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "drop-11-triptych-climax",
    kind: "triptych",
    from: 1450,
    durationInFrames: 55, // Beats 20-22 (SLAMS IN after Silence Gap 2!)
    panels: [
      { src: "clips/w_v12_flags_wide.mp4", trimBeforeSeconds: 0.3, playbackRate: 1.15 },
      { src: "clips/w_v11_flare_wide.mp4", trimBeforeSeconds: 2.2, playbackRate: 1.15 },
      { src: "clips/w_v10_smoke.mp4", trimBeforeSeconds: 4.5, playbackRate: 1.15 },
    ],
    grade: "corridor-noir",
    flashColor: "white-gold",
  },
  {
    id: "drop-12-apocalyptic-mist",
    kind: "portrait",
    from: 1505,
    durationInFrames: 56, // Beats 22-24
    src: "clips/p_v11_smoke.mp4",
    trimBeforeSeconds: 3.4,
    playbackRate: 1.05,
    grade: "flare-inferno",
    motion: "push-in",
    impactCut: true,
    flashColor: "crimson",
  },
  // RAPID-FIRE 1-BEAT VELOCITY FINALE (Beats 24-28)
  {
    id: "drop-13a-fast-flag",
    kind: "portrait",
    from: 1561,
    durationInFrames: 27, // Beat 24
    src: "clips/p_v09_flag.mp4",
    trimBeforeSeconds: 1.9,
    playbackRate: 1.25,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "white-gold",
  },
  {
    id: "drop-13b-fast-sweep",
    kind: "portrait",
    from: 1588,
    durationInFrames: 28, // Beat 25
    src: "clips/p_v12_flag.mp4",
    trimBeforeSeconds: 2.6,
    playbackRate: 1.35,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "drop-14a-fast-arms-callback",
    kind: "portrait",
    from: 1616,
    durationInFrames: 28, // Beat 26 (iconic callback to opening raised arms!)
    src: "clips/p_v11_arms.mp4",
    trimBeforeSeconds: 0.4,
    playbackRate: 1.15,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "white-gold",
  },
  {
    id: "drop-14b-fast-jump",
    kind: "portrait",
    from: 1644,
    durationInFrames: 27, // Beat 27
    src: "clips/p_v09_crowd1.mp4",
    trimBeforeSeconds: 1.2,
    playbackRate: 1.25,
    grade: "flare-inferno",
    motion: "punch-settle",
    impactCut: true,
    flashColor: "crimson",
  },
  {
    id: "drop-15-grand-crescendo",
    kind: "portrait",
    from: 1671,
    durationInFrames: 83, // Beats 28-31 (final 3 heavy kicks hammering home!)
    src: "clips/p_v11_flare1.mp4",
    trimBeforeSeconds: 0.8,
    playbackRate: 0.92,
    grade: "flare-inferno",
    motion: "pull-out",
    impactCut: true,
    flashColor: "white-gold",
  },

  // =========================================================================
  // ACT III — GOLDEN SMOKE EXHALE / FINALE (29.23s - 32.50s, frames 1754 - 1950)
  // =========================================================================
  {
    id: "act3-golden-smoke-outro",
    kind: "portrait",
    from: 1754,
    durationInFrames: 196, // 29.23s - 32.50s (dreamy slow-mo amber flare + bass drum!)
    src: "clips/p_v12_outro.mp4",
    trimBeforeSeconds: 1.6,
    playbackRate: 0.65,
    grade: "golden-exhale",
    motion: "pull-out",
    impactCut: true,
    flashColor: "white-gold",
  },
];

/**
 * Computes a snappy [0..1] exponential kick pulse synced to every measured beat.
 */
export function getBeatImpulse(frame: number, decayFrames = 11): number {
  let peak = 0;
  for (let i = 0; i < KICK_FRAMES.length; i++) {
    const dt = frame - KICK_FRAMES[i];
    if (dt >= 0 && dt <= decayFrames) {
      const val = Math.pow(1 - dt / decayFrames, 2.2);
      if (val > peak) peak = val;
    }
  }
  return peak;
}

/**
 * Computes a strong [0..1] impact envelope for major 4-beat downbeats & drop.
 */
export function getMajorImpact(frame: number, decayFrames = 18): number {
  let peak = 0;
  for (let i = 0; i < MAJOR_IMPACT_FRAMES.length; i++) {
    const dt = frame - MAJOR_IMPACT_FRAMES[i];
    if (dt >= 0 && dt <= decayFrames) {
      const val = Math.pow(1 - dt / decayFrames, 2.5);
      if (val > peak) peak = val;
    }
  }
  return peak;
}

/**
 * Returns [0..1] silence-gap tension intensity during the two exact 150ms audio breaths.
 */
export function getSilenceBreathIntensity(frame: number): number {
  if (frame >= SILENCE_GAP_1.start && frame < SILENCE_GAP_1.end) {
    return interpolate(frame, [SILENCE_GAP_1.start, SILENCE_GAP_1.start + 3, SILENCE_GAP_1.end - 1], [0.2, 1, 0.85], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  if (frame >= SILENCE_GAP_2.start && frame < SILENCE_GAP_2.end) {
    return interpolate(frame, [SILENCE_GAP_2.start, SILENCE_GAP_2.start + 3, SILENCE_GAP_2.end - 1], [0.2, 1, 0.85], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return 0;
}

/**
 * Choreographs the top & bottom Cinema Letterbox curtain height (in px) across all 3 acts.
 * Keeps Act I & III strictly within IG Story safe zones (250px top/bottom) and SLAMS OPEN on drop!
 */
export function getLetterboxHeight(frame: number): number {
  // Act I prologue: elegant 252px IG-safe Cinema Scope bars
  if (frame < 632) {
    return interpolate(frame, [0, 75], [320, 252], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  }
  // Scope Corridor shot (640-766) sits inside its own wide window, keep subtle outer bars
  if (frame < 766) {
    return interpolate(frame, [632, 650], [252, 240], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
  }
  // Pre-drop tension (766-896): bars tighten slightly before slamming WIDE OPEN at frame 896!
  if (frame < DROP_FRAME) {
    return interpolate(frame, [766, 860, 886, DROP_FRAME], [210, 175, 245, 245], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
  }
  // DROP EXPLOSION (896-1754): SLAM OPEN full-bleed IMAX!
  if (frame < OUTRO_FRAME) {
    return interpolate(frame, [DROP_FRAME, DROP_FRAME + 14], [245, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    });
  }
  // Act III Golden Exhale Outro (1754-1950): bars glide gracefully back into Cinema Scope!
  return interpolate(frame, [OUTRO_FRAME, OUTRO_FRAME + 50, TOTAL_FRAMES - 30], [0, 252, 280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
}
