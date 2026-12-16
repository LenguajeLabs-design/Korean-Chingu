"""Generate clips from published lesson data only. Requires Python 3.10+, edge-tts and Node."""
import argparse
import asyncio
import hashlib
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "audio"
VOICES = {"staff": "ko-KR-SunHiNeural", "you": "ko-KR-InJoonNeural"}


def collect():
    data = subprocess.check_output(["node", "scripts/speech-lines.mjs"], cwd=ROOT)
    return json.loads(data)


def name(text, voice, slow):
    key = hashlib.sha256((voice + "\n" + text).encode()).hexdigest()[:20]
    return key + (".slow" if slow else "") + ".mp3"


async def generate(args):
    import edge_tts
    OUT.mkdir(exist_ok=True)
    lines = collect()
    jobs = []
    index = {}
    for text, speaker in lines:
        voice = VOICES["you" if speaker == "you" else "staff"]
        index[text] = {"voice": "male" if voice == VOICES["you"] else "female"}
        for slow in [False, True]:
            file = OUT / name(text, voice, slow)
            jobs.append((text, voice, slow, file))
    semaphore = asyncio.Semaphore(args.workers)
    errors = []

    async def save(text, voice, slow, file):
        if file.exists() and file.stat().st_size > 400:
            return
        async with semaphore:
            tmp = file.with_suffix(".tmp")
            spoken = text.replace("GS25", "지에스 이십오").replace("N서울", "엔서울").replace("______", "")
            for written, reading in [("2호선", "이호선"), ("2인분", "이인분"), ("3주", "삼 주"), ("KTX", "케이티엑스")]:
                spoken = spoken.replace(written, reading)
            for attempt in range(3):
                try:
                    await asyncio.wait_for(edge_tts.Communicate(spoken, voice, rate="-25%" if slow else "+0%").save(str(tmp)), 30)
                    if tmp.stat().st_size < 400:
                        raise ValueError("Empty audio")
                    tmp.replace(file)
                    return
                except Exception as error:
                    tmp.unlink(missing_ok=True)
                    if attempt == 2:
                        errors.append(type(error).__name__)
                    else:
                        await asyncio.sleep(2 ** attempt)

    def write_index():
        total = 0
        for text, _, slow, file in jobs:
            if file.exists() and file.stat().st_size > 400:
                index[text]["slow" if slow else "normal"] = file.name
                total += file.stat().st_size
        tmp = OUT / "manifest.tmp"
        tmp.write_text(json.dumps({"bytes": total, "clips": index}, ensure_ascii=False, indent=1) + "\n")
        tmp.replace(OUT / "manifest.json")

    for start in range(0, len(jobs), 40):
        await asyncio.gather(*(save(*job) for job in jobs[start:start+40]))
        print(f"{min(start+40,len(jobs))}/{len(jobs)} processed, {len(errors)} unavailable", flush=True)
        if len(errors) >= 15:
            break
    if errors:
        sys.exit(f"Retry with fewer workers. First error: {errors[0]}")
    write_index()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=4)
    asyncio.run(generate(parser.parse_args()))
