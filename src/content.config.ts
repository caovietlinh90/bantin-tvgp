import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORIES = {
  'xu-huong': 'Xu hướng công nghệ',
  'giai-phap': 'Giải pháp theo lĩnh vực',
  'ky-nang': 'Kỹ năng tư vấn & presale',
  'thi-truong': 'Thị trường & đối thủ Việt Nam',
  'kien-thuc': 'Kiến thức CNTT',
} as const;

// Lĩnh vực con của chuyên mục "Giải pháp theo lĩnh vực"
export const FIELDS = {
  'hang-khong': 'Hàng không',
  'ngan-hang': 'Ngân hàng',
  'bao-hiem': 'Bảo hiểm',
  'erp-tai-chinh': 'ERP & tài chính',
  'hop-dong-mua-sam': 'Hợp đồng, đầu tư & mua sắm',
  'san-xuat': 'Sản xuất (MES)',
  'kho-van': 'Kho vận & logistics',
  'do-thi-thong-minh': 'Đô thị thông minh & điều hành (IOC)',
  'crm-ban-hang': 'CRM & bán hàng',
  'du-lieu-ai': 'Nền tảng dữ liệu & AI',
  'duoc-y-te': 'Dược & y tế',
  'lap-rap-co-khi': 'Lắp ráp & cơ khí chế tạo',
  'ban-le-thuong-mai': 'Bán lẻ & thương mại',
  'du-lich-khach-san': 'Du lịch & khách sạn',
  'giai-tri-truyen-thong': 'Giải trí & truyền thông',
  'chung-khoan': 'Chứng khoán & đầu tư',
  'tai-chinh-fintech': 'Tài chính & fintech',
} as const;
const FIELD_KEYS = Object.keys(FIELDS) as [keyof typeof FIELDS, ...(keyof typeof FIELDS)[]];
export const FIELDS_EN: Record<string, string> = {
  'hang-khong': 'Aviation', 'ngan-hang': 'Banking', 'bao-hiem': 'Insurance', 'erp-tai-chinh': 'ERP & finance', 'hop-dong-mua-sam': 'Contracts, investment & procurement',
  'san-xuat': 'Manufacturing (MES)', 'kho-van': 'Warehousing & logistics', 'do-thi-thong-minh': 'Smart city & operations (IOC)',
  'crm-ban-hang': 'CRM & sales', 'du-lieu-ai': 'Data & AI platforms',
  'duoc-y-te': 'Pharma & healthcare', 'lap-rap-co-khi': 'Assembly & machinery', 'ban-le-thuong-mai': 'Retail & commerce',
  'du-lich-khach-san': 'Travel & hospitality', 'giai-tri-truyen-thong': 'Entertainment & media',
  'chung-khoan': 'Securities & investment', 'tai-chinh-fintech': 'Finance & fintech',
};

const visual = z.discriminatedUnion('type', [
  // Thanh ngang, một chuỗi số liệu
  z.object({
    type: z.literal('bar'),
    title: z.string(),
    title_en: z.string().optional(),
    unit: z.string().default(''),
    data: z.array(z.object({ label: z.string(), label_en: z.string().optional(), value: z.number() })).min(2),
    source: z.string(),
  }),
  // So sánh hai mốc / hai nhóm (ví dụ 2025 vs 2026)
  z.object({
    type: z.literal('compare'),
    title: z.string(),
    title_en: z.string().optional(),
    unit: z.string().default(''),
    series: z.tuple([z.string(), z.string()]),
    data: z.array(z.object({ label: z.string(), label_en: z.string().optional(), values: z.tuple([z.number(), z.number()]) })).min(2),
    source: z.string(),
  }),
  // Sơ đồ quy trình / các bước
  z.object({
    type: z.literal('flow'),
    title: z.string(),
    title_en: z.string().optional(),
    steps: z.array(z.object({ title: z.string(), title_en: z.string().optional(), text: z.string().default(''), text_en: z.string().optional() })).min(2).max(7),
    source: z.string().optional(),
  }),
  // Ma trận / so sánh dạng thẻ (2–4 cột)
  z.object({
    type: z.literal('cards'),
    title: z.string(),
    title_en: z.string().optional(),
    items: z.array(z.object({ title: z.string(), text: z.string(), text_en: z.string().optional(), tag: z.string().optional(), tag_en: z.string().optional() })).min(2).max(6),
    source: z.string().optional(),
  }),
]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    category: z.enum(['xu-huong', 'giai-phap', 'ky-nang', 'thi-truong', 'kien-thuc']),
    field: z.enum(FIELD_KEYS).optional(),
    publishedAt: z.coerce.date(),
    readMinutes: z.number().int().positive(),
    tags: z.array(z.string()).default([]),
    keyPoints: z.array(z.string()).max(4).default([]),
    stats: z.array(z.object({ value: z.string(), label: z.string(), label_en: z.string().optional() })).max(4).default([]),
    visuals: z.array(visual).default([]),
    implications: z.array(z.string()).default([]),
    glossary: z.array(z.object({ term: z.string(), meaning: z.string() })).default([]),
    // Bản tiếng Anh cho chế độ song ngữ
    en: z.object({
      title: z.string().optional(),
      dek: z.string().optional(),
      keyPoints: z.array(z.string()).default([]),
      implications: z.array(z.string()).default([]),
    }).optional(),
    sources: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      publisher: z.string().optional(),
    })).min(1),
  }),
});

// Điểm tin hằng ngày: tin ngắn về ông lớn, sản phẩm mới, startup, Việt Nam, giải pháp theo lĩnh vực, nhu cầu khách hàng
export const BRIEF_SECTIONS = {
  'the-gioi': 'Ông lớn công nghệ thế giới',
  'san-pham': 'Sản phẩm mới đáng chú ý',
  'startup': 'Startup & dòng vốn',
  'viet-nam': 'Thị trường & đối thủ Việt Nam',
  'giai-phap': 'Giải pháp theo lĩnh vực',
  'nhu-cau': 'Tín hiệu nhu cầu khách hàng',
} as const;

const briefs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/briefs' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    date: z.coerce.date(),
    intro: z.string(),
    intro_en: z.string().optional(),
    sections: z.array(z.object({
      key: z.enum(['the-gioi', 'san-pham', 'startup', 'viet-nam', 'giai-phap', 'nhu-cau']),
      items: z.array(z.object({
        headline: z.string(),
        headline_en: z.string().optional(),
        who: z.string().optional(),          // công ty / tổ chức, kèm giải thích ngắn
        who_en: z.string().optional(),
        summary: z.string(),
        summary_en: z.string().optional(),
        why: z.string().optional(),          // ý nghĩa với tư vấn giải pháp
        why_en: z.string().optional(),
        date: z.string().optional(),         // ngày sự kiện/đăng tin, dạng dd/mm/yyyy
        source: z.string(),
        url: z.string().url(),
        field: z.enum(FIELD_KEYS).optional(), // bắt buộc với mục giai-phap
        channel: z.enum(['web', 'bao', 'facebook', 'linkedin', 'tiktok', 'youtube', 'khac']).default('web'),
      })).min(1),
    })).min(1),
  }),
});

const podcasts = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/podcasts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    duration: z.number(),
    lines: z.array(z.object({ speaker: z.string(), start: z.number(), en: z.string(), vi: z.string() })).min(1),
  }),
});

export const collections = { articles, briefs, podcasts };
