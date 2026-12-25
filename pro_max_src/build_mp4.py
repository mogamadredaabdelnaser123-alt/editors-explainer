import argparse
import json
import multiprocessing as mp
import os
import subprocess
import time
from playwright.sync_api import sync_playwright

TOTAL_FRAMES = 4080
FPS = 30
SRC_DIR = "/home/antigravity/pro-max-explainer/src"
STAGE_URL = f"file://{SRC_DIR}/stage.html"
BUNDLE_PATH = f"{SRC_DIR}/timeline_bundle.json"
AUDIO_PATH = "/home/antigravity/pro-max-explainer/audio/final_mix_136s.wav"
DIST_DIR = "/home/antigravity/pro-max-explainer/dist"
OUT_MP4 = f"{DIST_DIR}/editors_explainer_pro_max_1080p.mp4"


def load_bundle():
    with open(BUNDLE_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def render_preview():
    preview_dir = f"{DIST_DIR}/previews"
    os.makedirs(preview_dir, exist_ok=True)
    bundle = load_bundle()
    sample_times = [0.6, 12.2, 32.3, 52.4, 66.0, 86.2, 105.7, 114.6, 132.4, 134.8]

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(STAGE_URL, wait_until="load")
        page.evaluate("(b) => window.PRO_MAX.init(b)", bundle)
        page.wait_for_function("() => window.__ENGINE_READY === true")

        for idx, t in enumerate(sample_times):
            page.evaluate("(t) => window.PRO_MAX.seekTo(t)", t)
            out_png = os.path.join(preview_dir, f"preview_{idx:02d}_t{t:.1f}.png")
            page.screenshot(path=out_png, type="png")
            print("Saved", out_png)
        browser.close()


def render_chunk(args):
    worker_id, start_frame, end_frame, chunk_path = args
    bundle = load_bundle()
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(FPS), "-i", "-",
        "-c:v", "libx264", "-preset", "medium", "-crf", "16",
        "-pix_fmt", "yuv420p", "-r", str(FPS),
        chunk_path,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(STAGE_URL, wait_until="load")
        page.evaluate("(b) => window.PRO_MAX.init(b)", bundle)
        page.wait_for_function("() => window.__ENGINE_READY === true")

        for f_idx in range(start_frame, end_frame):
            t = f_idx / FPS
            page.evaluate("(t) => window.PRO_MAX.seekTo(t)", t)
            jpg_bytes = page.screenshot(type="jpeg", quality=95)
            proc.stdin.write(jpg_bytes)
            if (f_idx - start_frame) % 150 == 0:
                print(f"[Worker {worker_id}] frame {f_idx}/{end_frame}")
        browser.close()

    proc.stdin.close()
    ret = proc.wait()
    if ret != 0:
        raise RuntimeError(f"Worker {worker_id} ffmpeg exited with {ret}")
    return chunk_path


def render_full(workers=4):
    os.makedirs(DIST_DIR, exist_ok=True)
    chunks_dir = f"{DIST_DIR}/chunks"
    os.makedirs(chunks_dir, exist_ok=True)

    t0 = time.time()
    per_w = TOTAL_FRAMES // workers
    tasks = []
    for w in range(workers):
        sf = w * per_w
        ef = TOTAL_FRAMES if w == workers - 1 else (w + 1) * per_w
        tasks.append((w, sf, ef, os.path.join(chunks_dir, f"chunk_{w}.mp4")))

    with mp.Pool(processes=workers) as pool:
        chunk_files = pool.map(render_chunk, tasks)

    concat_list = os.path.join(chunks_dir, "concat.txt")
    with open(concat_list, "w") as f:
        for cf in chunk_files:
            f.write(f"file '{cf}'\n")

    # Concat chunks and mux with final ducked 48kHz audio into H.264 + AAC MP4
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-f", "concat", "-safe", "0", "-i", concat_list,
            "-i", AUDIO_PATH,
            "-c:v", "copy",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart",
            "-shortest",
            OUT_MP4,
        ],
        check=True,
    )
    elapsed = time.time() - t0
    print(f"Rendered full MP4 in {elapsed:.1f}s -> {OUT_MP4}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", action="store_true")
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()
    if args.preview:
        render_preview()
    else:
        render_full(args.workers)
