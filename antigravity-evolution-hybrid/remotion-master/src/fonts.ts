import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const playfair = loadPlayfair("normal", { weights: ["600", "700"], subsets: ["latin"] });
const playfairItalic = loadPlayfair("italic", { weights: ["500", "600", "700"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const FONTS = {
  serif: playfair.fontFamily,
  serifItalic: playfairItalic.fontFamily,
  sans: inter.fontFamily,
  mono: mono.fontFamily,
} as const;
