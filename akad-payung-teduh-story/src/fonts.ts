import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadQuicksand } from "@remotion/google-fonts/Quicksand";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";

const playfair = loadPlayfair("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const quicksand = loadQuicksand("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const spaceMono = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: playfair.fontFamily,
  italic: playfairItalic.fontFamily,
  ui: quicksand.fontFamily,
  mono: spaceMono.fontFamily,
};
