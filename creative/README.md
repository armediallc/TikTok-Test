# Creative bible

Everything you need to plan the videos before spending any credits.

![All eight worlds](../visuals/overview.png)

## ★ Current direction
Purple and green perform best, so the channel focuses on **Moonmoss Hollow** and **The Midnight Lantern Market**.
See the **[channel plan and week-1 scripts](channel-plan.md)**.

## Start here
1. **Look at the [moodboards](../visuals/)**: one vertical (9:16) still per world.
2. **Pick 1–2 worlds** to focus the channel on. A consistent look grows an audience faster than jumping between styles.
3. Read that world's page below, then try its **ready-to-run prompts** with `generate.py`.

## The eight worlds
| World | Feel | Page |
|---|---|---|
| Emberfall | dark, epic, ruined volcanic kingdom | [emberfall](worlds/emberfall.md) |
| ★ Moonmoss Hollow | glowing, whimsical fae forest | [moonmoss](worlds/moonmoss.md) |
| The Drowned Archive | calm, eerie, flooded marble library | [drowned-archive](worlds/drowned-archive.md) |
| The Skyward Isles | bright, adventurous floating islands | [skyward-isles](worlds/skyward-isles.md) |
| Saltglass Dunes | meditative sunset desert pilgrimage | [saltglass-dunes](worlds/saltglass-dunes.md) |
| Frostwake Reach | mythic Nordic ice and aurora | [frostwake](worlds/frostwake.md) |
| ★ The Midnight Lantern Market | cosy magical night bazaar | [lantern-market](worlds/lantern-market.md) |
| Inkbrush Spirit Realm | minimal ink-wash spirits | [inkbrush](worlds/inkbrush.md) |

## Guides
- **[Channel plan + week-1 scripts](channel-plan.md)**
- [Video ideas and series formats](ideas.md)
- [Movement: camera moves and motion words](movement.md)
- [Audio: music, sound effects, voice](audio.md)
- [Inspiration: books and games, and how to use them safely](inspiration.md)
- [Character roster](characters.md) · [Colour palettes](palettes.md)

## How this folder works
`worlds.json` is the single source of truth. The world pages, palettes, character roster and moodboard images
are all generated from it by `tools/build_bible.mjs`, and `generate.py --preset` reads its prompts.
To change a world, edit the JSON and ask Claude to rebuild, rather than editing the generated `.md` files.
