"""Step 1 of every new video: validate the owner's voice-over + SRT, then (with --apply) set up the video's data.

Usage: python tools/vo-intake.py <voice.wav|mp3> <subs.srt> <name> [--apply]

Checks (no ASR, the SRT text is never rewritten):
  audio  - readable, has one audio stream, decodes without errors, duration
  srt    - parse, numbering, timestamp format, end > start, order, overlaps, empty/duplicate cues,
           duplicated tail (an SRT that restarts and repeats earlier cues), cues past the audio end
  timing - speech activity vs cue windows: global offset estimate and cues that land on silence
  text   - characters outside Tamil/Latin/digits/punctuation, Tamil vowel signs with no consonant,
           doubled vowel signs, very fast cues (hard to read)
--apply  - copies the voice to public/<name>-voice.wav (bit-exact for WAV, lossless decode for MP3),
           writes src/<name>/narration.srt (only exact duplicates removed, listed in the report),
           then runs tools/prep.py and tools/visemes.py. Report: build/<name>-intake.json
Exit code 1 when an error blocks production.
"""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, os, re, shutil, subprocess, sys
import numpy as np

if len(sys.argv) < 4:
    sys.exit(__doc__)
audio, srt_path, name = sys.argv[1], sys.argv[2], sys.argv[3]
apply = "--apply" in sys.argv[4:]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
errors, warns, info = [], [], {}


def run(cmd):
    return subprocess.run(cmd, capture_output=True)


# ---- audio ---------------------------------------------------------------------------------------
pr = run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,sample_rate,channels:format=duration,format_name",
          "-of", "json", audio])
if pr.returncode != 0:
    errors.append(f"audio unreadable: {pr.stderr.decode()[:200]}")
    meta = {"streams": [], "format": {}}
else:
    meta = json.loads(pr.stdout)
astreams = [s for s in meta["streams"] if s.get("codec_type") == "audio"]
if not astreams:
    errors.append("no audio stream")
dur = float(meta.get("format", {}).get("duration", 0) or 0)
info["audio"] = {"duration": round(dur, 3), "format": meta.get("format", {}).get("format_name"), "streams": astreams}
dec = run(["ffmpeg", "-v", "error", "-i", audio, "-f", "null", "-"])
if dec.stderr.strip():
    errors.append(f"audio decode errors: {dec.stderr.decode()[:300]}")

# ---- srt -----------------------------------------------------------------------------------------
TS = re.compile(r"^(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})$")


def ts(s):
    m = TS.match(s.strip())
    if not m:
        return None
    h, mi, se, ms = m.groups()
    return int(h) * 3600 + int(mi) * 60 + int(se) + int(ms.ljust(3, "0")) / 1000


raw = open(srt_path, "rb").read()
try:
    text = raw.decode("utf-8-sig")
except UnicodeDecodeError:
    errors.append("SRT is not UTF-8")
    text = raw.decode("utf-8", "replace")
text = text.replace("\r\n", "\n").replace("\r", "\n")
cues = []
for bi, block in enumerate(re.split(r"\n\s*\n", text.strip())):
    lines = [l for l in block.split("\n")]
    if len(lines) < 2:
        errors.append(f"block {bi + 1}: incomplete: {block[:60]!r}")
        continue
    idx_line, time_line, body = lines[0].strip(), lines[1], lines[2:]
    if " --> " not in time_line:
        errors.append(f"block {bi + 1}: bad timing line {time_line!r}")
        continue
    a, b = time_line.split(" --> ", 1)
    sa, sb = ts(a), ts(b.split()[0] if b.split() else b)
    if sa is None or sb is None:
        errors.append(f"block {bi + 1}: bad timestamp {time_line!r}")
        continue
    cues.append({"n": idx_line, "start": sa, "end": sb, "text": "\n".join(l.rstrip() for l in body).strip()})
info["srt_cues"] = len(cues)

# duplicated tail: a block of cues that exactly repeats earlier cues (seen in the idli SRT)
seen, dups = {}, []
for i, c in enumerate(cues):
    key = (round(c["start"], 3), round(c["end"], 3), c["text"])
    if key in seen:
        dups.append(i)
    else:
        seen[key] = i
# restarted copy: some SRT tools append a second, re-segmented copy of part of the narration (times jump back).
# Cues that start before an earlier cue's start are that copy and are dropped; the last real cue often carries the
# copy's first words glued to its end ("சந்திப்போம். கிண்ணத்தை பார்த்து சில customer"), which are trimmed when those
# words already appear earlier in the narration.
kept_idx, max_start, restarted = [], -1.0, []
for i, c in enumerate(cues):
    if i in set(dups): continue
    if restarted or c["start"] < max_start - 3.0: restarted.append(i); continue  # the copy runs to the end
    kept_idx.append(i); max_start = max(max_start, c["start"])
if restarted:
    dups = sorted(set(dups) | set(restarted))
    last = cues[kept_idx[-1]]
    m = re.match(r"^(.*[.?!])\s+(\S.*)$", last["text"].replace("\n", " "))
    if m:
        earlier = " ".join(cues[j]["text"].replace("\n", " ") for j in kept_idx[:-1])
        if m.group(2) in earlier:
            info["trimmed_tail"] = m.group(2)
            cues[kept_idx[-1]] = {**last, "text": m.group(1)}
    warns.append(f"SRT restarts at cue {cues[restarted[0]]['n']} ({cues[restarted[0]]['start']:.1f}s): {len(restarted)} re-segmented copy cues dropped" + (f"; trimmed '{info['trimmed_tail']}' from the last cue" if info.get("trimmed_tail") else ""))
if dups:
    warns.append(f"{len(dups)} exact duplicate cues (first at #{cues[dups[0]]['n']}); removed in the working copy")
clean = [c for i, c in enumerate(cues) if i not in set(dups)]

# split decimals: a cue ending "1." followed by a cue starting "8 ..." is one number (1.8) cut by the SRT tool;
# shown as separate one-line subtitles it would read as two numbers, so the two cues are joined (text unchanged)
merged = []
for c in clean:
    # only a real split decimal: the cues touch (gap <= 0.15 s) and the number before the dot has no thousands comma
    if merged and re.search(r"(?<![\d,])\d{1,3}\.$", merged[-1]["text"]) and re.match(r"^\d", c["text"]) and c["start"] - merged[-1]["end"] <= 0.15:
        merged[-1] = {**merged[-1], "end": c["end"], "text": merged[-1]["text"] + c["text"]}
        info.setdefault("joined_split_decimals", []).append(merged[-1]["text"][-40:])
    else:
        merged.append(dict(c))
# stuttered tail: some SRT tools repeat every word ("சேரலாம்? சேரலாம்?") and restart each cue with the previous cue's
# last word. Only cues where at least 40% of words are immediate repeats are cleaned (a single real repeat such as
# "நாலு நாலு" in 14.44 is left alone); a cue left empty gives its time to the previous cue.
fixed = []
for c in merged:
    w = c["text"].split()
    rep = sum(1 for k in range(1, len(w)) if w[k] == w[k - 1])
    if len(w) >= 2 and (rep / (len(w) - 1) >= 0.4 or (rep >= 2 and rep / (len(w) - 1) >= 0.25)) or (fixed and fixed[-1].get("_stut") and w and fixed[-1]["text"].split() and w[0] == fixed[-1]["text"].split()[-1]):
        out = [x for k, x in enumerate(w) if k == 0 or x != w[k - 1]]
        if fixed and out and fixed[-1]["text"].split() and out[0] == fixed[-1]["text"].split()[-1]: out = out[1:]
        info.setdefault("destuttered", []).append(c["text"][:40])
        if not out:
            if fixed: fixed[-1]["end"] = c["end"]
            continue
        fixed.append({**c, "text": " ".join(out), "_stut": True})
    else:
        fixed.append(c)
for c in fixed: c.pop("_stut", None)
if info.get("destuttered"):
    warns.append(f"{len(info['destuttered'])} cues had every word repeated (SRT tool stutter); repeats removed in the working copy")
merged = fixed
if info.get("joined_split_decimals"):
    warns.append(f"{len(info['joined_split_decimals'])} numbers were split across two cues (e.g. '1.' + '8 கோடி'); joined in the working copy")
clean = merged

for k, c in enumerate(clean):
    tag = f"cue {c['n']} ({c['start']:.2f}s)"
    if not c["text"]:
        errors.append(f"{tag}: empty text")
    if c["end"] <= c["start"]:
        errors.append(f"{tag}: end is not after start")
    if c["end"] - c["start"] < 0.3:
        warns.append(f"{tag}: very short ({c['end'] - c['start']:.2f}s)")
    if c["end"] - c["start"] > 8:
        warns.append(f"{tag}: long cue ({c['end'] - c['start']:.1f}s), hard to read as one subtitle")
    if str(k + 1) != c["n"]:
        info.setdefault("renumbered", 0)
        info["renumbered"] += 1
    if k:
        p = clean[k - 1]
        if c["start"] < p["start"]:
            errors.append(f"{tag}: out of order")
        elif c["start"] < p["end"] - 0.01:
            warns.append(f"{tag}: overlaps the previous cue by {p['end'] - c['start']:.2f}s")
    if dur and c["start"] >= dur:
        errors.append(f"{tag}: starts after the audio ends ({dur:.2f}s)")
    elif dur and c["end"] > dur + 0.05:
        warns.append(f"{tag}: ends {c['end'] - dur:.2f}s after the audio")
    # text checks (report only; the SRT is authoritative)
    t = c["text"].replace("\n", " ")
    odd = sorted({ch for ch in t if not (0x0B80 <= ord(ch) <= 0x0BFF or ch.isascii() or ch in "‘’“”–—…₹•·×÷→←↑↓%€£‌‍ ")})
    if odd:
        warns.append(f"{tag}: unusual characters {''.join(odd)!r}")
    if re.search(r"(^|[\s(\"'])[ா-்ௗ]", t):
        warns.append(f"{tag}: Tamil vowel sign without a consonant, possible spelling error: {t[:50]!r}")
    if re.search(r"[ா-ௌ][ா-்]", t):
        warns.append(f"{tag}: two vowel signs in a row, possible spelling error: {t[:50]!r}")
    cps = len(t) / max(0.1, c["end"] - c["start"])
    if len(t) > 100:
        warns.append(f"{tag}: {len(t)} characters, may need three subtitle lines")
    if cps > 25:
        warns.append(f"{tag}: {cps:.0f} characters/s, fast to read")
if clean and dur:
    tail = dur - clean[-1]["end"]
    info["audio_after_last_cue"] = round(tail, 2)
    if tail > 3:
        warns.append(f"audio continues {tail:.1f}s after the last cue (missing cues at the end?)")
    if clean[0]["start"] > 3:
        warns.append(f"first cue starts at {clean[0]['start']:.1f}s")

# ---- timing vs speech (no ASR: speech-activity mask against cue windows) -------------------------
if dur and clean:
    pcm = run(["ffmpeg", "-v", "error", "-i", audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"]).stdout
    x = np.frombuffer(pcm, np.float32)
    hop = 160  # 10 ms
    n = len(x) // hop
    rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    db = 20 * np.log10(rms)
    floor, top = np.percentile(db, 10), np.percentile(db, 95)
    speech = db > floor + 0.2 * (top - floor)
    cue = np.zeros(n, bool)
    for c in clean:
        cue[int(c["start"] * 100): int(c["end"] * 100)] = True
    # speech onsets after a pause of 150 ms or more; each cue start should sit near one
    gap = 0
    onsets = []
    for i, v in enumerate(speech):
        if v and gap >= 15:
            onsets.append(i / 100)
        gap = 0 if v else gap + 1
    onsets = np.array(onsets)
    diffs = []
    for c in clean:
        if onsets.size:
            d = onsets - c["start"]
            j = int(np.argmin(np.abs(d)))
            if abs(d[j]) <= 1.5:
                diffs.append(d[j])
    off = round(float(np.median(diffs)), 2) if diffs else 0.0
    info["timing_offset_s"] = off  # >0: speech starts later than the cues
    info["cue_starts_near_speech_onset"] = round(len(diffs) / len(clean), 2)
    # a subtitle may lead its speech a little (normal); it must not trail it or lead by a lot
    if off < -0.2 or off > 0.8:
        warns.append(f"cues look shifted by {off:+.2f}s against the speech; check before production")
    silent = []
    for c in clean:
        seg = speech[int(c["start"] * 100): max(int(c["start"] * 100) + 1, int(c["end"] * 100))]
        if seg.size and seg.mean() < 0.15 and c["end"] - c["start"] > 0.6:
            silent.append(c["n"])
    if silent:
        warns.append(f"{len(silent)} cues fall mostly on silence: {silent[:12]}")
    info["speech_coverage_by_cues"] = round(float((speech & cue).sum() / max(1, speech.sum())), 3)
    if info["speech_coverage_by_cues"] < 0.85:
        warns.append(f"only {info['speech_coverage_by_cues']:.0%} of the speech is covered by cues (missing cues?)")

# ---- apply ---------------------------------------------------------------------------------------
report = {"name": name, "audio": audio, "srt": srt_path, "errors": errors, "warnings": warns, "info": info, "removed_duplicates": [cues[i]["n"] for i in dups]}
if apply and not errors:
    os.chdir(root)
    os.makedirs(f"src/{name}", exist_ok=True)
    os.makedirs("build", exist_ok=True)
    dst = f"public/{name}-voice.wav"
    if astreams and astreams[0].get("codec_name", "").startswith("pcm") and meta["format"].get("format_name") == "wav":
        shutil.copyfile(audio, dst)  # bit-exact
    else:
        r = run(["ffmpeg", "-v", "error", "-y", "-i", audio, "-c:a", "pcm_s24le", dst])
        if r.returncode:
            errors.append(f"voice copy failed: {r.stderr.decode()[:200]}")

    def fmt(t):
        ms = int(round(t * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    with open(f"src/{name}/narration.srt", "w", encoding="utf-8") as f:
        for k, c in enumerate(clean):
            f.write(f"{k + 1}\n{fmt(c['start'])} --> {fmt(c['end'])}\n{c['text']}\n\n")
    for cmd in ([sys.executable, "-X", "utf8", "tools/prep.py", f"src/{name}/narration.srt", dst, f"src/{name}"], [sys.executable, "-X", "utf8", "tools/visemes.py", dst, f"src/{name}"]):
        r = run(cmd)
        (errors if r.returncode else report.setdefault("steps", [])).append(f"{' '.join(cmd[:2])}: {(r.stdout or r.stderr).decode().strip()[-200:]}")
    report["outputs"] = [dst, f"src/{name}/narration.srt", f"src/{name}/subs.json", f"src/{name}/mouth.json", f"src/{name}/visemes.json"]
    json.dump(report, open(f"build/{name}-intake.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

print(f"INTAKE {name}: audio {info['audio']['duration']}s, {len(clean)} cues ({len(dups)} duplicates dropped)"
      + (f", timing offset {info.get('timing_offset_s', 0):+.2f}s, speech covered {info.get('speech_coverage_by_cues', 0):.0%}" if clean and dur else ""))
for e in errors:
    print("  ERROR", e)
for w in warns[:40]:
    print("  warn ", w)
if len(warns) > 40:
    print(f"  ... {len(warns) - 40} more warnings")
print("RESULT:", "BLOCKED" if errors else ("READY" if not apply else "APPLIED"))
sys.exit(1 if errors else 0)
