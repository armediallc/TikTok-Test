# Creative bible

Everything you need to plan the videos before spending any credits.

![All worlds](../visuals/overview.png)

## ★ Current direction
- **Style: [90s dark fantasy game](dream-tour-style.md).** Matte late-90s game graphics, gemstones, fire, water and glowing goo, glowing eyes in the dark. Music only, no talking.
- **Story: [Season 1, The Six Moon Gems](season-1.md).**
- **Money beyond videos: [products and other income](products-and-income.md).**
- **Home base: [Glimmerwick Village](village-and-gameplay.md)** under Starhold Castle: knights, wizards, fairies, goblins, trolls, gem golems, goo creatures and mushroom folk,
  shown in every season and time of day (including sunrise and sunset), with building tours and trips into the Gloamwood.
- **Look:** vibrant violet, cyan and toxic green against deep night (purple and green perform best), plus sunrise/sunset and tie-dye schemes. Season 1 stays in Glimmerwick only; the other worlds are parked for later seasons.
- Plans: **[Season 1 + Episode 1 shot list](season-1.md)** · [style guide](dream-tour-style.md) · [posting schedule](channel-plan.md) · [village, seasons and characters](village-and-gameplay.md)

## Start here
1. **Look at the [moodboards](../visuals/)**: one vertical (9:16) still per world.
2. Season 1 focuses on **Glimmerwick only**. A consistent look grows an audience faster than jumping between styles.
3. Read that world's page below, then try its **ready-to-run prompts** with `generate.py`.

## The worlds
| World | Feel | Page |
|---|---|---|
| ★ Glimmerwick Village | home base: cosy village, seasons, gameplay adventures | [glimmerwick](worlds/glimmerwick.md) |
| Emberfall | dark, epic, ruined volcanic kingdom | [emberfall](worlds/emberfall.md) |
| Moonmoss Hollow | glowing, whimsical fae forest | [moonmoss](worlds/moonmoss.md) |
| The Drowned Archive | calm, eerie, flooded marble library | [drowned-archive](worlds/drowned-archive.md) |
| The Skyward Isles | bright, adventurous floating islands | [skyward-isles](worlds/skyward-isles.md) |
| Saltglass Dunes | meditative sunset desert pilgrimage | [saltglass-dunes](worlds/saltglass-dunes.md) |
| Frostwake Reach | mythic Nordic ice and aurora | [frostwake](worlds/frostwake.md) |
| The Midnight Lantern Market | cosy magical night bazaar | [lantern-market](worlds/lantern-market.md) |
| Inkbrush Spirit Realm | minimal ink-wash spirits | [inkbrush](worlds/inkbrush.md) |

## Guides
- **[Season 1 story (start here)](season-1.md)**
- [Style guide](dream-tour-style.md)
- [Village, seasons and characters guide](village-and-gameplay.md)
- [Channel plan: Season 1 posting schedule](channel-plan.md)
- [Video ideas and series formats](ideas.md)
- [Movement: camera moves and motion words](movement.md)
- [Music and sound](audio.md)
- [Inspiration: books and games, and how to use them safely](inspiration.md)
- [Character roster](characters.md) · [Colour palettes](palettes.md)

## How this folder works
`worlds.json` is the single source of truth. The world pages, palettes, character roster and moodboard images
are all generated from it by `tools/build_bible.mjs`, and `generate.py --preset` reads its prompts.
To change a world, edit the JSON and ask Claude to rebuild, rather than editing the generated `.md` files.
