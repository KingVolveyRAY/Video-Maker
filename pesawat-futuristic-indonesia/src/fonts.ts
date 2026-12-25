import { loadFont as loadBarlowCondensed } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadChakraPetch } from "@remotion/google-fonts/ChakraPetch";

const barlow = loadBarlowCondensed("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const chakra = loadChakraPetch("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  subtitle: barlow.fontFamily,
  hud: chakra.fontFamily,
};
