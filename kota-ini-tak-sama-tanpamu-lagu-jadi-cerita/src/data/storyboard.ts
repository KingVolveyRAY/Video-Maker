export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 120; // Exact 2-minute romantic climax & outro (02:31.0 - 04:31.0)
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 3600 frames at 30 FPS

/** Silky 1.20s (36f @ 30fps) matched-motion dissolve + 8f tail buffer */
export const CROSSFADE_FRAMES = 36;
export const TAIL_BUFFER_FRAMES = 8;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
  tone?: "gold" | "rose";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  englishSub: string;
  breakAfterIndex?: number;
}

export interface SceneTiming {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

/**
 * 8 Seamless Golden-Hour Romantic City Chapters (120.0s, 82.5 BPM)
 */
export const SCENES: SceneTiming[] = [
  { id: "kt-01-rooftop", title: "Genggam Tanganku di Senja Kota", startSec: 0.0, endSec: 10.6 },
  { id: "kt-02-stroll", title: "Menyusuri Jalanan Kotamu", startSec: 10.6, endSec: 23.0 },
  { id: "kt-03-vespa", title: "Berkeliling Kota dengan Vespa Mint", startSec: 23.0, endSec: 37.5 },
  { id: "kt-04-bistro", title: "Kopi Senja & Polaroid Kota", startSec: 37.5, endSec: 50.2 },
  { id: "kt-05-bridge", title: "Jembatan Lentera & Langit Senja", startSec: 50.2, endSec: 63.0 },
  { id: "kt-06-days", title: "Mungkin Tiga atau Empat Hari Lagi", startSec: 63.0, endSec: 74.6 },
  { id: "kt-07-plaza", title: "Menari di Bawah Lampu Kota", startSec: 74.6, endSec: 99.8 },
  { id: "kt-08-forever", title: "Atau Mungkin Selamanya, Rumahku Hanyalah Kita", startSec: 99.8, endSec: 120.0 },
];

/**
 * Exact millisecond-aligned word-by-word karaoke cues locked to public/kota-ini-climax.mp3
 */
export const LYRIC_LINES: LyricLine[] = [
  // CHORUS 2 (00:00.3 - 00:22.8)
  {
    id: "kt-l01",
    startSec: 0.35,
    endSec: 5.05,
    englishSub: "Hold my hand tightly, my love",
    words: [
      { text: "Genggam", startSec: 0.45, endSec: 1.75, highlight: true, tone: "gold" },
      { text: "tanganku", startSec: 1.75, endSec: 3.15 },
      { text: "sayang", startSec: 3.15, endSec: 4.95, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l02",
    startSec: 5.1,
    endSec: 10.55,
    breakAfterIndex: 1,
    englishSub: "This city is never the same without you",
    words: [
      { text: "Kota", startSec: 5.2, endSec: 6.05 },
      { text: "ini", startSec: 6.05, endSec: 6.75 },
      { text: "tak", startSec: 6.75, endSec: 7.3 },
      { text: "sama", startSec: 7.3, endSec: 8.2, highlight: true, tone: "gold" },
      { text: "tanpamu", startSec: 8.2, endSec: 10.4, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l03",
    startSec: 10.6,
    endSec: 13.65,
    englishSub: "Still wishing for more",
    words: [
      { text: "Masih", startSec: 10.7, endSec: 11.45 },
      { text: "rasa", startSec: 11.45, endSec: 12.1 },
      { text: "ingin", startSec: 12.1, endSec: 12.85, highlight: true, tone: "gold" },
      { text: "lagi", startSec: 12.85, endSec: 13.55 },
    ],
  },
  {
    id: "kt-l04",
    startSec: 13.7,
    endSec: 16.55,
    englishSub: "Spending our time right here",
    words: [
      { text: "Habiskan", startSec: 13.75, endSec: 14.75 },
      { text: "waktu", startSec: 14.75, endSec: 15.45, highlight: true, tone: "gold" },
      { text: "di", startSec: 15.45, endSec: 15.8 },
      { text: "sini", startSec: 15.8, endSec: 16.45 },
    ],
  },
  {
    id: "kt-l05",
    startSec: 16.6,
    endSec: 22.8,
    breakAfterIndex: 2,
    englishSub: "Maybe three or four more days together",
    words: [
      { text: "Mungkin", startSec: 16.7, endSec: 17.6 },
      { text: "tiga", startSec: 17.6, endSec: 18.4, highlight: true, tone: "gold" },
      { text: "atau", startSec: 18.4, endSec: 19.05 },
      { text: "empat", startSec: 19.05, endSec: 19.95, highlight: true, tone: "gold" },
      { text: "hari", startSec: 19.95, endSec: 20.85 },
      { text: "lagi", startSec: 20.85, endSec: 22.6, highlight: true, tone: "rose" },
    ],
  },

  // CHORUS 3 (00:50.2 - 01:13.8)
  {
    id: "kt-l06",
    startSec: 50.25,
    endSec: 55.0,
    englishSub: "Hold my hand tightly, my love",
    words: [
      { text: "Genggam", startSec: 50.4, endSec: 51.75, highlight: true, tone: "gold" },
      { text: "tanganku", startSec: 51.75, endSec: 53.1 },
      { text: "sayang", startSec: 53.1, endSec: 54.9, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l07",
    startSec: 55.05,
    endSec: 60.95,
    breakAfterIndex: 1,
    englishSub: "This city is never the same without you",
    words: [
      { text: "Kota", startSec: 55.15, endSec: 56.05 },
      { text: "ini", startSec: 56.05, endSec: 56.75 },
      { text: "tak", startSec: 56.75, endSec: 57.3 },
      { text: "sama", startSec: 57.3, endSec: 58.25, highlight: true, tone: "gold" },
      { text: "tanpamu", startSec: 58.25, endSec: 60.8, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l08",
    startSec: 61.0,
    endSec: 64.15,
    englishSub: "Still wishing for more",
    words: [
      { text: "Masih", startSec: 61.1, endSec: 61.9 },
      { text: "rasa", startSec: 61.9, endSec: 62.55 },
      { text: "ingin", startSec: 62.55, endSec: 63.3, highlight: true, tone: "gold" },
      { text: "lagi", startSec: 63.3, endSec: 64.05 },
    ],
  },
  {
    id: "kt-l09",
    startSec: 64.2,
    endSec: 67.1,
    englishSub: "Spending our time right here",
    words: [
      { text: "Habiskan", startSec: 64.3, endSec: 65.3 },
      { text: "waktu", startSec: 65.3, endSec: 66.0, highlight: true, tone: "gold" },
      { text: "di", startSec: 66.0, endSec: 66.35 },
      { text: "sini", startSec: 66.35, endSec: 67.0 },
    ],
  },
  {
    id: "kt-l10",
    startSec: 67.15,
    endSec: 73.7,
    breakAfterIndex: 2,
    englishSub: "Maybe three or four more days together",
    words: [
      { text: "Mungkin", startSec: 67.25, endSec: 68.15 },
      { text: "tiga", startSec: 68.15, endSec: 69.0, highlight: true, tone: "gold" },
      { text: "atau", startSec: 69.0, endSec: 69.65 },
      { text: "empat", startSec: 69.65, endSec: 70.55, highlight: true, tone: "gold" },
      { text: "hari", startSec: 70.55, endSec: 71.45 },
      { text: "lagi", startSec: 71.45, endSec: 73.5, highlight: true, tone: "rose" },
    ],
  },

  // GRAND CHOIR CHORUS 4 (01:14.6 - 01:39.7)
  {
    id: "kt-l11",
    startSec: 74.65,
    endSec: 79.4,
    englishSub: "Hold my hand tightly, my love",
    words: [
      { text: "Genggam", startSec: 74.8, endSec: 76.15, highlight: true, tone: "gold" },
      { text: "tanganku", startSec: 76.15, endSec: 77.55 },
      { text: "sayang", startSec: 77.55, endSec: 79.3, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l12",
    startSec: 79.45,
    endSec: 85.2,
    breakAfterIndex: 1,
    englishSub: "This city is never the same without you",
    words: [
      { text: "Kota", startSec: 79.55, endSec: 80.4 },
      { text: "ini", startSec: 80.4, endSec: 81.1 },
      { text: "tak", startSec: 81.1, endSec: 81.65 },
      { text: "sama", startSec: 81.65, endSec: 82.6, highlight: true, tone: "gold" },
      { text: "tanpamu", startSec: 82.6, endSec: 85.05, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l13",
    startSec: 85.25,
    endSec: 88.4,
    englishSub: "Still wishing for more",
    words: [
      { text: "Masih", startSec: 85.35, endSec: 86.15 },
      { text: "rasa", startSec: 86.15, endSec: 86.8 },
      { text: "ingin", startSec: 86.8, endSec: 87.55, highlight: true, tone: "gold" },
      { text: "lagi", startSec: 87.55, endSec: 88.3 },
    ],
  },
  {
    id: "kt-l14",
    startSec: 88.45,
    endSec: 91.4,
    englishSub: "Spending our time right here",
    words: [
      { text: "Habiskan", startSec: 88.55, endSec: 89.55 },
      { text: "waktu", startSec: 89.55, endSec: 90.25, highlight: true, tone: "gold" },
      { text: "di", startSec: 90.25, endSec: 90.6 },
      { text: "sini", startSec: 90.6, endSec: 91.3 },
    ],
  },
  {
    id: "kt-l15",
    startSec: 91.45,
    endSec: 99.6,
    breakAfterIndex: 2,
    englishSub: "Maybe three or four more days together",
    words: [
      { text: "Mungkin", startSec: 91.55, endSec: 92.45 },
      { text: "tiga", startSec: 92.45, endSec: 93.3, highlight: true, tone: "gold" },
      { text: "atau", startSec: 93.3, endSec: 93.95 },
      { text: "empat", startSec: 93.95, endSec: 94.85, highlight: true, tone: "gold" },
      { text: "hari", startSec: 94.85, endSec: 95.8 },
      { text: "lagi,", startSec: 95.8, endSec: 97.6, highlight: true, tone: "rose" },
      { text: "oh", startSec: 97.6, endSec: 99.4 },
    ],
  },

  // QUIET PIANO OUTRO (01:39.9 - 01:53.0)
  {
    id: "kt-l16",
    startSec: 99.9,
    endSec: 102.85,
    englishSub: "Or maybe forever",
    words: [
      { text: "Atau", startSec: 100.0, endSec: 100.7 },
      { text: "mungkin", startSec: 100.7, endSec: 101.45 },
      { text: "selamanya", startSec: 101.45, endSec: 102.75, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "kt-l17",
    startSec: 102.9,
    endSec: 105.8,
    englishSub: "My only home is us",
    words: [
      { text: "Rumahku", startSec: 103.0, endSec: 104.0, highlight: true, tone: "gold" },
      { text: "hanyalah", startSec: 104.0, endSec: 104.85 },
      { text: "kita", startSec: 104.85, endSec: 105.7, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "kt-l18",
    startSec: 105.85,
    endSec: 113.4,
    breakAfterIndex: 2,
    englishSub: "You and I are perfect everywhere we go",
    words: [
      { text: "Kau", startSec: 105.95, endSec: 106.5 },
      { text: "dan", startSec: 106.5, endSec: 107.0 },
      { text: "aku", startSec: 107.0, endSec: 107.75 },
      { text: "sempurna", startSec: 107.75, endSec: 109.1, highlight: true, tone: "gold" },
      { text: "di", startSec: 109.1, endSec: 109.6 },
      { text: "mana-mana", startSec: 109.6, endSec: 113.1, highlight: true, tone: "rose" },
    ],
  },
];
