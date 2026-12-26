export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 190; // Exact 3 min 10 sec full track (190.008s)
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 5700 frames at 30 FPS

/** Silky 1.20s (36f @ 30fps) matched-motion dissolve + 8f tail buffer (zero dark dips/jumps) */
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
 * 12 Seamless Full-Song Story Chapters covering 0.0s - 190.0s of For Revenge - Untuk Siapa?
 */
export const SCENES: SceneTiming[] = [
  { id: "us-01-overture", title: "Lilin di Ruang Sunyi (Piano Intro)", startSec: 0.0, endSec: 19.6 },
  { id: "us-02-menyita", title: "Menyita Bahagiamu Bukan Keinginanku", startSec: 19.6, endSec: 38.0 },
  { id: "us-03-nyalamu", title: "Menjaga Nyalamu Tetap Menyala", startSec: 38.0, endSec: 55.2 },
  { id: "us-04-cermin", title: "Cermin & Tak Berarti", startSec: 55.2, endSec: 74.6 },
  { id: "us-05-menukar", title: "Hadirnya & Menukar Tempat Ini", startSec: 74.6, endSec: 94.0 },
  { id: "us-06-pergi", title: "Saat Dia Di Sini, Ku Pergi", startSec: 94.0, endSec: 111.5 },
  { id: "us-07-bunga", title: "Kembali Merekah Seperti Bunga", startSec: 111.5, endSec: 121.0 },
  { id: "us-08-bayangan", title: "Usah Mengingatku & Tak Berharga", startSec: 121.0, endSec: 131.0 },
  { id: "us-09-badai", title: "Jeritan Langit (Aa-aa-aa)", startSec: 131.0, endSec: 148.5 },
  { id: "us-10-dunia", title: "Pernah Kau Beri Semua & Ambil Dunia", startSec: 148.5, endSec: 166.2 },
  { id: "us-11-untuk-siapa", title: "Untuk Siapa? (Lilin Sunyi)", startSec: 166.2, endSec: 180.8 },
  { id: "us-12-epilogue", title: "Asap Lilin & Penutup Sunyi", startSec: 180.8, endSec: 190.0 },
];

/**
 * Full-song word-by-word karaoke cues locked directly to public/untuk-siapa-full.mp3
 */
export const LYRIC_LINES: LyricLine[] = [
  {
    id: "us-l01",
    startSec: 19.7,
    endSec: 26.2,
    englishSub: "Taking away your happiness",
    words: [
      { text: "Menyita", startSec: 20.0, endSec: 22.0 },
      { text: "bahagiamu", startSec: 22.0, endSec: 25.8, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l02",
    startSec: 29.2,
    endSec: 36.2,
    englishSub: "Was never what I wished for",
    words: [
      { text: "Bukan", startSec: 29.5, endSec: 31.1 },
      { text: "keinginanku", startSec: 31.1, endSec: 35.8, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l03",
    startSec: 38.6,
    endSec: 45.2,
    englishSub: "Extinguishing your bright flame",
    words: [
      { text: "Memadamkan", startSec: 38.9, endSec: 41.3 },
      { text: "nyalamu", startSec: 41.3, endSec: 44.8, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l04",
    startSec: 47.8,
    endSec: 54.4,
    englishSub: "Was never my intention",
    words: [
      { text: "Bukanlah", startSec: 48.1, endSec: 50.2 },
      { text: "tujuanku", startSec: 50.2, endSec: 54.0, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l05",
    startSec: 55.7,
    endSec: 63.1,
    englishSub: "It is alright if right now",
    words: [
      { text: "Tak", startSec: 56.0, endSec: 57.2 },
      { text: "mengapa", startSec: 57.2, endSec: 60.0 },
      { text: "kini", startSec: 60.0, endSec: 62.7, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l06",
    startSec: 65.3,
    endSec: 74.2,
    englishSub: "I mean nothing anymore",
    words: [
      { text: "Aku", startSec: 65.6, endSec: 67.6 },
      { text: "tak", startSec: 67.6, endSec: 69.2 },
      { text: "berarti", startSec: 69.2, endSec: 73.8, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l07",
    startSec: 75.0,
    endSec: 82.6,
    breakAfterIndex: 1,
    englishSub: "If their presence is what you have been waiting for",
    words: [
      { text: "Bila", startSec: 75.3, endSec: 76.5 },
      { text: "hadirnya", startSec: 76.5, endSec: 78.6, highlight: true, tone: "gold" },
      { text: "yang", startSec: 78.6, endSec: 79.4 },
      { text: "kau", startSec: 79.4, endSec: 80.1 },
      { text: "nanti", startSec: 80.1, endSec: 82.2, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l08",
    startSec: 84.6,
    endSec: 93.4,
    breakAfterIndex: 2,
    englishSub: "Let me be the one to trade away this place",
    words: [
      { text: "Biarlah", startSec: 84.9, endSec: 86.5 },
      { text: "ku", startSec: 86.5, endSec: 87.2 },
      { text: "yang", startSec: 87.2, endSec: 87.9 },
      { text: "menukar", startSec: 87.9, endSec: 89.8, highlight: true, tone: "rose" },
      { text: "tempat", startSec: 89.8, endSec: 91.2, highlight: true, tone: "gold" },
      { text: "ini", startSec: 91.2, endSec: 93.0 },
    ],
  },
  {
    id: "us-l09",
    startSec: 94.3,
    endSec: 101.2,
    breakAfterIndex: 2,
    englishSub: "And the moment they arrive right here",
    words: [
      { text: "Dan", startSec: 94.6, endSec: 95.4 },
      { text: "saat", startSec: 95.4, endSec: 96.8 },
      { text: "dia", startSec: 96.8, endSec: 97.9, highlight: true, tone: "gold" },
      { text: "di", startSec: 97.9, endSec: 98.6 },
      { text: "sini", startSec: 98.6, endSec: 100.8 },
    ],
  },
  {
    id: "us-l10",
    startSec: 103.0,
    endSec: 109.6,
    englishSub: "I promise you I will walk away",
    words: [
      { text: "Ku", startSec: 103.3, endSec: 104.2 },
      { text: "pastikan", startSec: 104.2, endSec: 106.2 },
      { text: "ku", startSec: 106.2, endSec: 107.0 },
      { text: "pergi", startSec: 107.0, endSec: 109.2, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l11",
    startSec: 111.4,
    endSec: 116.05,
    breakAfterIndex: 1,
    englishSub: "If it can erase all of your sorrow",
    words: [
      { text: "Jika", startSec: 111.6, endSec: 112.5 },
      { text: "bisa", startSec: 112.5, endSec: 113.3 },
      { text: "menghilangkan", startSec: 113.3, endSec: 114.8 },
      { text: "lara", startSec: 114.8, endSec: 115.9, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l12",
    startSec: 116.1,
    endSec: 120.85,
    breakAfterIndex: 1,
    englishSub: "So you can bloom vibrantly again like a flower",
    words: [
      { text: "Kembali", startSec: 116.2, endSec: 117.3 },
      { text: "merekah", startSec: 117.3, endSec: 118.4, highlight: true, tone: "gold" },
      { text: "seperti", startSec: 118.4, endSec: 119.5 },
      { text: "bunga", startSec: 119.5, endSec: 120.7, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l13",
    startSec: 120.9,
    endSec: 125.65,
    breakAfterIndex: 1,
    englishSub: "No need to remember that I ever existed",
    words: [
      { text: "Usah", startSec: 121.0, endSec: 122.0 },
      { text: "mengingatku", startSec: 122.0, endSec: 123.6, highlight: true, tone: "rose" },
      { text: "pernah", startSec: 123.6, endSec: 124.5 },
      { text: "ada", startSec: 124.5, endSec: 125.5 },
    ],
  },
  {
    id: "us-l14",
    startSec: 125.7,
    endSec: 131.0,
    breakAfterIndex: 1,
    englishSub: "Because I am certain I am not worthy",
    words: [
      { text: "Karena", startSec: 125.8, endSec: 126.7 },
      { text: "kuyakin", startSec: 126.7, endSec: 128.0 },
      { text: "ku", startSec: 128.0, endSec: 128.5 },
      { text: "tak", startSec: 128.5, endSec: 129.3, highlight: true, tone: "rose" },
      { text: "berharga", startSec: 129.3, endSec: 130.9, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l15",
    startSec: 131.1,
    endSec: 137.5,
    englishSub: "Letting the aching silence echo across the sky",
    words: [{ text: "Aa-aa-aa", startSec: 131.2, endSec: 137.2, highlight: true, tone: "gold" }],
  },
  {
    id: "us-l16",
    startSec: 137.7,
    endSec: 140.6,
    englishSub: "Not worthy at all",
    words: [
      { text: "Tak", startSec: 137.9, endSec: 138.9, highlight: true, tone: "rose" },
      { text: "berharga", startSec: 138.9, endSec: 140.5, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l17",
    startSec: 140.7,
    endSec: 148.2,
    englishSub: "Holding onto nothing as the storm breaks",
    words: [{ text: "Aa-aa-aa", startSec: 140.8, endSec: 147.9, highlight: true, tone: "gold" }],
  },
  {
    id: "us-l18",
    startSec: 148.5,
    endSec: 153.45,
    breakAfterIndex: 1,
    englishSub: "Once you gave me everything",
    words: [
      { text: "Pernah", startSec: 148.7, endSec: 149.7 },
      { text: "kau", startSec: 149.7, endSec: 150.4 },
      { text: "beri", startSec: 150.4, endSec: 151.4 },
      { text: "semua", startSec: 151.4, endSec: 153.3, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l19",
    startSec: 153.5,
    endSec: 158.25,
    breakAfterIndex: 1,
    englishSub: "Once you took my whole world away",
    words: [
      { text: "Pernah", startSec: 153.6, endSec: 154.5 },
      { text: "kau", startSec: 154.5, endSec: 155.2 },
      { text: "ambil", startSec: 155.2, endSec: 156.3, highlight: true, tone: "rose" },
      { text: "dunia", startSec: 156.3, endSec: 158.1, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l20",
    startSec: 158.3,
    endSec: 165.9,
    englishSub: "Without me ever asking once",
    words: [
      { text: "Tanpa", startSec: 158.4, endSec: 159.5 },
      { text: "pernah", startSec: 159.5, endSec: 161.2 },
      { text: "kubertanya", startSec: 161.2, endSec: 165.5, highlight: true, tone: "rose" },
    ],
  },
  {
    id: "us-l21",
    startSec: 166.3,
    endSec: 171.4,
    englishSub: "For whom was it all?",
    words: [
      { text: "Untuk", startSec: 166.5, endSec: 167.8 },
      { text: "siapa?", startSec: 167.8, endSec: 170.8, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "us-l22",
    startSec: 174.9,
    endSec: 180.8,
    englishSub: "For whom?",
    words: [
      { text: "Untuk", startSec: 175.1, endSec: 176.5 },
      { text: "siapa?", startSec: 176.5, endSec: 180.2, highlight: true, tone: "rose" },
    ],
  },
];
