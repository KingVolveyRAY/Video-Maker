import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DIALOGUE_CUES, TOTAL_FRAMES } from "../data/dialogueData";
import { FONTS } from "../fonts";

const SPEAKER_META: Record<
  string,
  { label: string; color: string; radio?: boolean }
> = {
  ELANG_TX: { label: "ELANG-1 [RADIO]", color: "#46F0C8", radio: true },
  ATC: { label: "MENARA NUSANTARA [ATC]", color: "#FFD76E", radio: true },
  SENTRY: { label: "PENJAGA GELADAK", color: "#8BE9FD" },
  ELANG: { label: "KOMANDAN ELANG-1", color: "#5CF5E3" },
  PRABU: { label: "PRABU GARUDA", color: "#FFD76E" },
  RAJAWALI: { label: "JENDERAL RAJAWALI", color: "#FF9F45" },
  SRIKANDI: { label: "LAKSAMANA SRIKANDI", color: "#A8F0FF" },
  BIMA: { label: "BAYANGAN BIMA", color: "#C59BFF" },
};

/**
 * Splits a dialogue line into short punchy 2-4 word cinema chunks matching konten pesawat.mp4!
 */
const getActiveChunk = (text: string, progress: number): string => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 4) return text.toUpperCase();

  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += 3) {
    chunks.push(words.slice(i, i + 3).join(" "));
  }
  const idx = Math.min(chunks.length - 1, Math.floor(Math.max(0, Math.min(0.999, progress)) * chunks.length));
  return chunks[idx].toUpperCase();
};

/**
 * Exact konten pesawat.mp4 cinematic HUD:
 * - Subtle radio transmission waveform badge during ATC/jet comms
 * - Punchy bold uppercase shadowed subtitles centered cleanly in IG safe zone
 * - Opening & Closing futuristic Nusantara 2099 title slams
 */
export const CinematicOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const activeCue = DIALOGUE_CUES.find((c) => nowSec >= c.startSec && nowSec <= c.endSec + 0.12);
  const meta = activeCue ? SPEAKER_META[activeCue.speaker] : null;

  const chunkText = activeCue
    ? getActiveChunk(
        activeCue.text,
        (nowSec - activeCue.startSec) / Math.max(0.25, activeCue.endSec - activeCue.startSec)
      )
    : "";

  // Opening title stamp (0.4s – 3.1s)
  const introOp = interpolate(nowSec, [0.35, 0.9, 2.5, 3.15], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic closing cliffhanger title card (116.2s – 120.0s)
  const finaleOp = interpolate(nowSec, [116.0, 116.75, 119.3, 120.0], [0, 1, 1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle dark fade-in at start & fade-to-black at very end
  const fadeBlackIn = interpolate(frame, [0, 18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeBlackOut = interpolate(frame, [TOTAL_FRAMES - 24, TOTAL_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* Subtle top-left futuristic tactical watermark (inside IG Story safe zone y=230) */}
      {nowSec < 115.8 && (
        <div
          style={{
            position: "absolute",
            top: 225,
            left: 52,
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: 0.78,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              background: "#46F0C8",
              boxShadow: "0 0 12px #46F0C8",
            }}
          />
          <span
            style={{
              fontFamily: FONTS.hud,
              fontSize: 22,
              fontWeight: 700,
              color: "#E8F6FF",
              letterSpacing: "0.14em",
              textShadow: "0 2px 8px rgba(0,0,0,0.85)",
            }}
          >
            NUSANTARA 2099 // SEKTOR LANGIT
          </span>
        </div>
      )}

      {/* Radio Comms Waveform Badge when speaking over jet radio */}
      {meta?.radio && (
        <div
          style={{
            position: "absolute",
            top: 278,
            left: 52,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 8,
            background: "rgba(14, 22, 38, 0.76)",
            border: `2px solid ${meta.color}`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.hud,
              fontSize: 20,
              fontWeight: 700,
              color: meta.color,
              letterSpacing: "0.1em",
            }}
          >
            ◉ {meta.label}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 4, height: 18 }}>
            {[0, 1, 2, 3, 4].map((b) => {
              const h = 5 + Math.abs(Math.sin(nowSec * 18 + b * 1.4)) * 13;
              return (
                <div
                  key={b}
                  style={{
                    width: 4,
                    height: h,
                    borderRadius: 2,
                    background: meta.color,
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* OPENING TITLE STAMP */}
      {introOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: introOp,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.hud,
              fontSize: 24,
              fontWeight: 700,
              color: "#46F0C8",
              letterSpacing: "0.28em",
              textShadow: "0 3px 12px rgba(0,0,0,0.9)",
            }}
          >
            INDONESIA 2099
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONTS.subtitle,
              fontSize: 78,
              fontWeight: 800,
              color: "#FFD76E",
              letterSpacing: "0.06em",
              WebkitTextStroke: "8px #140F22",
              paintOrder: "stroke fill",
              textShadow: "0 8px 26px rgba(0,0,0,0.85)",
              textAlign: "center",
              lineHeight: 1.02,
            }}
          >
            KERATON LANGIT
            <br />
            NUSANTARA
          </div>
        </div>
      )}

      {/* EXACT konten pesawat.mp4 STYLE PUNCHY CINEMA SUBTITLES (safely above IG Story bottom bar y=1660!) */}
      {activeCue && meta && (
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 48,
            bottom: 345,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Compact Character Callsign Tag */}
          <div
            style={{
              marginBottom: 10,
              padding: "4px 16px",
              borderRadius: 6,
              background: "rgba(16, 14, 30, 0.78)",
              border: `1.5px solid ${meta.color}`,
              fontFamily: FONTS.hud,
              fontSize: 20,
              fontWeight: 700,
              color: meta.color,
              letterSpacing: "0.12em",
            }}
          >
            {meta.label}
          </div>

          {/* Punchy Bold Uppercase Dialogue Chunk */}
          <div
            style={{
              fontFamily: FONTS.subtitle,
              fontSize: 56,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "0.03em",
              lineHeight: 1.12,
              WebkitTextStroke: "10px #120E20",
              paintOrder: "stroke fill",
              textShadow: "0 6px 20px rgba(0, 0, 0, 0.92)",
            }}
          >
            {chunkText}
          </div>
        </div>
      )}

      {/* DRAMATIC FINALE CLIFFHANGER TITLE CARD (116s – 120s) */}
      {finaleOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(10, 12, 24, 0.88)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            opacity: finaleOp,
            padding: "0 60px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.hud,
              fontSize: 26,
              fontWeight: 700,
              color: "#46F0C8",
              letterSpacing: "0.3em",
            }}
          >
            EPISODE I — SINYAL DARI SELATAN
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: FONTS.subtitle,
              fontSize: 88,
              fontWeight: 800,
              color: "#FFD76E",
              letterSpacing: "0.05em",
              lineHeight: 1.0,
              textShadow: "0 8px 34px rgba(255, 215, 110, 0.35)",
            }}
          >
            KERATON LANGIT
            <br />
            NUSANTARA
          </div>
          <div
            style={{
              marginTop: 28,
              padding: "10px 28px",
              border: "2px solid rgba(255, 215, 110, 0.55)",
              borderRadius: 999,
              fontFamily: FONTS.hud,
              fontSize: 24,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.22em",
            }}
          >
            BERSAMBUNG • 2099
          </div>
        </div>
      )}

      {/* Subtle Cinema Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(8, 8, 18, 0.48) 100%)",
        }}
      />

      {/* Opening & Closing Black Fades */}
      {fadeBlackIn > 0.005 && (
        <div style={{ position: "absolute", inset: 0, background: "#090A14", opacity: fadeBlackIn }} />
      )}
      {fadeBlackOut > 0.005 && (
        <div style={{ position: "absolute", inset: 0, background: "#090A14", opacity: fadeBlackOut }} />
      )}
    </div>
  );
};
