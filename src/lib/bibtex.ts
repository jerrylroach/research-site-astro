import type { Publication } from '../schemas';

const TYPE_MAP: Record<Publication['type'], string> = {
  journal: 'article',
  conference: 'inproceedings',
  preprint: 'misc',
  'book-chapter': 'incollection',
  thesis: 'phdthesis',
  report: 'techreport',
};

const VENUE_FIELD: Record<string, string | null> = {
  article: 'journal',
  inproceedings: 'booktitle',
  incollection: 'booktitle',
  phdthesis: 'school',
  techreport: 'institution',
  misc: 'howpublished',
};

/** Escape characters that are special in BibTeX field values. */
export function escapeBibtex(value: string): string {
  return value.replace(/[\\{}&%$#_^~]/g, (c) => {
    if (c === '\\') return '\\textbackslash{}';
    if (c === '^') return '\\^{}';
    if (c === '~') return '\\~{}';
    return `\\${c}`;
  });
}

/** "Wren Halloway" -> "Halloway, Wren". Names already containing a comma are kept. */
export function formatAuthor(name: string): string {
  if (name.includes(',')) return name.trim();
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0]!;
  const last = parts.pop()!;
  return `${last}, ${parts.join(' ')}`;
}

export function citationKey(id: string, p: Pick<Publication, 'authors' | 'year' | 'title'>): string {
  const surname = formatAuthor(p.authors[0]!).split(',')[0]!.toLowerCase().replace(/[^a-z]/g, '');
  const word =
    p.title
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.replace(/[^a-z]/g, ''))
      .find((w) => w.length > 3 && !['with', 'from', 'that', 'this', 'toward', 'towards'].includes(w)) ?? id;
  return `${surname}${p.year}${word}`;
}

export function toBibtex(id: string, p: Publication): string {
  const entryType = TYPE_MAP[p.type];
  const fields: [string, string][] = [
    ['author', p.authors.map((a) => escapeBibtex(formatAuthor(a))).join(' and ')],
    ['title', `{${escapeBibtex(p.title)}}`],
  ];
  const venueField = VENUE_FIELD[entryType];
  if (venueField) fields.push([venueField, escapeBibtex(p.venue)]);
  fields.push(['year', String(p.year)]);
  if (p.pages) fields.push(['pages', p.pages.replace(/-+/g, '--')]);
  if (p.doi) fields.push(['doi', p.doi]);
  if (p.url) fields.push(['url', p.url]);
  fields.push(['keywords', p.tags.join(', ')]);

  const body = fields.map(([k, v]) => `  ${k} = {${v}}`).join(',\n');
  return `@${entryType}{${citationKey(id, p)},\n${body}\n}\n`;
}
