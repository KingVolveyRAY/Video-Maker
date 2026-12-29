export type MontageLayout = "full" | "triptych" | "split-1-2" | "split-2-1" | "split-half";

export interface MontageCue {
  /** Start frame at 60fps (inclusive) */
  readonly start: number;
  /** End frame at 60fps (exclusive) */
  readonly end: number;
  readonly layout: MontageLayout;
  /** 1 photo for 'full', 2 for 'split-*', 3 for 'triptych' */
  readonly photos: readonly string[];
  /** Optional warm / teal / neutral cinema grade accent */
  readonly grade: "warm" | "teal" | "golden" | "cinema";
}

/**
 * Exact beat-locked montage schedule aligned to spectral flux onsets of recap-audio.mp3
 * Drop hits at frame 811 (13.51s), final bokeh memory begins at frame 1557 (25.95s).
 * Alternates full-frame hero moments, 3-column staggered triptychs, and 2-column splits
 * matching the exact pacing and visual grammar of reference-2026-in-frames.mp4.
 */
export const DROP_FRAME = 811; // 13.517s
export const OUTRO_START_FRAME = 1557; // 25.950s
export const TOTAL_FRAMES = 1686; // 28.100s @ 60fps

export const MONTAGE_CUES: readonly MontageCue[] = [
  // 13.51s - 14.00s: Massive orchestral drop impact (two punchy full-frame openers)
  { start: 811, end: 827, layout: "full", photos: ["p15"], grade: "teal" },
  { start: 827, end: 840, layout: "full", photos: ["p17"], grade: "warm" },

  // 14.00s - 15.01s: "Thank YOU" enters over fast staggered split + triptych cascade
  { start: 840, end: 853, layout: "split-1-2", photos: ["p08", "p18"], grade: "golden" },
  { start: 853, end: 868, layout: "triptych", photos: ["p03", "p11", "p05"], grade: "cinema" },
  { start: 868, end: 880, layout: "triptych", photos: ["p03", "p12", "p05"], grade: "warm" },
  { start: 880, end: 891, layout: "triptych", photos: ["p01", "p12", "p06"], grade: "teal" },
  { start: 891, end: 901, layout: "split-2-1", photos: ["p13", "p04"], grade: "cinema" },

  // 15.01s - 16.43s: High-energy triptych & full-frame accent wave
  { start: 901, end: 919, layout: "full", photos: ["p01"], grade: "warm" },
  { start: 919, end: 935, layout: "triptych", photos: ["p09", "p05", "p17"], grade: "teal" },
  { start: 935, end: 951, layout: "triptych", photos: ["p09", "p10", "p17"], grade: "golden" },
  { start: 951, end: 967, layout: "triptych", photos: ["p20", "p10", "p03"], grade: "warm" },
  { start: 967, end: 986, layout: "full", photos: ["p16"], grade: "cinema" },

  // 16.43s - 18.04s: Crisp 2-panel & staggered 3-panel rhythm
  { start: 986, end: 1003, layout: "split-1-2", photos: ["p06", "p19"], grade: "warm" },
  { start: 1003, end: 1019, layout: "triptych", photos: ["p06", "p08", "p14"], grade: "teal" },
  { start: 1019, end: 1032, layout: "triptych", photos: ["p04", "p08", "p14"], grade: "golden" },
  { start: 1032, end: 1044, layout: "triptych", photos: ["p04", "p18", "p11"], grade: "cinema" },
  { start: 1044, end: 1059, layout: "full", photos: ["p08"], grade: "teal" },
  { start: 1059, end: 1070, layout: "split-2-1", photos: ["p20", "p07"], grade: "warm" },
  { start: 1070, end: 1083, layout: "triptych", photos: ["p12", "p05", "p01"], grade: "golden" },

  // 18.04s - 19.96s: Rapid orchestral string climb (dense triptych flips)
  { start: 1083, end: 1098, layout: "triptych", photos: ["p12", "p15", "p01"], grade: "cinema" },
  { start: 1098, end: 1111, layout: "triptych", photos: ["p10", "p15", "p03"], grade: "warm" },
  { start: 1111, end: 1124, layout: "full", photos: ["p19"], grade: "golden" },
  { start: 1124, end: 1135, layout: "triptych", photos: ["p06", "p17", "p09"], grade: "teal" },
  { start: 1135, end: 1147, layout: "triptych", photos: ["p06", "p11", "p09"], grade: "warm" },
  { start: 1147, end: 1158, layout: "triptych", photos: ["p08", "p11", "p04"], grade: "cinema" },
  { start: 1158, end: 1172, layout: "split-half", photos: ["p05", "p13"], grade: "golden" },
  { start: 1172, end: 1185, layout: "triptych", photos: ["p18", "p03", "p20"], grade: "warm" },
  { start: 1185, end: 1197, layout: "triptych", photos: ["p18", "p12", "p20"], grade: "teal" },

  // 19.96s - 22.00s: Mid-section dynamic pulse (full-frame accents + wide splits)
  { start: 1197, end: 1214, layout: "full", photos: ["p12"], grade: "cinema" },
  { start: 1214, end: 1234, layout: "split-1-2", photos: ["p04", "p14"], grade: "teal" },
  { start: 1234, end: 1250, layout: "triptych", photos: ["p01", "p06", "p10"], grade: "warm" },
  { start: 1250, end: 1266, layout: "triptych", photos: ["p01", "p08", "p10"], grade: "golden" },
  { start: 1266, end: 1288, layout: "full", photos: ["p13"], grade: "cinema" },
  { start: 1288, end: 1303, layout: "triptych", photos: ["p07", "p17", "p05"], grade: "warm" },
  { start: 1303, end: 1318, layout: "triptych", photos: ["p11", "p17", "p05"], grade: "teal" },

  // 22.00s - 24.11s: Emotional build-up toward final crescendo
  { start: 1318, end: 1335, layout: "split-2-1", photos: ["p16", "p03"], grade: "golden" },
  { start: 1335, end: 1351, layout: "triptych", photos: ["p09", "p20", "p06"], grade: "warm" },
  { start: 1351, end: 1367, layout: "triptych", photos: ["p09", "p18", "p06"], grade: "cinema" },
  { start: 1367, end: 1390, layout: "full", photos: ["p20"], grade: "warm" },
  { start: 1390, end: 1408, layout: "split-1-2", photos: ["p05", "p15"], grade: "teal" },
  { start: 1408, end: 1420, layout: "triptych", photos: ["p04", "p01", "p12"], grade: "golden" },
  { start: 1420, end: 1432, layout: "triptych", photos: ["p04", "p08", "p12"], grade: "warm" },
  { start: 1432, end: 1447, layout: "full", photos: ["p14"], grade: "cinema" },

  // 24.11s - 25.95s: Final exhilarating burst right into the 25.95s bokeh climax!
  { start: 1447, end: 1464, layout: "triptych", photos: ["p10", "p03", "p19"], grade: "warm" },
  { start: 1464, end: 1480, layout: "triptych", photos: ["p10", "p11", "p19"], grade: "teal" },
  { start: 1480, end: 1492, layout: "split-half", photos: ["p06", "p17"], grade: "golden" },
  { start: 1492, end: 1512, layout: "full", photos: ["p11"], grade: "warm" },
  { start: 1512, end: 1525, layout: "triptych", photos: ["p08", "p05", "p18"], grade: "cinema" },
  { start: 1525, end: 1538, layout: "triptych", photos: ["p08", "p16", "p04"], grade: "golden" },
  { start: 1538, end: 1557, layout: "triptych", photos: ["p01", "p15", "p20"], grade: "warm" },
];
