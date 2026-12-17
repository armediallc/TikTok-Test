# Style guide: 90s dark fantasy game

This is the channel's look. Every prompt gets it automatically: the `dream-cgi` style (smooth 90s 3D CGI, like the reference video) is the default in `creative/worlds.json`. The older flat, pixelated `retro-game` look is still available with `--style retro-game`.

![Landscape mockups](../visuals/mockups/landscapes-strip.png)

*These are mockups for layout and mood only, not Runway output.*

## The look in one line
> Late-90s video game graphics, like a pre-rendered PC or PS1-era fantasy game: **matte, no reflections, chunky textures, dithered colour, gemstones everywhere**. Mystical, dark and a little scary.

## Ingredients
| Ingredient | Do | Don't |
|---|---|---|
| **Render** | Matte surfaces, chunky low-res textures, dithered colour, jagged gnarled shapes, flat painted water | Glossy, shiny, mirror reflections, smooth modern 3D, photorealism |
| **Gems** | Faceted glowing gemstones on paths, shores, walls, shelves, railings | — |
| **Elements** | Lava falls, fire braziers, glowing water, bubbling goo vats, potions, crystals | — |
| **Mood** | Moonlit or blood-moon skies, mist, **glowing eyes in the dark**, bats, twisted trees | Bright cheerful daylight (save it for specials) |
| **Colour** | Purples and greens lead, lava orange and cyan accents, deep black shadows | Washed-out or pastel scenes |
| **Faces** | Big expressive faces and eyes for hooks and guardians | Small faces at the edge of the frame |
| **Sound** | Music only; cut on the beat | Talking or narration |

## Camera moves
| Move | Command | Use for |
|---|---|---|
| **Glide** | `--shot glide` | Travelling through landscapes |
| **Face push-in** | `--shot face` | Guardians and hook shots: the face fills the frame |
| **First-person lantern** | `--shot fps` | "You" holding the lantern |

## Pacing and framing (learned from the reference video)
- A new shot every **2–3 s** on the beat, with hard cuts and no transitions.
- Start on a face or eyes in the **first second**.
- End on a frame that matches the first, so the video loops.
- Keep faces, eyes and text in the **middle 60%**. TikTok's buttons cover the right edge, and the caption and nav bar cover the bottom ~17%.

## Staying original
We learn **techniques** from the reference video (pacing, giant faces, glowing paths, music only). We never copy its scenes, characters or shot order. The four characters that were too close to it have been replaced by **Morrow the Moonmoth, Cobble, Glub and the Thorn Queen**.

## Prompt tips
- The style words are added for you. Write the **scene**: what's there, what glows, what moves.
- Name the materials: *"glowing turquoise lake"*, *"river of lava"*, *"vats of glowing green goo"*, *"faceted rubies"*.
- Add something watching: *"pairs of glowing eyes in the dark"*.
- Landscape presets use their **mockup as a layout guide** automatically (`--no-mockup` to skip).
- Avoid "photorealistic", "cinematic", "glossy" and "reflective": they fight the look.

**The story and Episode 1 shot list are in [season-1.md](season-1.md).**
