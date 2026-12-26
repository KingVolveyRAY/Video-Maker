export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 120;
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 7200 frames at 60 FPS

/** Long silky matched-motion overlap crossfade (1.10s = 66 frames at 60 FPS) */
export const CROSSFADE_FRAMES = 66;
/** Extra tail frames outgoing scene keeps animating behind incoming scene after incoming hits 1.0 */
export const TAIL_BUFFER_FRAMES = 14;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  /** Emotional keyword gets the signature smooth wavy underline */
  highlight?: boolean;
  /** Gold for nostalgic/celestial warmth, crimson for heartache/wounds */
  tone?: "gold" | "crimson";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  englishSub: string;
  /** Split into two balanced rows after word index (inclusive) */
  breakAfterIndex?: number;
}

export interface SceneTiming {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

/**
 * 10 Continuous Story Chapters locked to public/duka-story.mp3 (120.0s, 68.5 BPM)
 * Zero dead frames, zero jump cuts: every boundary dissolves over 66 frames (1.10s)
 * with continuous global atmosphere and matched camera flow.
 */
export const SCENES: SceneTiming[] = [
  { id: "s01-balcony-grief", title: "Overture & Kepedihan di Balkon Hujan", startSec: 0.0, endSec: 14.0 },
  { id: "s02-cracked-heart", title: "Terhempas ke Dalam Retaknya Hati", startSec: 14.0, endSec: 21.5 },
  { id: "s03-tears-carved", title: "Air Mata & Perih yang Terukir", startSec: 21.5, endSec: 35.8 },
  { id: "s04-parting-chimes", title: "Lonceng Kenangan & Saat Engkau Pergi", startSec: 35.8, endSec: 46.1 },
  { id: "s05-broken-wings", title: "Sayap Cahaya yang Patah", startSec: 46.1, endSec: 53.3 },
  { id: "s06-search-stars", title: "Tak Bisa Terbang & Mencari Bintang", startSec: 53.3, endSec: 67.6 },
  { id: "s07-waking-dream", title: "Terjaga dari Mimpi tentangmu", startSec: 67.6, endSec: 81.9 },
  { id: "s08-tears-lake", title: "Danau Air Mata & Kuatnya Rindu", startSec: 81.9, endSec: 96.5 },
  { id: "s09-warm-shadow", title: "Indah Bayangmu & Canda Tawamu", startSec: 96.5, endSec: 107.8 },
  { id: "s10-beautiful-sorrow", title: "Indahnya Duka dalam Kenangan Kita", startSec: 107.8, endSec: 120.0 },
];

/**
 * Exact millisecond-aligned word-by-word karaoke cues synchronized to public/duka-story.mp3
 */
export const LYRIC_LINES: LyricLine[] = [
  {
    id: "dk-01",
    startSec: 7.25,
    endSec: 13.95,
    breakAfterIndex: 2,
    englishSub: "You tear me apart with this unbearable sorrow",
    words: [
      { text: "Kau", startSec: 7.4, endSec: 7.95 },
      { text: "membunuhku", startSec: 7.95, endSec: 9.35, highlight: true, tone: "crimson" },
      { text: "dengan", startSec: 9.35, endSec: 10.15 },
      { text: "kepedihan", startSec: 10.15, endSec: 11.95, highlight: true, tone: "crimson" },
      { text: "ini", startSec: 11.95, endSec: 13.7 },
    ],
  },
  {
    id: "dk-02",
    startSec: 14.1,
    endSec: 21.25,
    breakAfterIndex: 3,
    englishSub: "You cast me down into the fractures of my heart",
    words: [
      { text: "Kau", startSec: 14.25, endSec: 14.8 },
      { text: "hempaskanku", startSec: 14.8, endSec: 16.3 },
      { text: "ke", startSec: 16.3, endSec: 16.7 },
      { text: "dalam", startSec: 16.7, endSec: 17.55 },
      { text: "retaknya", startSec: 17.55, endSec: 19.1, highlight: true, tone: "crimson" },
      { text: "hati", startSec: 19.1, endSec: 21.05, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "dk-03",
    startSec: 21.4,
    endSec: 25.25,
    breakAfterIndex: 2,
    englishSub: "Until even tears can no longer",
    words: [
      { text: "Hingga", startSec: 21.55, endSec: 22.45 },
      { text: "air", startSec: 22.45, endSec: 23.0 },
      { text: "mata", startSec: 23.0, endSec: 23.8, highlight: true, tone: "gold" },
      { text: "tak", startSec: 23.8, endSec: 24.25 },
      { text: "mampu", startSec: 24.25, endSec: 25.15 },
    ],
  },
  {
    id: "dk-04",
    startSec: 25.3,
    endSec: 28.45,
    englishSub: "Paint the ache left behind",
    words: [
      { text: "Tuk", startSec: 25.35, endSec: 25.75 },
      { text: "melukiskan", startSec: 25.75, endSec: 27.15 },
      { text: "perih", startSec: 27.15, endSec: 28.35, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "dk-05",
    startSec: 28.5,
    endSec: 35.65,
    breakAfterIndex: 2,
    englishSub: "That you carved deep inside this heart",
    words: [
      { text: "Yang", startSec: 28.6, endSec: 29.05 },
      { text: "kau", startSec: 29.05, endSec: 29.6 },
      { text: "ukir", startSec: 29.6, endSec: 30.8, highlight: true, tone: "crimson" },
      { text: "dalam", startSec: 30.8, endSec: 31.85 },
      { text: "hati", startSec: 31.85, endSec: 33.3, highlight: true, tone: "crimson" },
      { text: "ini", startSec: 33.3, endSec: 35.4 },
    ],
  },
  {
    id: "dk-06",
    startSec: 39.25,
    endSec: 46.0,
    breakAfterIndex: 2,
    englishSub: "You shattered my world the moment you walked away",
    words: [
      { text: "Kau", startSec: 39.4, endSec: 39.95 },
      { text: "hancurkan", startSec: 39.95, endSec: 41.45, highlight: true, tone: "crimson" },
      { text: "diriku", startSec: 41.45, endSec: 42.75 },
      { text: "saat", startSec: 42.75, endSec: 43.55 },
      { text: "engkau", startSec: 43.55, endSec: 44.45 },
      { text: "pergi", startSec: 44.45, endSec: 45.85, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-07",
    startSec: 46.1,
    endSec: 53.1,
    breakAfterIndex: 2,
    englishSub: "After you broke these fragile wings of mine",
    words: [
      { text: "Setelah", startSec: 46.25, endSec: 47.45 },
      { text: "kau", startSec: 47.45, endSec: 48.0 },
      { text: "patahkan", startSec: 48.0, endSec: 49.45, highlight: true, tone: "crimson" },
      { text: "sayap", startSec: 49.45, endSec: 50.85, highlight: true, tone: "gold" },
      { text: "ini", startSec: 50.85, endSec: 52.9 },
    ],
  },
  {
    id: "dk-08",
    startSec: 53.25,
    endSec: 56.85,
    englishSub: "So that I will never be able",
    words: [
      { text: "Hingga", startSec: 53.4, endSec: 54.35 },
      { text: "ku", startSec: 54.35, endSec: 54.85 },
      { text: "takkan", startSec: 54.85, endSec: 55.65 },
      { text: "bisa", startSec: 55.65, endSec: 56.75 },
    ],
  },
  {
    id: "dk-09",
    startSec: 56.9,
    endSec: 60.4,
    englishSub: "To soar high into the sky again",
    words: [
      { text: "Tuk", startSec: 56.95, endSec: 57.4 },
      { text: "terbang", startSec: 57.4, endSec: 58.35, highlight: true, tone: "gold" },
      { text: "tinggi", startSec: 58.35, endSec: 59.35 },
      { text: "lagi", startSec: 59.35, endSec: 60.3 },
    ],
  },
  {
    id: "dk-10",
    startSec: 60.5,
    endSec: 63.65,
    englishSub: "And search among the stars",
    words: [
      { text: "Dan", startSec: 60.6, endSec: 61.15 },
      { text: "mencari", startSec: 61.15, endSec: 62.35 },
      { text: "bintang", startSec: 62.35, endSec: 63.55, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-11",
    startSec: 63.7,
    endSec: 67.5,
    englishSub: "For one that could ever replace you",
    words: [
      { text: "Yang", startSec: 63.75, endSec: 64.15 },
      { text: "dapat", startSec: 64.15, endSec: 64.95 },
      { text: "menggantikanmu", startSec: 64.95, endSec: 67.35, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-12",
    startSec: 67.55,
    endSec: 71.0,
    breakAfterIndex: 1,
    englishSub: "Even until now I am still trying",
    words: [
      { text: "Sampai", startSec: 67.65, endSec: 68.4 },
      { text: "kini", startSec: 68.4, endSec: 69.1 },
      { text: "masih", startSec: 69.1, endSec: 69.85 },
      { text: "kucoba", startSec: 69.85, endSec: 70.9, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-13",
    startSec: 71.05,
    endSec: 74.4,
    breakAfterIndex: 1,
    englishSub: "To wake up from this dream of mine",
    words: [
      { text: "Tuk", startSec: 71.15, endSec: 71.5 },
      { text: "terjaga", startSec: 71.5, endSec: 72.55, highlight: true, tone: "gold" },
      { text: "dari", startSec: 72.55, endSec: 73.2 },
      { text: "mimpiku", startSec: 73.2, endSec: 74.3, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-14",
    startSec: 74.45,
    endSec: 77.5,
    englishSub: "That keeps me blind to the truth",
    words: [
      { text: "Yang", startSec: 74.55, endSec: 74.95 },
      { text: "buatku", startSec: 74.95, endSec: 75.85 },
      { text: "tak", startSec: 75.85, endSec: 76.3 },
      { text: "sadar", startSec: 76.3, endSec: 77.4, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "dk-15",
    startSec: 77.55,
    endSec: 81.9,
    breakAfterIndex: 2,
    englishSub: "That you are no longer mine to hold",
    words: [
      { text: "Bahwa", startSec: 77.65, endSec: 78.3 },
      { text: "kau", startSec: 78.3, endSec: 78.8 },
      { text: "bukan", startSec: 78.8, endSec: 79.55, highlight: true, tone: "crimson" },
      { text: "lagi", startSec: 79.55, endSec: 80.25 },
      { text: "milikku", startSec: 80.25, endSec: 81.75, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "dk-16",
    startSec: 81.95,
    endSec: 85.3,
    breakAfterIndex: 2,
    englishSub: "Even though this heart will never",
    words: [
      { text: "Walau", startSec: 82.05, endSec: 82.75 },
      { text: "hati", startSec: 82.75, endSec: 83.4 },
      { text: "tak", startSec: 83.4, endSec: 83.85 },
      { text: "akan", startSec: 83.85, endSec: 84.45 },
      { text: "pernah", startSec: 84.45, endSec: 85.2, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-17",
    startSec: 85.35,
    endSec: 88.65,
    englishSub: "Be able to forget you",
    words: [
      { text: "Dapat", startSec: 85.45, endSec: 86.1 },
      { text: "melupakan", startSec: 86.1, endSec: 87.4, highlight: true, tone: "crimson" },
      { text: "dirimu", startSec: 87.4, endSec: 88.55, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-18",
    startSec: 88.7,
    endSec: 91.85,
    breakAfterIndex: 2,
    englishSub: "And every single teardrop",
    words: [
      { text: "Dan", startSec: 88.8, endSec: 89.2 },
      { text: "tiap", startSec: 89.2, endSec: 89.7 },
      { text: "tetes", startSec: 89.7, endSec: 90.3 },
      { text: "air", startSec: 90.3, endSec: 90.85 },
      { text: "mata", startSec: 90.85, endSec: 91.75, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-19",
    startSec: 91.9,
    endSec: 96.5,
    breakAfterIndex: 1,
    englishSub: "That falls only deepens my longing",
    words: [
      { text: "Yang", startSec: 91.95, endSec: 92.4 },
      { text: "jatuh", startSec: 92.4, endSec: 93.15 },
      { text: "kuatkan", startSec: 93.15, endSec: 94.35, highlight: true, tone: "gold" },
      { text: "rinduku", startSec: 94.35, endSec: 96.3, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-20",
    startSec: 96.55,
    endSec: 103.05,
    breakAfterIndex: 2,
    englishSub: "For your lovely silhouette, your laughter and smiles",
    words: [
      { text: "Pada", startSec: 96.65, endSec: 97.35 },
      { text: "indah", startSec: 97.35, endSec: 98.15 },
      { text: "bayangmu,", startSec: 98.15, endSec: 100.1, highlight: true, tone: "gold" },
      { text: "canda", startSec: 100.35, endSec: 101.35 },
      { text: "tawamu", startSec: 101.35, endSec: 102.95, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "dk-21",
    startSec: 103.1,
    endSec: 115.2,
    breakAfterIndex: 2,
    englishSub: "For the bittersweet beauty of sorrow inside our memories",
    words: [
      { text: "Pada", startSec: 103.2, endSec: 103.95 },
      { text: "indahnya", startSec: 103.95, endSec: 105.05 },
      { text: "duka", startSec: 105.05, endSec: 106.35, highlight: true, tone: "crimson" },
      { text: "dalam", startSec: 106.35, endSec: 107.6 },
      { text: "kenangan", startSec: 107.6, endSec: 109.75, highlight: true, tone: "gold" },
      { text: "kita", startSec: 109.75, endSec: 114.9, highlight: true, tone: "gold" },
    ],
  },
];
