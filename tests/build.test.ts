import { beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const read = (p: string) => readFileSync(join(dist, p), 'utf8');

describe('production build', () => {
  beforeAll(() => {
    execFileSync('npx', ['astro', 'build'], { cwd: root, stdio: 'pipe', env: { ...process.env, BASE_PATH: '/' } });
  });

  it('emits every top-level page', () => {
    for (const p of ['index.html', 'about/index.html', 'publications/index.html', 'projects/index.html', 'blog/index.html', 'contact/index.html', '404.html']) {
      expect(existsSync(join(dist, p)), p).toBe(true);
    }
  });

  it('emits one BibTeX file per publication plus a combined file', () => {
    const n = readdirSync(join(root, 'src/content/publications')).length;
    const bibs = readdirSync(join(dist, 'bibtex')).filter((f) => f.endsWith('.bib'));
    expect(bibs.length).toBe(n + 1);
    expect(read('bibtex/all.bib').match(/^@/gm)?.length).toBe(n);
  });

  it('publishes RSS and a sitemap, excluding drafts', () => {
    const rss = read('rss.xml');
    expect(rss).toContain('<rss');
    expect(rss).toContain('Why I keep my models small');
    expect(rss).not.toContain('draft that should not appear');
    expect(existsSync(join(dist, 'blog/draft-unpublished'))).toBe(false);
    expect(read('sitemap-0.xml')).not.toContain('draft-unpublished');
    expect(read('robots.txt')).toContain('Sitemap:');
  });

  it('renders MDX components and accessible landmarks', () => {
    expect(read('blog/why-small-models/index.html')).toContain('class="callout');
    const home = read('index.html');
    expect(home).toContain('<html lang="en">');
    expect(home).toContain('href="#main"');
    expect(home).toContain('<main id="main"');
    expect(home).toContain('aria-label="Primary"');
  });
});
