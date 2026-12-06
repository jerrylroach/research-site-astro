import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPublications(): Promise<CollectionEntry<'publications'>[]> {
  const all = await getCollection('publications');
  return all.sort((a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title));
}

export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  const all = await getCollection('blog', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const all = await getCollection('projects');
  const rank = { active: 0, paused: 1, completed: 2 } as const;
  return all.sort((a, b) => rank[a.data.status] - rank[b.data.status] || b.data.startYear - a.data.startYear);
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
