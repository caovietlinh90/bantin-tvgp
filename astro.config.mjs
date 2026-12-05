// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkEmbeds from './src/lib/remark-embeds.mjs';
import remarkBilingual from './src/lib/remark-bilingual.mjs';

// Đổi SITE_URL khi có tên miền riêng (đặt biến môi trường SITE_URL trên Vercel).
export default defineConfig({
  site: process.env.SITE_URL || 'https://bantin-tvgp.vercel.app',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  markdown: { remarkPlugins: [remarkEmbeds, remarkBilingual] },
});
