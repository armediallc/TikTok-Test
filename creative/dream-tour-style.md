# Style guide: 90s psychedelic CGI ("Dream Tour")

This is the channel's look. Everything is made in this style unless a video says otherwise.
It's based on a reference video the owner liked (20 s, vertical). We copy the **techniques**, never its exact scenes or characters.

![Colour schemes](../visuals/color-schemes.png)

## What makes the reference work
| Ingredient | What we saw | How we use it |
|---|---|---|
| **Render look** | Glossy, bump-mapped, slightly plastic 3D, like a late-90s fantasy PC game or screensaver | `dream-cgi` style is added to every prompt automatically |
| **Colour** | Oversaturated violet, electric cyan, toxic green, lava orange against blue-black shadows | The **90s Dream CGI** colour scheme |
| **Giant faces** | A sun with a face, a gnome, a goblin and a goblin king fill the frame with expressive eyes and teeth | Big-face characters: Old Sol, Bramblecap, Grizzlewart, King Gobbledrum, Mama Shroomadelic |
| **Glowing paths** | Lava stepping-stones, a cyan crackled road, a castle path | `--shot glide` (slow floating forward glide) |
| **Surreal skies** | Violet lightning storm with bats, spiral galaxy | `--time full-moon` (galaxy swirl), `--time sunset` (tie-dye swirl) |
| **Pacing** | 6 locations in ~16 s, so a new shot every **2–3 s**; one camera move per shot | 5 s clips trimmed to 2–3 s in CapCut |
| **Ending** | Wide castle under a swirling starry sky, the big "destination" | Always end on Starhold Castle |
| **Sound** | Music only | Music only: cut on the beat |

**Our extra twist: hippie / psychedelic.** Tie-dye spiral skies, kaleidoscope patterns, lava-lamp blobs, melting rainbow colours, flower crowns, peace-and-love mushroom spirits. Use the **Tie-Dye Trip** colour scheme for these moments.

## The two camera moves (that's all you need)
| Move | Command | Use for |
|---|---|---|
| **Glide** | `--shot glide` | Travelling along paths, through groves, toward the castle |
| **Face push-in** | `--shot face` | Character moments: the face fills the frame, eyes move |

## Dream Tour #1, *"Welcome to Glimmerwick"* (≈16 s, 7 shots)
Make each shot as a **still first** (cheap, ~8 credits) and only animate the ones you love (60 credits each).

| # | Seconds | Shot | Command |
|---|---|---|---|
| 1 | 0–3 | A grumpy sun with a face opens his eyes over the village rooftops | `python generate.py video --preset glimmerwick:meet:12 --time sunrise` |
| 2 | 3–5 | Glide past the startled gnome on the lava-stone path | `python generate.py video --preset glimmerwick:meet:13 --shot glide` |
| 3 | 5–7.5 | Glide down the glowing cyan path under a violet lightning sky | `python generate.py video --preset glimmerwick:video:7` |
| 4 | 7.5–10 | Push in on the goblin lifting toxic goo in the potion shop | `python generate.py video --preset glimmerwick:meet:14 --shot face` |
| 5 | 10–12.5 | The blue goblin king opens his fanged mouth | `python generate.py video --preset glimmerwick:meet:15 --shot face` |
| 6 | 12.5–14 | Tie-dye mushroom spirit swirls rainbow sparkles | `python generate.py video --preset glimmerwick:meet:16` |
| 7 | 14–16+ | Glide toward Starhold Castle under the galaxy swirl | `python generate.py video --preset glimmerwick:video:8 --time full-moon` |

**Cost:** 7 clips × 60 = **420 credits** (or ~56 credits for stills only, to preview).
**Edit:** CapCut, cut each clip to the beat, no transitions (hard cuts like the reference), add your song.
**On-screen text (optional):** "POV: you fell asleep in 1998" / "welcome to Glimmerwick 🍄✨"

## More Dream Tour ideas (same format, new route each time)
1. **The Night Market Tour:** lanterns → dream-bottle shop → paper fox → Lamplighter → castle under full moon.
2. **The Gloamwood Run:** Wardgate → goblins in the ferns → evil fairies → troll on the bridge → the Thorn Queen.
3. **Four Seasons Tour:** the same 4 locations, cut every 2 s through spring → summer → autumn → winter.
4. **Sunrise to Galaxy:** one location per time of day: sunrise, golden hour, sunset (tie-dye sky), night, full-moon galaxy.
5. **Castle Interior Tour:** gate knight → great hall → throne room → star tower wizard → treasure hall goblin king.
6. **Mushroom Trip:** Tie-Dye Grove only: kaleidoscope sky, lava-lamp blobs, Mama Shroomadelic, Elder Cap Morel, rainbow spores.

## Prompt tips for this style
- Keep the words **"retro 1990s CGI 3D render"**: the generator adds them for you.
- Ask for **big, simple, readable shapes**: giant faces, chunky mushrooms, bold castle towers.
- Say **what glows**: "glowing cyan path", "glowing yellow windows", "toxic-green goo".
- For faces: "huge expressive eyes", "toothy grin", "eyes slowly narrow".
- Avoid "photorealistic" and "cinema camera": they fight the look.
