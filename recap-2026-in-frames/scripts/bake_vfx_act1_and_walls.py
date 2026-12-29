"""
True Pixel-Level Optical VFX Engine for Act 1 (0.00s - 3.15s, 189 frames @ 1920x1080 60fps)
and Staggered-Ignition Live 60fps 3D Video Walls (24 simultaneous playing videos).

Effects implemented directly at pixel level via OpenCV + NumPy:
  1. Spherical macro barrel-lens curvature remap (exact convex dome of ref_1.2s & ref_2.4s)
  2. Physical shrinking square RGB sub-pixel phosphor lattice (R|G|B vertical capsules inside dark square grid)
  3. True circular-aperture disc bokeh depth-of-field gradient on the curved right crescent + scattered pixel clusters
  4. Optical radial chromatic aberration (RGB fringe split) + phosphor bloom halation + 35mm grain
  5. True 28-sample pixel radial zoom motion blur (exact hyperspace pullback of ref_2.8s)
  6. Staggered per-monitor power-on flicker + bloom ignition radiating outward from the hero monitor (ref_exact_2_4s)
"""

import math
import os
import subprocess
import numpy as np
import cv2

ROOT = r"d:\kontenvideo IG\recap-2026-in-frames"
CLIPS_DIR = os.path.join(ROOT, "public", "clips")
WALLS_DIR = os.path.join(ROOT, "public", "walls")
PHOTOS_DIR = os.path.join(ROOT, "public", "photos")
VFX_DIR = os.path.join(ROOT, "public", "vfx")
QA_DIR = r"C:\Users\HP\.gemini\antigravity\brain\5a292930-86a0-4575-9855-bb1204d652dd\scratch\recap2026_qa\v3_vfx"

os.makedirs(VFX_DIR, exist_ok=True)
os.makedirs(QA_DIR, exist_ok=True)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    t = max(0.0, min(1.0, (x - edge0) / max(1e-6, edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)


def make_disc_kernel(radius: int) -> np.ndarray:
    r = max(1, int(radius))
    y, x = np.ogrid[-r : r + 1, -r : r + 1]
    mask = (x * x + y * y) <= (r * r)
    k = mask.astype(np.float32)
    k /= k.sum()
    return k


def apply_radial_zoom_blur(img: np.ndarray, strength: float, samples: int = 24) -> np.ndarray:
    """True multi-sample pixel radial zoom blur streaking image pixels radially from center."""
    if strength <= 0.002:
        return img
    h, w = img.shape[:2]
    cx, cy = w * 0.5, h * 0.5
    acc = img.astype(np.float32)
    w_sum = 1.0
    for s in range(1, samples):
        frac = s / float(samples)
        scale = 1.0 + strength * frac
        # Scale around center using fast OpenCV warpAffine
        M = np.array(
            [
                [scale, 0.0, cx * (1.0 - scale)],
                [0.0, scale, cy * (1.0 - scale)],
            ],
            dtype=np.float32,
        )
        warped = cv2.warpAffine(img, M, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        wt = (1.0 - frac * 0.65)
        acc += warped.astype(np.float32) * wt
        w_sum += wt
    return np.clip(acc / w_sum, 0, 255).astype(np.uint8)


def apply_chromatic_aberration(img: np.ndarray, shift_px: float) -> np.ndarray:
    """Radial optical chromatic aberration: slightly expand R, shrink B."""
    if shift_px <= 0.2:
        return img
    h, w = img.shape[:2]
    cx, cy = w * 0.5, h * 0.5
    s_r = 1.0 + (shift_px * 2.0) / w
    s_b = 1.0 - (shift_px * 2.0) / w
    Mr = np.array([[s_r, 0.0, cx * (1.0 - s_r)], [0.0, s_r, cy * (1.0 - s_r)]], dtype=np.float32)
    Mb = np.array([[s_b, 0.0, cx * (1.0 - s_b)], [0.0, s_b, cy * (1.0 - s_b)]], dtype=np.float32)
    out = img.copy()
    # OpenCV BGR order: 0=B, 1=G, 2=R
    out[:, :, 2] = cv2.warpAffine(img[:, :, 2], Mr, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    out[:, :, 0] = cv2.warpAffine(img[:, :, 0], Mb, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return out


def bake_act1_rgb_led_vfx():
    print("=== 1. BAKING TRUE OPTICAL VFX ACT 1 (192 frames @ 1920x1080 60fps) ===")
    W, H = 1920, 1080
    N_FRAMES = 192  # 0.00s - 3.20s

    # Read hero monitor feed frames
    src_vid = os.path.join(WALLS_DIR, "hero_monitor_feed_60fps.mp4")
    cap = cv2.VideoCapture(src_vid)
    src_frames = []
    for _ in range(N_FRAMES + 10):
        ok, fr = cap.read()
        if not ok:
            break
        src_frames.append(cv2.resize(fr, (W, H), interpolation=cv2.INTER_LINEAR))
    cap.release()
    assert len(src_frames) >= N_FRAMES, f"Only {len(src_frames)} frames in hero_monitor_feed"

    # Precompute normalized coordinates for spherical barrel lens distortion + 3D tilt + organic crescent mask
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx - W * 0.5) / (W * 0.5)  # [-1, 1]
    ny = (yy - H * 0.5) / (H * 0.5)  # [-1, 1]
    r2 = nx * nx + ny * ny

    # Deterministic per-cell random threshold grid for scattered pixel-cluster edge (64 x 36 macro cells)
    rng = np.random.default_rng(2026)
    C_W, C_H = 68, 38
    gy, gx = np.mgrid[0:C_H, 0:C_W].astype(np.float32)
    # Center dome left-of-center (0.38 width) so iconic dark void + sparkling bokeh crescent arcs across right!
    dist_grid = np.hypot((gx / C_W - 0.34) * 1.48, (gy / C_H - 0.50) * 1.15)
    jitter_grid = (rng.random((C_H, C_W)).astype(np.float32) - 0.5) * 0.36
    thresh_grid = np.clip(dist_grid + jitter_grid, 0.03, 1.8)
    # Also compute pixel-center distance for bokeh gradient on the right side
    right_bokeh_blend = np.clip((nx - 0.08) / 0.62, 0.0, 1.0)
    right_bokeh_blend = (right_bokeh_blend * right_bokeh_blend * (3.0 - 2.0 * right_bokeh_blend))[:, :, None]

    # Precompute circular bokeh disc kernel (15px diameter glowing cinema lens bokeh!)
    bokeh_k = make_disc_kernel(8)
    bokeh_k_large = make_disc_kernel(13)

    # Open FFmpeg pipe for lossless-grade 60fps MP4 output
    out_mp4 = os.path.join(VFX_DIR, "act1_rgb_led_warp_60fps.mp4")
    proc = subprocess.Popen(
        [
            "ffmpeg", "-y", "-v", "error",
            "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "bgr24",
            "-s", f"{W}x{H}", "-r", "60", "-i", "-",
            "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-pix_fmt", "yuv420p",
            "-g", "15", "-movflags", "+faststart", out_mp4,
        ],
        stdin=subprocess.PIPE,
    )

    for f in range(N_FRAMES):
        t = f / 60.0  # seconds

        # 1) Organic wave radius:
        #    0.0s - 0.15s: pitch black
        #    0.15s - 0.90s: blooms out from behind "2026"
        #    0.90s - 2.45s: holds dramatic curved bokeh crescent on right while shrinking pixels!
        #    2.45s - 2.95s: fills rapidly as radial zoom blur explodes!
        if f < 8:
            wave_r = 0.0
        elif f < 56:
            p = smoothstep(8, 56, f)
            wave_r = 0.05 + p * 0.54
        elif f < 146:
            p = smoothstep(56, 146, f)
            wave_r = 0.59 + p * 0.28
        else:
            p = smoothstep(146, 174, f)
            wave_r = 0.87 + p * 0.95

        # 2) Macro RGB square pixel size shrinks smoothly as camera pulls away from screen glass
        #    f=10: 54px chunky square RGB tiles (ref_1.2s) -> f=72: 34px -> f=144: 13px (ref_2.4s) -> f=178: 4px
        p_zoom = smoothstep(8, 172, f)
        cell_px = 52.0 * ((1.0 - p_zoom) ** 1.35) + 4.5

        # 3) Curved spherical barrel distortion + 3D macro perspective tilt (straightens by f170)
        tilt_p = 1.0 - smoothstep(10, 166, f)
        k_barrel = 0.28 * tilt_p + 0.04  # strong convex macro dome like ref_1.2s & ref_2.4s!
        yaw = 0.34 * tilt_p              # angled left-forward perspective tilt
        pitch = -0.07 * tilt_p

        # Apply perspective + spherical barrel warp coordinates
        denom = np.maximum(0.45, 1.0 + nx * yaw + ny * pitch)
        px = nx / denom
        py = ny / denom
        pr2 = px * px + py * py
        barrel = 1.0 + k_barrel * pr2
        sx = (px * barrel * (0.86 + 0.18 * (1.0 - tilt_p)) * 0.5 + 0.5) * W
        sy = (py * barrel * (0.86 + 0.18 * (1.0 - tilt_p)) * 0.5 + 0.5) * H

        # Sample source video boosted for vivid phosphor luminance
        base = cv2.remap(src_frames[f], sx.astype(np.float32), sy.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(2, 2, 5))
        # Warm golden-amber center luminance boost matching ref_1.2s & ref_2.4s
        base_f = base.astype(np.float32) / 255.0
        # Slight warm contrast boost
        base_f = np.clip((base_f - 0.5) * 1.24 + 0.54, 0.0, 1.0)
        base_f[:, :, 2] = np.clip(base_f[:, :, 2] * 1.15, 0.0, 1.0)  # R warm
        base_f[:, :, 1] = np.clip(base_f[:, :, 1] * 1.06, 0.0, 1.0)  # G

        # 4) Build exact physical square RGB sub-pixel phosphor lattice in warped screen space!
        # Quantize source color per LED square cell so each LED triad illuminates cleanly as 1 real LED pixel!
        u_cell = sx / cell_px
        v_cell = sy / cell_px
        fu = u_cell - np.floor(u_cell)  # [0, 1) inside each square cell
        fv = v_cell - np.floor(v_cell)  # [0, 1) inside each square cell

        # Pixelated sample at cell centers for true discrete LED look
        cx_sample = (np.floor(u_cell) + 0.5) * cell_px
        cy_sample = (np.floor(v_cell) + 0.5) * cell_px
        cell_rgb = cv2.remap(
            (base_f * 255.0).astype(np.uint8),
            cx_sample.astype(np.float32),
            cy_sample.astype(np.float32),
            cv2.INTER_NEAREST,
            borderMode=cv2.BORDER_CONSTANT,
            borderValue=(0, 0, 0),
        ).astype(np.float32) / 255.0

        # Blend between discrete RGB LED matrix and crisp image as we pull away (f144 -> f176)
        led_mix = 1.0 - smoothstep(142, 174, f)
        if led_mix > 0.01:
            # Square LED mask: dark border top/bottom (fv in [0.10, 0.90]), 3 tight vertical R|G|B capsules
            v_bar = ((fv >= 0.10) & (fv <= 0.90)).astype(np.float32)
            r_bar = ((fu >= 0.08) & (fu <= 0.34)).astype(np.float32) * v_bar
            g_bar = ((fu >= 0.37) & (fu <= 0.63)).astype(np.float32) * v_bar
            b_bar = ((fu >= 0.66) & (fu <= 0.92)).astype(np.float32) * v_bar

            # Phosphor brightness boost (x2.2 so sub-pixels glow brightly like real OLED macro!)
            led_img = np.zeros_like(base_f)
            led_img[:, :, 2] = np.clip(cell_rgb[:, :, 2] * 2.25 * r_bar + cell_rgb[:, :, 2] * 0.18 * v_bar, 0.0, 1.0)
            led_img[:, :, 1] = np.clip(cell_rgb[:, :, 1] * 2.15 * g_bar + cell_rgb[:, :, 1] * 0.16 * v_bar, 0.0, 1.0)
            led_img[:, :, 0] = np.clip(cell_rgb[:, :, 0] * 2.35 * b_bar + cell_rgb[:, :, 0] * 0.18 * v_bar, 0.0, 1.0)

            composed = led_img * led_mix + base_f * (1.0 - led_mix)
        else:
            composed = base_f

        # 5) Apply organic scattered-pixel reveal mask (in warped coordinates so pixels curve with dome!)
        mask_small = np.clip((wave_r - thresh_grid) / 0.09, 0.0, 1.0)
        # Upsample with NEAREST to keep crisp sparkling square pixel blocks on the advancing crescent!
        mask_px = cv2.resize(mask_small, (W, H), interpolation=cv2.INTER_NEAREST)
        mask_warped = cv2.remap(mask_px, sx.astype(np.float32), sy.astype(np.float32), cv2.INTER_NEAREST, borderMode=cv2.BORDER_CONSTANT, borderValue=0.0)
        composed *= mask_warped[:, :, None]

        frame_u8 = np.clip(composed * 255.0, 0, 255).astype(np.uint8)

        # 6) True circular-aperture bokeh depth-of-field on the curved right crescent (ref_1.2s & ref_2.4s!)
        bokeh_strength = 1.0 - smoothstep(145, 174, f)
        if bokeh_strength > 0.02 and wave_r > 0.01:
            # Convolve bright pixel clusters with real circular bokeh disc kernel
            bokeh_pass = cv2.filter2D(frame_u8, -1, bokeh_k_large if f < 100 else bokeh_k)
            # Boost specular bokeh orbs slightly so right-side dots sparkle brightly like ref_1.2s!
            bokeh_pass = np.clip(bokeh_pass.astype(np.float32) * 1.48, 0, 255).astype(np.uint8)
            alpha_b = right_bokeh_blend * bokeh_strength
            frame_u8 = np.clip(
                frame_u8.astype(np.float32) * (1.0 - alpha_b) + bokeh_pass.astype(np.float32) * alpha_b,
                0, 255
            ).astype(np.uint8)

        # 7) Optical phosphor halation bloom (subtle glowing light bleed around bright LEDs)
        small_bloom = cv2.resize(frame_u8, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
        small_bloom = cv2.GaussianBlur(small_bloom, (0, 0), sigmaX=7.0)
        bloom = cv2.resize(small_bloom, (W, H), interpolation=cv2.INTER_LINEAR)
        frame_u8 = np.clip(frame_u8.astype(np.float32) + bloom.astype(np.float32) * 0.42, 0, 255).astype(np.uint8)

        # 8) Optical chromatic aberration (stronger during macro LED and zoom burst!)
        ca_px = 3.2 * (1.0 - smoothstep(120, 175, f)) + 5.5 * smoothstep(140, 166, f) * (1.0 - smoothstep(166, 190, f))
        frame_u8 = apply_chromatic_aberration(frame_u8, ca_px)

        # 9) TRUE 26-SAMPLE PIXEL RADIAL ZOOM MOTION BLUR (exact ref_2.8s hyperspace pullback!)
        # Peaks strongly at f156-f174 (2.60s - 2.90s), smoothly ramps in from f138 and clears cleanly by f190!
        zoom_blur_amt = smoothstep(136, 162, f) * (1.0 - smoothstep(172, 191, f)) * 0.42
        if zoom_blur_amt > 0.004:
            # Apply radial blur strongly around perimeter, leaving central subject legible like ref_2.8s!
            blurred_rad = apply_radial_zoom_blur(frame_u8, zoom_blur_amt, samples=22)
            rad_mask = np.clip((np.hypot(nx * 0.95, ny * 1.15) - 0.16) / 0.55, 0.22, 1.0)[:, :, None]
            frame_u8 = np.clip(
                frame_u8.astype(np.float32) * (1.0 - rad_mask) + blurred_rad.astype(np.float32) * rad_mask,
                0, 255
            ).astype(np.uint8)

        # 10) Subtle cinema vignette + 35mm film grain
        vig = np.clip(1.0 - r2 * 0.24, 0.45, 1.0)[:, :, None]
        grain = (rng.integers(-6, 7, size=(H // 2, W // 2, 1), dtype=np.int16))
        grain_full = cv2.resize(grain, (W, H), interpolation=cv2.INTER_NEAREST)[:, :, None]
        frame_u8 = np.clip(frame_u8.astype(np.float32) * vig + grain_full, 0, 255).astype(np.uint8)

        proc.stdin.write(frame_u8.tobytes())

        if f in (36, 72, 120, 144, 166, 180):
            cv2.imwrite(os.path.join(QA_DIR, f"act1_f{f:04d}.png"), frame_u8)

    proc.stdin.close()
    proc.wait()
    assert proc.returncode == 0, "Act 1 ffmpeg pipe failed"
    print(f"  Baked act1_rgb_led_warp_60fps.mp4: {round(os.path.getsize(out_mp4)/(1024*1024), 2)} MB")


def bake_staggered_ignition_walls():
    """
    Bake BOTH 3D Corner Room Live Video Walls (11.2s @ 60fps = 672 frames, starting at timeline f140)
    with TRUE INDIVIDUAL STAGGERED MONITOR IGNITION & POWER-ON FLICKER BLOOM (f180 -> f250),
    exact match to ref_exact_2_4s.png Rows 6-9!
    """
    print("=== 2. BAKING STAGGERED-IGNITION LIVE 60FPS 3D VIDEO WALLS (24 LIVE MONITORS) ===")
    N = 672  # 11.2s @ 60fps (covers timeline f140 .. f812)

    def load_tile_frames(src_path, tw, th, is_video):
        frames = []
        if is_video:
            cap = cv2.VideoCapture(src_path)
            while len(frames) < N:
                ok, fr = cap.read()
                if not ok:
                    if not frames:
                        break
                    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
                    continue
                # Cover crop to exact (tw, th)
                sh, sw = fr.shape[:2]
                scale = max(tw / sw, th / sh)
                nw, nh = int(round(sw * scale)), int(round(sh * scale))
                rs = cv2.resize(fr, (nw, nh), interpolation=cv2.INTER_AREA)
                x0, y0 = (nw - tw) // 2, (nh - th) // 2
                crop = rs[y0 : y0 + th, x0 : x0 + tw]
                frames.append(crop)
            cap.release()
        else:
            im = cv2.imread(src_path)
            sh, sw = im.shape[:2]
            scale = max(tw / sw, th / sh)
            nw, nh = int(round(sw * scale)), int(round(sh * scale))
            rs = cv2.resize(im, (nw, nh), interpolation=cv2.INTER_AREA)
            x0, y0 = (nw - tw) // 2, (nh - th) // 2
            crop = rs[y0 : y0 + th, x0 : x0 + tw]
            frames = [crop]
        return frames

    def bake_wall(out_name, W, H, tile_specs):
        # tile_specs: (src, x, y, tw, th, is_vid, ignite_local_frame)
        # Note: timeline f140 = local 0; f180 (3.0s) = local 40; f240 (4.0s) = local 100
        loaded = []
        for src, x, y, tw, th, is_vid, ign_f in tile_specs:
            loaded.append((load_tile_frames(src, tw, th, is_vid), x, y, tw, th, ign_f))

        out_mp4 = os.path.join(WALLS_DIR, out_name)
        proc = subprocess.Popen(
            [
                "ffmpeg", "-y", "-v", "error",
                "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "bgr24",
                "-s", f"{W}x{H}", "-r", "60", "-i", "-",
                "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
                "-g", "15", "-movflags", "+faststart", out_mp4,
            ],
            stdin=subprocess.PIPE,
        )

        bg_base = np.full((H, W, 3), (48, 26, 36), dtype=np.uint8)  # Matte dark purple BGR (#241a30)
        for f in range(N):
            canvas = bg_base.copy()
            # Dim background wall before monitors ignite (pitch black at f<42 like ref_exact_2_4s Row 6!)
            wall_amb = smoothstep(42, 95, f)
            canvas = (canvas.astype(np.float32) * (0.08 + 0.92 * wall_amb)).astype(np.uint8)

            for frs, x, y, tw, th, ign_f in loaded:
                if f < ign_f:
                    # Unlit dark monitor glass panel before ignition!
                    canvas[y : y + th, x : x + tw] = (10, 6, 8)
                    continue
                img = frs[f % len(frs)]
                dt = f - ign_f
                if dt < 14:
                    # Authentic CRT/LED power-on flicker + bright flash settling cleanly in 14 frames!
                    if dt in (0, 1):
                        gain = 1.65
                    elif dt in (2, 3):
                        gain = 0.25
                    elif dt in (4, 5):
                        gain = 1.45
                    else:
                        gain = 1.0 + (14 - dt) * 0.035
                    lit = np.clip(img.astype(np.float32) * gain, 0, 255).astype(np.uint8)
                else:
                    lit = img
                canvas[y : y + th, x : x + tw] = lit

            # Subtle glowing optical bloom across active monitors
            if f >= 40:
                sm = cv2.resize(canvas, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
                sm = cv2.GaussianBlur(sm, (0, 0), sigmaX=5.0)
                bl = cv2.resize(sm, (W, H), interpolation=cv2.INTER_LINEAR)
                canvas = np.clip(canvas.astype(np.float32) * 0.96 + bl.astype(np.float32) * 0.24, 0, 255).astype(np.uint8)

            proc.stdin.write(canvas.tobytes())
            if f in (45, 72, 160):
                cv2.imwrite(os.path.join(QA_DIR, f"{out_name}_f{f:03d}.png"), canvas)

        proc.stdin.close()
        proc.wait()
        assert proc.returncode == 0
        print(f"  Baked {out_name}: {round(os.path.getsize(out_mp4)/(1024*1024), 2)} MB")

    hero_mon = os.path.join(WALLS_DIR, "hero_monitor_feed_60fps.mp4")

    # BACK-LEFT WALL (1320 x 680): Hero monitor ALWAYS lit (ign_f=0), neighbors ignite outward f44 -> f86!
    left_specs = [
        (hero_mon,                             464, 10, 468, 378, True, 0),   # Hero monitor ALWAYS ON!
        (os.path.join(CLIPS_DIR, "v14.mp4"),   942, 10, 178, 378, True, 44),  # Adjacent right ignites FIRST!
        (os.path.join(CLIPS_DIR, "v04.mp4"),   264, 10, 190, 378, True, 50),  # Adjacent left ignites next!
        (os.path.join(CLIPS_DIR, "v12.mp4"),   648, 398, 324, 272, True, 55), # Directly below hero
        (os.path.join(CLIPS_DIR, "v15.mp4"),   334, 398, 304, 272, True, 60),
        (os.path.join(CLIPS_DIR, "v19.mp4"),  1130, 10, 180, 184, True, 64),
        (os.path.join(CLIPS_DIR, "v30.mp4"),  1130, 204, 180, 184, True, 68),
        (os.path.join(CLIPS_DIR, "v02.mp4"),   982, 398, 328, 272, True, 72),
        (os.path.join(CLIPS_DIR, "v13.mp4"),    10, 10, 244, 184, True, 76),
        (os.path.join(CLIPS_DIR, "v17.mp4"),    10, 204, 244, 184, True, 80),
        (os.path.join(CLIPS_DIR, "v08.mp4"),    10, 398, 314, 272, True, 84),
    ]
    bake_wall("wall_back_left_v3_60fps.mp4", 1320, 680, left_specs)

    # RIGHT WALL (1040 x 920): Monitors ignite wave-by-wave outward from the V-corner (f56 -> f104)!
    right_specs = [
        (os.path.join(CLIPS_DIR, "v21.mp4"),   10, 10, 300, 286, True, 56),
        (os.path.join(CLIPS_DIR, "v20.mp4"),   10, 306, 210, 290, True, 62),
        (os.path.join(CLIPS_DIR, "v05.mp4"),  320, 10, 168, 286, True, 66),
        (os.path.join(CLIPS_DIR, "v09.mp4"),   10, 606, 290, 304, True, 70),
        (os.path.join(CLIPS_DIR, "v28.mp4"),  230, 306, 210, 290, True, 74),
        (os.path.join(CLIPS_DIR, "v22.mp4"),  498, 10, 168, 286, True, 78),
        (os.path.join(PHOTOS_DIR, "p30.jpg"), 450, 306, 340, 290, False, 82),
        (os.path.join(CLIPS_DIR, "v11.mp4"),  310, 606, 210, 304, True, 86),
        (os.path.join(CLIPS_DIR, "v18.mp4"),  676, 10, 168, 286, True, 90),
        (os.path.join(PHOTOS_DIR, "p22.jpg"), 530, 606, 280, 304, False, 93),
        (os.path.join(CLIPS_DIR, "v26.mp4"),  854, 10, 176, 286, True, 96),
        (os.path.join(CLIPS_DIR, "v29.mp4"),  800, 306, 230, 290, True, 99),
        (os.path.join(CLIPS_DIR, "v16.mp4"),  820, 606, 210, 304, True, 102),
    ]
    bake_wall("wall_right_v3_60fps.mp4", 1040, 920, right_specs)
    print("ACT1_AND_STAGGERED_WALLS_V3_COMPLETE")


if __name__ == "__main__":
    bake_act1_rgb_led_vfx()
    bake_staggered_ignition_walls()
