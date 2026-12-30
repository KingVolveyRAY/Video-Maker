import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

const anton = loadAnton("normal", { weights: ["400"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin"] });
const playfairItalic = loadPlayfair("italic", { weights: ["600", "700"], subsets: ["latin"] });

export const FONTS = {
  display: anton.fontFamily,
  sans: inter.fontFamily,
  script: playfairItalic.fontFamily,
} as const;
