import React from "react";
import { Img, staticFile } from "remotion";
import { FONTS } from "../fonts";

/**
 * 1. Hanging Vintage Marquee Sign ("Coming Soon / JAHIM DAY" on Stage 1, "Get Ready / INFORMATICS" on Stage 2)
 */
export const HangingInformaticsSign: React.FC<{
  topLine: string;
  mainLine: string;
  flashIntensity: number; // 0..1 bright glow pulse synced to mech_switch SFX
  swayDeg: number;
}> = ({ topLine, mainLine, flashIntensity, swayDeg }) => {
  const glow = Math.max(0, Math.min(1, flashIntensity));
  const borderCol = glow > 0.35 ? "#FFFFFF" : "#38BDF8";
  const textMain = glow > 0.35 ? "#08203E" : "#F8FAFC";
  const textSub = glow > 0.35 ? "#0369A1" : "#BAE6FD";
  const mainSize = mainLine.length > 9 ? 74 : 88;

  return (
    <div
      style={{
        position: "relative",
        width: 530,
        height: 274,
        transformOrigin: "50% 0%",
        transform: `rotate(${(-5.5 + swayDeg).toFixed(2)}deg)`,
        filter:
          glow > 0.08
            ? `drop-shadow(0 0 ${(20 + glow * 42).toFixed(1)}px rgba(186, 230, 253, ${(0.55 + glow * 0.45).toFixed(2)}))`
            : "drop-shadow(0 16px 24px rgba(2, 6, 23, 0.5))",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 72,
          top: -95,
          width: 7,
          height: 112,
          background: "linear-gradient(180deg, #475569, #CBD5E1, #334155)",
          borderRadius: 4,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 72,
          top: -95,
          width: 7,
          height: 112,
          background: "linear-gradient(180deg, #475569, #CBD5E1, #334155)",
          borderRadius: 4,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 28,
          background:
            glow > 0.35
              ? "linear-gradient(145deg, #FFFFFF 0%, #E0F2FE 100%)"
              : "linear-gradient(145deg, #133B5C 0%, #081C36 100%)",
          border: `6px solid ${borderCol}`,
          boxShadow: "inset 0 0 0 6px rgba(255,255,255,0.16)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "22px 26px 14px 26px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 14,
            borderRadius: 18,
            border: `2.5px solid ${glow > 0.35 ? "rgba(3,105,161,0.35)" : "rgba(186,230,253,0.45)"}`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            fontFamily: FONTS.script,
            fontSize: 46,
            fontWeight: 700,
            color: textSub,
            lineHeight: 0.96,
            marginBottom: 8,
          }}
        >
          {topLine}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: mainSize,
            letterSpacing: 2,
            color: textMain,
            lineHeight: 0.95,
          }}
        >
          {mainLine}
        </div>
      </div>
    </div>
  );
};

/**
 * 2. 3D Angled Two-Arrow Street Signpost ("JAHIM DAY" + "COMING SOON")
 * Left-anchored typing reveal with authentic blinking caret locked 1:1 to mechanical keystrokes!
 */
export const StreetSignpost: React.FC<{
  bottomLettersVisible: number; // 0..11 characters revealed during Beat 5A
  showCaret?: boolean;
  caretOpacity?: number;
}> = ({ bottomLettersVisible, showCaret = false, caretOpacity = 1 }) => {
  const bottomText = "COMING SOON";
  const count = Math.max(0, Math.min(bottomText.length, Math.round(bottomLettersVisible)));
  const visibleText = bottomText.slice(0, count);

  return (
    <div
      style={{
        position: "relative",
        width: 560,
        height: 410,
        filter: "drop-shadow(0 16px 24px rgba(2, 6, 23, 0.62))",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 248,
          top: 42,
          width: 46,
          height: 540,
          borderRadius: 10,
          background: "linear-gradient(90deg, #475569 0%, #E2E8F0 35%, #94A3B8 68%, #334155 100%)",
          border: "2px solid #1E293B",
        }}
      />

      {/* Top Arrow Sign pointing Left: JAHIM DAY */}
      <div
        style={{
          position: "absolute",
          left: 16,
          top: 66,
          width: 495,
          height: 98,
          transform: "rotate(-7.5deg)",
        }}
      >
        <svg width={495} height={98} viewBox="0 0 495 98">
          <defs>
            <linearGradient id="sign-top-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#164E63" />
              <stop offset="100%" stopColor="#08203E" />
            </linearGradient>
          </defs>
          <polygon
            points="54,6 484,6 484,92 54,92 10,49"
            fill="url(#sign-top-bg)"
            stroke="#F8FAFC"
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <text
            x={268}
            y={66}
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily={FONTS.display}
            fontSize={52}
            letterSpacing={3.2}
          >
            JAHIM DAY
          </text>
        </svg>
      </div>

      {/* Bottom Arrow Sign pointing Right: COMING SOON (left-anchored so letters type cleanly L->R without shifting!) */}
      <div
        style={{
          position: "absolute",
          left: 38,
          top: 194,
          width: 495,
          height: 102,
          transform: "rotate(7.8deg)",
        }}
      >
        <svg width={495} height={102} viewBox="0 0 495 102">
          <defs>
            <linearGradient id="sign-bot-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F4C81" />
              <stop offset="100%" stopColor="#0B2545" />
            </linearGradient>
          </defs>
          <polygon
            points="12,8 438,8 486,51 438,94 12,94"
            fill="url(#sign-bot-bg)"
            stroke="#F8FAFC"
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <text
            x={72}
            y={68}
            textAnchor="start"
            fill="#FFE432"
            fontFamily={FONTS.display}
            fontSize={52}
            letterSpacing={3.4}
          >
            {visibleText}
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
 * 3. Comic Starburst + 3 Sequential Popping Exclamation Marks (!!! locked 1:1 to 3 ascending pop SFX!)
 */
export const ComicStarburstAndBang: React.FC<{
  spinDeg: number;
  bangPops: [number, number, number];
  accentColor?: string;
}> = ({ spinDeg, bangPops, accentColor = "#0F4C81" }) => {
  const rays = 14;
  const pts: string[] = [];
  for (let i = 0; i < rays * 2; i++) {
    const r = i % 2 === 0 ? 310 : 122;
    const ang = (i * Math.PI) / rays;
    pts.push(`${(330 + Math.cos(ang) * r).toFixed(1)},${(330 + Math.sin(ang) * r).toFixed(1)}`);
  }

  const bangs = [
    { x: 58, y: 120, rot: -22, sc: 0.92, col: "#0F4C81" },
    { x: 124, y: 98, rot: -5, sc: 1.08, col: "#0284C7" },
    { x: 186, y: 122, rot: 14, sc: 0.88, col: "#0B2545" },
  ];

  return (
    <div style={{ position: "relative", width: 660, height: 660 }}>
      <svg
        width={660}
        height={660}
        viewBox="0 0 660 660"
        style={{
          transform: `rotate(${spinDeg.toFixed(2)}deg)`,
          filter: "drop-shadow(0 12px 22px rgba(2, 6, 23, 0.42))",
        }}
      >
        <polygon
          points={pts.join(" ")}
          fill={accentColor}
          stroke="#F8FAFC"
          strokeWidth={8}
          strokeLinejoin="miter"
        />
        <circle cx={330} cy={330} r={116} fill="#08203E" />
      </svg>

      <svg
        width={260}
        height={240}
        viewBox="0 0 260 240"
        style={{
          position: "absolute",
          left: -72,
          top: 30,
          transform: "rotate(-12deg)",
          transformOrigin: "80% 85%",
          filter: "drop-shadow(0 10px 14px rgba(2, 6, 23, 0.52))",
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
                stroke="#FFFFFF"
                strokeWidth={6}
                strokeLinejoin="round"
              />
              <circle cx={0} cy={36} r={14} fill={b.col} stroke="#FFFFFF" strokeWidth={6} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * 4. Essential Handcrafted Vector Megaphone
 */
export const EssentialMegaphone: React.FC<{ bassPulse: number }> = ({ bassPulse }) => {
  const sc = 1 + bassPulse * 0.08;
  return (
    <svg
      width={290}
      height={240}
      viewBox="0 0 290 240"
      style={{
        transform: `rotate(-14deg) scale(${sc.toFixed(3)})`,
        filter: "drop-shadow(0 12px 18px rgba(2, 6, 23, 0.55))",
      }}
    >
      <path d="M226 52 L268 24" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
      <path d="M238 94 L280 90" stroke="#38BDF8" strokeWidth={8} strokeLinecap="round" opacity={0.95} />
      <path d="M226 138 L266 158" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
      <path
        d="M84 132 L106 208 L138 198 L120 128 Z"
        fill="#1E293B"
        stroke="#FFFFFF"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <rect x={28} y={84} width={46} height={56} rx={12} fill="#0B2545" stroke="#FFFFFF" strokeWidth={6} />
      <polygon
        points="68,84 206,36 206,166 68,140"
        fill="#0F4C81"
        stroke="#FFFFFF"
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <ellipse cx={208} cy={101} rx={18} ry={65} fill="#08203E" stroke="#FFFFFF" strokeWidth={7} />
      <ellipse cx={208} cy={101} rx={7} ry={26} fill="#38BDF8" />
    </svg>
  );
};

/**
 * 5. Floating Tilted Jahim Showcase Poster Card (Real Hornet Flag + BOTH Official UIN & HIMTI Logos + Real Front/Back Jahim!)
 */
export const JahimShowcasePosterCard: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: 315,
        height: 405,
        borderRadius: 18,
        overflow: "hidden",
        background: "linear-gradient(155deg, #0B2545 0%, #071529 100%)",
        border: "5px solid #FFFFFF",
        boxShadow: "0 20px 38px rgba(2, 6, 23, 0.68)",
        transform: "rotate(11deg)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ position: "relative", height: 128, overflow: "hidden", borderBottom: "3px solid #38BDF8" }}>
        <Img
          src={staticFile("flag_banner.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(8,28,54,0.12) 0%, rgba(8,28,54,0.88) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 10,
            right: 10,
            bottom: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Img src={staticFile("uin_logo.png")} style={{ width: 28, height: 28, objectFit: "contain" }} />
            <Img src={staticFile("himti_logo.png")} style={{ width: 30, height: 30, objectFit: "contain" }} />
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 12.5,
                fontWeight: 800,
                color: "#E0F2FE",
                letterSpacing: 1.2,
              }}
            >
              HIMTI UIN JAKARTA
            </span>
          </div>
        </div>
      </div>

      <div style={{ padding: "10px 12px 2px 12px", textAlign: "center" }}>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 30,
            color: "#FFE432",
            letterSpacing: 1.4,
            lineHeight: 1.02,
          }}
        >
          JAHIM DAY • SOON
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 12,
            fontWeight: 700,
            color: "#38BDF8",
            letterSpacing: 1.2,
            marginTop: 2,
          }}
        >
          SATU JIWA, SATU NYAWA • MMIX
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "4px 10px 10px 10px",
          background: "radial-gradient(circle at 50% 55%, rgba(56,189,248,0.18), transparent 72%)",
        }}
      >
        <Img src={staticFile("jahim_front.png")} style={{ width: 136, height: 152, objectFit: "contain" }} />
        <Img src={staticFile("jahim_back.png")} style={{ width: 136, height: 152, objectFit: "contain" }} />
      </div>
    </div>
  );
};

/**
 * 6. Framed Real INFORMATIKA Hornet Flag Banner (Mounted cleanly behind Stage 2 Arms-Crossed Duo!)
 */
export const FramedHornetFlagBanner: React.FC<{ swayDeg: number }> = ({ swayDeg }) => {
  return (
    <div
      style={{
        position: "relative",
        width: 470,
        height: 410,
        borderRadius: 18,
        overflow: "hidden",
        border: "6px solid #FFFFFF",
        boxShadow: "0 20px 36px rgba(2, 6, 23, 0.58)",
        transform: `rotate(${(4.5 + swayDeg).toFixed(2)}deg)`,
      }}
    >
      <Img
        src={staticFile("hornet_flag_full.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, transparent 62%, rgba(8, 28, 54, 0.72) 100%)",
        }}
      />
    </div>
  );
};
