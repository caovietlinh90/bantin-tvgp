import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { allArticles } from '../lib/index';

export async function GET(context: APIContext) {
  const items = await allArticles();
  return rss({
    title: 'Bản tin Tư vấn Giải pháp',
    description: 'Xu hướng công nghệ, giải pháp, kỹ năng tư vấn và thị trường CNTT Việt Nam — cập nhật mỗi sáng.',
    site: context.site!,
    items: items.slice(0, 50).map((a) => ({
      title: a.data.title,
      description: a.data.dek,
      pubDate: a.data.publishedAt,
      link: `/bai/${a.id}/`,
    })),
  });
}
