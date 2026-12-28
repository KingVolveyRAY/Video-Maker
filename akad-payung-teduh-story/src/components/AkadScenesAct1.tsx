import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { AKAD, EASE, mix, secProg, seeded } from "../utils/motion";
import { AryaCharacter, KinaCharacter } from "./BotanicalCharacters";

export interface AkadSceneProps {
  globalSec: number;
}

/**
 * SCENE 01 (0.0s - 4.8s): VIEWER REQUEST HOOK + SUNLIT PARK BENCH
 * Bright sunlit ivory-sage botanical park! Floating IG Comment Request Card pops softly at 0s
 * while Arya & Kina sit gently on a wooden park bench beneath warm sunlight.
 */
export const Scene01ViewerRequest: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const commentIn = secProg(globalSec, 0.0, 0.52, EASE.snappy);
  const camScale = interpolate(globalSec, [-0.8, 5.6], [0.98, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak01Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6F2DC" />
            <stop offset="52%" stopColor="#FAF1DC" />
            <stop offset="100%" stopColor="#C8DFB8" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak01Sky)" />

        <g transform={`translate(540, 900) scale(${camScale.toFixed(4)}) translate(-540, -900)`}>
          {/* Soft Sunlit Botanical Tree Canopy & Sunbeam */}
          <circle cx={880} cy={470} r={140} fill={AKAD.honeyBright} opacity={0.45} />
          <ellipse cx={160} cy={430} rx={240} ry={150} fill={AKAD.sageLight} opacity={0.62} />
          <ellipse cx={960} cy={460} rx={210} ry={130} fill={AKAD.sageLight} opacity={0.5} />

          {/* Rolling Sunlit Park Hill */}
          <path d="M -40 1120 Q 540 1020 1120 1120 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

          {/* Vintage Wooden Park Bench */}
          <rect x={125} y={1020} width={830} height={36} rx={10} fill="#B8845B" stroke={AKAD.espresso} strokeWidth={5} />
          <rect x={125} y={1075} width={830} height={36} rx={10} fill="#A6724C" stroke={AKAD.espresso} strokeWidth={5} />
          <rect x={100} y={1155} width={880} height={46} rx={12} fill="#8F5E3B" stroke={AKAD.espresso} strokeWidth={5} />

          {/* ARYA & KINA sitting softly on the bench */}
          <AryaCharacter x={355} y={935} scale={1.34} globalSec={globalSec} expr={{ smile: 0.35, browSad: 0.25, gazeX: 4 }} />
          <KinaCharacter x={720} y={950} scale={1.32} globalSec={globalSec} expr={{ smile: 0.45, gazeX: -4 }} />
        </g>
      </svg>

      {/* 0-SECOND VIEWER REQUEST IG COMMENT HOOK BUBBLE */}
      <div
        style={{
          position: "absolute",
          top: 348,
          left: 88,
          right: 88,
          borderRadius: 22,
          backgroundColor: "rgba(255, 253, 249, 0.94)",
          border: `2px solid ${AKAD.espresso}`,
          padding: "16px 24px",
          boxShadow: "0 14px 36px rgba(43, 30, 23, 0.16)",
          opacity: commentIn,
          transform: `translateY(${((1 - commentIn) * -20).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 8,
              backgroundColor: AKAD.honeyBright,
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: AKAD.espresso,
            }}
          >
            REQUEST PENONTON
          </span>
          <span style={{ fontFamily: FONTS.ui, fontSize: 17, fontWeight: 700, color: AKAD.espressoSoft }}>
            Payung Teduh • Akad
          </span>
        </div>
        <div style={{ fontFamily: FONTS.ui, fontSize: 23, fontWeight: 700, color: AKAD.espresso, lineHeight: 1.3 }}>
          &ldquo;Kak request Akad dong, bagian berlarian ke sana kemari dan tertawa!&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 02 (4.8s - 9.1s): SINCERE WORDS IN SUNLIT PARK ("Cepat, cepatlah, sampaikan kepadaku")
 * Warm close-up of Arya speaking honestly from the heart with gently drifting eucalyptus leaves.
 */
export const Scene02SincereWords: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const camZoom = interpolate(globalSec, [4.0, 9.8], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak02Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8EDD6" />
            <stop offset="60%" stopColor="#DCECD4" />
            <stop offset="100%" stopColor="#B8D3AE" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak02Sky)" />

        <g transform={`translate(540, 890) scale(${camZoom.toFixed(4)}) translate(-540, -890)`}>
          <circle cx={540} cy={760} r={290} fill={AKAD.honeyBright} opacity={0.28} />
          <AryaCharacter x={540} y={890} scale={1.68} globalSec={globalSec} expr={{ smile: 0.15, browSad: 0.55, gazeX: 2 }} />
        </g>

        {/* Gently Drifting Sage Eucalyptus Leaves */}
        {Array.from({ length: 8 }).map((_, i) => {
          const lx = ((seeded(i * 23 + 1) * 1160 + globalSec * 52) % 1180) - 50;
          const ly = 400 + seeded(i * 23 + 2) * 760 + Math.sin(globalSec * 2.2 + i) * 30;
          const rot = globalSec * 36 + i * 45;
          return (
            <ellipse
              key={i}
              cx={lx}
              cy={ly}
              rx={16}
              ry={8}
              fill={AKAD.sage}
              opacity={0.55}
              transform={`rotate(${rot.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 03 (9.1s - 13.9s): REASSURANCE STICKY NOTE ("Agar ku tak berharap")
 * Kina smiles tenderly and leans closer while a warm vintage scrapbook sticky note pops in!
 */
export const Scene03StickyNote: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const noteIn = secProg(globalSec, 9.8, 10.45, EASE.snappy);

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak03Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBF2DF" />
            <stop offset="56%" stopColor="#F6DFC2" />
            <stop offset="100%" stopColor="#CFE1C2" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak03Bg)" />

        <circle cx={540} cy={830} r={300} fill={AKAD.white} opacity={0.45} />
        <KinaCharacter x={540} y={910} scale={1.65} globalSec={globalSec} expr={{ smile: 0.9, eyeOpen: 0.95, blush: 0.65 }} />
      </svg>

      {/* Vintage Tape Scrapbook Reassurance Note */}
      <div
        style={{
          position: "absolute",
          top: 382,
          left: "50%",
          transform: `translateX(-50%) rotate(-2deg) scale(${(0.86 + 0.14 * noteIn).toFixed(4)})`,
          padding: "20px 34px",
          borderRadius: 16,
          backgroundColor: "#FFF6D6",
          border: `2px solid ${AKAD.espresso}`,
          boxShadow: "0 14px 32px rgba(43, 30, 23, 0.16)",
          opacity: noteIn,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: AKAD.olive }}>
          CATATAN KECIL • KINA
        </div>
        <div style={{ fontFamily: FONTS.italic, fontStyle: "italic", fontSize: 36, fontWeight: 700, color: AKAD.espresso, marginTop: 4 }}>
          &ldquo;Tenang aja, aku gak ke mana-mana.&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 04 (13.9s - 20.6s): JASMINE BLOSSOM & SUNLIGHT SWELL ("Dan buat kau bersedih")
 * Warm honey sunlight swells brightly as Arya and Kina move closer together smiling softly!
 */
export const Scene04JasmineSwell: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const closeP = secProg(globalSec, 14.0, 20.2, EASE.silky);
  const sep = mix(220, 155, closeP);

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="ak04Sun" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor={AKAD.honeyBright} stopOpacity={0.5 + closeP * 0.35} />
            <stop offset="56%" stopColor="#F5E5C8" />
            <stop offset="100%" stopColor="#D4E5CA" />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak04Sun)" />

        <path d="M -40 1160 Q 540 1080 1120 1160 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

        <AryaCharacter x={540 - sep} y={945} scale={1.38} globalSec={globalSec} expr={{ smile: mix(0.3, 0.85, closeP), gazeX: 4 }} />
        <KinaCharacter x={540 + sep} y={960} scale={1.36} globalSec={globalSec} expr={{ smile: mix(0.5, 0.95, closeP), gazeX: -4, blush: 0.6 }} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 05 (20.6s - 25.7s): SAVE THE DATE SCRAPBOOK CARD ("Bila nanti saatnya t'lah tiba")
 * Sunlit meadow + vintage botanical "SAVE THE DATE • AKAD" invitation card floating above Arya & Kina!
 */
export const Scene05SaveTheDate: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const cardIn = secProg(globalSec, 20.9, 21.6, EASE.snappy);

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak05Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DFEFE0" />
            <stop offset="54%" stopColor="#FBF1D9" />
            <stop offset="100%" stopColor="#B8D5A8" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak05Sky)" />

        <path d="M -40 1140 Q 540 1040 1120 1140 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />
        <AryaCharacter x={375} y={965} scale={1.34} globalSec={globalSec} expr={{ smile: 0.9, gazeX: 4 }} />
        <KinaCharacter x={705} y={975} scale={1.34} globalSec={globalSec} expr={{ smile: 0.95, gazeX: -4, blush: 0.65 }} />
      </svg>

      {/* Vintage Botanical "SAVE THE DATE • AKAD" Card */}
      <div
        style={{
          position: "absolute",
          top: 372,
          left: 168,
          right: 168,
          borderRadius: 24,
          backgroundColor: "rgba(255, 253, 249, 0.95)",
          border: `2.5px solid ${AKAD.espresso}`,
          padding: "22px 30px",
          textAlign: "center",
          boxShadow: "0 18px 44px rgba(43, 30, 23, 0.16)",
          opacity: cardIn,
          transform: `scale(${(0.9 + 0.1 * cardIn).toFixed(4)})`,
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: AKAD.olive, letterSpacing: "0.18em" }}>
          SAVE THE DATE • JANJI SUCI
        </div>
        <div style={{ fontFamily: FONTS.italic, fontStyle: "italic", fontSize: 46, fontWeight: 700, color: AKAD.espresso, marginTop: 4 }}>
          Saatnya T&apos;lah Tiba
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 06 (25.7s - 31.0s): WHITE JASMINE BOUQUET PROMISE ("Ku ingin kau menjadi istriku")
 * Arya offers a fresh jasmine & eucalyptus bouquet to blushing, beaming Kina!
 */
export const Scene06JasmineBouquet: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const camZoom = interpolate(globalSec, [25.0, 31.6], [0.98, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak06Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDF4DF" />
            <stop offset="56%" stopColor="#FDE5B8" />
            <stop offset="100%" stopColor="#C4DDA9" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak06Bg)" />

        <g transform={`translate(540, 900) scale(${camZoom.toFixed(4)}) translate(-540, -900)`}>
          <circle cx={540} cy={800} r={300} fill={AKAD.white} opacity={0.48} />
          <path d="M -40 1165 Q 540 1075 1120 1165 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

          {/* ARYA holding out the white jasmine bouquet */}
          <AryaCharacter x={355} y={940} scale={1.38} globalSec={globalSec} holdingBouquet expr={{ smile: 0.95, gazeX: 4 }} />
          {/* KINA blushing brightly with happy closed eyes */}
          <KinaCharacter x={715} y={955} scale={1.36} globalSec={globalSec} expr={{ smile: 0.95, happyClosed: 0.9, blush: 0.85 }} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 07 (31.0s - 36.2s): SUN TO RAIN UNDER ONE YELLOW UMBRELLA ("Berjalan bersamamu dalam terik dan hujan")
 * Smooth 60fps weather transition from warm bright golden sun -> sparkling summer rain under Arya's bright yellow umbrella!
 */
export const Scene07SunToRainUmbrella: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const rainP = secProg(globalSec, 33.1, 34.4, EASE.silky);
  const walkSway = Math.sin(globalSec * 5.2) * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak07SunSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE7B4" />
            <stop offset="65%" stopColor="#FAF3DF" />
            <stop offset="100%" stopColor="#B8D4A7" />
          </linearGradient>
          <linearGradient id="ak07RainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A8B8" />
            <stop offset="62%" stopColor="#C4D4DF" />
            <stop offset="100%" stopColor="#7C9D7B" />
          </linearGradient>
        </defs>

        {/* Crossfading 60fps Sky: Terik -> Hujan! */}
        <rect width={1080} height={1920} fill="url(#ak07SunSky)" />
        <rect width={1080} height={1920} fill="url(#ak07RainSky)" opacity={rainP} />

        {/* Radiant Golden Sun fading as summer clouds roll in */}
        <circle cx={240} cy={490} r={115} fill={AKAD.honeyBright} opacity={0.85 * (1 - rainP * 0.7)} />

        {/* Ground Meadow */}
        <path d="M -40 1160 Q 540 1090 1120 1160 L 1120 1920 L -40 1920 Z" fill={AKAD.meadowDark} opacity={0.55 + rainP * 0.35} />

        {/* ARYA holding the iconic bright yellow umbrella shielding KINA closely */}
        <g transform={`translate(0, ${Math.abs(walkSway).toFixed(1)})`}>
          <AryaCharacter x={420} y={965} scale={1.34} globalSec={globalSec} holdingUmbrella expr={{ smile: 0.9, gazeX: 4 }} />
          <KinaCharacter x={650} y={980} scale={1.32} globalSec={globalSec} expr={{ smile: 0.95, gazeX: -4, blush: 0.6 }} />
        </g>

        {/* Sparkling 60fps Summer Rain Streaks fading in right on "dan hujan"! */}
        {rainP > 0.02 && (
          <g opacity={rainP * 0.75}>
            {Array.from({ length: 42 }).map((_, i) => {
              const x0 = seeded(i * 37 + 1) * 1160 - 40;
              const speed = 720 + seeded(i * 37 + 2) * 380;
              const phase = seeded(i * 37 + 3) * 2000;
              const y = ((globalSec * speed + phase) % 2100) - 100;
              const len = 38 + seeded(i * 37 + 4) * 52;
              return (
                <line
                  key={i}
                  x1={x0}
                  y1={y}
                  x2={x0 - len * 0.16}
                  y2={y + len}
                  stroke={AKAD.white}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}
      </svg>

      {/* Dynamic Weather Badge flipping TERIK -> HUJAN */}
      <div
        style={{
          position: "absolute",
          top: 368,
          right: 84,
          padding: "10px 22px",
          borderRadius: 14,
          backgroundColor: rainP > 0.5 ? "rgba(56, 78, 96, 0.9)" : "rgba(255, 212, 102, 0.95)",
          border: `2px solid ${AKAD.espresso}`,
          fontFamily: FONTS.mono,
          fontSize: 19,
          fontWeight: 700,
          color: rainP > 0.5 ? AKAD.white : AKAD.espresso,
        }}
      >
        {rainP > 0.5 ? "• DALAM HUJAN" : "☀ DALAM TERIK"}
      </div>
    </AbsoluteFill>
  );
};
