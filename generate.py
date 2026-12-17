"""Runway starter: vertical (9:16) fantasy images and videos for TikTok.

Examples:
  python generate.py list                                        # all presets, seasons, times, shots
  python generate.py image --preset glimmerwick:image:1          # the village, establishing shot
  python generate.py image --preset glimmerwick:image:1 --season winter --time night --ref outputs\\master.png
  python generate.py variants --preset glimmerwick:image:1 --ref outputs\\master.png --seasons all --times day,night
  python generate.py video --preset glimmerwick:video:4 --shot fps          # gameplay-style POV
  python generate.py video --preset glimmerwick:meet:4 --time night        # meet the wizard
  python generate.py video "slow push-in" --image outputs\\still.png
  python generate.py restyle --video outputs\\clip.mp4 --season winter       # re-season a finished clip
Add --dry-run to any command to see the final prompt and the credit cost without spending anything.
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
CREDITS = {"image": 8, "image_turbo": 2, "video_per_s": 12, "restyle_per_s": 28}


def load_bible() -> dict:
    return json.loads(WORLDS_FILE.read_text(encoding="utf-8"))


def list_presets(bible: dict) -> None:
    for world in bible["worlds"]:
        print(f"\n== {world['name']} ==")
        for kind in ("image", "video"):
            for i, prompt in enumerate(world["prompts"][kind], start=1):
                print(f"  {world['id']}:{kind}:{i}  {prompt[:90]}{'...' if len(prompt) > 90 else ''}")
        for i, e in enumerate(world.get("encounters", []), start=1):
            print(f"  {world['id']}:portrait:{i} / {world['id']}:meet:{i}  {e['name']} ({e['kind']}, {e['where']})")
    print("\nSeasons (--season):", ", ".join(bible["seasons"]))
    print("Times of day (--time):", ", ".join(bible["times"]))
    print("Gameplay shots (--shot):", ", ".join(bible["shots"]))
    print("Styles (--style):", ", ".join(bible["styles"]))


def find_world(bible: dict, world_id: str) -> dict:
    for world in bible["worlds"]:
        if world["id"] == world_id:
            return world
    sys.exit(f"Unknown world '{world_id}'. Run `python generate.py list`.")


def resolve_preset(bible: dict, preset: str, kind: str) -> tuple[str, dict]:
    try:
        world_id, preset_kind, number = preset.split(":")
        world = find_world(bible, world_id)
        # Characters you meet: "portrait" = still image of them, "meet" = video of them interacting with the viewer.
        if preset_kind in ("portrait", "meet"):
            encounter = world["encounters"][int(number) - 1]
            needed = "image" if preset_kind == "portrait" else "video"
            if kind != needed and not (kind == "variants" and needed == "image"):
                sys.exit(f"Preset {preset} is a {needed} prompt; use `python generate.py {needed} --preset {preset}`.")
            return encounter["image" if preset_kind == "portrait" else "video"], world
        if preset_kind != kind and not (kind == "variants" and preset_kind == "image"):
            sys.exit(f"Preset {preset} is a {preset_kind} prompt; use `python generate.py {preset_kind} --preset {preset}`.")
        return world["prompts"][preset_kind][int(number) - 1], world
    except (ValueError, IndexError):
        sys.exit(f"Unknown preset '{preset}'. Run `python generate.py list` to see them all.")


def pick(table: dict, key: str | None, label: str) -> str:
    if not key:
        return ""
    if key not in table:
        sys.exit(f"Unknown {label} '{key}'. Choose from: {', '.join(table)}")
    return table[key]


def build_prompt(bible: dict, base: str, world: dict | None, args, season=None, time_of_day=None) -> str:
    """Combine: [gameplay shot] + [reference instruction] + scene + [time] + [season] + [style]."""
    if world and "anchor" in world:
        base = base.replace("{anchor}", world["anchor"])
    parts = []
    shot = pick(bible["shots"], args.shot, "shot")
    if shot:
        parts.append(shot)
    if getattr(args, "ref", None):
        parts.append("Same place, buildings, layout and camera angle as @ref1")
    parts.append(base)
    for extra in (pick(bible["times"], time_of_day or args.time, "time"), pick(bible["seasons"], season or args.season, "season")):
        if extra:
            parts.append(extra)
    style_key = args.style or (world or {}).get("style") or bible["default_style"]
    # Image-to-video inherits the look from its image, so it only needs the motion + changes.
    if not args.no_style and not (args.kind == "video" and args.image):
        parts.append(pick(bible["styles"], style_key, "style"))
    prompt = ", ".join(p.rstrip(". ") for p in parts if p)
    if len(prompt) > 1000:
        print(f"Note: prompt was {len(prompt)} characters; trimmed to Runway's 1000 limit.")
    return prompt[:1000]


def upload_if_local(client, path_or_url: str) -> str:
    """Return a URL/URI the API can read: local files are uploaded first."""
    if path_or_url.startswith(("http://", "https://", "data:", "runway://")):
        return path_or_url
    path = Path(path_or_url)
    if not path.is_file():
        sys.exit(f"File not found: {path}")
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    with path.open("rb") as f:
        return client.uploads.create_ephemeral(file=(path.name, f, mime)).uri


def save_outputs(urls: list[str], prefix: str, ext: str) -> None:
    OUTPUT_DIR.mkdir(exist_ok=True)
    stamp = time.strftime("%Y%m%d-%H%M%S")
    for i, url in enumerate(urls):
        dest = OUTPUT_DIR / f"{prefix}-{stamp}-{i}.{ext}"
        urllib.request.urlretrieve(url, dest)  # output URLs expire, so download right away
        print(f"Saved {dest}")


def make_image(client, prompt: str, args, name: str) -> None:
    params = {"model": "gen4_image_turbo" if args.turbo else "gen4_image", "prompt_text": prompt, "ratio": args.ratio or DEFAULT_IMAGE_RATIO}
    if args.ref:
        params["reference_images"] = [{"uri": upload_if_local(client, r), "tag": f"ref{i}"} for i, r in enumerate(args.ref, start=1)]
    task = client.text_to_image.create(**params).wait_for_task_output()
    save_outputs(task.output, name, "png")


def make_video(client, prompt: str, args, name: str) -> None:
    common = {"model": "gen4.5", "prompt_text": prompt, "ratio": args.ratio or DEFAULT_VIDEO_RATIO, "duration": args.duration}
    if args.image:
        task = client.image_to_video.create(prompt_image=upload_if_local(client, args.image), **common).wait_for_task_output()
    else:
        task = client.text_to_video.create(**common).wait_for_task_output()
    save_outputs(task.output, name, "mp4")


def restyle_video(client, prompt: str, args, name: str) -> None:
    task = client.video_to_video.create(model="aleph2", video_uri=upload_if_local(client, args.video), prompt_text=prompt).wait_for_task_output()
    save_outputs(task.output, name, "mp4")


def main() -> None:
    load_dotenv(ROOT / ".env")
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("kind", choices=["image", "video", "variants", "restyle", "list"])
    parser.add_argument("prompt", nargs="?", help="What to generate (max 1000 characters)")
    parser.add_argument("--preset", help="Preset prompt like glimmerwick:image:1 (see `list`)")
    parser.add_argument("--season", help="spring, summer, autumn, winter")
    parser.add_argument("--time", help="sunrise, dawn, day, golden-hour, sunset, dusk, night, full-moon, blood-moon")
    parser.add_argument("--shot", help="Gameplay camera: fps, combat, ots, bodycam, drone")
    parser.add_argument("--style", help="dream-cgi (default: 90s 3D CGI), retro-game, coloring-book, storybook, painterly or live-action")
    parser.add_argument("--no-style", action="store_true", help="Don't append a style to the prompt")
    parser.add_argument("--ref", action="append", help="Reference image to keep the same place/character (up to 3)")
    parser.add_argument("--no-mockup", action="store_true", help="Don't use the preset's mockup image as a layout reference")
    parser.add_argument("--turbo", action="store_true", help="Cheaper image model (2 credits); needs --ref")
    parser.add_argument("--seasons", default="all", help="For variants: comma list or 'all'")
    parser.add_argument("--times", default="day", help="For variants: comma list or 'all'")
    parser.add_argument("--ratio", help=f"Default {DEFAULT_IMAGE_RATIO} for images, {DEFAULT_VIDEO_RATIO} for video")
    parser.add_argument("--duration", type=int, default=5, help="Video seconds, 2-10 (default 5)")
    parser.add_argument("--image", help="Starting image for video: local file or URL")
    parser.add_argument("--video", help="For restyle: the video file to change")
    parser.add_argument("--name", help="File name prefix for the saved output")
    parser.add_argument("--dry-run", action="store_true", help="Show prompts and credit cost; don't call Runway")
    args = parser.parse_args()
    bible = load_bible()

    if args.kind == "list":
        list_presets(bible)
        return
    if args.ref and len(args.ref) > 3:
        parser.error("use at most 3 --ref images")
    if args.turbo and not args.ref:
        parser.error("--turbo needs at least one --ref image")

    world = None
    if args.preset:
        base, world = resolve_preset(bible, args.preset, args.kind)
        name = args.name or args.preset.replace(":", "-")
        # Landscape presets come with a mockup: send it as @ref1 so Runway keeps that layout.
        mockup = world.get("mockups", {}).get(":".join(args.preset.split(":")[1:]))
        if mockup and args.kind in ("image", "variants") and not args.ref and not args.no_mockup:
            args.ref = [str(ROOT / mockup)]
            print(f"Using mockup {mockup} as the layout reference (add --no-mockup to skip).")
    elif args.prompt:
        base, name = args.prompt, args.name or args.kind
    elif args.kind == "restyle" and (args.season or args.time):
        base, name = "Change the season and lighting of this video while keeping everything else the same", args.name or "restyle"
    else:
        parser.error("give a prompt in quotes, or --preset (run `python generate.py list`)")

    # Build the list of jobs: (prompt, file name, cost)
    jobs = []
    if args.kind == "variants":
        seasons = list(bible["seasons"]) if args.seasons == "all" else args.seasons.split(",")
        times = list(bible["times"]) if args.times == "all" else args.times.split(",")
        args.kind = "image"
        for s in seasons:
            for t in times:
                jobs.append((build_prompt(bible, base, world, args, s, t), f"{name}-{s}-{t}", CREDITS["image_turbo" if args.turbo else "image"]))
    elif args.kind == "restyle":
        if not args.video:
            parser.error("restyle needs --video path\\to\\clip.mp4")
        args.no_style = True
        jobs.append((build_prompt(bible, base, world, args), name, CREDITS["restyle_per_s"] * args.duration))
    else:
        cost = CREDITS["image_turbo" if args.turbo else "image"] if args.kind == "image" else CREDITS["video_per_s"] * args.duration
        jobs.append((build_prompt(bible, base, world, args), name, cost))

    total = sum(c for _, _, c in jobs)
    for prompt, job_name, cost in jobs:
        print(f"\n[{job_name}] ~{cost} credits\n  {prompt}")
    print(f"\nTotal: ~{total} credits for {len(jobs)} {'generation' if len(jobs) == 1 else 'generations'}.")
    if args.kind == "restyle":
        print("(Restyle cost assumes a clip as long as --duration; Aleph charges 28 credits per second of video.)")
    if args.dry_run:
        print("Dry run: nothing was sent to Runway.")
        return

    from runwayml import RunwayML, TaskFailedError

    client = RunwayML()  # reads RUNWAYML_API_SECRET from .env
    action = {"image": make_image, "video": make_video, "restyle": restyle_video}[args.kind]
    for prompt, job_name, _ in jobs:
        print(f"\nGenerating {job_name}... this can take a minute or two.")
        try:
            action(client, prompt, args, job_name)
        except TaskFailedError as e:
            print(f"Generation failed: {e.task_details}")


if __name__ == "__main__":
    main()
