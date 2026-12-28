import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { EASE, getAudio60, mix, secProg, seeded, SNOOZE } from "../utils/motion";
import { DionCharacter, GoldenEmbraceArt, NadiaCharacter } from "./LofiCharacters";

export interface SnoozeSceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 5.0s): APARTMENT CLASH & 0-SECOND VIRAL HOOK
 * Warm plum-amber apartment at dusk. Nadia stands hurt with arms crossed while Dion looks stubbornly away,
 * framed by a relatable 0-second POV hook + "01 / MAIN ONE TRYIN'" receipt pill!
 */
export const Scene01ApartmentClash: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const hookIn = secProg(globalSec, 0.0, 0.48, EASE.snappy);
  const receiptIn = secProg(globalSec, 1.5, 2.05, EASE.snappy);
  const camScale = interpolate(globalSec, [-0.8, 5.8], [0.98, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn01Wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1124" />
            <stop offset="52%" stopColor="#3B2044" />
            <stop offset="100%" stopColor="#190E21" />
          </linearGradient>
          <linearGradient id="sn01SunsetWin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5C2D57" />
            <stop offset="56%" stopColor="#C85A4A" />
            <stop offset="100%" stopColor="#F9C76B" />
          </linearGradient>
        </defs>

        <rect width={1080} height={1920} fill="url(#sn01Wall)" />

        <g transform={`translate(540, 880) scale(${camScale.toFixed(4)}) translate(-540, -880)`}>
          {/* Retro Apartment Window showing Golden-Plum Sunset */}
          <rect x={110} y={445} width={860} height={540} rx={28} fill="url(#sn01SunsetWin)" stroke="#241129" strokeWidth={10} />
          <line x1={540} y1={445} x2={540} y2={985} stroke="#241129" strokeWidth={8} />
          {/* Soft Sunset Sun Orb */}
          <circle cx={540} cy={790} r={118} fill={SNOOZE.goldGlow} opacity={0.42} />

          {/* NADIA (Left) hurt & earnest, arms crossed */}
          <NadiaCharacter
            x={320}
            y={940}
            scale={1.36}
            globalSec={globalSec}
            pose="armsCrossed"
            expr={{ smile: -0.55, eyeOpen: 0.92, browSad: 0.8, gazeX: 4 }}
          />

          {/* DION (Right) stubbornly looking aside */}
          <DionCharacter
            x={765}
            y={925}
            scale={1.36}
            globalSec={globalSec}
            expr={{ smile: -0.45, eyeOpen: 0.85, browSad: 0.35, gazeX: 5 }}
          />
        </g>
      </svg>

      {/* 0-SECOND VIRAL RELATABLE HOOK */}
      <div
        style={{
          position: "absolute",
          top: 348,
          left: 76,
          right: 76,
          display: "flex",
          justifyContent: "center",
          opacity: hookIn,
          transform: `translateY(${((1 - hookIn) * -18).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            padding: "13px 26px",
            borderRadius: 16,
            backgroundColor: "rgba(27, 17, 36, 0.88)",
            border: "1.5px solid rgba(249, 199, 107, 0.48)",
            textAlign: "center",
          }}
        >
          <span style={{ fontFamily: FONTS.ui, fontSize: 25, fontWeight: 700, color: SNOOZE.cream }}>
            POV: udah paling tulus berjuang, tapi tetap kamu yang disalahin.
          </span>
        </div>
      </div>

      {/* Floating Story Tag over Nadia */}
      <div
        style={{
          position: "absolute",
          top: 660,
          left: 72,
          padding: "9px 18px",
          borderRadius: 12,
          backgroundColor: "rgba(249, 199, 107, 0.92)",
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          color: SNOOZE.ink,
          opacity: receiptIn,
          transform: `scale(${(0.84 + 0.16 * receiptIn).toFixed(3)})`,
        }}
      >
        01 • MAIN ONE TRYIN&apos;
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 02 (5.0s - 8.4s): SPLIT-SCREEN CLASH — "LYIN' vs TRYIN'"
 * Dynamic split screen: warm peach Nadia (left) defending her love vs shadowed plum Dion (right) hiding the truth!
 */
export const Scene02SplitBlame: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const splitSlide = secProg(globalSec, 5.0, 5.7, EASE.snappy);
  const { bass } = getAudio60(globalSec);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn02Left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A223A" />
            <stop offset="60%" stopColor="#A64B4A" />
            <stop offset="100%" stopColor="#261326" />
          </linearGradient>
          <linearGradient id="sn02Right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#160E24" />
            <stop offset="60%" stopColor="#2E1B42" />
            <stop offset="100%" stopColor="#120A1B" />
          </linearGradient>
          <clipPath id="sn02ClipL">
            <polygon points="0,0 570,0 510,1920 0,1920" />
          </clipPath>
          <clipPath id="sn02ClipR">
            <polygon points="578,0 1080,0 1080,1920 518,1920" />
          </clipPath>
        </defs>

        <g clipPath="url(#sn02ClipL)">
          <rect width={1080} height={1920} fill="url(#sn02Left)" />
          <g transform={`translate(${((1 - splitSlide) * -60).toFixed(1)}, 0)`}>
            <NadiaCharacter
              x={260}
              y={910}
              scale={1.52}
              globalSec={globalSec}
              pose="armsCrossed"
              expr={{ smile: -0.65, eyeOpen: 0.95, browSad: 0.85, tear: 0.55, gazeX: 4 }}
            />
          </g>
        </g>

        <g clipPath="url(#sn02ClipR)">
          <rect width={1080} height={1920} fill="url(#sn02Right)" />
          <g transform={`translate(${((1 - splitSlide) * 60).toFixed(1)}, 0)`}>
            <DionCharacter
              x={815}
              y={895}
              scale={1.52}
              globalSec={globalSec}
              expr={{ smile: -0.5, eyeOpen: 0.82, browSad: 0.4, gazeX: -5 }}
            />
          </g>
        </g>

        {/* Diagonal Glowing Golden Rift */}
        <line x1={574} y1={340} x2={514} y2={1380} stroke={SNOOZE.gold} strokeWidth={5 + bass * 4} opacity={0.9} />
      </svg>

      {/* Top Interactive Comparison Pill */}
      <div
        style={{
          position: "absolute",
          top: 368,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 14,
          padding: "10px 22px",
          borderRadius: 18,
          backgroundColor: "rgba(27, 17, 36, 0.9)",
          border: "1.5px solid rgba(249, 199, 107, 0.45)",
        }}
      >
        <span style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: SNOOZE.gold }}>
          TRYIN&apos; 100%
        </span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 20, color: SNOOZE.peach }}>VS</span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: SNOOZE.lavender }}>
          LYIN&apos;
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 03 (8.4s - 13.6s): DOORWAY THREAT & MAIN ONE CRYIN'
 * Dion stands near the glowing doorway about to walk out while close-up Nadia wipes gleaming tears,
 * paired with a subtle floating "STAY / LEAVE" hesitation card!
 */
export const Scene03DoorwayCry: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const camScale = interpolate(globalSec, [7.6, 14.4], [0.98, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });
  const cardIn = secProg(globalSec, 9.1, 9.7, EASE.snappy);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn03Room" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1026" />
            <stop offset="56%" stopColor="#381E42" />
            <stop offset="100%" stopColor="#150C1D" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn03Room)" />

        <g transform={`translate(540, 880) scale(${camScale.toFixed(4)}) translate(-540, -880)`}>
          {/* Open Doorway Silhouetting Dion Behind */}
          <rect x={630} y={450} width={310} height={740} rx={16} fill="#5E2E52" stroke="#241129" strokeWidth={8} />
          <g opacity={0.62}>
            <DionCharacter x={785} y={840} scale={1.08} globalSec={globalSec} expr={{ smile: -0.4, browSad: 0.6, gazeX: -4 }} />
          </g>

          {/* Foreground Emotional Close-Up: NADIA wiping tears */}
          <NadiaCharacter
            x={420}
            y={920}
            scale={1.65}
            globalSec={globalSec}
            pose="wipeTear"
            expr={{ smile: -0.78, eyeOpen: 0.72, browSad: 0.96, tear: 1.0, gazeX: -3, blush: 0.6 }}
          />
        </g>
      </svg>

      {/* Floating Emotional Hesitation Indicator */}
      <div
        style={{
          position: "absolute",
          top: 368,
          left: 110,
          padding: "14px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(27, 17, 36, 0.88)",
          border: "1.5px solid rgba(242, 155, 123, 0.5)",
          opacity: cardIn,
          transform: `translateY(${((1 - cardIn) * -16).toFixed(1)}px)`,
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: SNOOZE.peach }}>
          STATUS • HURTING
        </div>
        <div style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", fontSize: 30, color: SNOOZE.cream, marginTop: 2 }}>
          &ldquo;Just tryna be your everything...&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 04 (13.6s - 18.4s): VIOLET BALCONY + 60FPS SCROLLING ANALOG FILM STRIP
 * Nadia leans on the lavender-dusk balcony while a silky 60fps horizontal analog film strip
 * glides across the upper sky displaying glowing memory frames!
 */
export const Scene04BalconyFilm: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const filmScroll = (globalSec - 13.6) * 145;
  const camPanX = interpolate(globalSec, [12.8, 19.2], [-22, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn04BalcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1330" />
            <stop offset="48%" stopColor="#5C2E5A" />
            <stop offset="82%" stopColor="#D67563" />
            <stop offset="100%" stopColor="#1B1124" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn04BalcSky)" />

        {/* 60FPS Smooth Horizontal Analog Film Strip of Memories */}
        <g transform={`translate(${(-filmScroll).toFixed(1)}, 385)`} opacity={0.86}>
          <rect x={-200} y={0} width={2200} height={188} fill="#1A0F22" stroke={SNOOZE.gold} strokeWidth={2.5} />
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 270}, 20)`}>
              <rect x={0} y={0} width={236} height={148} rx={10} fill="#361E3F" stroke={SNOOZE.peachSoft} strokeWidth={2} />
              <circle cx={118} cy={74} r={42} fill={SNOOZE.gold} opacity={0.22} />
              <text x={118} y={70} textAnchor="middle" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill={SNOOZE.goldGlow}>
                MEM_0{i + 1}
              </text>
              <text x={118} y={102} textAnchor="middle" fontFamily={FONTS.serifItalic} fontStyle="italic" fontSize={22} fill={SNOOZE.peachSoft}>
                {i % 2 === 0 ? "day one" : "main one"}
              </text>
            </g>
          ))}
        </g>

        <g transform={`translate(${camPanX.toFixed(1)}, 0)`}>
          {/* Dreamy Bokeh City Lights */}
          {Array.from({ length: 14 }).map((_, i) => (
            <circle
              key={i}
              cx={90 + seeded(i * 17 + 1) * 900}
              cy={650 + seeded(i * 17 + 2) * 440}
              r={18 + seeded(i * 17 + 3) * 34}
              fill={i % 2 === 0 ? SNOOZE.gold : SNOOZE.peach}
              opacity={0.22}
            />
          ))}

          {/* NADIA by balcony looking wistfully out into dusk wind */}
          <NadiaCharacter
            x={540}
            y={925}
            scale={1.52}
            globalSec={globalSec}
            windStrength={1.6}
            pose="idle"
            expr={{ smile: -0.45, eyeOpen: 0.88, browSad: 0.72, tear: 0.75, gazeX: 4 }}
          />
          <rect x={-60} y={1180} width={1200} height={18} fill="#2A1733" stroke="#180C1F" strokeWidth={5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 05 (18.4s - 21.8s): DION DROPPING HIS PRIDE & TURNING BACK
 * Warm peach-gold doorway glow floods the cool plum room as Dion steps back toward Nadia with apologetic eyes!
 */
export const Scene05TurnBack: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const stepP = secProg(globalSec, 18.4, 21.6, EASE.silky);
  const dionX = mix(760, 540, stepP);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="sn05WarmFlood" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor={SNOOZE.peach} stopOpacity={0.3 + stepP * 0.42} />
            <stop offset="55%" stopColor="#48224A" />
            <stop offset="100%" stopColor={SNOOZE.plumDeep} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn05WarmFlood)" />

        {/* Warm Sunbeam Pouring Across Room */}
        <polygon points="300,320 780,320 960,1360 120,1360" fill={SNOOZE.goldGlow} opacity={0.12 + stepP * 0.14} />

        {/* DION stepping forward with softened, regretful eyes reaching his hand out */}
        <DionCharacter
          x={dionX}
          y={905}
          scale={1.58}
          globalSec={globalSec}
          pose="reach"
          expr={{ smile: mix(-0.35, 0.25, stepP), eyeOpen: 0.92, browSad: 0.72, gazeX: -4 }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 06 (21.8s - 26.1s): HANDS REACHING & TEARS WIPED (SOARING VOCAL BUILD!)
 * Dion steps right beside Nadia, gently reaching for her hands as golden-hour light swells into the final chorus!
 */
export const Scene06HandsReach: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const buildP = secProg(globalSec, 21.8, 26.0, EASE.silky);
  const sep = mix(220, 138, buildP);
  const { rms } = getAudio60(globalSec);

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="sn06Bloom" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor={SNOOZE.goldGlow} stopOpacity={0.25 + buildP * 0.65} />
            <stop offset="48%" stopColor={SNOOZE.terracotta} stopOpacity={0.4 + buildP * 0.35} />
            <stop offset="100%" stopColor={SNOOZE.plumDeep} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn06Bloom)" />

        {/* Glowing Heart-Spark Halo Between Their Reaching Hands */}
        <circle cx={540} cy={1045} r={55 + buildP * 90 + rms * 28} fill={SNOOZE.gold} opacity={0.38} />
        <circle cx={540} cy={1045} r={18 + buildP * 22} fill={SNOOZE.goldGlow} opacity={0.85} />

        {/* NADIA (Left) softening through tears */}
        <NadiaCharacter
          x={540 - sep}
          y={945}
          scale={1.42}
          globalSec={globalSec}
          pose="reach"
          expr={{
            smile: mix(-0.6, 0.35, buildP),
            eyeOpen: 0.9,
            browSad: mix(0.9, 0.3, buildP),
            tear: mix(1.0, 0.4, buildP),
            gazeX: 5,
            blush: 0.6,
          }}
        />

        {/* DION (Right) reaching gently to hold her */}
        <DionCharacter
          x={540 + sep}
          y={925}
          scale={1.44}
          globalSec={globalSec}
          pose="reach"
          expr={{ smile: mix(0.1, 0.65, buildP), eyeOpen: 0.92, browSad: mix(0.6, 0.1, buildP), gazeX: -5 }}
        />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 07 (26.1s - 32.2s): "I CAN'T LOSE WHEN I'M WITH YOU" — GOLDEN HOUR FORGIVENESS BLOOM!
 * Radiant golden sunlight erupts as Dion & Nadia rest forehead-to-forehead in GoldenEmbraceArt!
 */
export const Scene07GoldenBloom: React.FC<SnoozeSceneProps> = ({ globalSec }) => {
  const { bass, bands } = getAudio60(globalSec);
  const camZoom = interpolate(globalSec, [25.4, 32.9], [0.96, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SNOOZE.plumDeep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sn07GoldSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B1F47" />
            <stop offset="42%" stopColor="#B85355" />
            <stop offset="76%" stopColor="#F5A67E" />
            <stop offset="100%" stopColor="#26142E" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#sn07GoldSky)" />

        <g transform={`translate(540, 880) scale(${camZoom.toFixed(4)}) translate(-540, -880)`}>
          {/* Audio-Reactive Golden Hour Sun Rays */}
          <circle cx={540} cy={760} r={240 + bass * 38} fill={SNOOZE.goldGlow} opacity={0.34} />
          <circle cx={540} cy={760} r={160 + bass * 22} fill={SNOOZE.gold} opacity={0.28} />

          {/* Forehead-to-Forehead Golden Embrace */}
          <GoldenEmbraceArt x={540} y={845} scale={1.46} globalSec={globalSec} />
        </g>
      </svg>

      {/* Soft Audio-Reactive Golden Lofi Equalizer Above Lyrics */}
      <div
        style={{
          position: "absolute",
          top: 1295,
          left: 200,
          right: 200,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 10,
          height: 46,
        }}
      >
        {bands.map((v, i) => (
          <div
            key={i}
            style={{
              width: 18,
              height: 8 + v * 38,
              borderRadius: 6,
              backgroundColor: i % 2 === 0 ? SNOOZE.gold : SNOOZE.peachSoft,
              opacity: 0.85,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
