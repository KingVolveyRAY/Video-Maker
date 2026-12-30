import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";

const playfair = loadPlayfair("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const dmSans = loadDMSans("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  serif: playfair.fontFamily,
  serifItalic: playfairItalic.fontFamily,
  sans: dmSans.fontFamily,
};
