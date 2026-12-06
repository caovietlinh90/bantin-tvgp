import { getCollection } from 'astro:content';
export { CATEGORIES, BRIEF_SECTIONS, FIELDS, FIELDS_EN } from '../content.config';
import { CATEGORIES as _C, FIELDS as _F } from '../content.config';
/** Nhãn chuyên mục, kèm lĩnh vực nếu là bài Giải pháp */
export function catLabel(d: { category: string; field?: string }) {
  const c = (_C as any)[d.category] ?? d.category;
  return d.field ? `${c} · ${(_F as any)[d.field]}` : c;
}
export function catHref(d: { category: string; field?: string }) {
  return d.field ? `/chuyen-muc/${d.category}/${d.field}` : `/chuyen-muc/${d.category}`;
}

export async function allArticles() {
  const items = await getCollection('articles');
  return items.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function allBriefs() {
  const items = await getCollection('briefs');
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function allPodcasts() {
  const items = await getCollection('podcasts');
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const CHANNEL_LABEL: Record<string, string> = {
  web: 'Website', bao: 'Báo chí', facebook: 'Facebook', linkedin: 'LinkedIn', tiktok: 'TikTok', youtube: 'YouTube', khac: 'Khác',
};

const TZ = 'Asia/Ho_Chi_Minh';
export function dayKey(d: Date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
export function fmtDay(d: Date) {
  const s = new Intl.DateTimeFormat('vi-VN', { timeZone: TZ, weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function fmtShort(d: Date) {
  return new Intl.DateTimeFormat('vi-VN', { timeZone: TZ, day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
}
export const CAT_SHORT: Record<string, string> = {
  'xu-huong': 'Xu hướng', 'giai-phap': 'Giải pháp', 'ky-nang': 'Kỹ năng', 'thi-truong': 'Thị trường', 'kien-thuc': 'Kiến thức',
};
