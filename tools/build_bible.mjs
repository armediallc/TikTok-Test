// Renders creative/worlds.json into moodboard stills (visuals/) and markdown pages (creative/worlds/).
// Run from the repo root:  node tools/build_bible.mjs   (needs Node 18+ and `npm i playwright`)
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const data = JSON.parse(readFileSync('creative/worlds.json', 'utf8'));
const worlds = data.worlds.map((w, i, all) => ({ ...w, index: i + 1, total: all.length }));
mkdirSync('visuals', { recursive: true });
mkdirSync('creative/worlds', { recursive: true });

// ---------- markdown ----------
const list = (xs) => xs.map((x) => `- ${x}`).join('\n');
for (const w of worlds) {
  const md = `# ${w.name}

![${w.name} moodboard](../../visuals/${w.id}.png)

> ${w.logline}

**Mood:** ${w.mood.join(' · ')}

## Colour palette
| Name | Hex |
|---|---|
${w.palette.map((p) => `| ${p.name} | \`${p.hex}\` |`).join('\n')}

## Inspiration (mood only: never copy characters, logos or names)
**Books:** ${w.inspiration.books.join('; ')}
**Games:** ${w.inspiration.games.join('; ')}
**What to borrow:** ${w.inspiration.borrow}

## Settings
${list(w.settings)}

## Characters
${w.characters.map((c) => `### ${c.name}: ${c.role}
${c.look}
- **Signature motion:** ${c.motion}
- **Prompt description:** \`${c.prompt}\``).join('\n\n')}

${w.anchor ? `## Location anchor (keeps the place consistent)
Every Glimmerwick prompt reuses this exact description. Presets insert it wherever \`{anchor}\` appears:
> ${w.anchor}

` : ''}${w.landmarks ? `## Landmarks
${w.landmarks.map((l) => `- **${l.name}:** ${l.about}`).join('\n')}

![Map](../../visuals/glimmerwick-map.png)

` : ''}${w.interiors ? `## Interiors (building tours)
| Building | What's inside | Prompt |
|---|---|---|
${w.interiors.map((r) => `| ${r.name} | ${r.inside} | \`${r.prompt}\` |`).join('\n')}

` : ''}${w.gloamwood ? `## Beyond the Wardgate: the Gloamwood
${w.gloamwood.about}

**Zones:** ${w.gloamwood.zones.join(' → ')}

` : ''}${w.encounters ? `## Characters you run into
Each one has a still (\`portrait\`) and a video where they react to the viewer (\`meet\`). No dialogue: they act it out.
![Encounters](../../visuals/encounters.png)

| # | Character | Kind | Where | What happens | Commands |
|---|---|---|---|---|---|
${w.encounters.map((e, i) => `| ${i + 1} | **${e.name}** | ${e.kind} (${e.attitude}) | ${e.where} | ${e.interaction} | \`--preset ${w.id}:portrait:${i + 1}\` · \`--preset ${w.id}:meet:${i + 1}\` |`).join('\n')}

` : ''}${w.creatures ? `## Bestiary
${w.creatures.map((c) => `### ${c.name} (${c.type})
${c.look}
- **Behaviour:** ${c.behaviour}
- **Prompt description:** \`${c.prompt}\``).join('\n\n')}

` : ''}## Movement
**Camera:**
${list(w.motion.camera)}

**In the scene:**
${list(w.motion.subject)}

## Music
Videos are music-only (no voice-over). Cut every 2–3 seconds on the beat.
- **Music mood / prompt** (Eleven Music, or pick a matching song in TikTok): ${w.audio.music}
- **Optional sound accents** (SFX 2.1): ${w.audio.sfx.join('; ')}

## Ready-to-run prompts
Image (run with \`python generate.py image --preset ${w.id}:image:1\`):
${w.prompts.image.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Video (run with \`python generate.py video --preset ${w.id}:video:1\`):
${w.prompts.video.map((p, i) => `${i + 1}. ${p}`).join('\n')}
`;
  writeFileSync(`creative/worlds/${w.id}.md`, md);
}

const chars = worlds.flatMap((w) => w.characters.map((c) => `| ${c.name} | ${c.role} | [${w.name}](worlds/${w.id}.md) | ${c.look} |`));
writeFileSync('creative/characters.md', `# Character roster

Every character is original. Use each one's prompt description word-for-word every time, so they look the same from clip to clip.
For the closest match, generate one strong portrait first, then reuse it as a reference image.

| Name | Role | World | Look |
|---|---|---|---|
${chars.join('\n')}
`);

writeFileSync('creative/palettes.md', `# Colour palettes

![All palettes](../visuals/palettes.png)

${worlds.map((w) => `**${w.name}:** ${w.palette.map((p) => `${p.name} \`${p.hex}\``).join(' · ')}`).join('\n\n')}
`);

// ---------- images ----------
const beasts = worlds.flatMap((w) => (w.creatures || []).map((c) => `| ${c.name} | ${c.type} | [${w.name}](worlds/${w.id}.md) | ${c.look} |`));
if (beasts.length) writeFileSync('creative/characters.md', readFileSync('creative/characters.md', 'utf8') + `
## Bestiary (enemies)
| Name | Type | World | Look |
|---|---|---|---|
${beasts.join('\n')}
`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(resolve('tools/render_cards.html')).href);
for (const w of worlds) {
  await page.evaluate((world) => window.render(world), w);
  await page.locator('#card').screenshot({ path: `visuals/${w.id}.png` });
  console.log(`visuals/${w.id}.png`);
}

// channel signature card (the look shared by the focus worlds)
if (data.channel_palette) {
  const cp = data.channel_palette;
  await page.evaluate((world) => window.render(world), {
    id: 'channel-look', kicker: 'Channel signature look', name: 'Violet & Neon Jade',
    logline: 'Vibrant purple and green glowing against deep night. Keep most of the frame dark so the colours pop.',
    palette: cp, mood: ['vibrant', 'high contrast', 'glowing', 'magical', 'night'],
    characters: [{ name: 'Focus worlds', role: data.focus.map((id) => worlds.find((w) => w.id === id).name).join(' + ') }],
    scene: { sky: ['#05020d', '#12061F', '#2a0f55', '#8A3FFC'], layers: 'trees', layerColors: ['#2b1350', '#1d0c3a', '#140828', '#0b0418'],
      particles: 'fireflies', particleColor: '#1FE08F', accentColor: '#8A3FFC', celestial: 'moon', celestialColor: '#E8F3FF', panel: '#12061F' },
  });
  await page.locator('#card').screenshot({ path: 'visuals/channel-look.png' });
  console.log('visuals/channel-look.png');
}

// Glimmerwick: the same village across seasons and times of day
const tmp = mkdtempSync(join(tmpdir(), 'glimmer-'));
const shoot = async (season, time) => {
  await page.evaluate(([se, ti]) => window.renderScene(se, ti), [season, time]);
  const f = join(tmp, `${season}-${time}.png`);
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 1080, height: 1400 } });
  return f;
};
const grid = async (cells, cols, title, out) => {
  const html = `<body style="margin:0;background:#0b0418;color:#fff;font-family:Georgia,serif;padding:30px">
    <h1 style="font-size:44px;margin:0 0 6px">${title}</h1><p style="font:22px Helvetica,Arial;opacity:.75;margin:0 0 24px">Same village, same layout: only the season and light change. Use one as a reference image (--ref) to keep every variation consistent.</p>
    <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:18px">${cells.map((c) => `<figure style="margin:0"><img src="${pathToFileURL(c.file).href}" style="width:100%;border-radius:14px;display:block"><figcaption style="font:600 24px Helvetica,Arial;margin-top:8px">${c.label}</figcaption></figure>`).join('')}</div></body>`;
  const f = join(tmp, 'grid.html'); writeFileSync(f, html);
  await page.setViewportSize({ width: cols * 440, height: 1000 }); await page.goto(pathToFileURL(f).href);
  await page.screenshot({ path: out, fullPage: true });
  await page.setViewportSize({ width: 1080, height: 1920 }); await page.goto(pathToFileURL(resolve('tools/render_cards.html')).href);
};
const seasonsCells = [];
for (const season of ['spring', 'summer', 'autumn', 'winter']) for (const time of ['day', 'night']) seasonsCells.push({ file: await shoot(season, time), label: `${season[0].toUpperCase() + season.slice(1)} · ${time}` });
const timesCells = [];
for (const time of ['sunrise', 'dawn', 'day', 'golden-hour', 'sunset', 'dusk', 'night', 'full-moon']) timesCells.push({ file: await shoot('summer', time), label: time.replace('-', ' ') });
await grid(seasonsCells, 4, 'Glimmerwick through the seasons', 'visuals/glimmerwick-seasons.png');
await grid(timesCells, 4, 'Glimmerwick from sunrise to full moon', 'visuals/glimmerwick-times.png');
console.log('visuals/glimmerwick-seasons.png, visuals/glimmerwick-times.png');

// Game map + HUD overlays (transparent PNGs to drop into CapCut)
const game = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await game.goto(pathToFileURL(resolve('tools/render_game.html')).href);
await game.evaluate(() => window.renderMap());
await game.locator('#stage').screenshot({ path: 'visuals/glimmerwick-map.png' });
mkdirSync('visuals/hud', { recursive: true });
const hudNames = await game.evaluate(() => window.hudNames);
for (const n of hudNames) {
  await game.evaluate((x) => window.renderHud(x), n);
  await game.locator('#stage').screenshot({ path: `visuals/hud/${n}.png`, omitBackground: true });
}
// preview: HUD over a night village frame
const bg = await shoot('autumn', 'dusk');
const prev = join(tmp, 'hud.html');
writeFileSync(prev, `<body style="margin:0;background:#000;display:flex;gap:20px;padding:20px">${['hud-explore', 'prompt-enter', 'enemy-goblin', 'boss-bar'].map((n) => `<div style="position:relative;width:540px;height:960px;background:url(${pathToFileURL(bg).href}) center/cover no-repeat,#0b0418;border-radius:14px;overflow:hidden"><img src="${pathToFileURL(resolve(`visuals/hud/${n}.png`)).href}" style="position:absolute;inset:0;width:540px"></div>`).join('')}</body>`);
await game.setViewportSize({ width: 2260, height: 1000 }); await game.goto(pathToFileURL(prev).href);
await game.screenshot({ path: 'visuals/hud-preview.png', fullPage: true });
console.log(`visuals/glimmerwick-map.png, ${hudNames.length} HUD overlays`);

// Encounter roster sheet
const ICON = {
  knight: '<path d="M30 70 V40 Q50 10 70 40 V70 Z" fill="#c9d2ff"/><rect x="34" y="44" width="32" height="6" fill="#12061F"/><path d="M50 12 q14 -10 22 4" stroke="#1FE08F" stroke-width="6" fill="none"/>',
  squire: '<path d="M32 72 V46 Q50 22 68 46 V72 Z" fill="#b0b8d8"/><rect x="36" y="50" width="28" height="5" fill="#12061F"/><rect x="46" y="74" width="8" height="18" fill="#a0703a"/>',
  wizard: '<path d="M20 78 L50 8 L80 78 Z" fill="#5A2BD8"/><ellipse cx="50" cy="78" rx="36" ry="8" fill="#5A2BD8"/><path d="M50 34 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#FFD166"/>',
  fairy: '<ellipse cx="32" cy="42" rx="20" ry="28" fill="#33E6FF" opacity=".75"/><ellipse cx="68" cy="42" rx="20" ry="28" fill="#FF9AE0" opacity=".75"/><circle cx="50" cy="38" r="9" fill="#ffe0c0"/><path d="M42 48 L58 48 L54 78 L46 78 Z" fill="#8CFF3D"/>',
  goblin: '<path d="M10 40 L34 46 L30 56 Z M90 40 L66 46 L70 56 Z" fill="#39b54a"/><circle cx="50" cy="52" r="26" fill="#39b54a"/><circle cx="40" cy="46" r="7" fill="#FF8C1A"/><circle cx="60" cy="46" r="7" fill="#FF8C1A"/><path d="M36 62 h28 l-4 6 -4 -5 -4 5 -4 -5 -4 5 -4 -5z" fill="#fff"/>',
  'goblin king': '<path d="M30 30 L36 8 L44 26 L50 4 L56 26 L64 8 L70 30 Z" fill="#E8C14A"/><circle cx="50" cy="58" r="28" fill="#2f5bd8"/><circle cx="39" cy="52" r="7" fill="#FFE14D"/><circle cx="61" cy="52" r="7" fill="#FFE14D"/><path d="M34 68 h32 l-5 9 -5 -7 -6 7 -5 -7 -6 7z" fill="#fff"/>',
  troll: '<circle cx="50" cy="54" r="32" fill="#6a7a6a"/><circle cx="40" cy="48" r="4" fill="#FFE14D"/><circle cx="60" cy="48" r="4" fill="#FFE14D"/><path d="M36 70 l4 -12 4 12 Z M56 70 l4 -12 4 12 Z" fill="#fff"/><circle cx="34" cy="24" r="8" fill="#FF2E9A"/><circle cx="64" cy="22" r="6" fill="#1FE08F"/>',
  'mushroom folk': '<path d="M12 50 Q50 0 88 50 Z" fill="#8A2BE2"/><circle cx="34" cy="36" r="5" fill="#fff"/><circle cx="58" cy="28" r="6" fill="#fff"/><rect x="38" y="50" width="24" height="32" rx="8" fill="#f2e6d0"/>',
  'mushroom spirit': '<path d="M8 52 Q50 -6 92 52 Z" fill="url(#td)"/><rect x="36" y="52" width="28" height="32" rx="9" fill="#f2e6d0"/><path d="M42 64 q8 6 16 0" stroke="#5a3a2a" stroke-width="3" fill="none"/>',
  'sun spirit': '<g fill="#FF8C1A">' + Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 50 50)" d="M44 14 L50 0 L56 14 Z"/>`).join('') + '</g><circle cx="50" cy="50" r="30" fill="#FFD166"/><path d="M38 46 h8 M54 46 h8" stroke="#5a2a0a" stroke-width="4"/><path d="M36 62 q14 -8 28 0" stroke="#5a2a0a" stroke-width="4" fill="none"/>',
  gnome: '<path d="M30 52 L50 4 L70 52 Z" fill="#2f5bd8"/><circle cx="50" cy="58" r="12" fill="#ffc0a0"/><path d="M34 62 Q50 100 66 62 Z" fill="#fff"/>',
  'knight-wizard': '<path d="M30 74 V42 Q50 12 70 42 V74 Z" fill="#1a1a3a"/><rect x="34" y="46" width="32" height="5" fill="#33E6FF"/><path d="M78 6 L84 30 L72 30 Z" fill="#33E6FF"/><circle cx="20" cy="18" r="3" fill="#fff"/><circle cx="84" cy="62" r="3" fill="#fff"/>',
  'moth spirit': '<path d="M50 50 Q14 4 6 34 Q8 62 50 54 Z M50 50 Q86 4 94 34 Q92 62 50 54 Z" fill="#7a4ad8"/><path d="M50 54 Q22 60 20 84 Q40 86 50 58 Z M50 54 Q78 60 80 84 Q60 86 50 58 Z" fill="#5A2BD8"/><circle cx="28" cy="32" r="7" fill="#FFE14D"/><circle cx="72" cy="32" r="7" fill="#FFE14D"/><circle cx="28" cy="32" r="3" fill="#12061F"/><circle cx="72" cy="32" r="3" fill="#12061F"/><rect x="47" y="36" width="6" height="40" rx="3" fill="#c9d2ff"/><path d="M48 38 Q40 20 34 16 M52 38 Q60 20 66 16" stroke="#c9d2ff" stroke-width="2" fill="none"/>',
  'gem golem': '<path d="M22 86 L18 52 L34 30 L66 30 L82 52 L78 86 Z" fill="#5a5a6a"/><path d="M34 30 L42 18 L58 18 L66 30 Z" fill="#6a6a7a"/><path d="M42 46 L50 38 L58 46 L50 58 Z" fill="#2a8aff"/><circle cx="50" cy="47" r="3" fill="#fff"/><path d="M24 70 L30 64 L34 72 Z" fill="#ff1a4a"/><path d="M66 74 L72 66 L76 76 Z" fill="#2aff6a"/><path d="M60 62 L64 56 L68 62 Z" fill="#a040ff"/>',
  'goo creature': '<path d="M14 88 Q10 50 30 34 Q50 14 70 34 Q90 50 86 88 Q76 80 68 90 Q58 80 50 90 Q40 80 32 90 Q24 80 14 88 Z" fill="#39FF14" opacity=".85"/><path d="M38 34 L34 12 M62 34 L66 12" stroke="#39FF14" stroke-width="5"/><circle cx="34" cy="10" r="7" fill="#fff"/><circle cx="66" cy="10" r="7" fill="#fff"/><circle cx="34" cy="10" r="3" fill="#12061F"/><circle cx="66" cy="10" r="3" fill="#12061F"/><path d="M44 58 L50 50 L56 58 L50 66 Z" fill="#1FE08F" stroke="#0a5a2a"/><circle cx="66" cy="64" r="4" fill="#a040ff"/>',
  'corrupted fae queen': '<path d="M26 30 L32 8 L38 24 L44 2 L50 22 L56 2 L62 24 L68 8 L74 30 Z" fill="#1a0a1a" stroke="#8A2BE2" stroke-width="1.5"/><path d="M50 30 Q8 20 6 60 Q28 52 50 50 Z M50 30 Q92 20 94 60 Q72 52 50 50 Z" fill="#8A2BE2" opacity=".55"/><ellipse cx="50" cy="46" rx="16" ry="20" fill="#e8dcef"/><path d="M40 44 L47 42 M53 42 L60 44" stroke="#ff1a1a" stroke-width="4"/><path d="M34 66 Q50 60 66 66 L74 96 L26 96 Z" fill="#3a0a2a"/>',
  wizardess: '',
};
const kindIcon = (k) => ICON[k] || ICON.wizard;
const encWorld = worlds.find((w) => w.encounters);
if (encWorld) {
  const cards = encWorld.encounters.map((e, i) => `<div class="card"><div class="badge">${i + 1}</div>
    <svg viewBox="0 0 100 100" width="150" height="150"><defs><linearGradient id="td" x1="0" x2="1"><stop offset="0" stop-color="#FF2E9A"/><stop offset=".3" stop-color="#FF8C1A"/><stop offset=".55" stop-color="#FFE14D"/><stop offset=".8" stop-color="#2EE6D6"/><stop offset="1" stop-color="#8A2BE2"/></linearGradient></defs>${kindIcon(e.kind)}</svg>
    <div class="nm">${e.name}</div><div class="kd">${e.kind} · ${e.attitude}</div><div class="wh">📍 ${e.where}</div><div class="ac">${e.interaction}</div>
    <div class="cmd">meet:${i + 1}</div></div>`).join('');
  const f = join(tmp, 'enc.html');
  writeFileSync(f, `<body style="margin:0;padding:34px;background:radial-gradient(circle at 30% 10%,#3a1680,#080B1C 60%);color:#fff;font-family:Helvetica,Arial,sans-serif">
  <style>.g{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.card{position:relative;padding:22px 20px 18px;border-radius:22px;background:linear-gradient(160deg,rgba(90,43,216,.55),rgba(8,11,28,.85));border:2px solid rgba(51,230,255,.45);box-shadow:0 0 26px rgba(138,43,226,.45);text-align:center}
  .card svg{filter:drop-shadow(0 0 14px rgba(255,46,154,.55))}.badge{position:absolute;left:14px;top:12px;font-weight:800;color:#080B1C;background:#39FF14;border-radius:50%;width:34px;height:34px;line-height:34px}
  .nm{font:700 27px Georgia,serif;margin-top:8px}.kd{color:#33E6FF;font-size:17px;letter-spacing:.08em;text-transform:uppercase;margin:6px 0}.wh{font-size:17px;opacity:.85}.ac{font-size:17px;line-height:1.35;margin-top:10px;opacity:.95}
  .cmd{display:inline-block;margin-top:12px;font:15px Menlo,Consolas,monospace;padding:4px 10px;border-radius:8px;background:rgba(255,255,255,.12)}</style>
  <h1 style="font:700 50px Georgia,serif;margin:0 0 6px">Who you meet in Glimmerwick</h1>
  <p style="font-size:22px;opacity:.8;margin:0 0 26px">Make a still with <b>--preset glimmerwick:portrait:N</b> and the reaction video with <b>--preset glimmerwick:meet:N</b>. No dialogue: they act it out to the music.</p>
  <div class="g">${cards}</div></body>`);
  await page.setViewportSize({ width: 1800, height: 1000 }); await page.goto(pathToFileURL(f).href);
  await page.screenshot({ path: 'visuals/encounters.png', fullPage: true });
  await page.setViewportSize({ width: 1080, height: 1920 }); await page.goto(pathToFileURL(resolve('tools/render_cards.html')).href);
  console.log('visuals/encounters.png');
}

// Colour schemes sheet (with the village shown in each)
if (data.color_schemes) {
  const timeFor = { 'dream-cgi': 'full-moon', 'tie-dye': 'sunset', sunset: 'sunset', sunrise: 'sunrise', 'night-glow': 'night' };
  const cols = [];
  for (const [id, sc] of Object.entries(data.color_schemes)) cols.push({ id, sc, file: await shoot('summer', timeFor[id] || 'day') });
  const f = join(tmp, 'schemes.html');
  writeFileSync(f, `<body style="margin:0;padding:30px;background:#080B1C;color:#fff;font-family:Helvetica,Arial,sans-serif"><h1 style="font:700 46px Georgia,serif;margin:0 0 22px">Colour schemes</h1>
  <div style="display:grid;grid-template-columns:repeat(${cols.length},1fr);gap:20px">${cols.map((c) => `<div><img src="${pathToFileURL(c.file).href}" style="width:100%;border-radius:14px;display:block">
  <div style="font:700 26px Georgia,serif;margin:12px 0 4px">${c.sc.label}</div><div style="font-size:16px;opacity:.75;margin-bottom:10px">${c.sc.use}</div>
  ${c.sc.colors.map((x) => `<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><span style="width:44px;height:30px;border-radius:7px;background:${x.hex};border:1px solid rgba(255,255,255,.3)"></span><span style="font-size:16px">${x.name} <span style="opacity:.6;font-family:Menlo,Consolas,monospace">${x.hex}</span></span></div>`).join('')}</div>`).join('')}</div></body>`);
  await page.setViewportSize({ width: 2000, height: 1000 }); await page.goto(pathToFileURL(f).href);
  await page.screenshot({ path: 'visuals/color-schemes.png', fullPage: true });
  await page.setViewportSize({ width: 1080, height: 1920 }); await page.goto(pathToFileURL(resolve('tools/render_cards.html')).href);
  console.log('visuals/color-schemes.png');
}

// contact sheet + palette sheet
const thumbs = worlds.map((w) => `<img src="${pathToFileURL(resolve(`visuals/${w.id}.png`)).href}">`).join('');
await page.setViewportSize({ width: worlds.length % 4 === 0 ? 2160 : 1640, height: 1960 });
await page.setContent(`<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(${worlds.length % 4 === 0 ? 4 : 3},1fr);gap:20px;padding:20px;box-sizing:border-box">
  <style>img{width:100%;border-radius:16px;display:block}</style>${thumbs}</body>`);
await page.waitForLoadState('load');
await page.screenshot({ path: 'visuals/overview.png', fullPage: true });

const focusRow = data.channel_palette ? `<div class="row"><div class="name">★ Channel look</div>${data.channel_palette.map((p) => `<div class="c" style="background:${p.hex}"><span>${p.name}<br>${p.hex}</span></div>`).join('')}</div><hr style="border:0;border-top:1px solid #333;margin:22px 0">` : '';
const rows = focusRow + worlds.map((w) => `<div class="row"><div class="name">${(data.focus || []).includes(w.id) ? '★ ' : ''}${w.name}</div>${w.palette.map((p) => `<div class="c" style="background:${p.hex}"><span>${p.name}<br>${p.hex}</span></div>`).join('')}</div>`).join('');
await page.setViewportSize({ width: 1600, height: 900 });
await page.setContent(`<body style="margin:0;background:#141414;color:#eee;font-family:Helvetica,Arial,sans-serif;padding:40px">
  <style>.row{display:flex;align-items:stretch;gap:10px;margin-bottom:14px}.name{width:300px;font:700 24px Georgia,serif;display:flex;align-items:center}
  .c{flex:1;height:110px;border-radius:12px;position:relative}.c span{position:absolute;left:10px;bottom:8px;font-size:14px;line-height:1.25;padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.55);color:#fff}</style>
  <h1 style="font:700 40px Georgia,serif;margin:0 0 28px">World palettes</h1>${rows}</body>`);
await page.screenshot({ path: 'visuals/palettes.png', fullPage: true });
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log('done');
