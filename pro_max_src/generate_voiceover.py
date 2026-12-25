import asyncio
import json
import os
import subprocess
import edge_tts
import numpy as np
from scipy.io import wavfile

VOICE = "ar-SA-HamedNeural"
RATE = "+24%"
SAMPLE_RATE = 48000
TOTAL_DURATION = 136.0

# Tight, punchy Arabic phrases engineered to fit comfortably inside each micro-cut window
# (id, scene_id, start_target, max_end, tts_text, display_text_override, sfx_cues)
SEGMENTS = [
    # Scene 1: 0:00 - 0:14 (14.0s) Hook & Tiers
    ("s1_01", 1, 0.15, 1.55, "بص يا معلم!", None, [("whoosh", 0.0), ("tick", 0.15)]),
    ("s1_02", 1, 1.65, 4.95, "هنفرز أشهر برامج المونتاج من الأسهل للأصعب.", None, [("cut", 1.60)]),
    ("s1_03", 1, 5.05, 7.75, "قسمناهم تلات مستويات:", None, [("cut", 5.00)]),
    ("s1_04", 1, 7.85, 9.65, "Easy للمبتدئين،", None, [("thud", 7.85)]),
    ("s1_05", 1, 9.75, 11.65, "Medium للشغل السريع،", None, [("thud", 9.75)]),
    ("s1_06", 1, 11.75, 13.85, "و Hard للناس التقيلة!", None, [("thud", 11.75), ("whoosh", 13.75)]),

    # Scene 2: 0:14 - 0:34 (20.0s) Shotcut (3/10)
    ("s2_01", 2, 14.15, 16.35, "أول محطة: Shotcut.", None, [("whip", 14.00)]),
    ("s2_02", 2, 16.45, 19.65, "مجاني وخفيف على الأجهزة الضعيفة.", None, [("cut", 16.40)]),
    ("s2_03", 2, 19.75, 22.95, "تقص فيديو وتظبط صوت بسيط.", None, [("cut", 19.70)]),
    ("s2_04", 2, 23.05, 26.25, "بس أول ما تطلب أنيميشن أو مؤثرات،", None, [("cut", 23.00)]),
    ("s2_05", 2, 26.35, 29.65, "الواجهة ناشفة وإمكانياته محدودة جدا.", None, [("buzz", 26.40)]),
    ("s2_06", 2, 29.75, 33.80, "ينفع للبدايات، وتقييمه: تلاتة من عشرة!", None, [("cut", 29.70), ("stamp_bad", 32.00), ("whoosh", 33.75)]),

    # Scene 3: 0:34 - 0:54 (20.0s) KineMaster (4/10)
    ("s3_01", 3, 34.15, 36.75, "تاني برنامج: KineMaster للموبايل.", None, [("punch", 34.00)]),
    ("s3_02", 3, 36.85, 40.05, "مليان فلاتر وانتقالات جاهزة.", None, [("cut", 36.80)]),
    ("s3_03", 3, 40.15, 43.25, "طبقات فوق بعض وكروما بسرعة.", None, [("cut", 40.10)]),
    ("s3_04", 3, 43.35, 46.75, "بس القيود كتير وفيه علامة مائية.", None, [("buzz", 44.30)]),
    ("s3_05", 3, 46.85, 50.25, "بيتقل في المشاريع والتصدير باشتراك.", None, [("cut", 46.80), ("lock", 48.60)]),
    ("s3_06", 3, 50.35, 53.80, "حلو للريلز، وتقييمه: أربعة من عشرة!", None, [("cut", 50.30), ("stamp_bad", 52.10), ("whip", 53.75)]),

    # Scene 4: 0:54 - 1:14 (20.0s) InShot (Medium)
    ("s4_01", 4, 54.15, 57.15, "المستوى Medium مع: InShot.", None, [("whip", 54.00)]),
    ("s4_02", 4, 57.25, 60.65, "سريع والتايم لاين على الموبايل مريح.", None, [("cut", 57.20)]),
    ("s4_03", 4, 60.75, 64.15, "الأغلب مجاني: قص وسرعة وموسيقى.", None, [("cut", 60.70), ("chime_soft", 61.50)]),
    ("s4_04", 4, 64.25, 67.75, "لكن فيه خمس أو ست مؤثرات بريميوم،", None, [("cut", 64.20)]),
    ("s4_05", 4, 67.85, 71.15, "عليهم قفل، والباقي مفتوح تمام.", None, [("lock", 68.25)]),
    ("s4_06", 4, 71.25, 73.85, "اختيار ممتاز في فئة Medium!", None, [("cut", 71.20), ("thud", 72.55), ("punch", 73.80)]),

    # Scene 5: 1:14 - 1:34 (20.0s) CapCut (8.5/10)
    ("s5_01", 5, 74.15, 77.05, "الوحش اللي قلب الدنيا: CapCut!", None, [("punch", 74.00)]),
    ("s5_02", 5, 77.15, 80.95, "ذكاء اصطناعي وتفريغ خلفية وكابشن تلقائي.", None, [("cut", 77.10)]),
    ("s5_03", 5, 81.05, 84.75, "قوالب تريند على الموبايل والبي سي.", None, [("cut", 81.00)]),
    ("s5_04", 5, 84.85, 88.25, "أكيد شفت الكل بيكتب: تم في الكومنتات!", None, [("cut", 84.80), ("pop", 86.75)]),
    ("s5_05", 5, 88.35, 91.25, "أفكتات ضخمة وكي فريمز ناعمة.", None, [("cut", 88.30)]),
    ("s5_06", 5, 91.35, 93.85, "تقييمه وبجدارة: تمانية ونص من عشرة!", None, [("cut", 91.30), ("stamp_good", 92.45), ("whip", 93.80)]),

    # Scene 6: 1:34 - 1:54 (20.0s) Node Video (6/10)
    ("s6_01", 6, 94.15, 96.75, "ندخل في التقيل: Node Video!", None, [("whip", 94.00)]),
    ("s6_02", 6, 96.85, 100.35, "نظام النودز تحكم مرعب في الثري دي.", None, [("cut", 96.80)]),
    ("s6_03", 6, 100.45, 103.65, "مؤثرات سينمائية تقيلة على الموبايل.", None, [("cut", 100.40)]),
    ("s6_04", 6, 103.75, 107.35, "بس الجهاز بيسخن وصخرة بتقع عالأداء!", None, [("cut", 103.70), ("boulder", 105.35)]),
    ("s6_05", 6, 107.45, 110.65, "الريندر بطيء ومحتاج جهاز وحش.", None, [("buzz", 107.55)]),
    ("s6_06", 6, 110.75, 113.85, "قوي بس متعب، تقييمه: ستة من عشرة!", None, [("cut", 110.70), ("thud", 112.40), ("whoosh", 113.80)]),

    # Scene 7: 1:54 - 2:06 (12.0s) Adobe Premiere (8/10)
    ("s7_01", 7, 114.15, 117.15, "وقت الاحتراف: Adobe Premiere Pro.", None, [("clap", 114.10)]),
    ("s7_02", 7, 117.25, 120.25, "ملك مونتاج البي سي واللاب توب.", None, [("cut", 117.20)]),
    ("s7_03", 7, 120.35, 123.35, "تراكات لا نهائية وتصحيح ألوان سينمائي.", None, [("cut", 120.30)]),
    ("s7_04", 7, 123.45, 125.85, "تقييمه المستحق: تمانية من عشرة!", None, [("stamp_good", 124.50), ("riser", 125.00)]),

    # Scene 8: 2:06 - 2:16 (10.0s) Alight Motion (9/10) + Climax
    ("s8_01", 8, 126.10, 128.35, "المركز الأول: Alight Motion!", None, [("chime_king", 126.10)]),
    ("s8_02", 8, 128.45, 130.75, "منحنيات حركة ناعمة وموشن بلور خرافي!", None, [("cut", 128.40)]),
    ("s8_03", 8, 130.85, 133.65, "تسعة من عشرة! KING البي سي واللاب توب!", None, [("stamp_king", 131.05), ("crown", 132.10)]),
    ("s8_04", 8, 133.75, 135.85, "لايك وسبسكرايب يا معلم!", None, [("cut", 133.70), ("chime_end", 134.95)]),
]


def trim_silence(samples, sr, thresh=0.015):
    abs_s = np.abs(samples)
    idx = np.where(abs_s > thresh)[0]
    if len(idx) == 0:
        return samples, 0.0
    pad = int(0.03 * sr)
    start = max(0, idx[0] - pad)
    end = min(len(samples), idx[-1] + pad)
    return samples[start:end], start / sr


async def synth_segment(seg_id, text, out_dir):
    mp3_path = os.path.join(out_dir, f"{seg_id}.mp3")
    wav_path = os.path.join(out_dir, f"{seg_id}.wav")
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    audio_bytes = bytearray()
    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            words.append({
                "text": chunk["text"],
                "offset": chunk["offset"] / 1e7,
                "duration": chunk["duration"] / 1e7,
            })
    with open(mp3_path, "wb") as f:
        f.write(audio_bytes)
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", mp3_path, "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", wav_path],
        check=True,
    )
    sr, data = wavfile.read(wav_path)
    samples = data.astype(np.float32) / 32768.0
    trimmed, lead_trim_sec = trim_silence(samples, sr)
    trim_wav = wav_path.replace(".wav", "_trim.wav")
    wavfile.write(trim_wav, sr, np.clip(trimmed * 32767.0, -32768, 32767).astype(np.int16))

    adj_words = []
    for w in words:
        adj_words.append({
            "text": w["text"],
            "offset": max(0.0, w["offset"] - lead_trim_sec),
            "duration": w["duration"],
        })
    return trim_wav, len(trimmed) / sr, adj_words


async def main():
    out_dir = "/home/antigravity/pro-max-explainer/audio/segments"
    os.makedirs(out_dir, exist_ok=True)

    timeline = []
    master = np.zeros(int(TOTAL_DURATION * SAMPLE_RATE), dtype=np.float32)

    cursor = 0.0
    for seg_id, scene_id, start_target, max_end, text, _, sfx_cues in SEGMENTS:
        wav_path, raw_dur, words = await synth_segment(seg_id, text, out_dir)
        actual_start = max(start_target, cursor + 0.05)
        if actual_start >= max_end - 0.35:
            actual_start = start_target  # clamp to scene boundary
        avail = max(0.4, max_end - actual_start)

        speed = 1.0
        final_wav = wav_path
        if raw_dur > avail:
            speed = min(1.32, (raw_dur / avail) * 1.02)
            sped_wav = wav_path.replace(".wav", "_fit.wav")
            subprocess.run(
                ["ffmpeg", "-y", "-v", "error", "-i", wav_path, "-filter:a", f"atempo={speed:.4f}", "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", sped_wav],
                check=True,
            )
            final_wav = sped_wav
            words = [
                {
                    "text": w["text"],
                    "offset": w["offset"] / speed,
                    "duration": w["duration"] / speed,
                }
                for w in words
            ]

        sr, pcm = wavfile.read(final_wav)
        samples = pcm.astype(np.float32) / 32768.0
        dur = len(samples) / sr
        start_idx = int(actual_start * SAMPLE_RATE)
        end_idx = min(len(master), start_idx + len(samples))
        if end_idx > start_idx:
            master[start_idx:end_idx] += samples[: end_idx - start_idx]

        global_words = []
        for w in words:
            ws = actual_start + w["offset"]
            we = ws + max(0.10, w["duration"])
            global_words.append({
                "word": w["text"],
                "start": round(ws, 3),
                "end": round(we, 3),
            })

        cursor = actual_start + dur
        timeline.append({
            "id": seg_id,
            "scene": scene_id,
            "text": text,
            "start": round(actual_start, 3),
            "end": round(actual_start + dur, 3),
            "window_start": start_target,
            "window_end": max_end,
            "speed_ratio": round(speed, 3),
            "words": global_words,
            "sfx": sfx_cues,
        })
        print(f"{seg_id}: {actual_start:.2f}s -> {actual_start+dur:.2f}s (win {start_target:.2f}-{max_end:.2f}, speed {speed:.2f}x) | {len(global_words)} words")

    peak = np.max(np.abs(master)) + 1e-9
    master = master / peak * 0.88
    vo_wav = "/home/antigravity/pro-max-explainer/audio/voiceover_136s.wav"
    wavfile.write(vo_wav, SAMPLE_RATE, np.clip(master * 32767.0, -32768, 32767).astype(np.int16))

    meta_path = "/home/antigravity/pro-max-explainer/src/timeline_data.json"
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump({"duration": TOTAL_DURATION, "fps": 30, "segments": timeline}, f, ensure_ascii=False, indent=2)
    print(f"Saved {vo_wav} ({TOTAL_DURATION}s) and {meta_path}")


if __name__ == "__main__":
    asyncio.run(main())
