import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { publicationSchema, projectSchema, postSchema } from '../src/schemas';

const dir = (name: string) => join(import.meta.dirname, '..', 'src', 'content', name);
const files = (name: string) => readdirSync(dir(name)).map((f) => join(dir(name), f));

const validPub = {
  title: 'A valid title',
  authors: ['Ada Example'],
  year: 2024,
  venue: 'Journal of Examples',
  type: 'journal',
  tags: ['salt-marsh'],
  abstract: 'An abstract that is comfortably longer than forty characters.',
};

describe('shipped content validates against the schemas', () => {
  it('publications', () => {
    const fs = files('publications');
    expect(fs.length).toBeGreaterThan(0);
    for (const f of fs) {
      const r = publicationSchema.safeParse(JSON.parse(readFileSync(f, 'utf8')));
      expect(r.success, `${f}: ${r.success ? '' : r.error.message}`).toBe(true);
    }
  });
  it('projects', () => {
    for (const f of files('projects')) {
      const r = projectSchema.safeParse(matter(readFileSync(f, 'utf8')).data);
      expect(r.success, `${f}: ${r.success ? '' : r.error.message}`).toBe(true);
    }
  });
  it('blog posts', () => {
    for (const f of files('blog')) {
      const r = postSchema.safeParse(matter(readFileSync(f, 'utf8')).data);
      expect(r.success, `${f}: ${r.success ? '' : r.error.message}`).toBe(true);
    }
  });
});

describe('publicationSchema', () => {
  it('accepts a minimal valid entry and defaults featured=false', () => {
    const r = publicationSchema.parse(validPub);
    expect(r.featured).toBe(false);
  });
  it.each([
    ['empty authors', { authors: [] }],
    ['unknown type', { type: 'blogpost' }],
    ['non-kebab tag', { tags: ['Salt Marsh'] }],
    ['no tags', { tags: [] }],
    ['malformed doi', { doi: 'not-a-doi' }],
    ['year as string', { year: '2024' }],
    ['short abstract', { abstract: 'too short' }],
  ])('rejects %s', (_name, patch) => {
    expect(publicationSchema.safeParse({ ...validPub, ...patch }).success).toBe(false);
  });
});

describe('projectSchema', () => {
  const base = {
    title: 'Project',
    summary: 'A summary that is long enough to pass validation.',
    status: 'active',
    startYear: 2022,
    tags: ['methods'],
  };
  it('rejects endYear before startYear', () => {
    expect(projectSchema.safeParse({ ...base, endYear: 2020 }).success).toBe(false);
    expect(projectSchema.safeParse({ ...base, endYear: 2023 }).success).toBe(true);
  });
});

describe('postSchema', () => {
  it('coerces date strings and defaults draft=false', () => {
    const r = postSchema.parse({
      title: 'Post',
      description: 'A description that is long enough to pass validation.',
      pubDate: '2025-01-02',
    });
    expect(r.pubDate).toBeInstanceOf(Date);
    expect(r.draft).toBe(false);
  });
});
