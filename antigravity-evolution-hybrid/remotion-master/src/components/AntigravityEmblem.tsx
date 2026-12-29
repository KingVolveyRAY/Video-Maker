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

export interface PeriodicModelSpec {
  id: "hydrogen" | "argon" | "carbon" | "neon" | "helium";
  order: string;
  atomicNumber: number;
  symbol: string;
  mass: string;
  name: string;
  elementType: string;
  col: number; // Real IUPAC Periodic Table group (1..18)
  row: number; // Real IUPAC Periodic Table period (1..7)
  shells: number[]; // Real Bohr electron shell counts
  color: string;
  secondary: string;
  badge: string;
  desc: string;
  thinking: string;
  isNewest?: boolean;
  startSec: number;
  endSec: number;
}

/**
 * Complete Live-Verified Google Antigravity Periodic-Table Model Lineup
 * Verified directly from https://antigravity.google/docs/models.md & /api/releases.json
 */
export const PERIODIC_MODELS: PeriodicModelSpec[] = [
  {
    id: "hydrogen",
    order: "01 / 05",
    atomicNumber: 1,
    symbol: "H",
    mass: "1.008",
    name: "Gemini Hydrogen",
    elementType: "NONLOGAM • UNSUR 1",
    col: 1,
    row: 1,
    shells: [1],
    color: "#38BDF8",
    secondary: "#0284C7",
    badge: "SEMUA PAKET",
    desc: "Eksekutor cepat & ringan untuk alur kerja harian.",
    thinking: "Thinking: Low · Med · High · Extra",
    startSec: 5.85,
    endSec: 7.65,
  },
  {
    id: "argon",
    order: "02 / 05",
    atomicNumber: 18,
    symbol: "Ar",
    mass: "39.948",
    name: "Gemini Argon",
    elementType: "GAS MULIA • UNSUR 18",
    col: 18,
    row: 3,
    shells: [2, 8, 8],
    color: "#A78BFA",
    secondary: "#6D28D9",
    badge: "GEMINI ENTERPRISE",
    desc: "Dirancang khusus skala Enterprise & Google Cloud API.",
    thinking: "Thinking: Low · Med · High",
    startSec: 7.65,
    endSec: 9.45,
  },
  {
    id: "carbon",
    order: "03 / 05",
    atomicNumber: 6,
    symbol: "C",
    mass: "12.011",
    name: "Gemini Carbon",
    elementType: "INTI KARBON • UNSUR 6",
    col: 14,
    row: 2,
    shells: [2, 4],
    color: "#34D399",
    secondary: "#059669",
    badge: "FRONTIER REASONING",
    desc: "Penalaran mendalam untuk arsitektur & codebase besar.",
    thinking: "Thinking: Low · Med · High",
    startSec: 9.45,
    endSec: 11.25,
  },
  {
    id: "neon",
    order: "04 / 05",
    atomicNumber: 10,
    symbol: "Ne",
    mass: "20.180",
    name: "Gemini Neon",
    elementType: "GAS MULIA • UNSUR 10",
    col: 18,
    row: 2,
    shells: [2, 8],
    color: "#3186FF",
    secondary: "#FF4D8D",
    badge: "FLAGSHIP PLANNER",
    desc: "Model flagship untuk penalaran tertinggi & Extra.",
    thinking: "Thinking: Low · Med · High · Extra",
    startSec: 11.25,
    endSec: 13.15,
  },
  {
    id: "helium",
    order: "05 / 05",
    atomicNumber: 2,
    symbol: "He",
    mass: "4.003",
    name: "Gemini Helium",
    elementType: "GAS MULIA • UNSUR 2",
    col: 18,
    row: 1,
    shells: [2],
    color: "#FBBC04",
    secondary: "#38BDF8",
    badge: "TERBARU • DES 2026",
    desc: "Super efisien, fokus & eksekutor default Orchestrator.",
    thinking: "Semua Paket • Low · Med · High · Extra",
    isNewest: true,
    startSec: 13.15,
    endSec: 15.65,
  },
];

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
 * Exact official Google Gemini 4-point sparkle SVG path (viewBox 0 0 24 24)
 */
export const GEMINI_OFFICIAL_PATH =
  "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81";

/** Official Google Antigravity Full-Color Floating-"A" Brand Logo */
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
    <g transform={`translate(${x.toFixed(2)}, ${(y + floatY).toFixed(2)}) rotate(${tiltDeg.toFixed(2)})`}>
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
        <filter id={`ag-f0-${uid}`} x="-10" y="-74" width="147" height="130" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="8.1" /></filter>
        <filter id={`ag-f1-${uid}`} x="47" y="-84" width="285" height="283" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="39.1" /></filter>
        <filter id={`ag-f2-${uid}`} x="-147" y="-63" width="301" height="268" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="33.3" /></filter>
        <filter id={`ag-f4-${uid}`} x="-126" y="-61" width="269" height="269" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="33.3" /></filter>
        <filter id={`ag-f5-${uid}`} x="22" y="80" width="246" height="250" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="31.6" /></filter>
        <filter id={`ag-f6-${uid}`} x="-30" y="-145" width="264" height="259" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="28.6" /></filter>
        <filter id={`ag-f7-${uid}`} x="-74" y="11" width="332" height="343" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="25.6" /></filter>
        <filter id={`ag-f8-${uid}`} x="92" y="19" width="184" height="177" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="22.9" /></filter>
        <filter id={`ag-f9-${uid}`} x="58" y="-78" width="247" height="221" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="19.3" /></filter>
        <filter id={`ag-f10-${uid}`} x="-47" y="-51" width="163" height="192" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="23.9" /></filter>
      </defs>

      {glowOpacity > 0.01 && (
        <circle cx={0} cy={0} r={(size * 0.96 * r).toFixed(1)} fill={`url(#ag-halo-${uid})`} />
      )}

      <g transform={`scale(${scale.toFixed(4)}) translate(-103.5, -103.5)`}>
        <g opacity={fillOpacity.toFixed(3)}>
          <path d={ANTIGRAVITY_LOGO_PATH} fill="white" />
          <g mask={`url(#ag-mask-${uid})`}>
            <g filter={`url(#ag-f0-${uid})`}><ellipse cx="48.4073" cy="56.9522" rx="48.4073" ry="56.9522" transform="matrix(-0.112784 0.99362 -0.99362 -0.112781 125.451 -50.4012)" fill="#FFE432" /></g>
            <g filter={`url(#ag-f1-${uid})`}><ellipse cx="189.699" cy="57.2113" rx="62.6685" ry="64.0462" transform="rotate(76.9243 189.699 57.2113)" fill="#FC413D" /></g>
            <g filter={`url(#ag-f2-${uid})`}><ellipse cx="3.91232" cy="71.109" rx="65.4966" ry="84.8483" transform="rotate(74.1257 3.91232 71.109)" fill="#00B95C" /></g>
            <g filter={`url(#ag-f4-${uid})`}><ellipse cx="8.56518" cy="73.714" rx="64.1966" ry="70.6746" transform="rotate(45.6065 8.56518 73.714)" fill="#00B95C" /></g>
            <g filter={`url(#ag-f5-${uid})`}><ellipse cx="145.653" cy="205.274" rx="61.6425" ry="59.3594" transform="rotate(76.9243 145.653 205.274)" fill="#3186FF" /></g>
            <g filter={`url(#ag-f6-${uid})`}><ellipse cx="71.3047" cy="75.2095" rx="71.3047" ry="75.2095" transform="matrix(-0.409539 0.912293 -0.912294 -0.409537 199.817 -49.6213)" fill="#FBBC04" /></g>
            <g filter={`url(#ag-f7-${uid})`}><path d="M-9.81393 300.598C-48.8579 285.271 17.8672 159.164 34.4594 116.899C51.0516 74.6342 96.1536 52.7971 135.198 68.1246C174.242 83.4522 220.519 167.874 203.927 210.139C187.335 252.404 29.23 315.926 -9.81393 300.598Z" fill="#3186FF" /></g>
            <g filter={`url(#ag-f8-${uid})`}><path d="M226.758 143.638C216.305 155.838 189.027 149.617 165.831 129.743C142.634 109.868 132.304 83.867 142.757 71.667C153.209 59.4669 180.487 65.6881 203.684 85.5624C226.88 105.437 237.211 131.438 226.758 143.638Z" fill="#749BFF" /></g>
            <g filter={`url(#ag-f9-${uid})`}><ellipse cx="181.461" cy="33.1492" rx="93.9817" ry="58.4218" transform="rotate(34.0763 181.461 33.1492)" fill="#FC413D" /></g>
            <g filter={`url(#ag-f10-${uid})`}><ellipse cx="34.6362" cy="45.4552" rx="50.3612" ry="29.2875" transform="rotate(112.516 34.6362 45.4552)" fill="#FFEE48" /></g>
          </g>
        </g>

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

/** Official Google Gemini 4-Color Sparkle Logo (exact antigravity.google/assets/image/icons/models/gemini.png palette) */
export const GeminiOfficialLogo: React.FC<{ x: number; y: number; size?: number }> = ({
  x,
  y,
  size = 44,
}) => {
  const uid = useId().replace(/:/g, "");
  const sc = size / 24;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sc.toFixed(4)}) translate(-12, -12)`}>
      <defs>
        <mask id={`gem-m-${uid}`} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d={GEMINI_OFFICIAL_PATH} fill="white" />
        </mask>
        <radialGradient id={`gem-r-${uid}`} cx="50%" cy="15%" r="55%">
          <stop offset="0%" stopColor="#EA4335" stopOpacity={1} />
          <stop offset="100%" stopColor="#EA4335" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`gem-y-${uid}`} cx="14%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FBBC04" stopOpacity={1} />
          <stop offset="100%" stopColor="#FBBC04" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`gem-g-${uid}`} cx="50%" cy="88%" r="55%">
          <stop offset="0%" stopColor="#34A853" stopOpacity={1} />
          <stop offset="100%" stopColor="#34A853" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g mask={`url(#gem-m-${uid})`}>
        <rect x={0} y={0} width={24} height={24} fill="#4285F4" />
        <rect x={0} y={0} width={24} height={24} fill={`url(#gem-r-${uid})`} />
        <rect x={0} y={0} width={24} height={24} fill={`url(#gem-y-${uid})`} />
        <rect x={0} y={0} width={24} height={24} fill={`url(#gem-g-${uid})`} />
      </g>
    </g>
  );
};

/** Official Remotion 3-Layer Blue Triangle Logo (from thesvg.org/icons/remotion/default.svg) */
export const RemotionOfficialLogo: React.FC<{ x: number; y: number; size?: number }> = ({
  x,
  y,
  size = 32,
}) => {
  const sc = size / 250;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sc.toFixed(4)}) translate(-125, -125)`}>
      <path d="M81.0309 33.9631C77.1822 34.1706 74.0808 34.777 70.9553 35.9581C69.3966 36.5407 66.8415 37.8095 65.4355 38.6874C59.554 42.3503 55.0706 47.8566 52.7325 54.2647C52.2665 55.5335 51.0051 59.5795 50.1936 62.3646C44.7862 80.9823 41.7169 101.34 41.0581 122.886C40.9536 126.318 40.9536 134.489 41.0581 137.865C41.5 152.15 42.8739 165.046 45.3647 178.197C46.3771 183.52 48.0001 190.67 48.9401 193.918C50.8604 200.517 54.7814 206.135 60.3575 210.253C64.0937 213.014 68.336 214.866 73.0363 215.776C75.3021 216.214 78.291 216.414 80.4925 216.27C83.5377 216.071 89.5798 215.265 94.489 214.395C116.617 210.477 137.057 203.462 155.593 193.423C167.332 187.063 177.367 180.176 187.049 171.821C196.699 163.505 204.926 154.56 212.166 144.521C213.845 142.198 214.689 140.842 215.532 139.134C217.702 134.729 218.722 130.348 218.714 125.448C218.714 120.883 217.846 116.829 215.974 112.68C215.074 110.677 214.215 109.24 212.286 106.511C205.184 96.4639 197.301 87.7096 187.692 79.2027C172.796 66.0195 155.103 55.2063 135.346 47.2022C131.063 45.4705 126.845 43.9463 121.767 42.2944C111.016 38.8071 97.711 35.7826 86.4543 34.2743C84.6867 34.0349 82.2843 33.8992 81.0309 33.9631Z" fill="#0B84F3" fillOpacity={0.18} />
      <path d="M91.4565 53.3788C88.428 53.5421 85.9875 54.0193 83.528 54.9487C82.3015 55.4071 80.2909 56.4056 79.1844 57.0964C74.5563 59.9787 71.0284 64.3116 69.1885 69.3542C68.8218 70.3526 67.8291 73.5364 67.1906 75.728C62.9355 90.3783 60.5203 106.398 60.0018 123.353C59.9196 126.053 59.9196 132.483 60.0018 135.139C60.3496 146.38 61.4307 156.528 63.3907 166.877C64.1874 171.065 65.4645 176.692 66.2042 179.248C67.7153 184.441 70.8007 188.862 75.1886 192.102C78.1286 194.275 81.4669 195.732 85.1656 196.447C86.9485 196.793 89.3005 196.95 91.0329 196.837C93.4291 196.68 98.1837 196.046 102.047 195.361C119.459 192.278 135.544 186.758 150.13 178.858C159.367 173.853 167.264 168.434 174.882 161.859C182.476 155.316 188.95 148.276 194.647 140.377C195.968 138.549 196.632 137.482 197.296 136.138C199.003 132.672 199.806 129.224 199.8 125.368C199.8 121.776 199.117 118.586 197.644 115.321C196.936 113.745 196.259 112.614 194.742 110.467C189.152 102.561 182.95 95.6721 175.388 88.978C163.666 78.6041 149.744 70.0952 134.197 63.7967C130.827 62.434 127.508 61.2346 123.512 59.9347C115.052 57.1905 104.582 54.8106 95.7242 53.6237C94.3333 53.4353 92.4428 53.3286 91.4565 53.3788Z" fill="#0B84F3" fillOpacity={0.42} />
      <path d="M102.247 73.5165C100.069 73.6339 98.314 73.9771 96.5452 74.6455C95.6632 74.9751 94.2173 75.6932 93.4216 76.1899C90.0933 78.2628 87.5562 81.3787 86.2331 85.005C85.9694 85.7231 85.2555 88.0126 84.7963 89.5887C81.7363 100.124 79.9994 111.644 79.6266 123.838C79.5675 125.779 79.5675 130.404 79.6266 132.314C79.8767 140.397 80.6542 147.695 82.0637 155.137C82.6366 158.15 83.555 162.196 84.087 164.034C85.1737 167.768 87.3925 170.948 90.548 173.278C92.6623 174.84 95.063 175.888 97.7229 176.403C99.0051 176.651 100.696 176.764 101.942 176.683C103.666 176.57 107.085 176.114 109.863 175.622C122.385 173.404 133.952 169.435 144.441 163.754C151.084 160.155 156.763 156.257 162.242 151.529C167.703 146.824 172.359 141.761 176.455 136.08C177.406 134.766 177.883 133.998 178.36 133.032C179.588 130.539 180.165 128.06 180.161 125.287C180.161 122.704 179.67 120.41 178.61 118.062C178.101 116.928 177.615 116.115 176.523 114.571C172.504 108.885 168.044 103.931 162.606 99.1173C154.176 91.657 144.164 85.5379 132.983 81.0084C130.56 80.0285 128.173 79.1659 125.299 78.2311C119.216 76.2577 111.686 74.5461 105.316 73.6926C104.316 73.5571 102.956 73.4804 102.247 73.5165Z" fill="#0B84F3" />
    </g>
  );
};

/**
 * Bespoke Chemistry-Accurate Atomic Emblem Logo for Each Periodic-Table Model!
 * Uses real Bohr electron shell counts: H=[1], Ar=[2,8,8], C=[2,4], Ne=[2,8], He=[2]
 */
export const ElementAtomicLogo: React.FC<{
  model: PeriodicModelSpec;
  x: number;
  y: number;
  radius?: number;
  globalSec: number;
  bass?: number;
}> = ({ model, x, y, radius = 84, globalSec, bass = 0 }) => {
  const uid = useId().replace(/:/g, "");
  const rCore = radius * 0.34;
  const shells = model.shells;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
      <defs>
        <radialGradient id={`el-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={model.color} stopOpacity={0.42 + bass * 0.16} />
          <stop offset="58%" stopColor={model.secondary} stopOpacity={0.14} />
          <stop offset="100%" stopColor={model.color} stopOpacity={0} />
        </radialGradient>
      </defs>

      <circle cx={0} cy={0} r={(radius * 1.38).toFixed(1)} fill={`url(#el-glow-${uid})`} />

      {/* Special signature geometry per chemical element */}
      {model.id === "carbon" && (
        <polygon
          points={Array.from({ length: 6 }, (_, i) => {
            const a = (i * Math.PI) / 3 + globalSec * 0.25;
            const hr = radius * 0.56;
            return `${(Math.cos(a) * hr).toFixed(1)},${(Math.sin(a) * hr).toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={model.color}
          strokeWidth={2.2}
          opacity={0.45}
        />
      )}

      {model.id === "helium" && (
        <>
          <ellipse
            cx={0}
            cy={0}
            rx={radius * 0.94}
            ry={radius * 0.44}
            fill="none"
            stroke={model.color}
            strokeWidth={2.6}
            opacity={0.7}
            transform={`rotate(${(32 + globalSec * 22).toFixed(1)})`}
          />
          <ellipse
            cx={0}
            cy={0}
            rx={radius * 0.94}
            ry={radius * 0.44}
            fill="none"
            stroke={model.secondary}
            strokeWidth={2.6}
            opacity={0.65}
            transform={`rotate(${(-32 - globalSec * 22).toFixed(1)})`}
          />
        </>
      )}

      {/* Real Bohr Electron Shells */}
      {shells.map((eCount, sIdx) => {
        const ringR =
          shells.length === 1
            ? radius * 0.84
            : radius * (0.48 + (sIdx / (shells.length - 1)) * 0.46);
        const dir = sIdx % 2 === 0 ? 1 : -1;
        const speed = (1.35 - sIdx * 0.28) * dir;

        return (
          <g key={sIdx}>
            <circle
              cx={0}
              cy={0}
              r={ringR.toFixed(1)}
              fill="none"
              stroke={sIdx === shells.length - 1 ? model.color : model.secondary}
              strokeWidth={model.id === "neon" ? 2.6 : 1.8}
              strokeDasharray={model.id === "argon" && sIdx === 1 ? "5 5" : undefined}
              opacity={0.55}
            />
            {Array.from({ length: eCount }).map((_, ei) => {
              const ang = (ei * Math.PI * 2) / eCount + globalSec * speed;
              const ex = Math.cos(ang) * ringR;
              const ey = Math.sin(ang) * ringR;
              return (
                <g key={ei}>
                  <circle cx={ex.toFixed(1)} cy={ey.toFixed(1)} r={6.5} fill={model.color} opacity={0.28} />
                  <circle cx={ex.toFixed(1)} cy={ey.toFixed(1)} r={3.6} fill="#FFFFFF" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Sculpted Nucleus Emblem */}
      <circle
        cx={0}
        cy={0}
        r={rCore.toFixed(1)}
        fill="#0B1224"
        stroke={model.color}
        strokeWidth={3.2}
      />
      <text
        x={0}
        y={(rCore * 0.36).toFixed(1)}
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, sans-serif"
        fontSize={Math.round(rCore * 0.98)}
        fontWeight={800}
      >
        {model.symbol}
      </text>
    </g>
  );
};
