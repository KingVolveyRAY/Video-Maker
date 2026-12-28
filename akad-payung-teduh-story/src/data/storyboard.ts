export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 84; // Exact 02:46.3 -> 04:10.3 uncut pre-chorus + chorus + proposal + brass outro
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 5040 frames @ 60 FPS

/** Silky 0.65s (39 frames @ 60fps) matched-motion dissolve + 12f overlap tail buffer */
export const CROSSFADE_FRAMES = 39;
export const TAIL_BUFFER_FRAMES = 12;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  accent?: "honey" | "rose" | "italic";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  /** Optional short poetic mood line or highlight badge */
  note?: string;
  breakAfterIndex?: number;
}

export interface SceneChapter {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

/**
 * 13 Joyful Sunlit Botanical 60 FPS Story Chapters (4.5s - 10.6s max, zero static 10s holds!)
 */
export const SCENES: SceneChapter[] = [
  { id: "ak-01-request", title: "Viewer Request Hook & Park Bench", startSec: 0.0, endSec: 4.8 },
  { id: "ak-02-honest", title: "Sincere Words in Sunlit Park", startSec: 4.8, endSec: 9.1 },
  { id: "ak-03-stickynote", title: "Reassurance Sticky Note", startSec: 9.1, endSec: 13.9 },
  { id: "ak-04-jasmine", title: "Jasmine Blossom Behind Her Ear", startSec: 13.9, endSec: 20.6 },
  { id: "ak-05-savedate", title: "Save The Date Scrapbook Card", startSec: 20.6, endSec: 25.7 },
  { id: "ak-06-bouquet", title: "White Jasmine Bouquet Promise", startSec: 25.7, endSec: 31.0 },
  { id: "ak-07-umbrella", title: "Sun to Rain Under One Yellow Umbrella", startSec: 31.0, endSec: 36.2 },
  { id: "ak-08-meadowrun", title: "REQUEST: Berlarian Ke Sana Kemari & Tertawa", startSec: 36.2, endSec: 42.1 },
  { id: "ak-09-autumn", title: "Golden Autumn Leaves", startSec: 42.1, endSec: 47.0 },
  { id: "ak-10-protect", title: "Protective Promise", startSec: 47.0, endSec: 52.2 },
  { id: "ak-11-embrace", title: "Eternal Embrace Under Blossoming Tree", startSec: 52.2, endSec: 62.8 },
  { id: "ak-12-proposal", title: "The Proposal & Dramatic Silence: Istriku", startSec: 62.8, endSec: 77.6 },
  { id: "ak-13-brassoutro", title: "Trumpet Brass Celebration & Next Request CTA", startSec: 77.6, endSec: 84.0 },
];

/**
 * Exact millisecond-aligned lyrics for public/akad-climax.mp3 (02:46.3 -> 04:10.3)
 */
export const AKAD_LYRICS: LyricLine[] = [
  {
    id: "ak-l01",
    startSec: 0.1,
    endSec: 4.3,
    breakAfterIndex: 2,
    words: [
      { text: "Namun,", startSec: 0.15, endSec: 0.85 },
      { text: "bila", startSec: 0.85, endSec: 1.45 },
      { text: "kau", startSec: 1.45, endSec: 1.9 },
      { text: "ingin", startSec: 1.9, endSec: 2.55, accent: "honey" },
      { text: "sendiri", startSec: 2.55, endSec: 4.1, accent: "italic" },
    ],
  },
  {
    id: "ak-l02",
    startSec: 4.85,
    endSec: 9.05,
    breakAfterIndex: 1,
    words: [
      { text: "Cepat,", startSec: 4.9, endSec: 5.45, accent: "honey" },
      { text: "cepatlah,", startSec: 5.45, endSec: 6.4, accent: "honey" },
      { text: "sampaikan", startSec: 6.4, endSec: 7.55 },
      { text: "kepadaku", startSec: 7.55, endSec: 9.0, accent: "rose" },
    ],
  },
  {
    id: "ak-l03",
    startSec: 9.1,
    endSec: 13.0,
    words: [
      { text: "Agar", startSec: 9.15, endSec: 9.7 },
      { text: "ku", startSec: 9.7, endSec: 10.1 },
      { text: "tak", startSec: 10.1, endSec: 10.55 },
      { text: "berharap", startSec: 10.55, endSec: 12.65, accent: "italic" },
    ],
  },
  {
    id: "ak-l04",
    startSec: 14.0,
    endSec: 19.6,
    words: [
      { text: "Dan", startSec: 14.1, endSec: 14.55 },
      { text: "buat", startSec: 14.55, endSec: 15.15 },
      { text: "kau", startSec: 15.15, endSec: 15.65 },
      { text: "bersedih", startSec: 15.65, endSec: 19.3, accent: "rose" },
    ],
  },
  {
    id: "ak-l05",
    startSec: 20.7,
    endSec: 25.3,
    breakAfterIndex: 2,
    words: [
      { text: "Bila", startSec: 20.8, endSec: 21.5 },
      { text: "nanti", startSec: 21.5, endSec: 22.35, accent: "honey" },
      { text: "saatnya", startSec: 22.35, endSec: 23.35 },
      { text: "t'lah", startSec: 23.35, endSec: 23.9 },
      { text: "tiba", startSec: 23.9, endSec: 25.05, accent: "italic" },
    ],
  },
  {
    id: "ak-l06",
    startSec: 25.7,
    endSec: 30.9,
    breakAfterIndex: 2,
    words: [
      { text: "Ku", startSec: 25.8, endSec: 26.3 },
      { text: "ingin", startSec: 26.3, endSec: 26.95 },
      { text: "kau", startSec: 26.95, endSec: 27.45 },
      { text: "menjadi", startSec: 27.45, endSec: 28.55, accent: "honey" },
      { text: "istriku", startSec: 28.55, endSec: 30.8, accent: "italic" },
    ],
  },
  {
    id: "ak-l07",
    startSec: 31.0,
    endSec: 36.15,
    breakAfterIndex: 1,
    words: [
      { text: "Berjalan", startSec: 31.1, endSec: 32.0 },
      { text: "bersamamu", startSec: 32.0, endSec: 33.15, accent: "honey" },
      { text: "dalam", startSec: 33.15, endSec: 33.8 },
      { text: "terik", startSec: 33.8, endSec: 34.45, accent: "honey" },
      { text: "dan", startSec: 34.45, endSec: 34.85 },
      { text: "hujan", startSec: 34.85, endSec: 36.1, accent: "italic" },
    ],
  },
  {
    id: "ak-l08",
    startSec: 36.2,
    endSec: 41.6,
    breakAfterIndex: 2,
    note: "★ Request Penonton",
    words: [
      { text: "Berlarian", startSec: 36.3, endSec: 37.35, accent: "honey" },
      { text: "ke", startSec: 37.35, endSec: 37.7 },
      { text: "sana", startSec: 37.7, endSec: 38.4, accent: "rose" },
      { text: "kemari", startSec: 38.4, endSec: 39.25, accent: "rose" },
      { text: "dan", startSec: 39.25, endSec: 39.65 },
      { text: "tertawa", startSec: 39.65, endSec: 41.35, accent: "italic" },
    ],
  },
  {
    id: "ak-l09",
    startSec: 42.1,
    endSec: 46.7,
    breakAfterIndex: 2,
    words: [
      { text: "Namun,", startSec: 42.2, endSec: 42.95 },
      { text: "bila", startSec: 42.95, endSec: 43.65 },
      { text: "saat", startSec: 43.65, endSec: 44.3 },
      { text: "berpisah", startSec: 44.3, endSec: 45.4, accent: "rose" },
      { text: "t'lah", startSec: 45.4, endSec: 45.85 },
      { text: "tiba", startSec: 45.85, endSec: 46.6, accent: "italic" },
    ],
  },
  {
    id: "ak-l10",
    startSec: 47.0,
    endSec: 52.1,
    breakAfterIndex: 1,
    words: [
      { text: "Izinkan", startSec: 47.1, endSec: 48.05, accent: "honey" },
      { text: "ku", startSec: 48.05, endSec: 48.55 },
      { text: "menjaga", startSec: 48.55, endSec: 49.75, accent: "honey" },
      { text: "dirimu", startSec: 49.75, endSec: 52.0, accent: "italic" },
    ],
  },
  {
    id: "ak-l11",
    startSec: 52.2,
    endSec: 57.55,
    breakAfterIndex: 2,
    words: [
      { text: "Berdua", startSec: 52.3, endSec: 53.25, accent: "honey" },
      { text: "menikmati", startSec: 53.25, endSec: 54.45 },
      { text: "pelukan", startSec: 54.45, endSec: 55.45, accent: "rose" },
      { text: "di", startSec: 55.45, endSec: 55.8 },
      { text: "ujung", startSec: 55.8, endSec: 56.45 },
      { text: "waktu", startSec: 56.45, endSec: 57.5, accent: "italic" },
    ],
  },
  {
    id: "ak-l12",
    startSec: 57.65,
    endSec: 62.7,
    breakAfterIndex: 1,
    words: [
      { text: "Sudilah", startSec: 57.75, endSec: 58.65, accent: "honey" },
      { text: "kau", startSec: 58.65, endSec: 59.15 },
      { text: "temani", startSec: 59.15, endSec: 60.35, accent: "rose" },
      { text: "diriku", startSec: 60.35, endSec: 62.6, accent: "italic" },
    ],
  },
  {
    id: "ak-l13",
    startSec: 63.0,
    endSec: 67.7,
    breakAfterIndex: 1,
    words: [
      { text: "Sudilah", startSec: 63.1, endSec: 64.0, accent: "honey" },
      { text: "kau", startSec: 64.0, endSec: 64.5 },
      { text: "menjadi", startSec: 64.5, endSec: 65.55 },
      { text: "temanku", startSec: 65.55, endSec: 67.6, accent: "italic" },
    ],
  },
  {
    id: "ak-l14",
    startSec: 68.1,
    endSec: 72.1,
    words: [
      { text: "Sudilah", startSec: 68.2, endSec: 69.15, accent: "honey" },
      { text: "kau", startSec: 69.15, endSec: 69.7 },
      { text: "menjadi...", startSec: 69.7, endSec: 71.95, accent: "italic" },
    ],
  },
  {
    id: "ak-l15",
    startSec: 75.35,
    endSec: 77.7,
    note: "★ SAH!",
    words: [
      { text: "Istriku", startSec: 75.5, endSec: 77.5, accent: "italic" },
    ],
  },
];
