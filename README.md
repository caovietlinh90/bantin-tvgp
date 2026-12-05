# Bản tin Tư vấn Giải pháp

Trang tin tĩnh (Astro) đăng bài tổng hợp về xu hướng công nghệ, giải pháp theo lĩnh vực, kỹ năng tư vấn & presale, và thị trường CNTT Việt Nam. Mỗi lần có commit mới lên nhánh `main`, Cloudflare Pages tự build và cập nhật website.

## Thêm một bài viết

Tạo file `src/content/articles/<YYYY-MM-DD>-<slug-khong-dau>.md`. Tên file (bỏ `.md`) là đường dẫn bài: `/bai/<tên-file>`.

```md
---
title: "Tiêu đề khẳng định, không đặt dạng câu hỏi"
dek: "Sapo 1–2 câu."
category: xu-huong        # xu-huong | giai-phap | ky-nang | thi-truong
publishedAt: 2026-12-06T06:30:00+07:00
readMinutes: 5
tags: ["Thẻ 1", "Thẻ 2", "Thẻ 3"]
implications:
  - "Gợi ý cụ thể cho AM và tư vấn giải pháp."
sources:
  - title: "Tên bài nguồn"
    url: "https://..."
    publisher: "Tên nguồn, ngày"
---

## Tiêu đề mục

Nội dung bài viết bằng Markdown.
```

Kiểm tra trước khi đẩy: `npm install && npm run build` phải chạy không lỗi.

## Chạy thử trên máy

```
npm install
npm run dev
```
