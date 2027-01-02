import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { FONTS } from "../fonts";
import { FPS } from "../Root";

const EASE_LUXURY = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * 1. Official Authentic Brand Logo Tile (Brushed Titanium Glass)
 */
export const LuxuryTechLogoTile: React.FC<{
  logo: string;
  label: string;
  sub?: string;
  accent: string;
  enter?: number;
}> = ({ logo, label, sub, accent, enter = 1 }) => (
  <div
    style={{
      padding: "11px 8px 10px 8px",
      borderRadius: 17,
      background: "linear-gradient(155deg, rgba(18, 23, 38, 0.94) 0%, rgba(10, 13, 22, 0.96) 100%)",
      border: `1.5px solid ${accent}55`,
      boxShadow: `0 12px 28px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 7,
      opacity: Math.min(1, enter * 1.4),
      transform: `translateY(${((1 - enter) * 18).toFixed(1)}px) scale(${(0.94 + enter * 0.06).toFixed(4)})`,
    }}
  >
    <div
      style={{
        width: 50,
        height: 50,
        borderRadius: 13,
        background: "rgba(6, 8, 15, 0.85)",
        border: `1px solid ${accent}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 9,
      }}
    >
      <Img
        src={staticFile(`assets/logos/${logo}.svg`)}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: FONTS.display, fontSize: 18, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.1 }}>
        {label}
      </div>
      {sub && (
        <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: "#94A3B8", marginTop: 2, letterSpacing: 0.6 }}>
          {sub}
        </div>
      )}
    </div>
  </div>
);

/**
 * 2. Interconnected Robotics, ESP32-CAM, Ultrasonic Sensor & CPU Ecosystem Diagram
 * Connects physical hardware -> telemetry bus -> web/mobile UI with live animated signal pulses!
 */
export const ConnectedHardwareEcosystem: React.FC<{ sec: number; bass: number }> = ({ sec, bass }) => {
  // Animated pulse traveling left-to-right across the 3 bus links
  const p1 = (sec * 0.9) % 1;
  const p2 = (sec * 0.9 + 0.35) % 1;
  const p3 = (sec * 0.9 + 0.7) % 1;

  // Live sensor oscilloscope wave
  const wavePts: string[] = [];
  for (let i = 0; i <= 26; i++) {
    const x = 10 + (i / 26) * 168;
    const amp = 10 + bass * 8;
    const y = 26 + Math.sin(i * 0.6 - sec * 8) * amp * Math.sin((i / 26) * Math.PI);
    wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <div
      style={{
        width: "100%",
        padding: "18px 20px 16px 20px",
        borderRadius: 24,
        background: "linear-gradient(155deg, rgba(14, 19, 34, 0.95) 0%, rgba(8, 10, 18, 0.98) 100%)",
        border: "1.5px solid rgba(34, 211, 238, 0.45)",
        boxShadow: "0 20px 46px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Top Architecture Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 99,
              backgroundColor: "#10B981",
              boxShadow: "0 0 10px #10B981",
            }}
          />
          <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: "#22D3EE", letterSpacing: 1.8 }}>
            PHYSICAL HARDWARE -&gt; MQTT TELEMETRY -&gt; DIGITAL INTERFACE
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, color: "#E2B96F" }}>LIVE BUS</span>
      </div>

      {/* 4 Interconnected Engineering Nodes with Animated Circuit Bus Traces */}
      <svg width="100%" height={192} viewBox="0 0 880 192" style={{ display: "block" }}>
        <defs>
          <linearGradient id="bus-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E2B96F" />
            <stop offset="35%" stopColor="#22D3EE" />
            <stop offset="70%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>

        {/* Horizontal glowing PCB bus rails connecting all 4 nodes */}
        <line x1={188} y1={86} x2={236} y2={86} stroke="url(#bus-grad)" strokeWidth={3} strokeDasharray="6 4" />
        <line x1={422} y1={86} x2={470} y2={86} stroke="url(#bus-grad)" strokeWidth={3} strokeDasharray="6 4" />
        <line x1={656} y1={86} x2={704} y2={86} stroke="url(#bus-grad)" strokeWidth={3} strokeDasharray="6 4" />
        {/* Secondary lower feedback trace */}
        <path d="M 96 168 L 96 184 L 792 184 L 792 168" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth={2} />

        {/* Live traveling data packets along the traces */}
        <circle cx={188 + p1 * 48} cy={86} r={5} fill="#E2B96F" />
        <circle cx={422 + p2 * 48} cy={86} r={5} fill="#22D3EE" />
        <circle cx={656 + p3 * 48} cy={86} r={5} fill="#10B981" />
        <circle cx={792 - p1 * 696} cy={184} r={4} fill="#818CF8" />

        {/* NODE 1: AUTONOMOUS ROBOTICS CHASSIS & SERVO ARM */}
        <g transform="translate(4, 8)">
          <rect width={184} height={158} rx={16} fill="#0B1020" stroke="#E2B96F" strokeWidth={2} />
          {/* Handcrafted Rover + Ultrasonic Eyes + Servo Arm */}
          <rect x={44} y={54} width={96} height={36} rx={8} fill="#1E293B" stroke="#E2B96F" strokeWidth={2.5} />
          {/* Ultrasonic HC-SR04 eyes */}
          <circle cx={72} cy={72} r={9} fill="#08090D" stroke="#22D3EE" strokeWidth={2.5} />
          <circle cx={112} cy={72} r={9} fill="#08090D" stroke="#22D3EE" strokeWidth={2.5} />
          {/* Articulated Servo Arm */}
          <path d="M 92 54 L 106 32 L 134 26" fill="none" stroke="#E2B96F" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={106} cy={32} r={5} fill="#22D3EE" />
          <path d="M 134 26 L 146 20 M 134 26 L 146 33" stroke="#F8FAFC" strokeWidth={3} strokeLinecap="round" />
          {/* Encoder Wheels */}
          <rect x={36} y={90} width={28} height={14} rx={5} fill="#334155" stroke="#94A3B8" strokeWidth={1.8} />
          <rect x={120} y={90} width={28} height={14} rx={5} fill="#334155" stroke="#94A3B8" strokeWidth={1.8} />
          <text x={92} y={128} textAnchor="middle" fill="#F8FAFC" fontFamily={FONTS.display} fontSize={16} fontWeight={700}>
            ROBOTICS ROVER
          </text>
          <text x={92} y={146} textAnchor="middle" fill="#E2B96F" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
            SERVO · ULTRASONIC
          </text>
        </g>

        {/* NODE 2: ESP32-CAM & ARDUINO MICROCONTROLLER PCB */}
        <g transform="translate(236, 8)">
          <rect width={186} height={158} rx={16} fill="#0B1020" stroke="#22D3EE" strokeWidth={2} />
          {/* Microcontroller PCB + Metallic RF Shield + Pins */}
          {[32, 46, 60, 74, 88].map((py) => (
            <g key={py} stroke="#E2B96F" strokeWidth={2.5}>
              <line x1={38} y1={py} x2={48} y2={py} />
              <line x1={138} y1={py} x2={148} y2={py} />
            </g>
          ))}
          <rect x={48} y={22} width={90} height={80} rx={8} fill="#132238" stroke="#22D3EE" strokeWidth={2.4} />
          <rect x={62} y={32} width={44} height={34} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={1.8} />
          {/* Camera lens */}
          <circle cx={120} cy={78} r={12} fill="#08090D" stroke="#818CF8" strokeWidth={2.4} />
          <circle cx={120} cy={78} r={5} fill="#22D3EE" />
          <text x={93} y={128} textAnchor="middle" fill="#F8FAFC" fontFamily={FONTS.display} fontSize={16} fontWeight={700}>
            ESP32-CAM / MCU
          </text>
          <text x={93} y={146} textAnchor="middle" fill="#22D3EE" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
            ARDUINO · C++ · WiFi
          </text>
        </g>

        {/* NODE 3: COMPUTE CORE & LIVE MQTT TELEMETRY */}
        <g transform="translate(470, 8)">
          <rect width={186} height={158} rx={16} fill="#0B1020" stroke="#818CF8" strokeWidth={2} />
          {/* Live Oscilloscope Signal Window */}
          <rect x={14} y={20} width={158} height={54} rx={8} fill="#060812" stroke="rgba(129,140,248,0.45)" strokeWidth={1.5} />
          <g transform="translate(4, 21)">
            <polyline points={wavePts.join(" ")} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeLinejoin="round" />
          </g>
          {/* Mini CPU badge */}
          <rect x={54} y={82} width={78} height={24} rx={6} fill="#1E1B4B" stroke="#818CF8" strokeWidth={1.8} />
          <text x={93} y={98} textAnchor="middle" fill="#E0E7FF" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
            &lt;/&gt; API
          </text>
          <text x={93} y={128} textAnchor="middle" fill="#F8FAFC" fontFamily={FONTS.display} fontSize={16} fontWeight={700}>
            MQTT &amp; BACKEND
          </text>
          <text x={93} y={146} textAnchor="middle" fill="#A5B4FC" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
            NODE · NEST · POSTGRES
          </text>
        </g>

        {/* NODE 4: WEB / MOBILE CONTROL DASHBOARD */}
        <g transform="translate(704, 8)">
          <rect width={172} height={158} rx={16} fill="#0B1020" stroke="#10B981" strokeWidth={2} />
          {/* Mini UI Dashboard Mockup */}
          <rect x={18} y={20} width={136} height={82} rx={9} fill="#060812" stroke="#10B981" strokeWidth={1.8} />
          <rect x={28} y={32} width={52} height={26} rx={4} fill="rgba(34,211,238,0.22)" />
          <rect x={88} y={32} width={56} height={26} rx={4} fill="rgba(99,102,241,0.26)" />
          <rect x={28} y={66} width={116} height={24} rx={4} fill="rgba(16,185,129,0.22)" />
          <text x={86} y={128} textAnchor="middle" fill="#F8FAFC" fontFamily={FONTS.display} fontSize={16} fontWeight={700}>
            WEB &amp; ANDROID
          </text>
          <text x={86} y={146} textAnchor="middle" fill="#10B981" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
            NEXT.JS · KOTLIN
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * 3. Luxury Exhibition Showcase Card (Strictly proportioned, zero clipping, specular top glass!)
 */
export const LuxuryExhibitionCard: React.FC<{
  category: string;
  title: string;
  desc: string;
  image: string;
  tags: string[];
  accent: string;
  compact?: boolean;
}> = ({ category, title, desc, image, tags, accent, compact = false }) => (
  <div
    style={{
      width: "100%",
      borderRadius: compact ? 18 : 22,
      overflow: "hidden",
      background: "linear-gradient(155deg, rgba(16, 21, 36, 0.96) 0%, rgba(8, 10, 18, 0.98) 100%)",
      border: `1.8px solid ${accent}77`,
      boxShadow: `0 18px 40px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.10)`,
    }}
  >
    <div style={{ position: "relative", height: compact ? 162 : 244, overflow: "hidden", borderBottom: `1.8px solid ${accent}44` }}>
      <Img
        src={staticFile(`assets/${image}`)}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(6,7,11,0.08) 0%, rgba(6,7,11,0.68) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 12,
          padding: "4px 11px",
          borderRadius: 7,
          background: "rgba(6, 7, 11, 0.88)",
          border: `1.2px solid ${accent}`,
          fontFamily: FONTS.mono,
          fontSize: compact ? 11 : 13,
          fontWeight: 700,
          letterSpacing: 1.4,
          color: accent,
        }}
      >
        {category}
      </div>
    </div>
    <div style={{ padding: compact ? "12px 14px 14px 14px" : "15px 18px 17px 18px" }}>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: compact ? 23 : 29,
          fontWeight: 700,
          color: "#F8FAFC",
          lineHeight: 1.1,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 5,
          fontFamily: FONTS.sans,
          fontSize: compact ? 14 : 17,
          fontWeight: 500,
          color: "#94A3B8",
          lineHeight: 1.32,
        }}
      >
        {desc}
      </div>
      <div style={{ marginTop: compact ? 8 : 11, display: "flex", flexWrap: "wrap", gap: 6 }}>
        {tags.map((t) => (
          <span
            key={t}
            style={{
              padding: compact ? "3px 8px" : "4px 10px",
              borderRadius: 6,
              background: `${accent}18`,
              border: `1px solid ${accent}4D`,
              fontFamily: FONTS.mono,
              fontSize: compact ? 11.5 : 13.5,
              fontWeight: 700,
              color: "#E2E8F0",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/**
 * 4. BESPOKE CUSTOM LUXURY CLOSING BUMPER (5.50s: 30.50s -> 36.00s)
 * Crafted exclusively for Muhammad Rayhan Ramadhan (R. rayhan.) — Zero Jedag-Jedug, Pure Agency Cinema!
 */
export const LuxuryCustomClosingBumper: React.FC<{
  localSec: number;
  localFrame: number;
  lockAtSec?: number;
  totalSec?: number;
}> = ({ localSec, localFrame, lockAtSec = 1.92, totalSec = 5.5 }) => {
  const bgFade = interpolate(localSec, [0.0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Platinum-cyan horizon laser draws symmetrically from center
  const beamW = interpolate(localSec, [0.3, Math.max(1.1, lockAtSec - 0.5)], [0, 860], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_LUXURY,
  });
  const beamOp = interpolate(localSec, [0.3, 0.75, 2.2, 3.0], [0, 0.9, 0.45, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Emblem SVG stroke draw-on -> solid titanium lock synced 1:1 with lockAtSec!
  const strokeDraw = interpolate(localSec, [0.45, Math.max(1.2, lockAtSec - 0.05)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_LUXURY,
  });
  const emblemLock = spring({
    frame: Math.max(0, localFrame - Math.round(lockAtSec * FPS)),
    fps: FPS,
    config: { damping: 24, stiffness: 165, mass: 0.95 },
  });
  const sheenX = interpolate(localSec, [lockAtSec, lockAtSec + 1.0], [-180, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_LUXURY,
  });
  const textEnter = interpolate(localSec, [lockAtSec + 0.1, lockAtSec + 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_LUXURY,
  });
  const pillEnter = interpolate(localSec, [lockAtSec + 0.75, lockAtSec + 1.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_LUXURY,
  });
  const footerEnter = interpolate(localSec, [lockAtSec + 1.2, lockAtSec + 1.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_LUXURY,
  });
  const endDip = interpolate(localSec, [totalSec - 0.42, totalSec - 0.04], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#05060A",
        opacity: bgFade,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "280px 76px",
        zIndex: 80,
      }}
    >
      {/* Subtle Luxury Ambient Champagne-Indigo Radial Aura */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(99, 102, 241, 0.20) 0%, rgba(34, 211, 238, 0.08) 32%, rgba(5, 6, 10, 0.98) 72%)",
          opacity: endDip,
        }}
      />

      {/* Precision Rotating Geometric Rings behind Emblem */}
      <svg
        width={680}
        height={680}
        viewBox="0 0 680 680"
        style={{
          position: "absolute",
          opacity: 0.34 * emblemLock * endDip,
          transform: `rotate(${(localSec * 10).toFixed(2)}deg)`,
        }}
      >
        <circle cx={340} cy={340} r={300} fill="none" stroke="#E2B96F" strokeWidth={1.2} strokeDasharray="18 22" />
        <circle cx={340} cy={340} r={245} fill="none" stroke="#22D3EE" strokeWidth={1.4} strokeDasharray="36 18" />
        <circle cx={340} cy={340} r={190} fill="none" stroke="#6366F1" strokeWidth={1.2} strokeDasharray="8 14" />
      </svg>

      {/* Center Content Container (Fades smoothly at very end 5.12 -> 5.50s) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: endDip,
        }}
      >
        {/* Geometric Vector Draw-On Monogram Box "R." with Specular Metallic Sheen */}
        <div
          style={{
            position: "relative",
            width: 176,
            height: 176,
            borderRadius: 42,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              emblemLock > 0.1
                ? `linear-gradient(145deg, rgba(99, 102, 241, ${(0.88 * emblemLock).toFixed(2)}) 0%, rgba(30, 27, 75, ${(0.95 * emblemLock).toFixed(2)}) 100%)`
                : "rgba(10, 13, 24, 0.7)",
            boxShadow:
              emblemLock > 0.1
                ? `0 24px 64px rgba(99, 102, 241, ${(0.45 * emblemLock).toFixed(2)}), 0 0 36px rgba(34, 211, 238, ${(0.28 * emblemLock).toFixed(2)})`
                : undefined,
            transform: `scale(${(0.92 + emblemLock * 0.08).toFixed(4)})`,
          }}
        >
          {/* SVG Animated Border Stroke Draw-On */}
          <svg width={176} height={176} viewBox="0 0 176 176" style={{ position: "absolute", inset: 0 }}>
            <defs>
              <linearGradient id="bumper-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E2B96F" />
                <stop offset="50%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#818CF8" />
              </linearGradient>
            </defs>
            <rect
              x={4}
              y={4}
              width={168}
              height={168}
              rx={38}
              fill="none"
              stroke="url(#bumper-stroke)"
              strokeWidth={4}
              strokeDasharray={620}
              strokeDashoffset={(strokeDraw * 620).toFixed(1)}
            />
          </svg>

          {/* Monogram Lettering */}
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 94,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: -2,
              opacity: interpolate(localSec, [0.95, 1.85], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            R<span style={{ color: "#22D3EE" }}>.</span>
          </div>

          {/* Diagonal Metallic Specular Light-Sweep */}
          <div
            style={{
              position: "absolute",
              top: -40,
              bottom: -40,
              width: 72,
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
              transform: `translateX(${sheenX.toFixed(1)}px) rotate(22deg)`,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Luminous Horizontal Laser Divider */}
        <div
          style={{
            marginTop: 34,
            width: beamW,
            height: 2,
            opacity: beamOp,
            background: "linear-gradient(90deg, transparent 0%, #E2B96F 25%, #22D3EE 50%, #6366F1 75%, transparent 100%)",
            boxShadow: "0 0 18px rgba(34, 211, 238, 0.65)",
          }}
        />

        {/* Brand Wordmark & Full Name */}
        <div
          style={{
            marginTop: 30,
            opacity: textEnter,
            transform: `translateY(${((1 - textEnter) * 20).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 56,
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: -0.8,
              lineHeight: 1.0,
            }}
          >
            rayhan<span style={{ color: "#22D3EE" }}>.</span>
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONTS.display,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: 1.2,
              background: "linear-gradient(90deg, #F8FAFC 0%, #E2B96F 52%, #22D3EE 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            MUHAMMAD RAYHAN RAMADHAN
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 3.4,
              color: "#94A3B8",
            }}
          >
            FULL STACK · IoT · ROBOTIKA
          </div>
        </div>

        {/* Luxury Live Domain Pill */}
        <div
          style={{
            marginTop: 38,
            opacity: pillEnter,
            transform: `translateY(${((1 - pillEnter) * 18).toFixed(1)}px)`,
            padding: "18px 40px",
            borderRadius: 999,
            background: "linear-gradient(135deg, rgba(16, 22, 42, 0.96) 0%, rgba(10, 14, 28, 0.98) 100%)",
            border: "2px solid #E2B96F",
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.75), 0 0 28px rgba(226, 185, 111, 0.22)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: 1.2,
            }}
          >
            www.rayhanramadan.my.id/id
          </span>
        </div>

        {/* Verified Official Credentials Footer */}
        <div
          style={{
            marginTop: 30,
            opacity: footerEnter,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("assets/logos/github.svg")} style={{ width: 24, height: 24, objectFit: "contain" }} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: "#E2E8F0" }}>
              @KingVolveyRAY · LinkedIn · rayhanramadan402@gmail.com
            </span>
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#94A3B8", letterSpacing: 2.2 }}>
            UIN SYARIF HIDAYATULLAH JAKARTA · JAKARTA, INDONESIA
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
