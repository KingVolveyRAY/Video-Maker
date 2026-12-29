export const FPS = 60;
export const TOTAL_DURATION_SEC = 134.5;
export const TOTAL_FRAMES = 8070;
export const CROSSFADE_FRAMES = 39; // 0.65s silky cubic cross-dissolve
export const TAIL_BUFFER_FRAMES = 4;

export interface DahliaSceneDef {
  key: string;
  label: string;
  startSec: number;
  endSec: number;
  mood: "warm" | "twilight" | "dilemma" | "celestial" | "koplo" | "reunion";
}

export const DAHLIA_SCENES: ReadonlyArray<DahliaSceneDef> = [
  {
    key: "s01-conservatory",
    label: "I. Taman Kaca Pagi",
    startSec: 0.0,
    endSec: 9.0,
    mood: "warm",
  },
  {
    key: "s02-sunlit-garden",
    label: "II. Endah Wernamu",
    startSec: 9.0,
    endSec: 16.5,
    mood: "warm",
  },
  {
    key: "s03-rainy-glass",
    label: "III. Mergo Dekne",
    startSec: 16.5,
    endSec: 28.2,
    mood: "twilight",
  },
  {
    key: "s04-compass-split",
    label: "IV. Maju Wedi, Mundur Getun",
    startSec: 28.2,
    endSec: 34.5,
    mood: "dilemma",
  },
  {
    key: "s05-pendopo-restless",
    label: "V. Rasane Ra Penak",
    startSec: 34.5,
    endSec: 40.8,
    mood: "twilight",
  },
  {
    key: "s06-day-night-dome",
    label: "VI. Rino Wengi Kethok-Kethoken",
    startSec: 40.8,
    endSec: 53.6,
    mood: "celestial",
  },
  {
    key: "s07-lantern-bridge",
    label: "VII. Panyuwunku",
    startSec: 53.6,
    endSec: 66.4,
    mood: "celestial",
  },
  {
    key: "s08-guitar-ridge",
    label: "VIII. Senja Bukit Dahlia",
    startSec: 66.4,
    endSec: 76.2,
    mood: "warm",
  },
  {
    key: "s09-koplo-courtyard",
    label: "IX. Pendopo Gembira",
    startSec: 76.2,
    endSec: 84.8,
    mood: "koplo",
  },
  {
    key: "s10-gebyok-door",
    label: "X. Lawang Atimu",
    startSec: 84.8,
    endSec: 96.4,
    mood: "warm",
  },
  {
    key: "s11-stepping-stones",
    label: "XI. Langkah Keberanian",
    startSec: 96.4,
    endSec: 109.0,
    mood: "dilemma",
  },
  {
    key: "s12-garden-reunion",
    label: "XII. Kembangku Dahlia",
    startSec: 109.0,
    endSec: 121.6,
    mood: "reunion",
  },
  {
    key: "s13-intertwined-hands",
    label: "XIII. Gandeng Tanganmu",
    startSec: 121.6,
    endSec: 130.2,
    mood: "reunion",
  },
  {
    key: "s14-eternal-blossom",
    label: "XIV. Dahlia Sayangku",
    startSec: 130.2,
    endSec: 134.5,
    mood: "reunion",
  },
];

export interface LyricCue {
  startSec: number;
  endSec: number;
  text: string;
  translation: string;
  accent?: "crimson" | "marigold" | "cream";
}

export const DAHLIA_LYRICS: ReadonlyArray<LyricCue> = [
  {
    startSec: 0.9,
    endSec: 4.1,
    text: "Dahlia...",
    translation: "Bunga yang paling indah di mataku",
    accent: "crimson",
  },
  // Verse 1
  {
    startSec: 4.2,
    endSec: 7.8,
    text: "Bungah aku",
    translation: "Bahagia rasanya hatiku",
    accent: "marigold",
  },
  {
    startSec: 7.8,
    endSec: 11.4,
    text: "Sabendino nyawang",
    translation: "Setiap hari hanya memandang",
    accent: "cream",
  },
  {
    startSec: 11.4,
    endSec: 16.3,
    text: "Endah wernamu",
    translation: "Indahnya pesona warnamu",
    accent: "crimson",
  },
  {
    startSec: 16.4,
    endSec: 20.2,
    text: "Ning sayange",
    translation: "Namun sayangnya...",
    accent: "cream",
  },
  {
    startSec: 20.2,
    endSec: 24.4,
    text: "Durung biso nyanding",
    translation: "Belum bisa bersanding denganmu",
    accent: "cream",
  },
  {
    startSec: 24.4,
    endSec: 28.1,
    text: "Mergo dekne",
    translation: "Karena masih ada dirinya",
    accent: "crimson",
  },
  // Pre-Chorus 1
  {
    startSec: 28.2,
    endSec: 31.3,
    text: "Maju wedi yen ra dadi",
    translation: "Maju takut bila tak jadi",
    accent: "marigold",
  },
  {
    startSec: 31.3,
    endSec: 34.4,
    text: "Mundur mengko mesti getun",
    translation: "Mundur nanti pasti menyesal",
    accent: "crimson",
  },
  {
    startSec: 34.4,
    endSec: 37.3,
    text: "Rapenak-rapenak",
    translation: "Serba salah, gelisah",
    accent: "marigold",
  },
  {
    startSec: 37.3,
    endSec: 40.7,
    text: "Rasane ra penak",
    translation: "Rasanya sungguh tak tenang",
    accent: "cream",
  },
  // Chorus 1
  {
    startSec: 40.8,
    endSec: 46.2,
    text: "Rino wengi tansah kethok-kethoken",
    translation: "Siang malam selalu terbayang-bayang",
    accent: "marigold",
  },
  {
    startSec: 46.2,
    endSec: 49.8,
    text: "Marang sliramu Dahlia",
    translation: "Kepada dirimu, Dahlia",
    accent: "crimson",
  },
  {
    startSec: 49.8,
    endSec: 53.5,
    text: "Kembangku Dahlia",
    translation: "Bungaku, Dahlia",
    accent: "crimson",
  },
  {
    startSec: 53.6,
    endSec: 58.6,
    text: "Panyuwunku mugo gandeng tanganmu",
    translation: "Doaku semoga bisa menggenggam tanganmu",
    accent: "marigold",
  },
  {
    startSec: 58.6,
    endSec: 62.2,
    text: "Nganti tekane matiku",
    translation: "Hingga akhir hayatku",
    accent: "cream",
  },
  {
    startSec: 62.2,
    endSec: 66.3,
    text: "Dahlia sayangku",
    translation: "Dahlia sayangku",
    accent: "crimson",
  },
  // Interlude & Koplo Drop
  {
    startSec: 66.4,
    endSec: 75.8,
    text: "Hey ya a a...",
    translation: "Angin senja membawa rindu ke arahmu",
    accent: "marigold",
  },
  {
    startSec: 76.1,
    endSec: 79.4,
    text: "Sikat bro! Ih!",
    translation: "Lepaskan resah, ikuti irama hati",
    accent: "crimson",
  },
  {
    startSec: 79.5,
    endSec: 84.6,
    text: "Dahlia",
    translation: "Hangatnya malam penuh harapan baru",
    accent: "marigold",
  },
  // Verse 2
  {
    startSec: 84.8,
    endSec: 88.2,
    text: "Aku nunggu",
    translation: "Aku sabar menunggu",
    accent: "marigold",
  },
  {
    startSec: 88.2,
    endSec: 92.2,
    text: "Mbukak lawang atimu",
    translation: "Kau bukakan pintu hatimu",
    accent: "crimson",
  },
  {
    startSec: 92.2,
    endSec: 96.3,
    text: "Kanggo aku",
    translation: "Hanya untukku",
    accent: "cream",
  },
  // Pre-Chorus 2
  {
    startSec: 96.4,
    endSec: 99.5,
    text: "Maju wedi yen ra dadi",
    translation: "Maju takut bila tak jadi",
    accent: "marigold",
  },
  {
    startSec: 99.5,
    endSec: 102.6,
    text: "Mundur mengko mesti getun",
    translation: "Mundur nanti pasti menyesal",
    accent: "crimson",
  },
  {
    startSec: 102.6,
    endSec: 105.5,
    text: "Rapenak-rapenak",
    translation: "Serba salah, namun ku tetap melangkah",
    accent: "marigold",
  },
  {
    startSec: 105.5,
    endSec: 108.9,
    text: "Rasane ra penak",
    translation: "Rasanya sungguh tak tenang",
    accent: "cream",
  },
  // Chorus 2 Finale
  {
    startSec: 109.0,
    endSec: 114.2,
    text: "Rino wengi tansah kethok-kethoken",
    translation: "Siang malam selalu terbayang-bayang",
    accent: "marigold",
  },
  {
    startSec: 114.2,
    endSec: 117.8,
    text: "Marang sliramu Dahlia",
    translation: "Kepada dirimu, Dahlia",
    accent: "crimson",
  },
  {
    startSec: 117.8,
    endSec: 121.5,
    text: "Kembangku Dahlia",
    translation: "Bungaku, Dahlia",
    accent: "crimson",
  },
  {
    startSec: 121.6,
    endSec: 126.6,
    text: "Panyuwunku mugo gandeng tanganmu",
    translation: "Doaku semoga bisa menggenggam tanganmu",
    accent: "marigold",
  },
  {
    startSec: 126.6,
    endSec: 130.2,
    text: "Nganti tekane matiku",
    translation: "Hingga akhir hayatku",
    accent: "cream",
  },
  {
    startSec: 130.2,
    endSec: 134.2,
    text: "Dahlia sayangku",
    translation: "Dahlia sayangku",
    accent: "crimson",
  },
];
