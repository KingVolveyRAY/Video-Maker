export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 77; // Exact 02:01.7 -> 03:18.7 uncut bridge + final chorus + dreamy outro
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * FPS; // 4620 frames @ 60 FPS

/** Silky 0.70s (42 frames @ 60fps) matched-motion cubic dissolve + 12f overlap tail buffer */
export const CROSSFADE_FRAMES = 42;
export const TAIL_BUFFER_FRAMES = 12;

export interface WordCue {
  text: string;
  startSec: number;
  endSec: number;
  accent?: "gold" | "peach" | "italic";
}

export interface LyricLine {
  id: string;
  startSec: number;
  endSec: number;
  words: WordCue[];
  indoSub: string;
  breakAfterIndex?: number;
}

export interface SceneBeat {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

/**
 * 14 Rapid Silky-Smooth 60 FPS Story Chapters (4.0s - 10.5s max, zero static 10s holds!)
 */
export const SCENES: SceneBeat[] = [
  { id: "sn-01-hook", title: "Apartment Clash & Main One Tryin'", startSec: 0.0, endSec: 5.0 },
  { id: "sn-02-splitblame", title: "Split-Screen: Lyin' vs Tryin'", startSec: 5.0, endSec: 8.4 },
  { id: "sn-03-doorway", title: "Doorway Threat & Main One Cryin'", startSec: 8.4, endSec: 13.6 },
  { id: "sn-04-balcony", title: "Violet Balcony & Analog Film Strip", startSec: 13.6, endSec: 18.4 },
  { id: "sn-05-turnback", title: "Dion Dropping Pride & Turning Back", startSec: 18.4, endSec: 21.8 },
  { id: "sn-06-wipetears", title: "Hands Reaching & Tears Wiped", startSec: 21.8, endSec: 26.1 },
  { id: "sn-07-golden", title: "Golden Hour Forgiveness Bloom", startSec: 26.1, endSec: 32.2 },
  { id: "sn-08-alarm", title: "Interactive 06:30 AM Alarm Dismiss", startSec: 32.2, endSec: 36.9 },
  { id: "sn-09-droptop", title: "60fps Sunset Droptop Highway Ride", startSec: 36.9, endSec: 41.2 },
  { id: "sn-10-slowdance", title: "Rooftop String Lights Slow Dance", startSec: 41.2, endSec: 45.9 },
  { id: "sn-11-vinyl", title: "Golden Vinyl Spin & Don't Miss This", startSec: 45.9, endSec: 50.6 },
  { id: "sn-12-starlight", title: "Starlit Sunset Embrace", startSec: 50.6, endSec: 55.0 },
  { id: "sn-13-horizon", title: "Sunset Ocean Rail & Relatable Prompt", startSec: 55.0, endSec: 66.0 },
  { id: "sn-14-sunrise", title: "Dreamy Sunrise Epilogue", startSec: 66.0, endSec: 77.0 },
];

/**
 * Exact millisecond-aligned lyrics for public/snooze-climax.mp3 (02:01.7 -> 03:18.7)
 */
export const SNOOZE_LYRICS: LyricLine[] = [
  {
    id: "s01",
    startSec: 0.25,
    endSec: 1.75,
    indoSub: "Akulah yang paling setia menemanimu",
    words: [
      { text: "Main", startSec: 0.3, endSec: 0.8, accent: "gold" },
      { text: "one", startSec: 0.8, endSec: 1.15 },
      { text: "ridin'", startSec: 1.15, endSec: 1.7, accent: "italic" },
    ],
  },
  {
    id: "s02",
    startSec: 1.75,
    endSec: 4.95,
    breakAfterIndex: 4,
    indoSub: "Kenapa kau bersikap dingin padahal aku yang paling berjuang?",
    words: [
      { text: "How", startSec: 1.8, endSec: 2.05 },
      { text: "you", startSec: 2.05, endSec: 2.3 },
      { text: "frontin'", startSec: 2.3, endSec: 2.75, accent: "peach" },
      { text: "on", startSec: 2.75, endSec: 2.95 },
      { text: "me", startSec: 2.95, endSec: 3.3 },
      { text: "and", startSec: 3.3, endSec: 3.5 },
      { text: "I'm", startSec: 3.5, endSec: 3.75 },
      { text: "the", startSec: 3.75, endSec: 3.95 },
      { text: "main", startSec: 3.95, endSec: 4.25, accent: "gold" },
      { text: "one", startSec: 4.25, endSec: 4.5 },
      { text: "tryin'?", startSec: 4.5, endSec: 4.95, accent: "italic" },
    ],
  },
  {
    id: "s03",
    startSec: 5.0,
    endSec: 8.25,
    breakAfterIndex: 4,
    indoSub: "Kenapa menyalahkanku padahal kaulah yang berbohong?",
    words: [
      { text: "How", startSec: 5.05, endSec: 5.3 },
      { text: "you", startSec: 5.3, endSec: 5.55 },
      { text: "blame", startSec: 5.55, endSec: 6.0, accent: "peach" },
      { text: "it", startSec: 6.0, endSec: 6.2 },
      { text: "on", startSec: 6.2, endSec: 6.4 },
      { text: "me", startSec: 6.4, endSec: 6.7 },
      { text: "and", startSec: 6.7, endSec: 6.9 },
      { text: "you", startSec: 6.9, endSec: 7.1 },
      { text: "the", startSec: 7.1, endSec: 7.3 },
      { text: "main", startSec: 7.3, endSec: 7.6, accent: "gold" },
      { text: "one", startSec: 7.6, endSec: 7.85 },
      { text: "lyin'?", startSec: 7.85, endSec: 8.25, accent: "italic" },
    ],
  },
  {
    id: "s04",
    startSec: 8.3,
    endSec: 11.45,
    breakAfterIndex: 4,
    indoSub: "Kenapa mengancam pergi padahal akulah yang paling menangis?",
    words: [
      { text: "How", startSec: 8.35, endSec: 8.6 },
      { text: "you", startSec: 8.6, endSec: 8.85 },
      { text: "threatenin'", startSec: 8.85, endSec: 9.4, accent: "peach" },
      { text: "to", startSec: 9.4, endSec: 9.6 },
      { text: "leave", startSec: 9.6, endSec: 9.95, accent: "peach" },
      { text: "and", startSec: 9.95, endSec: 10.15 },
      { text: "I'm", startSec: 10.15, endSec: 10.35 },
      { text: "the", startSec: 10.35, endSec: 10.5 },
      { text: "main", startSec: 10.5, endSec: 10.8, accent: "gold" },
      { text: "one", startSec: 10.8, endSec: 11.0 },
      { text: "cryin'?", startSec: 11.0, endSec: 11.45, accent: "italic" },
    ],
  },
  {
    id: "s05",
    startSec: 11.5,
    endSec: 13.6,
    indoSub: "Hanya berusaha menjadi segalanya untukmu",
    words: [
      { text: "Just", startSec: 11.55, endSec: 11.85 },
      { text: "tryna", startSec: 11.85, endSec: 12.2 },
      { text: "be", startSec: 12.2, endSec: 12.45 },
      { text: "your", startSec: 12.45, endSec: 12.75 },
      { text: "everything", startSec: 12.75, endSec: 13.55, accent: "gold" },
    ],
  },
  {
    id: "s06",
    startSec: 13.65,
    endSec: 15.1,
    indoSub: "Akulah yang paling setia menemanimu",
    words: [
      { text: "Main", startSec: 13.7, endSec: 14.2, accent: "gold" },
      { text: "one", startSec: 14.2, endSec: 14.55 },
      { text: "ridin'", startSec: 14.55, endSec: 15.05, accent: "italic" },
    ],
  },
  {
    id: "s07",
    startSec: 15.15,
    endSec: 18.4,
    breakAfterIndex: 4,
    indoSub: "Kenapa kau menjauh padahal aku yang terus berusaha?",
    words: [
      { text: "How", startSec: 15.2, endSec: 15.45 },
      { text: "you", startSec: 15.45, endSec: 15.7 },
      { text: "frontin'", startSec: 15.7, endSec: 16.15, accent: "peach" },
      { text: "on", startSec: 16.15, endSec: 16.35 },
      { text: "me", startSec: 16.35, endSec: 16.7 },
      { text: "and", startSec: 16.7, endSec: 16.9 },
      { text: "I'm", startSec: 16.9, endSec: 17.15 },
      { text: "the", startSec: 17.15, endSec: 17.35 },
      { text: "main", startSec: 17.35, endSec: 17.65, accent: "gold" },
      { text: "one", startSec: 17.65, endSec: 17.9 },
      { text: "tryin'?", startSec: 17.9, endSec: 18.35, accent: "italic" },
    ],
  },
  {
    id: "s08",
    startSec: 18.45,
    endSec: 21.7,
    breakAfterIndex: 5,
    indoSub: "Kenapa aku yang disalahkan padahal kamu yang berdusta?",
    words: [
      { text: "How", startSec: 18.5, endSec: 18.75 },
      { text: "you", startSec: 18.75, endSec: 19.0 },
      { text: "blame", startSec: 19.0, endSec: 19.45, accent: "peach" },
      { text: "it", startSec: 19.45, endSec: 19.65 },
      { text: "on", startSec: 19.65, endSec: 19.85 },
      { text: "me", startSec: 19.85, endSec: 20.15 },
      { text: "and", startSec: 20.15, endSec: 20.35 },
      { text: "you", startSec: 20.35, endSec: 20.55 },
      { text: "the", startSec: 20.55, endSec: 20.75 },
      { text: "main", startSec: 20.75, endSec: 21.05, accent: "gold" },
      { text: "one", startSec: 21.05, endSec: 21.3 },
      { text: "lyin'?", startSec: 21.3, endSec: 21.65, accent: "italic" },
    ],
  },
  {
    id: "s09",
    startSec: 21.75,
    endSec: 25.95,
    breakAfterIndex: 4,
    indoSub: "Kenapa kau mengancam pergi saat akulah yang menangis?",
    words: [
      { text: "How", startSec: 21.8, endSec: 22.1 },
      { text: "you", startSec: 22.1, endSec: 22.35 },
      { text: "threatenin'", startSec: 22.35, endSec: 23.0, accent: "peach" },
      { text: "to", startSec: 23.0, endSec: 23.25 },
      { text: "leave", startSec: 23.25, endSec: 23.65, accent: "peach" },
      { text: "and", startSec: 23.65, endSec: 23.9 },
      { text: "I'm", startSec: 23.9, endSec: 24.15 },
      { text: "the", startSec: 24.15, endSec: 24.35 },
      { text: "main", startSec: 24.35, endSec: 24.7, accent: "gold" },
      { text: "one", startSec: 24.7, endSec: 25.0 },
      { text: "cryin'?", startSec: 25.0, endSec: 25.9, accent: "italic" },
    ],
  },

  // FINAL CHORUS (26.05s - 54.05s)
  {
    id: "s10",
    startSec: 26.05,
    endSec: 32.15,
    breakAfterIndex: 2,
    indoSub: "Aku tak pernah kalah saat bersamamu",
    words: [
      { text: "I", startSec: 26.15, endSec: 26.6 },
      { text: "can't", startSec: 26.6, endSec: 27.3, accent: "gold" },
      { text: "lose", startSec: 27.3, endSec: 28.9, accent: "italic" },
      { text: "when", startSec: 28.9, endSec: 29.45 },
      { text: "I'm", startSec: 29.45, endSec: 29.95 },
      { text: "with", startSec: 29.95, endSec: 30.45 },
      { text: "you,", startSec: 30.45, endSec: 31.35, accent: "gold" },
      { text: "ooh", startSec: 31.35, endSec: 32.1, accent: "peach" },
    ],
  },
  {
    id: "s11",
    startSec: 32.25,
    endSec: 35.15,
    breakAfterIndex: 3,
    indoSub: "Mana mungkin aku terlelap dan melewatkan momen ini?",
    words: [
      { text: "How", startSec: 32.3, endSec: 32.7 },
      { text: "can", startSec: 32.7, endSec: 33.05 },
      { text: "I", startSec: 33.05, endSec: 33.35 },
      { text: "snooze", startSec: 33.35, endSec: 33.95, accent: "gold" },
      { text: "and", startSec: 33.95, endSec: 34.2 },
      { text: "miss", startSec: 34.2, endSec: 34.55, accent: "peach" },
      { text: "the", startSec: 34.55, endSec: 34.75 },
      { text: "moment?", startSec: 34.75, endSec: 35.15, accent: "italic" },
    ],
  },
  {
    id: "s12",
    startSec: 35.2,
    endSec: 36.95,
    indoSub: "Kau terlalu berarti bagiku",
    words: [
      { text: "You", startSec: 35.25, endSec: 35.6 },
      { text: "just", startSec: 35.6, endSec: 35.95 },
      { text: "too", startSec: 35.95, endSec: 36.3, accent: "peach" },
      { text: "important", startSec: 36.3, endSec: 36.95, accent: "gold" },
    ],
  },
  {
    id: "s13",
    startSec: 37.0,
    endSec: 39.55,
    breakAfterIndex: 2,
    indoSub: "Tak ada seorang pun yang seistimewa dirimu",
    words: [
      { text: "Nobody", startSec: 37.05, endSec: 37.65, accent: "gold" },
      { text: "do", startSec: 37.65, endSec: 37.95 },
      { text: "body", startSec: 37.95, endSec: 38.45, accent: "peach" },
      { text: "like", startSec: 38.45, endSec: 38.85 },
      { text: "you", startSec: 38.85, endSec: 39.15 },
      { text: "do", startSec: 39.15, endSec: 39.55, accent: "italic" },
    ],
  },
  {
    id: "s14",
    startSec: 39.65,
    endSec: 45.75,
    breakAfterIndex: 2,
    indoSub: "Aku selalu merasa menang setiap kali bersamamu",
    words: [
      { text: "I", startSec: 39.75, endSec: 40.2 },
      { text: "can't", startSec: 40.2, endSec: 40.9, accent: "gold" },
      { text: "lose", startSec: 40.9, endSec: 42.5, accent: "italic" },
      { text: "when", startSec: 42.5, endSec: 43.1 },
      { text: "I'm", startSec: 43.1, endSec: 43.6 },
      { text: "with", startSec: 43.6, endSec: 44.2 },
      { text: "you", startSec: 44.2, endSec: 45.7, accent: "gold" },
    ],
  },
  {
    id: "s15",
    startSec: 45.85,
    endSec: 48.7,
    breakAfterIndex: 3,
    indoSub: "Mana mungkin aku tertidur dan melewatkan momen ini?",
    words: [
      { text: "How", startSec: 45.9, endSec: 46.3 },
      { text: "can", startSec: 46.3, endSec: 46.65 },
      { text: "I", startSec: 46.65, endSec: 46.95 },
      { text: "snooze", startSec: 46.95, endSec: 47.55, accent: "gold" },
      { text: "and", startSec: 47.55, endSec: 47.8 },
      { text: "miss", startSec: 47.8, endSec: 48.15, accent: "peach" },
      { text: "the", startSec: 48.15, endSec: 48.35 },
      { text: "moment?", startSec: 48.35, endSec: 48.7, accent: "italic" },
    ],
  },
  {
    id: "s16",
    startSec: 48.75,
    endSec: 50.55,
    indoSub: "Kau terlalu penting dalam hidupku",
    words: [
      { text: "You", startSec: 48.8, endSec: 49.15 },
      { text: "just", startSec: 49.15, endSec: 49.5 },
      { text: "too", startSec: 49.5, endSec: 49.85, accent: "peach" },
      { text: "important", startSec: 49.85, endSec: 50.55, accent: "gold" },
    ],
  },
  {
    id: "s17",
    startSec: 50.6,
    endSec: 54.05,
    breakAfterIndex: 3,
    indoSub: "Tak ada seorang pun yang bisa menggantikanmu",
    words: [
      { text: "Nobody", startSec: 50.65, endSec: 51.25, accent: "gold" },
      { text: "do", startSec: 51.25, endSec: 51.55 },
      { text: "body", startSec: 51.55, endSec: 52.05, accent: "peach" },
      { text: "like", startSec: 52.05, endSec: 52.45 },
      { text: "you", startSec: 52.45, endSec: 52.85 },
      { text: "do,", startSec: 52.85, endSec: 53.35, accent: "italic" },
      { text: "you", startSec: 53.35, endSec: 53.65 },
      { text: "do", startSec: 53.65, endSec: 54.05, accent: "gold" },
    ],
  },

  // DREAMY SUNRISE OUTRO (54.80s - 75.80s)
  {
    id: "s18",
    startSec: 54.8,
    endSec: 59.3,
    indoSub: "Hanya kamu yang benar-benar aku inginkan",
    words: [
      { text: "Nah,", startSec: 54.9, endSec: 56.0, accent: "peach" },
      { text: "nah,", startSec: 56.0, endSec: 57.1, accent: "gold" },
      { text: "nah,", startSec: 57.1, endSec: 58.2, accent: "peach" },
      { text: "nah", startSec: 58.2, endSec: 59.25, accent: "italic" },
    ],
  },
  {
    id: "s19",
    startSec: 59.4,
    endSec: 65.2,
    indoSub: "Kurasa aku tahu jawabannya...",
    words: [
      { text: "I", startSec: 59.5, endSec: 60.2 },
      { text: "think", startSec: 60.2, endSec: 61.1, accent: "gold" },
      { text: "I", startSec: 61.1, endSec: 61.7 },
      { text: "know,", startSec: 61.7, endSec: 63.3, accent: "italic" },
      { text: "whoa-oh", startSec: 63.3, endSec: 65.1, accent: "peach" },
    ],
  },
  {
    id: "s20",
    startSec: 66.1,
    endSec: 71.0,
    indoSub: "Sungguh, aku tak pernah kalah bersamamu",
    words: [
      { text: "See,", startSec: 66.2, endSec: 67.1 },
      { text: "no,", startSec: 67.1, endSec: 68.0, accent: "peach" },
      { text: "I", startSec: 68.0, endSec: 68.6 },
      { text: "can't", startSec: 68.6, endSec: 69.5, accent: "gold" },
      { text: "lose", startSec: 69.5, endSec: 70.95, accent: "italic" },
    ],
  },
  {
    id: "s21",
    startSec: 71.6,
    endSec: 75.8,
    indoSub: "Kurasa aku sudah tahu... kaulah orangnya",
    words: [
      { text: "I", startSec: 71.7, endSec: 72.3 },
      { text: "think", startSec: 72.3, endSec: 73.1, accent: "gold" },
      { text: "I", startSec: 73.1, endSec: 73.6 },
      { text: "know,", startSec: 73.6, endSec: 74.6, accent: "italic" },
      { text: "ooh-whoa", startSec: 74.6, endSec: 75.75, accent: "peach" },
    ],
  },
];
