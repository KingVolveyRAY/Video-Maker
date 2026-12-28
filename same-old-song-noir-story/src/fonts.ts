import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";

const cormorantNormal = loadCormorant("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const cormorantItalic = loadCormorant("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const jakarta = loadJakarta("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const mono = loadJetBrains("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  serif: cormorantNormal.fontFamily,
  serifItalic: cormorantItalic.fontFamily,
  sans: jakarta.fontFamily,
  mono: mono.fontFamily,
};
