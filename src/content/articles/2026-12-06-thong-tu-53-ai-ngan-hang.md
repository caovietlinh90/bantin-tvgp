---
title: "Thông tư 53/2026/TT-NHNN: AI trong ngân hàng phải có người giám sát và nút ngắt khẩn cấp"
dek: "Từ 15/11/2026, hệ thống AI tự động chuyển tiền hoặc tự động quyết định cấp tín dụng thuộc nhóm rủi ro cao. Với người làm giải pháp cho ngân hàng, tuân thủ đã trở thành yêu cầu thiết kế ngay từ đầu."
category: giai-phap
field: ngan-hang
publishedAt: 2026-12-06T20:30:00+07:00
readMinutes: 7
tags: ["Ngân hàng", "Quản trị AI", "Tuân thủ", "Thông tư 53/2026/TT-NHNN", "AI agent"]
en:
  title: "Circular 53/2026/TT-NHNN: AI in banking must have human oversight and an emergency stop"
  dek: "From 15 November 2026, AI systems that automatically transfer money or automatically decide credit are classed as high risk. For those building solutions for banks, compliance is now a design requirement from day one."
  keyPoints:
    - "Circular 53/2026/TT-NHNN, issued on 30 September 2026, took effect on 15 November 2026 and sets safety, risk management and deployment conditions for AI in banking."
    - "An AI system that automatically executes payments for an individual customer above VND 10 million per transaction is classed as high risk."
    - "High-risk systems need a human oversight unit able to override, adjust, pause or trigger an emergency stop, and every intervention must be logged."
    - "Systems already in official operation before 15 November 2026 must comply by 1 March 2027."
  implications:
    - "Bank AI proposals must include a governance layer: oversight roles, override and emergency-stop functions, and an intervention log."
    - "Payment agents need a customer-facing control to pause or cancel the authorization given to AI."
    - "Classify each use case by risk early, since high-risk use cases (automatic payments, automatic credit decisions) carry the heaviest requirements."
    - "Existing AI at banks is a retrofit opportunity before the 1 March 2027 deadline."
keyPoints:
  - "Thông tư 53/2026/TT-NHNN ban hành ngày 30/9/2026, có hiệu lực từ 15/11/2026, quy định an toàn, quản lý rủi ro và điều kiện triển khai AI trong ngành ngân hàng."
  - "Hệ thống AI tự động thực hiện giao dịch thanh toán cho khách hàng cá nhân với giá trị trên 10 triệu đồng/giao dịch được xếp vào nhóm rủi ro cao."
  - "Hệ thống rủi ro cao phải có bộ phận giám sát đủ quyền ghi đè, điều chỉnh, tạm dừng hoặc kích hoạt ngắt khẩn cấp; mọi can thiệp đều phải được ghi nhận."
  - "Hệ thống AI đã vận hành chính thức trước 15/11/2026 phải đáp ứng yêu cầu trước ngày 1/3/2027."
stats:
  - value: "15/11/2026"
    label: "ngày Thông tư 53/2026/TT-NHNN có hiệu lực"
    label_en: "date Circular 53/2026/TT-NHNN took effect"
  - value: "10 triệu đồng"
    label: "giá trị mỗi giao dịch cá nhân, trên mức này AI tự động thanh toán bị xếp rủi ro cao"
    label_en: "per-transaction value for individuals above which automatic AI payments are high risk"
  - value: "1/3/2027"
    label: "hạn các hệ thống AI đã vận hành trước 15/11/2026 phải đáp ứng yêu cầu"
    label_en: "deadline for AI systems operating before 15 November 2026 to comply"
visuals:
  - type: cards
    title: "Bốn yêu cầu chính với AI rủi ro cao trong ngân hàng"
    title_en: "Four main requirements for high-risk AI in banking"
    items:
      - { tag: "Phân loại", tag_en: "Classification", title: "Hai nhóm rủi ro cao", title_en: "Two high-risk groups", text: "AI tự động thực hiện giao dịch điện tử và AI tự động quyết định cấp tín dụng, bám theo Quyết định 33/2026/QĐ-TTg.", text_en: "AI that automatically executes electronic transactions and AI that automatically decides credit, following Decision 33/2026/QĐ-TTg." }
      - { tag: "Con người", tag_en: "People", title: "Giám sát có quyền can thiệp", title_en: "Oversight with power to intervene", text: "Bộ phận giám sát đủ quyền hạn và năng lực để ghi đè, điều chỉnh, tạm dừng hoặc kích hoạt ngắt khẩn cấp.", text_en: "An oversight unit with the authority and capability to override, adjust, pause or trigger an emergency stop." }
      - { tag: "Truy vết", tag_en: "Traceability", title: "Ghi nhận mọi can thiệp", title_en: "Log every intervention", text: "Phải lưu nội dung, thời gian, người thực hiện và lý do của mỗi lần can thiệp.", text_en: "Record the content, time, person and reason for every intervention." }
      - { tag: "Khách hàng", tag_en: "Customers", title: "Quyền tạm dừng, hủy ủy quyền", title_en: "Right to pause or revoke", text: "Khách hàng phải có công cụ chủ động tạm dừng hoặc hủy quyền cho AI tự động thanh toán.", text_en: "Customers must have a tool to pause or cancel the authorization for AI to pay automatically." }
    source: "VietnamPlus; Thị trường Tài chính Tiền tệ; CafeF"
  - type: flow
    title: "Lộ trình để một hệ thống AI ngân hàng đáp ứng thông tư"
    title_en: "Path for a bank AI system to meet the circular"
    steps:
      - { title: "Phân loại rủi ro", title_en: "Classify risk", text: "Xác định use case có thuộc nhóm tự động thanh toán hoặc cấp tín dụng không", text_en: "Check whether the use case is automatic payment or credit decisioning" }
      - { title: "Thiết kế giám sát", title_en: "Design oversight", text: "Vai trò giám sát, quyền ghi đè, tạm dừng, ngắt khẩn cấp", text_en: "Oversight roles, override, pause and emergency stop" }
      - { title: "Nhật ký can thiệp", title_en: "Intervention log", text: "Lưu nội dung, thời gian, người thực hiện, lý do", text_en: "Store content, time, person and reason" }
      - { title: "Quyền của khách hàng", title_en: "Customer controls", text: "Công cụ tạm dừng hoặc hủy ủy quyền cho AI", text_en: "Tools to pause or revoke AI authorization" }
      - { title: "Hoàn tất trước hạn", title_en: "Comply by deadline", text: "Hệ thống đang chạy trước 15/11/2026 hoàn tất trước 1/3/2027", text_en: "Systems live before 15 Nov 2026 finish by 1 Mar 2027" }
glossary:
  - { term: "NHNN", meaning: "Ngân hàng Nhà nước Việt Nam, cơ quan ban hành thông tư." }
  - { term: "Hệ thống AI rủi ro cao", meaning: "Hệ thống AI thuộc danh mục do Thủ tướng quy định; trong ngân hàng gồm AI tự động giao dịch điện tử và AI tự động quyết định cấp tín dụng." }
  - { term: "Ghi đè (override)", meaning: "Quyền để con người thay đổi hoặc bác bỏ quyết định của hệ thống AI." }
  - { term: "Ngắt khẩn cấp (kill switch)", meaning: "Cơ chế dừng ngay hệ thống AI khi có sự cố." }
  - { term: "Ủy quyền cho AI", meaning: "Việc khách hàng cho phép AI tự động thực hiện giao dịch thay mình." }
  - { term: "Tổ chức tín dụng", meaning: "Ngân hàng, tổ chức tài chính được cấp phép hoạt động ngân hàng theo luật Việt Nam." }
sources:
  - title: "Ngân hàng Nhà nước đặt nhiều yêu cầu khi ngân hàng ứng dụng AI"
    url: "https://www.vietnamplus.vn/ngan-hang-nha-nuoc-dat-nhieu-yeu-cau-khi-ngan-hang-ung-dung-ai-post1140808.vnp"
    publisher: "VietnamPlus"
  - title: "AI trong ngân hàng phải tuân thủ những quy định gì?"
    url: "https://cafef.vn/ai-trong-ngan-hang-phai-tuan-thu-nhung-quy-dinh-gi-188261116174446259.chn"
    publisher: "CafeF, 16/11/2026"
  - title: "Từ 15/11, AI tự động chuyển tiền trên 10 triệu đồng thuộc nhóm rủi ro cao"
    url: "https://thitruongtaichinhtiente.vn/tu-ngay-15-11-ai-tu-dong-chuyen-tien-tren-10-trieu-dong-thuoc-nhom-rui-ro-cao-86892.html"
    publisher: "Thị trường Tài chính Tiền tệ"
  - title: "CEO Techcombank Jens Lottner: Tái định nghĩa lợi thế cạnh tranh nhờ chiến lược AI-first"
    url: "https://daibieunhandan.vn/ceo-techcombank-jens-lottner-tai-dinh-nghia-loi-the-canh-tranh-nho-chien-luoc-ai-first-10418681.html"
    publisher: "Báo Đại biểu Nhân dân, 30/5/2026"
---

## Thông tư nói gì [en] What the circular says

Ngày 30/9/2026, Ngân hàng Nhà nước (NHNN) ban hành **Thông tư 53/2026/TT-NHNN** về an toàn, quản lý rủi ro và điều kiện triển khai hệ thống trí tuệ nhân tạo trong ngành ngân hàng; thông tư có hiệu lực từ **15/11/2026**. Theo CafeF, thông tư áp dụng với các tổ chức tín dụng, chi nhánh ngân hàng nước ngoài và một số tổ chức khác, và nhấn mạnh trách nhiệm của con người trong giám sát AI cùng việc bảo vệ dữ liệu, quyền lợi khách hàng.

[en] On 30 September 2026 the State Bank of Vietnam (SBV) issued **Circular 53/2026/TT-NHNN** on safety, risk management and deployment conditions for AI systems in banking, effective from **15 November 2026**. According to CafeF, it applies to credit institutions, foreign bank branches and other entities, and stresses human responsibility for overseeing AI along with data protection and customer rights.

## Thế nào là AI rủi ro cao [en] What counts as high-risk AI

Trong lĩnh vực ngân hàng có hai nhóm hệ thống AI rủi ro cao: **AI tự động thực hiện giao dịch điện tử** và **AI tự động quyết định cấp tín dụng**, bám theo Quyết định 33/2026/QĐ-TTg của Thủ tướng. Với giao dịch thanh toán, hệ thống bị xếp rủi ro cao nếu thực hiện giao dịch của khách hàng cá nhân **trên 10 triệu đồng mỗi giao dịch**, hoặc tổng giá trị trong ngày của một khách hàng vượt ngưỡng quy định. Báo Thị trường Tài chính Tiền tệ nêu ví dụ: một giao dịch 11 triệu đồng đã đáp ứng tiêu chí, dù tổng giá trị trong ngày chưa vượt 20 triệu đồng.

[en] Banking has two high-risk AI groups: **AI that automatically executes electronic transactions** and **AI that automatically decides credit**, following the Prime Minister's Decision 33/2026/QĐ-TTg. For payments, a system is high risk if it executes individual customers' transactions **above VND 10 million each**, or if a customer's daily total exceeds the set threshold. The Financial and Monetary Markets magazine gives an example: a VND 11 million transaction already meets the criterion even if the daily total is below VND 20 million.

[[visual:0]]

## Yêu cầu với giám sát và khách hàng [en] Oversight and customer requirements

Bộ phận giám sát phải có đủ quyền hạn và năng lực để **ghi đè, điều chỉnh, tạm dừng quyết định của AI hoặc kích hoạt cơ chế ngắt khẩn cấp**. Mọi can thiệp phải được ghi nhận gồm nội dung, thời gian, người thực hiện và lý do. Về phía khách hàng, ngân hàng phải cung cấp công cụ để khách chủ động tạm dừng hoặc hủy quyền cho AI tự động thực hiện giao dịch thanh toán.

[en] The oversight unit must have enough authority and capability to **override, adjust or pause AI decisions or trigger an emergency stop**. Every intervention must be logged with its content, time, person and reason. For customers, banks must provide a tool to pause or cancel the authorization for AI to execute payments automatically.

## Thời hạn và khoảng thời gian chuyển tiếp [en] Deadlines and the transition period

Các hệ thống AI đã vận hành chính thức trước 15/11/2026 phải hoàn thành việc đáp ứng yêu cầu về an toàn, quản lý rủi ro và điều kiện triển khai **trước ngày 1/3/2027**.

[en] AI systems in official operation before 15 November 2026 must meet the safety, risk management and deployment requirements **by 1 March 2027**.

| Mốc [en] Milestone | Nội dung [en] Content |
|---|---|
| 28/8/2026 [en] 28 Aug 2026 | Chiến lược quốc gia về AI được phê duyệt, giao NHNN chủ trì nhiệm vụ "AI cho ngân hàng" giai đoạn 2026–2030 [en] National AI Strategy approved, assigning SBV to lead "AI for banking" in 2026–2030 |
| 30/9/2026 [en] 30 Sep 2026 | Ban hành Thông tư 53/2026/TT-NHNN [en] Circular 53/2026/TT-NHNN issued |
| 15/11/2026 [en] 15 Nov 2026 | Thông tư có hiệu lực [en] Circular takes effect |
| 1/3/2027 [en] 1 Mar 2027 | Hạn cho hệ thống AI đã vận hành trước 15/11/2026 [en] Deadline for AI already in operation before 15 Nov 2026 |

[[visual:1]]

## Techcombank: ngân hàng đi trước về AI [en] Techcombank: a bank ahead on AI

Techcombank (Ngân hàng TMCP Kỹ Thương Việt Nam), một ngân hàng tư nhân lớn của Việt Nam, theo đuổi chiến lược "AI-first". Theo Báo Đại biểu Nhân dân (30/5/2026), ngân hàng đã chuyển hơn 60% hạ tầng lên đám mây và xử lý 8 tỷ điểm dữ liệu mỗi ngày. Theo thông báo ngày 26/6/2026, Techcombank nhận giải Sáng kiến Kỹ thuật AI xuất sắc nhất khu vực châu Á – Thái Bình Dương của The Asian Banker nhờ nền tảng điều phối các trợ lý AI trong vòng đời phát triển phần mềm. Đây là ví dụ cho thấy ngân hàng lớn đã chuyển từ thử nghiệm sang vận hành AI, nên yêu cầu quản trị của thông tư sẽ sớm chạm tới hệ thống thật.

[en] Techcombank (Vietnam Technological and Commercial Joint Stock Bank), a major private Vietnamese bank, pursues an "AI-first" strategy. According to People's Representative newspaper (30 May 2026), it has moved over 60% of its infrastructure to the cloud and processes 8 billion data points a day. According to its 26 June 2026 announcement, it won The Asian Banker's Best AI Engineering Initiative in Asia-Pacific for a platform that orchestrates AI agents across the software development lifecycle. It shows that large banks have moved from pilots to operating AI, so the circular's governance requirements will soon reach live systems.

> **Lưu ý:** bài tổng hợp từ báo chí; khi thiết kế cho khách hàng cần đối chiếu nguyên văn Thông tư 53/2026/TT-NHNN, đặc biệt ngưỡng tổng giá trị giao dịch trong ngày và phạm vi áp dụng.
>
> [en] **Note:** this article is compiled from press reports; when designing for a client, check the original text of Circular 53/2026/TT-NHNN, especially the daily total threshold and the scope of application.
