import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const mono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const sans = loadPlusJakartaSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const MONO_FONT = mono.fontFamily;
export const SANS_FONT = sans.fontFamily;
