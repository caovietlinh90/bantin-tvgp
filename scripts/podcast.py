#!/usr/bin/env python3
"""Tạo podcast từ kịch bản. Dùng: python3 scripts/podcast.py YYYY-MM-DD kich-ban.json
kich-ban.json: danh sách {"speaker":"A"|"B","en":"...","vi":"..."} (A = Anna, B = David).
Ghi ra public/podcast/DATE.mp3 và src/content/podcasts/DATE.json."""
import json, os, subprocess, sys, urllib.request
date, src = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
try:
    import kokoro_onnx, soundfile
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "--break-system-packages", "kokoro-onnx", "soundfile"])
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
base = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
for f, n in (("kokoro-v1.0.onnx", "/tmp/kokoro.onnx"), ("voices-v1.0.bin", "/tmp/voices.bin")):
    if not os.path.exists(n) or os.path.getsize(n) < 1e6:
        urllib.request.urlretrieve(base + f, n)
k = Kokoro("/tmp/kokoro.onnx", "/tmp/voices.bin")
voice = {"A": "af_heart", "B": "am_michael"}; name = {"A": "Anna", "B": "David"}
lines = json.load(open(src)); out = []; t = 0.0; res = []; gap = None
for l in lines:
    s, sr = k.create(l["en"], voice=voice[l["speaker"]], speed=1.0, lang="en-us")
    gap = np.zeros(int(sr * 0.35), dtype=np.float32)
    res.append({"speaker": name[l["speaker"]], "start": round(t, 1), "en": l["en"], "vi": l["vi"]})
    t += len(s) / sr + 0.35; out += [s, gap]
wav = f"/tmp/pod-{date}.wav"; sf.write(wav, np.concatenate(out), sr)
os.makedirs(f"{root}/public/podcast", exist_ok=True)
subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "64k", "-ac", "1", f"{root}/public/podcast/{date}.mp3"])
d, m, y = date[8:], date[5:7], date[:4]
json.dump({"title": f"Podcast điểm tin {d}/{m}/{y}", "date": date, "duration": round(t), "lines": res},
          open(f"{root}/src/content/podcasts/{date}.json", "w"), ensure_ascii=False, indent=1)
print("OK", date, round(t), "giây")
