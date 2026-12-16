# Channel plan: Violet & Neon Jade

> **Style update:** everything is now made in the [90s psychedelic CGI style](dream-tour-style.md), music only. The generator applies it automatically.

![Channel look](../visuals/channel-look.png)

## Direction
> **Update:** the channel's home base is now **[Glimmerwick Village](village-and-gameplay.md)**, which sits between these two worlds. This week-1 plan still works as is, and the village guide adds seasons, building tours and a gameplay episode series.

Purple-and-green videos do best for us: **vibrant colour, strong contrast**. So the channel focuses on two worlds that share that look:

| Focus world | Why it fits | Page |
|---|---|---|
| ★ **Moonmoss Hollow** | Neon-jade bioluminescence and violet spores in a near-black forest | [moonmoss](worlds/moonmoss.md) |
| ★ **The Midnight Lantern Market** | Electric-plum night with jade and amber lanterns | [lantern-market](worlds/lantern-market.md) |

They connect in the lore: **the Market appears at the edge of Moonmoss Hollow on full-moon nights**, so characters can cross between the two.
The other six worlds stay in the repo as one-off specials (for example, Frostwake's green aurora fits the palette too).

## Signature look rules
1. **Mostly dark frames.** Deep Night `#12061F` covers most of the frame, so the colours glow against it.
2. **Violet + jade in every shot.** Electric Violet `#8A3FFC` is the main colour, Neon Jade `#1FE08F` the second.
3. **One tiny warm accent.** A little Lantern Amber `#FFB347` (a lantern, a coin) adds contrast. Keep it under 5% of the frame.
4. **Glow comes from things in the scene** (mushrooms, lanterns, eyes, spells), not from a flat-lit sky.
5. Add these words to custom prompts: *"vivid purple and neon green, high contrast, glowing against deep shadows"*.

## Recurring cast
| Character | World | Use them for |
|---|---|---|
| **The Glimmerkin** (mascots) | Moonmoss | Cute, shareable, recurring "they're back" moments |
| **Briar Vex**, the Thornwitch | Moonmoss | Dramatic reveals, spell moments |
| **Wren Thistlewick**, moth courier | Moonmoss | Delivers "letters" (viewer comments) between worlds |
| **The Lamplighter** | Lantern Market | Mysterious lore, "don't follow the Lamplighter" |
| **Jinx Marrow**, charm-seller | Lantern Market | Comment-bait ("which charm would you buy?") |
| **Tock**, the paper fox | Lantern Market | ASMR, satisfying folding loops |

---

## Week 1 schedule
Credits: still = 8 · 5-second video = 60. **Week total ≈ 520 credits** (7 videos: 8 clips + 5 stills).
Tip: run each video preset as an **image first** (8 credits) to check the look, then animate the best still with `--image`.

### Day 1: POV, *"You found the door"* (Moonmoss)
- **Clip:** `python generate.py video --preset moonmoss:video:4` (5 s)
- **On-screen text:** "POV: you found the door in the hollow tree 🌙" → last frame: "Would you go in?"
- **Audio:** music-box lullaby (Moonmoss music prompt) + a creaking door and sparkle SFX on the open.
- **Caption:** *The door only opens on a full moon. Would you step through? #fantasy #aiart #worldbuilding #fantasyart #magic*
- **Credits:** 60

### Day 2: Character reveal, *The Thornwitch*
- **Clips:** `python generate.py image --preset moonmoss:image:4` (8) → animate it: `python generate.py video "slow push-in as glowing green vines curl from her fingertips and violet flowers bloom across her cloak" --image outputs\<the still>.png` (60)
- **On-screen text:** "She guards the hollow." → "Don't pick her flowers."
- **Audio:** low choir hum + rustling vines + one sharp chime as her eyes glow.
- **Caption:** *Meet Briar Vex, the Thornwitch of Moonmoss Hollow 🌿💜 #fantasycharacter #witch #aiart*
- **Credits:** 68

### Day 3: Perfect loop, *Lanterns rising* (Lantern Market)
- **Clip:** `python generate.py video --preset lantern-market:video:4` (5 s)
- **On-screen text:** none (pure satisfying loop), or "ten seconds of peace 🏮"
- **Audio:** soft accordion waltz + market murmur ambience.
- **Caption:** *The Midnight Lantern Market opens for one hour only ✨ #satisfying #aiart #fantasyaesthetic*
- **Edit tip:** loop the clip 2–3× in the editor so it rewatches seamlessly.
- **Credits:** 60

### Day 4: ASMR, *Tock the paper fox*
- **Clip:** `python generate.py video --preset lantern-market:video:6` (5 s)
- **On-screen text:** "the paper fox woke up 🦊"
- **Audio:** crisp paper-folding SFX, very quiet music.
- **Caption:** *Tock folds himself into existence every night at midnight #asmr #origami #aiart #cute*
- **Credits:** 60

### Day 5: Comment bait, *Forest or Market?*
- **Clips:** `moonmoss:video:1` (60) + `lantern-market:video:1` (60), about 4 s each, back to back.
- **On-screen text:** "Choose one to live in forever 👇" → "🌿 Moonmoss Hollow" → "🏮 Lantern Market"
- **Audio:** a beat drop on the cut between the worlds.
- **Caption:** *Which one are you choosing? Comment 🌿 or 🏮 #fantasy #wouldyourather #aiart*
- **Credits:** 120

### Day 6: Lore drop, *The Lamplighter*
- **Clips:** `lantern-market:image:4` still (8) + `python generate.py video --preset lantern-market:video:5` (60) + `moonmoss:video:6` Glimmerkin scattering (60)
- **On-screen text** (one line per clip, music only):
  1. "Every full moon, the Lamplighter walks the Market."
  2. "Every lantern it passes comes alive."
  3. "The Glimmerkin always hide. 👀"
- **Audio:** your song; optional quiet whoosh as lanterns ignite.
- **Caption:** *Part 1 of the Lamplighter lore 🏮 follow for part 2 #lore #fantasystory #aiart*
- **Credits:** 128

### Day 7: Wallpaper drop
- **Stills:** `moonmoss:image:5` (Glimmerkin), `lantern-market:image:5` (Jinx), `moonmoss:image:1`. About 8 each.
- **Format:** a TikTok photo carousel (swipeable photos).
- **On-screen text:** "phone wallpapers from Moonmoss Hollow 💜💚 save your favourite"
- **Caption:** *Free fantasy wallpapers, which one are you using? #wallpaper #phonewallpaper #fantasyart #aiart*
- **Credits:** 24

---

## What to track after week 1
- **Watch time and rewatches** (loops should score highest).
- **Comments**: which characters people mention by name. Make more of those.
- **Saves**: the wallpapers and loops usually get the most.
Then double down: if the Glimmerkin win, give them their own weekly series.
