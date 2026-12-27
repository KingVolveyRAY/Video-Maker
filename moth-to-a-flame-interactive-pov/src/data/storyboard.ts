export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 115; // Razor-sharp cut: 01:50.0 -> 03:45.0
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 3450 frames @ 30 FPS

/** Snappy 0.43s (13f) kinetic cross-morph + 6f overlap tail so cuts feel punchy with zero dark dip */
export const TRANSITION_FRAMES = 13;
export const TAIL_BUFFER_FRAMES = 6;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  accent?: "crimson" | "gold" | "serif";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  indoSub: string;
  breakAfterIndex?: number;
  adlib?: string;
}

export interface BeatChapter {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
}

/**
 * 18 High-Retention Interactive Beats (NO static 10s holds — fresh interactive beat every 3.5s - 8.0s!)
 */
export const BEATS: BeatChapter[] = [
  { id: "b01-greenflag", label: "The Green Flag Hook", startSec: 0.0, endSec: 4.0 },
  { id: "b02-crack", label: "Cracking Facade", startSec: 4.0, endSec: 7.9 },
  { id: "b03-poll", label: "Friends Chat & IG Poll", startSec: 7.9, endSec: 11.8 },
  { id: "b04-warning", label: "Glitch & 2:47 AM Alert", startSec: 11.8, endSec: 15.8 },
  { id: "b05-incoming", label: "02:47 AM Incoming Call", startSec: 15.8, endSec: 19.8 },
  { id: "b06-activecall", label: "Active Call While He Sleeps", startSec: 19.8, endSec: 23.7 },
  { id: "b07-faceid", label: "FaceID Unlock Hidden Album", startSec: 23.7, endSec: 27.7 },
  { id: "b08-polaroids", label: "Swiping Secret Polaroids", startSec: 27.7, endSec: 31.6 },
  { id: "b09-rain", label: "02:58 AM Rain Window", startSec: 31.6, endSec: 35.6 },
  { id: "b10-draft", label: "Live Typing & Backspace Draft", startSec: 35.6, endSec: 39.6 },
  { id: "b11-ecg", label: "68 BPM vs 142 BPM Heartbeat", startSec: 39.6, endSec: 47.6 },
  { id: "b12-flame", label: "Moth To A Flame Ignition", startSec: 47.6, endSec: 52.8 },
  { id: "b13-radar", label: "Right Here With Me Radar", startSec: 52.8, endSec: 60.8 },
  { id: "b14-notifs", label: "3:14 AM Notification Cascade", startSec: 60.8, endSec: 68.8 },
  { id: "b15-orbit", label: "In My Arms Eclipse Lock", startSec: 68.8, endSec: 76.8 },
  { id: "b16-riser", label: "120 BPM Drop Riser", startSec: 76.8, endSec: 82.0 },
  { id: "b17-drop1", label: "Synth Drop 1: Secret Flashback EQ", startSec: 82.0, endSec: 98.2 },
  { id: "b18-drop2", label: "Synth Drop 2 & Relatable Outro", startSec: 98.2, endSec: 115.0 },
];

/**
 * Exact millisecond-synced lyrics for public/moth-to-a-flame-cut.mp3 (01:50.0 -> 03:45.0)
 */
export const MOTH_LYRICS: LyricLine[] = [
  {
    id: "m01",
    startSec: 0.1,
    endSec: 3.9,
    breakAfterIndex: 3,
    indoSub: "Karena dia tampak begitu baik untukmu",
    words: [
      { text: "'Cause", startSec: 0.15, endSec: 0.6 },
      { text: "he", startSec: 0.6, endSec: 0.9 },
      { text: "seems", startSec: 0.9, endSec: 1.5, accent: "gold" },
      { text: "like", startSec: 1.5, endSec: 1.95 },
      { text: "he's", startSec: 1.95, endSec: 2.3 },
      { text: "good", startSec: 2.3, endSec: 2.95, accent: "gold" },
      { text: "for", startSec: 2.95, endSec: 3.3 },
      { text: "you", startSec: 3.3, endSec: 3.85 },
    ],
  },
  {
    id: "m02",
    startSec: 4.0,
    endSec: 7.75,
    breakAfterIndex: 3,
    indoSub: "Dan dia membuatmu merasa sebagaimana mestinya",
    words: [
      { text: "And", startSec: 4.05, endSec: 4.4 },
      { text: "he", startSec: 4.4, endSec: 4.7 },
      { text: "makes", startSec: 4.7, endSec: 5.3 },
      { text: "you", startSec: 5.3, endSec: 5.7 },
      { text: "feel", startSec: 5.7, endSec: 6.25, accent: "gold" },
      { text: "like", startSec: 6.25, endSec: 6.65 },
      { text: "you", startSec: 6.65, endSec: 7.0 },
      { text: "should", startSec: 7.0, endSec: 7.7, accent: "crimson" },
    ],
  },
  {
    id: "m03",
    startSec: 7.85,
    endSec: 11.65,
    breakAfterIndex: 3,
    indoSub: "Dan semua temanmu bilang dialah orangnya",
    words: [
      { text: "And", startSec: 7.9, endSec: 8.2 },
      { text: "all", startSec: 8.2, endSec: 8.65 },
      { text: "your", startSec: 8.65, endSec: 9.0 },
      { text: "friends", startSec: 9.0, endSec: 9.6, accent: "gold" },
      { text: "say", startSec: 9.6, endSec: 10.1 },
      { text: "he's", startSec: 10.1, endSec: 10.55 },
      { text: "the", startSec: 10.55, endSec: 10.9 },
      { text: "one", startSec: 10.9, endSec: 11.6, accent: "serif" },
    ],
  },
  {
    id: "m04",
    startSec: 11.75,
    endSec: 15.65,
    breakAfterIndex: 2,
    adlib: "HEY!",
    indoSub: "Cintanya padamu memang tulus",
    words: [
      { text: "His", startSec: 11.8, endSec: 12.2 },
      { text: "love", startSec: 12.2, endSec: 12.85, accent: "gold" },
      { text: "for", startSec: 12.85, endSec: 13.25 },
      { text: "you", startSec: 13.25, endSec: 13.75 },
      { text: "is", startSec: 13.75, endSec: 14.2 },
      { text: "true", startSec: 14.2, endSec: 15.35, accent: "crimson" },
    ],
  },

  // CHORUS 2 (15.80s - 51.90s)
  {
    id: "m05",
    startSec: 15.8,
    endSec: 23.45,
    breakAfterIndex: 3,
    adlib: "NO, NO",
    indoSub: "Tapi apakah dia tahu kau meneleponku saat dia tertidur?",
    words: [
      { text: "But", startSec: 15.85, endSec: 16.35 },
      { text: "does", startSec: 16.35, endSec: 16.9 },
      { text: "he", startSec: 16.9, endSec: 17.4 },
      { text: "know", startSec: 17.4, endSec: 18.25, accent: "gold" },
      { text: "you", startSec: 18.25, endSec: 18.85 },
      { text: "call", startSec: 18.85, endSec: 19.8, accent: "crimson" },
      { text: "me", startSec: 19.8, endSec: 20.4 },
      { text: "when", startSec: 20.4, endSec: 21.1 },
      { text: "he", startSec: 21.1, endSec: 21.6 },
      { text: "sleeps?", startSec: 21.6, endSec: 23.3, accent: "crimson" },
    ],
  },
  {
    id: "m06",
    startSec: 23.65,
    endSec: 31.35,
    breakAfterIndex: 3,
    adlib: "OH",
    indoSub: "Atau apakah dia tahu foto-foto yang masih kau simpan?",
    words: [
      { text: "Or", startSec: 23.7, endSec: 24.15 },
      { text: "does", startSec: 24.15, endSec: 24.75 },
      { text: "he", startSec: 24.75, endSec: 25.3 },
      { text: "know", startSec: 25.3, endSec: 26.15, accent: "gold" },
      { text: "the", startSec: 26.15, endSec: 26.65 },
      { text: "pictures", startSec: 26.65, endSec: 28.05, accent: "crimson" },
      { text: "that", startSec: 28.05, endSec: 28.8 },
      { text: "you", startSec: 28.8, endSec: 29.5 },
      { text: "keep?", startSec: 29.5, endSec: 31.2, accent: "gold" },
    ],
  },
  {
    id: "m07",
    startSec: 31.65,
    endSec: 39.35,
    breakAfterIndex: 3,
    indoSub: "Atau apakah dia tahu alasan di balik tangismu?",
    words: [
      { text: "Or", startSec: 31.7, endSec: 32.15 },
      { text: "does", startSec: 32.15, endSec: 32.75 },
      { text: "he", startSec: 32.75, endSec: 33.3 },
      { text: "know", startSec: 33.3, endSec: 34.15, accent: "gold" },
      { text: "the", startSec: 34.15, endSec: 34.7 },
      { text: "reasons", startSec: 34.7, endSec: 36.1, accent: "crimson" },
      { text: "that", startSec: 36.1, endSec: 36.85 },
      { text: "you", startSec: 36.85, endSec: 37.55 },
      { text: "cry?", startSec: 37.55, endSec: 39.25, accent: "crimson" },
    ],
  },
  {
    id: "m08",
    startSec: 39.65,
    endSec: 47.45,
    breakAfterIndex: 4,
    indoSub: "Katakan padaku, tahukah dia di mana hatimu sebenarnya berlabuh?",
    words: [
      { text: "Or", startSec: 39.7, endSec: 40.1 },
      { text: "tell", startSec: 40.1, endSec: 40.7 },
      { text: "me,", startSec: 40.7, endSec: 41.25 },
      { text: "does", startSec: 41.25, endSec: 41.8 },
      { text: "he", startSec: 41.8, endSec: 42.3 },
      { text: "know", startSec: 42.3, endSec: 43.2, accent: "gold" },
      { text: "where", startSec: 43.2, endSec: 44.1 },
      { text: "your", startSec: 44.1, endSec: 44.8 },
      { text: "heart", startSec: 44.8, endSec: 45.8, accent: "crimson" },
      { text: "lies?", startSec: 45.8, endSec: 47.35, accent: "crimson" },
    ],
  },
  {
    id: "m09",
    startSec: 47.65,
    endSec: 52.1,
    indoSub: "Di mana hatimu sebenarnya berada",
    words: [
      { text: "Where", startSec: 47.75, endSec: 48.5 },
      { text: "it", startSec: 48.5, endSec: 49.0 },
      { text: "truly", startSec: 49.0, endSec: 50.25, accent: "gold" },
      { text: "lies", startSec: 50.25, endSec: 51.95, accent: "serif" },
    ],
  },

  // INTIMATE BRIDGE (52.95s - 82.00s)
  {
    id: "m10",
    startSec: 52.95,
    endSec: 55.65,
    indoSub: "Tepat di sini bersamaku, sayang",
    words: [
      { text: "Right", startSec: 53.05, endSec: 53.55, accent: "crimson" },
      { text: "here", startSec: 53.55, endSec: 54.05, accent: "crimson" },
      { text: "with", startSec: 54.05, endSec: 54.45 },
      { text: "me,", startSec: 54.45, endSec: 54.95, accent: "gold" },
      { text: "babe", startSec: 54.95, endSec: 55.6, accent: "serif" },
    ],
  },
  {
    id: "m11",
    startSec: 55.7,
    endSec: 60.1,
    indoSub: "Di sanalah hatimu sesungguhnya",
    words: [
      { text: "Where", startSec: 55.8, endSec: 56.55 },
      { text: "it", startSec: 56.55, endSec: 57.1 },
      { text: "truly", startSec: 57.1, endSec: 58.35, accent: "gold" },
      { text: "lies", startSec: 58.35, endSec: 59.95, accent: "serif" },
    ],
  },
  {
    id: "m12",
    startSec: 60.95,
    endSec: 63.65,
    indoSub: "Di sisiku malam ini, sayang",
    words: [
      { text: "In", startSec: 61.05, endSec: 61.5 },
      { text: "my", startSec: 61.5, endSec: 62.0 },
      { text: "bed,", startSec: 62.0, endSec: 62.8, accent: "crimson" },
      { text: "babe", startSec: 62.8, endSec: 63.6, accent: "serif" },
    ],
  },
  {
    id: "m13",
    startSec: 63.7,
    endSec: 68.1,
    indoSub: "Tempat hatimu selalu kembali",
    words: [
      { text: "Where", startSec: 63.8, endSec: 64.55 },
      { text: "it", startSec: 64.55, endSec: 65.1 },
      { text: "truly", startSec: 65.1, endSec: 66.35, accent: "gold" },
      { text: "lies", startSec: 66.35, endSec: 67.95, accent: "serif" },
    ],
  },
  {
    id: "m14",
    startSec: 68.95,
    endSec: 71.65,
    indoSub: "Di dalam pelukanku, sayang",
    words: [
      { text: "In", startSec: 69.05, endSec: 69.5 },
      { text: "my", startSec: 69.5, endSec: 70.0 },
      { text: "arms,", startSec: 70.0, endSec: 70.85, accent: "crimson" },
      { text: "babe", startSec: 70.85, endSec: 71.6, accent: "serif" },
    ],
  },
  {
    id: "m15",
    startSec: 71.7,
    endSec: 76.0,
    indoSub: "Di mana hatimu sebenarnya berlabuh",
    words: [
      { text: "Where", startSec: 71.8, endSec: 72.55 },
      { text: "it", startSec: 72.55, endSec: 73.1 },
      { text: "truly", startSec: 73.1, endSec: 74.35, accent: "gold" },
      { text: "lies", startSec: 74.35, endSec: 75.85, accent: "serif" },
    ],
  },
  {
    id: "m16",
    startSec: 76.1,
    endSec: 82.0,
    breakAfterIndex: 0,
    indoSub: "Seperti ngengat yang selalu kembali ke api",
    words: [
      { text: "Oh-oh-oh", startSec: 76.2, endSec: 78.6, accent: "gold" },
      { text: "Where", startSec: 78.75, endSec: 79.45 },
      { text: "it", startSec: 79.45, endSec: 79.95 },
      { text: "truly", startSec: 79.95, endSec: 80.9, accent: "crimson" },
      { text: "lies", startSec: 80.9, endSec: 81.95, accent: "serif" },
    ],
  },

  // DROP VOCAL HITS
  {
    id: "m17",
    startSec: 95.6,
    endSec: 99.6,
    indoSub: "Di sanalah hatimu sebenarnya berada",
    words: [
      { text: "Where", startSec: 95.75, endSec: 96.45 },
      { text: "it", startSec: 96.45, endSec: 97.0 },
      { text: "truly", startSec: 97.0, endSec: 98.1, accent: "gold" },
      { text: "lies", startSec: 98.1, endSec: 99.45, accent: "serif" },
    ],
  },
  {
    id: "m18",
    startSec: 111.5,
    endSec: 114.6,
    indoSub: "Di mana hatimu sebenarnya berlabuh...",
    words: [
      { text: "Where", startSec: 111.65, endSec: 112.35 },
      { text: "it", startSec: 112.35, endSec: 112.85 },
      { text: "truly", startSec: 112.85, endSec: 113.65, accent: "gold" },
      { text: "lies", startSec: 113.65, endSec: 114.5, accent: "serif" },
    ],
  },
];
