export interface PhotoItem {
  readonly id: string;
  readonly src: string;
  readonly orient: "landscape" | "portrait";
  /** Tuned focal point for cover crops (full-frame & tall vertical panels) */
  readonly focal: string;
  /** Tuned focal point specifically for narrow vertical 1/3 panels */
  readonly verticalFocal: string;
}

export const PHOTOS: Record<string, PhotoItem> = {
  p01: {
    id: "p01",
    src: "photos/p01.jpg",
    orient: "landscape",
    focal: "50% 28%",
    verticalFocal: "48% 24%",
  },
  p02: {
    id: "p02",
    src: "photos/p02.jpg",
    orient: "landscape",
    focal: "50% 52%",
    verticalFocal: "50% 50%",
  },
  p03: {
    id: "p03",
    src: "photos/p03.jpg",
    orient: "portrait",
    focal: "50% 22%",
    verticalFocal: "50% 22%",
  },
  p04: {
    id: "p04",
    src: "photos/p04.jpg",
    orient: "portrait",
    focal: "50% 22%",
    verticalFocal: "50% 22%",
  },
  p05: {
    id: "p05",
    src: "photos/p05.jpg",
    orient: "portrait",
    focal: "50% 26%",
    verticalFocal: "50% 26%",
  },
  p06: {
    id: "p06",
    src: "photos/p06.jpg",
    orient: "portrait",
    focal: "50% 26%",
    verticalFocal: "50% 26%",
  },
  p07: {
    id: "p07",
    src: "photos/p07.jpg",
    orient: "portrait",
    focal: "50% 38%",
    verticalFocal: "50% 38%",
  },
  p08: {
    id: "p08",
    src: "photos/p08.jpg",
    orient: "landscape",
    focal: "44% 26%",
    verticalFocal: "42% 24%",
  },
  p09: {
    id: "p09",
    src: "photos/p09.jpg",
    orient: "landscape",
    focal: "45% 32%",
    verticalFocal: "44% 30%",
  },
  p10: {
    id: "p10",
    src: "photos/p10.jpg",
    orient: "landscape",
    focal: "52% 28%",
    verticalFocal: "52% 26%",
  },
  p11: {
    id: "p11",
    src: "photos/p11.jpg",
    orient: "landscape",
    focal: "50% 34%",
    verticalFocal: "50% 32%",
  },
  p12: {
    id: "p12",
    src: "photos/p12.jpg",
    orient: "landscape",
    focal: "58% 30%",
    verticalFocal: "59% 28%",
  },
  p13: {
    id: "p13",
    src: "photos/p13.jpg",
    orient: "landscape",
    focal: "50% 44%",
    verticalFocal: "50% 42%",
  },
  p14: {
    id: "p14",
    src: "photos/p14.jpg",
    orient: "landscape",
    focal: "50% 44%",
    verticalFocal: "50% 42%",
  },
  p15: {
    id: "p15",
    src: "photos/p15.jpg",
    orient: "landscape",
    focal: "50% 38%",
    verticalFocal: "50% 38%",
  },
  p16: {
    id: "p16",
    src: "photos/p16.jpg",
    orient: "landscape",
    focal: "50% 62%",
    verticalFocal: "50% 60%",
  },
  p17: {
    id: "p17",
    src: "photos/p17.jpg",
    orient: "landscape",
    focal: "52% 34%",
    verticalFocal: "52% 32%",
  },
  p18: {
    id: "p18",
    src: "photos/p18.jpg",
    orient: "landscape",
    focal: "50% 62%",
    verticalFocal: "50% 60%",
  },
  p19: {
    id: "p19",
    src: "photos/p19.jpg",
    orient: "landscape",
    focal: "50% 58%",
    verticalFocal: "50% 56%",
  },
  p20: {
    id: "p20",
    src: "photos/p20.jpg",
    orient: "landscape",
    focal: "54% 40%",
    verticalFocal: "54% 38%",
  },
};

export const ALL_PHOTO_IDS: readonly string[] = Object.keys(PHOTOS);
