# Glimmerwick: village, seasons and gameplay-style videos

The channel's home base is **Glimmerwick**, a moss-roofed fae village beneath **Starhold Castle**, at the edge of Moonmoss Hollow. Everything is in the [90s dark fantasy game style](dream-tour-style.md). Season 1's story is in [season-1.md](season-1.md).
The Lantern Market lands in its square on full moons, and past the Wardgate lies the **Gloamwood**, full of evil fairies, goblins and worse.
Full details: [Glimmerwick world page](worlds/glimmerwick.md) · map below.

![Map of Glimmerwick and the Gloamwood](../visuals/glimmerwick-map.png)

## 1. Same place, every season and time of day
![Seasons](../visuals/glimmerwick-seasons.png)
![Times of day](../visuals/glimmerwick-times.png)

**Times of day:** `sunrise` · `dawn` · `day` · `golden-hour` · `sunset` · `dusk` · `night` · `full-moon` · `blood-moon`

Sunrise and sunset get their own psychedelic colour schemes (tie-dye swirl skies). Full-moon nights get a swirling galaxy sky.
**Seasons:** `spring` · `summer` · `autumn` · `winter`

### How to keep the landscape consistent (the important part)
AI models redraw a scene from scratch every time, so "the same village" drifts unless you lock it down. Do it in three layers:

1. **Same words.** Every Glimmerwick preset uses one fixed *location anchor* description (`{anchor}` in `worlds.json`).
2. **A master image.** Generate the establishing shot once in summer daylight and keep the best one:
   ```powershell
   python generate.py image --preset glimmerwick:image:1 --season summer --time day --name master
   ```
   Rename your favourite to `outputs\master.png`.
3. **Use it as a reference** for every other season and time. The generator tells the model to keep the *"same place, buildings, layout and camera angle as @ref1"*:
   ```powershell
   # one variation
   python generate.py image --preset glimmerwick:image:1 --ref outputs\master.png --season winter --time night
   # all 4 seasons × day and night in one go (8 images, ~64 credits; add --turbo for ~16)
   python generate.py variants --preset glimmerwick:image:1 --ref outputs\master.png --seasons all --times day,night --dry-run
   ```
   Remove `--dry-run` when the cost looks right.
4. **Animate each still with the same camera move** (e.g. "slow drone push-in"), so the clips cut together perfectly:
   ```powershell
   python generate.py video "slow aerial push-in toward the hollow oak, gentle drifting snow" --image outputs\<winter-night still>.png
   ```
5. **Or re-season a finished video** with Runway Aleph (28 credits/second, so a 5 s clip = 140):
   ```powershell
   python generate.py restyle --video outputs\summer-day-clip.mp4 --season winter --time night
   ```

### Season and time video formats
| Format | How | Why it works |
|---|---|---|
| **"Glimmerwick through the year"** | Same drone shot in 4 seasons, cut on the beat | Satisfying transformation, high rewatch |
| **Day → Night switch** | Same POV, hard cut from day to night on a sound cue | Classic TikTok transition trend |
| **"Pick your season"** | 4 seasons, viewers comment which they'd live in | Comment bait |
| **Full-moon market night** | Night shot → lanterns arrive (`--time full-moon`) | Event-style, recurring monthly |

## 2. Building tours (step inside)
Eight interiors with ready prompts on the [world page](worlds/glimmerwick.md#interiors-building-tours):
tavern · apothecary · dream shop · lamplighter's workshop · library in the oak · post roost · cottage loft · green-fire forge.

**Tour recipe (2 clips):**
1. *Outside → door opens:* `python generate.py video --preset glimmerwick:video:3 --shot fps`
2. *Inside walk-through:* paste the interior prompt with `--shot fps`, e.g.
   ```powershell
   python generate.py video "Inside a witch's apothecary hut, shelves crowded with glowing jars of violet and green potions, herbs hanging, a bubbling cauldron with violet steam, walking slowly past the shelves" --shot fps --time night
   ```
Add the `prompt-enter.png` HUD overlay on clip 1 ("[E] Enter …") for the game feel.

## 3. Characters you run into
Sixteen characters react to the viewer (no dialogue, they act it out): knights, a squire, wizards, fairies, goblins, a goblin king, a troll, a gnome, mushroom folk, a sun spirit and more.

![Encounters](../visuals/encounters.png)

```powershell
python generate.py image --preset glimmerwick:portrait:4             # still of the wizard
python generate.py video --preset glimmerwick:meet:4 --shot face     # he reacts to you
```
Full table: [world page](worlds/glimmerwick.md#characters-you-run-into).

## 4. Into the Gloamwood (video-game feel)
**Enemies:** Gloam Sprites (evil fairies) · Bramble Goblins · Wisp Lures · Mossback Troll (mini-boss) · The Thorn Queen (final boss). See the [bestiary](worlds/glimmerwick.md#bestiary).

### Gameplay camera shots (`--shot`)
| Shot | Looks like | Use for |
|---|---|---|
| `fps` | First-person, gloved hand holding a jade lantern | Exploring, tours, POV hooks |
| `combat` | First-person, rune sword raised | Ambushes, fights |
| `ots` | Third-person, over the shoulder of the hooded Wanderer | Story moments, walking the path |
| `bodycam` | Chest-mounted action cam, slight shake | Found-footage horror moments |
| `drone` | Smooth aerial | Establishing shots, seasons |

Everything uses the **90s 3D CGI** style (`dream-cgi`, like the reference video) by default ([style guide](dream-tour-style.md)). `--style painterly` and `--style live-action` are still available for experiments.

### Making it feel like real gameplay
- **Keep the player consistent:** generate one image of *The Wanderer* (prompt on the world page) and pass it as `--ref` for over-the-shoulder shots.
- **One action per clip:** walk, *then* the goblin appears, *then* you swing, as separate 5 s clips.
- **Add a HUD in the editor** (CapCut on Windows: *Overlay → Add* the PNG, stretch to full frame). The model can't draw readable UI text reliably, so the overlays are ready-made transparent PNGs in [`visuals/hud/`](../visuals/hud):

| Overlay | When to use it |
|---|---|
| `hud-explore.png` | Health/mana bars, minimap, quest tracker: exploring |
| `banner-location.png` | "Location Discovered: Glimmerwick": first shot of a village video |
| `banner-gloamwood.png` | "Danger · Entering The Gloamwood": crossing the Wardgate |
| `banner-quest.png` | "New Quest": start of an episode |
| `prompt-enter.png` | "[E] Enter The Sleeping Glimmerkin": before a building tour |
| `enemy-goblin.png` | Enemy name and health above a goblin |
| `boss-bar.png` | The Thorn Queen boss health bar |
| `quest-complete.png` | End card with rewards |

All overlays avoid TikTok's on-screen buttons and caption area.

![HUD preview](../visuals/hud-preview.png)

- **Music only:** let the song carry it, and cut on the beat. The HUD overlays are optional extras for a video-game episode.

### Episode series: *"Into the Gloamwood"* (Part 1–5)
| Part | Clips (presets) | Overlays | Hook text |
|---|---|---|---|
| 1. The Quest | `glimmerwick:video:3 --shot fps` (tavern door opens) → `glimmerwick:image:4` (tavern interior) animated | banner-quest | "The innkeeper said never go past the Wardgate…" |
| 2. The Wardgate | `glimmerwick:image:3` animated with `--shot fps` | banner-gloamwood, hud-explore | "Day 1 in the Gloamwood" |
| 3. Ambush | `glimmerwick:video:4 --shot combat` | enemy-goblin | "They hide in the ferns" |
| 4. The Gloam Court | `glimmerwick:video:5 --shot fps` | hud-explore | "Don't follow the giggling" |
| 5. The Thorn Queen | `glimmerwick:video:6 --shot combat` | boss-bar → quest-complete | "Final boss. Should I fight?" |
