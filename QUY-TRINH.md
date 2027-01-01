# Quy trình biên tập hằng ngày

Mỗi sáng làm BA việc: (A) số Điểm tin, (B) tối đa 3 bài phân tích, (C) podcast. Mọi nội dung song ngữ Việt–Anh, viết tiếng Việt tự nhiên, văn phong tư vấn. Tin về Viettel (kể cả Viettel AI, Viettel Cloud) được đưa vào như mọi tin khác, theo cùng chuẩn nguồn và ngày; chỉ không đặt logo, tên hay lời giới thiệu Viettel làm đơn vị phát hành của trang. Viết trung lập, nêu rõ số liệu do công ty tự công bố. Đọc README.md (định dạng, cú pháp song ngữ, quy tắc ghi ngày), THEO-DOI.md (công ty, lĩnh vực, nguồn), src/content.config.ts (schema), bài mẫu trong src/content/articles và briefs (số mới nhất). Xem các số đã có để không lặp tin.

## Nguyên tắc chung
- Số liệu đúng như nguồn, không tự tính, không bịa. Tin không kiểm chứng được thì BỎ. Thà đăng số ngắn (5–8 tin) còn hơn thêm tin chưa kiểm chứng; ghi rõ trong báo cáo.
- Mọi tin, sự kiện ghi ngày cụ thể dd/mm/yyyy ngay trong câu đầu summary. Phân biệt ngày công bố, ngày phát hành, ngày bài báo. Không dùng "gần đây, mới đây, vừa, năm nay". Bản tiếng Anh ghi "1 December 2026".
- Lần đầu nhắc công ty phải giải thích ngắn (who). Nêu người chơi Việt Nam khi có nguồn xác nhận.
- Mở nguồn bằng WebFetch để xác minh ngày và nội dung. Nếu WebFetch lỗi, dùng WebSearch kiểm tra chéo; nếu vẫn không xác minh được thì bỏ tin hoặc ghi rõ "theo bản tổng hợp".

## Ngôn từ
- Viết tiếng Việt như người thật nói và viết: câu ngắn, rõ ý, từ phổ thông. Không dịch word-by-word từ tiếng Anh, không dùng biệt ngữ nội bộ hay ẩn dụ khó hiểu (ví dụ "chào" khách, "lớp", "hạng mục", "nửa bài toán", "bỏ sót một phần"). Muốn nói bán hàng thì viết "đề xuất giải pháp cho khách".
- Tiêu đề bài và tiêu đề tin chỉ một ý chính, người ngoài ngành đọc một lần là hiểu. Thuật ngữ tiếng Anh phải giải thích ngay lần đầu (ví dụ RTO, RPO, token).
- Trước khi đăng, đọc lại từng tiêu đề, dek, headline và câu mở đầu; câu nào đọc lên thấy gượng hoặc phải đoán nghĩa thì viết lại.

## (A) Điểm tin: src/content/briefs/<YYYY-MM-DD>.md
Quét 1–3 ngày gần nhất (tối đa 7). Mục (key): the-gioi, san-pham, startup, viet-nam, giai-phap (mỗi tin BẮT BUỘC có `field` trong 17 lĩnh vực, danh sách ở THEO-DOI.md: hang-khong, ngan-hang, bao-hiem, erp-tai-chinh, hop-dong-mua-sam, san-xuat, kho-van, do-thi-thong-minh, crm-ban-hang, du-lieu-ai, duoc-y-te, lap-rap-co-khi, ban-le-thuong-mai, du-lich-khach-san, giai-tri-truyen-thong, chung-khoan, tai-chinh-fintech), nhu-cau. Mỗi mục 1–4 tin (giai-phap 3–5 nếu có), cố gắng có tin hàng không, ngân hàng, bảo hiểm; mỗi số nên rải tin ra nhiều lĩnh vực khác nhau và ưu tiên lĩnh vực lâu chưa có tin (dược – y tế, lắp ráp, bán lẻ, du lịch, giải trí, chứng khoán, fintech, sản xuất...), không chỉ lặp hàng không và ngân hàng. Mỗi tin: headline(+_en), who(+_en), summary(+_en), why(+_en), date, field (giai-phap), source, url, channel. Tiêu đề số bắt đầu "Điểm tin dd/mm:" kèm title_en, intro, intro_en. Mạng xã hội chỉ dùng bài công khai đọc được.

**Quét khái niệm và xu hướng mới (bắt buộc mỗi sáng):** ngoài tin theo ngày, chạy ít nhất 3 lượt tìm riêng các thuật ngữ và khung khái niệm mới của Gartner, IDC, Forrester, Constellation và các hãng (ví dụ ERX thay cho ERP, AI tác nhân, composable, sovereign AI), theo 17 lĩnh vực ở THEO-DOI.md. Khái niệm nào có từ 3 nguồn độc lập trở lên thì đưa vào mục xu hướng của Điểm tin hoặc viết bài xu-huong; nêu rõ nguồn nào là nhà cung cấp tự quảng bá và báo cáo nào chỉ đọc được phần tóm tắt. Kiểm tra các số đã có trong src/content/articles để không lặp.

## (B) Bài phân tích: src/content/articles/<YYYY-MM-DD>-<slug>.md
Bài 1 là kien-thuc (≥3 nguồn uy tín, chủ đề theo THEO-DOI.md, không lặp bài đã có). Bài 2–3 chọn 2 chuyên mục khác (xu-huong, giai-phap, ky-nang, thi-truong), ưu tiên chuyên mục lâu chưa có bài; bài giai-phap có `field`: xem các bài giai-phap đã có, chọn lĩnh vực lâu nhất chưa có bài hoặc chưa có bài nào (17 lĩnh vực, không chỉ hàng không và ngân hàng; hàng không vẫn nên có ít nhất mỗi vài ngày). Nếu không đủ nguồn xác thực cho một bài, bỏ bài đó thay vì viết mỏng. Mỗi bài: tiêu đề khẳng định, dek, tags 3–5, readMinutes, keyPoints 2–4, stats 1–4, ≥2 visuals (bar/compare/flow/cards) đặt bằng [[visual:N]], ≥1 bảng, 5–10 từ khóa in đậm, implications 3–4, glossary 5–8, sources, 600–1000 từ (kien-thuc tới 1400), khối `en:`. Song ngữ: tiêu đề mục `## VI [en] EN`, mỗi đoạn VI theo sau bởi đoạn `[en] ...`, ô bảng `VI [en] EN`, blockquote thêm `> [en] ...`. publishedAt = hôm nay 06:30+07:00. Theo đúng bài mẫu 2026-12-05-ai-agent-van-hanh.md.

## (C) Podcast
Từ chính Điểm tin hôm nay, viết kịch bản 10–14 lượt thoại (2–3 phút), A = Anna, B = David; không thêm tin hay số ngoài Điểm tin; số và ngày viết thành chữ để đọc đúng. Lưu /tmp/podcast.json dạng [{"speaker":"A","en":"...","vi":"..."}], chạy `python3 scripts/podcast.py <YYYY-MM-DD> /tmp/podcast.json`. Lỗi thì thử lại một lần, vẫn lỗi thì bỏ podcast và báo rõ.

## Kiểm tra và đăng
1. `npm ci && npm run build` phải thành công.
2. Kiểm tra dist: diem-tin/<ngày>/index.html có "l-en" (và "fchip" nếu có mục giai-phap); bài mới không lộ "[[visual" hay "[en]", có <table, "viz"; podcast/<ngày>.mp3 tồn tại.
3. Commit (user.name "Claude", user.email "noreply@anthropic.com"), thông điệp "Điểm tin và bài mới <ngày>", cuối thêm: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>. Push main: `git -c push.negotiate=true push`.
4. Đợi ~2 phút, WebFetch /diem-tin, /podcast và các bài mới để xác nhận.
5. Báo cáo ngắn bằng tiếng Việt: link Điểm tin và số tin từng mục, bài mới, link podcast, trạng thái deploy, và nói rõ chỗ thiếu (mục thiếu tin, nguồn không đọc được, tin chỉ biết ngày bài báo).
