export interface MediaItem {
  readonly id: string;
  readonly kind: "video" | "photo";
  readonly src: string;
  readonly orient: "landscape" | "portrait";
  /** Cover focal point for wide / full-frame panels */
  readonly focal: string;
  /** Cover focal point for narrow 1/3 vertical panels */
  readonly verticalFocal: string;
  /** Safe starting frame offset for video clips (60fps) */
  readonly defaultStartFrame?: number;
}

export const MEDIA: Record<string, MediaItem> = {
  // === 26 REAL MOVING 60FPS USER VIDEO CLIPS (Jan - Dec 2026) ===
  v01: { id: "v01", kind: "video", src: "clips/v01.mp4", orient: "landscape", focal: "50% 45%", verticalFocal: "50% 42%", defaultStartFrame: 12 },
  v02: { id: "v02", kind: "video", src: "clips/v02.mp4", orient: "landscape", focal: "50% 42%", verticalFocal: "50% 40%", defaultStartFrame: 18 },
  v03: { id: "v03", kind: "video", src: "clips/v03.mp4", orient: "landscape", focal: "50% 44%", verticalFocal: "50% 42%", defaultStartFrame: 15 },
  v04: { id: "v04", kind: "video", src: "clips/v04.mp4", orient: "portrait", focal: "50% 46%", verticalFocal: "50% 46%", defaultStartFrame: 20 },
  v05: { id: "v05", kind: "video", src: "clips/v05.mp4", orient: "portrait", focal: "50% 54%", verticalFocal: "50% 54%", defaultStartFrame: 24 },
  v07: { id: "v07", kind: "video", src: "clips/v07.mp4", orient: "portrait", focal: "50% 44%", verticalFocal: "50% 44%", defaultStartFrame: 12 },
  v08: { id: "v08", kind: "video", src: "clips/v08.mp4", orient: "landscape", focal: "50% 52%", verticalFocal: "50% 52%", defaultStartFrame: 30 },
  v09: { id: "v09", kind: "video", src: "clips/v09.mp4", orient: "portrait", focal: "50% 50%", verticalFocal: "50% 50%", defaultStartFrame: 18 },
  v10: { id: "v10", kind: "video", src: "clips/v10.mp4", orient: "portrait", focal: "50% 44%", verticalFocal: "50% 44%", defaultStartFrame: 20 },
  v11: { id: "v11", kind: "video", src: "clips/v11.mp4", orient: "portrait", focal: "50% 42%", verticalFocal: "50% 42%", defaultStartFrame: 24 },
  v12: { id: "v12", kind: "video", src: "clips/v12.mp4", orient: "portrait", focal: "50% 55%", verticalFocal: "50% 55%", defaultStartFrame: 30 },
  v13: { id: "v13", kind: "video", src: "clips/v13.mp4", orient: "landscape", focal: "50% 52%", verticalFocal: "50% 52%", defaultStartFrame: 18 },
  v14: { id: "v14", kind: "video", src: "clips/v14.mp4", orient: "portrait", focal: "50% 44%", verticalFocal: "50% 44%", defaultStartFrame: 24 },
  v15: { id: "v15", kind: "video", src: "clips/v15.mp4", orient: "landscape", focal: "50% 46%", verticalFocal: "50% 46%", defaultStartFrame: 24 },
  v16: { id: "v16", kind: "video", src: "clips/v16.mp4", orient: "portrait", focal: "50% 40%", verticalFocal: "50% 40%", defaultStartFrame: 18 },
  v17: { id: "v17", kind: "video", src: "clips/v17.mp4", orient: "landscape", focal: "50% 48%", verticalFocal: "50% 48%", defaultStartFrame: 10 },
  v18: { id: "v18", kind: "video", src: "clips/v18.mp4", orient: "portrait", focal: "50% 48%", verticalFocal: "50% 48%", defaultStartFrame: 6 },
  v19: { id: "v19", kind: "video", src: "clips/v19.mp4", orient: "portrait", focal: "50% 56%", verticalFocal: "50% 56%", defaultStartFrame: 18 },
  v20: { id: "v20", kind: "video", src: "clips/v20.mp4", orient: "portrait", focal: "50% 48%", verticalFocal: "50% 48%", defaultStartFrame: 20 },
  v21: { id: "v21", kind: "video", src: "clips/v21.mp4", orient: "landscape", focal: "50% 52%", verticalFocal: "50% 52%", defaultStartFrame: 18 },
  v22: { id: "v22", kind: "video", src: "clips/v22.mp4", orient: "portrait", focal: "50% 42%", verticalFocal: "50% 42%", defaultStartFrame: 30 },
  v25: { id: "v25", kind: "video", src: "clips/v25.mp4", orient: "portrait", focal: "50% 52%", verticalFocal: "50% 52%", defaultStartFrame: 18 },
  v26: { id: "v26", kind: "video", src: "clips/v26.mp4", orient: "portrait", focal: "50% 44%", verticalFocal: "50% 44%", defaultStartFrame: 24 },
  v28: { id: "v28", kind: "video", src: "clips/v28.mp4", orient: "portrait", focal: "50% 52%", verticalFocal: "50% 52%", defaultStartFrame: 20 },
  v29: { id: "v29", kind: "video", src: "clips/v29.mp4", orient: "portrait", focal: "50% 50%", verticalFocal: "50% 50%", defaultStartFrame: 12 },
  v30: { id: "v30", kind: "video", src: "clips/v30.mp4", orient: "portrait", focal: "50% 48%", verticalFocal: "50% 48%", defaultStartFrame: 20 },

  // === CURATED REAL 2026 PHOTOS ACROSS ALL MONTHS ===
  p01: { id: "p01", kind: "photo", src: "photos/p01.jpg", orient: "landscape", focal: "50% 28%", verticalFocal: "48% 24%" },
  p02: { id: "p02", kind: "photo", src: "photos/p02.jpg", orient: "landscape", focal: "50% 52%", verticalFocal: "50% 50%" },
  p03: { id: "p03", kind: "photo", src: "photos/p03.jpg", orient: "portrait", focal: "50% 22%", verticalFocal: "50% 22%" },
  p04: { id: "p04", kind: "photo", src: "photos/p04.jpg", orient: "portrait", focal: "50% 22%", verticalFocal: "50% 22%" },
  p05: { id: "p05", kind: "photo", src: "photos/p05.jpg", orient: "portrait", focal: "50% 26%", verticalFocal: "50% 26%" },
  p06: { id: "p06", kind: "photo", src: "photos/p06.jpg", orient: "portrait", focal: "50% 26%", verticalFocal: "50% 26%" },
  p08: { id: "p08", kind: "photo", src: "photos/p08.jpg", orient: "landscape", focal: "44% 26%", verticalFocal: "42% 24%" },
  p11: { id: "p11", kind: "photo", src: "photos/p11.jpg", orient: "landscape", focal: "50% 34%", verticalFocal: "50% 32%" },
  p12: { id: "p12", kind: "photo", src: "photos/p12.jpg", orient: "landscape", focal: "58% 30%", verticalFocal: "59% 28%" },
  p13: { id: "p13", kind: "photo", src: "photos/p13.jpg", orient: "landscape", focal: "50% 44%", verticalFocal: "50% 42%" },
  p15: { id: "p15", kind: "photo", src: "photos/p15.jpg", orient: "landscape", focal: "50% 38%", verticalFocal: "50% 38%" },
  p16: { id: "p16", kind: "photo", src: "photos/p16.jpg", orient: "landscape", focal: "50% 62%", verticalFocal: "50% 60%" },
  p17: { id: "p17", kind: "photo", src: "photos/p17.jpg", orient: "landscape", focal: "52% 34%", verticalFocal: "52% 32%" },
  p18: { id: "p18", kind: "photo", src: "photos/p18.jpg", orient: "landscape", focal: "50% 62%", verticalFocal: "50% 60%" },
  p19: { id: "p19", kind: "photo", src: "photos/p19.jpg", orient: "landscape", focal: "50% 58%", verticalFocal: "50% 56%" },
  p20: { id: "p20", kind: "photo", src: "photos/p20.jpg", orient: "landscape", focal: "54% 40%", verticalFocal: "54% 38%" },
  p22: { id: "p22", kind: "photo", src: "photos/p22.jpg", orient: "landscape", focal: "50% 44%", verticalFocal: "50% 42%" },
  p23: { id: "p23", kind: "photo", src: "photos/p23.jpg", orient: "landscape", focal: "50% 40%", verticalFocal: "50% 38%" },
  p26: { id: "p26", kind: "photo", src: "photos/p26.jpg", orient: "portrait", focal: "50% 38%", verticalFocal: "50% 38%" },
  p27: { id: "p27", kind: "photo", src: "photos/p27.jpg", orient: "portrait", focal: "50% 35%", verticalFocal: "50% 35%" },
  p30: { id: "p30", kind: "photo", src: "photos/p30.jpg", orient: "landscape", focal: "50% 52%", verticalFocal: "50% 50%" },
  p31: { id: "p31", kind: "photo", src: "photos/p31.jpg", orient: "portrait", focal: "50% 48%", verticalFocal: "50% 48%" },
  p32: { id: "p32", kind: "photo", src: "photos/p32.jpg", orient: "landscape", focal: "50% 56%", verticalFocal: "50% 56%" },
  p33: { id: "p33", kind: "photo", src: "photos/p33.jpg", orient: "portrait", focal: "50% 54%", verticalFocal: "50% 54%" },
  p40: { id: "p40", kind: "photo", src: "photos/p40.jpg", orient: "landscape", focal: "50% 42%", verticalFocal: "50% 40%" },
  p41: { id: "p41", kind: "photo", src: "photos/p41.jpg", orient: "landscape", focal: "50% 48%", verticalFocal: "50% 46%" },
  p42: { id: "p42", kind: "photo", src: "photos/p42.jpg", orient: "portrait", focal: "50% 52%", verticalFocal: "50% 52%" },
  p44: { id: "p44", kind: "photo", src: "photos/p44.jpg", orient: "landscape", focal: "50% 54%", verticalFocal: "50% 52%" },
  p45: { id: "p45", kind: "photo", src: "photos/p45.jpg", orient: "portrait", focal: "50% 56%", verticalFocal: "50% 56%" },
  p46: { id: "p46", kind: "photo", src: "photos/p46.jpg", orient: "portrait", focal: "50% 54%", verticalFocal: "50% 54%" },
  p47: { id: "p47", kind: "photo", src: "photos/p47.jpg", orient: "portrait", focal: "50% 44%", verticalFocal: "50% 44%" },
  p48: { id: "p48", kind: "photo", src: "photos/p48.jpg", orient: "landscape", focal: "50% 46%", verticalFocal: "50% 44%" },
  p49: { id: "p49", kind: "photo", src: "photos/p49.jpg", orient: "landscape", focal: "50% 40%", verticalFocal: "50% 40%" },
  p51: { id: "p51", kind: "photo", src: "photos/p51.jpg", orient: "portrait", focal: "50% 48%", verticalFocal: "50% 48%" },
  p54: { id: "p54", kind: "photo", src: "photos/p54.jpg", orient: "portrait", focal: "50% 44%", verticalFocal: "50% 44%" },
  p55: { id: "p55", kind: "photo", src: "photos/p55.jpg", orient: "portrait", focal: "50% 58%", verticalFocal: "50% 58%" },
  p56: { id: "p56", kind: "photo", src: "photos/p56.jpg", orient: "portrait", focal: "50% 34%", verticalFocal: "50% 34%" },
};
