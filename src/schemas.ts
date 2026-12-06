import { z } from 'astro/zod';

/** Controlled vocabulary for publication types; maps onto BibTeX entry types. */
export const publicationTypes = [
  'journal',
  'conference',
  'preprint',
  'book-chapter',
  'thesis',
  'report',
] as const;

const tag = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'tags are lowercase-kebab-case');

export const publicationSchema = z.object({
  title: z.string().min(5),
  authors: z.array(z.string().min(2)).min(1),
  year: z.number().int().min(1950).max(2100),
  venue: z.string().min(2),
  type: z.enum(publicationTypes),
  tags: z.array(tag).min(1),
  abstract: z.string().min(40),
  doi: z.string().regex(/^10\.\d{4,9}\/\S+$/, 'doi must look like 10.xxxx/...').optional(),
  url: z.url().optional(),
  pages: z.string().optional(),
  featured: z.boolean().default(false),
});

export const projectSchema = z
  .object({
    title: z.string().min(3),
    summary: z.string().min(20).max(240),
    status: z.enum(['active', 'completed', 'paused']),
    startYear: z.number().int().min(1950).max(2100),
    endYear: z.number().int().min(1950).max(2100).optional(),
    tags: z.array(tag).min(1),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    featured: z.boolean().default(false),
  })
  .refine((p) => p.endYear === undefined || p.endYear >= p.startYear, {
    message: 'endYear must not precede startYear',
    path: ['endYear'],
  });

export const postSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(20).max(200),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(tag).default([]),
  draft: z.boolean().default(false),
});

export type Publication = z.infer<typeof publicationSchema>;
