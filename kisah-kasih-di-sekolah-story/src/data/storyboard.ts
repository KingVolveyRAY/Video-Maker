export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 81;
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 4860

// Silky 60 FPS crossfade & tail overlap to prevent any jump cuts
export const CROSSFADE_FRAMES = 39; // 0.65s cubic dissolve
export const TAIL_BUFFER_FRAMES = 12; // 0.20s post-cut buffer

export interface SceneDef {
  id: number;
  key: string;
  startSec: number;
  endSec: number;
  chapterLabel: string;
  paperTone: "corridor" | "notebook" | "chalkboard" | "sunset";
}

export const SCENES: readonly SceneDef[] = [
  { id: 1, key: "corridor-hook", startSec: 0.0, endSec: 6.6, chapterLabel: "01 • Sudut Sekolah", paperTone: "corridor" },
  { id: 2, key: "red-ants-intro", startSec: 6.6, endSec: 13.8, chapterLabel: "02 • Semut Merah", paperTone: "corridor" },
  { id: 3, key: "suspicious-ants", startSec: 13.8, endSec: 20.6, chapterLabel: "03 • Barisan Dinding", paperTone: "notebook" },
  { id: 4, key: "ant-interrogation", startSec: 20.6, endSec: 28.8, chapterLabel: "04 • Penuh Tanya", paperTone: "corridor" },
  { id: 5, key: "waiting-answer", startSec: 28.8, endSec: 34.6, chapterLabel: "05 • Menanti Pacar", paperTone: "corridor" },
  { id: 6, key: "secret-note", startSec: 34.6, endSec: 39.2, chapterLabel: "06 • Surat Lipat", paperTone: "notebook" },
  { id: 7, key: "request-highlight", startSec: 39.2, endSec: 47.9, chapterLabel: "★ Request Penonton", paperTone: "chalkboard" },
  { id: 8, key: "schoolyard-walk", startSec: 47.9, endSec: 56.0, chapterLabel: "08 • Halaman Sekolah", paperTone: "corridor" },
  { id: 9, key: "classroom-notes", startSec: 56.0, endSec: 62.6, chapterLabel: "09 • Bangku Kayu", paperTone: "chalkboard" },
  { id: 10, key: "golden-gate", startSec: 62.6, endSec: 69.5, chapterLabel: "10 • Gerbang Sore", paperTone: "sunset" },
  { id: 11, key: "yearbook-scrapbook", startSec: 69.5, endSec: 75.6, chapterLabel: "11 • Album '87", paperTone: "notebook" },
  { id: 12, key: "chime-outro", startSec: 75.6, endSec: 81.0, chapterLabel: "12 • Kisah Kasih", paperTone: "chalkboard" },
];

export interface LyricWord {
  text: string;
  at: number; // exact timestamp in seconds
  accent?: boolean;
  lineBreakAfter?: boolean;
}

export interface LyricLine {
  start: number;
  end: number;
  words: LyricWord[];
  badge?: string;
}

export const SCHOOL_LYRICS: readonly LyricLine[] = [
  {
    start: 1.75,
    end: 6.35,
    words: [
      { text: "Malu", at: 1.85, accent: true },
      { text: "aku", at: 3.15 },
      { text: "malu", at: 3.85, accent: true },
    ],
  },
  {
    start: 8.1,
    end: 12.85,
    words: [
      { text: "Pada", at: 8.2 },
      { text: "semut", at: 9.45, accent: true },
      { text: "merah", at: 10.45, accent: true },
    ],
  },
  {
    start: 14.2,
    end: 17.5,
    words: [
      { text: "Yang", at: 14.3 },
      { text: "berbaris", at: 14.95, accent: true },
      { text: "di", at: 16.05 },
      { text: "dinding", at: 16.4 },
    ],
  },
  {
    start: 17.52,
    end: 20.8,
    words: [
      { text: "Menatapku", at: 17.55 },
      { text: "curiga", at: 19.35, accent: true },
    ],
  },
  {
    start: 20.82,
    end: 23.9,
    words: [
      { text: "Seakan", at: 20.85 },
      { text: "penuh", at: 22.1 },
      { text: "tanya", at: 22.85, accent: true },
    ],
  },
  {
    start: 23.92,
    end: 28.65,
    words: [
      { text: "Sedang", at: 23.95 },
      { text: "apa", at: 25.0, accent: true },
      { text: "di", at: 25.7 },
      { text: "sini", at: 26.25 },
    ],
  },
  {
    start: 30.0,
    end: 34.55,
    words: [
      { text: "Menanti", at: 30.1 },
      { text: "pacar", at: 31.3, accent: true },
      { text: "jawabku", at: 32.15 },
    ],
  },
  {
    start: 39.15,
    end: 43.4,
    badge: "★ Request Penonton",
    words: [
      { text: "Sungguh", at: 39.25 },
      { text: "aneh", at: 40.35, accent: true },
      { text: "tapi", at: 41.2 },
      { text: "nyata", at: 41.8, accent: true },
    ],
  },
  {
    start: 43.42,
    end: 48.0,
    badge: "★ Request Penonton",
    words: [
      { text: "Takkan", at: 43.5, accent: true },
      { text: "terlupa", at: 44.85, accent: true },
    ],
  },
  {
    start: 48.45,
    end: 53.0,
    words: [
      { text: "Kisah", at: 48.6, accent: true },
      { text: "kasih", at: 49.7, accent: true },
      { text: "di", at: 50.65 },
      { text: "sekolah", at: 51.05 },
    ],
  },
  {
    start: 53.1,
    end: 56.1,
    words: [
      { text: "Dengan", at: 53.2 },
      { text: "si", at: 54.4 },
      { text: "dia", at: 54.85, accent: true },
    ],
  },
  {
    start: 56.12,
    end: 59.4,
    words: [
      { text: "Tiada", at: 56.15 },
      { text: "masa", at: 57.1 },
      { text: "paling", at: 57.85 },
      { text: "indah", at: 58.35, accent: true },
    ],
  },
  {
    start: 59.42,
    end: 62.65,
    words: [
      { text: "Masa-masa", at: 59.45, accent: true },
      { text: "di", at: 60.95 },
      { text: "sekolah", at: 61.3, accent: true },
    ],
  },
  {
    start: 62.68,
    end: 65.85,
    words: [
      { text: "Tiada", at: 62.7 },
      { text: "kisah", at: 63.65 },
      { text: "paling", at: 64.4 },
      { text: "indah", at: 64.9, accent: true },
    ],
  },
  {
    start: 65.88,
    end: 69.65,
    badge: "★ Putih Abu-Abu '87",
    words: [
      { text: "Kisah", at: 65.9, accent: true },
      { text: "kasih", at: 66.85, accent: true },
      { text: "di", at: 67.55 },
      { text: "sekolah", at: 67.9, accent: true },
    ],
  },
];
