// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Đổi SITE_URL khi có tên miền riêng (đặt biến môi trường SITE_URL trên Cloudflare Pages).
export default defineConfig({
  site: process.env.SITE_URL || 'https://bantin-tvgp.pages.dev',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
