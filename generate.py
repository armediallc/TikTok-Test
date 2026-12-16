"""Runway starter: generate an image or a video from the command line.

Examples:
  python generate.py image "a neon-lit AR gallery at night"
  python generate.py video "slow dolly shot through a neon-lit AR gallery" --duration 5
  python generate.py video "the camera orbits the sculpture" --image photo.jpg
"""

import argparse
import mimetypes
import sys
import time
import urllib.request
from pathlib import Path

from dotenv import load_dotenv
from runwayml import RunwayML, TaskFailedError

OUTPUT_DIR = Path("outputs")


def upload_if_local(client: RunwayML, path_or_url: str) -> str:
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


def make_image(client: RunwayML, args: argparse.Namespace) -> None:
    # Gen-4 Image: 5 credits at 720p, 8 at 1080p.
    task = client.text_to_image.create(
        model="gen4_image",
        prompt_text=args.prompt,
        ratio=args.ratio or "1920:1080",
    ).wait_for_task_output()
    save_outputs(task.output, "image", "png")


def make_video(client: RunwayML, args: argparse.Namespace) -> None:
    # Gen-4.5: 12 credits per second of video (a 5 s clip = 60 credits).
    ratio = args.ratio or "1280:720"
    if args.image:
        task = client.image_to_video.create(
            model="gen4.5",
            prompt_image=upload_if_local(client, args.image),
            prompt_text=args.prompt,
            ratio=ratio,
            duration=args.duration,
        ).wait_for_task_output()
    else:
        task = client.text_to_video.create(
            model="gen4.5",
            prompt_text=args.prompt,
            ratio=ratio,  # text-to-video allows 1280:720 or 720:1280
            duration=args.duration,
        ).wait_for_task_output()
    save_outputs(task.output, "video", "mp4")


def main() -> None:
    load_dotenv()
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("kind", choices=["image", "video"])
    parser.add_argument("prompt", help="What to generate (max 1000 characters)")
    parser.add_argument("--ratio", help="e.g. 1280:720, 720:1280, 1920:1080")
    parser.add_argument("--duration", type=int, default=5, help="Video seconds, 2-10 (default 5)")
    parser.add_argument("--image", help="Starting image for video: local file or URL")
    args = parser.parse_args()

    client = RunwayML()  # reads RUNWAYML_API_SECRET
    print(f"Generating {args.kind}... this can take a minute or two.")
    try:
        (make_image if args.kind == "image" else make_video)(client, args)
    except TaskFailedError as e:
        sys.exit(f"Generation failed: {e.task_details}")


if __name__ == "__main__":
    main()
