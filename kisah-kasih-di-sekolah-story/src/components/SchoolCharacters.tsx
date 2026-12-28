import React from "react";
import { SCHOOL } from "../utils/motion";

export type BudiMood =
  | "shy"
  | "nervous"
  | "blushHide"
  | "happy"
  | "giggle"
  | "waving";

export type SintaMood = "peeking" | "happy" | "giggle" | "reading" | "waving";

interface BudiProps {
  x: number;
  y: number;
  scale?: number;
  mood?: BudiMood;
  prop?: "none" | "notebook" | "foldedNote" | "watch";
  sway?: number;
  showLegs?: boolean;
  walkPhase?: number;
  facing?: 1 | -1;
}

export const BudiCharacter: React.FC<BudiProps> = ({
  x,
  y,
  scale = 1,
  mood = "shy",
  prop = "none",
  sway = 0,
  showLegs = false,
  walkPhase = 0,
  facing = 1,
}) => {
  const headTilt = sway * 2.2;
  const bodyBob = Math.abs(Math.sin(walkPhase)) * (showLegs ? -8 : 0);
  const leftLegRot = showLegs ? Math.sin(walkPhase) * 14 : 0;
  const rightLegRot = showLegs ? -Math.sin(walkPhase) * 14 : 0;
  const waveAngle = mood === "waving" ? -26 + Math.sin(walkPhase * 1.4) * 14 : 0;

  return (
    <g transform={`translate(${x}, ${y + bodyBob}) scale(${scale * facing}, ${scale})`}>
      {/* Optional walking grey SMA trousers & black school shoes */}
      {showLegs && (
        <g>
          <g transform={`translate(-22, 132) rotate(${leftLegRot})`}>
            <rect
              x={-16}
              y={0}
              width={32}
              height={96}
              rx={10}
              fill={SCHOOL.uniformGrey}
              stroke={SCHOOL.ink}
              strokeWidth={4}
            />
            <rect
              x={-18}
              y={88}
              width={40}
              height={20}
              rx={9}
              fill={SCHOOL.ink}
            />
          </g>
          <g transform={`translate(22, 132) rotate(${rightLegRot})`}>
            <rect
              x={-16}
              y={0}
              width={32}
              height={96}
              rx={10}
              fill={SCHOOL.uniformGreyDark}
              stroke={SCHOOL.ink}
              strokeWidth={4}
            />
            <rect
              x={-18}
              y={88}
              width={40}
              height={20}
              rx={9}
              fill={SCHOOL.ink}
            />
          </g>
        </g>
      )}

      {/* Torso: Crisp White SMA Shirt + Grey Trousers waistband */}
      <g transform={`rotate(${sway * 1.1})`}>
        {/* White shirt base */}
        <path
          d="M -60 22 C -64 4 -44 -8 -22 -10 L 22 -10 C 44 -8 64 4 60 22 L 54 128 L -54 128 Z"
          fill={SCHOOL.shirtWhite}
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Grey SMA trousers top + leather belt */}
        <path
          d="M -54 114 L 54 114 L 52 150 L -52 150 Z"
          fill={SCHOOL.uniformGrey}
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <rect x={-54} y={110} width={108} height={11} fill={SCHOOL.ink} />
        <rect x={-10} y={108} width={20} height={15} rx={3} fill={SCHOOL.chalkYellow} stroke={SCHOOL.ink} strokeWidth={2.5} />

        {/* Collar & retro school tie */}
        <polygon
          points="-22,-10 0,16 -34,12"
          fill={SCHOOL.shirtWhite}
          stroke={SCHOOL.ink}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <polygon
          points="22,-10 0,16 34,12"
          fill={SCHOOL.shirtWhite}
          stroke={SCHOOL.ink}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {/* Classic grey-crimson SMA tie */}
        <polygon
          points="-7,14 7,14 11,64 0,76 -11,64"
          fill={SCHOOL.uniformGreyDark}
          stroke={SCHOOL.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <polygon points="-7,14 7,14 5,25 -5,25" fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={2.5} />

        {/* Left chest pocket + OSIS emblem */}
        <rect
          x={14}
          y={28}
          width={28}
          height={30}
          rx={4}
          fill="#F1F3F5"
          stroke={SCHOOL.ink}
          strokeWidth={2.8}
        />
        <rect x={21} y={35} width={14} height={15} rx={3} fill={SCHOOL.antCrimson} />
        <circle cx={28} cy={42} r={3.2} fill={SCHOOL.chalkYellow} />

        {/* Vintage brown leather school bag sling strap */}
        <path
          d="M -38 -4 L 44 108"
          stroke={SCHOOL.boardFrame}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M -38 -4 L 44 108"
          stroke={SCHOOL.ink}
          strokeWidth={2.5}
          strokeDasharray="1 0"
          opacity={0.45}
        />

        {/* Left Arm (anchored cleanly at left shoulder x=-56, y=14) */}
        {prop === "watch" ? (
          <g>
            <path
              d="M -56 14 L -82 54 L -34 62"
              fill="none"
              stroke={SCHOOL.shirtWhite}
              strokeWidth={24}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -56 14 L -82 54 L -34 62"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={-34} cy={62} r={11} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
            <rect x={-48} y={54} width={11} height={16} rx={3} fill={SCHOOL.ink} />
            <circle cx={-42.5} cy={62} r={4} fill={SCHOOL.chalkYellow} />
          </g>
        ) : (
          <g>
            <path
              d="M -56 14 Q -76 62 -64 108"
              fill="none"
              stroke={SCHOOL.shirtWhite}
              strokeWidth={24}
              strokeLinecap="round"
            />
            <path
              d="M -56 14 Q -76 62 -64 108"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <circle cx={-64} cy={110} r={11} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        )}

        {/* Right Arm (anchored cleanly at right shoulder x=56, y=14) */}
        {mood === "waving" ? (
          <g transform={`translate(56, 14) rotate(${waveAngle})`}>
            <path
              d="M 0 0 L 28 -44"
              fill="none"
              stroke={SCHOOL.shirtWhite}
              strokeWidth={24}
              strokeLinecap="round"
            />
            <path
              d="M 0 0 L 28 -44"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <circle cx={30} cy={-48} r={13} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        ) : prop === "foldedNote" ? (
          <g>
            <path
              d="M 56 14 L 82 58 L 62 72"
              fill="none"
              stroke={SCHOOL.shirtWhite}
              strokeWidth={24}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 56 14 L 82 58 L 62 72"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Folded love note */}
            <g transform="translate(52, 54) rotate(-14)">
              <rect
                x={0}
                y={0}
                width={42}
                height={30}
                rx={4}
                fill={SCHOOL.paperCream}
                stroke={SCHOOL.ink}
                strokeWidth={3.2}
              />
              <polyline
                points="2,2 21,17 40,2"
                fill="none"
                stroke={SCHOOL.ink}
                strokeWidth={2.5}
              />
              <circle cx={21} cy={17} r={5} fill={SCHOOL.antCrimson} />
            </g>
            <circle cx={60} cy={74} r={10} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        ) : (
          <g>
            <path
              d="M 56 14 Q 76 62 64 108"
              fill="none"
              stroke={SCHOOL.shirtWhite}
              strokeWidth={24}
              strokeLinecap="round"
            />
            <path
              d="M 56 14 Q 76 62 64 108"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <circle cx={64} cy={110} r={11} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        )}
      </g>

      {/* Neck & Head */}
      <g transform={`translate(0, -14) rotate(${headTilt})`}>
        <rect
          x={-14}
          y={-18}
          width={28}
          height={26}
          rx={8}
          fill="#F3CCA8"
          stroke={SCHOOL.ink}
          strokeWidth={4}
        />

        {/* Ears */}
        <circle cx={-56} cy={-62} r={12} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={4} />
        <circle cx={56} cy={-62} r={12} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={4} />

        {/* Face */}
        <ellipse
          cx={0}
          cy={-66}
          rx={56}
          ry={60}
          fill="#F9DEC4"
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
        />

        {/* Hair: 80s Indonesian SMA neat side-parted hair */}
        <path
          d="M -60 -70 C -64 -128 -26 -144 6 -140 C 46 -136 66 -110 60 -66 C 54 -84 44 -96 26 -96 C 14 -96 6 -104 2 -112 C -6 -98 -24 -90 -44 -90 C -52 -90 -58 -80 -60 -70 Z"
          fill="#2C201B"
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Retro parted highlight */}
        <path
          d="M -26 -122 Q 4 -128 28 -116"
          fill="none"
          stroke="#594338"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Rosy Blush */}
        <ellipse
          cx={-31}
          cy={-48}
          rx={mood === "shy" || mood === "blushHide" ? 13 : 9}
          ry={mood === "shy" || mood === "blushHide" ? 7 : 5}
          fill="#EC8A84"
          opacity={mood === "shy" || mood === "blushHide" ? 0.65 : 0.38}
        />
        <ellipse
          cx={31}
          cy={-48}
          rx={mood === "shy" || mood === "blushHide" ? 13 : 9}
          ry={mood === "shy" || mood === "blushHide" ? 7 : 5}
          fill="#EC8A84"
          opacity={mood === "shy" || mood === "blushHide" ? 0.65 : 0.38}
        />

        {/* Eyes & Eyebrows */}
        {mood === "giggle" ? (
          <g>
            <path d="M -32 -66 Q -22 -78 -12 -66" fill="none" stroke={SCHOOL.ink} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M 12 -66 Q 22 -78 32 -66" fill="none" stroke={SCHOOL.ink} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M -16 -36 Q 0 -18 16 -36 Z" fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
        ) : mood === "nervous" ? (
          <g>
            <circle cx={-22} cy={-66} r={9} fill="#FFFFFF" stroke={SCHOOL.ink} strokeWidth={3.5} />
            <circle cx={22} cy={-66} r={9} fill="#FFFFFF" stroke={SCHOOL.ink} strokeWidth={3.5} />
            <circle cx={-20} cy={-64} r={4} fill={SCHOOL.ink} />
            <circle cx={24} cy={-64} r={4} fill={SCHOOL.ink} />
            <path d="M -34 -82 L -12 -78" stroke={SCHOOL.ink} strokeWidth={3.5} strokeLinecap="round" />
            <path d="M 34 -82 L 12 -78" stroke={SCHOOL.ink} strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={0} cy={-36} rx={7} ry={5} fill="#C96A63" stroke={SCHOOL.ink} strokeWidth={3} />
            {/* Sweatdrop */}
            <path d="M 42 -96 Q 50 -80 42 -74 Q 34 -80 42 -96 Z" fill="#9ED6F0" stroke={SCHOOL.ink} strokeWidth={2.5} />
          </g>
        ) : mood === "shy" || mood === "blushHide" ? (
          <g>
            <circle cx={-20} cy={-65} r={6.5} fill={SCHOOL.ink} />
            <circle cx={24} cy={-65} r={6.5} fill={SCHOOL.ink} />
            <circle cx={-18} cy={-67} r={2.2} fill="#FFFFFF" />
            <circle cx={26} cy={-67} r={2.2} fill="#FFFFFF" />
            <path d="M -33 -80 Q -22 -85 -12 -80" fill="none" stroke={SCHOOL.ink} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 12 -80 Q 22 -85 33 -80" fill="none" stroke={SCHOOL.ink} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M -10 -36 Q 0 -29 10 -36" fill="none" stroke={SCHOOL.ink} strokeWidth={3.8} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx={-22} cy={-66} r={7} fill={SCHOOL.ink} />
            <circle cx={22} cy={-66} r={7} fill={SCHOOL.ink} />
            <circle cx={-19.5} cy={-68.5} r={2.4} fill="#FFFFFF" />
            <circle cx={24.5} cy={-68.5} r={2.4} fill="#FFFFFF" />
            <path d="M -33 -81 Q -22 -86 -12 -81" fill="none" stroke={SCHOOL.ink} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 12 -81 Q 22 -86 33 -81" fill="none" stroke={SCHOOL.ink} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M -15 -38 Q 0 -24 15 -38" fill="none" stroke={SCHOOL.ink} strokeWidth={4} strokeLinecap="round" />
          </g>
        )}

        {/* Optional notebook held up shyly in front of chin */}
        {(prop === "notebook" || mood === "blushHide") && (
          <g transform="translate(-52, -32)">
            <rect
              x={0}
              y={0}
              width={104}
              height={76}
              rx={7}
              fill="#35688C"
              stroke={SCHOOL.ink}
              strokeWidth={4}
            />
            <rect x={16} y={14} width={72} height={24} rx={4} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={2.5} />
            <line x1={26} y1={24} x2={78} y2={24} stroke={SCHOOL.inkSoft} strokeWidth={2.5} strokeLinecap="round" />
            <line x1={26} y1={31} x2={64} y2={31} stroke={SCHOOL.inkSoft} strokeWidth={2.5} strokeLinecap="round" />
            {/* Little fingers gripping the sides of notebook */}
            <circle cx={-4} cy={38} r={10} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
            <circle cx={108} cy={38} r={10} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        )}
      </g>
    </g>
  );
};

interface SintaProps {
  x: number;
  y: number;
  scale?: number;
  mood?: SintaMood;
  prop?: "none" | "books" | "foldedNote" | "origamiHeart";
  sway?: number;
  showLegs?: boolean;
  walkPhase?: number;
  facing?: 1 | -1;
}

export const SintaCharacter: React.FC<SintaProps> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  prop = "none",
  sway = 0,
  showLegs = false,
  walkPhase = 0,
  facing = 1,
}) => {
  const headTilt = sway * -2.2;
  const bodyBob = Math.abs(Math.sin(walkPhase + 0.6)) * (showLegs ? -8 : 0);
  const leftLegRot = showLegs ? Math.sin(walkPhase + 0.6) * 13 : 0;
  const rightLegRot = showLegs ? -Math.sin(walkPhase + 0.6) * 13 : 0;
  const waveAngle = mood === "waving" ? 26 + Math.sin(walkPhase * 1.4) * 14 : 0;

  return (
    <g transform={`translate(${x}, ${y + bodyBob}) scale(${scale * facing}, ${scale})`}>
      {/* Back Hair Layer (long neat 80s shoulder-length hair) */}
      <path
        d="M -66 -80 C -74 -20 -72 34 -56 64 L 56 64 C 72 34 74 -20 66 -80 Z"
        fill="#2E1F1A"
        stroke={SCHOOL.ink}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />

      {/* Optional walking legs (white socks + black school shoes) */}
      {showLegs && (
        <g>
          <g transform={`translate(-20, 146) rotate(${leftLegRot})`}>
            <rect x={-11} y={0} width={22} height={54} rx={8} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.8} />
            <rect x={-11} y={40} width={22} height={36} fill={SCHOOL.shirtWhite} stroke={SCHOOL.ink} strokeWidth={3.8} />
            <rect x={-15} y={70} width={34} height={18} rx={8} fill={SCHOOL.ink} />
          </g>
          <g transform={`translate(20, 146) rotate(${rightLegRot})`}>
            <rect x={-11} y={0} width={22} height={54} rx={8} fill="#F3CCA8" stroke={SCHOOL.ink} strokeWidth={3.8} />
            <rect x={-11} y={40} width={22} height={36} fill="#E9ECEF" stroke={SCHOOL.ink} strokeWidth={3.8} />
            <rect x={-15} y={70} width={34} height={18} rx={8} fill={SCHOOL.ink} />
          </g>
        </g>
      )}

      {/* Torso: Crisp White SMA Blouse + Pleated Grey Skirt */}
      <g transform={`rotate(${sway * -1.0})`}>
        <path
          d="M -52 18 C -56 2 -38 -10 -18 -10 L 18 -10 C 38 -10 56 2 52 18 L 48 106 L -48 106 Z"
          fill={SCHOOL.shirtWhite}
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Pleated Grey SMA Skirt */}
        <path
          d="M -48 100 L 48 100 L 66 156 L -66 156 Z"
          fill={SCHOOL.uniformGrey}
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Skirt pleats */}
        <line x1={-24} y1={102} x2={-34} y2={154} stroke={SCHOOL.uniformGreyDark} strokeWidth={3.5} />
        <line x1={0} y1={102} x2={0} y2={154} stroke={SCHOOL.uniformGreyDark} strokeWidth={3.5} />
        <line x1={24} y1={102} x2={34} y2={154} stroke={SCHOOL.uniformGreyDark} strokeWidth={3.5} />
        {/* Waistband */}
        <rect x={-50} y={96} width={100} height={10} fill={SCHOOL.uniformGreyDark} stroke={SCHOOL.ink} strokeWidth={3} />

        {/* Sailor/Peter-Pan Collar + Red Ribbon Bow */}
        <path
          d="M -28 -8 Q -16 18 0 12 Q 16 18 28 -8 Z"
          fill={SCHOOL.shirtWhite}
          stroke={SCHOOL.ink}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <polygon points="0,14 -16,24 -12,32 0,21 12,32 16,24" fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={0} cy={16} r={5} fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={2.5} />

        {/* Left chest OSIS badge */}
        <rect x={16} y={32} width={16} height={18} rx={3} fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={2.2} />
        <circle cx={24} cy={41} r={3.5} fill={SCHOOL.chalkYellow} />

        {/* Left Arm */}
        {mood === "waving" ? (
          <g transform={`translate(-50, 14) rotate(${waveAngle})`}>
            <path d="M 0 0 L -28 -44" fill="none" stroke={SCHOOL.shirtWhite} strokeWidth={22} strokeLinecap="round" />
            <path d="M 0 0 L -28 -44" fill="none" stroke={SCHOOL.ink} strokeWidth={4} strokeLinecap="round" />
            <circle cx={-30} cy={-48} r={12} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        ) : (
          <g>
            <path d="M -50 14 Q -68 56 -54 98" fill="none" stroke={SCHOOL.shirtWhite} strokeWidth={22} strokeLinecap="round" />
            <path d="M -50 14 Q -68 56 -54 98" fill="none" stroke={SCHOOL.ink} strokeWidth={4} strokeLinecap="round" />
            <circle cx={-54} cy={100} r={10} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
          </g>
        )}

        {/* Right Arm */}
        <g>
          <path d="M 50 14 Q 68 56 54 98" fill="none" stroke={SCHOOL.shirtWhite} strokeWidth={22} strokeLinecap="round" />
          <path d="M 50 14 Q 68 56 54 98" fill="none" stroke={SCHOOL.ink} strokeWidth={4} strokeLinecap="round" />
          <circle cx={54} cy={100} r={10} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.5} />
        </g>

        {/* Optional Held Props */}
        {prop === "books" && (
          <g transform="translate(-44, 48) rotate(-6)">
            <rect x={0} y={0} width={88} height={54} rx={6} fill={SCHOOL.boardMid} stroke={SCHOOL.ink} strokeWidth={3.8} />
            <rect x={6} y={8} width={76} height={38} rx={4} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={2.5} />
            <line x1={16} y1={22} x2={68} y2={22} stroke={SCHOOL.paperLineBlue} strokeWidth={3} />
            <line x1={16} y1={33} x2={56} y2={33} stroke={SCHOOL.paperLineBlue} strokeWidth={3} />
            <circle cx={-2} cy={28} r={9} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.2} />
            <circle cx={90} cy={28} r={9} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={3.2} />
          </g>
        )}
        {prop === "foldedNote" && (
          <g transform="translate(-24, 52) rotate(6)">
            <rect x={0} y={0} width={48} height={34} rx={4} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={3.2} />
            <polyline points="2,2 24,18 46,2" fill="none" stroke={SCHOOL.ink} strokeWidth={2.5} />
            <circle cx={24} cy={18} r={5.5} fill={SCHOOL.antCrimson} />
          </g>
        )}
        {prop === "origamiHeart" && (
          <g transform="translate(-18, 52)">
            <path
              d="M 18 32 C 18 32 -4 18 -4 7 C -4 0 3 -4 10 -4 C 14 -4 17 -1 18 2 C 19 -1 22 -4 26 -4 C 33 -4 40 0 40 7 C 40 18 18 32 18 32 Z"
              fill={SCHOOL.antCrimson}
              stroke={SCHOOL.ink}
              strokeWidth={3.2}
            />
          </g>
        )}
      </g>

      {/* Neck & Head */}
      <g transform={`translate(0, -16) rotate(${headTilt})`}>
        <rect x={-12} y={-16} width={24} height={24} rx={7} fill="#F3CCA8" stroke={SCHOOL.ink} strokeWidth={3.8} />
        {/* Face */}
        <ellipse cx={0} cy={-64} rx={54} ry={58} fill="#F9DEC4" stroke={SCHOOL.ink} strokeWidth={4.5} />

        {/* Front Bangs */}
        <path
          d="M -58 -68 C -60 -126 -24 -138 0 -138 C 24 -138 60 -126 58 -68 C 46 -84 32 -96 18 -94 C 12 -82 6 -94 -2 -94 C -14 -94 -26 -80 -34 -92 C -46 -88 -52 -78 -58 -68 Z"
          fill="#2E1F1A"
          stroke={SCHOOL.ink}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Twin Red Hair Ribbons / Clips */}
        <g transform="translate(-44, -104) rotate(-22)">
          <rect x={-14} y={-6} width={28} height={12} rx={5} fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={3} />
          <circle cx={0} cy={0} r={4} fill={SCHOOL.chalkYellow} />
        </g>
        <g transform="translate(44, -104) rotate(22)">
          <rect x={-14} y={-6} width={28} height={12} rx={5} fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={3} />
          <circle cx={0} cy={0} r={4} fill={SCHOOL.chalkYellow} />
        </g>

        {/* Soft Rosy Cheeks */}
        <ellipse cx={-30} cy={-46} rx={11} ry={6} fill="#F08B87" opacity={0.55} />
        <ellipse cx={30} cy={-46} rx={11} ry={6} fill="#F08B87" opacity={0.55} />

        {/* Eyes & Mouth */}
        {mood === "giggle" ? (
          <g>
            <path d="M -31 -64 Q -21 -76 -11 -64" fill="none" stroke={SCHOOL.ink} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M 11 -64 Q 21 -76 31 -64" fill="none" stroke={SCHOOL.ink} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M -14 -36 Q 0 -20 14 -36 Z" fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={3.2} strokeLinejoin="round" />
          </g>
        ) : mood === "reading" ? (
          <g>
            <path d="M -30 -62 Q -21 -56 -12 -62" fill="none" stroke={SCHOOL.ink} strokeWidth={4} strokeLinecap="round" />
            <path d="M 12 -62 Q 21 -56 30 -62" fill="none" stroke={SCHOOL.ink} strokeWidth={4} strokeLinecap="round" />
            <path d="M -11 -36 Q 0 -27 11 -36" fill="none" stroke={SCHOOL.ink} strokeWidth={3.6} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx={-21} cy={-64} r={7.2} fill={SCHOOL.ink} />
            <circle cx={21} cy={-64} r={7.2} fill={SCHOOL.ink} />
            <circle cx={-18.5} cy={-67} r={2.5} fill="#FFFFFF" />
            <circle cx={23.5} cy={-67} r={2.5} fill="#FFFFFF" />
            {/* Tiny eyelashes */}
            <line x1={-28} y1={-69} x2={-33} y2={-72} stroke={SCHOOL.ink} strokeWidth={2.8} strokeLinecap="round" />
            <line x1={28} y1={-69} x2={33} y2={-72} stroke={SCHOOL.ink} strokeWidth={2.8} strokeLinecap="round" />
            <path d="M -14 -37 Q 0 -24 14 -37" fill="none" stroke={SCHOOL.ink} strokeWidth={3.8} strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};

interface RedAntProps {
  x: number;
  y: number;
  scale?: number;
  phase?: number;
  lookMode?: "forward" | "suspicious" | "happy";
  facing?: 1 | -1;
}

/** Iconic animated Semut Merah (Red Ant) marching along the school wall */
export const RedAntSprite: React.FC<RedAntProps> = ({
  x,
  y,
  scale = 1,
  phase = 0,
  lookMode = "forward",
  facing = 1,
}) => {
  const legA = Math.sin(phase) * 14;
  const legB = -Math.sin(phase) * 14;
  const bob = Math.abs(Math.sin(phase)) * -3;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale * facing}, ${scale})`}>
      {/* 6 Animated Legs */}
      <g stroke={SCHOOL.ink} strokeWidth={3.5} strokeLinecap="round">
        <line x1={-8} y1={4} x2={-16 + legA * 0.35} y2={20} />
        <line x1={0} y1={4} x2={-2 + legB * 0.35} y2={20} />
        <line x1={8} y1={4} x2={14 + legA * 0.35} y2={20} />
        <line x1={-12} y1={4} x2={-22 + legB * 0.35} y2={17} opacity={0.7} />
        <line x1={4} y1={4} x2={6 + legA * 0.35} y2={17} opacity={0.7} />
        <line x1={14} y1={4} x2={22 + legB * 0.35} y2={17} opacity={0.7} />
      </g>

      {/* Abdomen (back) */}
      <ellipse cx={-24} cy={-2} rx={16} ry={12} fill={SCHOOL.antCrimsonDeep} stroke={SCHOOL.ink} strokeWidth={3.5} />
      <ellipse cx={-26} cy={-6} rx={6} ry={3.5} fill="#F2766F" opacity={0.45} />

      {/* Thorax (middle) */}
      <ellipse cx={-2} cy={0} rx={11} ry={9} fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={3.5} />

      {/* Head (front) */}
      <circle cx={18} cy={-4} r={13} fill={SCHOOL.antCrimson} stroke={SCHOOL.ink} strokeWidth={3.5} />

      {/* Curved Antennae */}
      <path d="M 22 -16 Q 28 -30 37 -28" fill="none" stroke={SCHOOL.ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M 15 -16 Q 17 -31 26 -32" fill="none" stroke={SCHOOL.ink} strokeWidth={3} strokeLinecap="round" />

      {/* Expressive Cartoon Eyes */}
      {lookMode === "suspicious" ? (
        <g>
          <circle cx={15} cy={-6} r={5.2} fill="#FFFFFF" stroke={SCHOOL.ink} strokeWidth={2.2} />
          <circle cx={24} cy={-6} r={5.2} fill="#FFFFFF" stroke={SCHOOL.ink} strokeWidth={2.2} />
          {/* Sideways-glancing pupils */}
          <circle cx={17} cy={-5.5} r={2.4} fill={SCHOOL.ink} />
          <circle cx={26} cy={-5.5} r={2.4} fill={SCHOOL.ink} />
          {/* Slanted suspicious eyelids/brows */}
          <line x1={10} y1={-11} x2={20} y2={-9} stroke={SCHOOL.ink} strokeWidth={3} strokeLinecap="round" />
          <line x1={29} y1={-11} x2={19} y2={-9} stroke={SCHOOL.ink} strokeWidth={3} strokeLinecap="round" />
        </g>
      ) : lookMode === "happy" ? (
        <g>
          <path d="M 12 -6 Q 15 -11 18 -6" fill="none" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" />
          <path d="M 21 -6 Q 24 -11 27 -6" fill="none" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" />
          <path d="M 15 1 Q 20 5 25 1" fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx={22} cy={-6} r={4.2} fill="#FFFFFF" stroke={SCHOOL.ink} strokeWidth={2} />
          <circle cx={23.5} cy={-6} r={2} fill={SCHOOL.ink} />
        </g>
      )}
    </g>
  );
};

interface PaperAirplaneProps {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
}

export const PaperAirplaneSvg: React.FC<PaperAirplaneProps> = ({
  x,
  y,
  rotate = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    <polygon
      points="-48,-12 52,-4 -30,24"
      fill={SCHOOL.paperCream}
      stroke={SCHOOL.ink}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <polygon
      points="-30,24 52,-4 -14,10"
      fill="#D7E5F0"
      stroke={SCHOOL.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <line x1={-22} y1={4} x2={34} y2={-2} stroke={SCHOOL.paperLineBlue} strokeWidth={2} />
  </g>
);
