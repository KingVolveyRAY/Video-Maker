import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import { beatPulse120, EASE, FLAME, getAudioAt, mix, secProg } from "../utils/motion";
import { ArtDecoMoth, LivingFlameEmblem, PhoneStageCard, RadialFlameEQ } from "./FlameVisuals";
import { BeatProps } from "./BeatsAct1";

/**
 * BEAT 13 (52.8s - 60.8s): LIVE LOCATION RADAR ("Right here with me, babe")
 * Rotating crimson-amber radar sweep locking from 5.0 KM down to 0.00 KM RIGHT HERE!
 */
export const Beat13RadarPing: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const lockP = secProg(globalSec, 53.2, 57.6, EASE.editorial);
  const distKm = (5.0 * (1 - lockP)).toFixed(2);
  const sweepDeg = (globalSec * 125) % 360;
  const mothOrbit = globalSec * 1.9;
  const mDist = mix(240, 62, lockP);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, #200D13 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 360,
      }}
    >
      <PhoneStageCard timeLabel="03:08" statusTag="LIVE LOCATION PING" accentColor={FLAME.crimson}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <svg width={580} height={520} viewBox="-290 -260 580 520">
            <defs>
              <radialGradient id="b13RadarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={FLAME.crimson} stopOpacity="0.32" />
                <stop offset="100%" stopColor={FLAME.obsidian} stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={0} cy={0} r={240} fill="url(#b13RadarGlow)" />
            {[70, 135, 200, 248].map((r, i) => (
              <circle
                key={i}
                cx={0}
                cy={0}
                r={r}
                fill="none"
                stroke={i === 0 ? FLAME.crimson : "rgba(255, 224, 194, 0.16)"}
                strokeWidth={i === 0 ? 2.5 : 1.5}
              />
            ))}
            <line x1={-250} y1={0} x2={250} y2={0} stroke="rgba(255,224,194,0.1)" strokeWidth={1.5} />
            <line x1={0} y1={-250} x2={0} y2={250} stroke="rgba(255,224,194,0.1)" strokeWidth={1.5} />

            {/* Rotating Radar Sweep Beam */}
            <g transform={`rotate(${sweepDeg.toFixed(1)})`}>
              <path d="M 0 0 L 0 -248 A 248 248 0 0 1 175 -175 Z" fill={FLAME.crimson} opacity={0.22} />
              <line x1={0} y1={0} x2={0} y2={-248} stroke={FLAME.goldHot} strokeWidth={3} />
            </g>

            {/* Center Heart Beacon */}
            <circle cx={0} cy={0} r={18 + bass * 12} fill={FLAME.crimson} opacity={0.85} />
            <circle cx={0} cy={0} r={8} fill={FLAME.goldHot} />

            {/* Moth closing distance to 0.00 KM */}
            <ArtDecoMoth
              x={Math.cos(mothOrbit) * mDist}
              y={Math.sin(mothOrbit) * mDist}
              scale={0.62}
              rotationDeg={(mothOrbit * 180) / Math.PI + 90}
              globalSec={globalSec}
              flapSpeed={17}
            />
          </svg>

          <div
            style={{
              marginTop: 12,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              padding: "18px 24px",
              borderRadius: 18,
              backgroundColor: "rgba(232, 40, 59, 0.14)",
              border: `1.5px solid ${FLAME.borderHot}`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: FLAME.muted }}>DISTANCE TO YOU</div>
              <div style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 800, color: FLAME.ivory }}>
                {distKm === "0.00" ? "RIGHT HERE" : `${distKm} KM`}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: FLAME.gold }}>SIGNAL LOCK</div>
              <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 36, color: FLAME.goldHot }}>
                with me, babe
              </div>
            </div>
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};

/**
 * BEAT 14 (60.8s - 68.8s): 3:14 AM NOTIFICATION CASCADE ("In my bed, babe")
 * Four midnight lock-screen notifications stack kinetically over flowing audio-reactive silk ribbons!
 */
export const Beat14NotifCascade: React.FC<BeatProps> = ({ globalSec }) => {
  const { mid } = getAudioAt(globalSec);
  const notifs = [
    { time: "03:11 AM", title: "Missed Call (3)", body: "Don't Answer. tried calling you.", at: 61.1, hot: false },
    { time: "03:12 AM", title: "Messages", body: "You still awake? I know he's asleep.", at: 62.6, hot: false },
    { time: "03:13 AM", title: "Messages", body: "Stop pretending you're over this.", at: 64.2, hot: false },
    { time: "03:14 AM", title: "Don't Answer.", body: "Come over. You know where your heart lies.", at: 65.8, hot: true },
  ];

  // Smooth wave ribbon background
  const buildWave = (yBase: number, amp: number, phase: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 1080; x += 36) {
      const y = yBase + Math.sin(x * 0.007 + globalSec * 2.2 + phase) * (amp + mid * 45);
      pts.push(`${x === 0 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <path d={buildWave(640, 38, 0)} fill="none" stroke={FLAME.crimson} strokeWidth={3} opacity={0.35} />
        <path d={buildWave(780, 48, 1.4)} fill="none" stroke={FLAME.gold} strokeWidth={2.5} opacity={0.28} />
        <path d={buildWave(940, 42, 2.8)} fill="none" stroke={FLAME.ember} strokeWidth={2.5} opacity={0.25} />
      </svg>

      <div
        style={{
          position: "absolute",
          top: 365,
          left: 100,
          right: 100,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 82, fontWeight: 700, color: FLAME.ivory, letterSpacing: "0.04em" }}>
          03:14
        </div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.2em", marginBottom: 30 }}>
          4 NEW NOTIFICATIONS
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
          {notifs.map((n, i) => {
            const p = secProg(globalSec, n.at, n.at + 0.48, EASE.snappy);
            return (
              <div
                key={i}
                style={{
                  padding: "22px 28px",
                  borderRadius: 24,
                  backgroundColor: n.hot ? "rgba(142, 16, 34, 0.36)" : "rgba(24, 17, 20, 0.92)",
                  border: `1.5px solid ${n.hot ? FLAME.crimson : "rgba(255, 224, 194, 0.14)"}`,
                  boxShadow: n.hot ? "0 16px 48px rgba(232, 40, 59, 0.35)" : "0 12px 32px rgba(0, 0, 0, 0.55)",
                  opacity: p,
                  transform: `translateY(${((1 - p) * 34).toFixed(1)}px) scale(${(0.94 + 0.06 * p).toFixed(4)})`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontFamily: FONTS.display, fontSize: 23, fontWeight: 800, color: n.hot ? FLAME.goldHot : FLAME.ivory }}>
                    {n.title}
                  </span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: n.hot ? FLAME.gold : FLAME.muted }}>
                    {n.time}
                  </span>
                </div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 25, fontWeight: 600, color: "rgba(246, 242, 235, 0.92)" }}>
                  {n.body}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 15 (68.8s - 76.8s): MAGNETIC ECLIPSE LOCK ("In my arms, babe")
 * Two luminous orbital spheres pull together into a blazing crimson-gold solar eclipse corona!
 */
export const Beat15EclipseOrbit: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass, rms } = getAudioAt(globalSec);
  const mergeP = secProg(globalSec, 69.2, 74.2, EASE.inOutExpo);
  const sep = mix(245, 26, mergeP);
  const coronaOp = 0.25 + mergeP * 0.75;

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="b15Corona" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor={FLAME.goldHot} stopOpacity={0.75 * coronaOp} />
            <stop offset="40%" stopColor={FLAME.crimson} stopOpacity={0.48 * coronaOp} />
            <stop offset="100%" stopColor={FLAME.obsidian} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#b15Corona)" />

        {/* Orbital Guide Tracks */}
        <circle cx={540} cy={860} r={340} fill="none" stroke="rgba(255,224,194,0.12)" strokeWidth={2} strokeDasharray="6 12" />
        <circle cx={540} cy={860} r={220 + bass * 26} fill="none" stroke={FLAME.borderHot} strokeWidth={2.5} />

        {/* Left Sphere (Editorial Ivory — You) */}
        <circle
          cx={540 - sep}
          cy={860}
          r={128}
          fill={FLAME.obsidian}
          stroke={FLAME.ivory}
          strokeWidth={5}
        />
        {/* Right Sphere (Molten Gold-Crimson — The Flame) */}
        <circle
          cx={540 + sep}
          cy={860}
          r={128}
          fill={FLAME.crimsonDeep}
          fillOpacity={0.55 + rms * 0.35}
          stroke={FLAME.gold}
          strokeWidth={5}
        />

        {/* Living Flame igniting at exact overlap center */}
        <g opacity={0.3 + mergeP * 0.7}>
          <LivingFlameEmblem x={540} y={880} scale={0.75 + mergeP * 0.45} globalSec={globalSec} idPrefix="b15Flame" />
        </g>

        {/* Twin Moths flanking the Eclipse */}
        <ArtDecoMoth x={540 - sep - 110} y={715} scale={0.62} rotationDeg={28} globalSec={globalSec} flapSpeed={16} />
        <ArtDecoMoth x={540 + sep + 110} y={1005} scale={0.62} rotationDeg={-152} globalSec={globalSec} flapSpeed={16} />

        <text
          x={540}
          y={530}
          textAnchor="middle"
          fontFamily={FONTS.mono}
          fontSize={22}
          fontWeight={700}
          fill={FLAME.gold}
          letterSpacing="0.24em"
        >
          GRAVITATIONAL PULL • {Math.round(mergeP * 100)}% LOCKED
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * BEAT 16 (76.8s - 82.0s): 120 BPM MASSIVE RISER & BEAT FLASHES
 * Accelerating beat-locked secret stamps (CALLS -> PICTURES -> TEARS -> HEART -> FLAME) building straight into the drop!
 */
export const Beat16DropRiser: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const riserP = secProg(globalSec, 76.8, 81.95, EASE.editorial);
  const pulse = beatPulse120(globalSec);
  const labels = ["02:47 AM CALLS", "HIDDEN PICTURES", "MIDNIGHT TEARS", "142 BPM HEART", "MOTH TO A FLAME"];
  const idx = Math.min(labels.length - 1, Math.floor((globalSec - 76.8) / 1.0));
  const dropFlash = interpolate(globalSec, [81.4, 81.95, 82.2], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, rgba(255, 176, 56, ${(0.22 + riserP * 0.45).toFixed(3)}) 0%, ${FLAME.obsidian} 70%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Expanding accelerating shockwaves */}
        {[0, 1, 2, 3].map((r) => {
          const prog = (globalSec * (1.8 + riserP * 1.4) + r * 0.25) % 1;
          return (
            <circle
              key={r}
              cx={540}
              cy={860}
              r={80 + prog * 540}
              fill="none"
              stroke={r % 2 === 0 ? FLAME.crimson : FLAME.gold}
              strokeWidth={4 + bass * 4}
              opacity={(1 - prog) * 0.85}
            />
          );
        })}

        <ArtDecoMoth
          x={540}
          y={830}
          scale={1.0 + riserP * 0.7 + pulse * 0.14}
          rotationDeg={Math.sin(globalSec * 12) * 5}
          globalSec={globalSec}
          flapSpeed={26}
        />
      </svg>

      {/* Beat-locked rapid flashing secret headline */}
      <div
        style={{
          marginTop: 290,
          padding: "16px 40px",
          borderRadius: 16,
          backgroundColor: "rgba(7, 6, 7, 0.82)",
          border: `2px solid ${FLAME.gold}`,
          fontFamily: FONTS.display,
          fontSize: 52,
          fontWeight: 800,
          color: FLAME.goldHot,
          letterSpacing: "0.08em",
          transform: `scale(${(0.95 + pulse * 0.12).toFixed(4)})`,
        }}
      >
        {labels[Math.max(0, idx)]}
      </div>

      {/* Incandescent ignition burst right into 82.0s synth drop */}
      {dropFlash > 0.02 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, ${FLAME.goldHot} 0%, ${FLAME.crimson} 65%, rgba(7,6,7,0) 100%)`,
            opacity: dropFlash * 0.82,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * BEAT 17 (82.0s - 98.2s): EXPLOSIVE SYNTH DROP PART 1
 * ZERO static holds! Every 2.0s (4 beats) switches kinetic brutalist cards + live 24-bar FFT RadialFlameEQ!
 */
export const Beat17SynthDrop1: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass, bands } = getAudioAt(globalSec);
  const pulse = beatPulse120(globalSec);
  const measureIdx = Math.max(0, Math.floor((globalSec - 82.0) / 2.0));

  const stamps = [
    { tag: "SECRET 01 / 04", big: "02:47 AM", sub: "Calling while he sleeps" },
    { tag: "SECRET 02 / 04", big: "HIDDEN 47", sub: "Pictures never deleted" },
    { tag: "SECRET 03 / 04", big: "UNSENT", sub: "Drafting tears at 2:59 AM" },
    { tag: "SECRET 04 / 04", big: "142 BPM", sub: "Heart locked on fire" },
    { tag: "120 BPM DROP", big: "MOTH", sub: "Pulled straight to the light" },
    { tag: "120 BPM DROP", big: "TO A", sub: "No turning back now" },
    { tag: "120 BPM DROP", big: "FLAME", sub: "Burning through the night" },
    { tag: "TRUTH", big: "TRULY LIES", sub: "Right here with me" },
  ];
  const current = stamps[measureIdx % stamps.length];
  const localMeasureT = ((globalSec - 82.0) % 2.0 + 2.0) % 2.0;
  const punchIn = interpolate(localMeasureT, [0, 0.22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.punch,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="b17DropBg" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor={FLAME.crimson} stopOpacity={0.3 + bass * 0.35} />
            <stop offset="100%" stopColor={FLAME.obsidian} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#b17DropBg)" />

        {/* Real-time 24-bar FFT Radial Flame Equalizer */}
        <RadialFlameEQ cx={540} cy={835} innerRadius={195} maxBarLen={165} globalSec={globalSec} />

        {/* Central Blazing Flame + Orbiting Moths */}
        <LivingFlameEmblem x={540} y={865} scale={0.95 + bass * 0.18} globalSec={globalSec} idPrefix="b17Flame" intensity={1.35} />
        <ArtDecoMoth
          x={540 + Math.cos(globalSec * 2.8) * 320}
          y={835 + Math.sin(globalSec * 2.8) * 260}
          scale={0.68}
          rotationDeg={(globalSec * 2.8 * 180) / Math.PI + 90}
          globalSec={globalSec}
          flapSpeed={22}
        />
        <ArtDecoMoth
          x={540 + Math.cos(globalSec * 2.8 + Math.PI) * 320}
          y={835 + Math.sin(globalSec * 2.8 + Math.PI) * 260}
          scale={0.58}
          rotationDeg={((globalSec * 2.8 + Math.PI) * 180) / Math.PI + 90}
          globalSec={globalSec}
          flapSpeed={22}
        />
      </svg>

      {/* Rapid 2-Second Switching Kinetic Secret Header (Top Center inside Safe Zone) */}
      <div
        style={{
          position: "absolute",
          top: 348,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `scale(${(0.92 + punchIn * 0.08 + pulse * 0.04).toFixed(4)})`,
          opacity: 0.4 + punchIn * 0.6,
        }}
      >
        <div
          style={{
            padding: "6px 20px",
            borderRadius: 10,
            backgroundColor: "rgba(232, 40, 59, 0.22)",
            border: `1px solid ${FLAME.borderHot}`,
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 700,
            color: FLAME.gold,
            letterSpacing: "0.18em",
          }}
        >
          {current.tag}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 78,
            fontWeight: 800,
            color: FLAME.ivory,
            marginTop: 8,
            letterSpacing: "-0.02em",
            textShadow: "0 8px 34px rgba(232, 40, 59, 0.45)",
          }}
        >
          {current.big}
        </div>
      </div>

      {/* Bottom Beat-Synced Real-Time Linear FFT Ribbon (above lyrics zone) */}
      <div
        style={{
          position: "absolute",
          top: 1225,
          left: 110,
          right: 110,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 40, color: FLAME.goldHot }}>
          {current.sub}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 68 }}>
          {bands.map((val, i) => (
            <div
              key={i}
              style={{
                width: 24,
                height: 10 + val * 58,
                borderRadius: 6,
                background: i % 2 === 0 ? FLAME.crimson : FLAME.gold,
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 18 (98.2s - 115.0s): EXPLOSIVE DROP PART 2 -> VIRAL ENGAGEMENT PROMPT -> RESOLVING OUTRO
 * 98.2-105.6: High-voltage bass shockwaves + "HEY!" impact
 * 105.6-111.5: Viral relatable IG prompt ("Be honest. Who just crossed your mind?")
 * 111.5-115.0: Glowing moth ascending into embers + editorial credit card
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
  const outroIn = secProg(globalSec, 111.5, 112.4, EASE.editorial);
  const mothRiseY = mix(940, 680, secProg(globalSec, 111.5, 114.8, EASE.editorial));

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 46%, rgba(232, 40, 59, ${(0.22 + bass * 0.25).toFixed(3)}) 0%, ${FLAME.obsidian} 74%)`,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* PHASE A (98.2 - 105.4): SYMMETRICAL FFT BLADES + "HEY!" BASS BLAST */}
      {!isPrompt && !isFinalOutro && (
        <>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <RadialFlameEQ cx={540} cy={860} innerRadius={235} maxBarLen={145} globalSec={globalSec} opacity={0.85} />
            <ArtDecoMoth
              x={540}
              y={860}
              scale={1.35 + pulse * 0.16}
              rotationDeg={Math.sin(globalSec * 3.5) * 10}
              globalSec={globalSec}
              flapSpeed={24}
            />
          </svg>

          <div
            style={{
              position: "absolute",
              top: 380,
              textAlign: "center",
              transform: `scale(${(1 + pulse * 0.08).toFixed(4)})`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.24em" }}>
              NO ESCAPING THE PULL
            </div>
            <div style={{ fontFamily: FONTS.display, fontSize: 82, fontWeight: 800, color: FLAME.ivory, marginTop: 6 }}>
              MOTH TO A FLAME
            </div>
          </div>

          {heyPunch > 0.05 && (
            <div
              style={{
                position: "absolute",
                top: 1200,
                padding: "12px 44px",
                borderRadius: 14,
                backgroundColor: FLAME.crimson,
                fontFamily: FONTS.display,
                fontSize: 58,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "0.14em",
                transform: `scale(${(0.85 + heyPunch * 0.3).toFixed(3)})`,
              }}
            >
              HEY!
            </div>
          )}

          {/* Bottom live symmetrical audio bars */}
          <div style={{ position: "absolute", top: 1320, display: "flex", alignItems: "center", gap: 10, height: 80 }}>
            {bands.map((v, i) => (
              <div
                key={i}
                style={{
                  width: 26,
                  height: 12 + v * 68,
                  borderRadius: 6,
                  background: `linear-gradient(180deg, ${FLAME.goldHot}, ${FLAME.crimson})`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* PHASE B (105.4 - 111.5): VIRAL RELATABLE IG ENGAGEMENT PROMPT */}
      {isPrompt && (
        <div
          style={{
            width: 860,
            borderRadius: 36,
            backgroundColor: "rgba(18, 12, 14, 0.94)",
            border: `2px solid ${FLAME.borderHot}`,
            padding: "48px 46px",
            textAlign: "center",
            boxShadow: "0 30px 90px rgba(232, 40, 59, 0.3)",
            opacity: promptIn * promptOut,
            transform: `scale(${(0.92 + 0.08 * promptIn + pulse * 0.025).toFixed(4)})`,
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.22em" }}>
            MIDNIGHT CHECK-IN
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 66, fontWeight: 800, color: FLAME.ivory, marginTop: 18, lineHeight: 1.05 }}>
            Be honest.
          </div>
          <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 72, color: FLAME.goldHot, marginTop: 6, lineHeight: 1.08 }}>
            Who just crossed your mind?
          </div>
          <div style={{ fontFamily: FONTS.ui, fontSize: 28, fontWeight: 600, color: FLAME.muted, marginTop: 22 }}>
            Jujur... siapa yang barusan langsung kebayang?
          </div>

          {/* Interactive Save / Share CTA Pill */}
          <div
            style={{
              marginTop: 38,
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "18px 34px",
              borderRadius: 18,
              backgroundColor: saveTap > 0.3 ? FLAME.crimson : "rgba(255, 255, 255, 0.08)",
              border: `1.5px solid ${saveTap > 0.3 ? FLAME.goldHot : "rgba(255,224,194,0.2)"}`,
              transform: `scale(${(1 + Math.sin(saveTap * Math.PI) * 0.08).toFixed(4)})`,
            }}
          >
            <span style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em" }}>
              {saveTap > 0.3 ? "SAVED TO 2 AM PLAYLIST ✓" : "SAVE IF THIS HITS TOO CLOSE"}
            </span>
          </div>
        </div>
      )}

      {/* PHASE C (111.5 - 115.0): RESOLVING MOTH ASCENSION & CLOSING TITLE */}
      {isFinalOutro && (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" opacity={outroIn}>
          <LivingFlameEmblem x={540} y={1030} scale={0.95} globalSec={globalSec} idPrefix="b18Flame" intensity={0.85} />
          <ArtDecoMoth x={540} y={mothRiseY} scale={1.1} rotationDeg={0} globalSec={globalSec} flapSpeed={12} />
          <text
            x={540}
            y={465}
            textAnchor="middle"
            fontFamily={FONTS.display}
            fontSize={64}
            fontWeight={800}
            fill={FLAME.ivory}
            letterSpacing="0.08em"
          >
            MOTH TO A FLAME
          </text>
          <text
            x={540}
            y={525}
            textAnchor="middle"
            fontFamily={FONTS.serif}
            fontStyle="italic"
            fontSize={44}
            fill={FLAME.goldHot}
          >
            Swedish House Mafia &amp; The Weeknd
          </text>
        </svg>
      )}
    </AbsoluteFill>
  );
};
