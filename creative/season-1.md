# Season 1: The Six Moon Gems

The official storyline. Every episode is music-only, vertical 9:16, **60–75 s** (long enough for TikTok's Creator Rewards). Each one also gets 2–3 short teasers.

![Landscapes](../visuals/mockups/landscapes-strip.png)

## The story
The moon over Glimmerwick has turned **red**. The **Thorn Queen** shattered the Moonstone, and its **six Moon Gems** fell into the darkest corners of the land.

**You are the Wanderer.** You're never seen and only see through your own eyes. You carry an old iron lantern with **six empty gem slots**. Each episode you cross one landscape, meet one guardian and win one gem. All season, a pair of **glowing red eyes** follows you through the dark. In the finale you find out they're the Thorn Queen's.

### Things that appear in every episode
- **The lantern**, with the gem counter as on-screen text: `💎 0/6` … `💎 6/6`
- **The eyes in the dark.** At least one shot per episode.
- **The red moon.** It turns silver only in the finale.
- **The look:** late-90s video game graphics, matte with no reflections, gemstones everywhere, fire, water and glowing goo.

## Episodes
| Ep | Title | Landscape | Guardian | Gem | Comment hook |
|---|---|---|---|---|---|
| 1 | The Red Moon | Village → Moon-Gem path → **Lava Falls** | **Morwen Ashgrove** gives you the lantern | 0/6 | "Should you follow the eyes?" |
| 2 | Ruby of the Falls | **Lava Falls** | **Snag & Grub** | Ruby | "Pay the goblins or sneak past?" Comments decide Ep 3's opening |
| 3 | The Bubbling Dark | **Goo-Vat Cellar** | **Nettle** hides it, **Glub** swallows it | Emerald | "Which vat?" Viewers guess the colour |
| 4 | The Troll's Riddle | **Blood Moon Bridge** | **Old Mossbottom** | Topaz | The riddle is posted; the answer comes in Ep 5 |
| 5 | Breathing Crystals | **Crystal Cave** | **Elowen Brightwing** | Sapphire | "The eyes are in the crystals. Who is it?" |
| 6 | The Glowing River | **Goo River Swamp** | **Elder Cap Morel** shows a vision of the Thorn Queen | Amethyst | A thorn vine grabs the lantern… |
| 7 | The Gate of Starhold | Castle gate and ramparts | **Sir Aldric**, **Dame Rowena**, **Pip**, **the Starwarden** | Rose gem | Pip had the 6th gem all along |
| 8 | **Finale: The Thorn Queen** | Starhold throne under the blood moon | **The Thorn Queen** | Moonstone reforged (6/6) | The moon turns silver. New eyes open in the sky → Season 2 |

## The shape of every episode
| Time | Beat | What's on screen |
|---|---|---|
| 0–2 s | **Hook** | Eyes or a face fill the frame. One line of text in the top third. |
| 2–15 s | **Recap** | The lantern and gem counter, and where we are. |
| 15–45 s | **Journey** | 2–3 landscape glides cut on the beat: fire, water, goo, gems. |
| 45–60 s | **Guardian** | The encounter, told through motion and one-line text only. |
| 60–70 s | **Payoff** | The gem goes into the lantern and the counter goes up. |
| last 3 s | **Cliffhanger** | The eyes, plus a question for the comments. The last frame matches the first, so the video loops. |

Keep faces, eyes and text in the **middle 60%** of the frame. TikTok's buttons cover the right edge and the caption covers the bottom 17% (see `visuals/mockups/`).

---

## Episode 1: The Red Moon (shot by shot)

**How to make each shot:**
1. Make the **still** first (8 credits).
2. Keep the best one.
3. Animate it into a 5 s clip (60 credits):
   ```
   python generate.py video --image outputs\<still>.png --duration 5 "<the video prompt from the same preset>"
   ```

Presets marked 🗺 automatically use their mockup in `visuals/mockups/` as a layout guide.

| # | Time | Shot | Still (8 cr) | Clip (60 cr) | On-screen text |
|---|---|---|---|---|---|
| 1 | 0–3 | Glowing slit-pupil eyes open in black rock | `image --preset glimmerwick:image:13` | `video --preset glimmerwick:video:15` | **the moon turned red again** |
| 2 | 3–8 | Glimmerwick at night under the blood moon | `image --preset glimmerwick:image:1 --time blood-moon` | `video --preset glimmerwick:video:1 --time blood-moon` | |
| 3 | 8–13 | Morrow the Moonmoth opens its eye-spotted wings on the rooftops | `image --preset glimmerwick:portrait:12` | `video --preset glimmerwick:meet:12` | *it only lands when something is wrong* |
| 4 | 13–18 | Morwen appears at the crossroads and holds out the lantern | `image --preset glimmerwick:portrait:5 --time blood-moon` | `video --preset glimmerwick:meet:5` | |
| 5 | 18–22 | Close-up: the lantern, six empty gem slots | `image --preset glimmerwick:image:14` | `video --preset glimmerwick:video:16` | **💎 0/6** |
| 6 | 22–27 | Through the glowing Wardgate into the dark forest | `image --preset glimmerwick:image:3 --time blood-moon` | animate it: *"slow glide through the glowing rune arch into the dark forest"* | |
| 7 | 27–32 | Glide down the Moon-Gem path, eyes blinking in the trees | `image --preset glimmerwick:image:7` | `video --preset glimmerwick:video:7` | *don't look back* |
| 8 | 32–36 | Cobble the gem golem opens one sapphire eye | `image --preset glimmerwick:portrait:13` | `video --preset glimmerwick:meet:13` | |
| 9 | 36–41 | Starhold Castle far away under the red moon | `image --preset glimmerwick:image:6` 🗺 | `video --preset glimmerwick:video:8` | |
| 10 | 41–47 | **Lava Falls** reveal | `image --preset glimmerwick:image:8` 🗺 | `video --preset glimmerwick:video:10` | *the first gem is here…* |
| 11 | 47–55 | Snag & Grub leap out, guarding the ruby | `image --preset glimmerwick:portrait:8` | `video --preset glimmerwick:meet:8` | |
| 12 | 55–60 | Lantern flickers toward the ruby (reuse shot 5, trimmed) | — | — | **💎 0/6** |
| 13 | 60–65 | The eyes again: loops back to shot 1 (reuse shot 1) | — | — | **Ep 2: pay them or sneak past? 👇** |

**Cost:**
- 11 stills (~88 credits) plus 11 clips (~660 credits) ≈ **750 credits**.
- Plan for about **1,300** with retries.

**Teasers from the same clips:**
1. Shot 1 → 10 (10 s): *"don't look at the falls too long"*
2. Shot 3 alone, looped (6 s): *"the moonmoth only lands when something is wrong"*
3. Shots 4 → 5 (8 s): *"she gave me a lantern with six empty slots"*

**Edit:**
- CapCut, 1080×1920, 30 fps.
- Hard cuts on the beat.
- Your song.
- The gem counter in the top-left corner.
- AI-generated label on when posting.

---

## Episodes 2–8: presets to use
| Ep | Landscape | Characters | Also |
|---|---|---|---|
| 2 | `image:8` 🗺 / `video:10` (Lava Falls) | `meet:8` Snag & Grub | `video:15` eyes, `video:16` lantern |
| 3 | `image:9` 🗺 / `video:11` (Goo-Vat Cellar) | `meet:7` Nettle, `meet:14` Glub | |
| 4 | `image:10` 🗺 / `video:12` (Blood Moon Bridge) | `meet:9` Old Mossbottom | the riddle as on-screen text |
| 5 | `image:11` 🗺 / `video:13` (Crystal Cave) | `meet:6` Elowen Brightwing | `video:15` eyes |
| 6 | `image:12` 🗺 / `video:14` (Goo River Swamp) | `meet:10` Elder Cap Morel | `meet:16` Mama Shroomadelic (optional cameo) |
| 7 | `image:6` 🗺 / `video:8` (Starhold) | `meet:1` Sir Aldric, `meet:2` Dame Rowena, `meet:3` Pip, `meet:11` Starwarden | `--time blood-moon` |
| 8 | Throne room (`--time blood-moon`) | `meet:15` **The Thorn Queen** | the final shot is the moon turning silver |

Run `python generate.py list` to see every preset. Add `--dry-run` to any command to check the prompt and cost before spending credits.
