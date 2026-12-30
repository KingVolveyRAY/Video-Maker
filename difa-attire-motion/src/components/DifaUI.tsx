import React from "react";
import { Img, staticFile } from "remotion";
import { FONTS } from "../fonts";

export const DIFA = {
  bg: "#FCF3F6",
  surface: "#FFFAFB",
  soft: "#F7E7ED",
  border: "#E8CDD8",
  accent: "#8D3658",
  accentLight: "#B35579",
  ink: "#3F2131",
  muted: "#725460",
  ok: "#1F6F4A",
  okBg: "#E6F6EE",
  okBorder: "#B4E3CB",
  gold: "#C89B4B",
  darkBg: "#241A22",
  darkSurface: "#30242D",
  darkBorder: "#594052",
  darkInk: "#FAEBF1",
  darkMuted: "#D2B7C5",
  darkAccent: "#EFA9C4",
  darkAccentText: "#381D2F",
};

/**
 * Official Difa Attire Header Lockup matching live difaattire.biz.id
 * Uses exact downloaded gold calligraphy logo (difa_logo.png) inside dark plum pill
 */
export const DifaBrandLockup: React.FC<{
  dark?: boolean;
  scale?: number;
}> = ({ dark = false, scale = 1 }) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16 * scale,
      }}
    >
      <div
        style={{
          width: 96 * scale,
          height: 54 * scale,
          borderRadius: 14 * scale,
          background: "linear-gradient(145deg, #321E28 0%, #1F1219 100%)",
          border: `1.5px solid ${dark ? "rgba(239,169,196,0.45)" : "rgba(141,54,88,0.28)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: `${6 * scale}px ${10 * scale}px`,
          boxShadow: "0 6px 16px rgba(63,33,49,0.16)",
        }}
      >
        <Img
          src={staticFile("difa_logo.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 30 * scale,
            fontWeight: 700,
            color: dark ? DIFA.darkInk : DIFA.ink,
            lineHeight: 1.05,
          }}
        >
          Difa Attire
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 12 * scale,
            fontWeight: 700,
            letterSpacing: 3 * scale,
            color: dark ? DIFA.darkAccent : DIFA.muted,
            marginTop: 2 * scale,
          }}
        >
          KEBAYA RENTAL
        </div>
      </div>
    </div>
  );
};

/**
 * Clean minimal Lucide-style inline SVG icons (crisp boutique stroke 2.1px)
 */
export const BoutiqueIcon: React.FC<{
  name: "calendar" | "hanger" | "wallet" | "shield" | "sparkle" | "check" | "clock" | "lock" | "search";
  size?: number;
  color?: string;
}> = ({ name, size = 28, color = DIFA.accent }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="M9 15l2 2 4-4" />
        </svg>
      );
    case "hanger":
      return (
        <svg {...common}>
          <path d="M12 6a2 2 0 1 0-2-2" />
          <path d="M12 6v2l8.2 5.4A1.5 1.5 0 0 1 19.4 16H4.6a1.5 1.5 0 0 1-.8-2.6L12 8z" />
          <path d="M7 16v3h10v-3" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <line x1="2" y1="10" x2="22" y2="10" />
          <circle cx="17" cy="14.5" r="1.2" fill={color} stroke="none" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...common}>
          <path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
          <path d="M18.5 3.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7z" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 12.2l2.4 2.4 4.8-5" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.2 2" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="5" y="11" width="14" height="10" rx="2.5" />
          <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <line x1="20" y1="20" x2="16.2" y2="16.2" />
        </svg>
      );
  }
};

/**
 * Handcrafted Pointer Cursor for realistic interactive UI taps (micro-recoil synced!)
 */
export const PointerCursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
  opacity?: number;
}> = ({ x, y, clicking = false, opacity = 1 }) => {
  if (opacity <= 0.01) return null;
  const sc = clicking ? 0.86 : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        pointerEvents: "none",
        zIndex: 40,
        transform: `translate(-6px, -4px) scale(${sc})`,
        filter: "drop-shadow(0 8px 14px rgba(63,33,49,0.32))",
      }}
    >
      {clicking && (
        <div
          style={{
            position: "absolute",
            left: -14,
            top: -14,
            width: 38,
            height: 38,
            borderRadius: 999,
            border: `3px solid ${DIFA.accent}`,
            opacity: 0.65,
          }}
        />
      )}
      <svg width={38} height={42} viewBox="0 0 38 42" fill="none">
        <path
          d="M4 3L31 20.5L18.5 23L13 35.5L4 3Z"
          fill="#3F2131"
          stroke="#FFFFFF"
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/**
 * Soft Porcelain Blush Ambient Backdrop (Zero radial banding — stops cleanly at transparent!)
 */
export const BlushEditorialBackdrop: React.FC<{ sec: number; darkMix?: number }> = ({
  sec,
  darkMix = 0,
}) => {
  const driftX = Math.sin(sec * 0.45) * 32;
  const driftY = Math.cos(sec * 0.38) * 26;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: DIFA.bg }}>
      {/* Soft warm rose ambient glow top-right */}
      <div
        style={{
          position: "absolute",
          left: 440 + driftX,
          top: -140 + driftY,
          width: 820,
          height: 820,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(239,169,196,0.34) 0%, rgba(239,169,196,0.12) 48%, rgba(252,243,246,0) 76%)",
        }}
      />
      {/* Soft warm champagne glow bottom-left */}
      <div
        style={{
          position: "absolute",
          left: -180 - driftX,
          bottom: -120 - driftY,
          width: 780,
          height: 780,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(214,165,186,0.28) 0%, rgba(214,165,186,0.08) 50%, rgba(252,243,246,0) 78%)",
        }}
      />
      {/* Subtle architectural boutique hairline frame */}
      <div
        style={{
          position: "absolute",
          left: 36,
          right: 36,
          top: 36,
          bottom: 36,
          borderRadius: 36,
          border: "1.5px solid rgba(141, 54, 88, 0.09)",
          pointerEvents: "none",
        }}
      />
      {/* Dark Plum Velvet Curtain Overlay for Act 6 Luxury Outro */}
      {darkMix > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: darkMix,
            backgroundColor: DIFA.darkBg,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 140 + driftX * 0.6,
              top: 260 + driftY * 0.6,
              width: 820,
              height: 820,
              borderRadius: 999,
              background:
                "radial-gradient(circle, rgba(239,169,196,0.20) 0%, rgba(141,54,88,0.09) 46%, rgba(36,26,34,0) 76%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 36,
              right: 36,
              top: 36,
              bottom: 36,
              borderRadius: 36,
              border: "1.5px solid rgba(239, 169, 196, 0.16)",
              pointerEvents: "none",
            }}
          />
        </div>
      )}
    </div>
  );
};
