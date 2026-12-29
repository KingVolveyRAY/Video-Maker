"""
True 1:1 Reference-Cadence Ultra-Fast Rolling-Shutter Wave Montage & Optical Bokeh Outro
for Act 3 & Act 4 (13.517s - 28.100s, frames 811..1686 = 875 frames @ 1920x1080 60fps).

Forensically matched to reference-2026-in-frames.mp4 (ref_exact_13_15s.png):
  - Continuous LEFT -> MIDDLE -> RIGHT 3-column rolling-shutter wave stepping every 2-3 frames
    (~24 column flips/second = ~275 individual column swaps across 12.3 seconds!)
  - Alternates:
      1) TRIPTYCH WAVE: 3 distinct live 60fps user videos/photos popping in L -> M -> R
      2) FULL-FRAME WIPE WAVE: 1 wide live 60fps user video/photo wiping across L -> M -> R
         until all 3 columns seamlessly unite into a full-frame shot for 5-7 frames!
  - True Cinema VFX per frame:
      * 1-frame vertical shutter motion blur + micro zoom snap on each column flip
      * Major orchestral bass-drop hits: RGB chromatic aberration split + exposure punch flash
      * Deep-shadow Teal-and-Orange concert cinema LUT + optical highlight bloom/halation + 35mm grain + vignette
  - Act 4 (25.88s - 28.10s, final 133 frames):
      * Live moving OASE III PTKIN 2026 cheering crowd video (v21) defocusing smoothly through a
        TRUE CIRCULAR LENS BOKEH APERTURE KERNEL with glowing specular bokeh highlights into black!
"""

import os
import subprocess
import numpy as np
import cv2

ROOT = r"d:\kontenvideo IG\recap-2026-in-frames"
CLIPS_DIR = os.path.join(ROOT, "public", "clips")
PHOTOS_DIR = os.path.join(ROOT, "public", "photos")
VFX_DIR = os.path.join(ROOT, "public", "vfx")
QA_DIR = r"C:\Users\HP\.gemini\antigravity\brain\5a292930-86a0-4575-9855-bb1204d652dd\scratch\recap2026_qa\v3_vfx"

os.makedirs(VFX_DIR, exist_ok=True)
os.makedirs(QA_DIR, exist_ok=True)

W, H = 1920, 1080
COL_W = W // 3  # 640px per column
DROP_FRAME = 811
OUTRO_START = 1553  # 25.883s (exact match to reference!)
TOTAL_FRAMES = 1686
N_ACT34 = TOTAL_FRAMES - DROP_FRAME  # 875 frames (local 0..874)
LOCAL_OUTRO = OUTRO_START - DROP_FRAME  # 742


def smoothstep(a: float, b: float, x: float) -> float:
    t = max(0.0, min(1.0, (x - a) / max(1e-6, b - a)))
    return t * t * (3.0 - 2.0 * t)


def cover_crop(img: np.ndarray, tw: int, th: int, focal_y: float = 0.42) -> np.ndarray:
    sh, sw = img.shape[:2]
    scale = max(tw / sw, th / sh)
    nw, nh = int(round(sw * scale)), int(round(sh * scale))
    rs = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_LINEAR)
    x0 = max(0, (nw - tw) // 2)
    y0 = max(0, min(nh - th, int(round((nh - th) * focal_y))))
    return rs[y0 : y0 + th, x0 : x0 + tw]


def apply_cinema_lut(frame: np.ndarray, grade: str, flash_gain: float = 1.0) -> np.ndarray:
    """Rich Teal-and-Orange / Deep-Shadow concert cinema LUT matching ref_exact_13_15s.png."""
    f = frame.astype(np.float32) / 255.0
    # S-curve contrast for deep rich blacks and luminous highlights
    f = np.clip((f - 0.5) * 1.18 + 0.49, 0.0, 1.0)
    # Shadow/highlight split toning (OpenCV BGR)
    luma = 0.114 * f[:, :, 0] + 0.587 * f[:, :, 1] + 0.299 * f[:, :, 2]
    shadows = np.clip(1.0 - luma * 1.8, 0.0, 1.0)
    highs = np.clip((luma - 0.42) * 1.7, 0.0, 1.0)

    if grade == "warm":
        # Golden amber highlights + deep teal-navy shadows (signature ref look!)
        f[:, :, 2] = np.clip(f[:, :, 2] + highs * 0.12 - shadows * 0.04, 0.0, 1.0)
        f[:, :, 1] = np.clip(f[:, :, 1] + highs * 0.04 + shadows * 0.02, 0.0, 1.0)
        f[:, :, 0] = np.clip(f[:, :, 0] - highs * 0.08 + shadows * 0.09, 0.0, 1.0)
    elif grade == "teal":
        # Electric cyan-teal stage vibe + crisp warm skin highlights
        f[:, :, 0] = np.clip(f[:, :, 0] + shadows * 0.12 + highs * 0.03, 0.0, 1.0)
        f[:, :, 1] = np.clip(f[:, :, 1] + shadows * 0.06, 0.0, 1.0)
        f[:, :, 2] = np.clip(f[:, :, 2] + highs * 0.09 - shadows * 0.05, 0.0, 1.0)
    elif grade == "golden":
        # Rich sunset amber glow
        f[:, :, 2] = np.clip(f[:, :, 2] + highs * 0.15 + 0.03, 0.0, 1.0)
        f[:, :, 1] = np.clip(f[:, :, 1] + highs * 0.07, 0.0, 1.0)
        f[:, :, 0] = np.clip(f[:, :, 0] - highs * 0.10 + shadows * 0.05, 0.0, 1.0)
    else:
        # High-contrast moody cinema
        f[:, :, 2] = np.clip(f[:, :, 2] + highs * 0.08 - shadows * 0.03, 0.0, 1.0)
        f[:, :, 0] = np.clip(f[:, :, 0] + shadows * 0.08 - highs * 0.04, 0.0, 1.0)

    if flash_gain > 1.001:
        f = np.clip(f * flash_gain, 0.0, 1.0)

    return (f * 255.0).astype(np.uint8)


def apply_chromatic_aberration(img: np.ndarray, shift_px: float) -> np.ndarray:
    if shift_px <= 0.25:
        return img
    h, w = img.shape[:2]
    cx, cy = w * 0.5, h * 0.5
    sr = 1.0 + (shift_px * 2.0) / w
    sb = 1.0 - (shift_px * 2.0) / w
    Mr = np.array([[sr, 0.0, cx * (1.0 - sr)], [0.0, sr, cy * (1.0 - sr)]], dtype=np.float32)
    Mb = np.array([[sb, 0.0, cx * (1.0 - sb)], [0.0, sb, cy * (1.0 - sb)]], dtype=np.float32)
    out = img.copy()
    out[:, :, 2] = cv2.warpAffine(img[:, :, 2], Mr, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    out[:, :, 0] = cv2.warpAffine(img[:, :, 0], Mb, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return out


def make_disc_kernel(radius: int) -> np.ndarray:
    r = max(1, int(radius))
    y, x = np.ogrid[-r : r + 1, -r : r + 1]
    k = ((x * x + y * y) <= (r * r)).astype(np.float32)
    k /= k.sum()
    return k


class MediaPool:
    """Loads all 26 real 60fps videos (pre-cropped for fast col & full reads) + 37 real photos into RAM."""

    def __init__(self):
        self.wide_cache = {}   # id -> list of (H, W, 3) frames (downsampled to 1920x1080 on load or fast resize)
        self.col_cache = {}    # id -> list of (H, COL_W, 3) frames

        # Wide landscape videos & epic landscape photos for FULL-FRAME WIPE WAVES
        wide_videos = ["v01", "v02", "v03", "v08", "v13", "v15", "v17", "v21"]
        wide_photos = ["p30", "p22", "p41", "p01", "p15", "p44", "p48", "p16", "p02", "p13", "p17", "p18", "p19", "p20", "p40", "p11", "p12", "p08"]

        # Vertical / portrait videos & vivid portraits for 3-COLUMN TRIPTYCH WAVES
        col_videos = [
            "v04", "v05", "v07", "v09", "v10", "v11", "v12", "v14", "v16",
            "v18", "v19", "v20", "v22", "v25", "v26", "v28", "v29", "v30",
            "v01", "v02", "v03", "v13", "v15", "v17", "v21", "v08",
        ]
        col_photos = [
            "p03", "p04", "p05", "p06", "p26", "p27", "p31", "p33", "p42",
            "p45", "p46", "p47", "p51", "p54", "p55", "p56", "p08", "p11",
            "p12", "p22", "p30", "p41", "p01", "p49",
        ]

        print("Loading wide videos & photos...")
        for vid in wide_videos:
            # Sample every 2nd frame for ultra-fast RAM cache (30 unique fps interpolated smoothly -> 90 frames = 3s!)
            self.wide_cache[vid] = self._load_video_frames(os.path.join(CLIPS_DIR, f"{vid}.mp4"), 960, 540, max_frames=160)
        for pid in wide_photos:
            im = cv2.imread(os.path.join(PHOTOS_DIR, f"{pid}.jpg"))
            if im is not None:
                self.wide_cache[pid] = [cover_crop(im, 960, 540, 0.42)]

        print("Loading vertical column videos & photos...")
        for vid in col_videos:
            self.col_cache[vid] = self._load_video_frames(os.path.join(CLIPS_DIR, f"{vid}.mp4"), 320, 540, max_frames=160)
        for pid in col_photos:
            im = cv2.imread(os.path.join(PHOTOS_DIR, f"{pid}.jpg"))
            if im is not None:
                fy = 0.25 if pid in ("p03", "p04", "p05", "p06", "p08", "p12") else 0.44
                self.col_cache[pid] = [cover_crop(im, 320, 540, fy)]

        # Load full-res v21 frames (1920x1080) specifically for Act 4 live optical bokeh outro!
        print("Loading full-HD v21 crowd video for Act 4 optical bokeh outro...")
        self.outro_v21 = self._load_video_frames(os.path.join(CLIPS_DIR, "v21.mp4"), W, H, max_frames=220, step=1)
        print(f"Loaded {len(self.wide_cache)} wide assets, {len(self.col_cache)} column assets, {len(self.outro_v21)} outro HD frames.")

    @staticmethod
    def _load_video_frames(path, tw, th, max_frames=160, step=2):
        cap = cv2.VideoCapture(path)
        frs = []
        idx = 0
        while len(frs) < max_frames:
            ok, fr = cap.read()
            if not ok:
                break
            if idx % step == 0:
                frs.append(cover_crop(fr, tw, th, 0.44))
            idx += 1
        cap.release()
        return frs if frs else [np.zeros((th, tw, 3), dtype=np.uint8)]

    def get_wide_col(self, asset_id: str, col_idx: int, local_t: int, zoom: float) -> np.ndarray:
        """Return exact 640x1080 slice (col 0, 1, or 2) of a wide asset with continuous motion & subtle zoom."""
        frs = self.wide_cache[asset_id]
        # Advance smoothly at 60fps (cache stored every 2nd frame -> idx = local_t // 2)
        fr = frs[(local_t // 2) % len(frs)]
        # Upscale 960x540 -> 1920x1080 with subtle push zoom
        full = cv2.resize(fr, (W, H), interpolation=cv2.INTER_LINEAR)
        if zoom > 1.002:
            M = np.array([[zoom, 0, W * 0.5 * (1 - zoom)], [0, zoom, H * 0.5 * (1 - zoom)]], dtype=np.float32)
            full = cv2.warpAffine(full, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        x0 = col_idx * COL_W
        return full[:, x0 : x0 + COL_W]

    def get_col(self, asset_id: str, local_t: int, zoom: float) -> np.ndarray:
        """Return exact 640x1080 column panel with continuous live video motion & zoom snap."""
        frs = self.col_cache[asset_id]
        fr = frs[(local_t // 2) % len(frs)]
        panel = cv2.resize(fr, (COL_W, H), interpolation=cv2.INTER_LINEAR)
        if zoom > 1.002:
            M = np.array([[zoom, 0, COL_W * 0.5 * (1 - zoom)], [0, zoom, H * 0.5 * (1 - zoom)]], dtype=np.float32)
            panel = cv2.warpAffine(panel, M, (COL_W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        return panel


def build_wave_schedule():
    """
    Build the exact 1:1 LEFT -> MIDDLE -> RIGHT rolling-shutter wave schedule across
    local frames 0..742 (13.517s - 25.883s), matching reference-2026-in-frames.mp4's
    ~24 column flips/second (every 2-3 frames @ 60fps)!

    Returns per-column timelines: col_events[c] = list of (start_f, kind, asset_id, col_slice, seed_offset, grade)
    """
    # Rich rotating pools mixing LIVE VIDEOS heavily (~72% live videos, ~28% iconic highlight photos!)
    wide_pool = [
        "v01", "v13", "p30", "v17", "v02", "p22", "v15", "v08", "p41", "v03",
        "v21", "p01", "v01", "p44", "v13", "v17", "p48", "v02", "v08", "p15",
        "v15", "p30", "v03", "p16", "v21", "p11", "v01", "p20", "v17", "p02",
        "v13", "p40", "v08", "v02", "p22", "v15", "p41", "v03", "p13", "v21",
    ]
    col_pool = [
        "v04", "v14", "v22", "p03", "v19", "v05", "v18", "v30", "v12", "p05",
        "v20", "v26", "v11", "p26", "v29", "v28", "v09", "p47", "p54", "v16",
        "p31", "v10", "p06", "v25", "p51", "v07", "p45", "p46", "p55", "v04",
        "v14", "p08", "v22", "p27", "v19", "v05", "p33", "v18", "v30", "v12",
        "p42", "v26", "v29", "p56", "v20", "v28", "p12", "v11", "p49", "v09",
        "v01", "v17", "v13", "v02", "v15", "v03", "v21", "v08", "p54", "p30",
        "v14", "v04", "v22", "v05", "v19", "v12", "v26", "v30", "v18", "v20",
        "p03", "v28", "v29", "v16", "v11", "p47", "v09", "v10", "v25", "p05",
        "v07", "p26", "p51", "v14", "v04", "v22", "v19", "v05", "v12", "v30",
    ]
    grades = ["teal", "warm", "golden", "cinema"]

    # Column state timeline: each column stores list of segments (start_f, mode, asset_id, start_offset, grade)
    col_segs = [[], [], []]

    # 1) Opening DROP IMPACT (f0 .. f12 = 0.20s full-frame live video v01 right on the 13.52s boom!)
    for c in range(3):
        col_segs[c].append((0, "wide", "v01", 8, "teal"))

    # 2) Continuous L -> M -> R Rolling-Shutter Wave from f12 through f742!
    #    Matches ref_exact_13_15s.png verbatim:
    #    - Every wave fires L at t, M at t+step, R at t+2*step (where step = 2 or 3 frames = 33-50ms!)
    #    - Pattern cycles: TRIPTYCH -> FULL-FRAME WIPE (holds 4f after R lands) -> TRIPTYCH -> TRIPTYCH -> FULL-FRAME WIPE
    f = 12
    w_idx = 1
    c_idx = 0
    wave_num = 0

    while f < LOCAL_OUTRO - 4:
        grade = grades[wave_num % len(grades)]
        # Alternate between full-frame L->M->R wipes and 3-column triptych L->M->R waves
        # Every 2nd or 3rd wave is a FULL-FRAME wipe just like ref_exact_13_15s.png!
        is_full_wave = (wave_num % 2 == 1)

        # Crisp 2-3 frame step between L, M, R (exact 25fps 1-frame = 2.4 frames @ 60fps cadence!)
        step = 2 if (wave_num % 3 != 0) else 3

        if is_full_wave:
            aid = wide_pool[w_idx % len(wide_pool)]
            w_idx += 1
            off = (wave_num * 17) % 70
            # Wipe L -> M -> R into unified full-frame shot!
            col_segs[0].append((f, "wide", aid, off, grade))
            if f + step < LOCAL_OUTRO:
                col_segs[1].append((f + step, "wide", aid, off, grade))
            if f + 2 * step < LOCAL_OUTRO:
                col_segs[2].append((f + 2 * step, "wide", aid, off, grade))
            # Hold the assembled full-frame briefly (3-5 frames = 0.05-0.08s) before next L flips!
            hold = 5 if (wave_num % 4 == 1) else 3
            f += 2 * step + hold
        else:
            # 3-Column Triptych Wave: 3 distinct live clips/photos snapping in L -> M -> R!
            a0 = col_pool[c_idx % len(col_pool)]
            a1 = col_pool[(c_idx + 1) % len(col_pool)]
            a2 = col_pool[(c_idx + 2) % len(col_pool)]
            c_idx += 3
            off0 = (wave_num * 13 + 4) % 60
            off1 = (wave_num * 19 + 12) % 60
            off2 = (wave_num * 23 + 20) % 60
            col_segs[0].append((f, "col", a0, off0, grade))
            if f + step < LOCAL_OUTRO:
                col_segs[1].append((f + step, "col", a1, off1, grade))
            if f + 2 * step < LOCAL_OUTRO:
                col_segs[2].append((f + 2 * step, "col", a2, off2, grade))
            # Immediate next wave starts right after R lands (exact ref_exact_13_15s.png nonstop momentum!)
            f += 3 * step

        wave_num += 1

    total_flips = sum(len(s) for s in col_segs)
    print(f"Built rolling-shutter wave schedule: {wave_num} waves, {total_flips} total column flips across 12.37s ({total_flips/12.37:.1f} flips/sec!)")
    return col_segs


def bake_act3_act4():
    print("=== 3. BAKING TRUE VFX ACT 3 (280-FLIP SHUTTER WAVE) & ACT 4 (OPTICAL BOKEH OUTRO) ===")
    pool = MediaPool()
    col_segs = build_wave_schedule()

    # Pre-index active segment pointer per column for O(1) per-frame lookup
    ptrs = [0, 0, 0]

    # Major orchestral bass impact local frames (relative to DROP_FRAME=811) for flash & CA kick!
    # 13.52s (0), 15.88s (142), 17.65s (248), 18.73s (313), 20.56s (423), 21.97s (507), 23.86s (621), 25.04s (691)
    bass_hits = [0, 142, 248, 313, 423, 507, 621, 691]

    # Precompute cinema radial vignette mask
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx - W * 0.5) / (W * 0.5)
    ny = (yy - H * 0.5) / (H * 0.5)
    r2 = nx * nx + ny * ny
    vignette = np.clip(1.0 - r2 * 0.30, 0.42, 1.0)[:, :, None]

    # Precompute vertical 1-frame shutter blur kernel (15px vertical streak on the exact frame a column snaps!)
    shutter_k = np.zeros((15, 1), dtype=np.float32)
    shutter_k[:, 0] = 1.0 / 15.0

    # Precompute bokeh disc kernels for Act 4 outro (radii 2..28)
    bokeh_kernels = {r: make_disc_kernel(r) for r in range(2, 30, 2)}

    rng = np.random.default_rng(777)

    out_mp4 = os.path.join(VFX_DIR, "act3_act4_shutter_wave_60fps.mp4")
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

    for lf in range(N_ACT34):
        if lf < LOCAL_OUTRO:
            # === ACT 3: L -> M -> R ROLLING-SHUTTER WAVE MONTAGE ===
            canvas = np.empty((H, W, 3), dtype=np.uint8)
            dominant_grade = "cinema"

            for c in range(3):
                segs = col_segs[c]
                while ptrs[c] + 1 < len(segs) and segs[ptrs[c] + 1][0] <= lf:
                    ptrs[c] += 1
                start_f, mode, aid, off, grade = segs[ptrs[c]]
                if c == 1:
                    dominant_grade = grade
                age = lf - start_f

                # Micro zoom punch right as column snaps in (1.055 -> 1.015 -> gentle push)
                snap_zoom = 1.055 - min(age, 4) * 0.010 + age * 0.0025
                if mode == "wide":
                    # Continuous playback synced across all 3 columns of the same wide shot!
                    # Use lf + off so L, M, R columns of the same wide shot stay 100% frame-synced!
                    panel = pool.get_wide_col(aid, c, lf + off, snap_zoom)
                else:
                    panel = pool.get_col(aid, age + off, snap_zoom)

                # Authentic 1-frame vertical shutter motion blur on exact column swap frame (age == 0)!
                if age == 0 and lf > 0:
                    panel = cv2.filter2D(panel, -1, shutter_k)

                canvas[:, c * COL_W : (c + 1) * COL_W] = panel

            # Check proximity to major orchestral bass hits for exposure flash + RGB chromatic kick + micro punch
            flash = 1.0
            ca_shift = 1.6  # constant subtle cinema lens chromatic aberration
            punch_scale = 1.0
            for bh in bass_hits:
                d = lf - bh
                if 0 <= d <= 7:
                    decay = (1.0 - d / 7.0) ** 1.6
                    flash = max(flash, 1.0 + 0.34 * decay)
                    ca_shift = max(ca_shift, 1.6 + 7.5 * decay)
                    punch_scale = max(punch_scale, 1.0 + 0.045 * decay)

            if punch_scale > 1.001:
                M = np.array(
                    [[punch_scale, 0, W * 0.5 * (1 - punch_scale)], [0, punch_scale, H * 0.5 * (1 - punch_scale)]],
                    dtype=np.float32,
                )
                canvas = cv2.warpAffine(canvas, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

            # Apply rich Teal-and-Orange concert cinema LUT + exposure punch
            canvas = apply_cinema_lut(canvas, dominant_grade, flash_gain=flash)

            # Optical highlight bloom / halation (glowing warm stage lights & highlights!)
            sm = cv2.resize(canvas, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
            bright = np.clip(sm.astype(np.float32) - 135.0, 0.0, 120.0) * 1.9
            bright = cv2.GaussianBlur(bright, (0, 0), sigmaX=7.5)
            bl = cv2.resize(np.clip(bright, 0, 255).astype(np.uint8), (W, H), interpolation=cv2.INTER_LINEAR)
            canvas = np.clip(canvas.astype(np.float32) + bl.astype(np.float32) * 0.36, 0, 255).astype(np.uint8)

            # Optical chromatic aberration
            canvas = apply_chromatic_aberration(canvas, ca_shift)

            # Cinema vignette + fine 35mm film grain
            grain = rng.integers(-7, 8, size=(H // 2, W // 2, 1), dtype=np.int16)
            grain_full = cv2.resize(grain, (W, H), interpolation=cv2.INTER_NEAREST)[:, :, None]
            canvas = np.clip(canvas.astype(np.float32) * vignette + grain_full, 0, 255).astype(np.uint8)

        else:
            # === ACT 4: TRUE CIRCULAR-APERTURE OPTICAL BOKEH OUTRO ON LIVE MOVING CROWD VIDEO (v21) ===
            of = lf - LOCAL_OUTRO
            total_o = N_ACT34 - LOCAL_OUTRO  # 133 frames (2.22s)

            fr = pool.outro_v21[(30 + of) % len(pool.outro_v21)]
            # Gentle push zoom
            z = 1.03 + smoothstep(0, total_o, of) * 0.10
            M = np.array([[z, 0, W * 0.5 * (1 - z)], [0, z, H * 0.5 * (1 - z)]], dtype=np.float32)
            canvas = cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            canvas = apply_cinema_lut(canvas, "warm", flash_gain=1.0)

            # Progressive circular disc lens bokeh (holds sharp 16 frames -> creamy glowing bokeh orbs!)
            p_blur = smoothstep(16, total_o - 22, of)
            if p_blur > 0.02:
                # Run circular bokeh disc filter at 1/2 res for silky speed & wide aperture orbs!
                half = cv2.resize(canvas, (W // 2, H // 2), interpolation=cv2.INTER_AREA)
                # Boost specular highlights before bokeh convolution so bright lights form glowing round orbs!
                hf = half.astype(np.float32)
                spec = np.clip(hf - 150.0, 0.0, 105.0) * 1.6
                hf_boost = np.clip(hf + spec, 0, 255).astype(np.uint8)
                rad = int(round(p_blur * 14.0)) * 2  # even radius 2..28
                rad = max(2, min(28, rad))
                bokeh_half = cv2.filter2D(hf_boost, -1, bokeh_kernels[rad])
                canvas = cv2.resize(bokeh_half, (W, H), interpolation=cv2.INTER_LINEAR)

            # Smooth dim to pure black matching final orchestral decay
            fade_br = 1.0 - smoothstep(22, total_o - 6, of) * 0.88
            fade_op = 1.0 - smoothstep(total_o - 28, total_o - 3, of)
            canvas = np.clip(canvas.astype(np.float32) * vignette * fade_br * fade_op, 0, 255).astype(np.uint8)

        proc.stdin.write(canvas.tobytes())

        # Save forensic QA frames across the rolling-shutter wave (12 consecutive frames right after drop + outro!)
        if lf in (2, 12, 14, 16, 18, 20, 22, 142, 315, 760, 815):
            cv2.imwrite(os.path.join(QA_DIR, f"act34_lf{lf:04d}.png"), canvas)

    proc.stdin.close()
    proc.wait()
    assert proc.returncode == 0, "Act 3/4 ffmpeg pipe failed"
    print(f"  Baked act3_act4_shutter_wave_60fps.mp4: {round(os.path.getsize(out_mp4)/(1024*1024), 2)} MB")
    print("ACT3_ACT4_VFX_COMPLETE")


if __name__ == "__main__":
    bake_act3_act4()
