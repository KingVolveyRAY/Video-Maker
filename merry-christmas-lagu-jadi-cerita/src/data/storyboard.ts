export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 59.5;
export const TOTAL_FRAMES = Math.round(TOTAL_DURATION_SEC * FPS); // 1785 frames

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  highlight?: boolean;
  tone?: "gold" | "crimson";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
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
 * 8-Scene Christmas Winter-Noir Storyboard locked to public/merry-christmas-story.mp3 (59.5s)
 * Chorus hits at 09.1s, Magical Piano Chime drop hits at 51.35s!
 */
export const SCENES: SceneTiming[] = [
  { id: "s1-ticket", title: "One Ticket Out of Your Heavy Gaze", startSec: 0.0, endSec: 4.55 },
  { id: "s2-carousel", title: "Off of Your Christmas Carousel", startSec: 4.55, endSec: 9.1 },
  { id: "s3-die-slow", title: "I Die Slow in Winter Snow", startSec: 9.1, endSec: 13.75 },
  { id: "s4-haunted", title: "Running Through Your Haunted Home", startSec: 13.75, endSec: 18.3 },
  { id: "s5-goldenboy", title: "Why You're Out On Your Own", startSec: 18.3, endSec: 26.8 },
  { id: "s6-phone", title: "Merry Christmas, Please Don't Call", startSec: 26.8, endSec: 31.45 },
  { id: "s7-not-yours", title: "I'm Not Yours At All", startSec: 31.45, endSec: 40.3 },
  { id: "s8-chimes", title: "Peaceful Snowy Christmas Freedom", startSec: 40.3, endSec: 59.5 },
];

/**
 * Millisecond-locked English karaoke + Indonesian poetic translation (exact @lagujadicerita1 dual format!)
 */
export const LYRIC_LINES: LyricLine[] = [
  {
    id: "mc-1",
    startSec: 0.25,
    endSec: 4.5,
    breakAfterIndex: 3,
    indoSub: "Aku cuma mau satu tiket keluar dari tatapan beratmu",
    words: [
      { text: "I", startSec: 0.35, endSec: 0.6 },
      { text: "want", startSec: 0.6, endSec: 0.9 },
      { text: "one", startSec: 0.9, endSec: 1.25 },
      { text: "ticket", startSec: 1.25, endSec: 1.95, highlight: true },
      { text: "out", startSec: 1.95, endSec: 2.25 },
      { text: "of", startSec: 2.25, endSec: 2.5 },
      { text: "your", startSec: 2.5, endSec: 2.8 },
      { text: "heavy", startSec: 2.8, endSec: 3.45 },
      { text: "gaze", startSec: 3.45, endSec: 4.4, highlight: true },
    ],
  },
  {
    id: "mc-2",
    startSec: 4.55,
    endSec: 9.0,
    breakAfterIndex: 3,
    indoSub: "Aku ingin satu tiket turun dari komidi putarmu",
    words: [
      { text: "I", startSec: 4.65, endSec: 4.9 },
      { text: "want", startSec: 4.9, endSec: 5.2 },
      { text: "one", startSec: 5.2, endSec: 5.55 },
      { text: "ticket", startSec: 5.55, endSec: 6.2 },
      { text: "off", startSec: 6.2, endSec: 6.65 },
      { text: "of", startSec: 6.65, endSec: 6.9 },
      { text: "your", startSec: 6.9, endSec: 7.25 },
      { text: "carousel", startSec: 7.25, endSec: 8.85, highlight: true },
    ],
  },
  {
    id: "mc-3",
    startSec: 9.05,
    endSec: 13.7,
    breakAfterIndex: 3,
    indoSub: "Tapi kau harus tahu bahwa aku perlahan hancur",
    words: [
      { text: "But", startSec: 9.15, endSec: 9.5 },
      { text: "you", startSec: 9.5, endSec: 9.95 },
      { text: "should", startSec: 9.95, endSec: 10.45 },
      { text: "know", startSec: 10.45, endSec: 11.15 },
      { text: "that", startSec: 11.15, endSec: 11.5 },
      { text: "I", startSec: 11.5, endSec: 11.85 },
      { text: "die", startSec: 11.85, endSec: 12.55, highlight: true, tone: "crimson" },
      { text: "slow", startSec: 12.55, endSec: 13.6, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "mc-4",
    startSec: 13.75,
    endSec: 18.2,
    breakAfterIndex: 3,
    indoSub: "Berlari menyusuri lorong rumahmu yang berhantu",
    words: [
      { text: "Running", startSec: 13.85, endSec: 14.4 },
      { text: "through", startSec: 14.4, endSec: 14.85 },
      { text: "the", startSec: 14.85, endSec: 15.1 },
      { text: "halls", startSec: 15.1, endSec: 15.8 },
      { text: "of", startSec: 15.8, endSec: 16.05 },
      { text: "your", startSec: 16.05, endSec: 16.45 },
      { text: "haunted", startSec: 16.45, endSec: 17.25, highlight: true, tone: "crimson" },
      { text: "home", startSec: 17.25, endSec: 18.1, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "mc-5",
    startSec: 18.25,
    endSec: 22.45,
    breakAfterIndex: 3,
    indoSub: "Dan bagian terberatnya, kita berdua sama-sama tahu",
    words: [
      { text: "And", startSec: 18.35, endSec: 18.65 },
      { text: "the", startSec: 18.65, endSec: 18.95 },
      { text: "toughest", startSec: 18.95, endSec: 19.75, highlight: true },
      { text: "part", startSec: 19.75, endSec: 20.3 },
      { text: "is", startSec: 20.3, endSec: 20.6 },
      { text: "that", startSec: 20.6, endSec: 20.9 },
      { text: "we", startSec: 20.9, endSec: 21.25 },
      { text: "both", startSec: 21.25, endSec: 21.7 },
      { text: "know", startSec: 21.7, endSec: 22.4 },
    ],
  },
  {
    id: "mc-6",
    startSec: 22.5,
    endSec: 26.75,
    breakAfterIndex: 3,
    indoSub: "Apa yang terjadi padamu, mengapa kau sendirian sekarang",
    words: [
      { text: "What", startSec: 22.55, endSec: 22.95 },
      { text: "happened", startSec: 22.95, endSec: 23.6 },
      { text: "to", startSec: 23.6, endSec: 23.9 },
      { text: "you,", startSec: 23.9, endSec: 24.45 },
      { text: "why", startSec: 24.45, endSec: 24.85 },
      { text: "you're", startSec: 24.85, endSec: 25.15 },
      { text: "out", startSec: 25.15, endSec: 25.45 },
      { text: "on", startSec: 25.45, endSec: 25.7 },
      { text: "your", startSec: 25.7, endSec: 26.0 },
      { text: "own", startSec: 26.0, endSec: 26.7, highlight: true },
    ],
  },
  {
    id: "mc-7",
    startSec: 26.8,
    endSec: 31.35,
    breakAfterIndex: 1,
    indoSub: "Selamat Natal, tolong jangan menelepon",
    words: [
      { text: "Merry", startSec: 26.85, endSec: 27.6 },
      { text: "Christmas,", startSec: 27.6, endSec: 28.65, highlight: true },
      { text: "please", startSec: 28.65, endSec: 29.35, highlight: true, tone: "crimson" },
      { text: "don't", startSec: 29.35, endSec: 29.95, highlight: true, tone: "crimson" },
      { text: "call", startSec: 29.95, endSec: 31.25, highlight: true, tone: "crimson" },
    ],
  },
  {
    id: "mc-8",
    startSec: 31.4,
    endSec: 35.75,
    breakAfterIndex: 1,
    indoSub: "Selamat Natal, aku bukan milikmu lagi sedikit pun",
    words: [
      { text: "Merry", startSec: 31.45, endSec: 32.15 },
      { text: "Christmas,", startSec: 32.15, endSec: 33.15 },
      { text: "I'm", startSec: 33.15, endSec: 33.5 },
      { text: "not", startSec: 33.5, endSec: 33.95, highlight: true },
      { text: "yours", startSec: 33.95, endSec: 34.55, highlight: true },
      { text: "at", startSec: 34.55, endSec: 34.9 },
      { text: "all", startSec: 34.9, endSec: 35.65, highlight: true },
    ],
  },
  {
    id: "mc-9",
    startSec: 35.8,
    endSec: 40.3,
    breakAfterIndex: 1,
    indoSub: "Selamat Natal, tolong jangan hubungi aku lagi",
    words: [
      { text: "Merry", startSec: 35.85, endSec: 36.6 },
      { text: "Christmas,", startSec: 36.6, endSec: 37.6 },
      { text: "please", startSec: 37.6, endSec: 38.25, highlight: true, tone: "crimson" },
      { text: "don't", startSec: 38.25, endSec: 38.85, highlight: true, tone: "crimson" },
      { text: "call", startSec: 38.85, endSec: 39.5, highlight: true, tone: "crimson" },
      { text: "me", startSec: 39.5, endSec: 40.2 },
    ],
  },
  {
    id: "mc-10",
    startSec: 40.8,
    endSec: 45.4,
    indoSub: "Tolong jangan meneleponku lagi...",
    words: [
      { text: "Please", startSec: 41.3, endSec: 42.1 },
      { text: "don't", startSec: 42.1, endSec: 42.8 },
      { text: "call", startSec: 42.8, endSec: 43.8, highlight: true },
      { text: "me", startSec: 43.8, endSec: 45.2 },
    ],
  },
  {
    id: "mc-11",
    startSec: 45.6,
    endSec: 50.8,
    indoSub: "Biarkan aku tenang di malam Natal ini...",
    words: [
      { text: "Please", startSec: 45.8, endSec: 46.6 },
      { text: "don't", startSec: 46.6, endSec: 47.4 },
      { text: "call", startSec: 47.4, endSec: 48.6, highlight: true },
      { text: "me", startSec: 48.6, endSec: 50.5 },
    ],
  },
];
