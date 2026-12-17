import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './content',
    generateId: ({ entry }) => entry.replaceAll('\\', '/').replace(/\.md$/i, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    status: z.enum(['seed', 'growing', 'evergreen']).default('seed'),
    tags: z.array(z.string()).default([]),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = { notes };
