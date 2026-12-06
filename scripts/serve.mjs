// Tiny static server for dist/ (used by screenshot and Lighthouse scripts).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.bib': 'application/x-bibtex' };

export function serve(dir = 'dist', port = 4399) {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const candidates = [path, join(path, 'index.html')];
    for (const c of candidates) {
      try {
        const data = await readFile(join(dir, c));
        res.writeHead(200, { 'Content-Type': types[extname(c)] ?? 'application/octet-stream', 'Cache-Control': 'max-age=3600' });
        return res.end(data);
      } catch {}
    }
    res.writeHead(404).end('not found');
  });
  return new Promise((resolve) => server.listen(port, () => resolve({ server, url: `http://localhost:${port}` })));
}
