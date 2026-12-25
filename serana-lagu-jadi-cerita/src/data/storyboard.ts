export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 60;
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 1800 frames

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  /** Key emotional word gets the signature @lagujadicerita wavy golden underline */
  highlight?: boolean;
  /** Optional crimson-coral emphasis for painful words like 'membenci' */
  tone?: "gold" | "crimson";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  englishSub: string;
  /** Split line into two rows after word index (inclusive) for clean mobile framing */
  breakAfterIndex?: number;
}

export interface SceneTiming {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

/**
 * 8-Scene Emotional Storyboard locked to public/serana-story.mp3 (60.0s, chorus drop at 29.35s)
 */
export const SCENES: SceneTiming[] = [
  { id: "scene-1-menepi", title: "Menepi di Senja Hujan", startSec: 0.0, endSec: 7.3 },
  { id: "scene-2-cafe", title: "Melihatmu Bahagia dari Jauh", startSec: 7.3, endSec: 14.6 },
  { id: "scene-3-pengganti", title: "Sang Pengganti & Hati Retak", startSec: 14.6, endSec: 21.9 },
  { id: "scene-4-surrender", title: "Perahu Kertas & Mengikhlaskan", startSec: 21.9, endSec: 29.35 },
  { id: "scene-5-melupakan", title: "Kenangan Menjadi Debu Bintang", startSec: 29.35, endSec: 36.4 },
  { id: "scene-6-dewasa", title: "Cermin & Belajar Dewasa", startSec: 36.4, endSec: 44.0 },
  { id: "scene-7-merelakan", title: "Lentera Langit di Atas Laut", startSec: 44.0, endSec: 51.1 },
  { id: "scene-8-sempurna", title: "Fajar Baru & Hati yang Pulih", startSec: 51.1, endSec: 60.0 },
];

/**
 * Exact word-by-word karaoke timestamps matched to public/serana-story.mp3
 */
export const LYRIC_LINES: LyricLine[] = [
  {
    id: "line-1",
    startSec: 0.45,
    endSec: 7.2,
    breakAfterIndex: 2,
    englishSub: "Let me step aside if you're never coming back",
    words: [
      { text: "Biarkan", startSec: 0.55, endSec: 1.7 },
      { text: "ku", startSec: 1.7, endSec: 2.1 },
      { text: "menepi", startSec: 2.1, endSec: 3.55, highlight: true },
      { text: "jika", startSec: 3.55, endSec: 4.1 },
      { text: "kau", startSec: 4.1, endSec: 4.65 },
      { text: "takkan", startSec: 4.65, endSec: 5.35 },
      { text: "kembali", startSec: 5.35, endSec: 7.05 },
    ],
  },
  {
    id: "line-2",
    startSec: 7.25,
    endSec: 14.55,
    breakAfterIndex: 3,
    englishSub: "And convince me you've found what you were searching for",
    words: [
      { text: "Dan", startSec: 7.3, endSec: 7.7 },
      { text: "yakinkanku", startSec: 7.7, endSec: 9.35 },
      { text: "bahwa", startSec: 9.35, endSec: 10.1 },
      { text: "kau", startSec: 10.1, endSec: 10.75 },
      { text: "telah", startSec: 10.75, endSec: 11.2 },
      { text: "temukan", startSec: 11.2, endSec: 12.25 },
      { text: "yang", startSec: 12.25, endSec: 12.75 },
      { text: "kau", startSec: 12.75, endSec: 13.15 },
      { text: "cari", startSec: 13.15, endSec: 14.45, highlight: true },
    ],
  },
  {
    id: "line-3",
    startSec: 14.6,
    endSec: 21.85,
    breakAfterIndex: 2,
    englishSub: "Allow me to resent the one who took my place",
    words: [
      { text: "Izinkan", startSec: 14.7, endSec: 16.0 },
      { text: "ku", startSec: 16.0, endSec: 16.45 },
      { text: "membenci", startSec: 16.45, endSec: 18.0, highlight: true, tone: "crimson" },
      { text: "pada", startSec: 18.0, endSec: 18.75 },
      { text: "sang", startSec: 18.75, endSec: 19.35 },
      { text: "pengganti", startSec: 19.35, endSec: 21.75, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "line-4",
    startSec: 21.95,
    endSec: 29.25,
    breakAfterIndex: 3,
    englishSub: "And assure me that you've found the happiness you sought",
    words: [
      { text: "Dan", startSec: 22.05, endSec: 22.5 },
      { text: "yakinkanku", startSec: 22.5, endSec: 24.15 },
      { text: "bahwa", startSec: 24.15, endSec: 24.95 },
      { text: "kau", startSec: 24.95, endSec: 25.6 },
      { text: "telah", startSec: 25.6, endSec: 26.05 },
      { text: "temukan", startSec: 26.05, endSec: 27.15 },
      { text: "yang", startSec: 27.15, endSec: 27.65 },
      { text: "kau", startSec: 27.65, endSec: 28.05 },
      { text: "cari", startSec: 28.05, endSec: 29.15, highlight: true },
    ],
  },
  {
    id: "line-5",
    startSec: 29.35,
    endSec: 36.15,
    breakAfterIndex: 2,
    englishSub: "Tell me how to forget you",
    words: [
      { text: "Beri", startSec: 29.45, endSec: 30.1 },
      { text: "tahu", startSec: 30.1, endSec: 30.8 },
      { text: "aku", startSec: 30.8, endSec: 31.8 },
      { text: "cara", startSec: 31.8, endSec: 32.8 },
      { text: "melupakanmu", startSec: 32.8, endSec: 35.85, highlight: true },
    ],
  },
  {
    id: "line-6",
    startSec: 36.2,
    endSec: 43.9,
    breakAfterIndex: 2,
    englishSub: "Just like how you taught me to grow up",
    words: [
      { text: "Seperti", startSec: 36.3, endSec: 37.6 },
      { text: "kau", startSec: 37.6, endSec: 38.15 },
      { text: "ajarkanku", startSec: 38.15, endSec: 40.25 },
      { text: "dewasa", startSec: 40.25, endSec: 43.7, highlight: true },
    ],
  },
  {
    id: "line-7",
    startSec: 44.0,
    endSec: 50.9,
    breakAfterIndex: 2,
    englishSub: "Tell me how to let you go",
    words: [
      { text: "Beri", startSec: 44.1, endSec: 44.75 },
      { text: "tahu", startSec: 44.75, endSec: 45.45 },
      { text: "aku", startSec: 45.45, endSec: 46.4 },
      { text: "cara", startSec: 46.4, endSec: 47.45 },
      { text: "merelakanmu", startSec: 47.45, endSec: 50.65, highlight: true },
    ],
  },
  {
    id: "line-8",
    startSec: 50.95,
    endSec: 58.9,
    breakAfterIndex: 2,
    englishSub: "Just as you taught me to always be whole",
    words: [
      { text: "Seperti", startSec: 51.05, endSec: 52.3 },
      { text: "kau", startSec: 52.3, endSec: 52.85 },
      { text: "ajarkanku", startSec: 52.85, endSec: 54.85 },
      { text: "untuk", startSec: 54.85, endSec: 55.6 },
      { text: "selalu", startSec: 55.6, endSec: 56.45 },
      { text: "sempurna", startSec: 56.45, endSec: 58.7, highlight: true },
    ],
  },
];
