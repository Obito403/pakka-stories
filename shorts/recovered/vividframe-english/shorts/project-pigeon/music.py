"""Synthesized, driving Shorts-style background music (original composition, no samples).
Groove drums + bass + chord stabs + a catchy lead hook, with risers, impacts, drops and breakdowns
placed on story beats. Usage: music, kick_env = build(SR, N, BPM, SECTIONS, hits)"""
import numpy as np

def _tt(SR, d): return np.arange(int(d * SR)) / SR
def _lp(SR, x, c):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def _hp(SR, x, c):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
midi = lambda m: 440 * 2 ** ((m - 69) / 12)

def build(SR, N, bpm, sections, hits=(), seed=7):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm; s16 = beat / 4
    out = {k: np.zeros(N, np.float32) for k in ("drum", "bass", "chord", "lead", "pad", "fx")}
    kick_env = np.zeros(N, np.float32)
    def put(bus, sig, t0, g=1.0):
        i = int(t0 * SR); j = min(N, i + len(sig))
        if 0 <= i < N and j > i: out[bus][i:j] += sig[: j - i] * g
    noise = lambda d: rng.standard_normal(int(d * SR)).astype(np.float32)
    # ---- instruments ----
    def kick(g=1.0):
        t = _tt(SR, 0.32); f = 45 + 95 * np.exp(-t * 28)
        return ((np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) + _hp(SR, noise(0.32), 3000) * np.exp(-t * 200) * 0.25) * g).astype(np.float32)
    def clap():
        t = _tt(SR, 0.22); n = noise(0.22); env = np.zeros_like(t)
        for k, o in enumerate([0, 0.012, 0.024]): env += np.exp(-np.clip(t - o, 0, None) * (60 if k < 2 else 14)) * (t >= o)
        return (_hp(SR, _lp(SR, n * env, 3500), 900) * 0.9).astype(np.float32)
    def hat(open_=False):
        d = 0.22 if open_ else 0.05; t = _tt(SR, d); return (_hp(SR, noise(d), 7000) * np.exp(-t * (14 if open_ else 90)) * 0.5).astype(np.float32)
    def shaker():
        t = _tt(SR, 0.06); return (_hp(SR, noise(0.06), 5000) * np.sin(np.pi * t / 0.06) * 0.18).astype(np.float32)
    def saw(f, d, nh=10):
        t = _tt(SR, d); return sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, nh + 1)).astype(np.float32)
    def bassnote(m, d):
        t = _tt(SR, d); s = _lp(SR, saw(midi(m), d, 8), 700) + 0.6 * np.sin(2 * np.pi * midi(m) * t)
        return (s * np.minimum(1, t / 0.005) * (0.55 + 0.45 * np.exp(-t * 8)) * np.minimum(1, (d - t) / 0.02).clip(0)).astype(np.float32)
    def stab(ms, d, cut=2600):
        t = _tt(SR, d); s = sum(saw(midi(m) * (1 + dt), d, 8) for m in ms for dt in (-0.004, 0.004)) / (2 * len(ms))
        return (_lp(SR, s, cut) * np.minimum(1, t / 0.004) * np.exp(-t * 7)).astype(np.float32)
    def lead(m, d, bright=1.0):
        t = _tt(SR, d); f = midi(m) * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.15)); ph = 2 * np.pi * np.cumsum(f) / SR
        s = sum(np.sin(k * ph) / k for k in (1, 3, 5, 7)) * 0.8 + 0.3 * np.sin(2 * ph)
        s = _lp(SR, s.astype(np.float32), 2600 * bright)
        return (s * np.minimum(1, t / 0.008) * np.minimum(1, (d - t) / 0.04).clip(0) * (0.7 + 0.3 * np.exp(-t * 6))).astype(np.float32)
    def pad(ms, d):
        t = _tt(SR, d); s = sum(saw(midi(m) * (1 + dt), d, 6) for m in ms for dt in (-0.006, 0, 0.006)) / (3 * len(ms))
        return (_lp(SR, s, 1300) * np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.6).clip(0)).astype(np.float32)
    def riser(d):
        t = _tt(SR, d); n = noise(d); k = t / d
        s = _hp(SR, n, 1500) * k ** 2 * 0.5 + np.sin(2 * np.pi * np.cumsum(200 + 1400 * k ** 2) / SR) * k ** 1.5 * 0.25
        return s.astype(np.float32)
    def impact():
        t = _tt(SR, 2.2); boom = np.sin(2 * np.pi * np.cumsum(30 + 80 * np.exp(-t * 6)) / SR) * np.exp(-t * 2.2)
        crash = _hp(SR, noise(2.2), 3500) * np.exp(-t * 2.0) * 0.45
        return (boom * 1.1 + crash).astype(np.float32)
    def downlift(d=1.0):
        t = _tt(SR, d); return (_lp(SR, noise(d), 2500) * np.exp(-t * 3) * 0.4).astype(np.float32)
    # ---- harmony: i - VI - III - VII in A minor ----
    PROG = [(45, [69, 72, 76]), (41, [65, 69, 72]), (48, [67, 72, 76]), (43, [67, 71, 74])]
    HOOK = [(0, 76, .45), (.5, 79, .45), (1, 81, .45), (1.5, 79, .3), (2, 76, .9), (3, 74, .45), (3.5, 76, .45),
            (4, 72, .45), (4.5, 74, .45), (5, 76, .9), (6, 79, .45), (6.5, 81, .3), (7, 84, .9)]
    def style_at(t):
        for a, b, st in sections:
            if a <= t < b: return st
        return None
    nb = int(N / SR / s16) + 1
    for step in range(nb):
        t = step * s16; st = style_at(t)
        if st is None or st == "silence": continue
        b16 = step % 16; bar = step // 16; root, ch = PROG[bar % 4]
        on_beat = b16 % 4 == 0
        if st in ("A", "B", "peak", "drop", "outro"):
            if on_beat: put("drum", kick(), t, 0.95); kick_env[int(t * SR):int(t * SR) + int(0.25 * SR)] += np.exp(-_tt(SR, 0.25) * 10)[: max(0, min(int(0.25 * SR), N - int(t * SR)))]
            if b16 in (4, 12): put("drum", clap(), t, 0.75)
            if b16 % 2 == 1: put("drum", hat(), t, 0.55 if st != "A" else 0.4)
            if st in ("peak", "drop") and b16 in (2, 6, 10, 14): put("drum", hat(True), t, 0.35)
            put("drum", shaker(), t, 0.6 if b16 % 2 else 0.3)
            # bass: root on the beat, octave bounce on the off-8th
            if b16 % 4 == 0: put("bass", bassnote(root, s16 * 1.8), t, 0.75)
            if b16 % 4 == 2: put("bass", bassnote(root + 12, s16 * 1.4), t, 0.55)
            if b16 in (3, 7, 11, 15) and st != "A": put("chord", stab(ch, s16 * 2.2), t, 0.5)
            if st in ("B", "peak", "drop") or (st == "outro" and bar % 2 == 0):
                ph = (step % 32) / 4
                for (o, m, d) in HOOK:
                    if abs(ph - o) < 1e-6: put("lead", lead(m + (12 if st == "drop" else 0), d * beat, 1.2 if st == "drop" else 1.0), t, 0.42)
        elif st == "gag":  # bouncy half-time
            if b16 in (0, 10): put("drum", kick(), t, 0.9)
            if b16 == 8: put("drum", clap(), t, 0.8)
            if b16 % 4 == 2: put("drum", hat(), t, 0.4)
            if b16 in (0, 3, 6, 10, 13): put("bass", bassnote(root + (12 if b16 in (3, 13) else 0), s16 * 1.2), t, 0.8)
            if b16 in (2, 6, 14): put("chord", stab(ch, s16 * 1.5, 3200), t, 0.55)
        elif st == "break":
            if b16 == 0: put("pad", pad(ch, beat * 4), t, 0.6)
            if on_beat: put("drum", _lp(SR, kick(0.6), 300), t, 0.6)
        elif st == "build":
            if b16 == 0: put("pad", pad(ch, beat * 4), t, 0.4)
            seg = next((a, b) for a, b, s2 in sections if s2 == "build" and a <= t < b)
            k = (t - seg[0]) / max(0.01, seg[1] - seg[0]); div = 4 if k < 0.5 else 2 if k < 0.8 else 1
            if step % div == 0: put("drum", clap(), t, 0.35 + 0.5 * k)
            if on_beat: put("drum", kick(), t, 0.7)
        elif st == "tension":
            if b16 == 0: put("pad", pad([ch[0] - 12, ch[0] - 5], beat * 4), t, 0.5)
    for (t, kind) in hits:
        if kind == "impact": put("fx", impact(), t, 0.8)
        elif kind == "riser": put("fx", riser(beat * 4), t - beat * 4, 0.7)
        elif kind == "riser2": put("fx", riser(beat * 2), t - beat * 2, 0.6)
        elif kind == "down": put("fx", downlift(), t, 0.8)
    # sidechain pump on the melodic layers
    pump = 1 - 0.45 * np.clip(kick_env, 0, 1)
    music = out["drum"] * 0.85 + (out["bass"] * 0.8 + out["chord"] * 0.45 + out["lead"] * 0.55 + out["pad"] * 0.45) * pump + out["fx"] * 0.6
    return music.astype(np.float32), np.clip(kick_env, 0, 1)
