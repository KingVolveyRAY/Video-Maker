import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTS } from "./fonts";

interface CoverProps {
  variant: "reels-9x16" | "feed-4x5";
}

/**
 * Studio-Grade Instagram Cover for Konten Jahim HIMTI UIN Jakarta
 * - 100% authentic official logos (UIN, HIMTI, Kabinet, KWU, White HIMTI WM) — ZERO 'x' dividers, ZERO AI-generated logos
 * - 100% real studio-retouched student cutouts + official Front/Back Jahim + official Tibee mascots
 * - Matches the exact Cyberpunk Informatics aesthetic of Konten-Jahim-Informatics-UIN-60fps.mp4
 * - reels-9x16 (1080x1920): Dual Safe-Zone engineered so ALL logos, titles, jackets, mascots, & faces stay unclipped
 *   in BOTH full 9:16 Reels tab AND modern IG Profile Grid 3:4 crop (y=240..1680), while core hero fits 1:1 (y=420..1500)!
 * - feed-4x5 (1080x1350): Tight editorial poster margins for IG Feed / Carousel uploads.
 */
export const JahimCover: React.FC<CoverProps> = ({ variant }) => {
  const isReels = variant === "reels-9x16";

  // Vertical safe-zone coordinate system:
  // For 9:16 (1080x1920), IG 3:4 profile grid crop is y = 240 .. 1680 (1440px tall).
  // We place all critical content snugly inside y = 248 .. 1678, with atmospheric cyberpunk bleed top/bottom!
  // For 4:5 (1080x1350), we tighten vertical spacing cleanly at full 1080px width (zero horizontal shrink).
  const yOffset = isReels ? 248 : 0;
  const stageHeight = isReels ? 1430 : 1350;
  const headerTop = isReels ? 36 : 32;
  const titleTop = isReels ? 156 : 130;
  const jahimTop = isReels ? 536 : 504;
  const peopleTop = isReels ? 852 : 792;
  const peopleHeight = isReels ? 578 : 558;

  const rays = 16;
  const starPts: string[] = [];
  for (let i = 0; i < rays * 2; i++) {
    const r = i % 2 === 0 ? 410 : 210;
    const ang = (i * Math.PI) / rays - 0.12;
    starPts.push(`${(440 + Math.cos(ang) * r).toFixed(1)},${(440 + Math.sin(ang) * r).toFixed(1)}`);
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040A18",
        overflow: "hidden",
        fontFamily: FONTS.sans,
      }}
    >
      {/* LAYER 0: Full-Bleed Cyberpunk City & Neon Perspective Backdrop */}
      <Img
        src={staticFile("cyber_bg.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 48%",
          filter: "brightness(0.86) contrast(1.08) saturate(1.12)",
        }}
      />

      {/* Subtle Hornet Flag texture embedded atmospherically in upper center sky */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: isReels ? 220 : 0,
          height: 820,
          overflow: "hidden",
          opacity: 0.11,
          mixBlendMode: "screen",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)",
        }}
      >
        <Img
          src={staticFile("hornet_flag_full.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }}
        />
      </div>

      {/* Radial Cyberpunk Electric Blue / Cyan Center Spotlight + Deep Edge Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(56, 189, 248, 0.26) 0%, rgba(14, 116, 144, 0.12) 34%, rgba(4, 10, 24, 0.78) 78%, rgba(2, 6, 18, 0.94) 100%)",
        }}
      />

      {/* Crisp Subtle Cyber Scanlines + Tech Coordinate Accents */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(186, 230, 253, 0.03) 0px, rgba(186, 230, 253, 0.03) 1px, transparent 1px, transparent 6px)",
          pointerEvents: "none",
        }}
      />

      {/* Rotating-Style Concentric HUD Rings Centered Behind Jahim Hero Showcase */}
      <svg
        width={980}
        height={980}
        viewBox="0 0 980 980"
        style={{
          position: "absolute",
          left: 50,
          top: isReels ? 470 : 215,
          opacity: 0.44,
        }}
      >
        <circle cx={490} cy={490} r={440} fill="none" stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="34 20" />
        <circle cx={490} cy={490} r={372} fill="none" stroke="#A855F7" strokeWidth={2} strokeDasharray="16 26" />
        <circle cx={490} cy={490} r={306} fill="none" stroke="#FFE432" strokeWidth={2} strokeDasharray="10 18" />
        <circle cx={490} cy={490} r={220} fill="rgba(14, 165, 233, 0.08)" stroke="rgba(186, 230, 253, 0.3)" strokeWidth={1.5} />
      </svg>

      {/* Subtle Comic Starburst Aura Behind Front & Back Jahim */}
      <svg
        width={880}
        height={880}
        viewBox="0 0 880 880"
        style={{
          position: "absolute",
          left: 100,
          top: isReels ? 520 : 255,
          opacity: 0.22,
        }}
      >
        <polygon points={starPts.join(" ")} fill="#0284C7" stroke="#38BDF8" strokeWidth={3} />
      </svg>

      {/* 9:16 REELS TOP & BOTTOM BLEED AMBIENT TELEMETRY (Enhances Full 9:16 Reels View Without Affecting 3:4 Crop) */}
      {isReels && (
        <>
          <div
            style={{
              position: "absolute",
              top: 86,
              left: 56,
              right: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.72,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: "#38BDF8",
                  boxShadow: "0 0 12px #38BDF8",
                }}
              />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 3.4,
                  color: "#BAE6FD",
                }}
              >
                // OFFICIAL TEASER
              </span>
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: 3.2,
                color: "rgba(224, 242, 254, 0.78)",
              }}
            >
              EST. MMIV
            </span>
          </div>
          {/* Subtle top cyber corner brackets */}
          <div
            style={{
              position: "absolute",
              top: 132,
              left: 56,
              right: 56,
              height: 2,
              background:
                "linear-gradient(90deg, rgba(56,189,248,0.65) 0%, rgba(56,189,248,0.12) 45%, rgba(255,228,50,0.45) 100%)",
            }}
          />
        </>
      )}

      {/* =================================================================== */}
      {/* CORE SAFE-ZONE CONTENT STAGE (100% INSIDE 3:4 PROFILE GRID CROP!)   */}
      {/* =================================================================== */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: yOffset,
          height: stageHeight,
        }}
      >
        {/* 1. TOP INSTITUTION & GUIDELINES LOCKUP ROW (NO 'x'!) */}
        <div
          style={{
            position: "absolute",
            top: headerTop,
            left: 52,
            right: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 30,
          }}
        >
          {/* Left Pill: Official [UIN] [HIMTI] Lockup (Clean, zero 'x') */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              padding: "12px 24px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(244,249,255,0.95) 0%, rgba(224,242,254,0.91) 100%)",
              border: "2.5px solid rgba(56, 189, 248, 0.92)",
              boxShadow: "0 12px 28px rgba(2, 6, 23, 0.58), 0 0 22px rgba(56, 189, 248, 0.30)",
            }}
          >
            <Img src={staticFile("uin_logo.png")} style={{ width: 54, height: 54, objectFit: "contain" }} />
            <Img src={staticFile("himti_logo.png")} style={{ width: 56, height: 56, objectFit: "contain" }} />
          </div>

          {/* Right Pill: Exact Video Guidelines HUD [Kabinet | KWU] */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "12px 24px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(244,249,255,0.95) 0%, rgba(224,242,254,0.91) 100%)",
              border: "2.5px solid rgba(56, 189, 248, 0.92)",
              boxShadow: "0 12px 28px rgba(2, 6, 23, 0.58), 0 0 22px rgba(56, 189, 248, 0.30)",
            }}
          >
            <Img src={staticFile("kabinet_logo.png")} style={{ height: 52, width: 78, objectFit: "contain" }} />
            <div style={{ width: 2.5, height: 38, backgroundColor: "rgba(15, 76, 129, 0.30)", borderRadius: 2 }} />
            <Img src={staticFile("kwu_logo.png")} style={{ height: 54, width: 36, objectFit: "contain" }} />
          </div>
        </div>

        {/* 2. HERO TYPOGRAPHY STACK — ULTRA-LEGIBLE EVEN AT 120px PHONE GRID THUMBNAIL! */}
        <div
          style={{
            position: "absolute",
            top: titleTop,
            left: 36,
            right: 36,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 28,
          }}
        >
          {/* Editorial Script Eyebrow (Matches Hanging Sign in Video) */}
          <div
            style={{
              fontFamily: FONTS.script,
              fontSize: 44,
              fontWeight: 700,
              color: "#BAE6FD",
              letterSpacing: 1.2,
              lineHeight: 1.0,
              textShadow: "0 6px 18px rgba(2, 6, 23, 0.85), 0 0 18px rgba(56, 189, 248, 0.45)",
              marginBottom: 8,
            }}
          >
            Get Ready, Informatics
          </div>

          {/* Line 1: COMING SOON */}
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 132,
              color: "#F8FAFC",
              letterSpacing: 5,
              lineHeight: 0.94,
              textShadow:
                "0 8px 0 #08203E, 0 14px 32px rgba(2, 6, 23, 0.88), 0 0 34px rgba(56, 189, 248, 0.42)",
            }}
          >
            COMING SOON
          </div>

          {/* Line 2: JAHIM DAY!! (High-Contrast Signature Electric Gold) */}
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 158,
              color: "#FFE432",
              letterSpacing: 4,
              lineHeight: 0.95,
              marginTop: 5,
              textShadow:
                "0 9px 0 #0B2545, 0 18px 36px rgba(2, 6, 23, 0.92), 0 0 42px rgba(255, 228, 50, 0.36)",
            }}
          >
            JAHIM DAY!!
          </div>

          {/* Approved Subtitle Pill: HIMTI UIN JAKARTA */}
          <div
            style={{
              marginTop: 15,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "11px 34px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(6, 20, 46, 0.94) 0%, rgba(15, 76, 129, 0.92) 100%)",
              border: "3px solid #38BDF8",
              boxShadow: "0 14px 30px rgba(2, 6, 23, 0.72), 0 0 24px rgba(56, 189, 248, 0.34)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                color: "#F0F9FF",
                letterSpacing: 4.5,
              }}
            >
              HIMTI UIN JAKARTA
            </span>
          </div>
        </div>

        {/* 3. FLOATING OFFICIAL FRONT & BACK JAHIM + OFFICIAL TIBEE MASCOTS (CENTERPIECE) */}
        <div
          style={{
            position: "absolute",
            top: jahimTop,
            left: 0,
            right: 0,
            height: 410,
            zIndex: 18,
          }}
        >
          {/* Sequential Cyber Comic Exclamation Accent (!!!) Top-Right */}
          <svg
            width={150}
            height={138}
            viewBox="0 0 260 240"
            style={{
              position: "absolute",
              right: 84,
              top: -12,
              transform: "rotate(14deg)",
              filter: "drop-shadow(0 8px 14px rgba(2, 6, 23, 0.65))",
            }}
          >
            {[
              { x: 58, y: 120, rot: -22, sc: 0.92, col: "#0F4C81" },
              { x: 124, y: 98, rot: -5, sc: 1.08, col: "#38BDF8" },
              { x: 186, y: 122, rot: 14, sc: 0.88, col: "#FFE432" },
            ].map((b, idx) => (
              <g key={idx} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.sc})`}>
                <polygon
                  points="-16,-78 16,-78 9,10 -9,10"
                  fill={b.col}
                  stroke="#FFFFFF"
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                <circle cx={0} cy={36} r={14} fill={b.col} stroke="#FFFFFF" strokeWidth={6} />
              </g>
            ))}
          </svg>

          {/* Left Official Mascot: Tibee in Jacket */}
          <Img
            src={staticFile("tibee_jahim.png")}
            style={{
              position: "absolute",
              left: 44,
              top: 72,
              width: 176,
              height: 278,
              objectFit: "contain",
              transform: "rotate(-7deg)",
              filter: "drop-shadow(0 16px 28px rgba(56, 189, 248, 0.45))",
              zIndex: 19,
            }}
          />

          {/* Right Official Mascot: Tibee Waving */}
          <Img
            src={staticFile("tibee_wave.png")}
            style={{
              position: "absolute",
              right: 38,
              top: 102,
              width: 194,
              height: 212,
              objectFit: "contain",
              transform: "rotate(7deg)",
              filter: "drop-shadow(0 16px 28px rgba(56, 189, 248, 0.45))",
              zIndex: 19,
            }}
          />

          {/* Center-Left: Official Front Jahim (INFORMATICS) */}
          <Img
            src={staticFile("jahim_front.png")}
            style={{
              position: "absolute",
              left: 198,
              top: 26,
              width: 356,
              height: 356,
              objectFit: "contain",
              transform: "rotate(-7deg)",
              filter: "drop-shadow(0 20px 36px rgba(56, 189, 248, 0.56))",
              zIndex: 22,
            }}
          />

          {/* Center-Right: Official Back Jahim (INFORMATICS ENGINEERING • SINCE MMIV) */}
          <Img
            src={staticFile("jahim_back.png")}
            style={{
              position: "absolute",
              right: 194,
              top: 22,
              width: 356,
              height: 356,
              objectFit: "contain",
              transform: "rotate(7deg)",
              filter: "drop-shadow(0 20px 36px rgba(56, 189, 248, 0.56))",
              zIndex: 21,
            }}
          />
        </div>

        {/* 4. REAL INFORMATICS STUDENT HERO TRIO (STUDIO RETOUCHED + CYBER RIM-LIGHT) */}
        <div
          style={{
            position: "absolute",
            top: peopleTop,
            left: 0,
            right: 0,
            height: peopleHeight,
            overflow: "hidden",
            zIndex: 24,
          }}
        >
          {/* Left Hero Student (Cap + Bold INFORMATICS Jacket) */}
          <Img
            src={staticFile("person_left_cover.png")}
            style={{
              position: "absolute",
              left: -18,
              top: 42,
              width: 430,
              height: 620,
              objectFit: "contain",
              objectPosition: "50% 0%",
              filter: "drop-shadow(0 18px 34px rgba(2, 6, 23, 0.85))",
              zIndex: 24,
            }}
          />

          {/* Right Hero Student (Spotless Retouched Hijab Double-Peace ✌️✌️) */}
          <Img
            src={staticFile("person_hijab_cover.png")}
            style={{
              position: "absolute",
              right: -2,
              top: 38,
              width: 396,
              height: 675,
              objectFit: "contain",
              objectPosition: "50% 0%",
              filter: "drop-shadow(0 18px 34px rgba(2, 6, 23, 0.85))",
              zIndex: 24,
            }}
          />

          {/* Center Foreground Hero (Glasses + Diagonal INFORMATICS Stripe) */}
          <Img
            src={staticFile("person_center_cover.png")}
            style={{
              position: "absolute",
              left: 292,
              top: 6,
              width: 496,
              height: 645,
              objectFit: "contain",
              objectPosition: "50% 0%",
              filter: "drop-shadow(0 24px 40px rgba(2, 6, 23, 0.92))",
              zIndex: 26,
            }}
          />

          {/* Clean Studio Dark-Cyber Lower Vignette Scrim (Grounds Portraits + Makes WM/Motto 100% Crisp!) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 225,
              background:
                "linear-gradient(180deg, rgba(4, 10, 24, 0) 0%, rgba(4, 10, 24, 0.72) 52%, rgba(4, 10, 24, 0.96) 100%)",
              zIndex: 28,
            }}
          />
        </div>

        {/* 5. BOTTOM-LEFT MOTTO TAG + BOTTOM-RIGHT OFFICIAL WHITE HIMTI WATERMARK (INSIDE 3:4 SAFE ZONE!) */}
        <div
          style={{
            position: "absolute",
            left: 52,
            right: 46,
            bottom: 24,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            zIndex: 35,
          }}
        >
          {/* Motto Badge (Strictly MMIV!) */}
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              background: "rgba(6, 20, 46, 0.84)",
              border: "2px solid rgba(56, 189, 248, 0.72)",
              boxShadow: "0 10px 24px rgba(2, 6, 23, 0.65)",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: 2.6,
                color: "#E0F2FE",
              }}
            >
              SATU JIWA, SATU NYAWA • <span style={{ color: "#FFE432" }}>MMIV</span>
            </div>
          </div>

          {/* Official White HIMTI Watermark — Crisp, Proportional, Non-Destructive! */}
          <div
            style={{
              opacity: 0.84,
              filter: "drop-shadow(0 4px 14px rgba(0, 0, 0, 0.95))",
            }}
          >
            <Img
              src={staticFile("himti_wm.png")}
              style={{
                width: 332,
                height: 118,
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </div>

      {/* 9:16 REELS BOTTOM BLEED FOOTER BAR (Seamless Transition Below 3:4 Crop — Zero Hard Seam!) */}
      {isReels && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 244,
            background:
              "linear-gradient(180deg, rgba(4, 10, 24, 0.96) 0%, rgba(2, 8, 22, 1) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            zIndex: 32,
          }}
        >
          <div
            style={{
              width: 520,
              height: 2,
              background:
                "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.65) 50%, transparent 100%)",
              marginBottom: 8,
            }}
          />
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 4.5,
              color: "#38BDF8",
            }}
          >
            TEKNIK INFORMATIKA • UIN SYARIF HIDAYATULLAH JAKARTA
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: 0.82,
            }}
          >
            <div style={{ width: 64, height: 2, background: "linear-gradient(90deg, transparent, #FFE432)" }} />
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 3.4,
                color: "#E0F2FE",
              }}
            >
              TAP TO WATCH TEASER
            </span>
            <div style={{ width: 64, height: 2, background: "linear-gradient(90deg, #FFE432, transparent)" }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const JahimCoverReels9x16: React.FC = () => <JahimCover variant="reels-9x16" />;
export const JahimCoverFeed4x5: React.FC = () => <JahimCover variant="feed-4x5" />;
