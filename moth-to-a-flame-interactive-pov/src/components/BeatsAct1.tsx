import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { beatPulse120, EASE, FLAME, getAudioAt, mix, secProg } from "../utils/motion";
import { ArtDecoMoth } from "./FlameVisuals";
import { BimaCharacter, RakaCharacter, SeraCharacter } from "./MothCharacters";

export interface BeatProps {
  globalSec: number;
}

/**
 * BEAT 01 (0.0s - 4.0s): CAFE DATE — "THE GOOD GUY" HOOK
 * Warm sunlit cafe! Bima hands Sera a bouquet of flowers smiling sincerely, Sera smiles politely,
 * while a relatable POV hook + floating GREEN FLAG badge pop in and a glowing crimson moth flutters outside the window.
 */
export const Beat01GreenFlag: React.FC<BeatProps> = ({ globalSec }) => {
  const hookIn = secProg(globalSec, 0.0, 0.45, EASE.snappy);
  const badgeIn = secProg(globalSec, 0.7, 1.15, EASE.snappy);
  const camScale = interpolate(globalSec, [-0.4, 4.4], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });
  const mothX = mix(120, 950, secProg(globalSec, 0.2, 4.0, EASE.smooth));

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a01CafeBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1816" />
            <stop offset="48%" stopColor="#3B2B23" />
            <stop offset="100%" stopColor="#120D0E" />
          </linearGradient>
          <linearGradient id="a01Window" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A342B" />
            <stop offset="60%" stopColor="#9A684C" />
            <stop offset="100%" stopColor="#E6B281" />
          </linearGradient>
        </defs>

        <rect width={1080} height={1920} fill="url(#a01CafeBg)" />

        <g transform={`translate(540, 880) scale(${camScale.toFixed(4)}) translate(-540, -880)`}>
          {/* Cozy Cafe Arch Window */}
          <rect x={90} y={420} width={900} height={580} rx={36} fill="url(#a01Window)" stroke="#1E1311" strokeWidth={10} />
          <line x1={540} y1={420} x2={540} y2={1000} stroke="#1E1311" strokeWidth={8} />
          <line x1={90} y1={720} x2={990} y2={720} stroke="#1E1311" strokeWidth={8} />

          {/* Hanging Warm Cafe Pendant Lamps */}
          {[290, 790].map((lx, i) => (
            <g key={i}>
              <line x1={lx} y1={350} x2={lx} y2={490} stroke="#140D11" strokeWidth={4} />
              <path d={`M ${lx - 42} 510 Q ${lx} 472 ${lx + 42} 510 Z`} fill="#271C19" stroke="#140D11" strokeWidth={3} />
              <circle cx={lx} cy={522} r={54} fill={FLAME.gold} opacity={0.28} />
              <circle cx={lx} cy={514} r={12} fill={FLAME.goldHot} />
            </g>
          ))}

          {/* Crimson Moth silently fluttering across the outside window */}
          <ArtDecoMoth
            x={mothX}
            y={590 + Math.sin(globalSec * 4) * 26}
            scale={0.48}
            rotationDeg={18}
            globalSec={globalSec}
            flapSpeed={16}
            opacity={0.78}
          />

          {/* BIMA (Right) holding warm bouquet, smiling genuinely at Sera */}
          <BimaCharacter
            x={730}
            y={935}
            scale={1.34}
            globalSec={globalSec}
            holdingFlowers
            expr={{ smile: 0.9, eyeOpen: 1, gazeX: -4 }}
          />

          {/* SERA (Left) smiling politely back */}
          <SeraCharacter
            x={330}
            y={955}
            scale={1.3}
            globalSec={globalSec}
            outfit="cardigan"
            rimLight="warm"
            expr={{ smile: 0.45, eyeOpen: 0.95, gazeX: 4, blush: 0.35 }}
          />

          {/* Wooden Cafe Table Foreground */}
          <rect x={-40} y={1185} width={1160} height={190} fill="#2A1B16" stroke="#140D11" strokeWidth={7} />
          {/* Two Coffee Cups on Table */}
          <rect x={395} y={1135} width={52} height={54} rx={8} fill="#F5EFE6" stroke="#140D11" strokeWidth={4} />
          <rect x={600} y={1135} width={52} height={54} rx={8} fill="#F5EFE6" stroke="#140D11" strokeWidth={4} />
        </g>
      </svg>

      {/* 0-SECOND VIRAL POV HOOK BANNER */}
      <div
        style={{
          position: "absolute",
          top: 344,
          left: 84,
          right: 84,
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
            backgroundColor: "rgba(15, 11, 13, 0.86)",
            border: `1.5px solid ${FLAME.borderHot}`,
            textAlign: "center",
          }}
        >
          <span style={{ fontFamily: FONTS.ui, fontSize: 25, fontWeight: 700, color: FLAME.ivory }}>
            POV: dia dapet pacar green flag... tapi hatinya masih di masa lalu.
          </span>
        </div>
      </div>

      {/* FLOATING INTERACTIVE "GREEN FLAG" TAG OVER BIMA */}
      <div
        style={{
          position: "absolute",
          top: 660,
          right: 76,
          padding: "10px 20px",
          borderRadius: 14,
          backgroundColor: "rgba(22, 163, 74, 0.92)",
          border: "2px solid #BBF7D0",
          fontFamily: FONTS.mono,
          fontSize: 20,
          fontWeight: 700,
          color: "#FFFFFF",
          opacity: badgeIn,
          transform: `scale(${(0.8 + 0.2 * badgeIn).toFixed(3)})`,
          boxShadow: "0 12px 32px rgba(22, 163, 74, 0.45)",
        }}
      >
        GREEN FLAG ✓
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 02 (4.0s - 7.9s): EYES DRIFTING TO THE PHONE UNDER THE TABLE
 * Close-up on Sera! Her polite smile fades as her eyes glance down to a glowing phone screen
 * while a ghostly crimson reflection of Raka flickers behind the glass!
 */
export const Beat02CrackingFacade: React.FC<BeatProps> = ({ globalSec }) => {
  const driftP = secProg(globalSec, 4.3, 6.8, EASE.editorial);
  const ghostOp = secProg(globalSec, 5.2, 7.2, EASE.smooth) * 0.42;
  const camZoom = interpolate(globalSec, [3.6, 8.2], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="a02CrimsonMood" cx="55%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#4F1420" stopOpacity={0.6 + driftP * 0.35} />
            <stop offset="100%" stopColor={FLAME.obsidian} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a02CrimsonMood)" />

        <g transform={`translate(540, 880) scale(${camZoom.toFixed(4)}) translate(-540, -880)`}>
          {/* Ghostly Crimson Memory Silhouette of Raka fading in behind Sera */}
          <g opacity={ghostOp}>
            <RakaCharacter
              x={770}
              y={780}
              scale={1.45}
              globalSec={globalSec}
              expr={{ smile: 0.15, eyeOpen: 0.85, gazeX: -3 }}
            />
          </g>

          {/* Close-Up SERA holding glowing phone close to chest, smile slipping into wistful longing */}
          <SeraCharacter
            x={450}
            y={875}
            scale={1.72}
            globalSec={globalSec}
            outfit="cardigan"
            pose="holdPhone"
            rimLight="crimson"
            expr={{
              smile: mix(0.35, -0.45, driftP),
              eyeOpen: 0.92,
              browSad: driftP * 0.72,
              gazeX: mix(4, -2, driftP),
              gazeY: mix(0, 4, driftP),
            }}
          />

          {/* Glowing Crimson Moth orbiting near her shoulder */}
          <ArtDecoMoth
            x={720 - driftP * 110}
            y={640 + Math.sin(globalSec * 4.5) * 18}
            scale={0.72}
            rotationDeg={-18}
            globalSec={globalSec}
            flapSpeed={18}
            opacity={0.4 + driftP * 0.6}
          />
        </g>
      </svg>

      {/* Subtle Floating Lock-Screen Notification Glinting from Phone */}
      <div
        style={{
          position: "absolute",
          top: 430,
          right: 76,
          padding: "14px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(22, 14, 17, 0.9)",
          border: `1.5px solid ${FLAME.borderHot}`,
          opacity: secProg(globalSec, 5.0, 5.6, EASE.snappy),
          transform: `translateY(${((1 - secProg(globalSec, 5.0, 5.6, EASE.snappy)) * 22).toFixed(1)}px)`,
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: FLAME.gold }}>
          1 UNREAD • 11:42 PM
        </div>
        <div style={{ fontFamily: FONTS.ui, fontSize: 23, fontWeight: 700, color: FLAME.ivory, marginTop: 4 }}>
          Raka: &ldquo;Are you happy with him?&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 03 (7.9s - 11.8s): FRIENDS CHEERING + FLOATING INTERACTIVE IG POLL
 * Friends hype up Bima & Sera ("He's the one!") while a floating IG Story Poll beside Sera's head
 * swings violently from 94% STAY SAFE -> 82% CALL RAKA!
 */
export const Beat03FriendsPoll: React.FC<BeatProps> = ({ globalSec }) => {
  const b1 = secProg(globalSec, 8.1, 8.55, EASE.snappy);
  const pollIn = secProg(globalSec, 8.9, 9.45, EASE.snappy);
  const tapP = secProg(globalSec, 10.1, 10.9, EASE.punch);
  const stayPct = Math.round(mix(94, 18, tapP));
  const callPct = 100 - stayPct;

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a03PartyBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1318" />
            <stop offset="55%" stopColor="#2F1C22" />
            <stop offset="100%" stopColor="#0C080A" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a03PartyBg)" />

        {/* Warm String Fairy Lights Across Top */}
        <path d="M -20 420 Q 540 500 1100 420" fill="none" stroke="#4D372E" strokeWidth={3} />
        {[140, 300, 460, 620, 780, 940].map((lx, i) => (
          <g key={i}>
            <circle cx={lx} cy={448 + Math.sin(i * 0.8) * 18} r={24} fill={FLAME.gold} opacity={0.22} />
            <circle cx={lx} cy={448 + Math.sin(i * 0.8) * 18} r={7} fill={FLAME.goldHot} />
          </g>
        ))}

        {/* BIMA beaming happily on the right */}
        <BimaCharacter
          x={745}
          y={975}
          scale={1.32}
          globalSec={globalSec}
          expr={{ smile: 0.95, eyeOpen: 0.95, gazeX: -4 }}
        />

        {/* SERA on the left, sighing secretly as her eyes look away */}
        <SeraCharacter
          x={325}
          y={990}
          scale={1.34}
          globalSec={globalSec}
          outfit="cardigan"
          pose="handChest"
          rimLight="crimson"
          expr={{
            smile: mix(0.25, -0.5, tapP),
            eyeOpen: 0.9,
            browSad: 0.45 + tapP * 0.4,
            gazeX: -5,
          }}
        />
      </svg>

      {/* Floating Friend Speech Bubbles Top */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 74,
          right: 74,
          display: "flex",
          justifyContent: "space-between",
          gap: 18,
          opacity: b1,
          transform: `translateY(${((1 - b1) * -16).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "16px 22px",
            borderRadius: "20px 20px 20px 6px",
            backgroundColor: "rgba(32, 22, 26, 0.92)",
            border: "1px solid rgba(255, 224, 194, 0.16)",
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: FLAME.gold }}>BESTIE</div>
          <div style={{ fontFamily: FONTS.ui, fontSize: 22, fontWeight: 700, color: FLAME.ivory, marginTop: 4 }}>
            &ldquo;He&apos;s literally the one!&rdquo;
          </div>
        </div>
        <div
          style={{
            flex: 1,
            padding: "16px 22px",
            borderRadius: "20px 20px 6px 20px",
            backgroundColor: "rgba(13, 36, 24, 0.9)",
            border: "1px solid rgba(34, 197, 94, 0.4)",
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: FLAME.greenFlag }}>FRIENDS</div>
          <div style={{ fontFamily: FONTS.ui, fontSize: 22, fontWeight: 700, color: "#DCFCE7", marginTop: 4 }}>
            &ldquo;His love is 100% true.&rdquo;
          </div>
        </div>
      </div>

      {/* Floating Interactive IG Poll Widget hovering cleanly above table/waist */}
      <div
        style={{
          position: "absolute",
          top: 505,
          left: 145,
          right: 145,
          borderRadius: 24,
          backgroundColor: "rgba(14, 10, 12, 0.92)",
          border: `1.5px solid ${tapP > 0.2 ? FLAME.borderHot : "rgba(255,224,194,0.2)"}`,
          padding: "18px 22px 20px",
          opacity: pollIn,
          transform: `scale(${(0.9 + 0.1 * pollIn).toFixed(4)})`,
          boxShadow: "0 20px 54px rgba(0, 0, 0, 0.72)",
        }}
      >
        <div style={{ fontFamily: FONTS.display, fontSize: 23, fontWeight: 800, color: FLAME.ivory, textAlign: "center", marginBottom: 14 }}>
          WHO WINS HER HEART AT 2 AM?
        </div>
        <div style={{ display: "flex", height: 74, borderRadius: 15, overflow: "hidden" }}>
          <div
            style={{
              width: `${stayPct}%`,
              backgroundColor: "#14532D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: "#BBF7D0",
            }}
          >
            {stayPct}%
          </div>
          <div
            style={{
              width: `${callPct}%`,
              background: `linear-gradient(135deg, ${FLAME.crimson}, ${FLAME.ember})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontFamily: FONTS.display,
              fontSize: 22,
              fontWeight: 800,
              color: "#FFFFFF",
              padding: "0 12px",
            }}
          >
            <span>{callPct}%</span>
            {callPct > 35 && <span style={{ color: FLAME.goldHot }}>CALL RAKA</span>}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 04 (11.8s - 15.8s): 02:47 AM BEDROOM — HE SLEEPS, HER PHONE LIGHTS UP!
 * Midnight bedroom: Bima sleeps peacefully on the left ("Zzz"), Sera sits awake on the right
 * as her phone illuminates her face with "INCOMING CALL: Raka" right before "HEY!" drops!
 */
export const Beat04GlitchAlert: React.FC<BeatProps> = ({ globalSec }) => {
  const bannerP = secProg(globalSec, 13.4, 14.1, EASE.punch);
  const heyFlash = interpolate(globalSec, [15.35, 15.55, 15.85], [0, 1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = heyFlash > 0.1 ? Math.sin(globalSec * 85) * 14 * heyFlash : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a04BedBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09080E" />
            <stop offset="56%" stopColor="#19111C" />
            <stop offset="100%" stopColor="#080609" />
          </linearGradient>
          <radialGradient id="a04PhoneGlow" cx="68%" cy="62%" r="36%">
            <stop offset="0%" stopColor={FLAME.crimson} stopOpacity={0.5 + heyFlash * 0.4} />
            <stop offset="100%" stopColor={FLAME.obsidian} stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width={1080} height={1920} fill="url(#a04BedBg)" />
        <rect width={1080} height={1920} fill="url(#a04PhoneGlow)" />

        <g transform={`translate(${shakeX.toFixed(1)}, 0)`}>
          {/* Midnight Bedroom Window & Crescent Moon */}
          <rect x={110} y={470} width={380} height={420} rx={20} fill="#0F1426" stroke="#262030" strokeWidth={8} />
          <circle cx={230} cy={590} r={44} fill="#FFE9BE" opacity={0.85} />
          <circle cx={248} cy={578} r={40} fill="#0F1426" />

          {/* Bed Headboard & Blanket */}
          <rect x={40} y={1020} width={1000} height={360} rx={36} fill="#1E1824" stroke="#0E0A12" strokeWidth={6} />

          {/* BIMA fast asleep on left pillow */}
          <g transform="translate(275, 1020) rotate(-18)">
            <BimaCharacter x={0} y={0} scale={1.15} globalSec={globalSec} expr={{ eyeOpen: 0, closedCurve: 0.25, smile: 0.25 }} />
          </g>
          {/* Floating gentle Zzz */}
          <text
            x={330}
            y={860 - ((globalSec * 22) % 36)}
            fontFamily={FONTS.mono}
            fontSize={30}
            fontWeight={700}
            fill="#94A3B8"
            opacity={0.72}
          >
            z z z
          </text>

          {/* Duvet Blanket draped over Bima */}
          <path d="M 30 1120 Q 280 1060 540 1135 L 540 1390 L 30 1390 Z" fill="#2A2436" stroke="#120E18" strokeWidth={5} />

          {/* SERA wide awake on the right edge holding glowing phone, heart racing */}
          <SeraCharacter
            x={735}
            y={940}
            scale={1.4}
            globalSec={globalSec}
            outfit="cardigan"
            pose="holdPhone"
            rimLight="crimson"
            expr={{ smile: -0.25, eyeOpen: 1, browSad: 0.4, gazeX: -3, gazeY: 3 }}
          />
        </g>
      </svg>

      {/* Dropping Floating Incoming Call Banner */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 84,
          right: 84,
          padding: "20px 28px",
          borderRadius: 24,
          backgroundColor: "rgba(22, 12, 16, 0.94)",
          border: `2px solid ${FLAME.crimson}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: bannerP,
          transform: `translateY(${((1 - bannerP) * -60).toFixed(1)}px) translateX(${shakeX.toFixed(1)}px)`,
          boxShadow: "0 18px 50px rgba(232, 40, 59, 0.42)",
        }}
      >
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: FLAME.gold }}>
            INCOMING CALL • 02:47 AM
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 800, color: FLAME.ivory, marginTop: 2 }}>
            Raka (Don&apos;t Answer)
          </div>
        </div>
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 12,
            backgroundColor: FLAME.crimson,
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          {heyFlash > 0.2 ? "HEY!" : "RINGING..."}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 05 (15.8s - 19.8s): SNEAKING ONTO THE MOONLIT BALCONY + SLIDE TO ANSWER
 * Sera steps outside under midnight city skyline, glances nervously back, and slides to answer!
 */
export const Beat05IncomingCall: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const slideP = secProg(globalSec, 16.9, 19.4, EASE.inOutExpo);
  const connected = slideP > 0.92;
  const stepX = mix(420, 540, secProg(globalSec, 15.8, 17.8, EASE.editorial));

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a05BalconySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09070D" />
            <stop offset="60%" stopColor="#26111B" />
            <stop offset="100%" stopColor="#0A0709" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a05BalconySky)" />

        {/* Distant Midnight City Towers with Crimson/Amber Lights */}
        {[
          { x: 40, w: 130, h: 420 },
          { x: 190, w: 150, h: 520 },
          { x: 370, w: 110, h: 360 },
          { x: 640, w: 140, h: 480 },
          { x: 810, w: 160, h: 550 },
          { x: 980, w: 110, h: 390 },
        ].map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={1180 - b.h} width={b.w} height={b.h} fill="#140E15" stroke="#281B24" strokeWidth={3} />
            <rect x={b.x + 24} y={1180 - b.h + 44} width={22} height={28} fill={FLAME.gold} opacity={0.45} />
            <rect x={b.x + 68} y={1180 - b.h + 104} width={22} height={28} fill={FLAME.crimson} opacity={0.35} />
          </g>
        ))}

        {/* Pulsing Crimson Sonar Rings radiating from Sera's Phone */}
        {[0, 1, 2].map((r) => {
          const rp = (globalSec * 1.15 + r * 0.33) % 1;
          return (
            <circle
              key={r}
              cx={stepX}
              cy={1010}
              r={80 + rp * 260}
              fill="none"
              stroke={FLAME.crimson}
              strokeWidth={3}
              opacity={(1 - rp) * 0.6}
            />
          );
        })}

        {/* SERA standing by balcony railing holding phone */}
        <SeraCharacter
          x={stepX}
          y={840}
          scale={1.5}
          globalSec={globalSec}
          outfit="nightJacket"
          pose="holdPhone"
          rimLight="crimson"
          expr={{ smile: -0.2, eyeOpen: 0.95, browSad: 0.45, gazeX: -3 }}
        />

        {/* Balcony Railing */}
        <rect x={-40} y={1140} width={1160} height={18} fill="#2A1E24" stroke="#110B0E" strokeWidth={5} />
      </svg>

      {/* Floating Compact Interactive Slide-to-Answer Bar right below balcony rail */}
      <div
        style={{
          position: "absolute",
          top: 1205,
          left: 165,
          right: 165,
          height: 92,
          borderRadius: 46,
          backgroundColor: connected ? "rgba(22, 163, 74, 0.28)" : "rgba(18, 12, 15, 0.9)",
          border: `2px solid ${connected ? FLAME.greenFlag : FLAME.borderHot}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 14px 40px rgba(232, 40, 59, ${(0.25 + bass * 0.25).toFixed(2)})`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: connected ? "#86EFAC" : FLAME.ivory,
            letterSpacing: "0.08em",
            opacity: connected ? 1 : 1 - slideP * 0.7,
          }}
        >
          {connected ? "CALL CONNECTED • 02:47 AM" : "slide to answer >>>"}
        </div>
        <div
          style={{
            position: "absolute",
            left: 8 + slideP * 654,
            top: 8,
            width: 74,
            height: 74,
            borderRadius: "50%",
            backgroundColor: connected ? FLAME.greenFlag : FLAME.crimson,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontFamily: FONTS.display,
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          {connected ? "✓" : "→"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 06 (19.8s - 23.7s): SPLIT-SCREEN MIDNIGHT WHISPER CALL (SERA + RAKA!)
 * Left half: Sera whispering on the balcony with phone to ear.
 * Right half: Raka in his crimson-lit midnight room smiling softly on the other end!
 * Center live FFT voice waveform bridge connects both characters!
 */
export const Beat06ActiveCall: React.FC<BeatProps> = ({ globalSec }) => {
  const { bands } = getAudioAt(globalSec);
  const pulse = beatPulse120(globalSec);
  const callSec = Math.max(1, Math.floor(globalSec - 19.0) + 41);

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a06Left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1120" />
            <stop offset="60%" stopColor="#1E182B" />
            <stop offset="100%" stopColor="#09070D" />
          </linearGradient>
          <linearGradient id="a06Right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B0A10" />
            <stop offset="60%" stopColor="#3B101C" />
            <stop offset="100%" stopColor="#0B0608" />
          </linearGradient>
          <clipPath id="a06ClipL">
            <rect x={0} y={0} width={536} height={1920} />
          </clipPath>
          <clipPath id="a06ClipR">
            <rect x={544} y={0} width={536} height={1920} />
          </clipPath>
        </defs>

        {/* Left Panel: SERA whispering on balcony */}
        <g clipPath="url(#a06ClipL)">
          <rect x={0} y={0} width={536} height={1920} fill="url(#a06Left)" />
          <SeraCharacter
            x={255}
            y={890}
            scale={1.48}
            globalSec={globalSec}
            outfit="nightJacket"
            pose="callEar"
            rimLight="phoneBlue"
            expr={{ smile: -0.1, eyeOpen: 0.88, browSad: 0.45, tear: 0.35, gazeX: 4 }}
          />
        </g>

        {/* Right Panel: RAKA smiling softly on phone in crimson room */}
        <g clipPath="url(#a06ClipR)">
          <rect x={544} y={0} width={536} height={1920} fill="url(#a06Right)" />
          <RakaCharacter
            x={825}
            y={880}
            scale={1.48}
            globalSec={globalSec}
            pose="callEar"
            expr={{ smile: 0.45, eyeOpen: 0.85, gazeX: -4 }}
          />
        </g>

        {/* Glowing Center Split Divider */}
        <line x1={540} y1={340} x2={540} y2={1370} stroke={FLAME.gold} strokeWidth={4 + pulse * 3} opacity={0.85} />
      </svg>

      {/* Center Live Call Pill & Real-Time FFT Voice Bridge */}
      <div
        style={{
          position: "absolute",
          top: 368,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "12px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(12, 9, 11, 0.92)",
          border: `1.5px solid ${FLAME.greenFlag}`,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: FLAME.greenFlag }} />
        <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: FLAME.ivory }}>
          00:{String(callSec).padStart(2, "0")} • WHISPERING
        </span>
      </div>

      {/* Live Voice Waveform Linking Both Sides */}
      <div
        style={{
          position: "absolute",
          top: 1215,
          left: 190,
          right: 190,
          height: 94,
          borderRadius: 22,
          backgroundColor: "rgba(12, 9, 11, 0.88)",
          border: `1.5px solid ${FLAME.borderHot}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const idx = i < 12 ? 11 - i : i - 12;
          const h = 14 + bands[idx] * 64;
          return (
            <div
              key={i}
              style={{
                width: 11,
                height: h,
                borderRadius: 5,
                backgroundColor: i < 12 ? "#93C5FD" : FLAME.crimson,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
