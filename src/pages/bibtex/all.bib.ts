import type { APIRoute } from 'astro';
import { getPublications } from '../../lib/content';
import { toBibtex } from '../../lib/bibtex';

export const GET: APIRoute = async () => {
  const pubs = await getPublications();
  const body = `% All publications (fictional placeholder data)\n\n${pubs.map((p) => toBibtex(p.id, p.data)).join('\n')}`;
  return new Response(body, { headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' } });
};
