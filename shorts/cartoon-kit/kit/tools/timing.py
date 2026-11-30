#!/usr/bin/env python3
"""Create word/phrase timing JSON for a Pakka Stories voice-over.

Preferred order:
  1) supplied SRT/VTT timings (best for Tamil narration)
  2) faster-whisper multilingual word timestamps (--whisper --lang ta)
  3) script + FFmpeg silence detection (approximate, must be checked)

Usage:
  python tools/timing.py voice.wav --srt final.srt --out work
  python tools/timing.py voice.wav script_tamil.txt --out work
  python tools/timing.py voice.wav script_tamil.txt --whisper --lang ta --model base --out work
"""
import argparse
import html
import json
import os
import re
import subprocess
import sys
from pathlib import Path

PUNCT_RE = re.compile(r"[^,.;:!?]+[,.;:!?\"'”’]*")
TAMIL_VOWELS = set(chr(x) for x in range(0x0B85, 0x0B95)) | {chr(0x0B90), chr(0x0B92), chr(0x0B93), chr(0x0B94)}
TAMIL_CONSONANTS = set(chr(x) for x in range(0x0B95, 0x0BB9))
TAMIL_MARKS = set(chr(x) for x in range(0x0BBE, 0x0BD0)) | {chr(0x0BCD)}


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, check=True)


def audio_duration(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)])
    return float(r.stdout.strip())


def silence_segments(path, db=-36, min_silence=0.16):
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(path), "-af", f"silencedetect=n={db}dB:d={min_silence}", "-f", "null", "-"],
        capture_output=True, text=True
    )
    err = r.stderr
    starts = [float(x) for x in re.findall(r"silence_start:\s*([\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([\d.]+)", err)]
    D = audio_duration(path)
    segs, cur = [], 0.0
    for i, st in enumerate(starts):
        en = ends[i] if i < len(ends) else D
        if st - cur > 0.07:
            segs.append([cur, st])
        cur = max(cur, en)
    if D - cur > 0.07:
        segs.append([cur, D])
    if not segs and D > 0:
        segs = [[0.0, D]]
    return segs, D


def clean_caption_text(s):
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("\ufeff", "")
    return re.sub(r"\s+", " ", s).strip()


def parse_time(s):
    s = s.strip().replace(",", ".")
    parts = s.split(":")
    if len(parts) == 2:
        hh, mm, sec = 0, int(parts[0]), float(parts[1])
    else:
        hh, mm, sec = int(parts[-3]), int(parts[-2]), float(parts[-1])
    return hh * 3600 + mm * 60 + sec


def parse_srt_vtt(path):
    raw = Path(path).read_text(encoding="utf-8-sig", errors="replace")
    blocks = re.split(r"\n\s*\n", raw.strip())
    cues = []
    time_re = re.compile(r"(?P<a>(?:\d{2}:)?\d{2}:\d{2}[,.]\d{3})\s*-->\s*(?P<b>(?:\d{2}:)?\d{2}:\d{2}[,.]\d{3})")
    for block in blocks:
        lines = [x.strip() for x in block.splitlines() if x.strip()]
        ti = next((i for i, line in enumerate(lines) if "-->" in line), None)
        if ti is None:
            continue
        m = time_re.search(lines[ti])
        if not m:
            continue
        text = clean_caption_text(" ".join(lines[ti + 1:]))
        if not text:
            continue
        a, b = parse_time(m.group("a")), parse_time(m.group("b"))
        if b > a:
            cues.append({"text": text, "s": a, "e": b})
    if not cues:
        raise ValueError(f"No valid SRT/VTT cues found in {path}")
    return cues


def syllable_weight(word):
    """Approximate syllable weight for Latin or Tamil-script words."""
    w = re.sub(r"[\s\.,!?;:()\[\]{}\"'“”‘’]", "", word)
    if not w:
        return 1.0
    tamil_count = sum(1 for c in w if c in TAMIL_VOWELS or c in TAMIL_CONSONANTS)
    if tamil_count:
        # A dead consonant still contributes to the spoken cluster but not a new vowel;
        # a small floor avoids giving short Tamil words zero duration.
        return max(1.0, float(tamil_count) * 0.72)
    latin = re.sub(r"[^a-z]", "", w.lower())
    if not latin:
        return 1.5
    groups = re.findall(r"[aeiouy]+", latin)
    count = len(groups)
    if latin.endswith("e") and count > 1 and not latin.endswith("le"):
        count -= 1
    return max(1.0, float(count))


def split_phrases(script):
    # Keep punctuation attached to the preceding phrase for voice rhythm cues.
    chunks = [x.strip() for x in PUNCT_RE.findall(script.replace("\n", " ")) if x.strip()]
    return chunks or [script.strip()]


def words_for_cue(cue):
    ws = cue["text"].split()
    weights = [syllable_weight(w) for w in ws]
    total = sum(weights) or len(ws) or 1
    t = cue["s"]
    out = []
    for w, weight in zip(ws, weights):
        d = max(0.0, cue["e"] - cue["s"]) * weight / total
        out.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)})
        t += d
    return out


def whisper_words(path, language="ta", model_name="base"):
    try:
        from faster_whisper import WhisperModel
        model = WhisperModel(model_name, device="cpu", compute_type="int8")
        segs, _info = model.transcribe(str(path), language=None if language == "auto" else language,
                                       word_timestamps=True, vad_filter=True)
        out = []
        for seg in segs:
            for w in (seg.words or []):
                if w.start is None or w.end is None:
                    continue
                token = (w.word or "").strip()
                if token:
                    out.append({"w": token, "s": round(float(w.start), 3), "e": round(float(w.end), 3)})
        return out or None
    except Exception as e:
        print(f"Whisper unavailable; using fallback alignment: {e}", file=sys.stderr)
        return None


def phrase_cues_from_words(words):
    out, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[,.;:!?][\"'”’]?$", w["w"]):
            out.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]})
            cur = []
    if cur:
        out.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]})
    return out


def fallback_align(script, segs, D):
    phrases = split_phrases(script)
    weights = [sum(syllable_weight(w) for w in p.split()) for p in phrases]
    total = sum(weights) or len(phrases) or 1
    # Preserve silence gaps by distributing phrases over speech segments when there are enough.
    # With sparse segmentation or a continuous recording, distribute over the full duration.
    if len(segs) >= max(2, len(phrases) // 2):
        active_total = sum(max(0.01, b - a) for a, b in segs)
        cursor = 0.0
        timeline = []
        for a, b in segs:
            timeline.append([a, b, cursor, cursor + (b - a)])
            cursor += (b - a)
        def at(active_t):
            for a, b, x, y in timeline:
                if active_t <= y:
                    return a + max(0, min(1, (active_t - x) / max(0.001, y - x))) * (b - a)
            return D
        total_time = active_total
    else:
        at = lambda x: x
        total_time = D
    phrase_cues, words = [], []
    active_cursor = 0.0
    for p, weight in zip(phrases, weights):
        a = at(active_cursor)
        active_cursor += total_time * weight / total
        b = at(min(total_time, active_cursor))
        if b <= a:
            b = min(D, a + 0.08)
        cue = {"text": p, "s": round(a, 3), "e": round(b, 3)}
        phrase_cues.append(cue)
        words.extend(words_for_cue(cue))
    return words, phrase_cues


def main():
    ap = argparse.ArgumentParser(description="Tamil/English voiceover timing helper")
    ap.add_argument("audio", help="voice-over audio file")
    ap.add_argument("script", nargs="?", help="exact final narration text file")
    ap.add_argument("--srt", help="final SRT or VTT with real cue timestamps")
    ap.add_argument("--out", default="work", help="output folder (default: work)")
    ap.add_argument("--lang", default="ta", help="Whisper language code (default: ta; use auto for auto-detect)")
    ap.add_argument("--whisper", action="store_true", help="try faster-whisper multilingual alignment")
    ap.add_argument("--model", default="base", help="faster-whisper model name (default: base; tiny for low RAM)")
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)
    D = audio_duration(args.audio)
    silences, _ = silence_segments(args.audio)
    source = ""

    if args.srt:
        phrases = parse_srt_vtt(args.srt)
        words = [w for cue in phrases for w in words_for_cue(cue)]
        source = "provided-srt-vtt"
    elif args.whisper:
        words = whisper_words(args.audio, args.lang, args.model)
        if words:
            phrases = phrase_cues_from_words(words)
            source = f"faster-whisper-{args.model}-{args.lang}"
        else:
            if not args.script:
                raise SystemExit("Whisper did not produce timestamps. Supply a final script or SRT/VTT.")
            script = Path(args.script).read_text(encoding="utf-8-sig", errors="replace")
            words, phrases = fallback_align(script, silences, D)
            source = "script-silence-align-fallback"
    else:
        if not args.script:
            raise SystemExit("Provide a final script, --srt, or --whisper (with faster-whisper installed).")
        script = Path(args.script).read_text(encoding="utf-8-sig", errors="replace")
        words, phrases = fallback_align(script, silences, D)
        source = "script-silence-align-approximate"

    # Clip tiny timing overhangs to the real audio duration.
    for item in words + phrases:
        item["s"] = max(0.0, min(D, float(item["s"])))
        item["e"] = max(item["s"], min(D, float(item["e"])))
    meta = {"duration": round(D, 3), "frames30": int(round(D * 30)), "fps": 30,
            "source": source, "speech_segments": silences, "phrases": phrases}
    Path(args.out, "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    Path(args.out, "phrases.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    Path(args.out, "alignment_report.txt").write_text(
        "SOURCE: " + source + "\n" + f"AUDIO_DURATION: {D:.3f}s\nFRAMES_30FPS: {round(D*30)}\n\n" +
        "PHRASE TIMINGS (CHECK AGAINST THE AUDIO):\n" +
        "\n".join(f"{p['s']:7.3f} - {p['e']:7.3f}  {p['text']}" for p in phrases) + "\n",
        encoding="utf-8")
    print(f"source={source} duration={D:.3f}s frames={round(D*30)} phrases={len(phrases)}")
    print(Path(args.out, "alignment_report.txt"))


if __name__ == "__main__":
    main()
