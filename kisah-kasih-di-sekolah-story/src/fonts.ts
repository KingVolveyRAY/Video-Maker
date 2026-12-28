import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";

const frauncesNormal = loadFraunces("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const frauncesItalic = loadFraunces("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const mono = loadJetBrains("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  serif: frauncesNormal.fontFamily,
  serifItalic: frauncesItalic.fontFamily,
  sans: jakarta.fontFamily,
  mono: mono.fontFamily,
};
