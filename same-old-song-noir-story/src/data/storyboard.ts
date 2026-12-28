export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 108;
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 6480

// Silky 60 FPS cinematic dissolve & overlap buffer
export const CROSSFADE_FRAMES = 42; // 0.70s smooth dissolve
export const TAIL_BUFFER_FRAMES = 14;

export interface NoirSceneDef {
  id: number;
  key: string;
  image: string;
  startSec: number;
  endSec: number;
  chapterCode: string;
  chapterTitle: string;
  mood: "coldRain" | "loungeGold" | "windowTears" | "skylineSilver" | "stageGold" | "splitContrast" | "carNeon" | "coldEyes" | "crimsonRain" | "vinylNoir" | "walkOut";
  camStart: { scale: number; x: number; y: number };
  camEnd: { scale: number; x: number; y: number };
}

export const NOIR_SCENES: readonly NoirSceneDef[] = [
  {
    id: 1,
    key: "s01-eight-months-ago",
    image: "scenes/s01.jpg",
    startSec: 0.0,
    endSec: 11.8,
    chapterCode: "ACT I",
    chapterTitle: "8 MONTHS AGO",
    mood: "coldRain",
    camStart: { scale: 1.03, x: -12, y: 8 },
    camEnd: { scale: 1.12, x: 14, y: -12 },
  },
  {
    id: 2,
    key: "s02-midnight-lounge",
    image: "scenes/s02.jpg",
    startSec: 11.8,
    endSec: 20.4,
    chapterCode: "ACT II",
    chapterTitle: "RINGING UP MY PHONE",
    mood: "loungeGold",
    camStart: { scale: 1.04, x: 14, y: 0 },
    camEnd: { scale: 1.13, x: -12, y: -10 },
  },
  {
    id: 3,
    key: "s03-rain-window",
    image: "scenes/s03.jpg",
    startSec: 20.4,
    endSec: 29.0,
    chapterCode: "ACT III",
    chapterTitle: "BET YOU MISS ME NOW",
    mood: "windowTears",
    camStart: { scale: 1.05, x: -10, y: -8 },
    camEnd: { scale: 1.14, x: 10, y: 8 },
  },
  {
    id: 4,
    key: "s04-penthouse-rise",
    image: "scenes/s04.jpg",
    startSec: 29.0,
    endSec: 36.2,
    chapterCode: "ACT IV",
    chapterTitle: "ONLY JUST BEGUN",
    mood: "skylineSilver",
    camStart: { scale: 1.06, x: 0, y: 24 },
    camEnd: { scale: 1.14, x: 0, y: -22 },
  },
  {
    id: 5,
    key: "s05-stage-spotlight",
    image: "scenes/s05.jpg",
    startSec: 36.2,
    endSec: 44.0,
    chapterCode: "ACT V",
    chapterTitle: "GO THIS FAR",
    mood: "stageGold",
    camStart: { scale: 1.04, x: -14, y: 10 },
    camEnd: { scale: 1.13, x: 14, y: -10 },
  },
  {
    id: 6,
    key: "s06-split-contrast",
    image: "scenes/s04.jpg",
    startSec: 44.0,
    endSec: 52.2,
    chapterCode: "ACT VI",
    chapterTitle: "THEN & NOW",
    mood: "splitContrast",
    camStart: { scale: 1.04, x: 0, y: 0 },
    camEnd: { scale: 1.10, x: 0, y: 0 },
  },
  {
    id: 7,
    key: "s07-midnight-backseat",
    image: "scenes/s07.jpg",
    startSec: 52.2,
    endSec: 60.4,
    chapterCode: "ACT VII",
    chapterTitle: "ALONE ALL MY LIFE",
    mood: "carNeon",
    camStart: { scale: 1.04, x: 18, y: 0 },
    camEnd: { scale: 1.13, x: -16, y: -8 },
  },
  {
    id: 8,
    key: "s08-cold-gaze",
    image: "scenes/s08.jpg",
    startSec: 60.4,
    endSec: 69.5,
    chapterCode: "ACT VIII",
    chapterTitle: "DO ME RIGHT",
    mood: "coldEyes",
    camStart: { scale: 1.03, x: 0, y: 12 },
    camEnd: { scale: 1.12, x: 0, y: -4 },
  },
  {
    id: 9,
    key: "s09-balcony-rain",
    image: "scenes/s09.jpg",
    startSec: 69.5,
    endSec: 78.0,
    chapterCode: "CHORUS I",
    chapterTitle: "SAME OLD SONG",
    mood: "crimsonRain",
    camStart: { scale: 1.05, x: -12, y: 12 },
    camEnd: { scale: 1.15, x: 12, y: -12 },
  },
  {
    id: 10,
    key: "s10-tearful-eyes",
    image: "scenes/s10.jpg",
    startSec: 78.0,
    endSec: 86.7,
    chapterCode: "CHORUS II",
    chapterTitle: "ECHOES OF SILENCE",
    mood: "windowTears",
    camStart: { scale: 1.04, x: 10, y: -8 },
    camEnd: { scale: 1.14, x: -10, y: 8 },
  },
  {
    id: 11,
    key: "s11-vinyl-noir",
    image: "scenes/s11.jpg",
    startSec: 86.7,
    endSec: 95.6,
    chapterCode: "CHORUS III",
    chapterTitle: "ENDLESS REPEAT",
    mood: "vinylNoir",
    camStart: { scale: 1.03, x: -10, y: 10 },
    camEnd: { scale: 1.12, x: 10, y: -10 },
  },
  {
    id: 12,
    key: "s12-midnight-walkout",
    image: "scenes/s12.jpg",
    startSec: 95.6,
    endSec: 108.0,
    chapterCode: "FINALE",
    chapterTitle: "SAME OLD SONG",
    mood: "walkOut",
    camStart: { scale: 1.14, x: 0, y: -10 },
    camEnd: { scale: 1.02, x: 0, y: 16 },
  },
];

export interface LyricWord {
  text: string;
  at: number;
  accent?: boolean;
}

export interface NoirLyricLine {
  start: number;
  end: number;
  words: LyricWord[];
  translation: string;
  isChorus?: boolean;
}

export const NOIR_LYRICS: readonly NoirLyricLine[] = [
  {
    start: 3.5,
    end: 10.6,
    words: [
      { text: "Where", at: 3.65 },
      { text: "were", at: 4.1 },
      { text: "you", at: 4.5, accent: true },
      { text: "when", at: 5.05 },
      { text: "I", at: 5.45 },
      { text: "needed", at: 5.8, accent: true },
      { text: "you", at: 6.45 },
      { text: "eight", at: 7.15, accent: true },
      { text: "months", at: 7.75, accent: true },
      { text: "ago?", at: 8.35, accent: true },
    ],
    translation: "Di mana dirimu saat aku membutuhkanmu delapan bulan lalu?",
  },
  {
    start: 11.95,
    end: 19.6,
    words: [
      { text: "All", at: 12.15 },
      { text: "your", at: 12.5 },
      { text: "girlfriends", at: 12.85, accent: true },
      { text: "talkin'", at: 13.75 },
      { text: "'bout", at: 14.3 },
      { text: "me,", at: 14.7 },
      { text: "now", at: 15.65 },
      { text: "you", at: 16.05 },
      { text: "ringin'", at: 16.45, accent: true },
      { text: "up", at: 17.0 },
      { text: "my", at: 17.35 },
      { text: "phone", at: 17.75, accent: true },
    ],
    translation: "Semua temanmu membicarakanku, kini kau sibuk meneleponku",
  },
  {
    start: 20.75,
    end: 24.85,
    words: [
      { text: "I", at: 20.95 },
      { text: "bet", at: 21.25 },
      { text: "you", at: 21.55 },
      { text: "miss", at: 21.95, accent: true },
      { text: "me", at: 22.4 },
      { text: "now,", at: 22.8, accent: true },
      { text: "baby", at: 23.45 },
    ],
    translation: "Aku yakin kau merindukanku sekarang, sayang",
  },
  {
    start: 24.95,
    end: 29.1,
    words: [
      { text: "I", at: 25.15 },
      { text: "bet", at: 25.45 },
      { text: "you'd", at: 25.75 },
      { text: "kiss", at: 26.15, accent: true },
      { text: "me", at: 26.6 },
      { text: "now,", at: 27.0, accent: true },
      { text: "baby", at: 27.65 },
    ],
    translation: "Aku yakin kau ingin menciumku sekarang, sayang",
  },
  {
    start: 29.3,
    end: 36.1,
    words: [
      { text: "Especially", at: 29.5 },
      { text: "since", at: 30.65 },
      { text: "you", at: 31.15 },
      { text: "know", at: 31.45 },
      { text: "that", at: 31.85 },
      { text: "this", at: 32.15 },
      { text: "ain't", at: 32.5, accent: true },
      { text: "nothin'", at: 32.95, accent: true },
      { text: "and", at: 33.6 },
      { text: "I", at: 33.85 },
      { text: "only", at: 34.15, accent: true },
      { text: "just", at: 34.65, accent: true },
      { text: "begun", at: 35.05, accent: true },
    ],
    translation: "Apalagi kau tahu ini belum seberapa, aku baru saja memulai",
  },
  {
    start: 36.25,
    end: 43.6,
    words: [
      { text: "You", at: 36.4 },
      { text: "never", at: 36.9, accent: true },
      { text: "thought", at: 37.55, accent: true },
      { text: "that", at: 38.25 },
      { text: "I", at: 38.65 },
      { text: "would", at: 39.2 },
      { text: "ever", at: 39.75 },
      { text: "go", at: 40.4, accent: true },
      { text: "this", at: 41.0, accent: true },
      { text: "far", at: 41.55, accent: true },
    ],
    translation: "Kau tak pernah menyangka aku akan melangkah sejauh ini",
  },
  {
    start: 44.2,
    end: 51.6,
    words: [
      { text: "You", at: 44.4 },
      { text: "said", at: 44.95 },
      { text: "potential", at: 45.55, accent: true },
      { text: "couldn't", at: 46.85 },
      { text: "ever", at: 47.65 },
      { text: "last", at: 48.35, accent: true },
      { text: "this", at: 49.0 },
      { text: "long", at: 49.65, accent: true },
    ],
    translation: "Kau bilang potensiku takkan bertahan selama ini",
  },
  {
    start: 52.35,
    end: 60.2,
    words: [
      { text: "Well,", at: 52.6 },
      { text: "baby,", at: 53.15 },
      { text: "I've", at: 53.9 },
      { text: "been", at: 54.45 },
      { text: "alone", at: 55.0, accent: true },
      { text: "for", at: 55.9 },
      { text: "almost", at: 56.45 },
      { text: "all", at: 57.35, accent: true },
      { text: "my", at: 57.95 },
      { text: "life", at: 58.45, accent: true },
    ],
    translation: "Sayang, aku sudah terbiasa sendiri hampir sepanjang hidupku",
  },
  {
    start: 60.65,
    end: 69.0,
    words: [
      { text: "What", at: 60.9 },
      { text: "makes", at: 61.5 },
      { text: "you", at: 62.1 },
      { text: "think", at: 62.65, accent: true },
      { text: "that", at: 63.35 },
      { text: "you", at: 63.85 },
      { text: "can", at: 64.45 },
      { text: "ever", at: 65.05 },
      { text: "do", at: 65.7, accent: true },
      { text: "me", at: 66.25, accent: true },
      { text: "right?", at: 66.85, accent: true },
    ],
    translation: "Apa yang membuatmu berpikir kau bisa memperlakukanku dengan benar?",
  },
  {
    start: 69.8,
    end: 77.7,
    isChorus: true,
    words: [
      { text: "You're", at: 70.0 },
      { text: "the", at: 70.5 },
      { text: "same", at: 70.95, accent: true },
      { text: "old", at: 71.5, accent: true },
      { text: "song", at: 72.1, accent: true },
    ],
    translation: "Kau hanyalah lagu lama yang sama",
  },
  {
    start: 78.3,
    end: 86.3,
    isChorus: true,
    words: [
      { text: "You're", at: 78.5 },
      { text: "the", at: 79.0 },
      { text: "same", at: 79.45, accent: true },
      { text: "old", at: 80.0, accent: true },
      { text: "song", at: 80.6, accent: true },
    ],
    translation: "Cerita lama yang selalu terulang",
  },
  {
    start: 87.0,
    end: 95.2,
    isChorus: true,
    words: [
      { text: "You're", at: 87.2 },
      { text: "the", at: 87.7 },
      { text: "same", at: 88.15, accent: true },
      { text: "old", at: 88.7, accent: true },
      { text: "song", at: 89.3, accent: true },
    ],
    translation: "Kau hanyalah lagu lama yang sama",
  },
  {
    start: 95.8,
    end: 104.3,
    isChorus: true,
    words: [
      { text: "You're", at: 96.0 },
      { text: "the", at: 96.5 },
      { text: "same", at: 96.95, accent: true },
      { text: "old", at: 97.5, accent: true },
      { text: "song", at: 98.1, accent: true },
    ],
    translation: "Tak pernah berubah, masih sama seperti dulu",
  },
  {
    start: 104.9,
    end: 107.85,
    isChorus: true,
    words: [
      { text: "Same", at: 105.15, accent: true },
      { text: "old", at: 105.8, accent: true },
      { text: "song", at: 106.45, accent: true },
    ],
    translation: "Lagu lama yang sama",
  },
];
