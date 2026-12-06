import { describe, expect, it } from 'vitest';
import { citationKey, escapeBibtex, formatAuthor, toBibtex } from '../src/lib/bibtex';
import type { Publication } from '../src/schemas';

const pub: Publication = {
  title: 'Tidal memory & marsh edges',
  authors: ['Wren Halloway', 'Teodor Marsh-Lindqvist'],
  year: 2025,
  venue: 'Journal of Placeholder Studies',
  type: 'journal',
  tags: ['salt-marsh', 'modelling'],
  abstract: 'x'.repeat(50),
  doi: '10.0000/jps.2025.1',
  pages: '201-224',
  featured: false,
};

describe('bibtex', () => {
  it('formats authors as "Last, First"', () => {
    expect(formatAuthor('Wren Halloway')).toBe('Halloway, Wren');
    expect(formatAuthor('Halloway, Wren')).toBe('Halloway, Wren');
  });
  it('escapes special characters', () => {
    expect(escapeBibtex('R&D 50% of a_b')).toBe('R\\&D 50\\% of a\\_b');
  });
  it('builds a stable citation key', () => {
    expect(citationKey('x', pub)).toBe('halloway2025tidal');
  });
  it('emits a well-formed article entry', () => {
    const out = toBibtex('tidal', pub);
    expect(out.startsWith('@article{halloway2025tidal,')).toBe(true);
    expect(out).toContain('author = {Halloway, Wren and Marsh-Lindqvist, Teodor}');
    expect(out).toContain('title = {{Tidal memory \\& marsh edges}}');
    expect(out).toContain('pages = {201--224}');
    expect(out.trimEnd().endsWith('}')).toBe(true);
    const open = (out.match(/(?<!\\)\{/g) ?? []).length;
    const close = (out.match(/(?<!\\)\}/g) ?? []).length;
    expect(open).toBe(close);
  });
  it('maps types onto entry kinds', () => {
    expect(toBibtex('a', { ...pub, type: 'conference' })).toContain('@inproceedings{');
    expect(toBibtex('a', { ...pub, type: 'thesis' })).toContain('school = {');
  });
});
