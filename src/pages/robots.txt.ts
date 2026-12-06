import type { APIContext } from 'astro';
import { href } from '../lib/url';

export function GET({ site }: APIContext) {
  const map = new URL(href('/sitemap-index.xml'), site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${map}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
