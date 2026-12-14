#!/usr/bin/env python3
"""Generate the bundled pt-PT pronunciation clips (offline TTS, no API keys).

Voice:   Piper `pt_PT-tugão-medium` (CC0 dataset, espeak-ng voice `pt` = European Portuguese).
         Only pt-PT quality available on rhasspy/piper-voices (no high; BR voices unused).
Encoder: ffmpeg -> mono 22.05 kHz MP3 @ 96 kbps, silence trimmed, warm speech EQ
         (no bright high-shelf), loudness normalised for phone speakers.
Output:  assets/audio/words/<id>.mp3, assets/audio/examples/<id>.mp3,
         assets/audio/manifest.json (input hashes so reruns only redo changed clips),
         src/data/audio-clips.ts (generated require() map used by the app).

Usage (from the repo root; needs node, ffmpeg and `pip install -r scripts/audio/requirements.txt`):
    python3 scripts/audio/generate_audio.py            # only new / changed clips
    python3 scripts/audio/generate_audio.py --force    # re-record everything
    python3 scripts/audio/generate_audio.py --limit 20 # quick smoke test
"""
import argparse
import hashlib
import io
import json
import re
import subprocess
import sys
import urllib.request
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
AUDIO_DIR = ROOT / 'assets' / 'audio'
MANIFEST = AUDIO_DIR / 'manifest.json'
TS_OUT = ROOT / 'src' / 'data' / 'audio-clips.ts'
CACHE = ROOT / '.cache' / 'piper'

VOICE_BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_PT/tug%C3%A3o/medium/'
VOICE_FILES = {
    'pt_PT-tugao-medium.onnx': ('pt_PT-tug%C3%A3o-medium.onnx', 'f90d87efaa88ba0d24018f7e74a0ea3feeddeb407bf46332322a3824e9451219'),
    'pt_PT-tugao-medium.onnx.json': ('pt_PT-tug%C3%A3o-medium.onnx.json', None),
}

# Native Piper rate; keep it (upsampling adds size without new speech detail).
SAMPLE_RATE = 22050
# 96 kbps mono keeps fricatives (s/ʃ/f) that 24 kbps crushed; ~4× size vs previous pack.
BITRATE = '96k'
# Synthesis knobs (applied in main once piper is importable): slightly slower + less noise.
SYN_LENGTH_SCALE = 1.05
SYN_NOISE_SCALE = 0.4
SYN_NOISE_W_SCALE = 0.3

# Bump when the voice, text cleanup or encoder settings change so every clip is re-recorded.
# v3: drop bright high-shelf (was harsh/刺耳); warmer mid + mild de-ess instead.
RECIPE = 'piper-pt_PT-tugao-medium|mp3-22050-mono-96k|trim+warm-eq+loudnorm-16|noise0.4|len1.05|v3'
FFMPEG_FILTER = (
    # Keep a hair more lead-in so plosives are not clipped; pad a short tail for natural stop.
    'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,'
    'areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.12,areverse,'
    # Warm speech EQ: slight low warmth + soft presence; cut sibilance instead of boosting treble.
    'equalizer=f=180:t=q:w=0.9:g=1.5,'
    'equalizer=f=2200:t=q:w=1.0:g=0.8,'
    'equalizer=f=6500:t=q:w=1.1:g=-3.5,'
    # Even volume for phone speakers without a bright edge.
    'loudnorm=I=-16:TP=-1.5:LRA=11'
)


def ensure_voice() -> Path:
    CACHE.mkdir(parents=True, exist_ok=True)
    for local, (remote, sha) in VOICE_FILES.items():
        path = CACHE / local
        if not path.exists():
            print(f'downloading {local} ...', file=sys.stderr)
            urllib.request.urlretrieve(VOICE_BASE + remote, path)
        if sha and hashlib.sha256(path.read_bytes()).hexdigest() != sha:
            sys.exit(f'checksum mismatch for {path}; delete it and retry')
    return CACHE / 'pt_PT-tugao-medium.onnx'


def clean(text: str) -> str:
    """Dialogue dashes would be read as odd pauses."""
    return re.sub(r'\s*[—–]\s*', ' ', text).strip()


def digest(text: str) -> str:
    return hashlib.sha256(f'{RECIPE}|{text}'.encode()).hexdigest()[:16]


def encode(wav_bytes: bytes, out: Path) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-y', '-i', 'pipe:0', '-af', FFMPEG_FILTER,
         '-ac', '1', '-ar', str(SAMPLE_RATE), '-c:a', 'libmp3lame', '-b:a', BITRATE,
         '-map_metadata', '-1', '-write_xing', '0', str(out)],
        input=wav_bytes, check=True)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--force', action='store_true', help='re-record every clip')
    ap.add_argument('--limit', type=int, help='only the first N words (smoke test)')
    ap.add_argument('--jobs', type=int, default=4, help='parallel ffmpeg encodes')
    args = ap.parse_args()

    from piper import PiperVoice  # imported late so --help works without piper
    from piper.config import SynthesisConfig

    words = json.loads(subprocess.run(
        ['node', str(ROOT / 'scripts/audio/export-words.mjs')], cwd=ROOT, check=True, capture_output=True, text=True).stdout)
    if args.limit:
        words = words[: args.limit]

    syn_config = SynthesisConfig(
        length_scale=SYN_LENGTH_SCALE,
        noise_scale=SYN_NOISE_SCALE,
        noise_w_scale=SYN_NOISE_W_SCALE,
        volume=1.0,
    )
    voice = PiperVoice.load(str(ensure_voice()))
    old = json.loads(MANIFEST.read_text()) if MANIFEST.exists() and not args.force else {}
    manifest = {'recipe': RECIPE, 'words': {}, 'examples': {}}

    jobs = []
    for w in words:
        for folder, text in (('words', w['wordText']), ('examples', w.get('exampleText'))):
            if not text:
                continue
            h = digest(clean(text))
            out = AUDIO_DIR / folder / f"{w['id']}.mp3"
            manifest[folder][w['id']] = h
            if old.get(folder, {}).get(w['id']) != h or not out.exists():
                jobs.append((out, clean(text)))

    print(f'{len(jobs)} clips to record', file=sys.stderr)

    # Piper/onnxruntime inference is fast (~50 ms/clip) and not thread-safe to share, so synthesise serially and encode in parallel.
    with ThreadPoolExecutor(args.jobs) as pool:
        futures = []
        for out, text in jobs:
            buf = io.BytesIO()
            with wave.open(buf, 'wb') as f:
                voice.synthesize_wav(text, f, syn_config=syn_config)
            futures.append(pool.submit(encode, buf.getvalue(), out))
        for i, fut in enumerate(futures, 1):
            fut.result()
            if i % 200 == 0:
                print(f'  {i}/{len(futures)}', file=sys.stderr)

    keep = {(folder, f'{wid}.mp3') for folder in ('words', 'examples') for wid in manifest[folder]}
    if not args.limit:
        for folder in ('words', 'examples'):
            for f in (AUDIO_DIR / folder).glob('*.mp3'):
                if (folder, f.name) not in keep:
                    f.unlink()

    if args.limit:
        print('--limit: manifest and src/data/audio-clips.ts left untouched', file=sys.stderr)
        return
    MANIFEST.write_text(json.dumps(manifest, indent=0, sort_keys=True) + '\n')
    write_ts(manifest)
    total = sum(f.stat().st_size for f in AUDIO_DIR.rglob('*.mp3'))
    print(f"words: {len(manifest['words'])}  examples: {len(manifest['examples'])}  total {total / 1e6:.1f} MB", file=sys.stderr)


def write_ts(manifest: dict) -> None:
    lines = [
        '// Generated by scripts/audio/generate_audio.py - do not edit.',
        '// Maps word id -> bundled pt-PT clip (Metro asset module id).',
        '',
    ]
    for const, folder in (('wordClips', 'words'), ('exampleClips', 'examples')):
        lines.append(f'export const {const}: Record<string, number> = {{')
        for wid in sorted(manifest[folder]):
            lines.append(f"  '{wid}': require('../../assets/audio/{folder}/{wid}.mp3'),")
        lines += ['};', '']
    TS_OUT.write_text('\n'.join(lines))


if __name__ == '__main__':
    main()
