import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { publicationSchema, projectSchema, postSchema } from './schemas';

const publications = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/publications' }),
  schema: publicationSchema,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: projectSchema,
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: postSchema,
});

export const collections = { publications, projects, blog };
