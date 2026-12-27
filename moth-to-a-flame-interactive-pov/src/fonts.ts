import { loadFont as loadSyne } from "@remotion/google-fonts/Syne";
import { loadFont as loadInstrumentSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";

const syne = loadSyne("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const instrumentSerif = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const spaceMono = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: syne.fontFamily,
  serif: instrumentSerif.fontFamily,
  ui: plusJakarta.fontFamily,
  mono: spaceMono.fontFamily,
};
