/* Turns every drawing of scenes.py into me/art/<name>.webp: ink becomes opacity.
   Usage: node tools/art/draw.mjs <folder with playwright> [name ...] */
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, '../../me/art');
const { chromium } = createRequire(resolve(process.argv[2]) + '/')('playwright');
const py = `import sys,json;sys.path.insert(0,${JSON.stringify(here)});sys.dont_write_bytecode=True
import scenes
names=sys.argv[1:] or list(scenes.SCENES)
print(json.dumps({n:scenes.SCENES[n]().svg() for n in names}))`;
const svgs = JSON.parse(execFileSync('python3', ['-c', py, ...process.argv.slice(3)], { maxBuffer: 1 << 28 }));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(), page = await browser.newPage();
for (const [name, svg] of Object.entries(svgs)) {
  const url = await page.evaluate(async ({ svg, scale, calm }) => {
    const img = new Image();
    img.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.width * scale; c.height = img.height * scale;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
    // glaze: soft blotches, so washes look brushed on
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const gw = 64, blot = Array.from({ length: gw * gw }, rnd);
    for (let y = 0, i = 0; y < c.height; y++) for (let x = 0; x < c.width; x++, i += 4) {
      const u = x / 34, v = y / 34, a = u | 0, b = v | 0, fu = u - a, fv = v - b;
      const at = (m, n) => blot[(n % gw) * gw + (m % gw)];
      const soft = (at(a, b) * (1 - fu) + at(a + 1, b) * fu) * (1 - fv) + (at(a, b + 1) * (1 - fu) + at(a + 1, b + 1) * fu) * fv;
      const ink = 1 - p[i] / 255;
      const a1 = calm ? ink * (0.9 + soft * 0.16) : ink * (0.76 + soft * 0.38);
      p[i + 3] = Math.round(Math.min(1, a1) * 20) / 20 * 255; // few levels: much smaller files
      p[i] = p[i + 1] = p[i + 2] = 0;
    }
    g.putImageData(d, 0, 0);
    return c.toDataURL('image/webp', 0.72);
  }, { svg, scale: svg.includes('width="800"') ? 1.1 : 1.25, calm: ['lighthouse', 'sea', 'castaway', 'map-lisbon'].includes(name) });
  const buf = Buffer.from(url.split(',')[1], 'base64');
  writeFileSync(join(out, name + '.webp'), buf);
  console.log(name, Math.round(buf.length / 1024) + ' KB');
}
await browser.close();
