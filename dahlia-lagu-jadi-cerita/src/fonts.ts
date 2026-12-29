import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";

const playfair = loadPlayfair("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const cormorant = loadCormorant("italic", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  serif: playfair.fontFamily,
  serifItalic: playfairItalic.fontFamily,
  sans: jakarta.fontFamily,
  poetic: cormorant.fontFamily,
} as const;
