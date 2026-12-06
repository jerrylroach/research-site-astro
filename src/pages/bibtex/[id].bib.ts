import type { APIRoute, GetStaticPaths } from 'astro';
import { getPublications } from '../../lib/content';
import { toBibtex } from '../../lib/bibtex';

export const getStaticPaths = (async () => {
  const pubs = await getPublications();
  return pubs.map((p) => ({ params: { id: p.id }, props: { entry: p } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ entry: Awaited<ReturnType<typeof getPublications>>[number] }> = ({ props }) =>
  new Response(toBibtex(props.entry.id, props.entry.data), {
    headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' },
  });
