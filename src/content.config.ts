import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    coverImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    demoUrl: z.string().url().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    problem: z.string(),
    approach: z.string(),
    outcome: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { products, 'case-studies': caseStudies };
