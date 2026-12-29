export type MontageLayout = "full" | "triptych" | "split-1-2" | "split-2-1" | "split-half";

export interface MontageCue {
  /** Start frame at 60fps (inclusive) */
  readonly start: number;
  /** End frame at 60fps (exclusive) */
  readonly end: number;
  readonly layout: MontageLayout;
  /** Media IDs from MEDIA (mix of real 60fps video clips v01..v30 + highlight photos p01..p56) */
  readonly items: readonly string[];
  /** Cinema grade accent */
  readonly grade: "warm" | "teal" | "golden" | "cinema";
}

export const DROP_FRAME = 811; // 13.517s exact orchestral boom
export const OUTRO_START_FRAME = 1557; // 25.950s live bokeh video outro
export const TOTAL_FRAMES = 1686; // 28.100s @ 60fps

/**
 * 74 hyper-dynamic beat-locked cues (f811 - f1557, 13.52s - 25.95s)
 * Mirrors the exact lightning-fast staggered video + photo rhythm of reference-2026-in-frames.mp4.
 * Every video clip plays live 60fps motion; consecutive triptychs flip individual columns out-of-phase.
 */
export const MONTAGE_CUES: readonly MontageCue[] = [
  // 13.52s - 14.00s: Massive drop impact (2 live wide video punches)
  { start: 811, end: 824, layout: "full", items: ["v01"], grade: "teal" },
  { start: 824, end: 836, layout: "full", items: ["v13"], grade: "warm" },

  // 13.93s - 15.00s: "Thank YOU" enters over fast staggered live-video splits & triptychs
  { start: 836, end: 846, layout: "split-1-2", items: ["v04", "v15"], grade: "golden" },
  { start: 846, end: 856, layout: "triptych", items: ["v04", "v14", "v22"], grade: "cinema" },
  { start: 856, end: 866, layout: "triptych", items: ["p03", "v14", "v22"], grade: "warm" },
  { start: 866, end: 876, layout: "triptych", items: ["p03", "v19", "v05"], grade: "teal" },
  { start: 876, end: 886, layout: "triptych", items: ["v18", "v19", "v05"], grade: "golden" },
  { start: 886, end: 896, layout: "split-2-1", items: ["p30", "v30"], grade: "warm" },

  // 14.93s - 16.30s: High-velocity live-video cascade
  { start: 896, end: 908, layout: "full", items: ["v17"], grade: "warm" },
  { start: 908, end: 918, layout: "triptych", items: ["v12", "p05", "v20"], grade: "teal" },
  { start: 918, end: 928, layout: "triptych", items: ["v12", "v26", "v20"], grade: "golden" },
  { start: 928, end: 938, layout: "triptych", items: ["v11", "v26", "p26"], grade: "cinema" },
  { start: 938, end: 948, layout: "triptych", items: ["v11", "v29", "p26"], grade: "warm" },
  { start: 948, end: 960, layout: "split-1-2", items: ["v28", "v08"], grade: "teal" },
  { start: 960, end: 974, layout: "full", items: ["p22"], grade: "golden" },

  // 16.23s - 17.70s: Fast staggered column flips mixing real videos & highlight portraits
  { start: 974, end: 984, layout: "triptych", items: ["v09", "p47", "v04"], grade: "cinema" },
  { start: 984, end: 994, layout: "triptych", items: ["v09", "v14", "v04"], grade: "warm" },
  { start: 994, end: 1004, layout: "triptych", items: ["p54", "v14", "v16"], grade: "teal" },
  { start: 1004, end: 1014, layout: "split-2-1", items: ["v02", "p31"], grade: "golden" },
  { start: 1014, end: 1024, layout: "triptych", items: ["v22", "v10", "p06"], grade: "cinema" },
  { start: 1024, end: 1034, layout: "triptych", items: ["v22", "v25", "p06"], grade: "warm" },
  { start: 1034, end: 1046, layout: "full", items: ["v03"], grade: "teal" },
  { start: 1046, end: 1058, layout: "split-half", items: ["v05", "p41"], grade: "golden" },

  // 17.63s - 19.20s: Rapid orchestral string climb (dense triptych video flips)
  { start: 1058, end: 1068, layout: "triptych", items: ["p51", "v19", "v07"], grade: "warm" },
  { start: 1068, end: 1078, layout: "triptych", items: ["p51", "v19", "v30"], grade: "cinema" },
  { start: 1078, end: 1088, layout: "triptych", items: ["v18", "p11", "v30"], grade: "teal" },
  { start: 1088, end: 1098, layout: "triptych", items: ["v18", "v12", "p45"], grade: "golden" },
  { start: 1098, end: 1110, layout: "full", items: ["p01"], grade: "warm" },
  { start: 1110, end: 1120, layout: "split-1-2", items: ["v26", "v15"], grade: "teal" },
  { start: 1120, end: 1130, layout: "triptych", items: ["v04", "p46", "v20"], grade: "cinema" },
  { start: 1130, end: 1140, layout: "triptych", items: ["v04", "v28", "v20"], grade: "warm" },
  { start: 1140, end: 1152, layout: "triptych", items: ["p55", "v28", "v29"], grade: "golden" },

  // 19.20s - 20.80s: Dynamic pulse (live videos + iconic campus/trip frames)
  { start: 1152, end: 1164, layout: "full", items: ["v08"], grade: "cinema" },
  { start: 1164, end: 1174, layout: "triptych", items: ["v14", "p08", "v11"], grade: "teal" },
  { start: 1174, end: 1184, layout: "triptych", items: ["v14", "v22", "v11"], grade: "warm" },
  { start: 1184, end: 1194, layout: "triptych", items: ["p27", "v22", "v09"], grade: "golden" },
  { start: 1194, end: 1206, layout: "split-2-1", items: ["p44", "v16"], grade: "cinema" },
  { start: 1206, end: 1218, layout: "full", items: ["p30"], grade: "golden" },
  { start: 1218, end: 1228, layout: "triptych", items: ["v05", "p40", "v19"], grade: "warm" },
  { start: 1228, end: 1238, layout: "triptych", items: ["v05", "v10", "v19"], grade: "teal" },
  { start: 1238, end: 1248, layout: "triptych", items: ["p33", "v10", "v18"], grade: "cinema" },

  // 20.80s - 22.40s: Second peak drive
  { start: 1248, end: 1260, layout: "full", items: ["v15"], grade: "teal" },
  { start: 1260, end: 1270, layout: "split-1-2", items: ["v30", "v01"], grade: "warm" },
  { start: 1270, end: 1280, layout: "triptych", items: ["v12", "p42", "v26"], grade: "golden" },
  { start: 1280, end: 1290, layout: "triptych", items: ["v12", "v29", "v26"], grade: "cinema" },
  { start: 1290, end: 1300, layout: "triptych", items: ["p56", "v29", "v07"], grade: "warm" },
  { start: 1300, end: 1312, layout: "split-half", items: ["v04", "v17"], grade: "teal" },
  { start: 1312, end: 1324, layout: "full", items: ["p48"], grade: "golden" },
  { start: 1324, end: 1334, layout: "triptych", items: ["v20", "p12", "v25"], grade: "cinema" },
  { start: 1334, end: 1344, layout: "triptych", items: ["v20", "v28", "v25"], grade: "warm" },

  // 22.40s - 24.10s: Emotional build-up toward final crescendo
  { start: 1344, end: 1354, layout: "triptych", items: ["p05", "v28", "v14"], grade: "teal" },
  { start: 1354, end: 1366, layout: "full", items: ["v02"], grade: "warm" },
  { start: 1366, end: 1376, layout: "split-2-1", items: ["p15", "v22"], grade: "golden" },
  { start: 1376, end: 1386, layout: "triptych", items: ["v11", "p49", "v05"], grade: "cinema" },
  { start: 1386, end: 1396, layout: "triptych", items: ["v11", "v18", "v05"], grade: "warm" },
  { start: 1396, end: 1406, layout: "triptych", items: ["v09", "v18", "p54"], grade: "teal" },
  { start: 1406, end: 1418, layout: "full", items: ["v13"], grade: "golden" },
  { start: 1418, end: 1428, layout: "split-1-2", items: ["p26", "p16"], grade: "cinema" },
  { start: 1428, end: 1438, layout: "triptych", items: ["v19", "v04", "p47"], grade: "warm" },
  { start: 1438, end: 1448, layout: "triptych", items: ["v19", "v12", "p47"], grade: "teal" },

  // 24.10s - 25.95s: Final exhilarating rapid-fire burst into live bokeh crowd finale!
  { start: 1448, end: 1458, layout: "triptych", items: ["v16", "v12", "v30"], grade: "golden" },
  { start: 1458, end: 1468, layout: "full", items: ["p41"], grade: "warm" },
  { start: 1468, end: 1478, layout: "triptych", items: ["v26", "p03", "v20"], grade: "cinema" },
  { start: 1478, end: 1488, layout: "triptych", items: ["v26", "v14", "v20"], grade: "teal" },
  { start: 1488, end: 1498, layout: "triptych", items: ["p31", "v14", "v29"], grade: "warm" },
  { start: 1498, end: 1508, layout: "split-half", items: ["v03", "p20"], grade: "golden" },
  { start: 1508, end: 1518, layout: "triptych", items: ["v22", "v05", "p51"], grade: "cinema" },
  { start: 1518, end: 1528, layout: "triptych", items: ["v22", "v28", "v04"], grade: "warm" },
  { start: 1528, end: 1538, layout: "full", items: ["v01"], grade: "golden" },
  { start: 1538, end: 1547, layout: "triptych", items: ["v14", "p22", "v19"], grade: "teal" },
  { start: 1547, end: 1557, layout: "triptych", items: ["v05", "p30", "v12"], grade: "warm" },
];
