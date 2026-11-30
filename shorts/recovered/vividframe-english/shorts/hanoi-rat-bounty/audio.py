"""Synthesized music bed + event SFX for "The Hanoi Rat Bounty", mixed under voice/voice.wav.
All sounds are generated here (no third-party audio). Cue times follow STORYBOARD.md section 4."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 1672 / 30
N = int(DUR * SR)
rng = np.random.default_rng(1902)

def load_voice():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", "voice/voice.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy(); out = np.zeros(N, np.float32); out[:min(N, len(v))] = v[:N]; return out

def lp(x, c):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hp(x, c):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def place(buf, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * g
def place_local(buf, sig, t0):
    i = int(t0 * SR); j = min(len(buf), i + len(sig))
    if j > i: buf[i:j] += sig[: j - i]
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
midi = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------------- instruments ----------------
def pizz(f, d=0.32, bright=0.55):
    t = tt(d); s = sum((bright ** k) * np.sin(2 * np.pi * f * (k + 1) * t) / (k + 1) for k in range(6))
    return (s * np.minimum(1, t / 0.002) * np.exp(-t / (d * 0.28))).astype(np.float32)
def wood(f=1200, d=0.08):
    t = tt(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 60) + hp(noise(d), 2000) * np.exp(-t * 90) * 0.3).astype(np.float32)
def kick():
    t = tt(0.3); f = 48 + 80 * np.exp(-t * 32); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)).astype(np.float32)
def bell(f, d=0.9):  # steel-drum-ish
    t = tt(d); s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for a, r, k in [(1, 1, 4), (0.5, 2.0, 6), (0.35, 3.01, 9), (0.2, 4.2, 12)])
    return (s * np.minimum(1, t / 0.003) * 0.6).astype(np.float32)
def pad(fs, d):
    t = tt(d); s = sum(np.sin(2 * np.pi * f * t + 0.4 * np.sin(2 * np.pi * 0.25 * t)) + 0.3 * np.sin(4 * np.pi * f * t) for f in fs) / len(fs)
    a = np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.8).clip(0); return lp((s * a).astype(np.float32), 1600)
def drone(f, d):
    t = tt(d); s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 2.02 * t)
    return lp((s * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.3).clip(0)).astype(np.float32), 500)

music = np.zeros(N, np.float32)
def section(t0, t1, bpm, chords, style, g=1.0):
    beat = 60 / bpm; t = t0; bar = 0
    while t < t1 - 0.05:
        root, ch = chords[bar % len(chords)]
        for b in range(4):
            tb = t + b * beat
            if tb >= t1 - 0.05: break
            if style in ("play", "bouncy", "build"):
                place(music, pizz(midi(root - 12), 0.4, 0.4), tb, 0.55 * g)
                place(music, pizz(midi(ch[(b + bar) % 3] + 12), 0.25, 0.6), tb + beat / 2, 0.28 * g)
                if b % 2 == 1: place(music, wood(1300 if style != "build" else 900), tb, 0.35 * g)
                if style == "bouncy": place(music, pizz(midi(ch[(b + 1) % 3] + 24), 0.16, 0.7), tb + beat * 0.75, 0.16 * g)
                if style == "build" and b % 2 == 0: place(music, kick(), tb, 0.45 * g)
            elif style == "sneak":
                place(music, pizz(midi(root - 12), 0.22, 0.35), tb, 0.6 * g)
                if b in (1, 3): place(music, pizz(midi(ch[b % 3]), 0.14, 0.5), tb + beat * 0.5, 0.35 * g)
                if b == 2: place(music, wood(700, 0.06), tb, 0.3 * g)
            elif style == "thin":
                if b == 0: place(music, pizz(midi(ch[0] + 12), 0.5, 0.4), tb, 0.3 * g)
        t += beat * 4; bar += 1

AM = [(57, [57, 60, 64]), (50, [62, 65, 69]), (52, [56, 59, 64]), (57, [57, 60, 64])]
CM = [(48, [60, 64, 67]), (53, [65, 69, 72]), (55, [67, 71, 74]), (48, [60, 64, 67])]
SNEAK = [(45, [57, 60, 64]), (40, [56, 59, 62])]
section(0.0, 12.55, 112, AM, "play")
place(music, np.concatenate([bell(midi(m), 0.25) for m in (72, 76, 79, 84)]), 11.0, 0.32)  # "paradise" steel-drum flourish
place(music, drone(55, 2.8), 12.55, 0.55)                                                   # plague turn
section(15.35, 21.45, 112, AM, "build")
place(music, drone(41.2, 2.6), 21.45, 0.5)
section(23.95, 33.2, 124, CM, "bouncy")
section(33.2, 35.4, 124, CM, "thin")
section(37.45, 45.2, 104, SNEAK, "sneak")
place(music, pad([midi(m) for m in (53, 57, 60, 65)], 2.1), 47.4, 0.5)
place(music, pad([midi(m) for m in (55, 59, 62, 67)], 2.0), 49.4, 0.5)
place(music, pad([midi(m) for m in (57, 60, 64, 69)], 2.4), 51.3, 0.5)
place(music, pad([midi(m) for m in (48, 55, 60, 64, 67)], 2.2), 53.55, 0.55)
for a, b in [(35.4, 37.4), (45.2, 47.35)]:  # the two intentional silences
    i, j = int(a * SR), int(b * SR); music[i - 480:i] *= np.linspace(1, 0, 480); music[i:j] = 0

# ---------------- SFX ----------------
sfx = np.zeros(N, np.float32)
def thud(f0=95, d=0.28):
    t = tt(d); return (np.sin(2 * np.pi * f0 * t * (1 + 0.6 * np.exp(-t * 40))) * np.exp(-t * 15) + lp(noise(d), 1100) * np.exp(-t * 35) * 0.5).astype(np.float32)
def clink(f=2400, d=0.5):
    t = tt(d); return (sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, k in [(1, 9), (1.48, 12), (2.31, 16)]) * 0.35).astype(np.float32)
def slide(d=0.35):
    t = tt(d); return (hp(lp(noise(d), 4500), 1200) * np.sin(np.pi * t / d) * 0.35).astype(np.float32)
def metal(f=420, d=0.5):
    t = tt(d); return (sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, k in [(1, 7), (2.7, 9), (5.1, 14)]) * 0.3 + lp(noise(d), 3000) * np.exp(-t * 40) * 0.4).astype(np.float32)
def squeak(f=2600, d=0.12):
    t = tt(d); ff = f * (1 + 0.25 * np.sin(np.pi * t / d)); return (np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.sin(np.pi * t / d) * 0.4).astype(np.float32)
def patter(d, rate=22):
    s = np.zeros(int(d * SR), np.float32)
    for k in range(int(d * rate)):
        c = hp(noise(0.02), 2500) * np.exp(-tt(0.02) * 200); place_local(s, c * rng.uniform(0.4, 1), k / rate + rng.uniform(0, 0.02))
    t = tt(d); return s * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.2).clip(0)
def whoosh(d=0.45):
    t = tt(d); return (lp(noise(d), 1600) * np.sin(np.pi * t / d) ** 2 * 0.6).astype(np.float32)
def splash(d=0.4):
    t = tt(d); return (lp(noise(d), 3500) * np.exp(-t * 9) * np.minimum(1, t / 0.005) * 0.6).astype(np.float32)
def drip():
    t = tt(0.25); f = 900 + 1400 * np.exp(-t * 30); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18) * 0.4).astype(np.float32)
def gurgle(d=1.4):
    t = tt(d); return (lp(noise(d), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)) * np.sin(np.pi * t / d) * 0.9).astype(np.float32)
def water_bed(d):
    t = tt(d); s = lp(noise(d), 700) * 0.4 + hp(lp(noise(d), 2600), 1100) * 0.08 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * t))
    return (s * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.3).clip(0)).astype(np.float32)
def street_bed(d):
    t = tt(d); s = lp(noise(d), 900) * 0.12
    for k in range(int(d * 2)): place_local(s, squeak(rng.uniform(3200, 4200), 0.07) * 0.5, rng.uniform(0, d - 0.1))
    return (s * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.3).clip(0)).astype(np.float32)
def paper(d=0.18):
    t = tt(d); return (hp(noise(d), 1800) * np.exp(-t * 22) * 0.8).astype(np.float32)
def rip(d=0.55):
    t = tt(d); s = hp(noise(d), 900) * (0.5 + 0.5 * (rng.random(len(t)) > 0.6)) * np.sin(np.pi * t / d) ** 0.5; return (lp(s.astype(np.float32), 7000) * 0.7).astype(np.float32)
def snip():
    s = np.zeros(int(0.25 * SR), np.float32); c = hp(noise(0.03), 3000) * np.exp(-tt(0.03) * 150)
    place_local(s, c, 0); place_local(s, c * 1.2, 0.07); place_local(s, clink(5200, 0.15) * 0.4, 0.07); return s
def boing():
    t = tt(0.7); f = 180 + 260 * np.exp(-t * 6) * (1 + 0.25 * np.sin(2 * np.pi * 14 * t)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.5) * 0.7).astype(np.float32)
def pop(f=700):
    t = tt(0.12); ff = f * (1 + 1.5 * t / 0.12); return (np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t * 30) * 0.6).astype(np.float32)
def low_hit(d=1.6):
    t = tt(d); return (np.sin(2 * np.pi * 43 * t) * np.exp(-t * 2) * 1.1 + lp(noise(d), 800) * np.exp(-t * 7) * 0.6).astype(np.float32)
def smash():
    s = np.zeros(int(0.8 * SR), np.float32)
    for k in range(9): place_local(s, clink(rng.uniform(2500, 5200), 0.4) * rng.uniform(0.3, 0.8), rng.uniform(0, 0.12))
    place_local(s, hp(noise(0.3), 2000) * np.exp(-tt(0.3) * 14) * 0.5, 0); return s
def wahwah():
    out = []
    for m, d in [(58, 0.32), (57, 0.32), (56, 0.6)]:
        t = tt(d); f = midi(m) * (1 + 0.012 * np.sin(2 * np.pi * 6 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
        s = sum(np.sin((k + 1) * ph) / (k + 1) ** 1.2 for k in range(7)) * (0.5 + 0.5 * np.sin(np.pi * t / d))
        out.append(lp(s.astype(np.float32), 1400) * 0.35)
    return np.concatenate(out)
def tick(): return wood(2400, 0.04) * 0.6

P = place
P(sfx, thud(110, 0.25), 0.15, 0.6); P(sfx, thud(70, 0.35), 0.90, 1.0)                       # tail flop, stamp
P(sfx, slide(0.5), 1.55, 0.8); P(sfx, clink(2600), 2.30, 0.9)                                # coin slide + clink
P(sfx, metal(900, 0.25), 2.85, 0.8); P(sfx, squeak(2900), 2.95, 0.7)                         # tongs snap, squeak
for k, tk in enumerate([3.9, 4.15, 4.35, 4.62, 4.85]): P(sfx, metal(380 + k * 25, 0.3), tk, 0.45)  # grate rattles
P(sfx, metal(300, 0.9), 5.15, 1.0); P(sfx, thud(80), 5.15, 0.8)                              # grate clang
P(sfx, patter(1.5, 30), 5.2, 0.9)
for k in range(9): P(sfx, squeak(rng.uniform(2400, 3600)), 5.2 + k * 0.16, 0.5)
P(sfx, wahwah()[: int(0.5 * SR)], 5.3, 0.6)
P(sfx, whoosh(0.5), 6.7, 0.8)
P(sfx, street_bed(2.4), 6.75, 1.0); P(sfx, clink(3100, 0.6), 7.4, 0.5)                       # street ambience, cart bell
P(sfx, (hp(noise(0.5), 600) * np.abs(np.sin(2 * np.pi * 9 * tt(0.5))) * 0.25).astype(np.float32), 8.3, 0.8)  # flag flap
P(sfx, gurgle(1.4), 9.6, 0.8); P(sfx, water_bed(3.4), 9.15, 0.8)
P(sfx, drip(), 11.2, 0.7); P(sfx, drip(), 11.95, 0.5)
P(sfx, low_hit(), 12.6, 0.8); P(sfx, smash(), 14.4, 0.8); P(sfx, low_hit(1.2), 14.2, 0.5)
P(sfx, thud(80), 15.55, 0.9); P(sfx, paper(0.3), 16.2, 0.6)
for tk in (16.9, 17.4): P(sfx, metal(520, 0.4), tk, 0.6)
P(sfx, thud(70, 0.3), 17.9, 0.7); P(sfx, splash(0.3), 17.92, 0.5)
P(sfx, water_bed(1.2), 18.2, 0.6)
for k in range(6): P(sfx, splash(0.2), 18.25 + k * 0.18, 0.3)
for k in range(24): P(sfx, tick(), 19.4 + k * 0.05, 0.5)                                     # tally clicks
P(sfx, clink(1800, 0.9), 20.7, 0.8)
for k, tk in enumerate([21.7, 22.0, 22.25, 22.6, 22.9, 23.2, 23.5]): P(sfx, clink(4200 + k * 150, 0.12) * 0.5, tk, 0.6)  # eyes "tink"
P(sfx, low_hit(1.4), 22.6, 0.7); P(sfx, water_bed(2.4), 21.45, 0.5)
P(sfx, paper(0.15), 24.1, 1.0); P(sfx, thud(140, 0.15), 24.1, 0.5)
spin = (clink(3300, 1.1) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * tt(1.1))))).astype(np.float32); P(sfx, spin, 25.4, 0.7); P(sfx, clink(2500, 0.4), 26.5, 0.7)
P(sfx, thud(120, 0.2), 28.9, 0.6); P(sfx, slide(0.4), 29.2, 0.6)
for tk in (30.1, 30.6, 31.1, 31.6): P(sfx, thud(85, 0.2), tk, 0.7)
P(sfx, patter(2.2, 26), 33.25, 0.8)
P(sfx, boing(), 36.0, 0.9)
P(sfx, snip(), 38.4, 0.9); P(sfx, squeak(3100, 0.15), 40.2, 0.7); P(sfx, patter(0.5, 26), 39.6, 0.5)
for k, tk in enumerate([41.1, 41.5, 41.75, 41.9, 42.0, 42.1, 42.18]): P(sfx, pop(600 + k * 120), tk, 0.6)
P(sfx, patter(1.6, 18) * 0.5, 42.9, 0.6)
for k in range(5): P(sfx, squeak(rng.uniform(2300, 3300)), 43.0 + k * 0.22, 0.4)
P(sfx, wahwah(), 44.3, 0.7)
P(sfx, rip(), 45.85, 1.0)
for k in range(5): P(sfx, clink(rng.uniform(2200, 3000), 0.35), 46.4 + k * 0.09, 0.6)
for k in range(12): P(sfx, tick() * 0.5, 47.6 + k * (0.36 - k * 0.018), 0.35)
P(sfx, bell(midi(84), 1.4), 54.8, 0.5)

voice = load_voice()
ve = np.abs(voice); k = int(0.06 * SR); ve = np.convolve(ve, np.ones(k) / k, "same")
duck = 1 - 0.55 * np.clip(ve / (np.percentile(ve, 95) * 0.6), 0, 1)
mix = voice * 1.0 + music * duck * 0.42 + sfx * 0.45
mix *= 0.89 / max(1e-6, np.abs(mix).max())
fi, fo = int(0.01 * SR), int(0.05 * SR); mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
with wave.open("mix_raw.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok", round(len(pcm) / SR, 3), "s")
