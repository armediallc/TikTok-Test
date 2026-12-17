# TikTok-Test: fantasy worlds with Runway

Vertical (9:16) fantasy images and videos for TikTok, made with the Runway API.

**Start here: [STRATEGY.md](STRATEGY.md)** (how to run this as a profitable business) and **[ROADMAP.md](ROADMAP.md)** covers what's left to finalize, the Season 1 storyline, how it earns, and how to make an episode.

![Glimmerwick through the seasons](visuals/glimmerwick-seasons.png)

## What's in this repo
| Folder / file | What it is |
|---|---|
| [`creative/`](creative/README.md) | **The creative bible.** The Glimmerwick village home base plus 8 original worlds: themes, colours, characters, enemies, movement, audio, video ideas and book/game inspiration |
| [`creative/products-and-income.md`](creative/products-and-income.md) | **Beyond videos:** prints, wallpapers, stickers, books, decks, services, and what to start first |
| [`creative/season-1.md`](creative/season-1.md) | **The story:** Season 1, The Six Moon Gems, with Episode 1 shot by shot |
| [`creative/dream-tour-style.md`](creative/dream-tour-style.md) | The look: 90s dark fantasy game style (matte, gems, glowing eyes) |
| [`creative/village-and-gameplay.md`](creative/village-and-gameplay.md) | The village: seasons, times of day, characters you meet, building tours |
| [`visuals/`](visuals/) | Moodboards (1080×1920), season grids, game map, and [`hud/`](visuals/hud) overlays for CapCut |
| `generate.py` | The program that sends prompts to Runway and saves the results in `outputs/` |
| `tools/` | Rebuilds the moodboards and world pages from `creative/worlds.json` (you don't need this to make videos) |

---

## Setup on Windows (one time, about 10 minutes)

### 1. Install Python
1. Go to **python.org/downloads** and click **Download Python 3**.
2. Run the installer. **Tick "Add python.exe to PATH"** at the bottom of the first screen, then click **Install Now**.

### 2. Download this project
1. On this repo's GitHub page, click the green **Code** button → **Download ZIP**.
2. Open your Downloads folder, right-click the ZIP → **Extract All…** → choose somewhere easy, like `Documents`.

### 3. Open a terminal in the project folder
1. Open the extracted folder (the one containing `generate.py`).
2. Click the address bar at the top of File Explorer, type `powershell` and press **Enter**. A blue/black window opens already in the right folder.

### 4. Install the project's packages
Copy and paste these lines into the PowerShell window, one at a time, pressing Enter after each:
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```
> If PowerShell says *"running scripts is disabled"*, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, answer **Y**, and try the second line again.

### 5. Add your Runway key
1. In the Runway Developer Portal (dev.runway.com): **add credits** to your project, then go to **API Keys** and create a key. Copy it.
2. Back in PowerShell, run `copy .env.example .env` then `notepad .env`.
3. Paste your key after `RUNWAYML_API_SECRET=` (no spaces), save and close Notepad.

Keep `.env` private and never upload it; it's already excluded from GitHub.

---

## Making images and videos
Each time you open a new PowerShell window, first run `.venv\Scripts\Activate.ps1`.

```powershell
python generate.py list                                  # every preset, season, time and shot
python generate.py image --preset glimmerwick:image:1 --season winter --time night --dry-run   # check prompt + cost first
python generate.py video --preset glimmerwick:meet:15 --shot face   # the goblin king reacts to you
python generate.py image --preset emberfall:image:1      # a still (~8 credits)
python generate.py video --preset emberfall:video:1      # a 5-second vertical clip (60 credits)
python generate.py image "a glowing fox spirit in a snowy forest"   # your own prompt
python generate.py video "slow push-in as her eyes begin to glow" --image outputs\emberfall-image-1-....png
```
Results appear in the `outputs` folder.

**Cheapest workflow:** make a still first (cheap), and when you like it, animate that still with `--image` (more expensive).
Stills keep the look consistent and stop you spending video credits on scenes you don't like.

More commands:
```powershell
python generate.py variants --preset glimmerwick:image:1 --ref outputs\master.png --seasons all --times day,night
python generate.py restyle --video outputs\clip.mp4 --season winter     # re-season a finished clip (28 credits/second)
```
The [village guide](creative/village-and-gameplay.md) walks through these step by step.

### Options
| Option | Meaning |
|---|---|
| `--preset world:kind:n` | Use a ready-made prompt from the creative bible |
| `--season` / `--time` | spring, summer, autumn, winter / sunrise, dawn, day, golden-hour, sunset, dusk, night, full-moon, blood-moon |
| `--shot` | Camera: glide, face (the main moves), fps, combat, ots, bodycam, drone |
| `--ref master.png` | Keep the same place or character as a reference image (up to 3) |
| `--style` | dream-cgi (default: 90s 3D CGI, like the reference video), retro-game, coloring-book, storybook, painterly or live-action |
| `--no-mockup` | Landscape presets send their mockup as a layout reference; this turns that off |
| `--dry-run` | Show the final prompt and credit cost without spending anything |
| `--duration 5` | Video length, 2–10 seconds (12 credits per second) |
| `--image file.png` | Start the video from your own image |
| `--ratio 1080:1920` | Change shape (vertical is the default) |
| `--no-style` | Don't add the shared "house style" words to the prompt |
