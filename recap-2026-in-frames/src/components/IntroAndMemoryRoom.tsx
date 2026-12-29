import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { DROP_FRAME } from "../data/montageSchedule";

interface FloatingPanelSpec {
  readonly id: string;
  readonly kind: "video" | "photo";
  readonly src: string;
  readonly focal: string;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  readonly blur: number;
  readonly rotateY: number;
  readonly rotateZ: number;
  readonly enterDx: number;
  readonly enterDy: number;
  readonly parallaxX: number;
  readonly parallaxY: number;
}

const FG_CLIP_LOOP_FRAMES = 240;

/**
 * 8 floating out-of-focus foreground screens positioned around the lens perimeter,
 * including 2 LIVE MOVING VIDEOS on the largest left/right bokeh panels for authentic 3D depth!
 */
const FLOATING_FG_PANELS: readonly FloatingPanelSpec[] = [
  {
    id: "fg-left-tall",
    kind: "video",
    src: "clips/v04.mp4",
    focal: "50% 45%",
    left: -40,
    top: 10,
    width: 220,
    height: 625,
    blur: 5.5,
    rotateY: 22,
    rotateZ: -1.5,
    enterDx: -280,
    enterDy: -40,
    parallaxX: 44,
    parallaxY: -24,
  },
  {
    id: "fg-left-low",
    kind: "photo",
    src: "photos/p41.jpg",
    focal: "50% 45%",
    left: 200,
    top: 785,
    width: 200,
    height: 260,
    blur: 3.5,
    rotateY: 16,
    rotateZ: 1.5,
    enterDx: -220,
    enterDy: 190,
    parallaxX: 32,
    parallaxY: 28,
  },
  {
    id: "fg-left-bot",
    kind: "photo",
    src: "photos/p30.jpg",
    focal: "50% 50%",
    left: -32,
    top: 660,
    width: 214,
    height: 445,
    blur: 6.5,
    rotateY: 24,
    rotateZ: -1,
    enterDx: -280,
    enterDy: 160,
    parallaxX: 46,
    parallaxY: 30,
  },
  {
    id: "fg-top-left",
    kind: "photo",
    src: "photos/p44.jpg",
    focal: "50% 50%",
    left: 410,
    top: -112,
    width: 380,
    height: 158,
    blur: 4.5,
    rotateY: 6,
    rotateZ: 0,
    enterDx: -50,
    enterDy: -210,
    parallaxX: 20,
    parallaxY: -26,
  },
  {
    id: "fg-top-right",
    kind: "photo",
    src: "photos/p47.jpg",
    focal: "50% 40%",
    left: 1170,
    top: -108,
    width: 390,
    height: 158,
    blur: 4.5,
    rotateY: -14,
    rotateZ: 0,
    enterDx: 70,
    enterDy: -210,
    parallaxX: -22,
    parallaxY: -26,
  },
  {
    id: "fg-right-tall",
    kind: "video",
    src: "clips/v05.mp4",
    focal: "50% 52%",
    left: 1730,
    top: -15,
    width: 232,
    height: 565,
    blur: 5.5,
    rotateY: -24,
    rotateZ: 1.5,
    enterDx: 300,
    enterDy: -50,
    parallaxX: -46,
    parallaxY: -26,
  },
  {
    id: "fg-right-low",
    kind: "photo",
    src: "photos/p54.jpg",
    focal: "50% 44%",
    left: 1482,
    top: 788,
    width: 208,
    height: 298,
    blur: 3.5,
    rotateY: -18,
    rotateZ: -1.5,
    enterDx: 240,
    enterDy: 195,
    parallaxX: -34,
    parallaxY: 26,
  },
  {
    id: "fg-right-bot",
    kind: "photo",
    src: "photos/p05.jpg",
    focal: "50% 26%",
    left: 1734,
    top: 565,
    width: 228,
    height: 545,
    blur: 6.5,
    rotateY: -25,
    rotateZ: 1,
    enterDx: 300,
    enterDy: 175,
    parallaxX: -48,
    parallaxY: 32,
  },
];

/**
 * Inner 3D Corner Studio Room stage (runs inside CameraMotionBlur during the f166-f254 whip-pullout!).
 */
const MemoryCornerRoomStage: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / 60;

  // Rapid camera whip-out from Hero Monitor (641, 160) on Back-Left Wall -> Full 3D V-Corner Studio Room
  const flyOutT = interpolate(frame, [164, 244], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.14, 1, 0.28, 1),
  });

  // Continuous slow cinema dolly pull-back from 4.0s -> 13.52s
  const dollyScale = interpolate(frame, [244, DROP_FRAME], [1.08, 0.975], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Pre-drop subtle zoom punch right before the 13.52s orchestral boom
  const preDropPunch = interpolate(frame, [DROP_FRAME - 12, DROP_FRAME], [1, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const roomScale =
    interpolate(flyOutT, [0, 1], [3.18, 1.08], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    (frame > 244 ? dollyScale / 1.08 : 1) *
    preDropPunch;

  // Lock upper-left hero monitor (641, 160) dead-center at flyOutT=0 via scale() BEFORE translate3d()
  const flyX = interpolate(flyOutT, [0, 1], [319, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flyY = interpolate(flyOutT, [0, 1], [380, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flyRotZ = interpolate(flyOutT, [0, 0.55, 1], [-5.4, -1.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Organic multi-frequency handheld gimbal breathing (eliminates any stiff mechanical feel!)
  const floatBlend = interpolate(frame, [225, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gimbalX = (Math.sin(sec * 0.68) * 11 + Math.cos(sec * 1.18) * 5) * floatBlend;
  const gimbalY = (Math.cos(sec * 0.56) * 8 + Math.sin(sec * 1.04) * 4) * floatBlend;
  const gimbalRot = Math.sin(sec * 0.48) * 0.48 * floatBlend;

  // Studio wall illumination rises from pitch black as staggered monitors ignite (f182 -> f248, exact ref_exact_2_4s!)
  const wallAmbLight = interpolate(frame, [182, 248], [0.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Lower-center walking hero emerges organically out of room shadow as monitors light up (f188 -> f246)
  const heroReveal = interpolate(frame, [188, 246], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Foreground floating screens sweep in fast from outside the lens (f210 -> f276)
  const fgEnter = interpolate(frame, [206, 274], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const fgDrift = interpolate(frame, [240, DROP_FRAME], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040308", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${roomScale.toFixed(4)}) rotate(${(flyRotZ + gimbalRot).toFixed(3)}deg) translate3d(${(flyX + gimbalX).toFixed(2)}px, ${(flyY + gimbalY).toFixed(2)}px, 0px)`,
          transformOrigin: "50% 50%",
        }}
      >
        {/* Asymmetric Matte Dark-Purple Architectural Corner Studio Backdrop (pitch black until monitors ignite!) */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, #191129 0%, #4a346a 34%, #5e4480 59.5%, #2a1c42 60.5%, #3c2a5a 80%, #140d22 100%)",
            opacity: wallAmbLight,
          }}
        />
        {/* Vertical V-corner architectural shadow crease at x = 60% (1152px) */}
        <div
          style={{
            position: "absolute",
            left: 1146,
            top: 0,
            width: 14,
            height: 1080,
            background:
              "linear-gradient(90deg, rgba(8,5,16,0) 0%, rgba(8,5,16,0.78) 48%, rgba(170,135,230,0.24) 60%, rgba(8,5,16,0) 100%)",
            opacity: wallAmbLight,
            pointerEvents: "none",
          }}
        />
        {/* Grounded lower studio shadow */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 520,
            background:
              "linear-gradient(180deg, rgba(10,6,18,0) 0%, rgba(8,5,15,0.8) 58%, rgba(4,3,9,0.98) 100%)",
            opacity: wallAmbLight,
            pointerEvents: "none",
          }}
        />

        {/* BACK-LEFT ANGLED 3D LIVE VIDEO WALL (11 simultaneous live 60fps videos with staggered monitor ignition!) */}
        <div
          style={{
            position: "absolute",
            left: 68,
            top: 12,
            width: 1084,
            height: 505,
            perspective: "1450px",
            perspectiveOrigin: "1084px 528px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transformOrigin: "100% 50%",
              transform: "rotateY(14deg)",
              borderRadius: 4,
              overflow: "hidden",
              boxShadow: `0 26px 72px rgba(175, 130, 255, ${(0.38 * wallAmbLight).toFixed(3)}), 0 10px 30px rgba(0, 0, 0, 0.86)`,
            }}
          >
            <Sequence from={140} layout="none">
              <OffthreadVideo
                src={staticFile("walls/wall_back_left_v3_60fps.mp4")}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                }}
              />
            </Sequence>
          </div>
        </div>

        {/* RIGHT ANGLED 3D LIVE VIDEO WALL (13 simultaneous live 60fps videos with staggered ignition!) */}
        <div
          style={{
            position: "absolute",
            left: 1152,
            top: 6,
            width: 790,
            height: 755,
            perspective: "1450px",
            perspectiveOrigin: "-192px 534px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transformOrigin: "0% 50%",
              transform: "rotateY(-36deg)",
              borderRadius: 4,
              overflow: "hidden",
              boxShadow: `0 26px 72px rgba(165, 120, 255, ${(0.36 * wallAmbLight).toFixed(3)}), 0 10px 32px rgba(0, 0, 0, 0.88)`,
            }}
          >
            <Sequence from={140} layout="none">
              <OffthreadVideo
                src={staticFile("walls/wall_right_v3_60fps.mp4")}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                }}
              />
            </Sequence>
          </div>
        </div>

        {/* LOWER-CENTER BORDERLESS OPEN HERO STAGE: User's Real Hero Video (clear of Right Wall monitors!) */}
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 400,
            width: 870,
            height: 688,
            opacity: heroReveal,
            overflow: "hidden",
            WebkitMaskImage:
              "radial-gradient(ellipse 50% 56% at 50% 60%, black 52%, rgba(0,0,0,0.88) 70%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 50% 56% at 50% 60%, black 52%, rgba(0,0,0,0.88) 70%, transparent 96%)",
          }}
        >
          <OffthreadVideo
            src={staticFile("hero-sitting-60fps.mp4")}
            muted
            startFrom={36}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 56%",
              filter: "contrast(1.14) saturate(1.08) brightness(0.94)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(96, 62, 155, 0.3) 0%, rgba(25, 16, 44, 0.08) 38%, rgba(8, 5, 16, 0.48) 100%)",
              mixBlendMode: "soft-light",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* 8 FLOATING OUT-OF-FOCUS FOREGROUND SCREENS (2 live videos + 6 photos gliding with deep 3D parallax!) */}
      {fgEnter > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 18, overflow: "hidden" }}>
          {FLOATING_FG_PANELS.map((panel) => {
            const tx =
              (1 - fgEnter) * panel.enterDx +
              (fgDrift - 0.5) * panel.parallaxX +
              gimbalX * 1.8;
            const ty =
              (1 - fgEnter) * panel.enterDy +
              (fgDrift - 0.5) * panel.parallaxY +
              gimbalY * 1.8;
            return (
              <div
                key={panel.id}
                style={{
                  position: "absolute",
                  left: panel.left,
                  top: panel.top,
                  width: panel.width,
                  height: panel.height,
                  perspective: "900px",
                  opacity: fgEnter * 0.94,
                  transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px)`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 8,
                    overflow: "hidden",
                    border: "4px solid #161124",
                    backgroundColor: "#0c0914",
                    transform: `rotateY(${panel.rotateY}deg) rotateZ(${panel.rotateZ}deg)`,
                    filter: `blur(${panel.blur}px) brightness(0.86) contrast(1.1)`,
                    boxShadow:
                      "0 14px 40px rgba(0, 0, 0, 0.88), 0 0 24px rgba(155, 115, 235, 0.25)",
                  }}
                >
                  {panel.kind === "video" ? (
                    <Sequence from={180} layout="none">
                      <Loop durationInFrames={FG_CLIP_LOOP_FRAMES} layout="none">
                        <OffthreadVideo
                          src={staticFile(panel.src)}
                          muted
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: panel.focal,
                          }}
                        />
                      </Loop>
                    </Sequence>
                  ) : (
                    <Img
                      src={staticFile(panel.src)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: panel.focal,
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* Cinema vignette uniting room depth */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 84% 82% at 50% 50%, rgba(0,0,0,0) 46%, rgba(4,3,8,0.62) 100%)",
          opacity: wallAmbLight,
          pointerEvents: "none",
          zIndex: 22,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Continuous True-VFX Act 1 + Act 2 (0.00s - 13.52s, f0 - f811):
 * - f0 - f188: True OpenCV/NumPy optical barrel-lens RGB LED + circular bokeh + 22-sample pixel radial zoom blur
 * - f166 - f258: 3D Corner Room whip-out wrapped in genuine 270-degree CameraMotionBlur + staggered monitor ignition
 * - f258 - f811: Living 3D V-Corner Studio Room with 24 live playing videos + handheld cinema float + 8 bokeh FG screens
 */
export const IntroAndMemoryRoom: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= DROP_FRAME) {
    return null;
  }

  // Smooth handoff from optical radial-zoom-blur Act 1 into the 3D Corner Room whip-out
  const act1Opacity = interpolate(frame, [168, 188], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#020205", overflow: "hidden" }}>
      {/* Act 2 3D Corner Room (exact integer 60fps frames; 270-deg shutter motion blur applied in VFX post-pass) */}
      {frame >= 164 && <MemoryCornerRoomStage />}

      {/* Act 1 True Optical Barrel-Lens RGB LED + Circular Bokeh + 22-Sample Radial Zoom Blur */}
      {frame < 190 && act1Opacity > 0.005 && (
        <AbsoluteFill style={{ opacity: act1Opacity, zIndex: 35, pointerEvents: "none" }}>
          <OffthreadVideo
            src={staticFile("vfx/act1_rgb_led_warp_60fps.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
