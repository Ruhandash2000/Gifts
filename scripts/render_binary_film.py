"""
Converts `assets/clips/film-original.mp4` into an ultra-sharp Full HD (1080x1920)
binary `0` / `1` typographic animation on warm cotton paper (#F4F1EA), preserving
100% of the hand-drawn graphite, ink-wash, and muted faded-rose (#A8877F) detail.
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

# Output Full HD 9:16 canvas with razor-sharp 5x6 bitmap 0/1 cells (216 x 320 = 69,120 chars/frame)
OUT_W, OUT_H = 1080, 1920
CELL_W, CELL_H = 5, 6
COLS = OUT_W // CELL_W  # 216
ROWS = OUT_H // CELL_H  # 320
FPS = 24

# Hand-crafted razor-sharp 5x6 pixel bitmaps for '0' and '1' (zero subpixel blur)
GLYPH_0 = np.array([
    [0, 1, 1, 0, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 0, 0, 0],
], dtype=np.float32)

GLYPH_1 = np.array([
    [0, 0, 1, 0, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0],
], dtype=np.float32)

PAPER_RGB = np.array([244.0, 241.0, 234.0], dtype=np.float32)  # #F4F1EA


def main():
    # Keep a safe backup of the original stitched film
    if not os.path.isfile(SRC_BACKUP):
        shutil.copy2(LIVE_MP4, SRC_BACKUP)

    # Decode source film at exact (COLS x ROWS) RGB24 stream via ffmpeg
    dec_cmd = [
        FFMPEG, '-i', SRC_BACKUP,
        '-vf', f'fps={FPS},scale={COLS}:{ROWS}:flags=lanczos',
        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'
    ]
    dec = subprocess.Popen(dec_cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)

    # Encode output Full HD 1080x1920 binary film via ffmpeg
    tmp_out = os.path.join('assets', 'clips', 'film-binary-01.mp4')
    enc_cmd = [
        FFMPEG, '-y',
        '-f', 'rawvideo', '-pix_fmt', 'rgb24',
        '-s', f'{OUT_W}x{OUT_H}', '-r', str(FPS),
        '-i', '-',
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-level', '4.1',
        '-pix_fmt', 'yuv420p',
        '-crf', '23',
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

        # Subtle kinetic bit-flipping where motion occurs + whisper-light ambient shimmer
        if prev_luma is not None:
            diff = np.abs(luma - prev_luma)
            motion_flip = (diff > 7.0) & (rng.random((ROWS, COLS)) < 0.35)
            ambient_flip = rng.random((ROWS, COLS)) < 0.012
            bits ^= (motion_flip | ambient_flip).astype(np.uint8)
        prev_luma = luma

        # Boost midtone & stroke richness (compensating for ~38% glyph fill ratio)
        darkness = np.clip((242.0 - luma) / 215.0, 0.0, 1.0)
        ink_alpha = np.where(darkness > 0.03, np.clip(np.power(darkness, 0.54) * 1.42, 0.0, 1.0), 0.045)

        # Deepen charcoal strokes while delicately preserving muted faded-rose (#A8877F) blossoms
        rose_mask = (rgb[:, :, 0] - rgb[:, :, 2]) > 14.0
        ink_rgb = np.clip(rgb * 0.58, 16.0, 210.0)
        # Keep rose blossoms slightly warmer & more distinct against the graphite
        ink_rgb[:, :, 0] = np.where(rose_mask, np.clip(rgb[:, :, 0] * 0.92, 0, 215), ink_rgb[:, :, 0])
        ink_rgb[:, :, 1] = np.where(rose_mask, np.clip(rgb[:, :, 1] * 0.68, 0, 165), ink_rgb[:, :, 1])
        ink_rgb[:, :, 2] = np.where(rose_mask, np.clip(rgb[:, :, 2] * 0.64, 0, 155), ink_rgb[:, :, 2])

        # Vectorized tile rendering: (ROWS, COLS, CELL_H, CELL_W)
        # Select GLYPH_0 or GLYPH_1 per cell
        mask = np.where(bits[:, :, None, None] == 0, GLYPH_0[None, None, :, :], GLYPH_1[None, None, :, :])
        alpha_4d = mask * ink_alpha[:, :, None, None]  # (ROWS, COLS, 6, 5)

        # Blend ink_rgb onto PAPER_RGB: out = paper*(1-a) + ink*a
        out_5d = (
            PAPER_RGB[None, None, None, None, :] * (1.0 - alpha_4d[:, :, :, :, None])
            + ink_rgb[:, :, None, None, :] * alpha_4d[:, :, :, :, None]
        )
        # Transpose (ROWS, COLS, CELL_H, CELL_W, 3) -> (ROWS*CELL_H, COLS*CELL_W, 3)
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
        Image.fromarray(first_frame_rgb).save(POSTER_WEBP, 'WEBP', quality=88, method=6)
    if last_frame_rgb is not None:
        Image.fromarray(last_frame_rgb).save(FINAL_LAP_WEBP, 'WEBP', quality=90, method=6)
        # Save a 1:1 zoomed crop around the flower & hands for crisp inspection
        crop = Image.fromarray(last_frame_rgb).crop((270, 920, 810, 1460))
        crop.save(os.path.join('assets', 'clips', 'binary-zoom-check.png'), 'PNG')

    sz_mb = os.path.getsize(LIVE_MP4) / (1024 * 1024)
    print(f'RENDERED {count} frames -> {LIVE_MP4} ({sz_mb:.2f} MB, {OUT_W}x{OUT_H}, {COLS}x{ROWS} binary grid)')


if __name__ == '__main__':
    main()
