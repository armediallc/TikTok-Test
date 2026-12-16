// Renders creative/worlds.json into moodboard stills (visuals/) and markdown pages (creative/worlds/).
// Run from the repo root:  node tools/build_bible.mjs   (needs Node 18+ and `npm i playwright`)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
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

## Movement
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

// contact sheet + palette sheet
const thumbs = worlds.map((w) => `<img src="${pathToFileURL(resolve(`visuals/${w.id}.png`)).href}">`).join('');
await page.setViewportSize({ width: 2160, height: 1960 });
await page.setContent(`<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding:20px;box-sizing:border-box">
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
