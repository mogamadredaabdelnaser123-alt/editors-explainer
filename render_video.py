import math
import os
import struct
import subprocess
import wave
from playwright.sync_api import sync_playwright

DURATION = 22.0
FPS = 30
TOTAL_FRAMES = int(DURATION * FPS)
SR = 44100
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
            if start + i >= n_samples: break
            p = i / count
            f = freq * (1.0 + 0.8 * (1.0 - p))
            env = math.sin(math.pi * p) * (1.0 - p)
            buf[start + i] += amp * env * math.sin(2 * math.pi * f * (i / SR))

    def add_thud(t0, freq=110, dur=0.22, amp=0.55):
        start = int(t0 * SR)
        count = int(dur * SR)
        for i in range(count):
            if start + i >= n_samples: break
            p = i / count
            f = freq * (1.0 - 0.55 * p)
            env = math.exp(-7.0 * p)
            buf[start + i] += amp * env * math.sin(2 * math.pi * f * (i / SR))

    def add_whoosh(t0, dur=0.24, amp=0.22):
        start = int(t0 * SR)
        count = int(dur * SR)
        seed = 12345
        for i in range(count):
            if start + i >= n_samples: break
            p = i / count
            seed = (1103515245 * seed + 12345) & 0x7fffffff
            noise = (seed / 0x3fffffff) - 1.0
            env = math.sin(math.pi * p)
            buf[start + i] += amp * env * noise * 0.45

    def add_chime(t0, freqs=(523.25, 659.25, 783.99), dur=0.45, amp=0.25):
        start = int(t0 * SR)
        count = int(dur * SR)
        for i in range(count):
            if start + i >= n_samples: break
            p = i / count
            env = math.exp(-4.5 * p)
            val = sum(math.sin(2 * math.pi * f * (i / SR)) for f in freqs) / len(freqs)
            buf[start + i] += amp * env * val

    # Phrase-beat SFX
    add_whoosh(0.0, 0.28, 0.25)
    add_pop(1.4, 480)
    add_pop(1.7, 560)
    add_pop(2.0, 640)
    add_thud(4.5, 130, 0.18, 0.45)
    add_whoosh(5.5, 0.25, 0.30)
    add_chime(6.5, (659.25, 880.0), 0.30, 0.22)
    add_thud(6.5, 140, 0.16, 0.40)
    add_pop(8.1, 680)
    add_pop(9.4, 520)
    add_thud(10.65, 125, 0.18, 0.48)
    add_thud(12.38, 75, 0.35, 0.70)   # heavy boulder
    add_thud(13.1, 115, 0.18, 0.45)
    add_whoosh(14.2, 0.20, 0.22)
    add_thud(15.25, 125, 0.18, 0.48)
    add_whoosh(16.5, 0.28, 0.25)
    add_thud(17.35, 130, 0.18, 0.50)
    add_chime(18.25, (523.25, 659.25, 783.99, 1046.5), 0.65, 0.30)
    add_pop(19.6, 620)

    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        raw = bytearray()
        for s in buf:
            v = max(-0.98, min(0.98, s))
            raw.extend(struct.pack("<h", int(v * 32767)))
        wf.writeframes(bytes(raw))

def main():
    os.makedirs(FRAMES_DIR, exist_ok=True)
    gen_sfx_wav(WAV_PATH)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto("file:///home/antigravity/explainer_1080p.html?render=1", wait_until="load")
        page.evaluate("document.fonts.ready")

        for frame_idx in range(TOTAL_FRAMES):
            t = frame_idx / FPS
            page.evaluate(f"window.renderAtTime({t:.6f})")
            page.screenshot(path=f"{FRAMES_DIR}/frame_{frame_idx:04d}.png", type="png")
            if frame_idx % 120 == 0:
                print(f"Rendered {frame_idx}/{TOTAL_FRAMES} frames...")

        browser.close()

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
