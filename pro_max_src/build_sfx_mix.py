import json
import os
import subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
DURATION = 136.0
N_SAMPLES = int(DURATION * SR)


def band_filter(sig, low=None, high=None, order=3):
    nyq = SR * 0.5
    if low and high:
        sos = butter(order, [max(20, low) / nyq, min(nyq - 100, high) / nyq], btype="band", output="sos")
    elif low:
        sos = butter(order, max(20, low) / nyq, btype="high", output="sos")
    elif high:
        sos = butter(order, min(nyq - 100, high) / nyq, btype="low", output="sos")
    else:
        return sig
    return sosfilt(sos, sig)


def sfx_whoosh(dur=0.38, freq_start=260, freq_end=2600, amp=0.45):
    n = int(dur * SR)
    t = np.linspace(0, 1, n, endpoint=False)
    rng = np.random.default_rng(101)
    noise = rng.standard_normal(n)
    # Time-varying sweep via overlapping bandpass bands weighted by bell curve
    low_band = band_filter(noise, 180, 700)
    mid_band = band_filter(noise, 600, 1900)
    high_band = band_filter(noise, 1600, 4800)
    w_low = np.exp(-((t - 0.25) / 0.22) ** 2)
    w_mid = np.exp(-((t - 0.50) / 0.20) ** 2)
    w_high = np.exp(-((t - 0.72) / 0.20) ** 2)
    env = np.sin(np.pi * t) ** 1.4
    sub = np.sin(2 * np.pi * (freq_start * 0.25 + (1 - t) * 50) * t * dur) * np.exp(-t * 6.0) * 0.25
    return ((low_band * w_low + mid_band * w_mid + high_band * w_high) * env * 0.65 + sub) * amp


def sfx_punch(amp=0.50):
    dur = 0.18
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    f = 155 * np.exp(-t * 24.0) + 42
    phase = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(phase) * np.exp(-t * 18.0)
    click = band_filter(np.random.default_rng(7).standard_normal(n), 900, 3800) * np.exp(-t * 95.0) * 0.4
    return (body + click) * amp


def sfx_cut(amp=0.25):
    dur = 0.11
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = band_filter(np.random.default_rng(13).standard_normal(n), 1100, 4500) * np.exp(-t * 55.0)
    sub = np.sin(2 * np.pi * np.cumsum(120 * np.exp(-t * 30) + 55) / SR) * np.exp(-t * 28.0) * 0.5
    return (noise * 0.5 + sub) * amp


def sfx_tick(amp=0.14):
    dur = 0.045
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.sin(2 * np.pi * (950 + 450 * np.exp(-t * 90)) * t) * np.exp(-t * 95.0)
    return sig * amp


def sfx_pop(amp=0.34):
    dur = 0.12
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    f = 420 + 680 * (1 - np.exp(-t * 45))
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 32.0)
    return sig * amp


def sfx_thud(amp=0.58):
    dur = 0.34
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    f = 135 * np.exp(-t * 22.0) + 38
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10.5)
    crunch = band_filter(np.random.default_rng(42).standard_normal(n), 180, 1400) * np.exp(-t * 32.0) * 0.45
    return np.tanh((body * 1.1 + crunch) * 1.2) * amp


def sfx_boulder(amp=0.70):
    dur = 0.72
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    rng = np.random.default_rng(99)
    f = 110 * np.exp(-t * 12.0) + 32
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.2)
    debris = band_filter(rng.standard_normal(n), 90, 950) * np.exp(-t * 7.5) * 0.65
    crack = band_filter(rng.standard_normal(n), 1200, 4200) * np.exp(-t * 28.0) * 0.35
    return np.tanh((sub * 1.2 + debris + crack) * 1.3) * amp


def sfx_buzz(amp=0.35):
    dur = 0.28
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    # Warm low-passed dual sawtooth error buzz
    s1 = 2 * ((148 * t) % 1) - 1
    s2 = 2 * ((155 * t) % 1) - 1
    raw = band_filter(0.5 * (s1 + s2), 90, 950)
    env = np.minimum(1.0, t / 0.015) * np.exp(-t * 7.5)
    return raw * env * amp


def sfx_lock(amp=0.36):
    dur = 0.16
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    c1 = np.sin(2 * np.pi * 1650 * t) * np.exp(-t * 65.0)
    c2 = np.sin(2 * np.pi * 2450 * np.maximum(0, t - 0.035)) * np.exp(-np.maximum(0, t - 0.035) * 55.0) * (t >= 0.035)
    noise = band_filter(np.random.default_rng(5).standard_normal(n), 1800, 5500) * np.exp(-t * 85.0) * 0.4
    return (c1 * 0.5 + c2 * 0.6 + noise) * amp


def sfx_clap(amp=0.58):
    dur = 0.22
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    rng = np.random.default_rng(31)
    wood = band_filter(rng.standard_normal(n), 750, 3400) * np.exp(-t * 48.0)
    body = np.sin(2 * np.pi * 480 * t) * np.exp(-t * 52.0) * 0.4
    snap = band_filter(rng.standard_normal(n), 1800, 6200) * np.exp(-t * 110.0) * 0.7
    return (wood + body + snap) * amp


def sfx_chime(notes=(523.25, 659.25, 783.99, 1046.5), dur=0.85, amp=0.36):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    out = np.zeros(n)
    for idx, freq in enumerate(notes):
        delay = idx * 0.055
        dt = np.maximum(0, t - delay)
        active = (t >= delay).astype(float)
        tone = (
            0.7 * np.sin(2 * np.pi * freq * dt)
            + 0.22 * np.sin(2 * np.pi * freq * 2.0 * dt)
            + 0.08 * np.sin(2 * np.pi * freq * 3.0 * dt)
        )
        env = np.minimum(1.0, dt / 0.008) * np.exp(-dt * 4.8) * active
        out += tone * env
    return (out / max(1, len(notes) * 0.55)) * amp


def sfx_riser(dur=1.0, amp=0.42):
    n = int(dur * SR)
    t = np.linspace(0, 1, n, endpoint=False)
    f = 160 * (9.0 ** t)
    phase = 2 * np.pi * np.cumsum(f) / SR
    tone = 0.6 * np.sin(phase) + 0.3 * np.sin(phase * 1.5)
    noise = band_filter(np.random.default_rng(77).standard_normal(n), 600, 5000) * (t ** 2) * 0.45
    env = (t ** 1.8) * np.minimum(1.0, (1.0 - t) / 0.05)
    return (tone + noise) * env * amp


def place(buf, sound, time_sec, gain=1.0):
    idx = int(time_sec * SR)
    if idx >= len(buf):
        return
    end = min(len(buf), idx + len(sound))
    if end > idx:
        buf[idx:end] += sound[: end - idx] * gain


def build_subtle_underscore():
    """Clean, low-level 120 BPM motion pulse so there is zero dead air between VO phrases."""
    beat_sec = 0.5  # 120 BPM
    bed = np.zeros(N_SAMPLES, dtype=np.float32)
    t_total = np.linspace(0, DURATION, N_SAMPLES, endpoint=False)

    # Soft warm sub pad chord progression changing per scene
    chords = [
        (0, 14, [110.0, 164.81, 220.0]),      # Am
        (14, 34, [98.0, 146.83, 196.0]),      # G
        (34, 54, [87.31, 130.81, 174.61]),    # F
        (54, 74, [98.0, 146.83, 220.0]),      # G6
        (74, 94, [130.81, 196.0, 261.63]),    # C
        (94, 114, [82.41, 123.47, 164.81]),   # Em
        (114, 126, [110.0, 164.81, 246.94]),  # Am9
        (126, 136, [130.81, 196.0, 329.63]),  # Cmaj7 climax
    ]
    for s, e, freqs in chords:
        i0, i1 = int(s * SR), int(e * SR)
        seg_t = t_total[i0:i1]
        pad = sum(np.sin(2 * np.pi * f * seg_t) for f in freqs) / len(freqs)
        # Smooth crossfade envelope
        n_seg = i1 - i0
        fade = np.ones(n_seg)
        f_len = min(int(0.4 * SR), n_seg // 4)
        fade[:f_len] = np.linspace(0, 1, f_len)
        fade[-f_len:] = np.linspace(1, 0, f_len)
        bed[i0:i1] += pad * fade * 0.045

    # Crisp subtle kick + closed hat on beats
    kick = sfx_punch(amp=0.14)
    hat_n = int(0.035 * SR)
    hat_t = np.linspace(0, 0.035, hat_n, endpoint=False)
    hat = band_filter(np.random.default_rng(88).standard_normal(hat_n), 4500, 10000) * np.exp(-hat_t * 110.0) * 0.045

    b = 0.0
    step = 0
    while b < DURATION - 0.5:
        if step % 2 == 0:
            place(bed, kick, b, 0.85)
        else:
            place(bed, hat, b, 0.90)
        place(bed, hat, b + 0.25, 0.45)
        b += beat_sec
        step += 1

    return bed


def main():
    with open("/home/antigravity/pro-max-explainer/src/timeline_data.json", "r", encoding="utf-8") as f:
        meta = json.load(f)

    sfx_bus = np.zeros(N_SAMPLES, dtype=np.float32)

    # Pre-synthesize reusable SFX assets
    assets = {
        "whoosh": sfx_whoosh(0.36, amp=0.42),
        "whip": sfx_whoosh(0.28, 350, 3200, amp=0.48),
        "punch": sfx_punch(amp=0.52),
        "cut": sfx_cut(amp=0.22),
        "tick": sfx_tick(amp=0.12),
        "pop": sfx_pop(amp=0.35),
        "thud": sfx_thud(amp=0.55),
        "boulder": sfx_boulder(amp=0.68),
        "buzz": sfx_buzz(amp=0.34),
        "lock": sfx_lock(amp=0.38),
        "clap": sfx_clap(amp=0.58),
        "riser": sfx_riser(1.0, amp=0.38),
        "chime_soft": sfx_chime((523.25, 659.25, 783.99), 0.6, amp=0.30),
        "chime_king": sfx_chime((523.25, 659.25, 783.99, 987.77, 1174.66), 1.0, amp=0.42),
        "chime_end": sfx_chime((659.25, 783.99, 1046.5), 0.75, amp=0.38),
    }

    # Composite stamps
    stamp_bad = assets["thud"] * 0.9
    place(sfx_bus, np.zeros(10), 0)  # no-op check
    for seg in meta["segments"]:
        for cue_name, cue_t in seg["sfx"]:
            if cue_name == "stamp_bad":
                place(sfx_bus, assets["thud"], cue_t, 1.0)
                place(sfx_bus, assets["buzz"], cue_t + 0.05, 0.85)
            elif cue_name == "stamp_good":
                place(sfx_bus, assets["thud"], cue_t, 0.95)
                place(sfx_bus, assets["chime_soft"], cue_t + 0.04, 0.95)
            elif cue_name == "stamp_king":
                place(sfx_bus, assets["thud"], cue_t, 1.1)
                place(sfx_bus, assets["chime_king"], cue_t + 0.03, 1.0)
            elif cue_name == "crown":
                place(sfx_bus, assets["chime_king"], cue_t, 0.85)
                place(sfx_bus, assets["lock"], cue_t + 0.18, 0.90)
            elif cue_name in assets:
                place(sfx_bus, assets[cue_name], cue_t, 1.0)

        # Subtle marker ticks on key highlighted caption words (every 3rd word + first word of phrase)
        for idx, w in enumerate(seg["words"]):
            if idx == 0 or (idx % 3 == 0 and len(w["word"]) > 2):
                place(sfx_bus, assets["tick"], w["start"], 0.65)

    # Save SFX + underscore separately so ffmpeg can apply true sidechain ducking against VO!
    bed = build_subtle_underscore()
    bed_sfx = np.tanh(sfx_bus + bed) * 0.82

    sfx_wav = "/home/antigravity/pro-max-explainer/audio/sfx_bed_136s.wav"
    wavfile.write(sfx_wav, SR, np.clip(bed_sfx * 32767.0, -32768, 32767).astype(np.int16))

    vo_wav = "/home/antigravity/pro-max-explainer/audio/voiceover_136s.wav"
    final_wav = "/home/antigravity/pro-max-explainer/audio/final_mix_136s.wav"

    # Mix with sidechain compression: SFX/underscore ducks smoothly whenever VO speaks, VO gets crisp broadcast EQ + gentle limiting
    filter_complex = (
        "[0:a]highpass=f=85,equalizer=f=2800:t=q:w=1.2:g=2.5,acompressor=threshold=-18dB:ratio=3:attack=8:release=120,asplit=2[vo_main][vo_sc];"
        "[1:a][vo_sc]sidechaincompress=threshold=0.02:ratio=5:attack=15:release=220:makeup=1[bed_ducked];"
        "[vo_main][bed_ducked]amix=inputs=2:weights=1.15 0.55:duration=first:normalize=0,"
        "alimiter=limit=0.92:attack=5:release=50[out]"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", vo_wav,
            "-i", sfx_wav,
            "-filter_complex", filter_complex,
            "-map", "[out]",
            "-t", f"{DURATION:.3f}",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
            final_wav,
        ],
        check=True,
    )
    print(f"Created ducked final audio mix: {final_wav}")


if __name__ == "__main__":
    main()
