// Usage: npm run build && npm run screenshots   (needs a local Chrome; set CHROME_PATH if not auto-detected)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { serve } from './serve.mjs';
import { chromePath } from './chrome-path.mjs';

mkdirSync('docs/screenshots', { recursive: true });
const { server, url } = await serve();
const browser = await chromium.launch({ executablePath: chromePath() });
const shots = [
  ['home-light', '/', 'light', 1280, 900, false],
  ['home-dark', '/', 'dark', 1280, 900, false],
  ['publications', '/publications/', 'light', 1280, 1000, false],
  ['publications-filtered', '/publications/?tags=salt-marsh', 'dark', 1280, 800, false],
  ['post', '/blog/why-small-models/', 'light', 1280, 1000, false],
  ['home-mobile', '/', 'light', 390, 844, false],
];
for (const [name, path, scheme, width, height, full] of shots) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(url + path, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `docs/screenshots/${name}.png`, fullPage: full });
  await ctx.close();
  console.log('wrote', name);
}
await browser.close();
server.close();
