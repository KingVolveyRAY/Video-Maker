import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS } from "../fonts";
import { EASE, FLAME, getAudioAt, mix, secProg, seeded } from "../utils/motion";
import { ArtDecoMoth, LivingFlameEmblem, PhoneStageCard } from "./FlameVisuals";
import { BeatProps } from "./BeatsAct1";

/**
 * BEAT 07 (23.7s - 27.7s): FACE ID VAULT UNLOCK -> HIDDEN ALBUM (47)
 * Scanning laser sweeps FaceID reticle -> snaps UNLOCKED -> padlock shackle pops open!
 */
export const Beat07FaceIdVault: React.FC<BeatProps> = ({ globalSec }) => {
  const scanP = secProg(globalSec, 23.9, 25.8, EASE.smooth);
  const unlockP = secProg(globalSec, 25.85, 26.55, EASE.punch);
  const isUnlocked = globalSec >= 25.85;
  const laserY = mix(-68, 68, (scanP * 2) % 1);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 46%, rgba(232, 40, 59, ${(0.14 + unlockP * 0.25).toFixed(3)}) 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 370,
      }}
    >
      <PhoneStageCard
        timeLabel="02:51"
        statusTag={isUnlocked ? "VAULT UNLOCKED" : "FACE ID SCAN"}
        accentColor={isUnlocked ? FLAME.crimson : FLAME.gold}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 14 }}>
          {/* FaceID / Padlock Animated Reticle */}
          <svg width={240} height={240} viewBox="-120 -120 240 240">
            {/* Corner Brackets */}
            <path d="M -84 -44 L -84 -84 L -44 -84" fill="none" stroke={isUnlocked ? FLAME.crimson : FLAME.gold} strokeWidth={6} strokeLinecap="round" />
            <path d="M 44 -84 L 84 -84 L 84 -44" fill="none" stroke={isUnlocked ? FLAME.crimson : FLAME.gold} strokeWidth={6} strokeLinecap="round" />
            <path d="M -84 44 L -84 84 L -44 84" fill="none" stroke={isUnlocked ? FLAME.crimson : FLAME.gold} strokeWidth={6} strokeLinecap="round" />
            <path d="M 44 84 L 84 84 L 84 44" fill="none" stroke={isUnlocked ? FLAME.crimson : FLAME.gold} strokeWidth={6} strokeLinecap="round" />

            {/* Padlock Shackle physically popping open */}
            <g transform={`translate(0, ${(-unlockP * 14).toFixed(1)}) rotate(${(-unlockP * 32).toFixed(1)}, 24, -18)`}>
              <path
                d="M -28 -14 L -28 -36 C -28 -54 28 -54 28 -36 L 28 -14"
                fill="none"
                stroke={isUnlocked ? FLAME.goldHot : FLAME.ivory}
                strokeWidth={9}
                strokeLinecap="round"
              />
            </g>
            {/* Padlock Body */}
            <rect
              x={-44}
              y={-14}
              width={88}
              height={72}
              rx={16}
              fill={isUnlocked ? FLAME.crimson : FLAME.surfaceLight}
              stroke={FLAME.goldHot}
              strokeWidth={4}
            />
            <circle cx={0} cy={18} r={9} fill={FLAME.obsidian} />
            <rect x={-3.5} y={22} width={7} height={18} rx={3} fill={FLAME.obsidian} />

            {/* Active Laser Scan Line before unlock */}
            {!isUnlocked && (
              <line
                x1={-76}
                y1={laserY}
                x2={76}
                y2={laserY}
                stroke={FLAME.goldHot}
                strokeWidth={4}
                opacity={0.9}
              />
            )}
          </svg>

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 48,
              fontWeight: 800,
              color: FLAME.ivory,
              marginTop: 18,
            }}
          >
            Hidden Album
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: isUnlocked ? FLAME.crimson : FLAME.gold,
              marginTop: 8,
              letterSpacing: "0.08em",
            }}
          >
            {isUnlocked ? "ACCESS GRANTED • 47 SECRET PHOTOS" : "VERIFYING IDENTITY..."}
          </div>

          {/* Blurred preview strip sharpening as vault opens */}
          <div style={{ display: "flex", gap: 14, marginTop: 34, width: "100%" }}>
            {[0, 1, 2, 3].map((tile) => (
              <div
                key={tile}
                style={{
                  flex: 1,
                  height: 112,
                  borderRadius: 16,
                  background: `linear-gradient(135deg, ${tile % 2 === 0 ? FLAME.crimsonDeep : "#2E151B"}, #140D10)`,
                  border: `1.5px solid ${isUnlocked ? FLAME.borderHot : "rgba(255,255,255,0.08)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: FLAME.goldHot,
                  opacity: 0.35 + unlockP * 0.65,
                  transform: `scale(${(0.92 + unlockP * 0.08).toFixed(3)})`,
                }}
              >
                IMG_{44 + tile}
              </div>
            ))}
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};

/**
 * BEAT 08 (27.7s - 31.6s): SWIPING SECRET POLAROIDS
 * 4 stylized dark-ember Polaroid memory cards physically swipe off the deck one every ~0.95s!
 */
export const Beat08SecretPolaroids: React.FC<BeatProps> = ({ globalSec }) => {
  const cards = [
    { id: "01", date: "OCT 14 • 01:12 AM", caption: "Midnight drive, windows down.", tint: "#3A1018", swipeStart: 28.0 },
    { id: "02", date: "NOV 02 • 02:34 AM", caption: "Rooftop rain, your jacket.", tint: "#4A1812", swipeStart: 29.0 },
    { id: "03", date: "DEC 19 • 03:05 AM", caption: "Still saved in Favorites.", tint: "#2F1120", swipeStart: 30.0 },
    { id: "04", date: "TONIGHT • HIDDEN", caption: "Never deleted. Never will.", tint: "#56121F", swipeStart: 999 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, #230F14 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 348,
      }}
    >
      <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 700, color: FLAME.gold, letterSpacing: "0.18em", marginBottom: 42 }}>
        HIDDEN GALLERY • SWIPING MEMORIES
      </div>

      <div style={{ position: "relative", width: 680, height: 760 }}>
        {[...cards].reverse().map((card, revIdx) => {
          const idx = cards.length - 1 - revIdx;
          const swipeP =
            card.swipeStart < 900 ? secProg(globalSec, card.swipeStart, card.swipeStart + 0.72, EASE.inOutExpo) : 0;
          const dir = idx % 2 === 0 ? -1 : 1;
          const tx = dir * swipeP * 860;
          const rot = (idx - 1.5) * 3.5 + dir * swipeP * 26;
          const op = 1 - swipeP * 0.9;

          return (
            <div
              key={card.id}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 28,
                backgroundColor: FLAME.daylightCard,
                padding: "28px 28px 42px",
                boxShadow: "0 28px 70px rgba(0, 0, 0, 0.78)",
                transform: `translateX(${tx.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`,
                opacity: op,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Stylised Midnight Flame Memory Frame */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 18,
                  background: `linear-gradient(155deg, ${card.tint} 0%, ${FLAME.obsidian} 100%)`,
                  border: "1px solid rgba(255, 176, 56, 0.25)",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: 28,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, color: FLAME.goldHot }}>
                    #{card.id} / 47
                  </span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: FLAME.crimson }}>
                    ● PRIVATE
                  </span>
                </div>

                {/* Evocative Flame/Moth Abstract Emblem inside each Polaroid */}
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <svg width={320} height={320} viewBox="-160 -160 320 320">
                    <circle cx={0} cy={0} r={115} fill="none" stroke={FLAME.gold} strokeWidth={2} strokeDasharray="8 10" opacity={0.5} />
                    <circle cx={0} cy={0} r={75} fill={FLAME.crimson} opacity={0.22} />
                    <ArtDecoMoth
                      x={0}
                      y={0}
                      scale={0.95}
                      rotationDeg={idx * 15 - 18}
                      globalSec={globalSec}
                      flapSpeed={12}
                    />
                  </svg>
                </div>

                <div style={{ fontFamily: FONTS.mono, fontSize: 21, fontWeight: 700, color: FLAME.gold }}>
                  {card.date}
                </div>
              </div>

              {/* Handwritten-style Serif Polaroid Footnote */}
              <div
                style={{
                  marginTop: 26,
                  fontFamily: FONTS.serif,
                  fontStyle: "italic",
                  fontSize: 44,
                  color: FLAME.daylightInk,
                  textAlign: "center",
                }}
              >
                {card.caption}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 09 (31.6s - 35.6s): 02:58 AM RAIN WINDOW
 * Raindrops streaming down obsidian glass + warm crimson-amber street bokeh + midnight heart fracture.
 */
export const Beat09RainWindow: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const pulse = 0.92 + bass * 0.16;

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="b09Glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09070B" />
            <stop offset="52%" stopColor="#1A0F15" />
            <stop offset="100%" stopColor="#070607" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#b09Glass)" />

        {/* Blurred Crimson & Amber Midnight Taillight Bokeh */}
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = 120 + seeded(i * 19 + 1) * 840;
          const cy = 420 + seeded(i * 19 + 2) * 820;
          const r = (36 + seeded(i * 19 + 3) * 78) * pulse;
          const color = i % 2 === 0 ? FLAME.crimson : FLAME.gold;
          return <circle key={i} cx={cx} cy={cy} r={r} fill={color} opacity={0.14} />;
        })}

        {/* Fast Falling Diagonal Rain Streaks */}
        {Array.from({ length: 42 }).map((_, i) => {
          const x0 = seeded(i * 31 + 1) * 1160 - 40;
          const speed = 520 + seeded(i * 31 + 2) * 420;
          const phase = seeded(i * 31 + 3) * 2000;
          const y = ((globalSec * speed + phase) % 2100) - 100;
          const len = 44 + seeded(i * 31 + 4) * 70;
          return (
            <line
              key={i}
              x1={x0}
              y1={y}
              x2={x0 - len * 0.16}
              y2={y + len}
              stroke={FLAME.ivory}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.28 + seeded(i * 31 + 5) * 0.35}
            />
          );
        })}

        {/* Glass Window Editorial Time Overlay */}
        <g transform="translate(540, 680)">
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fontFamily={FONTS.mono}
            fontSize={132}
            fontWeight={700}
            fill={FLAME.ivory}
            opacity={0.94}
          >
            02:58
          </text>
          <text
            x={0}
            y={68}
            textAnchor="middle"
            fontFamily={FONTS.mono}
            fontSize={24}
            fontWeight={700}
            fill={FLAME.gold}
            letterSpacing="0.22em"
          >
            RAIN ON THE WINDOW • STILL AWAKE
          </text>
          <text
            x={0}
            y={152}
            textAnchor="middle"
            fontFamily={FONTS.serif}
            fontStyle="italic"
            fontSize={56}
            fill={FLAME.goldHot}
          >
            &ldquo;I&apos;m fine, just tired.&rdquo;
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * BEAT 10 (35.6s - 39.6s): LIVE TYPING & BACKSPACING UNSENT DRAFT
 * Hyper-relatable interactive DM input: types "I still miss you so much..." -> hesitates -> backspaces every letter!
 */
export const Beat10UnsentDraft: React.FC<BeatProps> = ({ globalSec }) => {
  const fullText = "I still miss you so much...";
  let visibleChars = 0;

  if (globalSec < 37.45) {
    // Typing forward: 35.75s -> 37.40s
    const p = secProg(globalSec, 35.75, 37.4, EASE.smooth);
    visibleChars = Math.round(p * fullText.length);
  } else if (globalSec < 37.95) {
    // Painful pause hesitation
    visibleChars = fullText.length;
  } else {
    // Furiously backspacing: 37.95s -> 39.15s
    const p = secProg(globalSec, 37.95, 39.15, EASE.inOutExpo);
    visibleChars = Math.max(0, Math.round((1 - p) * fullText.length));
  }

  const typed = fullText.slice(0, visibleChars);
  const caretOn = Math.floor(globalSec * 4) % 2 === 0;
  const unsentToast = secProg(globalSec, 39.05, 39.4, EASE.snappy);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, #1E0F14 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 375,
      }}
    >
      <PhoneStageCard timeLabel="02:59" statusTag="DIRECT MESSAGE" accentColor={FLAME.crimson}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Previous ghosted thread */}
          <div style={{ textAlign: "center", fontFamily: FONTS.mono, fontSize: 18, color: FLAME.muted }}>
            TODAY 00:42
          </div>
          <div
            style={{
              alignSelf: "flex-start",
              padding: "18px 24px",
              borderRadius: "22px 22px 22px 6px",
              backgroundColor: FLAME.surfaceLight,
              fontFamily: FONTS.ui,
              fontSize: 26,
              color: FLAME.ivory,
            }}
          >
            Hey, why were you crying earlier?
          </div>
          <div
            style={{
              alignSelf: "flex-end",
              padding: "18px 24px",
              borderRadius: "22px 22px 6px 22px",
              backgroundColor: "rgba(232, 40, 59, 0.25)",
              border: `1px solid ${FLAME.borderHot}`,
              fontFamily: FONTS.ui,
              fontSize: 26,
              color: FLAME.ivory,
            }}
          >
            Nothing, just a long day.
          </div>
          <div style={{ alignSelf: "flex-end", fontFamily: FONTS.mono, fontSize: 17, color: FLAME.muted, marginTop: -12 }}>
            Seen 2h ago
          </div>

          {/* LIVE INTERACTIVE TYPING & BACKSPACING COMPOSER */}
          <div
            style={{
              marginTop: 28,
              padding: "24px 28px",
              borderRadius: 24,
              backgroundColor: "#0A0709",
              border: `2px solid ${visibleChars > 0 ? FLAME.gold : FLAME.borderHot}`,
              minHeight: 112,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: FONTS.ui, fontSize: 31, fontWeight: 600, color: FLAME.ivory }}>
              {typed.length > 0 ? (
                <>
                  {typed}
                  <span style={{ color: FLAME.gold, opacity: caretOn ? 1 : 0 }}>|</span>
                </>
              ) : (
                <span style={{ color: "rgba(180, 166, 160, 0.45)" }}>Message...</span>
              )}
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: visibleChars > 0 ? FLAME.crimson : "rgba(255,255,255,0.08)",
                fontFamily: FONTS.display,
                fontSize: 20,
                fontWeight: 800,
                color: visibleChars > 0 ? "#FFFFFF" : FLAME.muted,
              }}
            >
              SEND
            </div>
          </div>

          {/* Unsent Red Flash Status */}
          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              color: FLAME.crimson,
              letterSpacing: "0.1em",
              opacity: unsentToast,
              transform: `translateY(${((1 - unsentToast) * 12).toFixed(1)}px)`,
            }}
          >
            ✕ DRAFT DELETED • NEVER SENT
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};

/**
 * BEAT 11 (39.6s - 47.6s): DUAL ECG HEARTBEAT MONITOR + COMPASS LOCK
 * Top: With Him (68 BPM calm green) vs Bottom: With Me (142 BPM real-time bass-spiking crimson) -> Compass locks on FLAME!
 */
export const Beat11HeartbeatECG: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const bpmVal = Math.round(mix(98, 142, secProg(globalSec, 40.0, 44.5, EASE.editorial)) + bass * 8);
  const compassIn = secProg(globalSec, 43.8, 44.8, EASE.snappy);
  // Needle swings dynamically away from "SAFE" (-115deg) and locks onto "FLAME" (+42deg)
  const needleDeg = mix(-125, 42, secProg(globalSec, 44.2, 46.8, EASE.punch)) + Math.sin(globalSec * 22) * (1.8 + bass * 4);

  const buildEcgPath = (yMid: number, freq: number, amp: number, speed: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 740; x += 12) {
      const phase = ((x / 160) * freq - globalSec * speed) % 1;
      const p = phase < 0 ? phase + 1 : phase;
      let spike = 0;
      if (p > 0.44 && p < 0.49) spike = -amp * 0.3;
      else if (p >= 0.49 && p < 0.54) spike = amp;
      else if (p >= 0.54 && p < 0.59) spike = -amp * 0.45;
      else if (p >= 0.64 && p < 0.72) spike = amp * 0.22;
      pts.push(`${x === 0 ? "M" : "L"} ${x} ${(yMid - spike).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const calmPath = buildEcgPath(65, 1.0, 34, 1.1);
  const firePath = buildEcgPath(85, 2.2, 54 + bass * 30, 2.4);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, rgba(232, 40, 59, ${(0.18 + bass * 0.2).toFixed(3)}) 0%, ${FLAME.obsidian} 74%)`,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 365,
      }}
    >
      <PhoneStageCard timeLabel="03:02" statusTag="HEART TELEMETRY" accentColor={FLAME.crimson}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Channel 1: WITH HIM (68 BPM) */}
          <div style={{ padding: "18px 22px", borderRadius: 20, backgroundColor: "rgba(13, 36, 24, 0.55)", border: "1px solid rgba(34, 197, 94, 0.28)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: "#86EFAC" }}>
                WITH HIM • SAFE &amp; CALM
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 28, fontWeight: 700, color: FLAME.greenFlag }}>
                68 BPM
              </span>
            </div>
            <svg width={740} height={115} viewBox="0 0 740 115">
              <path d={calmPath} fill="none" stroke={FLAME.greenFlag} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Channel 2: WITH ME (142 BPM BURNING) */}
          <div style={{ padding: "18px 22px", borderRadius: 20, backgroundColor: "rgba(142, 16, 34, 0.24)", border: `1.5px solid ${FLAME.borderHot}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: FLAME.gold }}>
                WITH ME • MOTH TO A FLAME
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 34, fontWeight: 700, color: FLAME.crimson }}>
                {bpmVal} BPM
              </span>
            </div>
            <svg width={740} height={145} viewBox="0 0 740 145">
              <path d={firePath} fill="none" stroke={FLAME.crimson} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
              <path d={firePath} fill="none" stroke={FLAME.goldHot} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
            </svg>
          </div>

          {/* Compass Target Lock Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 26px",
              borderRadius: 20,
              backgroundColor: "#0C0809",
              border: `1.5px solid ${FLAME.gold}`,
              opacity: 0.35 + compassIn * 0.65,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: FLAME.muted }}>HEART COMPASS LOCK</div>
              <div style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 800, color: FLAME.goldHot, marginTop: 2 }}>
                LOCKED ON: FLAME
              </div>
            </div>
            <svg width={104} height={104} viewBox="-52 -52 104 104">
              <circle cx={0} cy={0} r={44} fill="none" stroke="rgba(255,224,194,0.28)" strokeWidth={2.5} />
              <g transform={`rotate(${needleDeg.toFixed(1)})`}>
                <polygon points="0,-38 9,4 -9,4" fill={FLAME.crimson} />
                <polygon points="0,38 7,-2 -7,-2" fill={FLAME.muted} />
              </g>
              <circle cx={0} cy={0} r={6} fill={FLAME.goldHot} />
            </svg>
          </div>
        </div>
      </PhoneStageCard>
    </AbsoluteFill>
  );
};

/**
 * BEAT 12 (47.6s - 52.8s): MOTH TO A FLAME IGNITION
 * Monumental LivingFlameEmblem blazing center stage as the ArtDecoMoth spirals inward into the glow!
 */
export const Beat12FlameIgnition: React.FC<BeatProps> = ({ globalSec }) => {
  const { bass } = getAudioAt(globalSec);
  const p = secProg(globalSec, 47.6, 52.4, EASE.editorial);
  const orbitR = mix(340, 125, p);
  const orbitAngle = globalSec * 2.1;
  const mx = 540 + Math.cos(orbitAngle) * orbitR;
  const my = 860 + Math.sin(orbitAngle) * (orbitR * 0.56);
  const mothRot = (orbitAngle * 180) / Math.PI + 90;

  return (
    <AbsoluteFill style={{ backgroundColor: FLAME.obsidian }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Giant subtle editorial serif watermark */}
        <text
          x={540}
          y={570}
          textAnchor="middle"
          fontFamily={FONTS.display}
          fontSize={106}
          fontWeight={800}
          fill={FLAME.ivory}
          opacity={0.09 + bass * 0.06}
        >
          MOTH TO A
        </text>
        <text
          x={540}
          y={1195}
          textAnchor="middle"
          fontFamily={FONTS.serif}
          fontStyle="italic"
          fontSize={165}
          fill={FLAME.crimson}
          opacity={0.14 + bass * 0.08}
        >
          Flame
        </text>

        {/* Orbital dotted pull ring */}
        <ellipse
          cx={540}
          cy={860}
          rx={orbitR}
          ry={orbitR * 0.56}
          fill="none"
          stroke={FLAME.gold}
          strokeWidth={2}
          strokeDasharray="10 14"
          opacity={0.42}
        />

        {/* Central audio-reactive flame */}
        <LivingFlameEmblem x={540} y={880} scale={1.38} globalSec={globalSec} idPrefix="b12Flame" intensity={1.2} />

        {/* Spiraling editorial moth drawn into the fire */}
        <ArtDecoMoth x={mx} y={my} scale={0.95} rotationDeg={mothRot} globalSec={globalSec} flapSpeed={20} />
      </svg>
    </AbsoluteFill>
  );
};
