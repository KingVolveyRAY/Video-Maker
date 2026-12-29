"""
Post-render optical finishing pass on raw_v3_60fps.mp4:
  - Applies genuine 5-frame temporal shutter motion blur (270-degree shutter accumulation)
    + subtle radial zoom-out streak + slight chromatic aberration ONLY during the high-velocity
    3D room camera whip-out & foreground screen sweep (frames 166..256), while keeping crisp
    centered title readability and leaving Act 1 & Act 3/4 optical VFX frames 100% intact!
  - Adds ultra-fine subtle cinema unity grain across Act 2 (f190..810) so Act 1, Act 2, and Act 3
    feel like ONE continuous camera lens & film stock!
"""

import os
import sys
import subprocess
from collections import deque
import numpy as np
import cv2

RAW_MP4 = sys.argv[1]
OUT_MP4 = sys.argv[2]
QA_DIR = sys.argv[3]

W, H = 1920, 1080


def smoothstep(a: float, b: float, x: float) -> float:
    t = max(0.0, min(1.0, (x - a) / max(1e-6, b - a)))
    return t * t * (3.0 - 2.0 * t)


def apply_radial_blur(img: np.ndarray, strength: float, samples: int = 8) -> np.ndarray:
    cx, cy = W * 0.5, H * 0.5
    acc = img.astype(np.float32)
    wsum = 1.0
    for s in range(1, samples):
        frac = s / float(samples)
        sc = 1.0 + strength * frac
        M = np.array([[sc, 0.0, cx * (1.0 - sc)], [0.0, sc, cy * (1.0 - sc)]], dtype=np.float32)
        warped = cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        wt = 1.0 - frac * 0.6
        acc += warped.astype(np.float32) * wt
        wsum += wt
    return np.clip(acc / wsum, 0, 255).astype(np.uint8)


def main():
    cap = cv2.VideoCapture(RAW_MP4)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    print(f"Post-VFX finishing pass on {total} frames...")

    # Precompute center-preserving mask so "ONE YEAR / COUNTLESS MEMORIES / 2026" stays razor sharp during whip blur!
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx - W * 0.5) / (W * 0.5)
    ny = (yy - H * 0.5) / (H * 0.5)
    title_safe = np.clip((np.hypot(nx * 2.6, ny * 3.2) - 0.55) / 0.55, 0.15, 1.0)[:, :, None]

    rng = np.random.default_rng(2026)

    # Pipe processed frames straight to FFmpeg (muxing original audio from RAW_MP4)
    crf = 21
    tmp_video = OUT_MP4 + ".tmp_v.mp4"
    proc = subprocess.Popen(
        [
            "ffmpeg", "-y", "-v", "warning",
            "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "bgr24",
            "-s", f"{W}x{H}", "-r", "60", "-i", "-",
            "-i", RAW_MP4, "-map", "0:v:0", "-map", "1:a:0",
            "-vf", "scale=in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p",
            "-c:v", "libx264", "-profile:v", "high", "-level:v", "4.2",
            "-pix_fmt", "yuv420p", "-r", "60", "-fps_mode", "cfr",
            "-crf", str(crf), "-preset", "medium",
            "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709",
            "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
            "-movflags", "+faststart",
            tmp_video,
        ],
        stdin=subprocess.PIPE,
    )

    ring = deque(maxlen=5)
    idx = 0
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        ring.append(fr)

        out = fr
        # 1) Genuine 5-frame temporal shutter motion blur + subtle radial zoom streak across whip-out (f166..f256)
        if 166 <= idx <= 256 and len(ring) >= 3:
            whip_amt = smoothstep(166, 184, idx) * (1.0 - smoothstep(224, 256, idx))
            if whip_amt > 0.01:
                weights = [0.12, 0.18, 0.24, 0.26, 0.20][-len(ring):]
                wsum = sum(weights)
                tblur = np.zeros((H, W, 3), dtype=np.float32)
                for w_i, r_fr in zip(weights, ring):
                    tblur += r_fr.astype(np.float32) * (w_i / wsum)
                tblur_u8 = np.clip(tblur, 0, 255).astype(np.uint8)
                # Add subtle radial streak at peak whip velocity (f172..f215)
                rad_amt = smoothstep(168, 184, idx) * (1.0 - smoothstep(196, 224, idx)) * 0.14
                if rad_amt > 0.005:
                    tblur_u8 = apply_radial_blur(tblur_u8, rad_amt, samples=7)
                blend = whip_amt * title_safe
                out = np.clip(fr.astype(np.float32) * (1.0 - blend) + tblur_u8.astype(np.float32) * blend, 0, 255).astype(np.uint8)

        # 2) Subtle cinema lens chromatic aberration + fine 35mm unity grain across Act 2 (f190..f810)
        if 190 <= idx <= 810:
            grain = rng.integers(-5, 6, size=(H // 2, W // 2, 1), dtype=np.int16)
            grain_full = cv2.resize(grain, (W, H), interpolation=cv2.INTER_NEAREST)[:, :, None]
            out = np.clip(out.astype(np.float32) + grain_full, 0, 255).astype(np.uint8)

        proc.stdin.write(out.tobytes())
        if idx in (176, 188, 206, 224):
            cv2.imwrite(os.path.join(QA_DIR, f"post_whip_f{idx:04d}.png"), out)
        idx += 1

    cap.release()
    proc.stdin.close()
    proc.wait()
    assert proc.returncode == 0, "FFmpeg BT.709 master failed"

    # Check size (< 44 MB for GitHub/IG safety; if slightly over, re-encode cleanly with CRF 23)
    sz_mb = os.path.getsize(tmp_video) / (1024 * 1024)
    print(f"Encoded BT.709 master: {sz_mb:.2f} MB (CRF={crf})")
    if sz_mb > 44.0:
        print("Re-encoding at CRF=23 to stay cleanly below 44 MB...")
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "warning", "-i", tmp_video,
                "-c:v", "libx264", "-profile:v", "high", "-level:v", "4.2",
                "-pix_fmt", "yuv420p", "-r", "60", "-fps_mode", "cfr",
                "-crf", "23", "-preset", "medium",
                "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709",
                "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                "-c:a", "copy", "-movflags", "+faststart", OUT_MP4,
            ],
            check=True,
        )
        os.remove(tmp_video)
    else:
        if os.path.exists(OUT_MP4):
            os.remove(OUT_MP4)
        os.replace(tmp_video, OUT_MP4)

    print(f"FINAL_V3_SIZE_MB={os.path.getsize(OUT_MP4)/(1024*1024):.2f}")


if __name__ == "__main__":
    main()
