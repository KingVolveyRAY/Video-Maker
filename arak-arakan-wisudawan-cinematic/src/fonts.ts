import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

const cormorant = loadCormorant("italic", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const cormorantRegular = loadCormorant("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

const playfair = loadPlayfair("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export const FONT_EDITORIAL_ITALIC = cormorant.fontFamily;
export const FONT_EDITORIAL_REGULAR = cormorantRegular.fontFamily;
export const FONT_CINEMA_DISPLAY = playfair.fontFamily;
