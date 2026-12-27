export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 124; // Clean uncut climax-to-outro (03:01.8 - 05:05.8)
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 3720 frames at 30 FPS

/** Silky 1.20s (36f @ 30fps) matched-motion dissolve + 8f tail buffer */
export const CROSSFADE_FRAMES = 36;
export const TAIL_BUFFER_FRAMES = 8;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
  tone?: "gold" | "tulip";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  /** Natural Indonesian translation beneath Javanese lyrics for all IG viewers! */
  indoSub: string;
  breakAfterIndex?: number;
}

export interface SceneTiming {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

/**
 * 8 Seamless Story Chapters covering 0.0s - 124.0s of Denny Caknan - Negoro Angin
 */
export const SCENES: SceneTiming[] = [
  { id: "na-01-kenangan", title: "Isih Tak Kangeni & Kenangan Sing Wingi", startSec: 0.0, endSec: 27.6 },
  { id: "na-02-awan", title: "Mabur Dhuwur di Atas Awan (11.000 km)", startSec: 27.6, endSec: 48.6 },
  { id: "na-03-windmill", title: "Kepisah Benua Negara Angin", startSec: 48.6, endSec: 64.2 },
  { id: "na-04-canal", title: "Jembatan Kanal & Dadi Wong Liya", startSec: 64.2, endSec: 79.4 },
  { id: "na-05-tulip", title: "Mboten Seindah Kembang Tulip ning Taman", startSec: 79.4, endSec: 94.8 },
  { id: "na-06-sayang", title: "Goblogku, Isih Sayang Awakmu", startSec: 94.8, endSec: 109.2 },
  { id: "na-07-violin", title: "Angin Malam & Kelopak Terakhir (Violin)", startSec: 109.2, endSec: 114.2 },
  { id: "na-08-piano", title: "Penutup Sunyi: Isih Sayang Awakmu", startSec: 114.2, endSec: 124.0 },
];

/**
 * Exact millisecond-aligned Javanese + Indonesian karaoke cues matched to public/negoro-angin-climax.mp3
 */
export const NEGORO_LYRICS: LyricLine[] = [
  {
    id: "na-l01",
    startSec: 0.4,
    endSec: 4.4,
    breakAfterIndex: 2,
    indoSub: "Masih selalu kurindukan, masih terus kutunggu",
    words: [
      { text: "Isih", startSec: 0.5, endSec: 1.2 },
      { text: "tak", startSec: 1.2, endSec: 1.75 },
      { text: "kangeni,", startSec: 1.75, endSec: 2.95, highlight: true, tone: "gold" },
      { text: "tak", startSec: 2.95, endSec: 3.5 },
      { text: "tunggoni", startSec: 3.5, endSec: 4.35, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l02",
    startSec: 4.45,
    endSec: 12.1,
    breakAfterIndex: 2,
    indoSub: "Masih terus kutangisi kenangan yang kemarin",
    words: [
      { text: "Isih", startSec: 4.55, endSec: 5.25 },
      { text: "tak", startSec: 5.25, endSec: 5.95 },
      { text: "tangisi", startSec: 5.95, endSec: 7.65, highlight: true, tone: "tulip" },
      { text: "kenangan", startSec: 7.65, endSec: 9.7, highlight: true, tone: "gold" },
      { text: "sing", startSec: 9.7, endSec: 10.4 },
      { text: "wingi", startSec: 10.4, endSec: 11.95 },
    ],
  },
  {
    id: "na-l03",
    startSec: 12.2,
    endSec: 17.5,
    indoSub: "Masih selalu kurindukan...",
    words: [
      { text: "Isih", startSec: 12.4, endSec: 13.7 },
      { text: "tak", startSec: 13.7, endSec: 14.7 },
      { text: "kangeni", startSec: 14.7, endSec: 17.3, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l04",
    startSec: 17.6,
    endSec: 27.6,
    breakAfterIndex: 2,
    indoSub: "Masih kutangisi kenangan kita yang lalu",
    words: [
      { text: "Isih", startSec: 17.7, endSec: 18.6 },
      { text: "tak", startSec: 18.6, endSec: 19.4 },
      { text: "tangisi", startSec: 19.4, endSec: 22.1, highlight: true, tone: "tulip" },
      { text: "kenangan", startSec: 22.1, endSec: 24.8, highlight: true, tone: "gold" },
      { text: "sing", startSec: 24.8, endSec: 25.7 },
      { text: "wingi", startSec: 25.7, endSec: 27.4 },
    ],
  },

  // FLYING ABOVE CLOUDS (00:27.8 - 00:46.2)
  {
    id: "na-l05",
    startSec: 27.8,
    endSec: 34.0,
    breakAfterIndex: 1,
    indoSub: "Terbang tinggi melayang-layang di angkasa",
    words: [
      { text: "Mabur", startSec: 28.0, endSec: 29.2, highlight: true, tone: "gold" },
      { text: "dhuwur", startSec: 29.2, endSec: 30.6 },
      { text: "melayang-layang", startSec: 30.6, endSec: 33.8, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l06",
    startSec: 34.1,
    endSec: 38.4,
    indoSub: "Menembus jarak di atas awan",
    words: [
      { text: "Terbang", startSec: 34.2, endSec: 35.4, highlight: true, tone: "gold" },
      { text: "di", startSec: 35.4, endSec: 35.9 },
      { text: "atas", startSec: 35.9, endSec: 36.8 },
      { text: "awan", startSec: 36.8, endSec: 38.25, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l07",
    startSec: 38.5,
    endSec: 46.2,
    breakAfterIndex: 1,
    indoSub: "Hanya ingin melepas rindu padamu, Sayang",
    words: [
      { text: "Ingin", startSec: 38.6, endSec: 39.7 },
      { text: "melepas", startSec: 39.7, endSec: 41.4 },
      { text: "rindu,", startSec: 41.4, endSec: 43.2, highlight: true, tone: "tulip" },
      { text: "Sayang", startSec: 43.2, endSec: 45.9, highlight: true, tone: "gold" },
    ],
  },

  // FINAL CHORUS — NEGORO ANGIN (00:48.8 - 01:49.5)
  {
    id: "na-l08",
    startSec: 48.8,
    endSec: 56.5,
    breakAfterIndex: 1,
    indoSub: "Terpisah benua di Negeri Kincir Angin",
    words: [
      { text: "Kepisah", startSec: 49.0, endSec: 50.8 },
      { text: "benua", startSec: 50.8, endSec: 52.3 },
      { text: "Negara", startSec: 52.3, endSec: 54.0, highlight: true, tone: "gold" },
      { text: "Angin", startSec: 54.0, endSec: 56.3, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l09",
    startSec: 56.6,
    endSec: 64.2,
    breakAfterIndex: 1,
    indoSub: "Menggapai cintamu rasanya sudah tak mungkin",
    words: [
      { text: "Nggayuh", startSec: 56.7, endSec: 58.1 },
      { text: "tresnamu,", startSec: 58.1, endSec: 60.0, highlight: true, tone: "tulip" },
      { text: "rasane", startSec: 60.0, endSec: 61.4 },
      { text: "wis", startSec: 61.4, endSec: 62.1 },
      { text: "ra", startSec: 62.1, endSec: 62.7 },
      { text: "mungkin", startSec: 62.7, endSec: 64.05, highlight: true, tone: "tulip" },
    ],
  },
  {
    id: "na-l10",
    startSec: 64.3,
    endSec: 70.6,
    breakAfterIndex: 1,
    indoSub: "Semua sudah berubah sejak jarak memisahkan",
    words: [
      { text: "Wis", startSec: 64.45, endSec: 65.2 },
      { text: "beda", startSec: 65.2, endSec: 66.8, highlight: true, tone: "tulip" },
      { text: "semenjak", startSec: 66.8, endSec: 68.3 },
      { text: "jarak", startSec: 68.3, endSec: 69.3, highlight: true, tone: "gold" },
      { text: "teka", startSec: 69.3, endSec: 70.45 },
    ],
  },
  {
    id: "na-l11",
    startSec: 70.7,
    endSec: 79.3,
    breakAfterIndex: 3,
    indoSub: "Sosok yang dulu kukenal kini menjadi orang asing",
    words: [
      { text: "Tiyang", startSec: 70.85, endSec: 72.1 },
      { text: "sing", startSec: 72.1, endSec: 72.7 },
      { text: "mbiyen", startSec: 72.7, endSec: 73.7 },
      { text: "tak", startSec: 73.7, endSec: 74.3 },
      { text: "kenal,", startSec: 74.3, endSec: 75.7 },
      { text: "dadi", startSec: 75.7, endSec: 76.7 },
      { text: "wong", startSec: 76.7, endSec: 77.6, highlight: true, tone: "tulip" },
      { text: "liya", startSec: 77.6, endSec: 79.15, highlight: true, tone: "tulip" },
    ],
  },
  {
    id: "na-l12",
    startSec: 79.5,
    endSec: 87.2,
    breakAfterIndex: 1,
    indoSub: "Ternyata hubungan jarak jauh terasa begitu pahit",
    words: [
      { text: "Ternyata", startSec: 79.7, endSec: 81.5 },
      { text: "LDR", startSec: 81.5, endSec: 83.4, highlight: true, tone: "tulip" },
      { text: "pait", startSec: 83.4, endSec: 85.1, highlight: true, tone: "tulip" },
      { text: "tenan", startSec: 85.1, endSec: 87.0 },
    ],
  },
  {
    id: "na-l13",
    startSec: 87.3,
    endSec: 94.7,
    breakAfterIndex: 2,
    indoSub: "Tidak seindah bunga tulip yang mekar di taman",
    words: [
      { text: "Mboten", startSec: 87.45, endSec: 88.8 },
      { text: "seindah", startSec: 88.8, endSec: 90.2 },
      { text: "kembang", startSec: 90.2, endSec: 91.3 },
      { text: "tulip", startSec: 91.3, endSec: 92.6, highlight: true, tone: "tulip" },
      { text: "ning", startSec: 92.6, endSec: 93.3 },
      { text: "taman", startSec: 93.3, endSec: 94.55, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l14",
    startSec: 94.8,
    endSec: 101.6,
    breakAfterIndex: 1,
    indoSub: "Bodohnya aku, masih saja menyayangimu",
    words: [
      { text: "Goblogku,", startSec: 95.0, endSec: 97.2, highlight: true, tone: "tulip" },
      { text: "isih", startSec: 97.2, endSec: 98.2 },
      { text: "sayang", startSec: 98.2, endSec: 99.6, highlight: true, tone: "gold" },
      { text: "awakmu", startSec: 99.6, endSec: 101.45, highlight: true, tone: "gold" },
    ],
  },
  {
    id: "na-l15",
    startSec: 101.7,
    endSec: 109.2,
    breakAfterIndex: 2,
    indoSub: "Tahu begini, tak sudi menemani masa susahmu dulu",
    words: [
      { text: "Ngertia,", startSec: 101.85, endSec: 103.3 },
      { text: "ra", startSec: 103.3, endSec: 104.0 },
      { text: "sudi", startSec: 104.0, endSec: 105.0, highlight: true, tone: "tulip" },
      { text: "ngancani", startSec: 105.0, endSec: 106.5 },
      { text: "jaman", startSec: 106.5, endSec: 107.6 },
      { text: "susahmu", startSec: 107.6, endSec: 109.05, highlight: true, tone: "tulip" },
    ],
  },

  // QUIET PIANO OUTRO WHISPER (01:54.0 - 02:01.8)
  {
    id: "na-l16",
    startSec: 114.2,
    endSec: 121.6,
    breakAfterIndex: 0,
    indoSub: "Bodohnya aku, masih saja mencintaimu...",
    words: [
      { text: "Goblogku,", startSec: 114.4, endSec: 116.4, highlight: true, tone: "tulip" },
      { text: "isih", startSec: 116.4, endSec: 117.6 },
      { text: "sayang", startSec: 117.6, endSec: 119.2, highlight: true, tone: "gold" },
      { text: "awakmu", startSec: 119.2, endSec: 121.4, highlight: true, tone: "gold" },
    ],
  },
];
