# Bản tin Tư vấn Giải pháp

Trang tin tĩnh (Astro) đăng bài tổng hợp về xu hướng công nghệ, giải pháp theo lĩnh vực, kỹ năng tư vấn & presale, và thị trường CNTT Việt Nam. Mỗi lần có commit mới lên nhánh `main`, Vercel tự build và cập nhật website.

## Thêm một bài viết

Tạo file `src/content/articles/<YYYY-MM-DD>-<slug-khong-dau>.md`. Tên file (bỏ `.md`) là đường dẫn bài: `/bai/<tên-file>`. Ảnh bìa được sinh tự động theo chuyên mục, không cần ảnh.

```md
---
title: "Tiêu đề khẳng định, không đặt dạng câu hỏi"
dek: "Sapo 1–2 câu."
category: xu-huong        # xu-huong | giai-phap | ky-nang | thi-truong
publishedAt: 2026-12-06T06:30:00+07:00
readMinutes: 6
tags: ["Thẻ 1", "Thẻ 2", "Thẻ 3"]
keyPoints:                # 2–4 ý, hiện trong khung "Điểm chính"
  - "Ý chính 1"
stats:                    # 1–4 con số nổi bật, lấy đúng từ nguồn
  - { value: "71%", label: "mô tả ngắn con số (nguồn, năm)" }
visuals:                  # đặt trong thân bài bằng [[visual:0]], [[visual:1]]...
  - type: bar             # biểu đồ cột ngang
    title: "Tên biểu đồ"
    unit: "%"
    data: [{ label: "Nhóm A", value: 59 }, { label: "Nhóm B", value: 41 }]
    source: "Nguồn"
  - type: compare         # so sánh 2 chuỗi số
    title: "..."
    unit: "%"
    series: ["2025", "2026"]
    data: [{ label: "Vận hành", values: [47, 59] }]
    source: "Nguồn"
  - type: flow            # quy trình 2–7 bước
    title: "..."
    steps: [{ title: "Bước 1", text: "Mô tả ngắn" }]
  - type: cards           # 2–6 thẻ (công cụ, đối thủ, phương án...)
    title: "..."
    items: [{ tag: "Nhóm", title: "Tên", text: "Mô tả" }]
implications:             # khung "Ý nghĩa với Kinh doanh – Tư vấn giải pháp" (văn bản thường, không **)
  - "Gợi ý cụ thể cho AM và tư vấn giải pháp."
glossary:                 # 5–8 thuật ngữ tiếng Anh cần nhớ, hiện cuối bài
  - { term: "Pilot", meaning: "Triển khai thí điểm ở phạm vi nhỏ." }
sources:
  - title: "Tên bài nguồn"
    url: "https://..."
    publisher: "Tên nguồn, ngày"
---

## Tiêu đề mục

Nội dung Markdown. Dùng **in đậm** cho từ khóa quan trọng (hiện như bút dạ quang).

[[visual:0]]

| Cột 1 | Cột 2 |
|---|---|
| Bảng Markdown | hiển thị dạng bảng có tiêu đề tối |

> **Lưu ý:** blockquote hiển thị thành khung chú thích.
```

Có thể đặt `[[stats]]` trong thân bài để hiện dãy con số ở vị trí mong muốn; nếu không, dãy con số hiện ngay sau "Điểm chính". Chỉ số `[[visual:N]]` không tồn tại sẽ làm build lỗi.

Kiểm tra trước khi đẩy: `npm ci && npm run build` phải chạy không lỗi.

## Chạy thử trên máy

```
npm install
npm run dev
```

## Điểm tin hằng ngày

Mỗi số là một file `src/content/briefs/<YYYY-MM-DD>.md`, chỉ có frontmatter. Mỗi tin ở mục giai-phap cần `field` (17 lĩnh vực, xem THEO-DOI.md). Các mục (`key`) gồm: `the-gioi`, `san-pham`, `startup`, `viet-nam`, `nhu-cau`. Mỗi tin có `headline`, `who` (giải thích công ty), `summary`, `why` (ý nghĩa với tư vấn giải pháp), `date`, `source`, `url`, `channel` (web | bao | facebook | linkedin | tiktok | youtube | khac). Xem mẫu ở `src/content/briefs/2026-12-05.md`.

Danh sách công ty, lĩnh vực và nguồn cần theo dõi nằm trong `THEO-DOI.md`. Sửa file đó để thay đổi phạm vi quét.

## Chế độ song ngữ (VI · EN)

Nút "Song ngữ VI · EN" ở đầu trang bật/tắt tiếng Anh. Khi bật, bấm vào một từ để xem từ tương ứng (từ điển chuyên ngành `public/dict.json`, thuật ngữ của bài, rồi dịch máy). Bôi đen một cụm để dịch cả cụm.

Cách viết nội dung song ngữ:

- Frontmatter bài viết: khối `en:` gồm `title`, `dek`, `keyPoints`, `implications`; `stats[].label_en`; visual có `title_en`, `label_en`, `steps[].title_en/text_en`, `items[].tag_en/text_en`.
- Tiêu đề mục: `## Tiêu đề tiếng Việt [en] English heading`
- Đoạn văn: viết đoạn tiếng Việt, sau đó một đoạn bắt đầu bằng `[en] ` chứa bản tiếng Anh.
- Ô bảng: `Tiếng Việt [en] English`
- Điểm tin: `title_en`, `intro_en`; mỗi tin có `headline_en`, `who_en`, `summary_en`, `why_en`.

## Quy tắc ghi ngày tháng

- Mọi sự kiện, sản phẩm, thương vụ đều ghi ngày cụ thể (ngày/tháng/năm) theo nguồn. Ví dụ: "Tại re:Invent 2026 (30/11–4/12/2026, Las Vegas), trong bài phát biểu của CEO Matt Garman ngày 1/12, AWS công bố…"; "Ngày 17/11/2026, tại phiên khai mạc Ignite 2026, Microsoft giới thiệu Autopilot".
- Với hội nghị: ghi khoảng ngày diễn ra, địa điểm, và ngày của phiên công bố.
- Phân biệt ngày công bố với ngày phát hành chính thức (GA) hoặc ngày bài báo đăng. Nếu chỉ biết ngày bài báo, viết "theo tin ngày …".
- Không dùng các cụm mơ hồ như "gần đây", "mới đây", "năm nay", "tuần trước", "tại hội nghị thường niên" mà không kèm ngày.
- Trường `date` trong Điểm tin là ngày sự kiện dạng dd/mm/yyyy, không ghi chỉ tháng.
