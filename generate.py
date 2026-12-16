"""Runway starter: generate vertical (9:16) images and videos for TikTok.

Examples:
  python generate.py list                                   # show all preset prompts
  python generate.py image --preset emberfall:image:1       # use a preset from creative/worlds.json
  python generate.py video --preset moonmoss:video:2
  python generate.py image "a neon-lit fantasy gallery at night"
  python generate.py video "the camera slowly orbits the statue" --image outputs/my-still.png
"""

import argparse
import json
import mimetypes
import sys
import time
import urllib.request
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).parent
OUTPUT_DIR = ROOT / "outputs"
WORLDS_FILE = ROOT / "creative" / "worlds.json"

# Vertical by default for TikTok. Gen-4.5 video allows 720:1280; Gen-4 Image allows 1080:1920.
DEFAULT_VIDEO_RATIO = "720:1280"
DEFAULT_IMAGE_RATIO = "1080:1920"


def load_bible() -> dict:
    return json.loads(WORLDS_FILE.read_text(encoding="utf-8"))


def list_presets() -> None:
    for world in load_bible()["worlds"]:
        print(f"\n== {world['name']} ==")
        for kind in ("image", "video"):
            for i, prompt in enumerate(world["prompts"][kind], start=1):
                print(f"  {world['id']}:{kind}:{i}  {prompt[:90]}{'...' if len(prompt) > 90 else ''}")


def resolve_preset(preset: str, kind: str) -> str:
    try:
        world_id, preset_kind, number = preset.split(":")
        if preset_kind != kind:
            sys.exit(f"Preset {preset} is a {preset_kind} prompt; use `python generate.py {preset_kind} --preset {preset}`.")
        world = next(w for w in load_bible()["worlds"] if w["id"] == world_id)
        return world["prompts"][kind][int(number) - 1]
    except (ValueError, StopIteration, IndexError):
        sys.exit(f"Unknown preset '{preset}'. Run `python generate.py list` to see them all.")


def upload_if_local(client, path_or_url: str) -> str:
    """Return a URL/URI the API can read: local files are uploaded first."""
    if path_or_url.startswith(("http://", "https://", "data:", "runway://")):
        return path_or_url
    path = Path(path_or_url)
    if not path.is_file():
        sys.exit(f"Image not found: {path}")
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    with path.open("rb") as f:
        upload = client.uploads.create_ephemeral(file=(path.name, f, mime))
    return upload.uri


def save_outputs(urls: list[str], prefix: str, ext: str) -> None:
    OUTPUT_DIR.mkdir(exist_ok=True)
    stamp = time.strftime("%Y%m%d-%H%M%S")
    for i, url in enumerate(urls):
        dest = OUTPUT_DIR / f"{prefix}-{stamp}-{i}.{ext}"
        urllib.request.urlretrieve(url, dest)  # output URLs expire, so download right away
        print(f"Saved {dest}")


def make_image(client, prompt: str, args: argparse.Namespace) -> None:
    # Gen-4 Image: 5 credits at 720p, 8 at 1080p.
    task = client.text_to_image.create(
        model="gen4_image",
        prompt_text=prompt,
        ratio=args.ratio or DEFAULT_IMAGE_RATIO,
    ).wait_for_task_output()
    save_outputs(task.output, args.name or "image", "png")


def make_video(client, prompt: str, args: argparse.Namespace) -> None:
    # Gen-4.5: 12 credits per second of video (a 5 s clip = 60 credits).
    ratio = args.ratio or DEFAULT_VIDEO_RATIO
    if args.image:
        task = client.image_to_video.create(
            model="gen4.5",
            prompt_image=upload_if_local(client, args.image),
            prompt_text=prompt,
            ratio=ratio,
            duration=args.duration,
        ).wait_for_task_output()
    else:
        task = client.text_to_video.create(
            model="gen4.5",
            prompt_text=prompt,
            ratio=ratio,  # text-to-video allows 720:1280 (vertical) or 1280:720
            duration=args.duration,
        ).wait_for_task_output()
    save_outputs(task.output, args.name or "video", "mp4")


def main() -> None:
    load_dotenv(ROOT / ".env")
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("kind", choices=["image", "video", "list"])
    parser.add_argument("prompt", nargs="?", help="What to generate (max 1000 characters)")
    parser.add_argument("--preset", help="Preset prompt like emberfall:image:1 (see `list`)")
    parser.add_argument("--no-style", action="store_true", help="Don't append the house style to the prompt")
    parser.add_argument("--ratio", help=f"Default {DEFAULT_IMAGE_RATIO} for images, {DEFAULT_VIDEO_RATIO} for video")
    parser.add_argument("--duration", type=int, default=5, help="Video seconds, 2-10 (default 5)")
    parser.add_argument("--image", help="Starting image for video: local file or URL")
    parser.add_argument("--name", help="File name prefix for the saved output")
    args = parser.parse_args()

    if args.kind == "list":
        list_presets()
        return

    if args.preset:
        prompt = resolve_preset(args.preset, args.kind)
        args.name = args.name or args.preset.replace(":", "-")
    elif args.prompt:
        prompt = args.prompt
    else:
        parser.error("give a prompt in quotes, or --preset (run `python generate.py list`)")

    # Images get the house style so every world shares one look. Video prompts should describe motion,
    # so the style is only added to text-to-video (image-to-video inherits the look from its image).
    if not args.no_style and not (args.kind == "video" and args.image):
        prompt = f"{prompt}, {load_bible()['house_style']}"
    prompt = prompt[:1000]

    from runwayml import RunwayML, TaskFailedError

    client = RunwayML()  # reads RUNWAYML_API_SECRET from .env
    print(f"Generating {args.kind}: {prompt}\nThis can take a minute or two...")
    try:
        (make_image if args.kind == "image" else make_video)(client, prompt, args)
    except TaskFailedError as e:
        sys.exit(f"Generation failed: {e.task_details}")


if __name__ == "__main__":
    main()
