export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 120; // Exact 2-minute climax cut (02:26.9 - 04:26.9)
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 3600 frames at 30 FPS

/** Silky 1.20s (36f @ 30fps) matched-motion dissolve + 8f tail buffer */
export const CROSSFADE_FRAMES = 36;
export const TAIL_BUFFER_FRAMES = 8;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
  tone?: "gold" | "warm";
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
 * 8 Seamless Climax Chapters locked to public/pulang-climax.mp3 (120.0s, 88.5 BPM)
 */
export const SCENES: SceneTiming[] = [
  { id: "pl-01-call", title: "Suara yang Memanggil di Hutan Hujan", startSec: 0.0, endSec: 15.4 },
  { id: "pl-02-compass", title: "Kompas Arah & Bayangan Rumah", startSec: 15.4, endSec: 30.1 },
  { id: "pl-03-lanterns", title: "Jalan Lentera Menuju Pulang", startSec: 30.1, endSec: 44.8 },
  { id: "pl-04-memories", title: "Melintasi Kabut & Hangatnya Rumah", startSec: 44.8, endSec: 59.8 },
  { id: "pl-05-lightdoor", title: "Dengarkan Suaranya, Lihatlah Terang", startSec: 59.8, endSec: 74.5 },
  { id: "pl-06-runlight", title: "Berlari Menuju Cahaya", startSec: 74.5, endSec: 89.8 },
  { id: "pl-07-threshold", title: "Ambang Pintu Rumah (Guitar Arpeggio)", startSec: 89.8, endSec: 104.1 },
  { id: "pl-08-homecoming", title: "Pulang ke Pelukan Rumah & Fajar", startSec: 104.1, endSec: 120.0 },
];

/**
 * Exact word-by-word karaoke timestamps matched directly to public/pulang-climax.mp3
 */
export const LYRIC_LINES: LyricLine[] = [
  // CHORUS 1 (00:01 - 00:30)
  {
    id: "pl-l01",
    startSec: 1.0,
    endSec: 8.3,
    breakAfterIndex: 1,
    englishSub: "How gentle the voice calling me to come home",
    words: [
      { text: "Indah", startSec: 1.2, endSec: 2.2 },
      { text: "suaranya", startSec: 2.2, endSec: 4.2, highlight: true, tone: "gold" },
      { text: "memintaku", startSec: 4.2, endSec: 6.3 },
      { text: "pulang", startSec: 6.3, endSec: 8.15, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l02",
    startSec: 8.35,
    endSec: 15.4,
    breakAfterIndex: 1,
    englishSub: "How sweet the voice asking me to return",
    words: [
      { text: "Indah", startSec: 8.45, endSec: 9.45 },
      { text: "suaranya", startSec: 9.45, endSec: 11.45, highlight: true, tone: "gold" },
      { text: "memintaku", startSec: 11.45, endSec: 13.5 },
      { text: "kembali", startSec: 13.5, endSec: 15.3, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l03",
    startSec: 15.45,
    endSec: 19.1,
    breakAfterIndex: 2,
    englishSub: "There is no place as beautiful as home",
    words: [
      { text: "Tak", startSec: 15.5, endSec: 16.0 },
      { text: "ada", startSec: 16.0, endSec: 16.55 },
      { text: "tempat", startSec: 16.55, endSec: 17.3 },
      { text: "seindah", startSec: 17.3, endSec: 18.1 },
      { text: "rumah", startSec: 18.1, endSec: 19.0, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "pl-l04",
    startSec: 19.15,
    endSec: 22.7,
    breakAfterIndex: 2,
    englishSub: "There is no place as comforting as there",
    words: [
      { text: "Tak", startSec: 19.2, endSec: 19.7 },
      { text: "ada", startSec: 19.7, endSec: 20.25 },
      { text: "tempat", startSec: 20.25, endSec: 21.0 },
      { text: "seindah", startSec: 21.0, endSec: 21.7 },
      { text: "di", startSec: 21.7, endSec: 22.1 },
      { text: "sana", startSec: 22.1, endSec: 22.65, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l05",
    startSec: 22.75,
    endSec: 29.8,
    breakAfterIndex: 1,
    englishSub: "I keep searching, forever searching for the way",
    words: [
      { text: "Aku", startSec: 22.8, endSec: 23.45 },
      { text: "mencari,", startSec: 23.45, endSec: 24.85, highlight: true, tone: "gold" },
      { text: "terus", startSec: 24.85, endSec: 25.65 },
      { text: "mencari", startSec: 25.65, endSec: 26.85 },
      { text: "arah", startSec: 26.85, endSec: 29.6, highlight: true, tone: "gold" },
    ],
  },

  // CHORUS 2 (00:30 - 01:00)
  {
    id: "pl-l06",
    startSec: 30.2,
    endSec: 37.6,
    breakAfterIndex: 1,
    englishSub: "How gentle the voice calling me to come home",
    words: [
      { text: "Indah", startSec: 30.4, endSec: 31.4 },
      { text: "suaranya", startSec: 31.4, endSec: 33.4, highlight: true, tone: "gold" },
      { text: "memintaku", startSec: 33.4, endSec: 35.5 },
      { text: "pulang", startSec: 35.5, endSec: 37.45, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l07",
    startSec: 37.65,
    endSec: 44.75,
    breakAfterIndex: 1,
    englishSub: "How sweet the voice asking me to return",
    words: [
      { text: "Indah", startSec: 37.75, endSec: 38.75 },
      { text: "suaranya", startSec: 38.75, endSec: 40.75, highlight: true, tone: "gold" },
      { text: "memintaku", startSec: 40.75, endSec: 42.85 },
      { text: "kembali", startSec: 42.85, endSec: 44.65, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l08",
    startSec: 44.8,
    endSec: 48.5,
    breakAfterIndex: 2,
    englishSub: "There is no place as beautiful as home",
    words: [
      { text: "Tak", startSec: 44.9, endSec: 45.4 },
      { text: "ada", startSec: 45.4, endSec: 45.95 },
      { text: "tempat", startSec: 45.95, endSec: 46.7 },
      { text: "seindah", startSec: 46.7, endSec: 47.5 },
      { text: "rumah", startSec: 47.5, endSec: 48.4, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "pl-l09",
    startSec: 48.55,
    endSec: 52.1,
    breakAfterIndex: 2,
    englishSub: "There is no place as comforting as there",
    words: [
      { text: "Tak", startSec: 48.6, endSec: 49.1 },
      { text: "ada", startSec: 49.1, endSec: 49.65 },
      { text: "tempat", startSec: 49.65, endSec: 50.4 },
      { text: "seindah", startSec: 50.4, endSec: 51.1 },
      { text: "di", startSec: 51.1, endSec: 51.5 },
      { text: "sana", startSec: 51.5, endSec: 52.05, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l10",
    startSec: 52.15,
    endSec: 59.6,
    breakAfterIndex: 1,
    englishSub: "I keep searching, forever searching for the way",
    words: [
      { text: "Aku", startSec: 52.2, endSec: 52.85 },
      { text: "mencari,", startSec: 52.85, endSec: 54.25, highlight: true, tone: "gold" },
      { text: "terus", startSec: 54.25, endSec: 55.1 },
      { text: "mencari", startSec: 55.1, endSec: 56.3 },
      { text: "arah", startSec: 56.3, endSec: 59.35, highlight: true, tone: "gold" },
    ],
  },

  // SOARING LIGHT BRIDGE (01:00 - 01:30)
  {
    id: "pl-l11",
    startSec: 60.0,
    endSec: 67.3,
    breakAfterIndex: 1,
    englishSub: "Listen to the voice, behold the brightness",
    words: [
      { text: "Dengarkan", startSec: 60.2, endSec: 61.9 },
      { text: "suaranya,", startSec: 61.9, endSec: 63.7, highlight: true, tone: "gold" },
      { text: "lihatlah", startSec: 63.7, endSec: 65.1 },
      { text: "terang", startSec: 65.1, endSec: 67.15, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "pl-l12",
    startSec: 67.35,
    endSec: 74.5,
    breakAfterIndex: 1,
    englishSub: "Listen to the whisper, behold the light",
    words: [
      { text: "Dengarkan", startSec: 67.5, endSec: 69.2 },
      { text: "bisikannya,", startSec: 69.2, endSec: 71.1, highlight: true, tone: "warm" },
      { text: "lihat", startSec: 71.1, endSec: 72.1 },
      { text: "cahaya", startSec: 72.1, endSec: 74.35, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "pl-l13",
    startSec: 74.55,
    endSec: 81.7,
    breakAfterIndex: 1,
    englishSub: "Listen to the voice, behold the brightness",
    words: [
      { text: "Dengarkan", startSec: 74.7, endSec: 76.4 },
      { text: "suaranya,", startSec: 76.4, endSec: 78.2, highlight: true, tone: "gold" },
      { text: "lihatlah", startSec: 78.2, endSec: 79.6 },
      { text: "terang", startSec: 79.6, endSec: 81.55, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "pl-l14",
    startSec: 81.75,
    endSec: 89.6,
    breakAfterIndex: 1,
    englishSub: "Listen to the whisper, behold the light",
    words: [
      { text: "Dengarkan", startSec: 81.9, endSec: 83.6 },
      { text: "bisikannya,", startSec: 83.6, endSec: 85.5, highlight: true, tone: "warm" },
      { text: "lihat", startSec: 85.5, endSec: 86.5 },
      { text: "cahaya", startSec: 86.5, endSec: 89.35, highlight: true, tone: "gold" },
    ],
  },

  // QUIET FINAL ACOUSTIC HOMECOMING (01:44 - 01:58)
  {
    id: "pl-l15",
    startSec: 104.1,
    endSec: 107.85,
    breakAfterIndex: 2,
    englishSub: "There is no place as beautiful as home",
    words: [
      { text: "Tak", startSec: 104.25, endSec: 104.75 },
      { text: "ada", startSec: 104.75, endSec: 105.3 },
      { text: "tempat", startSec: 105.3, endSec: 106.05 },
      { text: "seindah", startSec: 106.05, endSec: 106.85 },
      { text: "rumah", startSec: 106.85, endSec: 107.75, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "pl-l16",
    startSec: 107.9,
    endSec: 111.55,
    breakAfterIndex: 2,
    englishSub: "There is no place as comforting as there",
    words: [
      { text: "Tak", startSec: 108.0, endSec: 108.5 },
      { text: "ada", startSec: 108.5, endSec: 109.05 },
      { text: "tempat", startSec: 109.05, endSec: 109.8 },
      { text: "seindah", startSec: 109.8, endSec: 110.5 },
      { text: "di", startSec: 110.5, endSec: 110.9 },
      { text: "sana", startSec: 110.9, endSec: 111.45, highlight: true, tone: "warm" },
    ],
  },
  {
    id: "pl-l17",
    startSec: 111.6,
    endSec: 117.5,
    breakAfterIndex: 1,
    englishSub: "I keep searching, and finally found my way home",
    words: [
      { text: "Aku", startSec: 111.7, endSec: 112.4 },
      { text: "mencari,", startSec: 112.4, endSec: 113.85, highlight: true, tone: "gold" },
      { text: "terus", startSec: 113.85, endSec: 114.65 },
      { text: "mencari", startSec: 114.65, endSec: 115.85 },
      { text: "arah", startSec: 115.85, endSec: 117.35, highlight: true, tone: "gold" },
    ],
  },
];
