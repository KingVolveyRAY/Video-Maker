import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";

const playfairNormal = loadPlayfair("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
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
  serif: playfairNormal.fontFamily,
  serifItalic: playfairItalic.fontFamily,
  sans: jakarta.fontFamily,
  mono: mono.fontFamily,
};
