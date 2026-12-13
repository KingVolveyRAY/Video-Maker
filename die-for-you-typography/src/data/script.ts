export type TokenKind =
  | "comment"
  | "keyword"
  | "string"
  | "fn"
  | "prop"
  | "ident"
  | "punct"
  | "literal"
  | "signature";

export type CodeToken = {
  readonly text: string;
  readonly kind: TokenKind;
  readonly squiggle?: boolean;
  readonly focusWord?: boolean;
};

export type AutocompletePopup = {
  /** Character index inside the line where the highlighted word starts */
  readonly wordStartCol: number;
  /** Character index inside the line where the highlighted word ends */
  readonly wordEndCol: number;
  /** Frame when popup appears */
  readonly showFromFrame: number;
  /** Frame when popup closes */
  readonly hideAtFrame: number;
  /** 3 IntelliSense suggestions (index 0 is active/selected) */
  readonly items: readonly [string, string, string];
  readonly accentDots: readonly [string, string, string];
};

export type InlineBadge = {
  readonly emoji: string;
  readonly text: string;
  readonly appearFrame: number;
  readonly tone: "blue" | "rose" | "amber" | "violet";
};

export type CodeLineSpec = {
  readonly lineNumber: number;
  readonly tokens: readonly CodeToken[];
  /** Frame when typing of this line starts */
  readonly startFrame: number;
  /** Frame when typing of this line finishes */
  readonly endFrame: number;
  readonly popup?: AutocompletePopup;
  readonly badge?: InlineBadge;
  readonly isSignature?: boolean;
};

export const FPS = 30;
export const DURATION_IN_FRAMES = 900; // Exactly 30.0 seconds

/**
 * Exact 8-line chorus lyrics of "Die For You — The Weeknd" mapped 1-to-1 into clean JS,
 * synced precisely to die-for-you-30s.mp3 (01:24.7 -> 01:54.7, 134 BPM).
 */
export const CODE_LINES: readonly CodeLineSpec[] = [
  {
    lineNumber: 1,
    startFrame: 0,
    endFrame: 14,
    tokens: [{ text: "// Die For You — The Weeknd", kind: "comment" }],
  },
  {
    lineNumber: 2,
    startFrame: 12,
    endFrame: 34,
    tokens: [
      { text: "import", kind: "keyword" },
      { text: " { ", kind: "punct" },
      { text: "love", kind: "ident" },
      { text: " } ", kind: "punct" },
      { text: "from", kind: "keyword" },
      { text: ' "./heart"', kind: "string" },
      { text: ";", kind: "punct" },
    ],
  },
  {
    lineNumber: 3,
    startFrame: 34,
    endFrame: 36,
    tokens: [],
  },
  // 1.3s - 4.5s: "Even though we're goin' through it"
  {
    lineNumber: 4,
    startFrame: 39,
    endFrame: 135,
    tokens: [
      { text: "even", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "though", kind: "fn", focusWord: true },
      { text: "(", kind: "punct" },
      { text: `"we're goin' through it"`, kind: "string" },
      { text: ");", kind: "punct" },
    ],
    popup: {
      wordStartCol: 5,
      wordEndCol: 11,
      showFromFrame: 52,
      hideAtFrame: 80,
      items: ["though", "tonight", "truth"],
      accentDots: ["#f43f5e", "#38bdf8", "#c084fc"],
    },
  },
  // 4.7s - 7.8s: "And it makes you feel alone"
  {
    lineNumber: 5,
    startFrame: 141,
    endFrame: 234,
    tokens: [
      { text: "andIt", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "makes", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "you", kind: "ident" },
      { text: ", ", kind: "punct" },
      { text: "feel", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: '"alone"', kind: "string", focusWord: true },
      { text: "));", kind: "punct" },
    ],
    popup: {
      wordStartCol: 22,
      wordEndCol: 29,
      showFromFrame: 204,
      hideAtFrame: 232,
      items: ["alone", "always", "allNight"],
      accentDots: ["#34d399", "#fb7185", "#c084fc"],
    },
    badge: {
      emoji: "💬",
      text: "alone",
      appearFrame: 232,
      tone: "blue",
    },
  },
  // 8.0s - 11.2s: "Just know that I would die for you"
  {
    lineNumber: 6,
    startFrame: 240,
    endFrame: 336,
    tokens: [
      { text: "justKnow", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "that", kind: "prop" },
      { text: " => ", kind: "punct" },
      { text: "iWould", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "dieFor", kind: "fn", focusWord: true },
      { text: "(", kind: "punct" },
      { text: "you", kind: "ident" },
      { text: "));", kind: "punct" },
    ],
    popup: {
      wordStartCol: 24,
      wordEndCol: 30,
      showFromFrame: 302,
      hideAtFrame: 330,
      items: ["dieFor", "devoted", "destiny"],
      accentDots: ["#f43f5e", "#38bdf8", "#c084fc"],
    },
  },
  // 11.4s - 14.8s: "Baby, I would die for you, yeah"
  {
    lineNumber: 7,
    startFrame: 342,
    endFrame: 444,
    tokens: [
      { text: "baby", kind: "prop" },
      { text: " = ", kind: "punct" },
      { text: "iWould", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "dieFor", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "you", kind: "ident", focusWord: true },
      { text: "); ", kind: "punct" },
      { text: "// yeah", kind: "comment" },
    ],
    popup: {
      wordStartCol: 21,
      wordEndCol: 24,
      showFromFrame: 404,
      hideAtFrame: 428,
      items: ["you", "yours", "yeah"],
      accentDots: ["#f43f5e", "#34d399", "#facc15"],
    },
    badge: {
      emoji: "✨",
      text: "yeah",
      appearFrame: 438,
      tone: "amber",
    },
  },
  {
    lineNumber: 8,
    startFrame: 444,
    endFrame: 446,
    tokens: [],
  },
  // 15.0s - 18.6s: "The distance and the time between us"
  {
    lineNumber: 9,
    startFrame: 450,
    endFrame: 558,
    tokens: [
      { text: "if", kind: "keyword" },
      { text: " (", kind: "punct" },
      { text: "distance", kind: "ident" },
      { text: " && ", kind: "punct" },
      { text: "time", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "between", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "us", kind: "ident", squiggle: true, focusWord: true },
      { text: ")) {", kind: "punct" },
    ],
    popup: {
      wordStartCol: 29,
      wordEndCol: 31,
      showFromFrame: 536,
      hideAtFrame: 556,
      items: ["us", "until", "unbroken"],
      accentDots: ["#f43f5e", "#38bdf8", "#c084fc"],
    },
    badge: {
      emoji: "⏳",
      text: "between us",
      appearFrame: 556,
      tone: "blue",
    },
  },
  // 18.8s - 22.3s: "It'll never change my mind 'cause"
  {
    lineNumber: 10,
    startFrame: 564,
    endFrame: 644,
    tokens: [
      { text: "  itWill", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "never", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "change", kind: "prop" },
      { text: ".", kind: "punct" },
      { text: "myMind", kind: "ident", focusWord: true },
      { text: ");", kind: "punct" },
    ],
    popup: {
      wordStartCol: 22,
      wordEndCol: 28,
      showFromFrame: 620,
      hideAtFrame: 642,
      items: ["myMind", "myHeart", "midnight"],
      accentDots: ["#f43f5e", "#38bdf8", "#c084fc"],
    },
  },
  {
    lineNumber: 11,
    startFrame: 646,
    endFrame: 669,
    tokens: [{ text: "  // 'cause...", kind: "comment" }],
  },
  {
    lineNumber: 12,
    startFrame: 670,
    endFrame: 675,
    tokens: [{ text: "}", kind: "punct" }],
  },
  {
    lineNumber: 13,
    startFrame: 675,
    endFrame: 677,
    tokens: [],
  },
  // 22.6s - 25.5s: "Baby, I would die for you"
  {
    lineNumber: 14,
    startFrame: 678,
    endFrame: 765,
    tokens: [
      { text: "const", kind: "keyword" },
      { text: " ", kind: "punct" },
      { text: "baby", kind: "prop" },
      { text: " = ", kind: "punct" },
      { text: "iWould", kind: "ident" },
      { text: ".", kind: "punct" },
      { text: "dieFor", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "you", kind: "ident", focusWord: true },
      { text: ");", kind: "punct" },
    ],
    popup: {
      wordStartCol: 27,
      wordEndCol: 30,
      showFromFrame: 752,
      hideAtFrame: 766,
      items: ["you", "yours", "always"],
      accentDots: ["#f43f5e", "#34d399", "#facc15"],
    },
    badge: {
      emoji: "💓",
      text: "die for you",
      appearFrame: 762,
      tone: "rose",
    },
  },
  // 25.7s - 28.5s: "Baby, I would die for you, yeah (Say)"
  {
    lineNumber: 15,
    startFrame: 771,
    endFrame: 855,
    tokens: [
      { text: "return", kind: "keyword" },
      { text: " ", kind: "punct" },
      { text: "baby", kind: "prop" },
      { text: ".", kind: "punct" },
      { text: "dieFor", kind: "fn" },
      { text: "(", kind: "punct" },
      { text: "you", kind: "ident", focusWord: true },
      { text: "); ", kind: "punct" },
      { text: "// yeah (say)", kind: "comment" },
    ],
    popup: {
      wordStartCol: 19,
      wordEndCol: 22,
      showFromFrame: 810,
      hideAtFrame: 832,
      items: ["you", "yours", "forever"],
      accentDots: ["#f43f5e", "#ec4899", "#38bdf8"],
    },
  },
  {
    lineNumber: 16,
    startFrame: 855,
    endFrame: 857,
    tokens: [],
  },
  // 28.4s - 29.2s: Signature finale (holds cleanly to 30.0s)
  {
    lineNumber: 17,
    startFrame: 850,
    endFrame: 876,
    isSignature: true,
    tokens: [{ text: "❤️ Die For You — The Weeknd", kind: "signature" }],
  },
];

export function getLineText(line: CodeLineSpec): string {
  return line.tokens.map((t) => t.text).join("");
}

/**
 * Computes exact active cursor (rowIndex, colIndex, lineNumber) for a given frame.
 */
export function getActiveTypingState(frame: number): {
  activeLineIndex: number;
  activeLineNumber: number;
  activeCol: number;
} {
  let activeLineIndex = 0;
  let activeCol = 0;

  for (let i = 0; i < CODE_LINES.length; i++) {
    const line = CODE_LINES[i];
    const fullLen = getLineText(line).length;
    if (frame >= line.startFrame) {
      activeLineIndex = i;
      if (fullLen === 0 || line.endFrame <= line.startFrame) {
        activeCol = 0;
      } else {
        const progress = Math.min(
          1,
          Math.max(0, (frame - line.startFrame) / (line.endFrame - line.startFrame)),
        );
        activeCol = Math.floor(progress * fullLen);
      }
    }
  }

  return {
    activeLineIndex,
    activeLineNumber: CODE_LINES[activeLineIndex].lineNumber,
    activeCol,
  };
}
