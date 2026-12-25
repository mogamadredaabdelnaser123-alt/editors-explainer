import math
import multiprocessing
import os
import shutil
import struct
import subprocess
import wave
from playwright.sync_api import sync_playwright

DURATION = 136.0
FPS = 30
TOTAL_FRAMES = int(DURATION * FPS)  # 4080 frames
SR = 44100
WORKERS = 6
OUT_MP4 = "/home/antigravity/stick_figure_editors_1080p.mp4"
WAV_PATH = "/tmp/explainer_sfx.wav"
FRAMES_DIR = "/tmp/explainer_frames"


def gen_sfx_wav(path):
    n_samples = int(DURATION * SR)
    buf = [0.0] * n_samples

    def add_pop(t0, freq=520, dur=0.09, amp=0.35):
        start = int(t0 * SR)
        count = int(dur * SR)
        for i in range(count):
            if start + i >= n_samples:
                break
            p = i / count
            f = freq * (1.0 + 0.8 * (1.0 - p))
            env = math.sin(math.pi * p) * (1.0 - p)
            buf[start + i] += amp * env * math.sin(2 * math.pi * f * (i / SR))

    def add_thud(t0, freq=110, dur=0.22, amp=0.55):
        start = int(t0 * SR)
        count = int(dur * SR)
        for i in range(count):
            if start + i >= n_samples:
                break
            p = i / count
            f = freq * (1.0 - 0.55 * p)
            env = math.exp(-7.0 * p)
            buf[start + i] += amp * env * math.sin(2 * math.pi * f * (i / SR))

    def add_whoosh(t0, dur=0.26, amp=0.24):
        start = int(t0 * SR)
        count = int(dur * SR)
        seed = 12345
        for i in range(count):
            if start + i >= n_samples:
                break
            p = i / count
            seed = (1103515245 * seed + 12345) & 0x7FFFFFFF
            noise = (seed / 0x3FFFFFFF) - 1.0
            env = math.sin(math.pi * p)
            buf[start + i] += amp * env * noise * 0.45

    def add_chime(t0, freqs=(523.25, 659.25, 783.99), dur=0.45, amp=0.25):
        start = int(t0 * SR)
        count = int(dur * SR)
        for i in range(count):
            if start + i >= n_samples:
                break
            p = i / count
            env = math.exp(-4.5 * p)
            val = sum(math.sin(2 * math.pi * f * (i / SR)) for f in freqs) / len(freqs)
            buf[start + i] += amp * env * val

    # Seg 1: Intro & 3 Tiers (0.0 - 16.0s)
    add_whoosh(0.0, 0.35, 0.25)
    add_pop(1.4, 540)          # "بص يا معلم"
    add_whoosh(6.4, 0.45, 0.22)
    add_pop(7.0, 480)          # Tier 1 Easy
    add_pop(9.0, 560)          # Tier 2 Medium
    add_pop(11.0, 640)         # Tier 3 Hard
    add_whoosh(15.3, 0.45, 0.24)

    # Seg 2: Shotcut (16.0 - 30.0s)
    add_pop(18.5, 500)         # Light
    add_pop(21.0, 440)         # Just Okay
    add_pop(23.5, 380)         # Not Recommended
    add_thud(26.0, 125, 0.22, 0.50)   # 3/10 stamp
    add_whoosh(29.4, 0.45, 0.28)      # Whip pan to KineMaster

    # Seg 3: KineMaster (30.0 - 44.0s)
    add_chime(32.2, (659.25, 880.0), 0.30, 0.20)  # Filters
    add_pop(34.8, 600)         # Effects
    add_pop(37.2, 640)         # Fast edit
    add_thud(39.8, 135, 0.20, 0.45)   # 4/10 stamp
    add_whoosh(43.4, 0.45, 0.24)

    # Seg 4: InShot (44.0 - 60.0s)
    add_pop(47.0, 580)         # Fast
    add_pop(49.5, 720)         # 100% Free
    add_pop(52.8, 520)         # Except 5-6 effects
    add_whoosh(59.4, 0.35, 0.25)

    # Seg 5: CapCut (60.0 - 78.0s)
    add_pop(61.5, 560)         # #7
    add_pop(63.8, 620)         # "تم في الكومنتات"
    add_pop(65.5, 540)         # Modded
    add_pop(68.2, 600)         # AI Auto-Cut
    add_pop(69.8, 640)         # AI Captions
    add_pop(71.4, 680)         # Smart Remove BG
    add_thud(73.5, 125, 0.22, 0.52)   # 8.5/10 stamp
    add_whoosh(77.4, 0.45, 0.26)

    # Seg 6: Node Video (78.0 - 94.0s)
    add_thud(78.45, 72, 0.40, 0.72)   # Heavy boulder impact
    add_pop(81.5, 360)         # Heavy
    add_pop(84.5, 340)         # Slow
    add_thud(88.5, 115, 0.22, 0.48)   # 6/10 stamp
    add_whoosh(93.4, 0.45, 0.24)

    # Seg 7: Adobe Premiere (94.0 - 109.0s)
    add_pop(97.5, 520)         # Pro / Giants
    add_pop(100.8, 580)        # Full Power
    add_thud(104.2, 125, 0.22, 0.50)  # 8/10 stamp
    add_whoosh(108.4, 0.45, 0.28)

    # Seg 8: Alight Motion (109.0 - 122.0s)
    add_pop(111.8, 620)        # Strong Mobile Edit
    add_pop(114.5, 680)        # Neon Motion
    add_thud(117.2, 130, 0.22, 0.52)  # 9/10 stamp
    add_whoosh(121.4, 0.45, 0.26)

    # Seg 9: #1 PC Crown + Subscribe & Like Outro (122.0 - 136.0s)
    add_chime(122.8, (523.25, 659.25, 783.99, 1046.5), 0.75, 0.30)
    add_whoosh(128.4, 0.45, 0.24)
    add_pop(129.1, 620)

    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        raw = bytearray()
        for s in buf:
            v = max(-0.98, min(0.98, s))
            raw.extend(struct.pack("<h", int(v * 32767)))
        wf.writeframes(bytes(raw))


def render_chunk(args):
    worker_id, start_idx, end_idx = args
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto("file:///home/antigravity/explainer_1080p.html?render=1", wait_until="load")
        page.evaluate("document.fonts.ready")

        for frame_idx in range(start_idx, end_idx):
            t = frame_idx / FPS
            page.evaluate(f"window.renderAtTime({t:.6f})")
            page.screenshot(path=f"{FRAMES_DIR}/frame_{frame_idx:04d}.png", type="png")
            if (frame_idx - start_idx) % 200 == 0:
                print(f"[Worker {worker_id}] frame {frame_idx}/{end_idx}")

        browser.close()


def main():
    if os.path.exists(FRAMES_DIR):
        shutil.rmtree(FRAMES_DIR)
    os.makedirs(FRAMES_DIR, exist_ok=True)

    gen_sfx_wav(WAV_PATH)

    chunk_size = math.ceil(TOTAL_FRAMES / WORKERS)
    tasks = []
    for w in range(WORKERS):
        s = w * chunk_size
        e = min(TOTAL_FRAMES, (w + 1) * chunk_size)
        if s < e:
            tasks.append((w, s, e))

    with multiprocessing.Pool(processes=WORKERS) as pool:
        pool.map(render_chunk, tasks)

    cmd = [
        "ffmpeg", "-y",
        "-framerate", str(FPS),
        "-i", f"{FRAMES_DIR}/frame_%04d.png",
        "-i", WAV_PATH,
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "18",
        "-preset", "fast",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        OUT_MP4,
    ]
    subprocess.run(cmd, check=True)
    print("Done:", OUT_MP4)


if __name__ == "__main__":
    main()
