import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadGreatVibes } from "@remotion/google-fonts/GreatVibes";
import { loadFont as loadCormorantGaramond } from "@remotion/google-fonts/CormorantGaramond";

const montserrat = loadMontserrat("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

const oswald = loadOswald("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const greatVibes = loadGreatVibes("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const cormorant = loadCormorantGaramond("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

export const FONTS = {
  sans: montserrat.fontFamily,
  display: oswald.fontFamily,
  script: greatVibes.fontFamily,
  serif: cormorant.fontFamily,
};
