import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { beatPulse120, EASE, FLAME, getAudioAt, mix, secProg } from "../utils/motion";
import { ArtDecoMoth, LivingFlameEmblem, RadialFlameEQ } from "./FlameVisuals";
import { CoupleEmbraceArt, RakaCharacter, SeraCharacter } from "./MothCharacters";
import { BeatProps } from "./BeatsAct1";

/**
 * BEAT 13 (52.8s - 60.8s): ROOFTOP REUNION ("Right here with me, babe")
 * Sera steps onto the glowing midnight city rooftop where Raka is waiting,
 * paired with a compact floating Live Distance Pin locking 1.20 KM -> 0.00 KM RIGHT HERE!
 */
export const Beat13RadarPing: React.FC<BeatProps> = ({ globalSec }) => {
  const lockP = secProg(globalSec, 53.0, 58.2, EASE.editorial);
  const distKm = (1.2 * (1 - lockP)).toFixed(2);
  const seraX = mix(220, 415, lockP);
  const rakaX = mix(850, 675, lockP);

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a13RoofSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B070E" />
            <stop offset="56%" stopColor="#32111D" />
            <stop offset="100%" stopColor="#090609" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a13RoofSky)" />

        {/* Glowing City Horizon Skyline */}
        {[60, 190, 340, 520, 710, 880].map((bx, i) => (
          <rect
            key={i}
            x={bx}
            y={940 - (i % 3) * 75}
            width={118}
            height={420}
            fill="#140C14"
            stroke="#2B1520"
            strokeWidth={3}
          />
        ))}
        {/* Rooftop Concrete Parapet */}
        <rect x={-40} y={1180} width={1160} height={320} fill="#181016" stroke="#0C080B" strokeWidth={6} />

        {/* Glowing Moon Halo Behind Reunion */}
        <circle cx={540} cy={700} r={210} fill={FLAME.crimson} opacity={0.22} />
        <circle cx={540} cy={700} r={120} fill={FLAME.gold} opacity={0.14} />

        {/* SERA walking eagerly across the rooftop toward Raka */}
        <SeraCharacter
          x={seraX}
          y={975}
          scale={1.36}
          globalSec={globalSec}
          outfit="nightJacket"
          pose="reachOut"
          rimLight="warm"
          expr={{ smile: 0.65, eyeOpen: 0.95, gazeX: 5, blush: 0.55 }}
        />

        {/* RAKA waiting with open arm */}
        <RakaCharacter
          x={rakaX}
          y={955}
          scale={1.38}
          globalSec={globalSec}
          pose="reachOut"
          expr={{ smile: 0.72, eyeOpen: 0.92, gazeX: -5 }}
        />

        <ArtDecoMoth x={540} y={590 + Math.sin(globalSec * 3.5) * 20} scale={0.74} globalSec={globalSec} flapSpeed={16} />
      </svg>

      {/* Compact Floating Live Location Pin Strip Top */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "14px 30px",
          borderRadius: 20,
          backgroundColor: "rgba(16, 10, 13, 0.9)",
          border: `1.5px solid ${FLAME.crimson}`,
          display: "flex",
          alignItems: "center",
          gap: 18,
          boxShadow: "0 14px 40px rgba(232, 40, 59, 0.35)",
        }}
      >
        <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: FLAME.crimson }} />
        <span style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: FLAME.goldHot }}>
          {distKm === "0.00" ? "0.00 KM • RIGHT HERE" : `${distKm} KM • CLOSING IN`}
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 14 (60.8s - 68.8s): MIDNIGHT ROOM BY THE BLINDS ("In my bed, babe")
 * Intimate warm crimson-amber room: Sera & Raka sit closely gazing at each other by glowing window blinds
 * while ignored 03:14 AM missed-call notifications stack softly on the side!
 */
export const Beat14NotifCascade: React.FC<BeatProps> = ({ globalSec }) => {
  const notifs = [
    { time: "03:12 AM", text: "Bima • Missed Call (2)", at: 61.4 },
    { time: "03:14 AM", text: "Bima: \"Hey, where did you go?\"", at: 64.0 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="a14RoomBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16090F" />
            <stop offset="55%" stopColor="#3A101B" />
            <stop offset="100%" stopColor="#0C070A" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a14RoomBg)" />

        {/* Dramatic Venetian Blind Light Stripes Across Wall */}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x={90}
            y={520 + i * 74}
            width={900}
            height={34}
            fill={FLAME.gold}
            opacity={0.09}
          />
        ))}

        {/* Warm Ambient Table Lamp Glow */}
        <circle cx={540} cy={880} r={340} fill={FLAME.crimson} opacity={0.22} />

        {/* RAKA & SERA sitting intimately close, leaning softly toward each other */}
        <RakaCharacter
          x={385}
          y={940}
          scale={1.48}
          globalSec={globalSec}
          expr={{ smile: 0.55, eyeOpen: 0.82, gazeX: 5 }}
        />
        <SeraCharacter
          x={685}
          y={965}
          scale={1.45}
          globalSec={globalSec}
          outfit="nightJacket"
          pose="handChest"
          rimLight="warm"
          expr={{ smile: 0.55, eyeOpen: 0.85, gazeX: -5, blush: 0.7 }}
        />
      </svg>

      {/* Ignored Midnight Notifications Floating Top */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 110,
          right: 110,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {notifs.map((n, i) => {
          const p = secProg(globalSec, n.at, n.at + 0.45, EASE.snappy);
          return (
            <div
              key={i}
              style={{
                padding: "16px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(18, 12, 15, 0.88)",
                border: "1.5px solid rgba(255, 224, 194, 0.16)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: p * 0.9,
                transform: `translateY(${((1 - p) * -24).toFixed(1)}px)`,
              }}
            >
              <span style={{ fontFamily: FONTS.ui, fontSize: 23, fontWeight: 700, color: FLAME.ivory }}>{n.text}</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 17, color: FLAME.gold }}>{n.time}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 15 (68.8s - 76.8s): THE EMOTIONAL EMBRACE ("In my arms, babe")
 * Bespoke CoupleEmbraceArt! Raka wraps Sera tightly in his arms under swirling golden embers & glowing moths!
 */
export const Beat15EclipseOrbit: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const hugP = secProg(globalSec, 69.0, 72.5, EASE.editorial);
  const camZoom = mix(0.98, 1.09, secProg(globalSec, 68.8, 76.8, EASE.editorial));

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="a15EmbraceBg" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#721324" stopOpacity={0.78 + bass * 0.2} />
            <stop offset="55%" stopColor="#260A12" />
            <stop offset="100%" stopColor={FLAME.obsidian} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a15EmbraceBg)" />

        <g transform={`translate(540, 890) scale(${camZoom.toFixed(4)}) translate(-540, -890)`}>
          {/* Glowing Golden Eclipse Halo Behind the Couple */}
          <circle cx={540} cy={835} r={275 + bass * 22} fill="none" stroke={FLAME.gold} strokeWidth={3} opacity={0.48} />
          <circle cx={540} cy={835} r={335} fill="none" stroke={FLAME.crimson} strokeWidth={2} strokeDasharray="10 14" opacity={0.4} />

          {/* Bespoke Raka & Sera Tender Embrace */}
          <CoupleEmbraceArt x={540} y={890} scale={1.48} globalSec={globalSec} tightness={hugP} />

          {/* Twin Luminous Moths Orbiting Their Embrace */}
          <ArtDecoMoth
            x={540 + Math.cos(globalSec * 2.0) * 320}
            y={760 + Math.sin(globalSec * 2.0) * 140}
            scale={0.72}
            rotationDeg={20}
            globalSec={globalSec}
            flapSpeed={16}
          />
          <ArtDecoMoth
            x={540 + Math.cos(globalSec * 2.0 + Math.PI) * 320}
            y={820 + Math.sin(globalSec * 2.0 + Math.PI) * 140}
            scale={0.62}
            rotationDeg={-20}
            globalSec={globalSec}
            flapSpeed={16}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * BEAT 16 (76.8s - 82.0s): MASSIVE 120 BPM STORY FLASHBACK RISER!
 * Rapid 1-second emotional character flash frames building straight into the blazing 82.0s Synth Drop!
 */
export const Beat16DropRiser: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const riserP = secProg(globalSec, 76.8, 81.95, EASE.editorial);
  const pulse = beatPulse120(globalSec);
  const step = Math.min(3, Math.floor((globalSec - 76.8) / 1.25));
  const dropFlash = interpolate(globalSec, [81.4, 81.95, 82.2], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tags = ["02:47 AM CALL", "HIDDEN MEMORIES", "MIDNIGHT TEARS", "WHERE IT TRULY LIES"];

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="a16RiserBg" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor={FLAME.crimson} stopOpacity={0.35 + riserP * 0.45} />
            <stop offset="100%" stopColor={FLAME.obsidian} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a16RiserBg)" />

        {/* Accelerating Shockwaves */}
        {[0, 1, 2].map((r) => {
          const prog = (globalSec * (2.0 + riserP * 1.4) + r * 0.33) % 1;
          return (
            <circle
              key={r}
              cx={540}
              cy={870}
              r={100 + prog * 480}
              fill="none"
              stroke={r % 2 === 0 ? FLAME.gold : FLAME.crimson}
              strokeWidth={4 + bass * 4}
              opacity={(1 - prog) * 0.8}
            />
          );
        })}

        {/* Rapid Emotional Character Cuts Accelerating into the Drop */}
        <g transform={`translate(540, 890) scale(${(1.0 + riserP * 0.14 + pulse * 0.04).toFixed(4)}) translate(-540, -890)`}>
          {step === 0 && (
            <SeraCharacter x={540} y={890} scale={1.65} globalSec={globalSec} outfit="nightJacket" pose="callEar" rimLight="crimson" expr={{ smile: -0.2, tear: 0.4 }} />
          )}
          {step === 1 && (
            <RakaCharacter x={540} y={880} scale={1.68} globalSec={globalSec} pose="callEar" expr={{ smile: 0.45, eyeOpen: 0.9 }} />
          )}
          {step === 2 && (
            <SeraCharacter x={540} y={890} scale={1.72} globalSec={globalSec} outfit="cardigan" pose="handChest" rimLight="phoneBlue" expr={{ smile: -0.65, browSad: 0.9, tear: 1 }} />
          )}
          {step === 3 && (
            <CoupleEmbraceArt x={540} y={890} scale={1.58} globalSec={globalSec} tightness={1} />
          )}
        </g>
      </svg>

      {/* Flashing Chapter Beat Stamp */}
      <div
        style={{
          position: "absolute",
          top: 375,
          left: "50%",
          transform: `translateX(-50%) scale(${(0.95 + pulse * 0.1).toFixed(4)})`,
          padding: "12px 32px",
          borderRadius: 14,
          backgroundColor: "rgba(12, 8, 10, 0.88)",
          border: `2px solid ${FLAME.gold}`,
          fontFamily: FONTS.display,
          fontSize: 38,
          fontWeight: 800,
          color: FLAME.goldHot,
          whiteSpace: "nowrap",
        }}
      >
        {tags[Math.max(0, step)]}
      </div>

      {dropFlash > 0.02 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${FLAME.goldHot} 0%, ${FLAME.crimson} 65%, rgba(7,6,7,0) 100%)`,
            opacity: dropFlash * 0.8,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * BEAT 17 (82.0s - 98.2s): 120 BPM ROOFTOP SYNTH DROP — CHARACTERS + RADIAL FFT!
 * ZERO static holds! Every 2.5s switches camera framing of Sera & Raka embracing / reaching / dancing
 * in front of a massive real-time 24-bar RadialFlameEQ + blazing living flame!
 */
export const Beat17SynthDrop1: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass, bands } = getAudioAt(globalSec);
  const pulse = beatPulse120(globalSec);
  const phaseIdx = Math.max(0, Math.floor((globalSec - 82.0) / 2.7)) % 4;
  const beatTitles = ["MOTH TO A FLAME", "02:47 AM SECRET", "CAN'T LET GO", "WHERE IT TRULY LIES"];

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="a17DropGlow" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor={FLAME.crimson} stopOpacity={0.38 + bass * 0.35} />
            <stop offset="100%" stopColor={FLAME.obsidian} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a17DropGlow)" />

        {/* Real-Time 24-Bar Radial Flame Equalizer Behind the Characters */}
        <RadialFlameEQ cx={540} cy={860} innerRadius={275} maxBarLen={145} globalSec={globalSec} opacity={0.92} />

        {/* Dynamic Camera Framing Rotating Every 2.7s Synced to 120 BPM Kick */}
        <g transform={`translate(540, 910) scale(${(1.0 + bass * 0.065).toFixed(4)}) translate(-540, -910)`}>
          {phaseIdx === 0 && <CoupleEmbraceArt x={540} y={895} scale={1.45} globalSec={globalSec} tightness={1} />}
          {phaseIdx === 1 && (
            <>
              <LivingFlameEmblem x={540} y={850} scale={1.05} globalSec={globalSec} idPrefix="a17F1" />
              <SeraCharacter x={340} y={960} scale={1.34} globalSec={globalSec} outfit="nightJacket" pose="reachOut" rimLight="warm" expr={{ smile: 0.7, gazeX: 5 }} />
              <RakaCharacter x={740} y={940} scale={1.36} globalSec={globalSec} pose="reachOut" expr={{ smile: 0.7, gazeX: -5 }} />
            </>
          )}
          {phaseIdx === 2 && (
            <CoupleEmbraceArt x={540} y={915} scale={1.72} globalSec={globalSec} tightness={1} />
          )}
          {phaseIdx === 3 && (
            <>
              <LivingFlameEmblem x={540} y={860} scale={1.2} globalSec={globalSec} idPrefix="a17F2" />
              <CoupleEmbraceArt x={540} y={950} scale={1.25} globalSec={globalSec} tightness={1} />
            </>
          )}
        </g>

        {/* Orbiting Glowing Moths */}
        <ArtDecoMoth
          x={540 + Math.cos(globalSec * 2.8) * 355}
          y={840 + Math.sin(globalSec * 2.8) * 260}
          scale={0.68}
          rotationDeg={(globalSec * 2.8 * 180) / Math.PI + 90}
          globalSec={globalSec}
          flapSpeed={22}
        />
      </svg>

      {/* Top Kinetic Editorial Drop Header */}
      <div
        style={{
          position: "absolute",
          top: 356,
          left: 72,
          right: 72,
          textAlign: "center",
          transform: `scale(${(1 + pulse * 0.06).toFixed(4)})`,
        }}
      >
        <div style={{ fontFamily: FONTS.display, fontSize: 58, fontWeight: 800, color: FLAME.ivory, textShadow: "0 8px 30px rgba(232,40,59,0.5)" }}>
          {beatTitles[phaseIdx]}
        </div>
      </div>

      {/* Live 12-Band Linear FFT Ribbon Above Lyrics */}
      <div
        style={{
          position: "absolute",
          top: 1270,
          left: 160,
          right: 160,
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
              width: 22,
              height: 10 + v * 52,
              borderRadius: 5,
              background: i % 2 === 0 ? FLAME.crimson : FLAME.gold,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 18 (98.2s - 115.0s): FINAL EMBRACE + RELATABLE IG ENGAGEMENT PROMPT + MOTH ASCENSION OUTRO
 * Characters remain alive on screen the entire time (never an empty box!) while the relatable prompt floats cleanly in front!
 */
export const Beat18SynthDrop2Outro: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass, bands } = getAudioAt(globalSec);
  const pulse = beatPulse120(globalSec);

  const isPrompt = globalSec >= 105.4 && globalSec < 111.5;
  const isFinalOutro = globalSec >= 111.5;

  const heyPunch = interpolate(globalSec, [100.8, 101.2, 101.9], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const promptIn = secProg(globalSec, 105.4, 106.0, EASE.snappy);
  const promptOut = 1 - secProg(globalSec, 110.9, 111.5, EASE.smooth);
  const saveTap = secProg(globalSec, 108.2, 108.9, EASE.punch);
  const mothRiseY = mix(820, 560, secProg(globalSec, 111.5, 114.8, EASE.editorial));

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="a18OutroBg" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor={FLAME.crimson} stopOpacity={0.34 + bass * 0.25} />
            <stop offset="100%" stopColor={FLAME.obsidian} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#a18OutroBg)" />

        {/* Characters stay alive & embracing throughout the entire finale! */}
        <g opacity={isPrompt ? 0.36 : 1}>
          {!isFinalOutro && (
            <RadialFlameEQ cx={540} cy={870} innerRadius={285} maxBarLen={130} globalSec={globalSec} opacity={0.78} />
          )}
          <CoupleEmbraceArt
            x={540}
            y={isFinalOutro ? 960 : 900}
            scale={isFinalOutro ? 1.32 : 1.48 + pulse * 0.05}
            globalSec={globalSec}
            tightness={1}
          />
        </g>

        {/* Final Moth Ascending Above the Embracing Couple */}
        {isFinalOutro && (
          <>
            <ArtDecoMoth x={540} y={mothRiseY} scale={1.0} globalSec={globalSec} flapSpeed={12} />
            <text
              x={540}
              y={425}
              textAnchor="middle"
              fontFamily={FONTS.display}
              fontSize={58}
              fontWeight={800}
              fill={FLAME.ivory}
              letterSpacing="0.08em"
            >
              MOTH TO A FLAME
            </text>
            <text
              x={540}
              y={478}
              textAnchor="middle"
              fontFamily={FONTS.serif}
              fontStyle="italic"
              fontSize={40}
              fill={FLAME.goldHot}
            >
              Swedish House Mafia &amp; The Weeknd
            </text>
          </>
        )}
      </svg>

      {/* PHASE A (98.2 - 105.4): "HEY!" BASS BLAST + SYMMETRICAL FFT */}
      {!isPrompt && !isFinalOutro && (
        <>
          {heyPunch > 0.05 && (
            <div
              style={{
                position: "absolute",
                top: 390,
                left: "50%",
                transform: `translateX(-50%) scale(${(0.85 + heyPunch * 0.3).toFixed(3)})`,
                padding: "12px 44px",
                borderRadius: 14,
                backgroundColor: FLAME.crimson,
                fontFamily: FONTS.display,
                fontSize: 56,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              HEY!
            </div>
          )}
          <div style={{ position: "absolute", top: 1295, left: 160, right: 160, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10, height: 68 }}>
            {bands.map((v, i) => (
              <div
                key={i}
                style={{
                  width: 24,
                  height: 10 + v * 58,
                  borderRadius: 6,
                  background: `linear-gradient(180deg, ${FLAME.goldHot}, ${FLAME.crimson})`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* PHASE B (105.4 - 111.5): TRANSLUCENT RELATABLE IG ENGAGEMENT PROMPT OVER EMBRACING COUPLE */}
      {isPrompt && (
        <div
          style={{
            position: "absolute",
            top: 640,
            left: 110,
            right: 110,
            borderRadius: 34,
            backgroundColor: "rgba(14, 9, 12, 0.84)",
            border: `2px solid ${FLAME.borderHot}`,
            padding: "42px 42px",
            textAlign: "center",
            boxShadow: "0 28px 80px rgba(232, 40, 59, 0.34)",
            opacity: promptIn * promptOut,
            transform: `scale(${(0.92 + 0.08 * promptIn + pulse * 0.02).toFixed(4)})`,
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.22em" }}>
            LAGU JADI CERITA • 2 AM CHECK-IN
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 58, fontWeight: 800, color: FLAME.ivory, marginTop: 16 }}>
            Be honest.
          </div>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 64, color: FLAME.goldHot, marginTop: 4 }}>
            Who just crossed your mind?
          </div>
          <div style={{ fontFamily: FONTS.ui, fontSize: 27, fontWeight: 600, color: FLAME.ivory, opacity: 0.88, marginTop: 18 }}>
            Jujur... siapa yang barusan langsung kebayang?
          </div>
          <div
            style={{
              marginTop: 32,
              display: "inline-flex",
              padding: "16px 32px",
              borderRadius: 16,
              backgroundColor: saveTap > 0.3 ? FLAME.crimson : "rgba(255, 255, 255, 0.1)",
              border: `1.5px solid ${saveTap > 0.3 ? FLAME.goldHot : "rgba(255,224,194,0.25)"}`,
              fontFamily: FONTS.display,
              fontSize: 23,
              fontWeight: 800,
              color: "#FFFFFF",
              transform: `scale(${(1 + Math.sin(saveTap * Math.PI) * 0.08).toFixed(4)})`,
            }}
          >
            {saveTap > 0.3 ? "SAVED TO 2 AM PLAYLIST ✓" : "SAVE IF THIS HITS TOO CLOSE"}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
