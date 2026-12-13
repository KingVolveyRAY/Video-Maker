import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SANS_FONT } from "../fonts";

const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

/**
 * Scene 7 (18.2s - 20.6s, BRIGHT LIGHT MODE!):
 * Crisp white Google Calendar (December) zooming smoothly into a Dec 25 Event Modal,
 * matching Music UI Ala AE.mp4 (0:16-0:19).
 * Lyric: "Why you're out on your own"
 */
export const Scene7LightCalendar: React.FC = () => {
  const frame = useCurrentFrame();

  // Calendar zooms smoothly from full month view into the Dec 25 event popup
  const zoom = interpolate(frame, [0, 44, 162], [0.98, 1.06, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Event modal pops up right after cursor clicks Dec 25
  const modalPop = interpolate(frame, [26, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Cursor glides onto Dec 25 cell
  const cursorX = interpolate(frame, [0, 28, 120], [220, 620, 645], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorY = interpolate(frame, [0, 28, 120], [210, 635, 650], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #ffffff 0%, #f8fafc 60%, #e2e8f0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: SANS_FONT,
      }}
    >
      {/* Clean Light Calendar Container */}
      <div
        style={{
          position: "relative",
          width: 900,
          height: 1020,
          backgroundColor: "#ffffff",
          borderRadius: 28,
          border: "1px solid #e2e8f0",
          boxShadow: "0 36px 96px rgba(15, 23, 42, 0.14)",
          overflow: "hidden",
          transform: `translateY(-24px) scale(${zoom.toFixed(4)})`,
        }}
      >
        {/* Google Calendar Header */}
        <div
          style={{
            height: 82,
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 34px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                backgroundColor: "#2563eb",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              25
            </div>
            <span style={{ fontSize: 28, fontWeight: 700, color: "#0f172a" }}>
              December 2026
            </span>
          </div>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              border: "1px solid #cbd5e1",
              fontSize: 16,
              fontWeight: 600,
              color: "#334155",
            }}
          >
            Month ▾
          </div>
        </div>

        {/* Day-of-week header row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            padding: "16px 24px 10px",
            textAlign: "center",
            fontSize: 14,
            fontWeight: 700,
            color: "#64748b",
            letterSpacing: "0.06em",
          }}
        >
          {DAYS.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar Grid (December 2026 starts on Tuesday) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gridTemplateRows: "repeat(5, 168px)",
            padding: "0 20px",
          }}
        >
          {Array.from({ length: 35 }).map((_, idx) => {
            const dayNum = idx - 1; // Tue = index 2 -> day 1
            const isValid = dayNum >= 1 && dayNum <= 31;
            const isDec24 = dayNum === 24;
            const isDec25 = dayNum === 25;

            return (
              <div
                key={idx}
                style={{
                  borderTop: "1px solid #f1f5f9",
                  borderRight: idx % 7 === 6 ? "none" : "1px solid #f1f5f9",
                  padding: "10px 8px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  backgroundColor: isDec25 ? "rgba(225, 29, 72, 0.06)" : "transparent",
                }}
              >
                {isValid ? (
                  <>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 16,
                        fontWeight: isDec25 ? 800 : 600,
                        backgroundColor: isDec25 ? "#e11d48" : "transparent",
                        color: isDec25 ? "#ffffff" : "#334155",
                      }}
                    >
                      {dayNum}
                    </div>
                    {isDec24 ? (
                      <div
                        style={{
                          marginTop: 8,
                          padding: "4px 8px",
                          borderRadius: 6,
                          backgroundColor: "#e2e8f0",
                          color: "#475569",
                          fontSize: 11.5,
                          fontWeight: 600,
                          width: "92%",
                          textAlign: "center",
                        }}
                      >
                        Christmas Eve
                      </div>
                    ) : null}
                    {isDec25 ? (
                      <div
                        style={{
                          marginTop: 8,
                          padding: "4px 8px",
                          borderRadius: 6,
                          backgroundColor: "#2563eb",
                          color: "#ffffff",
                          fontSize: 11.5,
                          fontWeight: 700,
                          width: "92%",
                          textAlign: "center",
                        }}
                      >
                        Don&apos;t Call
                      </div>
                    ) : null}
                  </>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Floating December 25 Event Modal Card */}
        {modalPop > 0.01 ? (
          <div
            style={{
              position: "absolute",
              left: 70,
              right: 70,
              top: 300,
              backgroundColor: "rgba(255, 255, 255, 0.98)",
              borderRadius: 28,
              border: "1.5px solid #e2e8f0",
              padding: "36px 40px",
              boxShadow:
                "0 34px 90px rgba(15, 23, 42, 0.22), 0 8px 24px rgba(37, 99, 235, 0.1)",
              opacity: modalPop,
              transform: `translateY(${interpolate(modalPop, [0, 1], [44, 0]).toFixed(1)}px) scale(${interpolate(modalPop, [0, 1], [0.9, 1]).toFixed(4)})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 5,
                  backgroundColor: "#e11d48",
                  display: "inline-block",
                }}
              />
              <span style={{ fontSize: 18, fontWeight: 700, color: "#64748b" }}>
                DECEMBER 25 · CHRISTMAS DAY
              </span>
            </div>

            <div
              style={{
                fontSize: 54,
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
              }}
            >
              Why you&apos;re out
              <br />
              <span style={{ color: "#2563eb" }}>on your own</span>
            </div>

            <div
              style={{
                marginTop: 22,
                fontSize: 20,
                color: "#64748b",
                fontWeight: 500,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <span>🕒 Friday, December 25 · 12:00 AM</span>
              <span>🔔 Lonely December · Do Not Disturb Active</span>
            </div>

            {/* Bottom action pills */}
            <div
              style={{
                marginTop: 30,
                paddingTop: 22,
                borderTop: "1px solid #f1f5f9",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: 19, fontWeight: 600, color: "#475569" }}>
                Answer call?
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                <span
                  style={{
                    padding: "10px 24px",
                    borderRadius: 999,
                    backgroundColor: "#e11d48",
                    color: "#ffffff",
                    fontSize: 18,
                    fontWeight: 700,
                    boxShadow: "0 8px 20px rgba(225, 29, 72, 0.32)",
                  }}
                >
                  ✕ No
                </span>
                <span
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    backgroundColor: "#f1f5f9",
                    color: "#64748b",
                    fontSize: 18,
                    fontWeight: 600,
                  }}
                >
                  Maybe
                </span>
              </div>
            </div>
          </div>
        ) : null}

        {/* Crisp macOS Pointer */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0)`,
            filter: "drop-shadow(0 5px 10px rgba(15, 23, 42, 0.28))",
            pointerEvents: "none",
          }}
        >
          <svg width="26" height="30" viewBox="0 0 24 28" fill="none">
            <path
              d="M3 2.5L3 22.2L8.2 17.5L11.6 24.8L14.8 23.2L11.4 16L18.5 16L3 2.5Z"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
