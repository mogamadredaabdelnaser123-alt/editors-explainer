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

    def add_whoosh(t0, dur=0.24, amp=0.22):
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

    # 136.0s Phrase-beat SFX
    add_whoosh(0.0, 0.35, 0.25)        # Hook snap zoom
    add_pop(8.0, 480)                  # Tier 1 Easy
    add_pop(10.0, 560)                 # Tier 2 Medium
    add_pop(12.0, 640)                 # Tier 3 Hard
    add_whoosh(18.0, 0.25, 0.22)       # Easy Tier intro
    add_thud(26.0, 130, 0.20, 0.45)    # Shotcut 3/10 stamp
    add_whoosh(31.0, 0.42, 0.30)       # Whip pan to KineMaster
    add_chime(39.0, (659.25, 880.0), 0.35, 0.22)  # KineMaster sparkles
    add_thud(39.0, 140, 0.18, 0.40)    # KineMaster 4/10 stamp
    add_pop(44.0, 540)                 # Medium Tier / InShot
    add_pop(50.0, 680)                 # InShot 100% Free badge
    add_pop(57.0, 520)                 # CapCut hard cut
    add_pop(61.0, 620)                 # "تم في الكومنتات" speech bubble
    add_thud(68.0, 125, 0.20, 0.48)    # CapCut 8.5/10 stamp
    add_thud(74.48, 75, 0.38, 0.70)    # Node Video heavy boulder impact
    add_thud(84.0, 115, 0.20, 0.45)    # Node Video 6/10 stamp
    add_whoosh(90.0, 0.24, 0.22)       # Cut to Adobe Premiere
    add_thud(100.0, 125, 0.20, 0.48)   # Premiere 8/10 stamp
    add_whoosh(106.0, 0.30, 0.25)      # Alight Motion neon entry
    add_thud(112.0, 130, 0.20, 0.50)   # Alight Motion 9/10 stamp
    add_pop(116.0, 580)                # PC/Laptop card reveal
    add_chime(117.2, (523.25, 659.25, 783.99, 1046.5), 0.75, 0.30)  # #1 Crown fanfare
    add_pop(124.0, 620)                # Outro Subscribe & Like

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
