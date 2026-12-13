import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CODE_LINES,
  type CodeLineSpec,
  type InlineBadge,
  getActiveTypingState,
} from "../data/script";
import { MONO_FONT, SANS_FONT } from "../fonts";
import type { EditorTheme, ThemeMode } from "../theme";

export const EDITOR_WIDTH = 880;
export const TITLEBAR_HEIGHT = 52;
export const BREADCRUMB_HEIGHT = 34;
export const CODE_PAD_TOP = 22;
export const GUTTER_WIDTH = 66;
export const CODE_PAD_LEFT = 20;
export const LINE_HEIGHT = 48;
export const CHAR_WIDTH = 14.4; // Exact JetBrains Mono advance width at 24px

function getBadgeStyle(
  tone: InlineBadge["tone"],
  themeMode: ThemeMode,
): { bg: string; border: string; color: string } {
  if (themeMode === "starboy-crimson") {
    switch (tone) {
      case "rose":
        return {
          bg: "rgba(244, 63, 94, 0.18)",
          border: "rgba(251, 113, 133, 0.42)",
          color: "#fda4af",
        };
      case "amber":
        return {
          bg: "rgba(245, 158, 11, 0.16)",
          border: "rgba(251, 191, 36, 0.4)",
          color: "#fde68a",
        };
      case "violet":
        return {
          bg: "rgba(168, 85, 247, 0.18)",
          border: "rgba(192, 132, 252, 0.42)",
          color: "#e9d5ff",
        };
      default:
        return {
          bg: "rgba(56, 189, 248, 0.16)",
          border: "rgba(56, 189, 248, 0.4)",
          color: "#bae6fd",
        };
    }
  }

  switch (tone) {
    case "rose":
      return { bg: "#fff1f2", border: "#fecdd3", color: "#e11d48" };
    case "amber":
      return { bg: "#fffbeb", border: "#fde68a", color: "#b45309" };
    case "violet":
      return { bg: "#f5f3ff", border: "#ddd6fe", color: "#6d28d9" };
    default:
      return { bg: "#eff6ff", border: "#bfdbfe", color: "#2563eb" };
  }
}

const MacCursor: React.FC<{
  readonly frame: number;
}> = ({ frame }) => {
  // Single gentle monotonic glide down the editor — zero jumpy movement
  const x = interpolate(
    frame,
    [0, 240, 560, 840, 900],
    [430, 520, 540, 480, 510],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.37, 0, 0.63, 1),
    },
  );
  const y = interpolate(
    frame,
    [0, 240, 560, 840, 900],
    [210, 320, 520, 820, 890],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.37, 0, 0.63, 1),
    },
  );
  const opacity = interpolate(
    frame,
    [45, 75, 845, 890],
    [0, 0.8, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        translate: `${x.toFixed(1)}px ${y.toFixed(1)}px`,
        opacity,
        pointerEvents: "none",
        zIndex: 40,
        filter: "drop-shadow(0 4px 8px rgba(15, 23, 42, 0.25))",
      }}
    >
      <svg width="22" height="26" viewBox="0 0 24 28" fill="none">
        <path
          d="M3 2.5L3 22.2L8.2 17.5L11.6 24.8L14.8 23.2L11.4 16L18.5 16L3 2.5Z"
          fill="#0f172a"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const CodeLineRow: React.FC<{
  readonly line: CodeLineSpec;
  readonly lineIndex: number;
  readonly isActiveLine: boolean;
  readonly frame: number;
  readonly theme: EditorTheme;
  readonly themeMode: ThemeMode;
  readonly title: string;
  readonly artist: string;
}> = ({
  line,
  lineIndex,
  isActiveLine,
  frame,
  theme,
  themeMode,
  title,
  artist,
}) => {
  const tokens =
    line.lineNumber === 1
      ? [{ text: `// ${title} — ${artist}`, kind: "comment" as const }]
      : line.isSignature
        ? [{ text: `❤️ ${title} — ${artist}`, kind: "signature" as const }]
        : line.tokens;

  const fullText = tokens.map((t) => t.text).join("");
  const visibleChars =
    frame < line.startFrame
      ? 0
      : line.endFrame <= line.startFrame
        ? fullText.length
        : Math.floor(
            interpolate(frame, [line.startFrame, line.endFrame], [0, fullText.length], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          );

  const hasStarted = frame >= line.startFrame;
  const isTypingNow = frame >= line.startFrame && frame <= line.endFrame + 10;

  // Smooth fade for active focus highlight box (zero width change = zero horizontal jitter!)
  const highlightOpacity = line.popup
    ? Math.min(
        interpolate(
          frame,
          [line.popup.showFromFrame - 3, line.popup.showFromFrame + 5],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        interpolate(
          frame,
          [line.endFrame + 12, line.endFrame + 24],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
      )
    : 0;

  const badge = line.badge;
  const badgeProgress = badge
    ? interpolate(frame, [badge.appearFrame, badge.appearFrame + 14], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      })
    : 0;

  const caretBlink =
    isTypingNow || Math.sin(frame * 0.28) > -0.2 ? 1 : 0.2;

  let charCursor = 0;
  const renderedSegments: React.ReactNode[] = [];

  for (let idx = 0; idx < tokens.length; idx++) {
    const token = tokens[idx];
    const tokenStart = charCursor;
    const tokenEnd = charCursor + token.text.length;
    charCursor = tokenEnd;

    if (visibleChars <= tokenStart) {
      break;
    }

    const sliceLen = Math.min(token.text.length, visibleChars - tokenStart);
    const slicedText = token.text.slice(0, sliceLen);

    const isFocusToken = Boolean(token.focusWord);
    const isComment = token.kind === "comment";

    const sigGlow =
      line.isSignature && frame >= line.startFrame
        ? 0.5 + 0.5 * Math.sin((frame - line.startFrame) * 0.2)
        : 0;

    renderedSegments.push(
      <span
        key={`${line.lineNumber}-${idx}`}
        style={{
          color: theme.tokens[token.kind],
          fontStyle: isComment ? "italic" : "normal",
          fontWeight: line.isSignature
            ? 700
            : token.kind === "keyword" || token.kind === "fn"
              ? 600
              : 500,
          position: "relative",
          display: "inline-block",
          lineHeight: "34px",
          textShadow:
            line.isSignature && sigGlow > 0
              ? themeMode === "starboy-crimson"
                ? `0 0 ${Math.round(10 + sigGlow * 10)}px rgba(244, 63, 94, 0.65)`
                : `0 2px ${Math.round(8 + sigGlow * 8)}px rgba(37, 99, 235, 0.24)`
              : "none",
        }}
      >
        {/* Non-layout-shifting selection box overlay behind the focus word */}
        {isFocusToken && highlightOpacity > 0.01 ? (
          <span
            style={{
              position: "absolute",
              inset: "-1px -5px",
              borderRadius: 7,
              backgroundColor: theme.selectionBg,
              border: `1.8px solid ${theme.selectionBorder}`,
              opacity: highlightOpacity,
              pointerEvents: "none",
            }}
          />
        ) : null}

        <span style={{ position: "relative" }}>{slicedText}</span>

        {token.squiggle && sliceLen === token.text.length ? (
          <svg
            width="100%"
            height="6"
            viewBox="0 0 36 6"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              left: 0,
              bottom: -2,
            }}
          >
            <path
              d="M0 4 Q 3 0, 6 4 T 12 4 T 18 4 T 24 4 T 30 4 T 36 4"
              fill="none"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : null}
      </span>,
    );
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: LINE_HEIGHT,
        backgroundColor:
          isActiveLine && frame < 765 ? theme.activeLineBg : "transparent",
        borderLeft:
          isActiveLine && frame < 765
            ? `3px solid ${theme.activeTabAccent}`
            : "3px solid transparent",
        paddingRight: 18,
        boxSizing: "border-box",
      }}
    >
      {/* Line number gutter */}
      <div
        style={{
          width: GUTTER_WIDTH - 3,
          textAlign: "right",
          paddingRight: 20,
          fontFamily: MONO_FONT,
          fontSize: 19,
          fontWeight: isActiveLine ? 700 : 500,
          color: isActiveLine ? theme.gutterActiveText : theme.gutterText,
          userSelect: "none",
          flexShrink: 0,
        }}
      >
        {lineIndex + 1}
      </div>

      {/* Typed code line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          paddingLeft: CODE_PAD_LEFT - 10,
          fontFamily: MONO_FONT,
          fontSize: 24,
          whiteSpace: "pre",
          letterSpacing: "0px",
          opacity: hasStarted ? 1 : 0,
        }}
      >
        {renderedSegments}

        {/* Active blinking typing caret */}
        {isActiveLine && frame < 892 ? (
          <span
            style={{
              display: "inline-block",
              width: 2.6,
              height: 28,
              backgroundColor: theme.caretColor,
              borderRadius: 2,
              marginLeft: 2,
              opacity: caretBlink,
              boxShadow: `0 0 8px ${theme.selectionBorder}`,
            }}
          />
        ) : null}

        {/* Inline floating pastel pill badge */}
        {badge && badgeProgress > 0.01 ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              marginLeft: 14,
              padding: "3px 12px",
              borderRadius: 999,
              fontFamily: SANS_FONT,
              fontSize: 14.5,
              fontWeight: 600,
              backgroundColor: getBadgeStyle(badge.tone, themeMode).bg,
              border: `1.2px solid ${getBadgeStyle(badge.tone, themeMode).border}`,
              color: getBadgeStyle(badge.tone, themeMode).color,
              opacity: badgeProgress,
              scale: `${interpolate(badgeProgress, [0, 1], [0.85, 1])}`,
              translate: `${interpolate(badgeProgress, [0, 1], [-8, 0]).toFixed(1)}px 0px`,
              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.14)",
            }}
          >
            <span>{badge.emoji}</span>
            <span>{badge.text}</span>
          </span>
        ) : null}
      </div>
    </div>
  );
};

export const CodeEditorWindow: React.FC<{
  readonly theme: EditorTheme;
  readonly themeMode: ThemeMode;
  readonly title: string;
  readonly artist: string;
  readonly filename: string;
}> = ({ theme, themeMode, title, artist, filename }) => {
  const frame = useCurrentFrame();
  const { activeLineIndex, activeLineNumber, activeCol } = getActiveTypingState(frame);

  let activePopupInfo: {
    readonly line: CodeLineSpec;
    readonly lineIndex: number;
  } | null = null;

  for (let i = 0; i < CODE_LINES.length; i++) {
    const line = CODE_LINES[i];
    if (
      line.popup &&
      frame >= line.popup.showFromFrame &&
      frame <= line.popup.hideAtFrame + 8
    ) {
      activePopupInfo = { line, lineIndex: i };
    }
  }

  return (
    <div
      style={{
        width: EDITOR_WIDTH,
        backgroundColor: theme.windowBg,
        borderRadius: 26,
        border: `1.5px solid ${theme.windowBorder}`,
        boxShadow: theme.windowShadow,
        overflow: "visible",
        position: "relative",
      }}
    >
      {/* Top macOS Titlebar + File Tabs */}
      <div
        style={{
          height: TITLEBAR_HEIGHT,
          backgroundColor: theme.titleBarBg,
          borderBottom: `1px solid ${theme.titleBarBorder}`,
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "0 22px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", height: "100%", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span
              style={{
                width: 13,
                height: 13,
                borderRadius: "50%",
                backgroundColor: "#ff5f56",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 13,
                height: 13,
                borderRadius: "50%",
                backgroundColor: "#ffbd2e",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 13,
                height: 13,
                borderRadius: "50%",
                backgroundColor: "#27c93f",
                display: "inline-block",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              height: 40,
              marginTop: 12,
              padding: "0 18px",
              backgroundColor: theme.activeTabBg,
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
              borderTop: `2.5px solid ${theme.activeTabAccent}`,
              borderLeft: `1px solid ${theme.titleBarBorder}`,
              borderRight: `1px solid ${theme.titleBarBorder}`,
              fontFamily: MONO_FONT,
              fontSize: 15,
              fontWeight: 600,
              color: theme.activeTabText,
            }}
          >
            <span
              style={{
                backgroundColor: "#facc15",
                color: "#1e293b",
                fontSize: 10.5,
                fontWeight: 800,
                padding: "1.5px 4.5px",
                borderRadius: 4,
                fontFamily: SANS_FONT,
              }}
            >
              JS
            </span>
            <span>{filename}</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              height: 40,
              marginTop: 12,
              padding: "0 12px",
              fontFamily: MONO_FONT,
              fontSize: 14.5,
              fontWeight: 500,
              color: theme.inactiveTabText,
            }}
          >
            <span style={{ color: "#38bdf8", fontWeight: 700 }}>#</span>
            <span>heart.css</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "100%",
            fontFamily: MONO_FONT,
            fontSize: 13,
            color: theme.breadcrumbText,
          }}
        >
          the-weeknd › {filename}
        </div>
      </div>

      {/* Sub-breadcrumb strip */}
      <div
        style={{
          height: BREADCRUMB_HEIGHT,
          display: "flex",
          alignItems: "center",
          padding: "0 26px",
          gap: 8,
          fontFamily: MONO_FONT,
          fontSize: 13.5,
          color: theme.breadcrumbText,
          borderBottom: `1px solid ${theme.titleBarBorder}`,
        }}
      >
        <span>starboy</span>
        <span>›</span>
        <span>src</span>
        <span>›</span>
        <span style={{ color: theme.activeTabText, fontWeight: 600 }}>{filename}</span>
      </div>

      {/* Code Lines Area — fixed 17-line height, zero layout shift */}
      <div
        style={{
          position: "relative",
          paddingTop: CODE_PAD_TOP,
          paddingBottom: 24,
        }}
      >
        {CODE_LINES.map((line, i) => (
          <CodeLineRow
            key={line.lineNumber}
            line={line}
            lineIndex={i}
            isActiveLine={i === activeLineIndex}
            frame={frame}
            theme={theme}
            themeMode={themeMode}
            title={title}
            artist={artist}
          />
        ))}

        {/* Smooth Floating IntelliSense Autocomplete Card */}
        {activePopupInfo && activePopupInfo.line.popup ? (() => {
          const pop = activePopupInfo.line.popup;
          const enterProg = interpolate(
            frame,
            [pop.showFromFrame, pop.showFromFrame + 10],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            },
          );
          const exitProg = interpolate(
            frame,
            [pop.hideAtFrame, pop.hideAtFrame + 8],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.4, 0, 1, 1),
            },
          );
          const visibility = Math.min(enterProg, exitProg);
          if (visibility <= 0.01) return null;

          const rowTop = activePopupInfo.lineIndex * LINE_HEIGHT;
          const rawLeft =
            GUTTER_WIDTH + CODE_PAD_LEFT + pop.wordStartCol * CHAR_WIDTH - 12;
          const popupLeft = Math.min(EDITOR_WIDTH - 252, Math.max(82, rawLeft));
          const popupTop = CODE_PAD_TOP + rowTop + LINE_HEIGHT + 4;

          return (
            <div
              style={{
                position: "absolute",
                left: popupLeft,
                top: popupTop,
                width: 234,
                backgroundColor: theme.popupBg,
                border: `1.2px solid ${theme.popupBorder}`,
                borderRadius: 14,
                padding: 8,
                boxShadow: theme.popupShadow,
                opacity: visibility,
                scale: `${interpolate(visibility, [0, 1], [0.92, 1])}`,
                translate: `0px ${interpolate(visibility, [0, 1], [8, 0]).toFixed(1)}px`,
                transformOrigin: "top left",
                zIndex: 30,
              }}
            >
              {pop.items.map((item, idx) => {
                const isFirst = idx === 0;
                return (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "6.5px 11px",
                      borderRadius: 9,
                      backgroundColor: isFirst ? theme.popupActiveBg : "transparent",
                      color: isFirst ? theme.popupActiveText : theme.popupText,
                      fontFamily: MONO_FONT,
                      fontSize: 16.5,
                      fontWeight: isFirst ? 700 : 500,
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          backgroundColor: pop.accentDots[idx],
                          display: "inline-block",
                        }}
                      />
                      <span>{item}</span>
                    </span>
                    {isFirst ? (
                      <span
                        style={{
                          fontFamily: SANS_FONT,
                          fontSize: 11,
                          fontWeight: 700,
                          color: theme.popupActiveText,
                          opacity: 0.72,
                        }}
                      >
                        Tab ↹
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          );
        })() : null}

        <MacCursor frame={frame} />
      </div>

      {/* Bottom rounded card footer */}
      <div
        style={{
          height: 40,
          borderTop: `1px solid ${theme.titleBarBorder}`,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
          backgroundColor: theme.titleBarBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          fontFamily: MONO_FONT,
          fontSize: 13,
          color: theme.breadcrumbText,
        }}
      >
        <span>✓ 0 errors · 134 BPM · C♯ minor</span>
        <span>
          Ln {activeLineNumber}, Col {activeCol + 1} · JavaScript
        </span>
      </div>
    </div>
  );
};
