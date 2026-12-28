import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import {
  cardReveal,
  EASE,
  retroSway,
  SCHOOL,
} from "../utils/motion";
import {
  BudiCharacter,
  PaperAirplaneSvg,
  RedAntSprite,
  SintaCharacter,
} from "./SchoolCharacters";
import { NotebookPaperBackdrop, SchoolSceneProps } from "./SchoolScenesAct1";

/** Reusable Classic Indonesian Green Classroom Chalkboard Backdrop */
const ChalkboardBackdrop: React.FC<{ idPrefix: string; globalSec: number; rays?: boolean }> = ({
  idPrefix,
  globalSec,
  rays = false,
}) => {
  const rayRot = globalSec * 4.5;
  return (
    <g>
      <defs>
        <radialGradient id={`${idPrefix}-board`} cx="50%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#2C5D4F" />
          <stop offset="62%" stopColor="#1E4137" />
          <stop offset="100%" stopColor="#132B24" />
        </radialGradient>
      </defs>

      {/* Deep vintage green slate */}
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${idPrefix}-board)`} />

      {/* Optional golden chalk sunbeams for the Viewer-Request Climax */}
      {rays && (
        <g transform={`translate(540, 940) rotate(${rayRot})`} opacity={0.14}>
          {Array.from({ length: 12 }, (_, i) => (
            <polygon
              key={i}
              points="0,0 -48,-950 48,-950"
              fill={SCHOOL.chalkYellow}
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
      )}

      {/* Subtle wooden teak chalkboard frame edges */}
      <rect
        x={22}
        y={22}
        width={1036}
        height={1876}
        rx={18}
        fill="none"
        stroke={SCHOOL.boardFrame}
        strokeWidth={22}
      />
      <rect
        x={33}
        y={33}
        width={1014}
        height={1854}
        rx={12}
        fill="none"
        stroke={SCHOOL.boardFrameDark}
        strokeWidth={4}
      />

      {/* Chalk dust sparkles drifting upward */}
      {[
        { x: 170, y: 540, r: 4 },
        { x: 890, y: 620, r: 5 },
        { x: 240, y: 1240, r: 3.5 },
        { x: 850, y: 1180, r: 4.5 },
        { x: 540, y: 560, r: 3.5 },
        { x: 150, y: 920, r: 4 },
        { x: 930, y: 880, r: 4 },
      ].map((dot, idx) => (
        <circle
          key={idx}
          cx={dot.x + Math.sin(globalSec * 1.4 + idx) * 10}
          cy={dot.y - ((globalSec * 18 + idx * 90) % 160)}
          r={dot.r}
          fill={idx % 2 === 0 ? SCHOOL.chalkYellow : SCHOOL.chalkSoft}
          opacity={0.45 + Math.sin(globalSec * 3 + idx) * 0.25}
        />
      ))}
    </g>
  );
};

/**
 * SCENE 07 (39.2s - 47.9s): ★ REQUEST PENONTON HERO CLIMAX ★
 * "Sungguh aneh tapi nyata / Takkan terlupa"
 * Chalkboard bursts with golden hand-sketched chalk heart, soaring paper plane, Budi & Sinta!
 */
export const Scene07RequestHighlight: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [38.4, 48.7], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.7);
  const pulse = 1 + audio.bass * 0.045;
  const ribbonRev = cardReveal(globalSec, 39.35, 0.5);

  const localT = Math.max(0, globalSec - 39.2);
  const planeX = interpolate(localT, [0, 8.7], [110, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const planeY = 610 - Math.sin(localT * 0.75) * 68;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <ChalkboardBackdrop idPrefix="kk07" globalSec={globalSec} rays />

          {/* Hand-sketched Double Chalk Heart framing Budi & Sinta */}
          <g transform={`translate(540, 1020) scale(${pulse})`}>
            <path
              d="M 0 285 C 0 285 -355 110 -355 -95 C -355 -225 -255 -305 -140 -305 C -65 -305 -18 -260 0 -208 C 18 -260 65 -305 140 -305 C 255 -305 355 -225 355 -95 C 355 110 0 285 0 285 Z"
              fill="rgba(247, 208, 96, 0.09)"
              stroke={SCHOOL.chalkYellow}
              strokeWidth={7}
              strokeDasharray="18 10"
              strokeLinecap="round"
            />
            <path
              d="M 0 262 C 0 262 -325 98 -325 -90 C -325 -208 -235 -280 -128 -280 C -60 -280 -16 -238 0 -192 C 16 -238 60 -280 128 -280 C 235 -280 325 -208 325 -90 C 325 98 0 262 0 262 Z"
              fill="none"
              stroke={SCHOOL.chalkSoft}
              strokeWidth={3.5}
              opacity={0.75}
            />
          </g>

          {/* Dashed chalk trail + Paper Airplane soaring overhead */}
          <path
            d="M 110 610 Q 540 500 960 600"
            fill="none"
            stroke={SCHOOL.chalkSoft}
            strokeWidth={3.5}
            strokeDasharray="10 12"
            opacity={0.6}
          />
          <PaperAirplaneSvg
            x={planeX}
            y={planeY}
            rotate={-8 + Math.cos(localT * 0.75) * 10}
            scale={1.1}
          />

          {/* Budi & Sinta laughing happily side-by-side inside the chalk heart */}
          <BudiCharacter
            x={392}
            y={1088}
            scale={1.48 + audio.bass * 0.02}
            mood="giggle"
            prop="foldedNote"
            sway={sway}
          />
          <SintaCharacter
            x={688}
            y={1094}
            scale={1.48 + audio.bass * 0.02}
            mood="giggle"
            prop="origamiHeart"
            sway={sway}
          />

          {/* Chalk doodle stars flanking characters */}
          {[
            { x: 150, y: 860, s: 1.0 },
            { x: 930, y: 840, s: 1.1 },
            { x: 180, y: 1280, s: 0.8 },
            { x: 905, y: 1265, s: 0.9 },
          ].map((st, idx) => (
            <g
              key={idx}
              transform={`translate(${st.x}, ${st.y}) scale(${st.s * (0.9 + Math.sin(globalSec * 4 + idx) * 0.14)})`}
            >
              <polygon
                points="0,-24 6,-7 24,-7 10,4 15,22 0,11 -15,22 -10,4 -24,-7 -6,-7"
                fill={SCHOOL.chalkYellow}
                stroke={SCHOOL.chalkSoft}
                strokeWidth={2}
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Gold Chalk Ribbon Header: ★ REQUEST PENONTON • SUNGGUH ANEH TAPI NYATA (Safe Zone: top 356px) */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: ribbonRev.opacity,
          transform: `translateY(${ribbonRev.y}px) scale(${ribbonRev.scale})`,
        }}
      >
        <div
          style={{
            backgroundColor: SCHOOL.chalkYellow,
            borderRadius: 999,
            border: `3px solid ${SCHOOL.ink}`,
            boxShadow: "0 6px 0 rgba(19, 43, 36, 0.45)",
            padding: "10px 28px",
            fontFamily: FONTS.sans,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: SCHOOL.ink,
          }}
        >
          ★ REQUEST PENONTON • SUNGGUH ANEH TAPI NYATA
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 08 (47.9s - 56.0s): "Kisah kasih di sekolah / Dengan si dia"
 * Bright sunlit Indonesian schoolyard, waving Merah Putih flagpole, Budi & Sinta walking side by side!
 */
export const Scene08SchoolyardWalk: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const localT = Math.max(0, globalSec - 47.9);
  const walkX = interpolate(globalSec, [47.1, 56.8], [-35, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.75);
  const flagWave = Math.sin(globalSec * 5.2) * 8;
  const planeX = interpolate(localT, [0, 8.1], [960, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const planeY = 520 + Math.sin(localT * 1.1) * 44;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="kk08-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ED0EB" />
            <stop offset="56%" stopColor="#E6F2F7" />
            <stop offset="100%" stopColor="#FBE7C6" />
          </linearGradient>
        </defs>

        {/* Bright afternoon sky */}
        <rect x={0} y={0} width={1080} height={1920} fill="url(#kk08-sky)" />

        {/* Warm afternoon sun */}
        <circle cx={860} cy={470} r={74} fill={SCHOOL.chalkYellow} opacity={0.95} />
        <circle cx={860} cy={470} r={104} fill={SCHOOL.chalkYellow} opacity={0.24} />

        {/* Drifting storybook clouds */}
        <g transform={`translate(${160 + localT * 12}, 470)`} opacity={0.92}>
          <ellipse cx={0} cy={0} rx={86} ry={34} fill="#FFFFFF" />
          <ellipse cx={-40} cy={-16} rx={48} ry={26} fill="#FFFFFF" />
          <ellipse cx={44} cy={-10} rx={52} ry={24} fill="#FFFFFF" />
        </g>

        {/* Classic Indonesian school building facade in midground (nameplate sits cleanly above heads) */}
        <g transform="translate(0, 680)">
          {/* Terracotta tiled roof */}
          <polygon points="40,140 540,25 1040,140" fill="#B8563C" stroke={SCHOOL.ink} strokeWidth={4} strokeLinejoin="round" />
          {/* Whitewashed school wall */}
          <rect x={80} y={140} width={920} height={380} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={4} />
          {/* Classroom windows */}
          {[160, 340, 620, 800].map((wx, idx) => (
            <g key={idx} transform={`translate(${wx}, 208)`}>
              <rect x={0} y={0} width={110} height={125} rx={6} fill="#6C9E92" stroke={SCHOOL.ink} strokeWidth={3.5} />
              <line x1={55} y1={0} x2={55} y2={125} stroke={SCHOOL.paperCream} strokeWidth={5} />
              <line x1={0} y1={62} x2={110} y2={62} stroke={SCHOOL.paperCream} strokeWidth={5} />
            </g>
          ))}
          {/* Center school nameplate mounted cleanly high on the facade */}
          <rect x={445} y={146} width={190} height={44} rx={8} fill={SCHOOL.boardDeep} stroke={SCHOOL.ink} strokeWidth={3} />
          <text
            x={540}
            y={175}
            textAnchor="middle"
            fill={SCHOOL.chalkYellow}
            fontFamily={FONTS.mono}
            fontSize={20}
            fontWeight={700}
          >
            SMA NEGERI '87
          </text>
        </g>

        {/* Flagpole with gently waving Merah Putih */}
        <g transform="translate(150, 440)">
          <line x1={0} y1={0} x2={0} y2={760} stroke="#D8DCE0" strokeWidth={9} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={760} stroke={SCHOOL.ink} strokeWidth={2.5} />
          <circle cx={0} cy={-4} r={9} fill={SCHOOL.chalkYellow} stroke={SCHOOL.ink} strokeWidth={2.5} />
          {/* Red upper stripe */}
          <path
            d={`M 4 10 Q 52 ${10 + flagWave} 104 ${14 - flagWave * 0.5} L 104 ${44 - flagWave * 0.5} Q 52 ${40 + flagWave} 4 40 Z`}
            fill={SCHOOL.antCrimson}
            stroke={SCHOOL.ink}
            strokeWidth={2.5}
          />
          {/* White lower stripe */}
          <path
            d={`M 4 40 Q 52 ${40 + flagWave} 104 ${44 - flagWave * 0.5} L 104 ${74 - flagWave * 0.5} Q 52 ${70 + flagWave} 4 70 Z`}
            fill="#FFFFFF"
            stroke={SCHOOL.ink}
            strokeWidth={2.5}
          />
        </g>

        {/* Schoolyard courtyard ground & green lawn strip */}
        <rect x={0} y={1185} width={1080} height={735} fill="#88A878" />
        <rect x={0} y={1255} width={1080} height={665} fill="#DEC79E" />
        <line x1={0} y1={1255} x2={1080} y2={1255} stroke={SCHOOL.ink} strokeWidth={4} />

        {/* Paper airplane gliding left across the sky */}
        <PaperAirplaneSvg x={planeX} y={planeY} rotate={186 + Math.cos(localT * 1.1) * 8} scale={1.0} />

        {/* Budi & Sinta walking happily side by side across schoolyard */}
        <g transform={`translate(${walkX}, 0)`}>
          <BudiCharacter
            x={415}
            y={1148}
            scale={1.34 + audio.bass * 0.015}
            mood="happy"
            sway={sway}
            showLegs
            walkPhase={globalSec * 5.2}
          />
          <SintaCharacter
            x={650}
            y={1152}
            scale={1.34 + audio.bass * 0.015}
            mood="giggle"
            prop="books"
            sway={sway}
            showLegs
            walkPhase={globalSec * 5.2}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 09 (56.0s - 62.6s): "Tiada masa paling indah / Masa-masa di sekolah"
 * Cozy 80s Classroom Desk Scene: Budi & Sinta seated behind wooden school desks passing origami heart!
 */
export const Scene09ClassroomNotes: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [55.2, 63.4], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.55);
  const noteSlide = interpolate(globalSec, [56.8, 60.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const origamiX = interpolate(noteSlide, [0, 1], [440, 610], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <ChalkboardBackdrop idPrefix="kk09" globalSec={globalSec} />

          {/* Handwritten chalk classroom header on blackboard (Safe Zone: y = 430..530) */}
          <text
            x={540}
            y={442}
            textAnchor="middle"
            fill={SCHOOL.chalkSoft}
            fontFamily={FONTS.serifItalic}
            fontSize={38}
            fontWeight={700}
            opacity={0.92}
          >
            Senin, 1987 • Kelas II-A
          </text>
          <line
            x1={290}
            y1={462}
            x2={790}
            y2={462}
            stroke={SCHOOL.chalkYellow}
            strokeWidth={3.5}
            strokeDasharray="12 8"
            opacity={0.75}
          />
          <text
            x={540}
            y={512}
            textAnchor="middle"
            fill={SCHOOL.chalkYellow}
            fontFamily={FONTS.sans}
            fontSize={24}
            fontWeight={700}
            opacity={0.85}
          >
            &ldquo;Teman sebangku yang paling bikin deg-degan&rdquo;
          </text>

          {/* Budi & Sinta seated behind classic wooden desk */}
          <BudiCharacter
            x={362}
            y={1045}
            scale={1.45 + audio.bass * 0.015}
            mood="happy"
            sway={sway}
          />
          <SintaCharacter
            x={718}
            y={1052}
            scale={1.45 + audio.bass * 0.015}
            mood="giggle"
            sway={sway}
          />

          {/* Classic Indonesian Wooden Classroom Double Desk in foreground */}
          <g transform="translate(110, 1145)">
            <rect x={0} y={0} width={860} height={42} rx={8} fill="#B87A44" stroke={SCHOOL.ink} strokeWidth={4.5} />
            <rect x={36} y={42} width={788} height={240} fill="#8C5A34" stroke={SCHOOL.ink} strokeWidth={4.5} />
            <line x1={430} y1={42} x2={430} y2={282} stroke={SCHOOL.ink} strokeWidth={4} />
            {/* Open notebooks & yellow pencils on desk */}
            <rect x={110} y={-22} width={160} height={22} rx={4} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={3} />
            <rect x={590} y={-22} width={160} height={22} rx={4} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={3} />
            {/* Sliding red origami heart note gliding from Budi to Sinta! */}
            <g transform={`translate(${origamiX - 110}, -30) rotate(${Math.sin(globalSec * 4) * 6})`}>
              <path
                d="M 0 26 C 0 26 -24 10 -24 -4 C -24 -13 -16 -19 -8 -19 C -3 -19 0 -15 0 -11 C 0 -15 3 -19 8 -19 C 16 -19 24 -13 24 -4 C 24 10 0 26 0 26 Z"
                fill={SCHOOL.antCrimson}
                stroke={SCHOOL.ink}
                strokeWidth={3.2}
              />
            </g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 (62.6s - 69.5s): "Tiada kisah paling indah / Kisah kasih di sekolah"
 * Golden-Hour School Gate framed inside a rising Vintage Polaroid Snapshot!
 */
export const Scene10GoldenGate: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [61.8, 70.3], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.55);
  const polaroidRev = cardReveal(globalSec, 63.0, 0.7);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="kk10-sunset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D67C52" />
            <stop offset="48%" stopColor="#F4B872" />
            <stop offset="100%" stopColor="#FCE4B0" />
          </linearGradient>
        </defs>

        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#kk10-sunset)" />

          {/* Large low afternoon golden sun */}
          <circle cx={540} cy={835} r={190} fill="#FFF3C4" opacity={0.78} />
          <circle cx={540} cy={835} r={260} fill="#FFE29A" opacity={0.28} />

          {/* Vintage Polaroid Photo Frame enveloping the Golden School Gate */}
          <g
            opacity={polaroidRev.opacity}
            transform={`translate(540, ${915 + polaroidRev.y}) scale(${polaroidRev.scale}) rotate(-1.2) translate(-430, -490)`}
          >
            {/* Outer cream Polaroid border */}
            <rect
              x={0}
              y={0}
              width={860}
              height={955}
              rx={16}
              fill={SCHOOL.paperCream}
              stroke={SCHOOL.ink}
              strokeWidth={5}
            />
            {/* Inner photo sky window */}
            <rect
              x={38}
              y={42}
              width={784}
              height={735}
              rx={8}
              fill="#F8C884"
              stroke={SCHOOL.ink}
              strokeWidth={3.5}
            />
            {/* Sun inside photo */}
            <circle cx={430} cy={310} r={120} fill="#FFF5CE" opacity={0.85} />
            {/* Classic white school gate pillars */}
            <rect x={78} y={320} width={92} height={456} fill="#F4EFE2" stroke={SCHOOL.ink} strokeWidth={4} />
            <rect x={68} y={300} width={112} height={28} rx={4} fill="#D9CCB0" stroke={SCHOOL.ink} strokeWidth={4} />
            <rect x={690} y={320} width={92} height={456} fill="#F4EFE2" stroke={SCHOOL.ink} strokeWidth={4} />
            <rect x={680} y={300} width={112} height={28} rx={4} fill="#D9CCB0" stroke={SCHOOL.ink} strokeWidth={4} />
            {/* Gate arch sign */}
            <path d="M 124 300 Q 430 165 736 300" fill="none" stroke={SCHOOL.boardDeep} strokeWidth={12} />
            <rect x={280} y={208} width={300} height={46} rx={8} fill={SCHOOL.boardDeep} stroke={SCHOOL.ink} strokeWidth={3} />
            <text
              x={430}
              y={238}
              textAnchor="middle"
              fill={SCHOOL.chalkYellow}
              fontFamily={FONTS.mono}
              fontSize={19}
              fontWeight={700}
            >
              GERBANG SEKOLAH
            </text>

            {/* Ground strip inside Polaroid */}
            <rect x={38} y={660} width={784} height={117} fill="#D7B27D" />

            {/* Budi & Sinta standing together waving warmly at the school gate */}
            <BudiCharacter
              x={318}
              y={548}
              scale={1.32 + audio.bass * 0.015}
              mood="happy"
              sway={sway}
            />
            <SintaCharacter
              x={544}
              y={554}
              scale={1.32 + audio.bass * 0.015}
              mood="giggle"
              prop="books"
              sway={sway}
            />

            {/* Handwritten Polaroid caption bottom strip */}
            <text
              x={430}
              y={862}
              textAnchor="middle"
              fill={SCHOOL.boardDeep}
              fontFamily={FONTS.serifItalic}
              fontSize={38}
              fontWeight={700}
            >
              Kenangan Putih Abu-Abu &apos;87
            </text>
            <text
              x={430}
              y={908}
              textAnchor="middle"
              fill={SCHOOL.antCrimson}
              fontFamily={FONTS.mono}
              fontSize={18}
              fontWeight={700}
            >
              BUDI &amp; SINTA • TAKKAN TERLUPA
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 11 (69.5s - 75.6s): Nostalgic 80s synth-strings closing melody
 * School Yearbook Album Page with taped Polaroid, smiling Red Ant cameo & live 12-band equalizer!
 */
export const Scene11YearbookScrapbook: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const cardRev = cardReveal(globalSec, 69.7, 0.6);
  const sway = retroSway(globalSec, 0.5);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <NotebookPaperBackdrop idPrefix="kk11" />

        {/* Scrapbook Header Title (Safe Zone: y = 410..480) */}
        <g opacity={cardRev.opacity} transform={`translate(0, ${cardRev.y})`}>
          <text
            x={555}
            y={435}
            textAnchor="middle"
            fill={SCHOOL.antCrimson}
            fontFamily={FONTS.mono}
            fontSize={20}
            fontWeight={700}
            letterSpacing={2}
          >
            ALBUM KENANGAN • ANGKATAN &apos;87
          </text>
          <text
            x={555}
            y={496}
            textAnchor="middle"
            fill={SCHOOL.boardDeep}
            fontFamily={FONTS.serifItalic}
            fontSize={52}
            fontWeight={700}
          >
            Kisah Kasih Di Sekolah
          </text>
        </g>

        {/* Pinned Yearbook Card in center */}
        <g
          opacity={cardRev.opacity}
          transform={`translate(555, 910) scale(${cardRev.scale}) rotate(1.1) translate(-350, -310)`}
        >
          <rect x={0} y={0} width={700} height={620} rx={20} fill="#FFFFFF" stroke={SCHOOL.ink} strokeWidth={4.5} />
          <rect x={28} y={28} width={644} height={470} rx={12} fill={SCHOOL.boardMid} stroke={SCHOOL.ink} strokeWidth={3} />
          {/* Warm glow circle behind couple */}
          <circle cx={350} cy={270} r={195} fill={SCHOOL.chalkYellow} opacity={0.18} />

          <BudiCharacter x={242} y={328} scale={1.25} mood="waving" sway={sway} walkPhase={globalSec * 4} />
          <SintaCharacter x={458} y={332} scale={1.25} mood="waving" sway={sway} walkPhase={globalSec * 4} />

          {/* Masking tape strips at top corners */}
          <rect x={-22} y={-14} width={110} height={28} fill={SCHOOL.chalkYellow} opacity={0.85} stroke={SCHOOL.ink} strokeWidth={2.5} transform="rotate(-24 30 0)" />
          <rect x={612} y={-14} width={110} height={28} fill={SCHOOL.chalkYellow} opacity={0.85} stroke={SCHOOL.ink} strokeWidth={2.5} transform="rotate(24 670 0)" />

          {/* Yearbook handwritten signature with generous side margin */}
          <text
            x={350}
            y={564}
            textAnchor="middle"
            fill={SCHOOL.ink}
            fontFamily={FONTS.serifItalic}
            fontSize={27}
            fontWeight={700}
          >
            &ldquo;Sungguh aneh tapi nyata, takkan terlupa.&rdquo;
          </text>
        </g>

        {/* Happy Red Ant Cameo waving at bottom of notebook page! */}
        <g transform="translate(260, 1345)">
          <RedAntSprite x={0} y={0} scale={1.25} phase={globalSec * 9} lookMode="happy" />
          <text
            x={64}
            y={6}
            fill={SCHOOL.antCrimsonDeep}
            fontFamily={FONTS.sans}
            fontSize={22}
            fontWeight={700}
          >
            Semut merah ikut senyum sekarang!
          </text>
        </g>

        {/* Live 12-band synth-string equalizer */}
        <g transform="translate(310, 1455)">
          {audio.bands.map((val, idx) => {
            const h = 12 + val * 58;
            return (
              <rect
                key={idx}
                x={idx * 40}
                y={34 - h / 2}
                width={20}
                height={h}
                rx={10}
                fill={idx % 3 === 0 ? SCHOOL.antCrimson : idx % 3 === 1 ? SCHOOL.chalkYellow : SCHOOL.boardMid}
                stroke={SCHOOL.ink}
                strokeWidth={2}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 12 (75.6s - 81.0s): Sparkling Bell Chimes Finale + Interactive Viewer CTA
 */
export const Scene12ChimeOutro: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const ctaRev = cardReveal(globalSec, 75.8, 0.65);
  const sway = retroSway(globalSec, 0.5);
  const endFade = interpolate(globalSec, [79.8, 81.0], [1, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });

  return (
    <AbsoluteFill style={{ opacity: endFade }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <ChalkboardBackdrop idPrefix="kk12" globalSec={globalSec} rays />

        {/* Budi & Sinta waving warmly at center */}
        <BudiCharacter
          x={404}
          y={1130}
          scale={1.42}
          mood="waving"
          sway={sway}
          walkPhase={globalSec * 4.5}
        />
        <SintaCharacter
          x={676}
          y={1136}
          scale={1.42}
          mood="waving"
          sway={sway}
          walkPhase={globalSec * 4.5}
        />

        {/* Twinkling bell-chime chalk stars */}
        {[
          { x: 185, y: 830 },
          { x: 895, y: 810 },
          { x: 250, y: 1320 },
          { x: 830, y: 1310 },
          { x: 540, y: 785 },
        ].map((p, idx) => (
          <g
            key={idx}
            transform={`translate(${p.x}, ${p.y}) scale(${0.7 + Math.abs(Math.sin(globalSec * 3.5 + idx)) * 0.5})`}
          >
            <polygon
              points="0,-22 5,-6 22,-6 9,4 14,20 0,10 -14,20 -9,4 -22,-6 -5,-6"
              fill={SCHOOL.chalkYellow}
            />
          </g>
        ))}

        {/* Soft chime equalizer */}
        <g transform="translate(326, 1455)">
          {audio.bands.map((val, idx) => {
            const h = 8 + val * 44;
            return (
              <rect
                key={idx}
                x={idx * 37}
                y={26 - h / 2}
                width={16}
                height={h}
                rx={8}
                fill={idx % 2 === 0 ? SCHOOL.chalkYellow : SCHOOL.chalkSoft}
              />
            );
          })}
        </g>
      </svg>

      {/* Interactive Viewer CTA Card (Safe Zone: top 386px) */}
      <div
        style={{
          position: "absolute",
          top: 386,
          left: 88,
          right: 88,
          opacity: ctaRev.opacity,
          transform: `translateY(${ctaRev.y}px) scale(${ctaRev.scale})`,
        }}
      >
        <div
          style={{
            backgroundColor: SCHOOL.paperCream,
            borderRadius: 22,
            border: `3.5px solid ${SCHOOL.ink}`,
            boxShadow: "0 10px 0 rgba(19, 43, 36, 0.45)",
            padding: "26px 32px 28px 32px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: SCHOOL.antCrimson,
              marginBottom: 10,
            }}
          >
            OBBIE MESSAKH • KISAH KASIH DI SEKOLAH
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 34,
              fontWeight: 700,
              lineHeight: 1.3,
              color: SCHOOL.ink,
              marginBottom: 20,
            }}
          >
            Tag teman sebangku atau cinta monyet SMA-mu!
          </div>
          <div
            style={{
              display: "inline-block",
              backgroundColor: SCHOOL.chalkYellow,
              border: `3px solid ${SCHOOL.ink}`,
              borderRadius: 999,
              padding: "12px 28px",
              fontFamily: FONTS.sans,
              fontSize: 21,
              fontWeight: 800,
              color: SCHOOL.ink,
            }}
          >
            Next request lagu apa lagi? Tulis di komentar!
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
