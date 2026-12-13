import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const serif = loadCormorant("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const sans = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const mono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const SERIF_FONT = serif.fontFamily;
export const SANS_FONT = sans.fontFamily;
export const MONO_FONT = mono.fontFamily;
