import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BlushEditorialBackdrop,
  BoutiqueIcon,
  DIFA,
  DifaBrandLockup,
  PointerCursor,
} from "./components/DifaUI";
import { sampleFft } from "./data/fftData";
import { FONTS } from "./fonts";
import { FPS } from "./Root";

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

// EXACT 1:1 SHARED URL TYPING TIMESTAMPS with sfx_cues.json ("difaattire.biz.id" = 17 chars)
const URL_TEXT = "difaattire.biz.id";
const URL_CHAR_TIMES = [
  0.44, 0.52, 0.6, 0.68, 0.76, 0.84, 0.92, 1.0, 1.08, 1.16, 1.26, 1.35, 1.43,
  1.51, 1.6, 1.69, 1.77,
];

function popProgress(sec: number, start: number, dur = 0.36): number {
  return interpolate(sec, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
}

function clickPulse(sec: number, at: number): boolean {
  return sec >= at && sec <= at + 0.14;
}

/**
 * 26.00-SECOND (1,560 FRAMES @ 60 FPS) VERTICAL 9:16 EDITORIAL MOTION SHOWCASE
 * Brand: Difa Attire — Kebaya Rental (https://difaattire.biz.id/)
 *
 * Strictly framed inside Instagram 9:16 Safe Zone (y = 250px .. 1660px):
 * - Act 1 (0.00 - 4.36s): 1:1 Locked URL Typing "difaattire.biz.id" -> Live Hero Reveal ("Anggun dalam setiap momen.")
 * - Act 2 (4.36 - 8.74s): Fitur Utama Website (Cek Jadwal · Fullset/Terpisah · DP Rp 50rb) + Interactive Kategori Chips
 * - Act 3 (8.74 - 13.11s): Cara Sewa Langkah 01 (Pilih Kebaya & Cek Tanggal) + Langkah 02 (Paket & Jaminan Terenkripsi)
 * - Act 4 (13.11 - 17.47s): Cara Sewa Langkah 03 (Bayar DP/Lunas & Invoice + Fitting WA) + Langkah 04 (Jadwal 3 Hari)
 * - Act 5 (17.47 - 21.84s): Pesan Resmi dari Maskot Difa (Aturan Sewa dari Difa — official mascot cutout)
 * - Act 6 (21.84 - 26.00s): Dark Plum Velvet Brand Finale (Official Gold Logo · difaattire.biz.id · @difamakeup__)
 */
export const DifaAttireComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const { bass } = sampleFft(frame);

  // Smooth Dark Mode transition for Act 6 Luxury Finale
  const darkMix = interpolate(sec, [21.72, 22.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_IN_OUT,
  });

  // Act visibility windows with crisp momentum transitions (zero muddy text collisions!)
  const act1In = interpolate(sec, [0.0, 0.25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const act1Out = interpolate(sec, [4.16, 4.44], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  const act1Op = Math.min(act1In, act1Out);
  const act1Y = interpolate(sec, [4.16, 4.44], [0, -75], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });

  const act2In = interpolate(sec, [4.28, 4.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const act2Out = interpolate(sec, [8.54, 8.8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  const act2Op = Math.min(act2In, act2Out);
  const act2Y =
    interpolate(sec, [4.28, 4.62], [75, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }) +
    interpolate(sec, [8.54, 8.8], [0, -70], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });

  const act34In = interpolate(sec, [8.64, 8.96], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const act34Out = interpolate(sec, [17.26, 17.52], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  const act34Op = Math.min(act34In, act34Out);
  const act34Scale =
    interpolate(sec, [8.64, 8.98], [0.93, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }) *
    interpolate(sec, [17.26, 17.52], [1, 0.94], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });

  const act5In = interpolate(sec, [17.38, 17.72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const act5Out = interpolate(sec, [21.66, 21.94], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });
  const act5Op = Math.min(act5In, act5Out);
  const act5Y =
    interpolate(sec, [17.38, 17.72], [65, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }) +
    interpolate(sec, [21.66, 21.94], [0, -55], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_IN_OUT });

  const act6In = interpolate(sec, [21.86, 22.24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const act6Scale = interpolate(sec, [21.86, 22.3], [0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });

  // Act 1 exact URL typing & hero expansion
  const typedCount = URL_CHAR_TIMES.filter((t) => sec >= t).length;
  const typedUrl = URL_TEXT.slice(0, typedCount);
  const showUrlCaret = sec >= 0.16 && sec < 1.9;
  const urlCaretOp = Math.sin(sec * 20) > -0.2 ? 1 : 0.15;
  const enterPressed = clickPulse(sec, 1.9);
  const heroExpand = interpolate(sec, [1.94, 2.38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Act 2 interactive category cursor (Klasik 7.12s -> Modern 7.62s -> Kutubaru 8.12s)
  const act2CatIdx = sec < 7.12 ? 0 : sec < 7.62 ? 1 : sec < 8.12 ? 2 : 3;
  const act2CursorX = interpolate(sec, [6.75, 7.1, 7.45, 7.6, 7.95, 8.1], [170, 325, 325, 540, 540, 765], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const act2CursorOp = interpolate(sec, [6.7, 6.88, 8.38, 8.56], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const act2Clicking = clickPulse(sec, 7.12) || clickPulse(sec, 7.62) || clickPulse(sec, 8.12);

  // Act 3-4 step index (0..3) and smooth horizontal slide carousel inside the phone frame!
  const stepSlide =
    interpolate(sec, [10.88, 11.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }) +
    interpolate(sec, [13.06, 13.38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }) +
    interpolate(sec, [15.24, 15.56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });

  const activeStep = sec < 10.94 ? 0 : sec < 13.12 ? 1 : sec < 15.3 ? 2 : 3;

  const stepHeaders = [
    { num: "01", title: "Pilih Kebaya & Tanggal", sub: "Cek ukuran & unit kosong real-time" },
    { num: "02", title: "Lengkapi Pemesanan", sub: "Masuk no. HP, pilih paket & unggah jaminan" },
    { num: "03", title: "Bayar DP atau Lunas", sub: "Transfer, QRIS, atau Cash · Invoice otomatis" },
    { num: "04", title: "Ambil & Kembalikan", sub: "Jadwal sewa 3 hari · Tanpa perlu dicuci" },
  ];

  // Step 1 calendar tap (9.82s) — aimed dead-center on date "18" (row 1, col 4)!
  const dateSelected = sec >= 9.82;
  const availPop = popProgress(sec, 10.0, 0.34);
  const s1CursorX = interpolate(sec, [9.25, 9.78], [180, 414], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const s1CursorY = interpolate(sec, [9.25, 9.78], [640, 468], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const s1CursorOp = interpolate(sec, [9.2, 9.38, 10.55, 10.78], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Step 2 package & KTP encryption (11.62s & 12.26s) — aimed dead-center on Fullset & KTP Shield!
  const pkgSelected = sec >= 11.62;
  const ktpEncrypted = sec >= 12.26;
  const ktpBadgePop = popProgress(sec, 12.42, 0.34);
  const s2CursorX = interpolate(sec, [11.2, 11.58, 11.9, 12.22], [580, 230, 230, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const s2CursorY = interpolate(sec, [11.2, 11.58, 11.9, 12.22], [310, 385, 385, 585], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const s2CursorOp = interpolate(sec, [11.18, 11.34, 12.75, 12.96], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Step 3 DP payment & Invoice verified (13.78s & 14.36s) — aimed dead-center on Bayar DP 50%!
  const dpSelected = sec >= 13.78;
  const invoicePop = popProgress(sec, 14.32, 0.36);
  const s3CursorX = interpolate(sec, [13.38, 13.74], [580, 230], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const s3CursorY = interpolate(sec, [13.38, 13.74], [250, 315], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const s3CursorOp = interpolate(sec, [13.36, 13.5, 14.15, 14.35], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Step 4 3-day timeline pops (15.62s, 16.12s, 16.62s)
  const day1Pop = popProgress(sec, 15.62, 0.34);
  const day2Pop = popProgress(sec, 16.12, 0.34);
  const day3Pop = popProgress(sec, 16.62, 0.34);
  const lineProg = interpolate(sec, [15.72, 16.72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ fontFamily: FONTS.sans, color: DIFA.ink, overflow: "hidden" }}>
      <Audio src={staticFile("difa-attire-mix.mp3")} />
      <BlushEditorialBackdrop sec={sec} darkMix={darkMix} />

      {/* ===================================================================== */}
      {/* ACT 1 (0.00 - 4.36s): URL TYPING -> HERO EDITORIAL REVEAL             */}
      {/* ===================================================================== */}
      {act1Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act1Op,
            transform: `translateY(${act1Y.toFixed(1)}px)`,
            padding: "260px 64px 260px 64px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Intro Prompt (fades gracefully as Hero expands at 1.94s) */}
          <div
            style={{
              position: "absolute",
              top: 500,
              left: 72,
              right: 72,
              textAlign: "center",
              opacity: 1 - heroExpand,
              transform: `translateY(${(-heroExpand * 36).toFixed(1)}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ marginBottom: 34 }}>
              <DifaBrandLockup scale={1.1} />
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: DIFA.soft,
                border: `1.5px solid ${DIFA.border}`,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 2.4,
                color: DIFA.accent,
                marginBottom: 22,
              }}
            >
              <BoutiqueIcon name="sparkle" size={20} color={DIFA.accent} />
              SEWA KEBAYA ONLINE
            </div>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 58,
                fontWeight: 700,
                lineHeight: 1.15,
                color: DIFA.ink,
              }}
            >
              Cari kebaya untuk{" "}
              <span style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", color: DIFA.accent }}>
                hari istimewa?
              </span>
            </div>
          </div>
          {/* Subtle Helper Caption Below Address Bar */}
          <div
            style={{
              position: "absolute",
              top: 990,
              left: 90,
              right: 90,
              textAlign: "center",
              opacity: 1 - heroExpand,
              fontSize: 23,
              color: DIFA.muted,
              letterSpacing: 0.3,
            }}
          >
            Cek koleksi · Pilih tanggal kosong · Sewa langsung dari HP
          </div>

          {/* Sleek Browser Address Bar — pure GPU translateY + scale from centered (y=860) to docked (y=268)! */}
          {(() => {
            const barY = interpolate(heroExpand, [0, 1], [592, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const barScale = interpolate(heroExpand, [0, 1], [1.0, 0.86], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                style={{
                  position: "absolute",
                  left: 72,
                  right: 72,
                  top: 268,
                  height: 92,
                  transformOrigin: "50% 0%",
                  transform: `translateY(${barY.toFixed(1)}px) scale(${barScale.toFixed(4)})`,
                  borderRadius: 999,
                  backgroundColor: DIFA.surface,
                  border: `2px solid ${heroExpand > 0.5 ? DIFA.border : DIFA.accent}`,
                  boxShadow: "0 18px 42px rgba(63, 33, 49, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px 0 28px",
                  gap: 16,
                  zIndex: 10,
                }}
              >
                <BoutiqueIcon name="lock" size={26} color={DIFA.accent} />
                <div
                  style={{
                    flex: 1,
                    fontFamily: FONTS.sans,
                    fontSize: 32,
                    fontWeight: 700,
                    color: DIFA.ink,
                    letterSpacing: 0.4,
                  }}
                >
                  <span style={{ color: DIFA.muted, fontWeight: 500 }}>https://</span>
                  {typedUrl}
                  {showUrlCaret && (
                    <span style={{ color: DIFA.accent, opacity: urlCaretOp, marginLeft: 2 }}>|</span>
                  )}
                </div>
                <div
                  style={{
                    padding: "13px 28px",
                    borderRadius: 999,
                    backgroundColor: DIFA.accent,
                    color: "#FFF9FB",
                    fontSize: 23,
                    fontWeight: 700,
                    transform: `scale(${enterPressed ? 0.9 : 1})`,
                  }}
                >
                  Buka
                </div>
              </div>
            );
          })()}

          {/* LIVE WEBSITE HERO CARD (expands smoothly right after Enter press at 1.94s!) */}
          {heroExpand > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 64,
                right: 64,
                top: 368,
                opacity: heroExpand,
                transform: `translateY(${((1 - heroExpand) * 65).toFixed(1)}px) scale(${(0.94 + heroExpand * 0.06).toFixed(4)})`,
                borderRadius: 36,
                backgroundColor: DIFA.surface,
                border: `2px solid ${DIFA.border}`,
                boxShadow: "0 28px 64px rgba(63, 33, 49, 0.13)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Authentic Website Top Nav */}
              <div
                style={{
                  padding: "24px 32px",
                  borderBottom: `1.5px solid ${DIFA.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "rgba(255, 250, 252, 0.96)",
                }}
              >
                <DifaBrandLockup scale={0.96} />
                <div
                  style={{
                    padding: "10px 22px",
                    borderRadius: 14,
                    backgroundColor: DIFA.soft,
                    border: `1.5px solid ${DIFA.border}`,
                    fontSize: 20,
                    fontWeight: 700,
                    color: DIFA.accent,
                  }}
                >
                  Katalog · Cara Sewa
                </div>
              </div>

              {/* Editorial Hero Copy + Real Embroidered Kebaya Portrait */}
              <div style={{ padding: "32px 36px 26px 36px" }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: DIFA.soft,
                    border: `1.5px solid ${DIFA.border}`,
                    fontSize: 17,
                    fontWeight: 700,
                    letterSpacing: 2.2,
                    color: DIFA.accent,
                    marginBottom: 18,
                  }}
                >
                  <BoutiqueIcon name="sparkle" size={18} color={DIFA.accent} />
                  SEWA KEBAYA PILIHAN
                </div>

                <div
                  style={{
                    fontFamily: FONTS.serif,
                    fontSize: 66,
                    fontWeight: 700,
                    lineHeight: 1.06,
                    color: DIFA.ink,
                  }}
                >
                  Anggun dalam
                  <br />
                  <span style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", color: DIFA.accent }}>
                    setiap momen.
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    fontSize: 24,
                    lineHeight: 1.45,
                    color: DIFA.muted,
                  }}
                >
                  Pilih modelmu, cek tanggal kosong, lalu sewa langsung dari ponselmu.
                </div>

                {/* 3 Popping Occasion Pills (2.75s, 3.00s, 3.25s) */}
                <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
                  {[
                    { label: "Wisuda", t: 2.75 },
                    { label: "Lamaran", t: 3.0 },
                    { label: "Hari Istimewa", t: 3.25 },
                  ].map((item) => {
                    const p = popProgress(sec, item.t, 0.3);
                    return (
                      <div
                        key={item.label}
                        style={{
                          opacity: p,
                          transform: `translateY(${((1 - p) * 16).toFixed(1)}px) scale(${(0.9 + p * 0.1).toFixed(3)})`,
                          padding: "10px 22px",
                          borderRadius: 999,
                          backgroundColor: DIFA.accent,
                          color: "#FFF9FB",
                          fontSize: 21,
                          fontWeight: 700,
                        }}
                      >
                        {item.label}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Real Hero Kebaya Photo with slow Ken Burns editorial zoom */}
              <div style={{ position: "relative", height: 550, overflow: "hidden" }}>
                <Img
                  src={staticFile("kebaya_hero.png")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "76% 18%",
                    transform: `scale(${(1.0 + Math.max(0, sec - 2.0) * 0.032).toFixed(4)})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(255,250,251,0.45) 0%, rgba(255,250,251,0) 24%, rgba(63,33,49,0.28) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 28,
                    bottom: 24,
                    padding: "10px 20px",
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 250, 251, 0.92)",
                    border: `1.5px solid ${DIFA.border}`,
                    fontSize: 19,
                    fontWeight: 700,
                    color: DIFA.ink,
                  }}
                >
                  Kebaya Klasik · Modern · Kutubaru
                </div>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2 (4.36 - 8.74s): KENALAN FITUR WEBSITE + KATEGORI INTERAKTIF     */}
      {/* ===================================================================== */}
      {act2Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act2Op,
            transform: `translateY(${act2Y.toFixed(1)}px)`,
            padding: "268px 68px 286px 68px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Section Header */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <DifaBrandLockup scale={0.86} />
              <div
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: DIFA.soft,
                  border: `1.5px solid ${DIFA.border}`,
                  fontSize: 18,
                  fontWeight: 700,
                  color: DIFA.accent,
                }}
              >
                difaattire.biz.id
              </div>
            </div>

            <div
              style={{
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: 3,
                color: DIFA.accent,
                marginBottom: 10,
              }}
            >
              KENAPA SEWA DI WEB DIFA ATTIRE?
            </div>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.08,
                color: DIFA.ink,
              }}
            >
              Semua praktis,{" "}
              <span style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", color: DIFA.accent }}>
                langsung dari HP.
              </span>
            </div>
          </div>

          {/* 3 Boutique Feature Cards (pop at 4.82s, 5.55s, 6.28s) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              {
                icon: "calendar" as const,
                title: "Cek Jadwal Langsung",
                desc: "Lihat tanggal kosong, ukuran, dan unit yang tersedia tanpa tunggu admin.",
                badge: "Real-Time",
                t: 4.82,
              },
              {
                icon: "hanger" as const,
                title: "Fullset atau Terpisah",
                desc: "Pilih paket kebaya lengkap dengan kain & selendang, atau sesuai kebutuhanmu.",
                badge: "Fleksibel",
                t: 5.55,
              },
              {
                icon: "wallet" as const,
                title: "DP Minimal Rp 50.000",
                desc: "Bisa DP 50% atau langsung lunas. Atur janji fitting via WA setelah DP tercatat.",
                badge: "DP / Lunas",
                t: 6.28,
              },
            ].map((card) => {
              const p = popProgress(sec, card.t, 0.36);
              return (
                <div
                  key={card.title}
                  style={{
                    opacity: p,
                    transform: `translateY(${((1 - p) * 28).toFixed(1)}px) scale(${(0.95 + p * 0.05).toFixed(4)})`,
                    padding: "28px 32px",
                    borderRadius: 28,
                    backgroundColor: DIFA.surface,
                    border: `2px solid ${DIFA.border}`,
                    boxShadow: "0 16px 36px rgba(63, 33, 49, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                  }}
                >
                  <div
                    style={{
                      width: 76,
                      height: 76,
                      borderRadius: 22,
                      backgroundColor: DIFA.soft,
                      border: `1.5px solid ${DIFA.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <BoutiqueIcon name={card.icon} size={36} color={DIFA.accent} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                      <div style={{ fontSize: 30, fontWeight: 700, color: DIFA.ink }}>{card.title}</div>
                      <div
                        style={{
                          padding: "4px 12px",
                          borderRadius: 999,
                          backgroundColor: DIFA.soft,
                          fontSize: 16,
                          fontWeight: 700,
                          color: DIFA.accent,
                        }}
                      >
                        {card.badge}
                      </div>
                    </div>
                    <div style={{ fontSize: 22, lineHeight: 1.4, color: DIFA.muted }}>{card.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Category Selector Bar (tapped at 7.12s, 7.62s, 8.12s) */}
          <div
            style={{
              position: "relative",
              padding: "24px 28px",
              borderRadius: 28,
              backgroundColor: DIFA.surface,
              border: `2px solid ${DIFA.border}`,
              boxShadow: "0 14px 32px rgba(63, 33, 49, 0.08)",
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: DIFA.muted,
                marginBottom: 16,
              }}
            >
              PILIHAN KATEGORI KOLEKSI
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              {["Semua", "Klasik", "Modern", "Kutubaru"].map((cat, idx) => {
                const isActive = act2CatIdx === idx;
                const tapNow =
                  (idx === 1 && clickPulse(sec, 7.12)) ||
                  (idx === 2 && clickPulse(sec, 7.62)) ||
                  (idx === 3 && clickPulse(sec, 8.12));
                return (
                  <div
                    key={cat}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      padding: "16px 10px",
                      borderRadius: 999,
                      backgroundColor: isActive ? DIFA.accent : DIFA.soft,
                      border: `2px solid ${isActive ? DIFA.accent : DIFA.border}`,
                      color: isActive ? "#FFF9FB" : DIFA.ink,
                      fontSize: 23,
                      fontWeight: 700,
                      transform: `scale(${tapNow ? 0.92 : isActive ? 1.03 : 1})`,
                    }}
                  >
                    {cat}
                  </div>
                );
              })}
            </div>
            <PointerCursor x={act2CursorX} y={118} clicking={act2Clicking} opacity={act2CursorOp} />
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3 & 4 (8.74 - 17.47s): 4 LANGKAH CARA SEWA — INTERACTIVE PHONE UI */}
      {/* ===================================================================== */}
      {act34Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act34Op,
            transform: `scale(${act34Scale.toFixed(4)})`,
            padding: "264px 64px 280px 64px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Top Step Pill Progress */}
          <div style={{ width: "100%", textAlign: "center", marginBottom: 24 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: DIFA.soft,
                border: `1.5px solid ${DIFA.border}`,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.6,
                color: DIFA.accent,
                marginBottom: 12,
              }}
            >
              CARA SEWA DI DIFAATTIRE.BIZ.ID
            </div>

            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.08,
                color: DIFA.ink,
              }}
            >
              Langkah{" "}
              <span style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", color: DIFA.accent }}>
                {stepHeaders[activeStep].num}
              </span>
              {" · "}
              {stepHeaders[activeStep].title}
            </div>
            <div style={{ fontSize: 22, color: DIFA.muted, marginTop: 8 }}>
              {stepHeaders[activeStep].sub}
            </div>

            {/* 4-Step Progress Bar */}
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 18 }}>
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    width: i === activeStep ? 86 : 38,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: i <= activeStep ? DIFA.accent : DIFA.border,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Sleek Porcelain-Berry Interactive Mobile Device Frame (100% inside IG Story safe box!) */}
          <div
            style={{
              width: 840,
              height: 955,
              borderRadius: 46,
              backgroundColor: DIFA.surface,
              border: `6px solid ${DIFA.ink}`,
              boxShadow: "0 30px 72px rgba(63, 33, 49, 0.2)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              position: "relative",
            }}
          >
            {/* Phone Status + URL Top Bar */}
            <div
              style={{
                padding: "18px 28px",
                backgroundColor: DIFA.bg,
                borderBottom: `1.5px solid ${DIFA.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: DIFA.accent }} />
                <span style={{ fontSize: 20, fontWeight: 700, color: DIFA.ink }}>
                  difaattire.biz.id/cara-sewa
                </span>
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: DIFA.soft,
                  fontSize: 17,
                  fontWeight: 700,
                  color: DIFA.accent,
                }}
              >
                {activeStep + 1} / 4
              </div>
            </div>

            {/* Horizontal 4-Card Carousel Viewport */}
            <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: 828 * 4,
                  display: "flex",
                  transform: `translateX(${(-stepSlide * 828).toFixed(1)}px)`,
                }}
              >
                {/* ---- STEP 01: PILIH KEBAYA & CEK TANGGAL ---- */}
                <div
                  style={{
                    width: 828,
                    padding: "28px 34px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 22,
                    position: "relative",
                  }}
                >
                  {/* Product Mini Card */}
                  <div
                    style={{
                      display: "flex",
                      gap: 22,
                      padding: 18,
                      borderRadius: 24,
                      backgroundColor: DIFA.bg,
                      border: `1.5px solid ${DIFA.border}`,
                      alignItems: "center",
                    }}
                  >
                    <Img
                      src={staticFile("kebaya_hero.png")}
                      style={{
                        width: 175,
                        height: 200,
                        borderRadius: 18,
                        objectFit: "cover",
                        objectPosition: "75% 15%",
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "inline-block",
                          padding: "5px 14px",
                          borderRadius: 999,
                          backgroundColor: DIFA.soft,
                          color: DIFA.accent,
                          fontSize: 16,
                          fontWeight: 700,
                          marginBottom: 8,
                        }}
                      >
                        KATEGORI · KLASIK
                      </div>
                      <div style={{ fontFamily: FONTS.serif, fontSize: 34, fontWeight: 700, color: DIFA.ink }}>
                        Kebaya Klasik Bordir
                      </div>
                      <div style={{ fontSize: 21, color: DIFA.muted, marginTop: 6 }}>
                        Ukuran S · M · L · XL tersedia
                      </div>
                    </div>
                  </div>

                  {/* Live Date Availability Calendar */}
                  <div
                    style={{
                      padding: "24px 26px",
                      borderRadius: 24,
                      backgroundColor: DIFA.surface,
                      border: `2px solid ${DIFA.border}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 18,
                      }}
                    >
                      <div style={{ fontSize: 24, fontWeight: 700, color: DIFA.ink }}>
                        Cek Jadwal Acara
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: DIFA.accent }}>
                        Pilih Tanggal Hari H
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
                      {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
                        <div
                          key={d}
                          style={{
                            textAlign: "center",
                            fontSize: 17,
                            fontWeight: 700,
                            color: DIFA.muted,
                            paddingBottom: 6,
                          }}
                        >
                          {d}
                        </div>
                      ))}
                      {[15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28].map((day) => {
                        const isPicked = dateSelected && day === 18;
                        const isSpan = dateSelected && (day === 17 || day === 19);
                        const tapNow = day === 18 && clickPulse(sec, 9.82);
                        return (
                          <div
                            key={day}
                            style={{
                              height: 68,
                              borderRadius: 16,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 24,
                              fontWeight: 700,
                              backgroundColor: isPicked
                                ? DIFA.accent
                                : isSpan
                                  ? DIFA.soft
                                  : DIFA.bg,
                              color: isPicked ? "#FFF9FB" : isSpan ? DIFA.accent : DIFA.ink,
                              border: `2px solid ${isPicked ? DIFA.accent : isSpan ? DIFA.accentLight : "transparent"}`,
                              transform: `scale(${tapNow ? 0.9 : 1})`,
                            }}
                          >
                            {day}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Available Status Pop */}
                  <div
                    style={{
                      opacity: availPop,
                      transform: `translateY(${((1 - availPop) * 18).toFixed(1)}px)`,
                      padding: "20px 26px",
                      borderRadius: 22,
                      backgroundColor: DIFA.okBg,
                      border: `2px solid ${DIFA.okBorder}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <BoutiqueIcon name="check" size={34} color={DIFA.ok} />
                    <div>
                      <div style={{ fontSize: 25, fontWeight: 700, color: DIFA.ok }}>
                        Unit Tersedia untuk Tgl 17 - 19!
                      </div>
                      <div style={{ fontSize: 19, color: "#2D6A4F" }}>
                        Ambil H-1 (17) · Pakai Hari H (18) · Kembali H+1 (19)
                      </div>
                    </div>
                  </div>

                  <PointerCursor
                    x={s1CursorX}
                    y={s1CursorY}
                    clicking={clickPulse(sec, 9.82)}
                    opacity={s1CursorOp}
                  />
                </div>

                {/* ---- STEP 02: LENGKAPI PEMESANAN ---- */}
                <div
                  style={{
                    width: 828,
                    padding: "30px 34px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                    position: "relative",
                  }}
                >
                  {/* Phone Login Card */}
                  <div
                    style={{
                      padding: "22px 26px",
                      borderRadius: 24,
                      backgroundColor: DIFA.bg,
                      border: `1.5px solid ${DIFA.border}`,
                    }}
                  >
                    <div style={{ fontSize: 18, fontWeight: 700, color: DIFA.accent, letterSpacing: 1.8 }}>
                      AKUN PENYEWA
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, color: DIFA.ink, marginTop: 6 }}>
                      Masuk dengan Nomor HP & Kata Sandi
                    </div>
                    <div
                      style={{
                        marginTop: 14,
                        padding: "14px 20px",
                        borderRadius: 16,
                        backgroundColor: DIFA.surface,
                        border: `1.5px solid ${DIFA.border}`,
                        fontSize: 22,
                        color: DIFA.muted,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>0812 •••• ••••</span>
                      <span style={{ color: DIFA.ok, fontWeight: 700 }}>Profil Lengkap ✓</span>
                    </div>
                  </div>

                  {/* Package Toggle: Fullset vs Terpisah */}
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: DIFA.ink, marginBottom: 14 }}>
                      Pilih Paket Sewa
                    </div>
                    <div style={{ display: "flex", gap: 18 }}>
                      {[
                        { title: "Fullset", sub: "Kebaya + Rok + Selendang", active: pkgSelected, tap: clickPulse(sec, 11.62) },
                        { title: "Terpisah", sub: "Sesuai kebutuhanmu", active: false, tap: false },
                      ].map((pkg) => (
                        <div
                          key={pkg.title}
                          style={{
                            flex: 1,
                            padding: "24px 22px",
                            borderRadius: 24,
                            backgroundColor: pkg.active ? DIFA.accent : DIFA.bg,
                            border: `2px solid ${pkg.active ? DIFA.accent : DIFA.border}`,
                            color: pkg.active ? "#FFF9FB" : DIFA.ink,
                            transform: `scale(${pkg.tap ? 0.94 : 1})`,
                          }}
                        >
                          <div style={{ fontSize: 28, fontWeight: 700 }}>{pkg.title}</div>
                          <div
                            style={{
                              fontSize: 19,
                              marginTop: 6,
                              color: pkg.active ? "rgba(255,249,251,0.88)" : DIFA.muted,
                            }}
                          >
                            {pkg.sub}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Jaminan Upload + Security Shield */}
                  <div
                    style={{
                      padding: "26px 28px",
                      borderRadius: 26,
                      backgroundColor: ktpEncrypted ? DIFA.okBg : DIFA.bg,
                      border: `2px solid ${ktpEncrypted ? DIFA.okBorder : DIFA.border}`,
                      transform: `scale(${clickPulse(sec, 12.26) ? 0.96 : 1})`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                      <div
                        style={{
                          width: 68,
                          height: 68,
                          borderRadius: 20,
                          backgroundColor: ktpEncrypted ? "#FFFFFF" : DIFA.soft,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <BoutiqueIcon
                          name="shield"
                          size={34}
                          color={ktpEncrypted ? DIFA.ok : DIFA.accent}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 26, fontWeight: 700, color: ktpEncrypted ? DIFA.ok : DIFA.ink }}>
                          {ktpEncrypted ? "Jaminan KTP / Kartu Pelajar Terenkripsi ✓" : "Unggah Foto KTP / Kartu Pelajar"}
                        </div>
                        <div style={{ fontSize: 19, color: ktpEncrypted ? "#2D6A4F" : DIFA.muted, marginTop: 4 }}>
                          Berkas aman, dienkripsi, dan dihapus saat kebaya kembali.
                        </div>
                      </div>
                    </div>
                    {ktpBadgePop > 0.01 && (
                      <div
                        style={{
                          marginTop: 18,
                          opacity: ktpBadgePop,
                          padding: "12px 18px",
                          borderRadius: 14,
                          backgroundColor: "#FFFFFF",
                          fontSize: 19,
                          fontWeight: 700,
                          color: DIFA.ok,
                          textAlign: "center",
                        }}
                      >
                        Privasi Terjaga · Akses Admin Tercatat
                      </div>
                    )}
                  </div>

                  <PointerCursor
                    x={s2CursorX}
                    y={s2CursorY}
                    clicking={clickPulse(sec, 11.62) || clickPulse(sec, 12.26)}
                    opacity={s2CursorOp}
                  />
                </div>

                {/* ---- STEP 03: BAYAR DP ATAU LUNAS ---- */}
                <div
                  style={{
                    width: 828,
                    padding: "30px 34px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                    position: "relative",
                  }}
                >
                  {/* Payment Methods */}
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: DIFA.ink, marginBottom: 14 }}>
                      Metode Pembayaran Tersedia
                    </div>
                    <div style={{ display: "flex", gap: 14 }}>
                      {["Transfer Bank", "QRIS", "Cash"].map((m, idx) => (
                        <div
                          key={m}
                          style={{
                            flex: 1,
                            padding: "18px 12px",
                            borderRadius: 20,
                            textAlign: "center",
                            backgroundColor: idx === 1 ? DIFA.soft : DIFA.bg,
                            border: `2px solid ${idx === 1 ? DIFA.accent : DIFA.border}`,
                            fontSize: 22,
                            fontWeight: 700,
                            color: idx === 1 ? DIFA.accent : DIFA.ink,
                          }}
                        >
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* DP vs Lunas Choice */}
                  <div style={{ display: "flex", gap: 18 }}>
                    <div
                      style={{
                        flex: 1,
                        padding: "26px 24px",
                        borderRadius: 24,
                        backgroundColor: dpSelected ? DIFA.accent : DIFA.bg,
                        border: `2px solid ${dpSelected ? DIFA.accent : DIFA.border}`,
                        color: dpSelected ? "#FFF9FB" : DIFA.ink,
                        transform: `scale(${clickPulse(sec, 13.78) ? 0.94 : 1})`,
                      }}
                    >
                      <div style={{ fontSize: 28, fontWeight: 700 }}>Bayar DP 50%</div>
                      <div
                        style={{
                          fontSize: 20,
                          marginTop: 6,
                          color: dpSelected ? "rgba(255,249,251,0.9)" : DIFA.muted,
                        }}
                      >
                        Minimal Rp 50.000
                      </div>
                    </div>
                    <div
                      style={{
                        flex: 1,
                        padding: "26px 24px",
                        borderRadius: 24,
                        backgroundColor: DIFA.bg,
                        border: `2px solid ${DIFA.border}`,
                        color: DIFA.ink,
                      }}
                    >
                      <div style={{ fontSize: 28, fontWeight: 700 }}>Bayar Lunas</div>
                      <div style={{ fontSize: 20, marginTop: 6, color: DIFA.muted }}>
                        Sekali bayar praktis
                      </div>
                    </div>
                  </div>

                  {/* Admin Verified Invoice + Fitting WA */}
                  <div
                    style={{
                      opacity: invoicePop,
                      transform: `translateY(${((1 - invoicePop) * 24).toFixed(1)}px) scale(${(0.95 + invoicePop * 0.05).toFixed(3)})`,
                      padding: "28px 30px",
                      borderRadius: 26,
                      backgroundColor: DIFA.okBg,
                      border: `2px solid ${DIFA.okBorder}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <BoutiqueIcon name="check" size={36} color={DIFA.ok} />
                      <div style={{ fontSize: 29, fontWeight: 700, color: DIFA.ok }}>
                        Pembayaran Dicek & Invoice Terbit!
                      </div>
                    </div>
                    <div style={{ fontSize: 21, lineHeight: 1.45, color: "#2D6A4F" }}>
                      Setelah DP tercatat, langsung buat <b>janji fitting lewat WhatsApp</b>. Boleh coba atau tukar model selama unit tersedia.
                    </div>
                  </div>

                  <PointerCursor
                    x={s3CursorX}
                    y={s3CursorY}
                    clicking={clickPulse(sec, 13.78)}
                    opacity={s3CursorOp}
                  />
                </div>

                {/* ---- STEP 04: AMBIL & KEMBALIKAN (JADWAL 3 HARI) ---- */}
                <div
                  style={{
                    width: 828,
                    padding: "36px 34px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: DIFA.accent }}>
                      JADWAL STANDAR 3 HARI
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.serif,
                        fontSize: 44,
                        fontWeight: 700,
                        color: DIFA.ink,
                        marginTop: 8,
                      }}
                    >
                      Nyaman Tanpa Terburu-Buru
                    </div>
                  </div>

                  {/* Visual 3-Day Timeline */}
                  <div style={{ position: "relative", padding: "24px 0" }}>
                    {/* Connecting Line */}
                    <div
                      style={{
                        position: "absolute",
                        left: 110,
                        right: 110,
                        top: 84,
                        height: 6,
                        borderRadius: 999,
                        backgroundColor: DIFA.border,
                      }}
                    >
                      <div
                        style={{
                          width: `${(lineProg * 100).toFixed(1)}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: DIFA.accent,
                        }}
                      />
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
                      {[
                        { tag: "H-1", title: "Ambil Kebaya", desc: "Lunasi sisa pembayaran saat ambil", pop: day1Pop },
                        { tag: "Hari H", title: "Hari Istimewa", desc: "Tampil anggun penuh percaya diri", pop: day2Pop },
                        { tag: "H+1", title: "Kembalikan", desc: "Sesuai tanggal di invoice", pop: day3Pop },
                      ].map((d) => (
                        <div
                          key={d.tag}
                          style={{
                            width: 235,
                            textAlign: "center",
                            opacity: d.pop,
                            transform: `translateY(${((1 - d.pop) * 24).toFixed(1)}px) scale(${(0.9 + d.pop * 0.1).toFixed(3)})`,
                          }}
                        >
                          <div
                            style={{
                              width: 120,
                              height: 120,
                              margin: "0 auto 18px auto",
                              borderRadius: 999,
                              backgroundColor: d.tag === "Hari H" ? DIFA.accent : DIFA.soft,
                              border: `4px solid ${DIFA.accent}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontFamily: FONTS.serif,
                              fontSize: 34,
                              fontWeight: 700,
                              color: d.tag === "Hari H" ? "#FFF9FB" : DIFA.accent,
                              boxShadow: "0 12px 26px rgba(141, 54, 88, 0.22)",
                            }}
                          >
                            {d.tag}
                          </div>
                          <div style={{ fontSize: 26, fontWeight: 700, color: DIFA.ink }}>{d.title}</div>
                          <div style={{ fontSize: 19, color: DIFA.muted, marginTop: 6, lineHeight: 1.35 }}>
                            {d.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* No-Wash Boutique Care Note */}
                  <div
                    style={{
                      padding: "24px 28px",
                      borderRadius: 24,
                      backgroundColor: DIFA.soft,
                      border: `2px solid ${DIFA.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                    }}
                  >
                    <BoutiqueIcon name="sparkle" size={34} color={DIFA.accent} />
                    <div>
                      <div style={{ fontSize: 25, fontWeight: 700, color: DIFA.accent }}>
                        Jangan Dicuci Sebelum atau Sesudah Dipakai!
                      </div>
                      <div style={{ fontSize: 19, color: DIFA.ink, marginTop: 4 }}>
                        Cukup kembalikan rapi — perawatan laundry sudah ditangani toko.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5 (17.47 - 21.84s): PESAN RESMI DARI MASKOT DIFA                  */}
      {/* ===================================================================== */}
      {act5Op > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act5Op,
            transform: `translateY(${act5Y.toFixed(1)}px)`,
            padding: "272px 64px 286px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 34,
          }}
        >
          {/* Header + Official Mascot Difa Spotlight */}
          <div
            style={{
              padding: "30px 32px",
              borderRadius: 34,
              backgroundColor: DIFA.surface,
              border: `2px solid ${DIFA.border}`,
              boxShadow: "0 24px 52px rgba(63, 33, 49, 0.11)",
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
          >
            <div
              style={{
                width: 240,
                height: 410,
                flexShrink: 0,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                transform: `translateY(${(Math.sin(sec * 2.8) * 6).toFixed(1)}px)`,
              }}
            >
              <Img
                src={staticFile("difa_mascot.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 16px 24px rgba(63,33,49,0.2))",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: DIFA.accent,
                  marginBottom: 10,
                }}
              >
                PESAN DARI DIFA
              </div>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  color: DIFA.ink,
                }}
              >
                Aturan Sewa{" "}
                <span style={{ fontFamily: FONTS.serifItalic, fontStyle: "italic", color: DIFA.accent }}>
                  dari Difa
                </span>
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontSize: 23,
                  lineHeight: 1.48,
                  color: DIFA.muted,
                }}
              >
                "Hai, aku Difa! Aku siapkan panduan singkat ini supaya fitting, pemakaian, dan pengembalianmu lancar."
              </div>
            </div>
          </div>

          {/* 3 Official Rule Summary Cards (18.22s, 19.00s, 19.78s) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              {
                icon: "calendar" as const,
                title: "Jadwal Tiga Hari",
                sub: "Ambil H-1 · Pakai Hari H · Kembali H+1 (mengikuti WIB)",
                t: 18.22,
              },
              {
                icon: "wallet" as const,
                title: "DP Minimal Rp 50.000",
                sub: "Fitting dengan janji via WhatsApp setelah DP tercatat",
                t: 19.0,
              },
              {
                icon: "clock" as const,
                title: "Denda Rp 50.000 / Hari",
                sub: "Kembalikan tepat waktu & jaga kain tanpa dicuci sendiri",
                t: 19.78,
              },
            ].map((rule) => {
              const p = popProgress(sec, rule.t, 0.36);
              return (
                <div
                  key={rule.title}
                  style={{
                    opacity: p,
                    transform: `translateX(${((1 - p) * 34).toFixed(1)}px)`,
                    padding: "26px 30px",
                    borderRadius: 26,
                    backgroundColor: DIFA.surface,
                    border: `2px solid ${DIFA.border}`,
                    boxShadow: "0 14px 32px rgba(63, 33, 49, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 20,
                      backgroundColor: DIFA.soft,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <BoutiqueIcon name={rule.icon} size={32} color={DIFA.accent} />
                  </div>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 700, color: DIFA.ink }}>{rule.title}</div>
                    <div style={{ fontSize: 21, color: DIFA.muted, marginTop: 4 }}>{rule.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6 (21.84 - 26.00s): DARK PLUM VELVET LUXURY BRAND FINALE          */}
      {/* ===================================================================== */}
      {act6In > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: act6In,
            transform: `scale(${act6Scale.toFixed(4)})`,
            padding: "290px 76px 290px 76px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          {/* Official Large Gold Calligraphy Logo */}
          <div
            style={{
              width: 560,
              height: 185,
              marginBottom: 32,
              transform: `scale(${(1 + bass * 0.025).toFixed(4)})`,
              filter: "drop-shadow(0 16px 32px rgba(0, 0, 0, 0.42))",
            }}
          >
            <Img
              src={staticFile("difa_logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              fontFamily: FONTS.serif,
              fontSize: 76,
              fontWeight: 700,
              color: DIFA.darkInk,
              lineHeight: 1.04,
            }}
          >
            Difa Attire
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 8,
              color: DIFA.darkAccent,
              marginTop: 10,
            }}
          >
            KEBAYA RENTAL
          </div>

          <div
            style={{
              width: 140,
              height: 2,
              backgroundColor: "rgba(239, 169, 196, 0.45)",
              margin: "34px 0",
            }}
          />

          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontStyle: "italic",
              fontSize: 44,
              color: DIFA.darkInk,
              lineHeight: 1.25,
            }}
          >
            "Anggun dalam setiap momen."
          </div>

          {/* Primary Website CTA Pill (pops cleanly at 23.10s) */}
          {(() => {
            const ctaPop = popProgress(sec, 23.08, 0.4);
            return (
              <div
                style={{
                  marginTop: 48,
                  opacity: ctaPop,
                  transform: `translateY(${((1 - ctaPop) * 24).toFixed(1)}px) scale(${(0.92 + ctaPop * 0.08).toFixed(3)})`,
                  padding: "24px 56px",
                  borderRadius: 999,
                  backgroundColor: DIFA.darkAccent,
                  color: DIFA.darkAccentText,
                  fontFamily: FONTS.sans,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  boxShadow: "0 20px 44px rgba(0, 0, 0, 0.42)",
                }}
              >
                difaattire.biz.id
              </div>
            );
          })()}

          <div
            style={{
              marginTop: 26,
              fontSize: 24,
              color: DIFA.darkMuted,
              lineHeight: 1.45,
            }}
          >
            Cek jadwal, pilih kebaya & sewa langsung dari ponselmu
          </div>

          <div
            style={{
              marginTop: 36,
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: DIFA.darkSurface,
              border: `1.5px solid ${DIFA.darkBorder}`,
              fontSize: 22,
              fontWeight: 700,
              color: DIFA.darkAccent,
              letterSpacing: 1,
            }}
          >
            Instagram & TikTok · @difamakeup__
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
