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

## Audio
- **Music prompt** (Eleven Music): ${w.audio.music}
- **Sound effects** (SFX 2.1): ${w.audio.sfx.join('; ')}
- **Narrator voice:** ${w.audio.voice}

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
for (const time of ['dawn', 'day', 'golden-hour', 'dusk', 'night', 'full-moon']) timesCells.push({ file: await shoot('summer', time), label: time.replace('-', ' ') });
await grid(seasonsCells, 4, 'Glimmerwick through the seasons', 'visuals/glimmerwick-seasons.png');
await grid(timesCells, 6, 'Glimmerwick from dawn to full moon', 'visuals/glimmerwick-times.png');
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
rmSync(tmp, { recursive: true, force: true });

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
console.log('done');
