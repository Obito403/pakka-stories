"""Subtitle timing vs the voice-over (no ASR): do the cues the video burns in (src/<name>/subs.json) still sit on the
speech in public/<name>-voice.wav? qa.py runs this after render; the video's own audio is already proven to be in
sync with that WAV (lag within 1 frame), so the cue times are checked against the clean voice, without music.

Usage: python tools/srt_timing.py <name> [subs.json] [voice.wav]
Speech activity comes from 10 ms loudness frames (same detector as vo-intake.py). In every WINDOW_S window (step
STEP_S) the cue mask (1 inside a cue) is slid against the speech mask by up to +-MAX_SHIFT s, and the shift with the
most overlap is that part's offset (>0: the subtitles appear before the speech). This follows whole phrases, so it is
not fooled by cues that start mid-phrase without a pause.
FAIL when:
  - the offset of any window is outside OFFSET (a global shift, or drift in one part, e.g. a quantized SRT),
  - at least 2 cues, and more than SILENT_MAX of them, fall mostly on silence.
Exit 1 on FAIL.
"""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, os, subprocess, sys
import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OFFSET = (-0.25, 0.5)  # s; a subtitle may come up a little before its speech, never noticeably after it
WINDOW_S, STEP_S = 15, 5
MAX_SHIFT = 2.0
SILENT_MAX = 0.05


def analyse(subs, voice):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", voice, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                                     capture_output=True).stdout, np.float32)
    hop = 160
    n = len(x) // hop
    if not n or not subs:
        return {"ok": False, "problems": ["no voice audio" if not n else "no cues"], "detail": ""}
    db = 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12))
    floor, top = np.percentile(db, 10), np.percentile(db, 95)
    speech = db > floor + 0.2 * (top - floor)
    sp = speech.astype(np.float32)
    cue = np.zeros(n, np.float32)
    for c in subs:
        cue[max(0, int(c["start"] * 100)): max(0, int(c["end"] * 100))] = 1
    lo, hi = OFFSET
    R, win, step = int(MAX_SHIFT * 100), WINDOW_S * 100, STEP_S * 100
    pad = np.concatenate([np.zeros(R, np.float32), sp, np.zeros(R, np.float32)])
    windows = []  # (start s, end s, offset s)
    for a in range(0, max(1, n - win // 2), step):
        b = min(n, a + win)
        c = cue[a:b]
        if c.sum() < 300:  # under 3 s of cues: nothing to measure
            continue
        score = np.array([float(c @ pad[a + R + k: b + R + k]) for k in range(-R, R + 1)])
        best = np.flatnonzero(score >= score.max() * 0.998) - R  # near-ties: take the one closest to zero
        windows.append((a / 100, b / 100, float(best[np.argmin(np.abs(best))]) / 100))
    silent = []
    for k, c in enumerate(subs):
        seg = speech[max(0, int(c["start"] * 100)): max(int(c["start"] * 100) + 1, int(c["end"] * 100))]
        if c["end"] - c["start"] > 0.6 and (not seg.size or seg.mean() < 0.15):
            silent.append(k)
    problems = []
    offs = [w[2] for w in windows]
    bad = [w for w in windows if not lo <= w[2] <= hi]
    if not windows:
        problems.append("no part of the video has enough cues to measure")
    if bad:
        worst = max(bad, key=lambda w: abs(w[2]))
        problems.append(f"{len(bad)} of {len(windows)} parts are off: worst {worst[2]:+.2f}s at {worst[0]:.0f}-{worst[1]:.0f}s "
                        f"(allowed {lo:+.2f}..{hi:+.2f}s; >0 means the subtitle shows before the speech)")
    if len(silent) >= 2 and len(silent) > SILENT_MAX * len(subs):
        problems.append(f"{len(silent)} cues fall mostly on silence, at " + ", ".join(f"{subs[k]['start']:.1f}s" for k in silent[:5]))
    med = float(np.median(offs)) if offs else float("nan")
    detail = (f"{len(subs)} cues, offset median {med:+.2f}s, range {min(offs):+.2f}..{max(offs):+.2f}s over {len(windows)} parts, "
              f"{len(silent)} cues on silence") if offs else f"{len(subs)} cues"
    return {"ok": not problems, "problems": problems, "detail": detail, "median_offset": round(med, 3),
            "windows": [[round(x, 2) for x in w] for w in windows], "silent_cues": [subs[k]["start"] for k in silent]}


def check(name, subs_path=None, voice=None):
    subs = json.load(open(subs_path or os.path.join(ROOT, "src", name, "subs.json"), encoding="utf-8"))
    return analyse(subs, voice or os.path.join(ROOT, "public", f"{name}-voice.wav"))


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    r = check(sys.argv[1], *(sys.argv[2:4]))
    print(f"SRT TIMING {sys.argv[1]}: {'PASS' if r['ok'] else 'FAIL'}: {r['detail']}")
    for p in r["problems"]:
        print("  ", p)
    sys.exit(0 if r["ok"] else 1)
