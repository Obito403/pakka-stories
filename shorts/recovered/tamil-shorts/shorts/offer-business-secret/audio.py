"""Music bed + SFX for Short 1, mixed under the UNCHANGED voice-over -> mix_raw.wav (48 kHz mono; finish.py normalises/encodes).
Run:  python audio.py     (needs work/cues.json, written from web/story.js SFX list; numpy only)"""
import json, subprocess, wave, numpy as np

SR = 48000
VOICE = "voice/tamil_offer_business_secret.wav"
cues = json.load(open("work/cues.json"))
DUR = cues["total"] / 30                     # video length == voice length (41.04 s)
N = int(round(DUR * SR))
rng = np.random.default_rng(11)
midi = lambda m: 440 * 2 ** ((m - 69) / 12)

def voice():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", VOICE, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy(); out = np.zeros(N, np.float32); out[:min(N, len(v))] = v[:N]; return out

def lp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hp(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def place(buf, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * g
def env(n, a, r):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / r)

# ---------- SFX (short, restrained) ----------
def tone(f, d, r, a=0.002): n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * env(n, a, r)
def sfx(kind):
    if kind == "pop":
        n = int(0.14 * SR); t = np.arange(n) / SR; f = 350 + 700 * (1 - np.exp(-t * 40))
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.04)).astype(np.float32) * 0.9
    if kind == "ding": return ((tone(1320, 0.6, 0.18) + 0.5 * tone(1980, 0.6, 0.12) + 0.25 * tone(2640, 0.6, 0.08)) * 0.6).astype(np.float32)
    if kind == "coin": return ((tone(2600, 0.22, 0.05) + 0.7 * tone(3910, 0.22, 0.04) + 0.3 * tone(5200, 0.2, 0.03)) * 0.5).astype(np.float32)
    if kind == "kaching":
        s = np.zeros(int(0.9 * SR), np.float32); place_local(s, sfx("coin"), 0.0); place_local(s, sfx("coin"), 0.07); place_local(s, sfx("ding"), 0.14); return s * 1.0
    if kind == "thud": return (tone(75, 0.35, 0.09, 0.004) * 1.2 + tone(140, 0.2, 0.05) * 0.5).astype(np.float32)
    if kind == "rustle":
        n = int(0.3 * SR); x = hp(rng.standard_normal(n).astype(np.float32), 2500) * env(n, 0.03, 0.1); return (x * 0.5).astype(np.float32)
    if kind == "whoosh":
        n = int(0.5 * SR); t = np.arange(n) / SR; x = lp(rng.standard_normal(n).astype(np.float32), 1200); x = hp(x, 250) * np.sin(np.pi * t / 0.5) ** 2; return (x * 0.7).astype(np.float32)
    if kind == "sparkle":
        s = np.zeros(int(0.8 * SR), np.float32)
        for i, m in enumerate([84, 88, 91, 96]): place_local(s, tone(midi(m), 0.4, 0.1) * 0.35, i * 0.07)
        return s
    return np.zeros(10, np.float32)
def place_local(buf, sig, t0):
    i = int(t0 * SR); j = min(len(buf), i + len(sig)); buf[i:j] += sig[: j - i]

# ---------- music: light plucky groove (C - Am - F - G), 112 bpm ----------
BPM = 112; beat = 60 / BPM
prog = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62])]
def pluck(f, d=0.28, br=0.45):
    n = int(d * SR); t = np.arange(n) / SR; s = sum((br ** k) * np.sin(2 * np.pi * f * (k + 1) * t) / (k + 1) for k in range(5)); return (s * env(n, 0.003, d * 0.4)).astype(np.float32)
def bass(f, d=0.4): n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * env(n, 0.01, d * 0.5)).astype(np.float32)
def shaker(): n = int(0.05 * SR); return (hp(rng.standard_normal(n).astype(np.float32), 5000) * env(n, 0.001, 0.015)).astype(np.float32)
music = np.zeros(N, np.float32)
t = 0.0; bar = 0
while t < DUR:
    root, chord = prog[bar % 4]
    for b in range(4):
        tb = t + b * beat
        place(music, bass(midi(root), beat * 0.9), tb, 0.9 if b in (0, 2) else 0.55)
        for off in (0.0, 0.5):                                     # off-beat chord plucks
            for m in chord: place(music, pluck(midi(m)), tb + off * beat + (0.5 * beat if off == 0.0 else 0), 0.22)
        place(music, shaker(), tb, 0.5); place(music, shaker(), tb + 0.5 * beat, 0.3)
        if b == 1: place(music, pluck(midi(chord[(bar + b) % 3] + 12), 0.2), tb + 0.75 * beat, 0.18)
    t += 4 * beat; bar += 1
music = lp(music, 5000)
fade = np.ones(N, np.float32); k = int(1.2 * SR); fade[:int(0.3 * SR)] = np.linspace(0, 1, int(0.3 * SR)); fade[-k:] = np.linspace(1, 0, k); music *= fade

# ---------- mix: music ducks under the voice; SFX event-led ----------
v = voice()
ve = lp(np.abs(v), 12)                                           # smoothed voice envelope
duck = 1 - 0.55 * np.clip(ve / (np.percentile(ve, 90) + 1e-6), 0, 1)
fx = np.zeros(N, np.float32)
for tt, kind in cues["sfx"]: place(fx, sfx(kind), tt, 0.5)
mix = v * 1.0 + music * 0.22 * duck + fx * 0.55
pk = float(np.max(np.abs(mix))); mix = mix * (0.92 / pk) if pk > 0.92 else mix
with wave.open("mix_raw.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("mix_raw.wav", round(DUR, 2), "s, peak", round(float(np.max(np.abs(mix))), 3), "voice peak", round(float(np.max(np.abs(v))), 3))
