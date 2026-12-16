# Audio guide

Sound is half of a TikTok. Each world page has a ready-made **music prompt**, **sound effects** and a **narrator voice**.
Runway's API can generate all three, so you don't need outside tools.

| Need | Runway endpoint / model | Use it for |
|---|---|---|
| Background music | `text_to_music` · Eleven Music v2.5 | Each world's theme (prompt is on its page) |
| Sound effects | `sound_effect` · SFX 2.1 | Embers, wind, footsteps, bells |
| Sound matched to a clip | `video_to_audio` · SFX 2.1 | Upload a finished video, get matching sound |
| Narration | `text_to_speech` · Eleven v4 | Lore drops, "A day in the life" |
| Voice changes | `speech_to_speech` | Turn your own voice into a character voice |

## Layering recipe (for one 10–20 s video)
1. **Bed:** a music track at low volume.
2. **Ambience:** one continuous sound (wind, crowd, forest).
3. **Accents:** 1–3 sharp effects on key moments (bell toll, cork pop, ice crack).
4. **Voice (optional):** a short narration line over the top.

## World sound identities (at a glance)
| World | Instruments | Signature sound |
|---|---|---|
| Emberfall | choir, cello drones, war drums | tolling bell in a ruined hall |
| Moonmoss Hollow | celesta, harp, music box | soft wing flutters, sparkles |
| The Drowned Archive | ambient piano, choir pads | water drips echoing |
| The Skyward Isles | flute, strings, light percussion | wind gusts, whale song |
| Saltglass Dunes | oud, duduk, frame drum | hissing sand, glyph hum |
| Frostwake Reach | throat singing, tagelharpa, drums | glacier groaning and cracking |
| Midnight Lantern Market | accordion waltz, glockenspiel | cork pop, market murmur |
| Inkbrush Spirit Realm | shakuhachi, koto, taiko | brush on paper |

## TikTok notes
- Trending sounds can only be added **inside the TikTok app**, and business accounts are limited to the Commercial Music Library.
- Music you generate with Runway avoids copyright strikes; check Runway's terms for commercial use.
- Keep voice-over short (one or two sentences) and add on-screen captions, because many people watch muted.
