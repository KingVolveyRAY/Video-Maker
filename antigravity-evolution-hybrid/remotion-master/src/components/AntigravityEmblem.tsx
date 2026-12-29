import React, { useId } from "react";
import { Easing } from "remotion";

export const AG = {
  lightBg: "#F7F9FC",
  darkBg: "#060913",
  surface: "#0F172A",
  inkDark: "#0F172A",
  inkLight: "#F8FAFC",
  muted: "#94A3B8",
  mutedDark: "#475569",
  blue: "#3186FF",
  emerald: "#00B95C",
  gold: "#FBBC04",
  sun: "#FFE432",
  coral: "#FC413D",
  violet: "#749BFF",
  cyan: "#38BDF8",
} as const;

export const MODEL_TIERS = [
  {
    id: "hydrogen",
    name: "Hydrogen",
    tag: "RINGAN & INSTAN",
    desc: "Respon kilat untuk iterasi harian",
    color: "#38BDF8",
    glow: "#0EA5E9",
    startSec: 6.45,
    endSec: 7.25,
  },
  {
    id: "argon",
    name: "Argon",
    tag: "PRESISI SEIMBANG",
    desc: "Eksekusi rapi di seluruh workspace",
    color: "#A78BFA",
    glow: "#7C3AED",
    startSec: 7.25,
    endSec: 8.05,
  },
  {
    id: "carbon",
    name: "Carbon",
    tag: "PENALARAN MENDALAM",
    desc: "Arsitektur kompleks tanpa kompromi",
    color: "#34D399",
    glow: "#059669",
    startSec: 8.05,
    endSec: 8.8,
  },
  {
    id: "neon",
    name: "Neon",
    tag: "FLAGSHIP MULTI-AGEN",
    desc: "Satu agen. Empat lompatan generasi.",
    color: "#3186FF",
    glow: "#FBBC04",
    startSec: 8.8,
    endSec: 11.45,
  },
] as const;

export const EASE = {
  smooth: Easing.bezier(0.22, 1, 0.36, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  snap: Easing.bezier(0.16, 1, 0.3, 1),
  overshoot: Easing.bezier(0.18, 1.24, 0.32, 1),
} as const;

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function mix(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

/**
 * Exact official Google Antigravity floating-"A" symbol SVG path
 * Sourced directly from https://antigravity.google/press (viewBox 0 0 207 207)
 */
export const ANTIGRAVITY_LOGO_PATH =
  "M175.277 181.636C185.19 189.071 200.06 184.115 186.429 170.484C145.536 130.83 154.211 21.7824 103.404 21.7824C52.598 21.7824 61.2723 130.83 20.3794 170.484C5.50927 185.354 21.6186 189.071 31.532 181.636C69.9465 155.614 67.4682 109.764 103.404 109.764C139.341 109.764 136.862 155.614 175.277 181.636Z";

/**
 * Official Google Antigravity Full-Color Iridescent Floating-"A" Brand Logo
 * Uses unique scoped SVG mask/filter IDs (via useId) so multiple instances never collide.
 */
export const AntigravityLogo: React.FC<{
  x: number;
  y: number;
  size?: number;
  reveal?: number;
  floatY?: number;
  tiltDeg?: number;
  glowOpacity?: number;
  mode?: "light" | "dark";
}> = ({
  x,
  y,
  size = 180,
  reveal = 1,
  floatY = 0,
  tiltDeg = 0,
  glowOpacity = 0.28,
  mode = "dark",
}) => {
  const uid = useId().replace(/:/g, "");
  const scale = size / 207;
  const r = clamp01(reveal);
  const fillOpacity = clamp01((r - 0.18) / 0.62);
  const strokeDash = 690;
  const strokeOffset = strokeDash * (1 - clamp01(r / 0.72));
  const strokeFade = clamp01(1 - (r - 0.65) / 0.35);

  return (
    <g
      transform={`translate(${x.toFixed(2)}, ${(y + floatY).toFixed(2)}) rotate(${tiltDeg.toFixed(2)})`}
    >
      <defs>
        <radialGradient id={`ag-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={AG.blue} stopOpacity={mode === "dark" ? glowOpacity : glowOpacity * 0.45} />
          <stop offset="46%" stopColor={AG.emerald} stopOpacity={mode === "dark" ? glowOpacity * 0.36 : glowOpacity * 0.16} />
          <stop offset="100%" stopColor={AG.blue} stopOpacity={0} />
        </radialGradient>

        <linearGradient id={`ag-stroke-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={AG.emerald} />
          <stop offset="35%" stopColor={AG.gold} />
          <stop offset="68%" stopColor={AG.coral} />
          <stop offset="100%" stopColor={AG.blue} />
        </linearGradient>

        <mask id={`ag-mask-${uid}`} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="14" y="21" width="178" height="165">
          <path d={ANTIGRAVITY_LOGO_PATH} fill="white" />
        </mask>

        <filter id={`ag-f0-${uid}`} x="-10" y="-74" width="147" height="130" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="8.1" />
        </filter>
        <filter id={`ag-f1-${uid}`} x="47" y="-84" width="285" height="283" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="39.1" />
        </filter>
        <filter id={`ag-f2-${uid}`} x="-147" y="-63" width="301" height="268" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="33.3" />
        </filter>
        <filter id={`ag-f4-${uid}`} x="-126" y="-61" width="269" height="269" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="33.3" />
        </filter>
        <filter id={`ag-f5-${uid}`} x="22" y="80" width="246" height="250" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="31.6" />
        </filter>
        <filter id={`ag-f6-${uid}`} x="-30" y="-145" width="264" height="259" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="28.6" />
        </filter>
        <filter id={`ag-f7-${uid}`} x="-74" y="11" width="332" height="343" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="25.6" />
        </filter>
        <filter id={`ag-f8-${uid}`} x="92" y="19" width="184" height="177" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="22.9" />
        </filter>
        <filter id={`ag-f9-${uid}`} x="58" y="-78" width="247" height="221" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="19.3" />
        </filter>
        <filter id={`ag-f10-${uid}`} x="-47" y="-51" width="163" height="192" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="23.9" />
        </filter>
      </defs>

      {/* Soft levitation ambient aura */}
      {glowOpacity > 0.01 && (
        <circle cx={0} cy={0} r={(size * 0.96 * r).toFixed(1)} fill={`url(#ag-halo-${uid})`} />
      )}

      {/* Official centered 207x207 symbol */}
      <g transform={`scale(${scale.toFixed(4)}) translate(-103.5, -103.5)`}>
        <g opacity={fillOpacity.toFixed(3)}>
          <path d={ANTIGRAVITY_LOGO_PATH} fill="white" />
          <g mask={`url(#ag-mask-${uid})`}>
            <g filter={`url(#ag-f0-${uid})`}>
              <ellipse cx="48.4073" cy="56.9522" rx="48.4073" ry="56.9522" transform="matrix(-0.112784 0.99362 -0.99362 -0.112781 125.451 -50.4012)" fill="#FFE432" />
            </g>
            <g filter={`url(#ag-f1-${uid})`}>
              <ellipse cx="189.699" cy="57.2113" rx="62.6685" ry="64.0462" transform="rotate(76.9243 189.699 57.2113)" fill="#FC413D" />
            </g>
            <g filter={`url(#ag-f2-${uid})`}>
              <ellipse cx="3.91232" cy="71.109" rx="65.4966" ry="84.8483" transform="rotate(74.1257 3.91232 71.109)" fill="#00B95C" />
            </g>
            <g filter={`url(#ag-f4-${uid})`}>
              <ellipse cx="8.56518" cy="73.714" rx="64.1966" ry="70.6746" transform="rotate(45.6065 8.56518 73.714)" fill="#00B95C" />
            </g>
            <g filter={`url(#ag-f5-${uid})`}>
              <ellipse cx="145.653" cy="205.274" rx="61.6425" ry="59.3594" transform="rotate(76.9243 145.653 205.274)" fill="#3186FF" />
            </g>
            <g filter={`url(#ag-f6-${uid})`}>
              <ellipse cx="71.3047" cy="75.2095" rx="71.3047" ry="75.2095" transform="matrix(-0.409539 0.912293 -0.912294 -0.409537 199.817 -49.6213)" fill="#FBBC04" />
            </g>
            <g filter={`url(#ag-f7-${uid})`}>
              <path d="M-9.81393 300.598C-48.8579 285.271 17.8672 159.164 34.4594 116.899C51.0516 74.6342 96.1536 52.7971 135.198 68.1246C174.242 83.4522 220.519 167.874 203.927 210.139C187.335 252.404 29.23 315.926 -9.81393 300.598Z" fill="#3186FF" />
            </g>
            <g filter={`url(#ag-f8-${uid})`}>
              <path d="M226.758 143.638C216.305 155.838 189.027 149.617 165.831 129.743C142.634 109.868 132.304 83.867 142.757 71.667C153.209 59.4669 180.487 65.6881 203.684 85.5624C226.88 105.437 237.211 131.438 226.758 143.638Z" fill="#749BFF" />
            </g>
            <g filter={`url(#ag-f9-${uid})`}>
              <ellipse cx="181.461" cy="33.1492" rx="93.9817" ry="58.4218" transform="rotate(34.0763 181.461 33.1492)" fill="#FC413D" />
            </g>
            <g filter={`url(#ag-f10-${uid})`}>
              <ellipse cx="34.6362" cy="45.4552" rx="50.3612" ry="29.2875" transform="rotate(112.516 34.6362 45.4552)" fill="#FFEE48" />
            </g>
          </g>
        </g>

        {/* Draw-on kinetic stroke reveal before full-color fill locks in */}
        {strokeFade > 0.02 && (
          <path
            d={ANTIGRAVITY_LOGO_PATH}
            fill="none"
            stroke={`url(#ag-stroke-${uid})`}
            strokeWidth={5.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={strokeDash}
            strokeDashoffset={strokeOffset.toFixed(1)}
            opacity={strokeFade.toFixed(3)}
          />
        )}
      </g>
    </g>
  );
};
