export type ThemeMode = "light-ice" | "starboy-crimson";

export type EditorTheme = {
  readonly bgGradient: string;
  readonly ambientGlowTop: string;
  readonly ambientGlowBottom: string;
  readonly windowBg: string;
  readonly windowBorder: string;
  readonly windowShadow: string;
  readonly titleBarBg: string;
  readonly titleBarBorder: string;
  readonly activeTabBg: string;
  readonly activeTabText: string;
  readonly activeTabAccent: string;
  readonly inactiveTabText: string;
  readonly breadcrumbText: string;
  readonly gutterText: string;
  readonly gutterActiveText: string;
  readonly activeLineBg: string;
  readonly selectionBg: string;
  readonly selectionBorder: string;
  readonly caretColor: string;
  readonly popupBg: string;
  readonly popupBorder: string;
  readonly popupShadow: string;
  readonly popupActiveBg: string;
  readonly popupActiveText: string;
  readonly popupText: string;
  readonly popupMuted: string;
  readonly statusBarBg: string;
  readonly statusBarText: string;
  readonly equalizerColor: string;
  readonly commentPillBg: string;
  readonly commentPillBorder: string;
  readonly commentPillText: string;
  readonly bubbleCore: string;
  readonly bubbleRim: string;
  readonly bubbleSpecular: string;
  readonly tokens: {
    readonly comment: string;
    readonly keyword: string;
    readonly string: string;
    readonly fn: string;
    readonly prop: string;
    readonly ident: string;
    readonly punct: string;
    readonly literal: string;
    readonly signature: string;
  };
};

export const THEMES: Record<ThemeMode, EditorTheme> = {
  "light-ice": {
    bgGradient:
      "radial-gradient(circle at 50% 35%, #f8fcff 0%, #ebf5ff 52%, #d9ecfe 100%)",
    ambientGlowTop: "rgba(96, 165, 250, 0.22)",
    ambientGlowBottom: "rgba(56, 189, 248, 0.18)",
    windowBg: "#ffffff",
    windowBorder: "rgba(219, 234, 254, 0.95)",
    windowShadow:
      "0 40px 100px rgba(30, 64, 125, 0.15), 0 12px 32px rgba(30, 64, 125, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
    titleBarBg: "#f2f6fb",
    titleBarBorder: "#e2eaf4",
    activeTabBg: "#ffffff",
    activeTabText: "#1e293b",
    activeTabAccent: "#3b82f6",
    inactiveTabText: "#8a99ad",
    breadcrumbText: "#94a3b8",
    gutterText: "#b0becf",
    gutterActiveText: "#1e293b",
    activeLineBg: "rgba(59, 130, 246, 0.065)",
    selectionBg: "rgba(59, 130, 246, 0.13)",
    selectionBorder: "#3b82f6",
    caretColor: "#2563eb",
    popupBg: "rgba(255, 255, 255, 0.97)",
    popupBorder: "#dbe7f5",
    popupShadow:
      "0 18px 40px rgba(15, 23, 42, 0.14), 0 4px 12px rgba(59, 130, 246, 0.08)",
    popupActiveBg: "#e0efff",
    popupActiveText: "#1d4ed8",
    popupText: "#334155",
    popupMuted: "#94a3b8",
    statusBarBg: "linear-gradient(90deg, #1d4ed8 0%, #2563eb 50%, #1d4ed8 100%)",
    statusBarText: "rgba(255, 255, 255, 0.92)",
    equalizerColor: "#ffffff",
    commentPillBg: "#f1f6fd",
    commentPillBorder: "#dbeafe",
    commentPillText: "#64748b",
    bubbleCore: "rgba(96, 165, 250, 0.34)",
    bubbleRim: "rgba(59, 130, 246, 0.56)",
    bubbleSpecular: "rgba(255, 255, 255, 0.92)",
    tokens: {
      comment: "#8b9cb5",
      keyword: "#2563eb",
      string: "#0d9488",
      fn: "#0284c7",
      prop: "#4f46e5",
      ident: "#1e293b",
      punct: "#64748b",
      literal: "#dc2626",
      signature: "#1d4ed8",
    },
  },
  "starboy-crimson": {
    bgGradient:
      "radial-gradient(circle at 50% 34%, #240a18 0%, #100712 52%, #060409 100%)",
    ambientGlowTop: "rgba(244, 63, 94, 0.34)",
    ambientGlowBottom: "rgba(192, 38, 211, 0.24)",
    windowBg: "#12101a",
    windowBorder: "rgba(251, 113, 133, 0.34)",
    windowShadow:
      "0 45px 115px rgba(0, 0, 0, 0.72), 0 0 72px rgba(244, 63, 94, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
    titleBarBg: "#1a1626",
    titleBarBorder: "rgba(255, 255, 255, 0.085)",
    activeTabBg: "#12101a",
    activeTabText: "#f8fafc",
    activeTabAccent: "#f43f5e",
    inactiveTabText: "#64748b",
    breadcrumbText: "#73708a",
    gutterText: "#4c4863",
    gutterActiveText: "#fda4af",
    activeLineBg: "rgba(244, 63, 94, 0.11)",
    selectionBg: "rgba(244, 63, 94, 0.22)",
    selectionBorder: "#fb7185",
    caretColor: "#fb7185",
    popupBg: "rgba(24, 20, 36, 0.97)",
    popupBorder: "rgba(251, 113, 133, 0.42)",
    popupShadow:
      "0 22px 48px rgba(0, 0, 0, 0.62), 0 0 28px rgba(244, 63, 94, 0.18)",
    popupActiveBg: "rgba(244, 63, 94, 0.24)",
    popupActiveText: "#fecdd3",
    popupText: "#e2e8f0",
    popupMuted: "#64748b",
    statusBarBg: "linear-gradient(90deg, #881337 0%, #e11d48 50%, #881337 100%)",
    statusBarText: "rgba(255, 255, 255, 0.95)",
    equalizerColor: "#ffe4e6",
    commentPillBg: "rgba(244, 63, 94, 0.13)",
    commentPillBorder: "rgba(251, 113, 133, 0.34)",
    commentPillText: "#fda4af",
    bubbleCore: "rgba(244, 63, 94, 0.32)",
    bubbleRim: "rgba(251, 113, 133, 0.64)",
    bubbleSpecular: "rgba(255, 228, 230, 0.92)",
    tokens: {
      comment: "#746d8c",
      keyword: "#fb7185",
      string: "#34d399",
      fn: "#38bdf8",
      prop: "#c084fc",
      ident: "#f1f5f9",
      punct: "#94a3b8",
      literal: "#facc15",
      signature: "#fda4af",
    },
  },
};
