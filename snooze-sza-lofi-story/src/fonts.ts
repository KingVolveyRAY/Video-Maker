import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const fraunces = loadFraunces("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const frauncesItalic = loadFraunces("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const dmSans = loadDMSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: fraunces.fontFamily,
  serifItalic: frauncesItalic.fontFamily,
  ui: dmSans.fontFamily,
  mono: jetbrainsMono.fontFamily,
};
