# Roadmap: from mockups to money

This page covers what still needs editing, the official storyline, how the channel earns, and the steps to turn it into real videos.

![Landscape mockups](visuals/mockups/landscapes-strip.png)

*These are rough 3D mockups that show layout, colour and mood. They are not Runway output.*

---

## 1. Locked creative decisions

| Decision | Final call |
|---|---|
| **Look** | Late-90s video game graphics, like a pre-rendered PC or PS1-era fantasy game. Matte surfaces with **no reflections or shiny gloss**. Chunky low-res textures, dithered colour, flat painted water and faceted **gemstones** everywhere. |
| **Mood** | Mystical, dark and a little scary. Moonlit and blood-moon skies, mist, glowing eyes watching from the dark. |
| **Elements** | Fire, water, glowing goo, potions, crystals and gems. |
| **Palette** | Purples and greens lead, with lava orange and cyan accents and deep black shadows. |
| **Format** | Vertical 9:16, no talking, music only, short on-screen text. |
| **World** | **Glimmerwick only** for Season 1. The other 8 worlds are parked. |
| **Structure** | Characters lead and landscapes connect. Every video opens on a face or eyes in the first second. |

---

## 2. What needs editing or finalizing

### Must do before the first real video
- [x] **Style prompt**: the new `retro-game` style is now the default in `creative/worlds.json` (section 6). "Glossy" is gone.
- [x] **Style switched to match the reference video** (Dec 17): `dream-cgi` (smooth 3D CGI, bumpy textures, bloom) is now the default. New mockups: `visuals/mockups/cgi/` and `visuals/characters/cgi/`.
- [x] **Added the 5 landscapes**: `glimmerwick:image:8–12` and `video:10–14`, plus an eyes close-up (`image:13`, `video:15`) and the lantern (`image:14`, `video:16`). Landscape stills use their mockup as a layout guide automatically. A new `--time blood-moon` option was added too.
- [x] **Replaced the 4 characters that were too close to the reference video**:
  - Old Sol Groovington → **Morrow the Moonmoth** (`meet:12`)
  - Bramblecap → **Cobble**, a gem golem (`meet:13`)
  - Grizzlewart → **Glub**, a goo creature (`meet:14`)
  - King Gobbledrum → **The Thorn Queen** (`meet:15`), kept as the villain

  The two landscape shots that also mirrored it, the galaxy castle and the cyan lightning path, now show Starhold under the blood moon and the Moon-Gem path.
- [x] **Rewrote `creative/dream-tour-style.md`** as the 90s dark fantasy game style guide. **Episode 1 is shot by shot in [`creative/season-1.md`](creative/season-1.md).**
- [x] **Rewrote `creative/channel-plan.md`** as the Season 1 posting schedule (episodes, teasers, wallpapers).
- [ ] **Pick the music source** (section 4).
- [ ] **Choose the channel name and handle**, and check they're free on TikTok, YouTube and Instagram.

### Should do
- [ ] Add the mockup scene builder to `tools/` so new landscapes can be previewed from your own computer.
- [ ] Add an `episode` command to `generate.py` that makes every still for one episode in a single run, and shows the credit cost first with `--dry-run`.
- [ ] Write one-page scripts for Episodes 1–8 in `creative/episodes/`.
- [ ] Make close-up shots for each landscape: eyes in the dark, a bubbling vat, a gem pulled from rock, the moon through branches.

### Later
- [ ] Day, sunset and winter versions of each landscape, for teasers and Season 2.
- [ ] More landscapes: a waterfall of goo, a flooded castle ruin, an underground potion market.

---

## 3. Official storyline: Season 1, "The Six Moon Gems"

**Premise:** The moon over Glimmerwick has turned red. The **Thorn Queen** shattered the Moonstone, and its **six Moon Gems** fell into the darkest corners of the land. **You, the Wanderer**, are never seen and seen only through your own eyes. You carry a lantern with six empty gem slots. Each episode you cross one landscape, meet one guardian and win one gem. Something with glowing eyes follows you the whole way.

**What the viewer sees every episode:**
- the lantern, with an on-screen gem counter (`💎 2/6`)
- the eyes in the dark
- the red moon

| Ep | Title | Landscape | Guardian | Gem | Cliffhanger / comment hook |
|---|---|---|---|---|---|
| 1 | The Red Moon | Village crossroads to Lava Falls | **Morwen Ashgrove** gives you the lantern | — (0/6) | The moon bleeds red, and eyes open in the cliffs. *"Should you follow them?"* |
| 2 | Ruby of the Falls | **Lava Falls** | **Snag & Grub** (bribable goblins) | Ruby | Pay them or sneak past? **Comments decide** Ep 3's opening. |
| 3 | The Bubbling Dark | **Goo-Vat Cellar** | **Nettle** (trickster fairy) hid it in a vat | Emerald | Which vat? Viewers guess the colour. |
| 4 | The Troll's Riddle | **Blood Moon Bridge** | **Old Mossbottom** asks a riddle | Topaz | The riddle is posted, and the answer is revealed in Ep 5. |
| 5 | Breathing Crystals | **Crystal Cave** | **Elowen Brightwing** guides you | Sapphire | The eyes are *in the crystals*. Who is it? |
| 6 | The Glowing River | **Goo River Swamp** | **Elder Cap Morel** and the mushroom folk | Amethyst | A thorn vine grabs the lantern. |
| 7 | The Gate of Starhold | Castle gate and ramparts | **Sir Aldric**, **Dame Rowena**, **Pip** | Rose gem | Pip has been carrying the 6th gem the whole time… |
| 8 | Finale: The Thorn Queen | Starhold throne under the blood moon | **The Thorn Queen** (the eyes were hers) | Moonstone reforged (6/6) | The moon turns silver. A new pair of eyes opens in the sky → **Season 2**. |

**Episode shape (60–75 s, no talking):**
1. **0–2 s, hook:** a face or eyes fill the screen, with one line of hook text, e.g. *"the moon turned red again"*.
2. **2–15 s, recap:** the lantern and gem counter, and where we are.
3. **15–45 s, journey:** 2–3 landscape shots cut every 2–3 s on the beat. Fire, water, goo and gems.
4. **45–60 s, guardian:** the encounter, told through motion and short text only.
5. **60–70 s, payoff:** the gem goes into the lantern, and the counter goes up.
6. **Last 3 s, cliffhanger:** the eyes and a question for the comments, e.g. *"Ep 4 → riddle in comments."* The final frame matches the first so the video loops.

**Teasers (10–20 s):** cut 2–3 per episode from the same clips: the hook alone, one landscape with eerie text, or the gem moment.

---

## 4. How this makes money

> TikTok's program rules change often, and none of these figures were checked online. Confirm them in **TikTok Studio**, and treat every number here as a rough estimate.

**The key rule:** TikTok's **Creator Rewards Program pays only for videos over 1 minute**. That's why episodes are 60–75 s. It also requires roughly:
- 10k followers
- 100k views in the last 30 days
- age 18+
- an eligible country
- original content

Teasers under a minute earn $0 from it. Their job is to grow followers.

| Stage | When | Income | What to do |
|---|---|---|---|
| **A. Build** | Weeks 1–8, 0 to ~5k followers | Off-platform sales | Post Episodes 1–8 and their teasers. Cross-post to YouTube Shorts and Instagram Reels. Sell a **wallpaper and loop pack** ($3–5) on Gumroad, Ko-fi or Etsy, linked in bio. |
| **B. Qualify** | ~10k followers | Creator Rewards on 60 s+ episodes, brand deals | Apply for Creator Rewards. Pitch AI-art tools, indie games and fantasy brands through TikTok One / Creator Marketplace. |
| **C. Grow** | Season 2+ | Subscriptions, Patreon, prints | Subscriber-only lore, early episodes, 4K loops, posters of the best frames. Long "ambient world" videos on YouTube. |

**Beyond videos:** prints, wallpapers, stickers, coloring and children's books, an oracle deck, Spotify Canvas loops for musicians and more are planned in **[creative/products-and-income.md](creative/products-and-income.md)**.

**Must-dos for earning:**
- Turn on TikTok's **AI-generated content label** for every post.
- **Use music you have the rights to:**
  - your own tracks
  - properly licensed tracks
  - TikTok's Commercial Music Library
  - AI music from a plan that includes commercial rights

  Popular songs can get videos muted and block brand deals.
- Keep it original: our own characters, story and shot order, never a copy of another creator's video.

**Rough cost** (Runway API at an assumed ~$0.01 per credit; check your real price in the Runway billing page):
- One 60–75 s episode is about 14 clips. With retries that's roughly 1,600–2,000 credits, about **$16–20**.
- Season 1 (8 episodes) costs about **$130–160**.
- Teasers reuse episode clips, so they cost almost nothing extra.
- To keep costs down: make stills first (cheap), use 5 s clips, and reuse the establishing shots.

---

## 5. Turning it into an actual video

### One-time setup (Windows)
1. Install **Python** and **Git**, or GitHub Desktop.
2. Clone `armediallc/TikTok-Test`, then run `pip install -r requirements.txt` in the folder.
3. In **dev.runway.com**, open your project, create an **API key**, and put it in a `.env` file as `RUNWAYML_API_SECRET=...`. Never paste the key into chat.
4. **Add credits** to the Runway project. Both projects show 0 right now.
5. Install **CapCut** (desktop or phone) for editing.

### For each episode
1. **Script:** list 12–15 shots from the episode table (hook, journey, guardian, payoff, cliffhanger).
2. **Preview cost:** run any command with `--dry-run` first.
3. **Stills:** generate each shot as an image, with the matching mockup as a layout reference:
   `python generate.py image --preset glimmerwick:image:N --ref visuals/mockups/01-lava-falls.png`
   Pick the best of 2–3 tries.
4. **Clips:** animate each chosen still for 5 s:
   `python generate.py video --image outputs/<still>.png --duration 5`
5. **Edit in CapCut:**
   - 1080×1920, 30 fps
   - cut on the beat every 2–3 s
   - add the song and the one-line hook text in the top third
   - add the gem counter
   - keep text and faces out of the bottom 17% and the right edge
6. **Export:** an episode (60–75 s) plus 2–3 teasers (10–20 s).
7. **Post:**
   - AI label on
   - caption with a question and 3–5 hashtags (`#90scgi #dreamcore #fantasyart #aiart`)
   - pin the episode playlist

### Posting rhythm
- **2 episodes a week:** Tuesday and Friday.
- **3–4 teasers a week**, on the days in between.
- Same series name, same lantern, same counter, same eyes, every time.

---

## 6. New style prompt (to put in `worlds.json`)

> late-1990s video game graphics, pre-rendered PC/PS1-era fantasy game, matte surfaces, no reflections, no shiny gloss, chunky low-res textures, dithered colours, flat painted water, faceted glowing gemstones, jagged gnarled shapes, dark moonlit mystical mood, eerie glowing eyes in the dark, neon violet, toxic green, lava orange, cyan glow, deep black shadows

---

## 7. Timeline

| Week | Goal |
|---|---|
| **0 (now)** | Lock the decisions above. Finish the "Must do" edits. Choose the music and channel name. |
| **1** | Setup on Windows. Add Runway credits. Make Episode 1 stills and approve the look on real Runway output. |
| **2** | Finish Episode 1 and 3 teasers. Post. Start the wallpaper pack. |
| **3–6** | Episodes 2–8 at 2 a week, plus teasers. Read the comments and let them steer the choices. |
| **7–8** | Review: which hooks and landscapes got the most watch time? Plan Season 2. Apply for programs as thresholds are hit. |

## Open questions for you
1. Channel name and handle?
2. Music: your own, licensed, or AI-made with commercial rights?
3. Budget per month for Runway credits?

*Decided: the Thorn Queen stays as the Season 1 villain.*
