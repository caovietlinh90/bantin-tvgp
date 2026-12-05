import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORIES = {
  'xu-huong': 'Xu hướng công nghệ',
  'giai-phap': 'Giải pháp theo lĩnh vực',
  'ky-nang': 'Kỹ năng tư vấn & presale',
  'thi-truong': 'Thị trường & đối thủ Việt Nam',
} as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    category: z.enum(['xu-huong', 'giai-phap', 'ky-nang', 'thi-truong']),
    publishedAt: z.coerce.date(),
    readMinutes: z.number().int().positive(),
    tags: z.array(z.string()).default([]),
    implications: z.array(z.string()).default([]),
    sources: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      publisher: z.string().optional(),
    })).min(1),
  }),
});

export const collections = { articles };
