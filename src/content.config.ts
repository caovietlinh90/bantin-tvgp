import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORIES = {
  'xu-huong': 'Xu hướng công nghệ',
  'giai-phap': 'Giải pháp theo lĩnh vực',
  'ky-nang': 'Kỹ năng tư vấn & presale',
  'thi-truong': 'Thị trường & đối thủ Việt Nam',
} as const;

const visual = z.discriminatedUnion('type', [
  // Thanh ngang, một chuỗi số liệu
  z.object({
    type: z.literal('bar'),
    title: z.string(),
    unit: z.string().default(''),
    data: z.array(z.object({ label: z.string(), value: z.number() })).min(2),
    source: z.string(),
  }),
  // So sánh hai mốc / hai nhóm (ví dụ 2025 vs 2026)
  z.object({
    type: z.literal('compare'),
    title: z.string(),
    unit: z.string().default(''),
    series: z.tuple([z.string(), z.string()]),
    data: z.array(z.object({ label: z.string(), values: z.tuple([z.number(), z.number()]) })).min(2),
    source: z.string(),
  }),
  // Sơ đồ quy trình / các bước
  z.object({
    type: z.literal('flow'),
    title: z.string(),
    steps: z.array(z.object({ title: z.string(), text: z.string().default('') })).min(2).max(7),
    source: z.string().optional(),
  }),
  // Ma trận / so sánh dạng thẻ (2–4 cột)
  z.object({
    type: z.literal('cards'),
    title: z.string(),
    items: z.array(z.object({ title: z.string(), text: z.string(), tag: z.string().optional() })).min(2).max(6),
    source: z.string().optional(),
  }),
]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    category: z.enum(['xu-huong', 'giai-phap', 'ky-nang', 'thi-truong']),
    publishedAt: z.coerce.date(),
    readMinutes: z.number().int().positive(),
    tags: z.array(z.string()).default([]),
    keyPoints: z.array(z.string()).max(4).default([]),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).max(4).default([]),
    visuals: z.array(visual).default([]),
    implications: z.array(z.string()).default([]),
    glossary: z.array(z.object({ term: z.string(), meaning: z.string() })).default([]),
    sources: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      publisher: z.string().optional(),
    })).min(1),
  }),
});

export const collections = { articles };
