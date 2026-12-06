// Usage: npm run build && npm run lighthouse
// Audits a few key pages (mobile emulation, Lighthouse defaults) and fails if any category < 95.
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { serve } from './serve.mjs';
import { chromePath } from './chrome-path.mjs';

const pages = ['/', '/publications/', '/blog/why-small-models/', '/about/'];
const { server, url } = await serve();
const chrome = await launch({ chromePath: chromePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
let failed = false;
for (const p of pages) {
  const { lhr } = await lighthouse(url + p, { port: chrome.port, output: 'json', logLevel: 'error' });
  const scores = Object.fromEntries(Object.values(lhr.categories).map((c) => [c.id, Math.round(c.score * 100)]));
  if (Object.values(scores).some((s) => s < 95)) failed = true;
  console.log(p.padEnd(26), JSON.stringify(scores));
}
await chrome.kill();
server.close();
process.exit(failed ? 1 : 0);
