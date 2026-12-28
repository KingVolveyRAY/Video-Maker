import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { AKAD, EASE, folkPulse, getAudio60, secProg, seeded } from "../utils/motion";
import { AryaCharacter, BotanicalEmbraceArt, KinaCharacter } from "./BotanicalCharacters";
import { AkadSceneProps } from "./AkadScenesAct1";

/**
 * SCENE 08 (36.2s - 42.1s): ★ VIEWER REQUEST SHOWSTOPPER ★
 * "Berlarian ke sana kemari dan tertawa"
 * Pure 60fps joy! Arya & Kina running across a blooming sunlit botanical meadow laughing openly,
 * with scrolling green hills, wildflowers, 4 fluttering butterflies, and dandelion seeds!
 */
export const Scene08MeadowRun: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const pulse = folkPulse(globalSec);
  const hillScroll = ((globalSec - 36.2) * 320) % 1080;
  const flowerScroll = ((globalSec - 36.2) * 440) % 1080;
  // Joyful playful sway left-right across the meadow ("ke sana kemari")!
  const runSwirlX = Math.sin((globalSec - 36.2) * 2.1) * 75;

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak08MeadowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBE8EC" />
            <stop offset="46%" stopColor="#FDF4DA" />
            <stop offset="100%" stopColor="#B8D9A0" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak08MeadowSky)" />

        {/* Radiant Sun & Fluffy Drifting Clouds */}
        <circle cx={850} cy={465} r={115 + pulse * 14} fill={AKAD.honeyBright} opacity={0.85} />
        {[0, 1, 2].map((c) => {
          const cx = 1240 - (((globalSec * 55 + c * 420) % 1480));
          const cy = 445 + c * 62;
          return (
            <g key={c} transform={`translate(${cx.toFixed(1)}, ${cy})`} opacity={0.85}>
              <ellipse cx={0} cy={0} rx={88} ry={34} fill={AKAD.white} />
              <ellipse cx={-44} cy={10} rx={58} ry={26} fill={AKAD.white} />
              <ellipse cx={48} cy={12} rx={54} ry={24} fill={AKAD.white} />
            </g>
          );
        })}

        {/* 60FPS Rolling Parallax Background Meadow Hills */}
        <g transform={`translate(${(-hillScroll).toFixed(1)}, 0)`}>
          {[0, 1].map((tile) => (
            <g key={tile} transform={`translate(${tile * 1080}, 0)`}>
              <path d="M 0 1040 Q 270 930 540 1020 Q 810 1110 1080 1040 L 1080 1920 L 0 1920 Z" fill="#9BC48B" />
              <path d="M 0 1140 Q 320 1065 640 1135 Q 880 1185 1080 1140 L 1080 1920 L 0 1920 Z" fill={AKAD.meadow} />
            </g>
          ))}
        </g>

        {/* ARYA & KINA RUNNING JOYFULLY ACROSS THE MEADOW LAUGHING! */}
        <g transform={`translate(${runSwirlX.toFixed(1)}, 0)`}>
          <AryaCharacter
            x={375}
            y={895}
            scale={1.24}
            globalSec={globalSec}
            running
            expr={{ openLaugh: 1, happyClosed: 1, blush: 0.7 }}
          />
          <KinaCharacter
            x={675}
            y={910}
            scale={1.22}
            globalSec={globalSec}
            running
            expr={{ openLaugh: 1, happyClosed: 1, blush: 0.8 }}
          />
        </g>

        {/* 4 Animated Fluttering Butterflies Dancing Around Them at 60 FPS! */}
        {[0, 1, 2, 3].map((b) => {
          const bx = 220 + b * 210 + Math.sin(globalSec * 3.1 + b * 2) * 58;
          const by = 600 + (b % 2) * 145 + Math.cos(globalSec * 4.2 + b) * 44;
          const wing = 0.35 + 0.65 * Math.abs(Math.cos(globalSec * 15 + b));
          const col = b % 2 === 0 ? AKAD.honeyBright : "#FFDFD3";
          return (
            <g key={b} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${(Math.sin(globalSec * 3 + b) * 18).toFixed(1)})`}>
              <g transform={`scale(${wing.toFixed(3)}, 1)`}>
                <ellipse cx={-12} cy={-6} rx={14} ry={10} fill={col} stroke={AKAD.espresso} strokeWidth={2.2} />
                <ellipse cx={12} cy={-6} rx={14} ry={10} fill={col} stroke={AKAD.espresso} strokeWidth={2.2} />
                <ellipse cx={-9} cy={7} rx={9} ry={7} fill={col} stroke={AKAD.espresso} strokeWidth={2} />
                <ellipse cx={9} cy={7} rx={9} ry={7} fill={col} stroke={AKAD.espresso} strokeWidth={2} />
              </g>
              <line x1={0} y1={-12} x2={0} y2={12} stroke={AKAD.espresso} strokeWidth={3} strokeLinecap="round" />
            </g>
          );
        })}

        {/* Foreground Parallax Wildflowers & Daisies Whizzing Past */}
        <g transform={`translate(${(-flowerScroll).toFixed(1)}, 0)`}>
          {[0, 1].map((tile) => (
            <g key={tile} transform={`translate(${tile * 1080}, 0)`}>
              {[90, 240, 410, 580, 760, 940].map((fx, i) => (
                <g key={i} transform={`translate(${fx}, ${1230 + (i % 3) * 28})`}>
                  <line x1={0} y1={0} x2={0} y2={48} stroke={AKAD.olive} strokeWidth={4} />
                  <circle cx={0} cy={0} r={13} fill={i % 2 === 0 ? AKAD.white : AKAD.honeyBright} stroke={AKAD.espresso} strokeWidth={2.4} />
                  <circle cx={0} cy={0} r={4.5} fill={AKAD.terracotta} />
                </g>
              ))}
            </g>
          ))}
        </g>
      </svg>

      {/* Vintage Stamp Celebrating the Requested Moment */}
      <div
        style={{
          position: "absolute",
          top: 365,
          left: "50%",
          transform: `translateX(-50%) scale(${(1 + pulse * 0.05).toFixed(4)})`,
          padding: "10px 26px",
          borderRadius: 14,
          backgroundColor: AKAD.honeyBright,
          border: `2px solid ${AKAD.espresso}`,
          fontFamily: FONTS.mono,
          fontSize: 19,
          fontWeight: 700,
          color: AKAD.espresso,
          whiteSpace: "nowrap",
          boxShadow: "0 10px 26px rgba(43, 30, 23, 0.16)",
        }}
      >
        ★ REQUEST PENONTON • BERLARIAN &amp; TERTAWA
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 09 (42.1s - 47.0s): GOLDEN AUTUMN LEAVES ("Namun, bila saat berpisah t'lah tiba")
 * Warm nostalgic honey-terracotta glow with drifting autumn leaves as Arya gazes tenderly at Kina.
 */
export const Scene09AutumnLeaves: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const camZoom = interpolate(globalSec, [41.3, 47.8], [0.98, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak09Autumn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5D7B2" />
            <stop offset="56%" stopColor="#EBB48A" />
            <stop offset="100%" stopColor="#A67458" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak09Autumn)" />

        <g transform={`translate(540, 900) scale(${camZoom.toFixed(4)}) translate(-540, -900)`}>
          <circle cx={540} cy={760} r={260} fill={AKAD.white} opacity={0.32} />
          <AryaCharacter x={375} y={950} scale={1.36} globalSec={globalSec} expr={{ smile: 0.45, browSad: 0.3, gazeX: 4 }} />
          <KinaCharacter x={705} y={965} scale={1.34} globalSec={globalSec} expr={{ smile: 0.5, browSad: 0.25, gazeX: -4 }} />
        </g>

        {/* Swirling Golden & Terracotta Leaves */}
        {Array.from({ length: 14 }).map((_, i) => {
          const lx = ((seeded(i * 41 + 1) * 1160 + globalSec * 72) % 1180) - 50;
          const ly = ((globalSec * 85 + seeded(i * 41 + 2) * 1800) % 1920);
          const rot = globalSec * 52 + i * 35;
          return (
            <ellipse
              key={i}
              cx={lx}
              cy={ly}
              rx={16}
              ry={9}
              fill={i % 2 === 0 ? AKAD.terracotta : AKAD.honey}
              opacity={0.72}
              transform={`rotate(${rot.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 (47.0s - 52.2s): PROTECTIVE PROMISE ("Izinkan ku menjaga dirimu")
 * Arya shields Kina warmly beneath his yellow umbrella in soft golden dusk light.
 */
export const Scene10ProtectPromise: React.FC<AkadSceneProps> = ({ globalSec }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak10Prot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE6BF" />
            <stop offset="56%" stopColor="#F4CBA0" />
            <stop offset="100%" stopColor="#8AA37D" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak10Prot)" />
        <path d="M -40 1165 Q 540 1085 1120 1165 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

        <AryaCharacter x={425} y={960} scale={1.36} globalSec={globalSec} holdingUmbrella expr={{ smile: 0.85, gazeX: 4 }} />
        <KinaCharacter x={655} y={975} scale={1.34} globalSec={globalSec} expr={{ smile: 0.92, happyClosed: 0.85, blush: 0.7 }} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 11 (52.2s - 62.8s): ETERNAL EMBRACE UNDER THE BLOSSOMING TREE
 * "Berdua menikmati pelukan di ujung waktu / Sudilah kau temani diriku"
 * Warm sunset embrace beneath a giant blossoming botanical tree + live 60fps acoustic FFT visualizer!
 */
export const Scene11BlossomEmbrace: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const { bass, bands } = getAudio60(globalSec);
  const camZoom = interpolate(globalSec, [51.4, 63.6], [0.97, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.silky,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak11TreeSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE7BE" />
            <stop offset="50%" stopColor="#F8C799" />
            <stop offset="100%" stopColor="#8CA87A" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak11TreeSky)" />

        <g transform={`translate(540, 880) scale(${camZoom.toFixed(4)}) translate(-540, -880)`}>
          {/* Organic Scalloped Blossoming Tree Canopy Overhead */}
          <circle cx={140} cy={385} r={160} fill={AKAD.sage} opacity={0.42} />
          <circle cx={360} cy={355} r={185} fill={AKAD.sageLight} opacity={0.48} />
          <circle cx={560} cy={340} r={195} fill={AKAD.sage} opacity={0.38} />
          <circle cx={760} cy={360} r={180} fill={AKAD.sageLight} opacity={0.46} />
          <circle cx={960} cy={390} r={160} fill={AKAD.sage} opacity={0.42} />
          {/* Soft Scattered Tree Blossoms */}
          {[190, 320, 470, 620, 770, 900].map((bx, i) => (
            <circle key={i} cx={bx} cy={415 + (i % 3) * 26} r={16} fill={AKAD.white} opacity={0.78} />
          ))}

          <circle cx={540} cy={800} r={245 + bass * 30} fill={AKAD.honeyBright} opacity={0.32} />
          <path d="M -40 1180 Q 540 1100 1120 1180 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

          {/* Tender Embrace Under Blossoms */}
          <BotanicalEmbraceArt x={540} y={870} scale={1.46} globalSec={globalSec} />
        </g>
      </svg>

      {/* Warm Acoustic 60FPS FFT Equalizer Strip */}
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
          height: 44,
        }}
      >
        {bands.map((v, i) => (
          <div
            key={i}
            style={{
              width: 18,
              height: 8 + v * 36,
              borderRadius: 6,
              backgroundColor: i % 2 === 0 ? AKAD.espresso : AKAD.terracotta,
              opacity: 0.72,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 12 (62.8s - 77.6s): THE PROPOSAL CLIMAX ("Sudilah kau menjadi... [PAUSE] ... Istriku")
 * Arya presents the sparkling open ring box -> dramatic silent pause zoom (72.0-75.5s) ->
 * right on "Istriku" (75.5s) golden sunburst + vintage "DITERIMA ✓ • SAH!" stamp snaps in!
 */
export const Scene12ProposalClimax: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const silentZoom = secProg(globalSec, 71.8, 75.4, EASE.silky);
  const sahStamp = secProg(globalSec, 75.5, 76.1, EASE.bounceSoft);
  const isSah = globalSec >= 75.5;
  const camScale = 1.0 + silentZoom * 0.14;

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="ak12PropGlow" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor={AKAD.honeyBright} stopOpacity={isSah ? 0.92 : 0.45 + silentZoom * 0.35} />
            <stop offset="56%" stopColor="#FAF0DC" />
            <stop offset="100%" stopColor="#CFE2C4" />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak12PropGlow)" />

        <g transform={`translate(540, 880) scale(${camScale.toFixed(4)}) translate(-540, -880)`}>
          <path d="M -40 1165 Q 540 1090 1120 1165 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

          {/* Sparkling Sunburst Rays Erupting on "Istriku!" */}
          {isSah && (
            <g transform="translate(540, 830)" opacity={0.55}>
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1={0}
                  y1={0}
                  x2={Math.cos((i / 12) * Math.PI * 2 + globalSec * 0.5) * 420}
                  y2={Math.sin((i / 12) * Math.PI * 2 + globalSec * 0.5) * 420}
                  stroke={AKAD.honeyBright}
                  strokeWidth={14}
                  strokeLinecap="round"
                />
              ))}
            </g>
          )}

          {/* ARYA presenting the open velvet ring box */}
          <AryaCharacter
            x={345}
            y={945}
            scale={1.36}
            globalSec={globalSec}
            holdingRingBox
            expr={{ smile: 0.95, happyClosed: isSah ? 1 : 0, gazeX: 4, blush: 0.65 }}
          />
          {/* KINA joyfully covering her mouth with blushing happy eyes! */}
          <KinaCharacter
            x={725}
            y={955}
            scale={1.36}
            globalSec={globalSec}
            handsToMouth
            expr={{ smile: 0.95, happyClosed: isSah ? 1 : 0, blush: 0.9, gazeX: -4 }}
          />
        </g>
      </svg>

      {/* Vintage Wax-Seal Stamp popping cleanly right on "Istriku" (75.5s)! */}
      {isSah && (
        <div
          style={{
            position: "absolute",
            top: 382,
            left: "50%",
            transform: `translateX(-50%) rotate(-3deg) scale(${(0.75 + 0.25 * sahStamp).toFixed(4)})`,
            padding: "16px 38px",
            borderRadius: 20,
            backgroundColor: AKAD.terracotta,
            border: `3px solid ${AKAD.espresso}`,
            fontFamily: FONTS.display,
            fontSize: 42,
            fontWeight: 800,
            color: AKAD.white,
            boxShadow: "0 16px 40px rgba(43, 30, 23, 0.28)",
            whiteSpace: "nowrap",
            opacity: sahStamp,
          }}
        >
          DITERIMA ✓ • SAH!
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * SCENE 13 (77.6s - 84.0s): JOYFUL TRUMPET BRASS CELEBRATION & NEXT REQUEST CTA!
 * Bouncy brass outro synced to real 60fps FFT + falling celebration confetti + comment request CTA!
 */
export const Scene13BrassCelebration: React.FC<AkadSceneProps> = ({ globalSec }) => {
  const { bass, bands } = getAudio60(globalSec);
  const pulse = folkPulse(globalSec);
  const ctaIn = secProg(globalSec, 78.2, 79.0, EASE.snappy);

  return (
    <AbsoluteFill style={{ backgroundColor: AKAD.paper }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="ak13CelBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDF4DE" />
            <stop offset="56%" stopColor="#FDE4B2" />
            <stop offset="100%" stopColor="#B8D5A5" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ak13CelBg)" />

        <path d="M -40 1185 Q 540 1110 1120 1185 L 1120 1920 L -40 1920 Z" fill={AKAD.meadow} />

        {/* Joyful Bouncing Couple Celebrating to the Brass Fanfare */}
        <g transform={`translate(0, ${(-bass * 18).toFixed(1)})`}>
          <BotanicalEmbraceArt x={540} y={965} scale={1.36} globalSec={globalSec} />
        </g>

        {/* Celebration Botanical Confetti & Petals */}
        {Array.from({ length: 28 }).map((_, i) => {
          const cx = ((seeded(i * 67 + 1) * 1080 + Math.sin(globalSec * 3 + i) * 32) % 1080 + 1080) % 1080;
          const cy = ((globalSec * (130 + seeded(i * 67 + 2) * 140) + seeded(i * 67 + 3) * 1900) % 1980);
          const cols = [AKAD.honeyBright, AKAD.terracotta, AKAD.sage, AKAD.rose, AKAD.white];
          const rot = globalSec * 140 + i * 40;
          return (
            <rect
              key={i}
              x={cx}
              y={cy}
              width={16}
              height={10}
              rx={4}
              fill={cols[i % cols.length]}
              transform={`rotate(${rot.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`}
            />
          );
        })}
      </svg>

      {/* Engaging Viral CTA Card Inviting Next Song Request */}
      <div
        style={{
          position: "absolute",
          top: 378,
          left: 102,
          right: 102,
          borderRadius: 28,
          backgroundColor: "rgba(255, 253, 249, 0.95)",
          border: `2.5px solid ${AKAD.espresso}`,
          padding: "28px 32px",
          textAlign: "center",
          boxShadow: "0 20px 54px rgba(43, 30, 23, 0.18)",
          opacity: ctaIn,
          transform: `scale(${(0.92 + 0.08 * ctaIn + pulse * 0.025).toFixed(4)})`,
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: AKAD.olive, letterSpacing: "0.14em" }}>
          PAYUNG TEDUH • AKAD
        </div>
        <div style={{ fontFamily: FONTS.italic, fontStyle: "italic", fontSize: 39, fontWeight: 700, color: AKAD.espresso, marginTop: 6, lineHeight: 1.18 }}>
          Tag orang yang pengen kamu ajak menua bareng!
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-flex",
            padding: "10px 24px",
            borderRadius: 14,
            backgroundColor: AKAD.honeyBright,
            border: `2px solid ${AKAD.espresso}`,
            fontFamily: FONTS.ui,
            fontSize: 21,
            fontWeight: 700,
            color: AKAD.espresso,
          }}
        >
          Next lagu apa lagi? Tulis di komentar!
        </div>
      </div>

      {/* Joyful Brass FFT Bars */}
      <div
        style={{
          position: "absolute",
          bottom: 318,
          left: 190,
          right: 190,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 10,
          height: 62,
        }}
      >
        {bands.map((v, i) => (
          <div
            key={i}
            style={{
              width: 20,
              height: 10 + v * 52,
              borderRadius: 6,
              backgroundColor: i % 2 === 0 ? AKAD.espresso : AKAD.terracotta,
              opacity: 0.85,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
