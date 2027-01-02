import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const space = loadSpaceGrotesk("normal", { weights: ["500", "700"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });
const mono = loadJetBrainsMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const FONTS = {
  display: space.fontFamily,
  sans: inter.fontFamily,
  mono: mono.fontFamily,
} as const;
