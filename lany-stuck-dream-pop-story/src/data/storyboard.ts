export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 110;
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 6600

// Silky 60 FPS continuous cubic dissolve + post-cut tail buffer
export const CROSSFADE_FRAMES = 39; // 0.65s
export const TAIL_BUFFER_FRAMES = 12;

export interface StuckSceneDef {
  id: number;
  key: string;
  startSec: number;
  endSec: number;
  label: string;
}

export const STUCK_SCENES: readonly StuckSceneDef[] = [
  { id: 1, key: "sleep-call-split", startSec: 0.0, endSec: 6.1, label: "01 • 03:42 AM Call" },
  { id: 2, key: "stay-on-line", startSec: 6.1, endSec: 11.2, label: "02 • Stay On The Line" },
  { id: 3, key: "worst-fear", startSec: 11.2, endSec: 16.4, label: "03 • My Worst Fear" },
  { id: 4, key: "moved-on-split", startSec: 16.4, endSec: 22.8, label: "04 • Still Wanna Stay" },
  { id: 5, key: "stuck-orbit", startSec: 22.8, endSec: 30.8, label: "05 • Stuck On You" },
  { id: 6, key: "coastal-drive", startSec: 30.8, endSec: 38.4, label: "06 • Pacific Highway" },
  { id: 7, key: "moonlit-pier", startSec: 38.4, endSec: 44.2, label: "07 • Without You Now" },
  { id: 8, key: "love-runs-dry", startSec: 44.2, endSec: 50.0, label: "08 • Never Say Goodbye" },
  { id: 9, key: "rain-shield", startSec: 50.0, endSec: 55.6, label: "09 • Never Leave Your Side" },
  { id: 10, key: "aurora-crescendo", startSec: 55.6, endSec: 65.6, label: "10 • Malibu Starlight" },
  { id: 11, key: "piano-drop-close", startSec: 65.6, endSec: 71.0, label: "11 • Breathless Moment" },
  { id: 12, key: "final-explosion", startSec: 71.0, endSec: 81.8, label: "12 • Stuck On You" },
  { id: 13, key: "coastal-sunrise", startSec: 81.8, endSec: 88.2, label: "13 • Malibu Dawn" },
  { id: 14, key: "polaroid-outro", startSec: 88.2, endSec: 110.0, label: "14 • Always Stuck On You" },
];

export interface LyricWord {
  text: string;
  at: number;
  accent?: boolean;
}

export interface StuckLyricLine {
  start: number;
  end: number;
  words: LyricWord[];
  translation: string;
  isChorus?: boolean;
}

export const STUCK_LYRICS: readonly StuckLyricLine[] = [
  {
    start: 1.05,
    end: 3.55,
    words: [
      { text: "Falling", at: 1.15, accent: true },
      { text: "asleep", at: 1.95, accent: true },
    ],
    translation: "Tertidur perlahan di larut malam",
  },
  {
    start: 3.65,
    end: 5.95,
    words: [
      { text: "Still", at: 3.8, accent: true },
      { text: "on", at: 4.35 },
      { text: "the", at: 4.7 },
      { text: "phone", at: 5.0, accent: true },
    ],
    translation: "Masih tersambung di telepon bersamamu",
  },
  {
    start: 6.1,
    end: 9.05,
    words: [
      { text: "Stay", at: 6.2, accent: true },
      { text: "on", at: 6.65 },
      { text: "the", at: 6.9 },
      { text: "line,", at: 7.15, accent: true },
      { text: "rest", at: 7.75 },
      { text: "of", at: 8.1 },
      { text: "my", at: 8.3 },
      { text: "life", at: 8.55, accent: true },
    ],
    translation: "Tetaplah di sambungan ini, sepanjang hidupku",
  },
  {
    start: 9.1,
    end: 10.85,
    words: [
      { text: "Don't", at: 9.2 },
      { text: "let", at: 9.65 },
      { text: "me", at: 10.0 },
      { text: "go", at: 10.3, accent: true },
    ],
    translation: "Jangan pernah lepaskan aku",
  },
  {
    start: 10.9,
    end: 13.5,
    words: [
      { text: "'Cause,", at: 10.95 },
      { text: "baby,", at: 11.3 },
      { text: "that's", at: 11.8 },
      { text: "my", at: 12.15 },
      { text: "worst", at: 12.45, accent: true },
      { text: "fear", at: 12.9, accent: true },
    ],
    translation: "Karena sayang, itulah ketakutan terbesarku",
  },
  {
    start: 13.55,
    end: 16.2,
    words: [
      { text: "Hope", at: 13.65 },
      { text: "this", at: 14.05 },
      { text: "doesn't", at: 14.4 },
      { text: "sound", at: 15.0 },
      { text: "weird", at: 15.45, accent: true },
    ],
    translation: "Semoga ini tak terdengar aneh bagimu",
  },
  {
    start: 16.25,
    end: 20.1,
    words: [
      { text: "I", at: 16.35 },
      { text: "just", at: 16.65 },
      { text: "got", at: 17.0 },
      { text: "this", at: 17.3 },
      { text: "feeling", at: 17.6, accent: true },
      { text: "if", at: 18.2 },
      { text: "you", at: 18.45 },
      { text: "ever", at: 18.75 },
      { text: "moved", at: 19.25, accent: true },
      { text: "on", at: 19.65, accent: true },
    ],
    translation: "Aku punya firasat, seandainya suatu hari kau pergi melangkah maju",
  },
  {
    start: 20.15,
    end: 22.7,
    words: [
      { text: "I'd", at: 20.2 },
      { text: "still", at: 20.6, accent: true },
      { text: "wanna", at: 21.0 },
      { text: "stay", at: 21.45, accent: true },
      { text: "here", at: 21.95, accent: true },
    ],
    translation: "Aku tetap ingin tinggal menunggumu di sini",
  },
  {
    start: 22.75,
    end: 28.05,
    isChorus: true,
    words: [
      { text: "I'm,", at: 22.85 },
      { text: "I'm", at: 24.0 },
      { text: "stuck", at: 25.15, accent: true },
      { text: "on", at: 25.95 },
      { text: "you,", at: 26.45, accent: true },
      { text: "wow", at: 27.3, accent: true },
    ],
    translation: "Hatiku benar-benar terpaut padamu",
  },
  {
    start: 28.1,
    end: 33.4,
    isChorus: true,
    words: [
      { text: "I'm,", at: 28.2 },
      { text: "I'm", at: 29.35 },
      { text: "stuck", at: 30.5, accent: true },
      { text: "on", at: 31.3 },
      { text: "you,", at: 31.8, accent: true },
      { text: "wow", at: 32.65, accent: true },
    ],
    translation: "Aku masih terjebak dalam rasaku padamu",
  },
  {
    start: 33.45,
    end: 38.4,
    isChorus: true,
    words: [
      { text: "I'm,", at: 33.55 },
      { text: "I'm", at: 34.7 },
      { text: "stuck", at: 35.85, accent: true },
      { text: "on", at: 36.65 },
      { text: "you", at: 37.2, accent: true },
    ],
    translation: "Tak bisa berpaling selain padamu",
  },
  {
    start: 38.5,
    end: 44.1,
    isChorus: true,
    words: [
      { text: "How", at: 38.65 },
      { text: "could", at: 39.25 },
      { text: "I", at: 39.75 },
      { text: "ever", at: 40.15, accent: true },
      { text: "go", at: 40.95 },
      { text: "on", at: 41.45 },
      { text: "without", at: 41.9, accent: true },
      { text: "you", at: 42.65, accent: true },
      { text: "now?", at: 43.2, accent: true },
    ],
    translation: "Bagaimana mungkin aku melanjutkan hidup tanpamu sekarang?",
  },
  {
    start: 44.15,
    end: 49.4,
    words: [
      { text: "Even", at: 44.25 },
      { text: "if", at: 44.7 },
      { text: "your", at: 44.95 },
      { text: "love", at: 45.25, accent: true },
      { text: "runs", at: 45.7 },
      { text: "dry,", at: 46.1, accent: true },
      { text: "I", at: 46.8 },
      { text: "will", at: 47.1 },
      { text: "never", at: 47.4, accent: true },
      { text: "say", at: 47.9 },
      { text: "goodbye", at: 48.25, accent: true },
    ],
    translation: "Bahkan jika cintamu mengering, aku takkan pernah mengucap selamat tinggal",
  },
  {
    start: 49.45,
    end: 54.8,
    words: [
      { text: "I", at: 49.55 },
      { text: "could", at: 49.85 },
      { text: "never", at: 50.15, accent: true },
      { text: "change", at: 50.7 },
      { text: "my", at: 51.1 },
      { text: "mind,", at: 51.4, accent: true },
      { text: "I", at: 52.1 },
      { text: "will", at: 52.4 },
      { text: "never", at: 52.7, accent: true },
      { text: "leave", at: 53.2 },
      { text: "your", at: 53.55 },
      { text: "side", at: 53.9, accent: true },
    ],
    translation: "Aku takkan pernah berubah pikiran, takkan pernah meninggalkan sisimu",
  },
  {
    start: 54.85,
    end: 60.1,
    words: [
      { text: "Even", at: 54.95 },
      { text: "if", at: 55.4 },
      { text: "your", at: 55.65 },
      { text: "love", at: 55.95, accent: true },
      { text: "runs", at: 56.4 },
      { text: "dry,", at: 56.8, accent: true },
      { text: "I", at: 57.5 },
      { text: "will", at: 57.8 },
      { text: "never", at: 58.1, accent: true },
      { text: "say", at: 58.6 },
      { text: "goodbye", at: 58.95, accent: true },
    ],
    translation: "Meski rasamu mulai memudar, aku tetap bertahan tanpa kata pisah",
  },
  {
    start: 60.15,
    end: 65.5,
    words: [
      { text: "I", at: 60.25 },
      { text: "could", at: 60.55 },
      { text: "never", at: 60.85, accent: true },
      { text: "change", at: 61.4 },
      { text: "my", at: 61.8 },
      { text: "mind,", at: 62.1, accent: true },
      { text: "I", at: 62.8 },
      { text: "will", at: 63.1 },
      { text: "never", at: 63.4, accent: true },
      { text: "leave", at: 63.9 },
      { text: "your", at: 64.25 },
      { text: "side", at: 64.6, accent: true },
    ],
    translation: "Hatiku takkan berubah, aku akan selalu berada di sampingmu",
  },
  {
    start: 65.55,
    end: 70.9,
    isChorus: true,
    words: [
      { text: "I'm,", at: 65.7 },
      { text: "I'm", at: 66.85 },
      { text: "stuck", at: 68.0, accent: true },
      { text: "on", at: 68.8 },
      { text: "you,", at: 69.3, accent: true },
      { text: "wow", at: 70.15, accent: true },
    ],
    translation: "Aku sungguh terpaut padamu",
  },
  {
    start: 70.95,
    end: 76.25,
    isChorus: true,
    words: [
      { text: "I'm,", at: 71.05 },
      { text: "I'm", at: 72.2 },
      { text: "stuck", at: 73.35, accent: true },
      { text: "on", at: 74.15 },
      { text: "you,", at: 74.65, accent: true },
      { text: "wow", at: 75.5, accent: true },
    ],
    translation: "Seluruh hatiku masih tertuju padamu",
  },
  {
    start: 76.3,
    end: 81.65,
    isChorus: true,
    words: [
      { text: "I'm,", at: 76.4 },
      { text: "I'm", at: 77.55 },
      { text: "stuck", at: 78.7, accent: true },
      { text: "on", at: 79.5 },
      { text: "you", at: 80.1, accent: true },
    ],
    translation: "Aku tak bisa lepas darimu",
  },
  {
    start: 81.7,
    end: 87.2,
    isChorus: true,
    words: [
      { text: "How", at: 81.8 },
      { text: "could", at: 82.4 },
      { text: "I", at: 82.9 },
      { text: "ever", at: 83.3, accent: true },
      { text: "go", at: 84.1 },
      { text: "on", at: 84.6 },
      { text: "without", at: 85.05, accent: true },
      { text: "you", at: 85.8, accent: true },
      { text: "now?", at: 86.35, accent: true },
    ],
    translation: "Bagaimana mungkin aku melanjutkan hidup tanpamu?",
  },
  {
    start: 87.3,
    end: 92.5,
    words: [
      { text: "Go", at: 89.25 },
      { text: "on", at: 89.8 },
      { text: "without", at: 90.25, accent: true },
      { text: "you", at: 91.05, accent: true },
      { text: "now", at: 91.6, accent: true },
    ],
    translation: "Melangkah maju tanpamu sekarang",
  },
  {
    start: 92.6,
    end: 97.8,
    words: [
      { text: "Go", at: 94.6 },
      { text: "on", at: 95.15 },
      { text: "without", at: 95.6, accent: true },
      { text: "you", at: 96.4, accent: true },
      { text: "now", at: 96.95, accent: true },
    ],
    translation: "Menjalani hari-hariku tanpamu",
  },
  {
    start: 97.9,
    end: 103.0,
    words: [
      { text: "Go", at: 99.95 },
      { text: "on", at: 100.5 },
      { text: "without", at: 100.95, accent: true },
      { text: "you", at: 101.75, accent: true },
    ],
    translation: "Berjalan sendirian tanpamu",
  },
  {
    start: 103.05,
    end: 109.1,
    isChorus: true,
    words: [
      { text: "How", at: 103.15 },
      { text: "could", at: 103.75 },
      { text: "I", at: 104.25 },
      { text: "ever", at: 104.65, accent: true },
      { text: "go", at: 105.45 },
      { text: "on", at: 105.95 },
      { text: "without", at: 106.4, accent: true },
      { text: "you", at: 107.2, accent: true },
      { text: "now?", at: 107.75, accent: true },
    ],
    translation: "Bagaimana mungkin aku bisa hidup tanpamu sekarang?",
  },
];
