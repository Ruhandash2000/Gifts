"""
Converts `assets/clips/film-original.mp4` into a fast-loading, iPhone/iOS-Safari-safe
HD (720x1280) binary `0` / `1` typographic animation on warm cotton paper (#F4F1EA).
H.264 Main Profile Level 3.1 + faststart + ~4-5 MB target so it plays instantly on phones.
"""

import os
import shutil
import subprocess
import numpy as np
from PIL import Image
import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
SRC_BACKUP = os.path.join('assets', 'clips', 'film-original.mp4')
LIVE_MP4 = os.path.join('public', 'intro', 'film.mp4')
POSTER_WEBP = os.path.join('public', 'intro', 'poster.webp')
FINAL_LAP_WEBP = os.path.join('public', 'intro', 'final-lap.webp')

# HD 9:16 canvas with razor-sharp 4x5 bitmap 0/1 cells (180 x 256 = 46,080 chars/frame)
OUT_W, OUT_H = 720, 1280
CELL_W, CELL_H = 4, 5
COLS = OUT_W // CELL_W  # 180
ROWS = OUT_H // CELL_H  # 256
FPS = 24

# Hand-crafted razor-sharp 4x5 pixel bitmaps for '0' and '1'
GLYPH_0 = np.array([
    [1, 1, 1, 0],
    [1, 0, 1, 0],
    [1, 0, 1, 0],
    [1, 1, 1, 0],
    [0, 0, 0, 0],
], dtype=np.float32)

GLYPH_1 = np.array([
    [0, 1, 0, 0],
    [1, 1, 0, 0],
    [0, 1, 0, 0],
    [1, 1, 1, 0],
    [0, 0, 0, 0],
], dtype=np.float32)

PAPER_RGB = np.array([244.0, 241.0, 234.0], dtype=np.float32)  # #F4F1EA


def main():
    if not os.path.isfile(SRC_BACKUP):
        raise FileNotFoundError(f'Missing source backup: {SRC_BACKUP}')

    dec_cmd = [
        FFMPEG, '-i', SRC_BACKUP,
        '-vf', f'fps={FPS},scale={COLS}:{ROWS}:flags=lanczos',
        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'
    ]
    dec = subprocess.Popen(dec_cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)

    tmp_out = os.path.join('assets', 'clips', 'film-binary-ios.mp4')
    # H.264 Main Profile Level 3.1 + constrained bitrate = 100% hardware decoded on all iPhones
    enc_cmd = [
        FFMPEG, '-y',
        '-f', 'rawvideo', '-pix_fmt', 'rgb24',
        '-s', f'{OUT_W}x{OUT_H}', '-r', str(FPS),
        '-i', '-',
        '-c:v', 'libx264',
        '-profile:v', 'main',
        '-level', '3.1',
        '-pix_fmt', 'yuv420p',
        '-crf', '26',
        '-maxrate', '1700k',
        '-bufsize', '3400k',
        '-g', '48',
        '-preset', 'medium',
        '-movflags', '+faststart',
        tmp_out,
    ]
    enc = subprocess.Popen(enc_cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)

    frame_bytes = COLS * ROWS * 3
    rng = np.random.default_rng(2026)
    bits = rng.integers(0, 2, size=(ROWS, COLS), dtype=np.uint8)

    prev_luma = None
    first_frame_rgb = None
    last_frame_rgb = None
    count = 0

    assert dec.stdout is not None and enc.stdin is not None

    while True:
        raw = dec.stdout.read(frame_bytes)
        if len(raw) < frame_bytes:
            break

        rgb = np.frombuffer(raw, dtype=np.uint8).reshape((ROWS, COLS, 3)).astype(np.float32)
        luma = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]

        # Motion-driven bit flips only (calm static paper = much better compression & zero noise)
        if prev_luma is not None:
            diff = np.abs(luma - prev_luma)
            motion_flip = (diff > 8.0) & (rng.random((ROWS, COLS)) < 0.30)
            ambient_flip = rng.random((ROWS, COLS)) < 0.004
            bits ^= (motion_flip | ambient_flip).astype(np.uint8)
        prev_luma = luma

        darkness = np.clip((242.0 - luma) / 215.0, 0.0, 1.0)
        ink_alpha = np.where(darkness > 0.03, np.clip(np.power(darkness, 0.54) * 1.40, 0.0, 1.0), 0.04)

        rose_mask = (rgb[:, :, 0] - rgb[:, :, 2]) > 14.0
        ink_rgb = np.clip(rgb * 0.58, 16.0, 210.0)
        ink_rgb[:, :, 0] = np.where(rose_mask, np.clip(rgb[:, :, 0] * 0.92, 0, 215), ink_rgb[:, :, 0])
        ink_rgb[:, :, 1] = np.where(rose_mask, np.clip(rgb[:, :, 1] * 0.68, 0, 165), ink_rgb[:, :, 1])
        ink_rgb[:, :, 2] = np.where(rose_mask, np.clip(rgb[:, :, 2] * 0.64, 0, 155), ink_rgb[:, :, 2])

        mask = np.where(bits[:, :, None, None] == 0, GLYPH_0[None, None, :, :], GLYPH_1[None, None, :, :])
        alpha_4d = mask * ink_alpha[:, :, None, None]

        out_5d = (
            PAPER_RGB[None, None, None, None, :] * (1.0 - alpha_4d[:, :, :, :, None])
            + ink_rgb[:, :, None, None, :] * alpha_4d[:, :, :, :, None]
        )
        frame_rgb = np.clip(out_5d.transpose(0, 2, 1, 3, 4).reshape((OUT_H, OUT_W, 3)), 0, 255).astype(np.uint8)

        enc.stdin.write(frame_rgb.tobytes())
        if first_frame_rgb is None:
            first_frame_rgb = frame_rgb
        last_frame_rgb = frame_rgb
        count += 1

    dec.stdout.close()
    dec.wait()
    enc.stdin.close()
    _, enc_err = enc.communicate()
    if enc.returncode != 0:
        raise RuntimeError(f'ffmpeg encode failed: {enc_err.decode(errors="ignore")[-600:]}')

    shutil.copy2(tmp_out, LIVE_MP4)
    if first_frame_rgb is not None:
        Image.fromarray(first_frame_rgb).save(POSTER_WEBP, 'WEBP', quality=86, method=6)
    if last_frame_rgb is not None:
        Image.fromarray(last_frame_rgb).save(FINAL_LAP_WEBP, 'WEBP', quality=88, method=6)

    sz_mb = os.path.getsize(LIVE_MP4) / (1024 * 1024)
    print(f'IOS-SAFE RENDERED {count} frames -> {LIVE_MP4} ({sz_mb:.2f} MB, {OUT_W}x{OUT_H}, Main@L3.1)')


if __name__ == '__main__':
    main()
