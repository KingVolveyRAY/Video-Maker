import React from "react";
import { Img, staticFile } from "remotion";
import { FONTS } from "../fonts";

/**
 * 1. Hanging Cyberpunk Neon Marquee Sign
 * Flashes 3x synced 1:1 to mech_switch SFX ("Welcome To / RAYHAN.DEV" -> post-drop "System Online / 12 PROJECTS")
 */
export const HangingCyberMarquee: React.FC<{
  topLine: string;
  mainLine: string;
  flashIntensity: number;
  swayDeg: number;
}> = ({ topLine, mainLine, flashIntensity, swayDeg }) => {
  const glow = Math.max(0, Math.min(1, flashIntensity));
  const lit = glow > 0.35;
  return (
    <div
      style={{
        position: "relative",
        width: 470,
        height: 204,
        transformOrigin: "50% 0%",
        transform: `rotate(${(-4.8 + swayDeg).toFixed(2)}deg)`,
        filter: lit
          ? `drop-shadow(0 0 ${(22 + glow * 42).toFixed(1)}px rgba(34, 211, 238, ${(0.55 + glow * 0.45).toFixed(2)}))`
          : "drop-shadow(0 18px 32px rgba(0, 0, 0, 0.72))",
      }}
    >
      {/* Suspension rods */}
      <div
        style={{
          position: "absolute",
          left: 74,
          top: -92,
          width: 6,
          height: 106,
          background: "linear-gradient(180deg, #334155, #22D3EE, #1E293B)",
          borderRadius: 4,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 74,
          top: -92,
          width: 6,
          height: 106,
          background: "linear-gradient(180deg, #334155, #6366F1, #1E293B)",
          borderRadius: 4,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 24,
          background: lit
            ? "linear-gradient(135deg, #ECFEFF 0%, #CFFAFE 100%)"
            : "linear-gradient(145deg, rgba(15, 22, 42, 0.96) 0%, rgba(8, 10, 20, 0.98) 100%)",
          border: `5px solid ${lit ? "#FFFFFF" : "#22D3EE"}`,
          boxShadow: lit ? "0 0 40px rgba(34,211,238,0.85)" : "inset 0 0 0 4px rgba(99,102,241,0.28)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px 24px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 12,
            borderRadius: 14,
            border: `2px dashed ${lit ? "rgba(8,145,178,0.45)" : "rgba(34,211,238,0.38)"}`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 3,
            color: lit ? "#0E7490" : "#22D3EE",
            marginBottom: 6,
          }}
        >
          // {topLine}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: 1,
            color: lit ? "#08090D" : "#F8FAFC",
            lineHeight: 0.96,
          }}
        >
          {mainLine}
        </div>
      </div>
    </div>
  );
};

/**
 * 2. 3D Angled Dual-Arrow Holographic Code Signpost
 * Top arrow: "FULL STACK · IoT" | Bottom arrow: 1:1 mechanical URL typing "rayhanramadan.my.id/id"
 */
export const CyberCodeSignpost: React.FC<{
  urlCharsVisible: number;
  showCaret?: boolean;
  caretOpacity?: number;
}> = ({ urlCharsVisible, showCaret = false, caretOpacity = 1 }) => {
  const fullUrl = "rayhanramadan.my.id/id";
  const visible = fullUrl.slice(0, Math.max(0, Math.min(fullUrl.length, Math.round(urlCharsVisible))));

  return (
    <div
      style={{
        position: "relative",
        width: 520,
        height: 365,
        filter: "drop-shadow(0 18px 30px rgba(0, 0, 0, 0.78))",
      }}
    >
      {/* Metallic cyber pole */}
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 34,
          width: 36,
          height: 490,
          borderRadius: 10,
          background: "linear-gradient(90deg, #1E293B 0%, #94A3B8 35%, #475569 70%, #0F172A 100%)",
          border: "2px solid #22D3EE",
        }}
      />

      {/* Top Arrow pointing Left: FULL STACK · IoT · ROBOTIKA */}
      <div style={{ position: "absolute", left: 10, top: 56, width: 490, height: 90, transform: "rotate(-5.5deg)" }}>
        <svg width={490} height={90} viewBox="0 0 490 90">
          <defs>
            <linearGradient id="dev-sign-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#08090D" />
            </linearGradient>
          </defs>
          <polygon
            points="48,6 480,6 480,84 48,84 10,45"
            fill="url(#dev-sign-top)"
            stroke="#818CF8"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          <text
            x={262}
            y={56}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={FONTS.display}
            fontSize={32}
            fontWeight={700}
            letterSpacing={1.8}
          >
            FULL STACK · IoT · ROBOTIKA
          </text>
        </svg>
      </div>

      {/* Bottom Arrow pointing Right: 1:1 Left-Anchored Mechanical URL Typing */}
      <div style={{ position: "absolute", left: 16, top: 174, width: 495, height: 94, transform: "rotate(5.8deg)" }}>
        <svg width={495} height={94} viewBox="0 0 495 94">
          <defs>
            <linearGradient id="dev-sign-bot" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#082F49" />
              <stop offset="100%" stopColor="#0B1120" />
            </linearGradient>
          </defs>
          <polygon
            points="10,7 446,7 486,47 446,87 10,87"
            fill="url(#dev-sign-bot)"
            stroke="#22D3EE"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          <text
            x={30}
            y={57}
            textAnchor="start"
            fill="#22D3EE"
            fontFamily={FONTS.mono}
            fontSize={26}
            fontWeight={700}
            letterSpacing={0.4}
          >
            {visible}
            {showCaret && (
              <tspan fill="#FFFFFF" opacity={caretOpacity}>
                |
              </tspan>
            )}
          </text>
        </svg>
      </div>
    </div>
  );
};

/**
 * 3. Spinning Cyber Circuit Starburst + 3 Sequential Popping Tech Exclamation Marks (!!! locked 1:1 to pop SFX!)
 */
export const CyberRadarStarburst: React.FC<{
  spinDeg: number;
  bangPops: [number, number, number];
}> = ({ spinDeg, bangPops }) => {
  const rays = 14;
  const pts: string[] = [];
  for (let i = 0; i < rays * 2; i++) {
    const r = i % 2 === 0 ? 275 : 118;
    const ang = (i * Math.PI) / rays;
    pts.push(`${(295 + Math.cos(ang) * r).toFixed(1)},${(295 + Math.sin(ang) * r).toFixed(1)}`);
  }

  const bangs = [
    { x: 58, y: 120, rot: -22, sc: 0.92, col: "#6366F1" },
    { x: 124, y: 98, rot: -5, sc: 1.08, col: "#22D3EE" },
    { x: 186, y: 122, rot: 14, sc: 0.88, col: "#F59E0B" },
  ];

  return (
    <div style={{ position: "relative", width: 590, height: 590 }}>
      <svg
        width={590}
        height={590}
        viewBox="0 0 590 590"
        style={{
          transform: `rotate(${spinDeg.toFixed(2)}deg)`,
          filter: "drop-shadow(0 12px 28px rgba(99, 102, 241, 0.35))",
        }}
      >
        <polygon points={pts.join(" ")} fill="#1E1B4B" stroke="#22D3EE" strokeWidth={6} strokeLinejoin="miter" />
        <circle cx={295} cy={295} r={108} fill="#08090D" stroke="#6366F1" strokeWidth={4} />
      </svg>

      <svg
        width={240}
        height={220}
        viewBox="0 0 260 240"
        style={{
          position: "absolute",
          left: -58,
          top: 24,
          transform: "rotate(-12deg)",
          filter: "drop-shadow(0 10px 18px rgba(0, 0, 0, 0.72))",
        }}
      >
        {bangs.map((b, i) => {
          const pop = Math.max(0, bangPops[i]);
          if (pop <= 0.01) return null;
          return (
            <g
              key={i}
              transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${(b.sc * pop).toFixed(3)})`}
              opacity={Math.min(1, pop * 1.4)}
            >
              <polygon
                points="-16,-78 16,-78 9,10 -9,10"
                fill={b.col}
                stroke="#F8FAFC"
                strokeWidth={6}
                strokeLinejoin="round"
              />
              <circle cx={0} cy={36} r={14} fill={b.col} stroke="#F8FAFC" strokeWidth={6} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * 4. Handcrafted Live ESP32 & Sensor Telemetry Oscilloscope Widget ("Dari sensor ke antarmuka")
 */
export const LiveEsp32TelemetryWidget: React.FC<{ sec: number; bass: number }> = ({ sec, bass }) => {
  const wavePts: string[] = [];
  for (let i = 0; i <= 36; i++) {
    const x = 14 + (i / 36) * 282;
    const amp = 16 + bass * 20;
    const y = 44 + Math.sin(i * 0.55 - sec * 10) * amp * Math.sin((i / 36) * Math.PI);
    wavePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <div
      style={{
        width: 348,
        padding: "16px 18px",
        borderRadius: 20,
        background: "linear-gradient(145deg, rgba(12, 18, 34, 0.95) 0%, rgba(8, 9, 13, 0.98) 100%)",
        border: "2.5px solid rgba(16, 185, 129, 0.85)",
        boxShadow: "0 18px 36px rgba(0, 0, 0, 0.72), 0 0 24px rgba(16, 185, 129, 0.22)",
        transform: "rotate(-3.5deg)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: "#10B981", letterSpacing: 1.6 }}>
          ESP32 // MQTT LIVE
        </span>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 99,
            backgroundColor: "#10B981",
            boxShadow: "0 0 10px #10B981",
          }}
        />
      </div>
      <svg width={310} height={88} viewBox="0 0 310 88" style={{ background: "rgba(4,8,16,0.9)", borderRadius: 10 }}>
        <line x1={0} y1={44} x2={310} y2={44} stroke="rgba(34,211,238,0.22)" strokeDasharray="6 6" />
        <polyline points={wavePts.join(" ")} fill="none" stroke="#22D3EE" strokeWidth={3.2} strokeLinejoin="round" />
      </svg>
      <div
        style={{
          marginTop: 8,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONTS.mono,
          fontSize: 13,
          color: "#94A3B8",
        }}
      >
        <span>SENSOR -&gt; UI</span>
        <span style={{ color: "#22D3EE", fontWeight: 700 }}>ARDUINO · ESP32-CAM</span>
      </div>
    </div>
  );
};

/**
 * 5. Tilted Floating Dev Portfolio Showcase Poster Card (100% Real Live Stats & GitHub Languages!)
 */
export const TiltedDevShowcasePoster: React.FC = () => (
  <div
    style={{
      width: 295,
      padding: "16px 18px",
      borderRadius: 20,
      background: "linear-gradient(155deg, rgba(16, 22, 40, 0.96) 0%, rgba(8, 9, 13, 0.98) 100%)",
      border: "4px solid #818CF8",
      boxShadow: "0 24px 44px rgba(0, 0, 0, 0.78), 0 0 28px rgba(99, 102, 241, 0.32)",
      transform: "rotate(7.5deg)",
      display: "flex",
      flexDirection: "column",
      gap: 10,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 700, color: "#F8FAFC" }}>
        R<span style={{ color: "#22D3EE" }}>.</span> rayhan<span style={{ color: "#22D3EE" }}>.</span>
      </span>
      <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: "#22D3EE" }}>@KingVolveyRAY</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "center" }}>
      {[
        { v: "12", l: "PROYEK", c: "#22D3EE" },
        { v: "28", l: "REPOS", c: "#818CF8" },
        { v: "07", l: "CERTS", c: "#10B981" },
      ].map((m) => (
        <div
          key={m.l}
          style={{
            padding: "8px 4px",
            borderRadius: 10,
            background: "rgba(8, 9, 13, 0.8)",
            border: `1.5px solid ${m.c}66`,
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 700, color: m.c, lineHeight: 1 }}>{m.v}</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: "#CBD5E1", marginTop: 3 }}>{m.l}</div>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {[
        { k: "TypeScript", w: "100%", c: "#38BDF8" },
        { k: "JavaScript", w: "100%", c: "#F59E0B" },
        { k: "Kotlin / Py / C++", w: "45%", c: "#10B981" },
      ].map((b) => (
        <div key={b.k}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: "#94A3B8", marginBottom: 3 }}>{b.k}</div>
          <div style={{ height: 7, borderRadius: 99, background: "#1E293B", overflow: "hidden" }}>
            <div style={{ width: b.w, height: "100%", background: b.c }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * 6. Handcrafted Vector Cyber Microchip Core Prop (Pulsing live with real FFT bass!)
 */
export const CyberMicrochipProp: React.FC<{ bassPulse: number }> = ({ bassPulse }) => {
  const sc = 1 + bassPulse * 0.1;
  return (
    <svg
      width={200}
      height={200}
      viewBox="0 0 200 200"
      style={{
        transform: `rotate(-11deg) scale(${sc.toFixed(3)})`,
        filter: "drop-shadow(0 14px 24px rgba(34, 211, 238, 0.42))",
      }}
    >
      {[56, 84, 112, 140].map((p) => (
        <g key={p} stroke="#22D3EE" strokeWidth={5} strokeLinecap="round">
          <line x1={p} y1={14} x2={p} y2={42} />
          <line x1={p} y1={158} x2={p} y2={186} />
          <line x1={14} y1={p} x2={42} y2={p} />
          <line x1={158} y1={p} x2={186} y2={p} />
        </g>
      ))}
      <rect x={42} y={42} width={116} height={116} rx={18} fill="#0F172A" stroke="#818CF8" strokeWidth={6} />
      <rect x={64} y={64} width={72} height={72} rx={10} fill="#1E1B4B" stroke="#22D3EE" strokeWidth={3.5} />
      <text
        x={100}
        y={109}
        textAnchor="middle"
        fill="#F8FAFC"
        fontFamily={FONTS.mono}
        fontSize={24}
        fontWeight={700}
      >
        &lt;/&gt;
      </text>
    </svg>
  );
};

/**
 * 7. Floating 3D Framed Project Card inside the Cyberpunk Parallax World
 */
export const WorldProjectCard: React.FC<{
  badge: string;
  title: string;
  stack: string;
  image: string;
  accent: string;
  rotDeg?: number;
  width?: number;
}> = ({ badge, title, stack, image, accent, rotDeg = 0, width = 460 }) => (
  <div
    style={{
      width,
      borderRadius: 20,
      overflow: "hidden",
      background: "linear-gradient(155deg, rgba(14, 20, 36, 0.96) 0%, rgba(8, 9, 13, 0.98) 100%)",
      border: `3.5px solid ${accent}`,
      boxShadow: `0 22px 46px rgba(0, 0, 0, 0.8), 0 0 28px ${accent}33`,
      transform: `rotate(${rotDeg}deg)`,
    }}
  >
    <div style={{ position: "relative", height: Math.round(width * 0.54), overflow: "hidden", borderBottom: `2.5px solid ${accent}66` }}>
      <Img
        src={staticFile(`assets/${image}`)}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%" }}
      />
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 12,
          padding: "5px 12px",
          borderRadius: 8,
          background: "rgba(8, 9, 13, 0.88)",
          border: `1.5px solid ${accent}`,
          fontFamily: FONTS.mono,
          fontSize: 13,
          fontWeight: 700,
          color: accent,
          letterSpacing: 1.5,
        }}
      >
        {badge}
      </div>
    </div>
    <div style={{ padding: "12px 16px 14px 16px" }}>
      <div style={{ fontFamily: FONTS.display, fontSize: 27, fontWeight: 700, color: "#F8FAFC", lineHeight: 1.08 }}>
        {title}
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: "#94A3B8", marginTop: 4 }}>{stack}</div>
    </div>
  </div>
);
