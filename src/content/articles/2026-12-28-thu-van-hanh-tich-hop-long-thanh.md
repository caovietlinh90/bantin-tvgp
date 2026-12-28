---
title: "Đừng rút ngắn thời gian thử tích hợp: bài học từ Long Thành và Terminal 5"
dek: "Sân bay Long Thành lùi mốc khai thác vì thời gian thử tích hợp chỉ còn khoảng ba tháng. Terminal 5 ở Heathrow năm 2008 cho thấy hệ quả khi thử chưa đủ. Với người làm đề xuất giải pháp, đây là bài học về lập kế hoạch."
category: ky-nang
publishedAt: 2026-12-28T06:30:00+07:00
readMinutes: 6
tags: ["Thử vận hành", "ORAT", "Lập kế hoạch dự án", "Hàng không"]
en:
  title: "Do not shorten integration trials: lessons from Long Thanh and Terminal 5"
  dek: "Long Thanh airport delayed its opening because integration testing would have lasted only about three months. Heathrow Terminal 5 in 2008 shows the cost of too little testing. For anyone writing solution proposals, this is a planning lesson."
  keyPoints:
    - "Long Thanh missed its 24 December 2026 date. If it had opened in December, integration trials would have been about three months, against six to twelve months in international practice (Dan Tri, 26 December 2026)."
    - "The UK Transport Committee found most of Terminal 5's 2008 problems came from poor communication between owner and operator, and from poor staff training and system testing."
    - "Trials are a dress rehearsal: they test people, processes and system integration together, not equipment one by one."
  implications:
    - "Put trial and acceptance time into the proposal as its own line with a duration, not as leftover time at the end."
    - "Write test scenarios with the client early. Long Thanh's programme had 62 scenarios, a useful reference for how granular they can be."
    - "Include staff training and handover in the same plan. Terminal 5's findings name training alongside system testing."
    - "When a client pushes a go-live date, show the cost of a failed opening, not only the cost of a delay."
keyPoints:
  - "Long Thành lỡ mốc 24/12/2026. Nếu mở trong tháng 12, thử tích hợp chỉ khoảng ba tháng, trong khi thông lệ quốc tế là sáu đến mười hai tháng (Dân trí, 26/12/2026)."
  - "Ủy ban Giao thông Anh kết luận phần lớn sự cố ở Terminal 5 năm 2008 do trao đổi kém giữa chủ sở hữu và đơn vị vận hành, cùng đào tạo nhân viên và thử hệ thống kém."
  - "Thử vận hành là buổi diễn tập: kiểm tra con người, quy trình và tích hợp hệ thống cùng lúc, không phải kiểm từng thiết bị riêng lẻ."
stats:
  - value: "62"
    label: "kịch bản trong chương trình thử vận hành ORAT của Long Thành, 32 đã triển khai trước chuyến bay 25/12/2026"
    label_en: "scenarios in Long Thanh's ORAT trial programme, 32 run before the 25 December 2026 flight"
  - value: "36.584"
    label: "hành khách bị ảnh hưởng ngay ngày đầu Terminal 5 mở (27/3/2008)"
    label_en: "passengers affected on Terminal 5's first day (27 March 2008)"
  - value: "23.205"
    label: "túi hành lý phải phân loại thủ công theo British Airways"
    label_en: "bags needing manual sorting, per British Airways"
visuals:
  - type: bar
    title: "Thời gian thử tích hợp: Long Thành nếu mở tháng 12/2026 so với thông lệ quốc tế"
    title_en: "Integration trial time: Long Thanh if opened in December 2026 vs international practice"
    unit: " tháng"
    data:
      - { label: "Long Thành nếu mở tháng 12/2026", label_en: "Long Thanh if opened December 2026", value: 3 }
      - { label: "Thông lệ quốc tế, mức thấp", label_en: "International practice, low end", value: 6 }
      - { label: "Thông lệ quốc tế, mức cao", label_en: "International practice, high end", value: 12 }
    source: "Dân trí, 26/12/2026"
  - type: flow
    title: "Đưa thử tích hợp vào kế hoạch đề xuất"
    title_en: "Building integration trials into the proposal plan"
    steps:
      - { title: "Liệt kê kịch bản", title_en: "List scenarios", text: "Cùng khách xác định tình huống bình thường và bất thường", text_en: "Agree normal and abnormal situations with the client" }
      - { title: "Đào tạo", title_en: "Train", text: "Nhân viên vận hành làm quen hệ thống trước khi thử", text_en: "Operating staff learn the system before trials" }
      - { title: "Thử tăng dần", title_en: "Trial in steps", text: "Từ nhóm nhỏ nhân viên đến nhóm lớn hơn", text_en: "From a small group of staff to a larger one" }
      - { title: "Sửa và thử lại", title_en: "Fix and retest", text: "Ghi lỗi, sửa, chạy lại kịch bản liên quan", text_en: "Log defects, fix, rerun related scenarios" }
      - { title: "Quyết định mở", title_en: "Go or no-go", text: "Dựa trên kết quả thử, không dựa trên ngày đã hứa", text_en: "Based on trial results, not the promised date" }
    source: "Tổng hợp theo mô tả thử vận hành của Munich Airport International và IATA"
implications:
  - "Đưa thời gian thử và nghiệm thu vào đề xuất thành một dòng riêng có số tuần cụ thể, không để là thời gian còn dư ở cuối."
  - "Viết kịch bản thử cùng khách từ sớm. Chương trình của Long Thành có 62 kịch bản, là mốc tham khảo về mức chi tiết."
  - "Đưa đào tạo và bàn giao cho nhân viên vào cùng kế hoạch. Kết luận về Terminal 5 nêu đào tạo bên cạnh thử hệ thống."
  - "Khi khách ép ngày vận hành, nêu cho khách chi phí của một lần mở thất bại, không chỉ chi phí của việc chậm."
glossary:
  - { term: "ORAT", meaning: "Operational Readiness and Airport Transfer: chương trình chuẩn bị sẵn sàng vận hành và chuyển sang sân bay mới." }
  - { term: "Trial operations", meaning: "Thử vận hành: diễn tập với người và quy trình thật trước ngày mở." }
  - { term: "Integration testing", meaning: "Thử tích hợp: kiểm tra các hệ thống làm việc cùng nhau, không chỉ từng hệ thống riêng." }
  - { term: "Go-live", meaning: "Ngày hệ thống bắt đầu vận hành thật." }
  - { term: "UAT", meaning: "User acceptance testing: người dùng thử và chấp nhận hệ thống trước khi nghiệm thu." }
  - { term: "Dress rehearsal", meaning: "Buổi diễn tập cuối giống thật trước ngày chính thức." }
sources:
  - title: "Sân bay Long Thành sẵn sàng đến đâu sau khi lỡ hẹn ngày 24/12?"
    url: "https://dantri.com.vn/thoi-su/san-bay-long-thanh-san-sang-den-dau-sau-khi-lo-hen-ngay-2412-20261225164354037.htm"
    publisher: "Dân trí, 26/12/2026"
  - title: "Trial operations - The key to a successful opening of a new airport facility"
    url: "https://www.munich-airport.de/international/trial-operations-the-key-to-a-successful-opening-of-a-new-airport..."
    publisher: "Munich Airport International"
  - title: "Operational Readiness and Airport Transfer (ORAT)"
    url: "https://www.iata.org/en/services/consulting/airports/operational-readiness-and-airport-transfer-orat/"
    publisher: "IATA"
  - title: "Select Committee on Transport Twelfth Report: The opening of Heathrow Terminal 5"
    url: "https://publications.parliament.uk/pa/cm200708/cmselect/cmtran/543/54303.htm"
    publisher: "Nghị viện Anh, 2008"
---

## Chuyện gì xảy ra ở Long Thành [en] What happened at Long Thanh

Mốc khai thác thương mại sân bay Long Thành ngày 24/12/2026 đã trôi qua mà không có lễ khai trương. Theo Dân trí ngày 26/12/2026, Bộ Xây dựng cho rằng lùi mốc giúp đồng bộ công trình, vận hành thử và hoàn thiện thủ tục. Nếu mở ngay trong tháng 12, thời gian thử tích hợp chỉ khoảng **ba tháng**, trong khi kinh nghiệm quốc tế là **sáu đến mười hai tháng**. ACV đề xuất chuyến bay nội địa từ tháng 10/2027, mốc này còn được xem xét.

[en] The 24 December 2026 commercial-operation date for Long Thanh passed without an opening ceremony. According to Dan Tri on 26 December 2026, the Ministry of Construction says the delay allows works to be synchronised, trials run and procedures completed. Opening in December would have left only about **three months** for integration testing, against **six to twelve months** in international experience. ACV proposes domestic flights from October 2027, a date still under review.

[[visual:0]]

Ngày 25/12/2026, một máy bay A321 của Vietjet hạ cánh để mô phỏng phục vụ khoảng 200 người đóng vai hành khách quốc tế. Chương trình thử có **62 kịch bản**, 32 kịch bản đã triển khai trước chuyến bay. Các hạng mục còn lại gồm thử tích hợp hệ thống xử lý hành lý và hoàn thiện thiết bị thủ tục xuất nhập cảnh.

[en] On 25 December 2026 a Vietjet A321 landed for a simulation with about 200 people playing international passengers. The trial programme has **62 scenarios**, 32 of them run before the flight. Remaining items include integration testing of the baggage system and finishing immigration equipment.

## Thử vận hành để làm gì [en] What trial operations are for

Munich Airport International mô tả thử vận hành là **buổi diễn tập** giúp lộ vấn đề trước ngày mở để thiệt hại về tiền và uy tín nhỏ hơn. Các thử nghiệm mô phỏng cả hành trình hành khách: làm thủ tục, hành lý, an ninh, sân đỗ, cùng tích hợp giữa các hệ thống. Kịch bản gồm cả tình huống xấu như mất thẻ lên máy bay hay chuyến bay trễ làm phòng chờ chật. Đơn vị này nêu ví dụ sân bay Newark Terminal A: khoảng 30 đợt thử trong sáu tháng trước khi mở tháng 1/2023, dùng khoảng 3.000 túi hành lý thử. IATA cũng đặt thử vận hành tích hợp với mọi bên liên quan là một phần của ORAT.

[en] Munich Airport International describes trial operations as a **dress rehearsal** that surfaces problems before opening so financial and reputational damage is smaller. Trials simulate the whole passenger journey: check-in, baggage, security, apron, plus integration between systems. Scenarios include bad situations such as lost boarding passes or delayed flights crowding hold rooms. It cites Newark Terminal A: about 30 trials over six months before opening in January 2023, using about 3,000 trial bags. IATA also lists integrated trials with all stakeholders as part of ORAT.

## Terminal 5: khi thử chưa đủ [en] Terminal 5: when testing falls short

Terminal 5 ở Heathrow mở ngày 27/3/2008, sau sáu năm xây dựng, chi phí 4,3 tỷ bảng Anh, "đúng hạn và đúng ngân sách". Hệ thống hành lý gặp sự cố; riêng ngày đầu có 36.584 hành khách bị ảnh hưởng và British Airways cho biết 23.205 túi phải phân loại thủ công. Ủy ban Giao thông Hạ viện Anh kết luận phần lớn vấn đề do **trao đổi kém giữa chủ sở hữu và đơn vị vận hành**, cùng **đào tạo nhân viên và thử hệ thống kém**.

[en] Heathrow Terminal 5 opened on 27 March 2008 after six years of construction at a cost of £4.3bn, "on time and within budget". The baggage system failed; on the first day alone 36,584 passengers were affected and British Airways said 23,205 bags needed manual sorting. The House of Commons Transport Committee found most problems came from **poor communication between owner and operator**, and **poor staff training and system testing**.

| Việc cần làm [en] What to do | Lý do [en] Why | Nguồn [en] Basis |
|---|---|---|
| Dành thời gian thử riêng, tính bằng tháng [en] Reserve separate trial time, measured in months | Thông lệ quốc tế sáu đến mười hai tháng [en] International practice is six to twelve months | Dân trí [en] Dan Tri |
| Viết kịch bản gồm cả tình huống xấu [en] Write scenarios including bad cases | Thử cả mất thẻ, chuyến bay trễ [en] Trials cover lost passes, delayed flights | Munich Airport International |
| Đào tạo nhân viên trước khi thử [en] Train staff before trials | Terminal 5 nêu đào tạo kém là một nguyên nhân [en] Terminal 5 names poor training as a cause | Nghị viện Anh [en] UK Parliament |
| Trao đổi rõ giữa chủ đầu tư và đơn vị vận hành [en] Clear owner-operator communication | Terminal 5 nêu trao đổi kém là nguyên nhân [en] Terminal 5 names poor communication as a cause | Nghị viện Anh [en] UK Parliament |

[[visual:1]]

> **Lưu ý:** hai tình huống có quy mô và bối cảnh khác nhau. Bài không kết luận nguyên nhân chậm của Long Thành ngoài những gì Dân trí trích dẫn. Phần gợi ý cho đề xuất giải pháp là suy luận của biên tập viên, không phải kết luận của các nguồn.
>
> [en] **Note:** the two cases differ in scale and context. This article draws no conclusion on the cause of Long Thanh's delay beyond what Dan Tri quotes. The suggestions for solution proposals are the editor's own reasoning, not conclusions of the sources.
