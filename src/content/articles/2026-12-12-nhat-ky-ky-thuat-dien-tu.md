---
title: "Sổ nhật ký kỹ thuật điện tử là bước dọn dữ liệu phải làm trước khi nói đến bảo dưỡng dự đoán"
dek: "Emirates đã dùng eTechlog tự phát triển trên 79 máy bay, Condor chuyển cả đội bay sang giải pháp đóng gói. Hai lựa chọn khác nhau cho cùng một bài toán."
category: giai-phap
field: hang-khong
publishedAt: 2026-12-12T06:30:00+07:00
readMinutes: 6
tags: ["Hàng không", "eTechlog", "MRO", "Bảo dưỡng dự đoán"]
en:
  title: "The electronic technical log is the data clean-up that has to come before predictive maintenance"
  dek: "Emirates runs its in-house eTechlog on 79 aircraft, while Condor moved its whole fleet to a packaged product. Two different answers to the same problem."
  keyPoints:
    - "The electronic technical log replaces the paper page where crews record defects and engineers sign off."
    - "Regulator approval, electronic signatures and offline fallback decide the schedule more than the app does."
    - "IATA estimates integration with maintenance systems accounts for about half of the cost-benefit."
  implications:
    - "Start with the airline's paper flow: how many handovers and re-keying steps exist between the cockpit and the maintenance system."
    - "Put the regulator approval path, parallel run and revert-to-paper procedure in the project plan, not in an appendix."
    - "Price integration with the MRO/CAMO system as a major work package of its own."
    - "Position AI defect analysis as a second phase, once digital records are complete and consistent."
keyPoints:
  - "Sổ kỹ thuật điện tử thay trang giấy nơi tổ bay ghi hỏng hóc và kỹ thuật viên ký xác nhận."
  - "Phê duyệt của nhà chức trách, chữ ký điện tử và phương án khi mất kết nối quyết định tiến độ nhiều hơn bản thân ứng dụng."
  - "IATA ước tính tích hợp với hệ thống bảo dưỡng chiếm khoảng một nửa bài toán chi phí – lợi ích."
stats:
  - { value: "79", label: "máy bay Emirates đã dùng eTechlog (10/12/2026)", label_en: "Emirates aircraft using eTechlog (10 December 2026)" }
  - { value: "~60", label: "máy bay của Condor chuyển sang AMOSeTL, đi vào vận hành tháng 7/2026", label_en: "Condor aircraft on AMOSeTL, live in July 2026" }
  - { value: "≥50%", label: "giảm công nhập dữ liệu (IATA, 04/2024)", label_en: "reduction in data entry effort (IATA, April 2024)" }
  - { value: "6–12", label: "tháng triển khai điển hình (IATA)", label_en: "months for a typical implementation (IATA)" }
visuals:
  - type: bar
    title: "Emirates kỳ vọng cắt giảm mỗi năm khi triển khai toàn đội bay"
    title_en: "Expected annual savings for Emirates at full fleet deployment"
    unit: " triệu"
    data:
      - { label: "Tờ giấy", label_en: "Paper sheets", value: 1.8 }
      - { label: "Thao tác nhập tay", label_en: "Manual data entries", value: 1.6 }
    source: "Gulf News, 10/12/2026 (số hãng tự công bố)"
  - type: flow
    title: "Lộ trình triển khai theo gợi ý của IATA"
    title_en: "Implementation path suggested by IATA"
    steps:
      - { title: "Làm việc sớm với nhà chức trách", title_en: "Engage the regulator early", text: "Cập nhật suốt dự án", text_en: "Keep them informed throughout" }
      - { title: "Chọn thiết bị, nhà cung cấp", title_en: "Choose devices and supplier", text: "Tránh lệ thuộc một hãng chế tạo hay MRO", text_en: "Avoid lock-in to one OEM or MRO" }
      - { title: "Thay sổ kỹ thuật trước", title_en: "Replace the tech log first", text: "Thêm tính năng sau khi được duyệt", text_en: "Add features after approval" }
      - { title: "Chạy song song", title_en: "Parallel run", text: "Thống nhất thời gian với nhà chức trách", text_en: "Agree the duration with the regulator" }
      - { title: "Bỏ giấy làm bản chính", title_en: "Retire paper as primary", text: "Giấy vẫn là dự phòng hợp pháp", text_en: "Paper remains the legal backup" }
    source: "IATA, ELB/eTL Implementation Roadmap, 04/2024"
  - type: cards
    title: "Ba cách tiếp cận để so sánh"
    title_en: "Three approaches to compare"
    items:
      - { tag: "Tự phát triển", tag_en: "In-house", title: "Emirates eTechlog", text: "Kỹ thuật và IT của tập đoàn tự làm, dựng trên nền Airbus Skywise.", text_en: "Built by Emirates Engineering and Group IT on the Airbus Skywise platform." }
      - { tag: "Đóng gói", tag_en: "Packaged", title: "Condor – AMOSeTL", text: "Sản phẩm của Swiss-AS, ghi thẳng vào hệ thống bảo dưỡng AMOS.", text_en: "Swiss-AS product that writes directly into the AMOS maintenance system." }
      - { tag: "Hợp tác dữ liệu", tag_en: "Data partnership", title: "Vietnam Airlines – FPT – Skywise", text: "Đưa AI vào bảo dưỡng và khai thác; dữ liệu thuộc hãng bay. Không phải thông báo về eTechlog.", text_en: "AI in maintenance and operations with airline-owned data. Not an eTechlog announcement." }
    source: "Gulf News; Swiss-AS; Báo Đại biểu Nhân dân"
implications:
  - "Bắt đầu từ dòng giấy tờ của hãng: từ buồng lái đến hệ thống bảo dưỡng có bao nhiêu lần bàn giao và nhập lại."
  - "Đưa đường phê duyệt của nhà chức trách, giai đoạn chạy song song và quy trình quay về giấy vào kế hoạch chính, không để ở phụ lục."
  - "Dự toán tích hợp với hệ thống MRO/CAMO thành một gói việc lớn riêng."
  - "Đặt phân tích hỏng hóc bằng AI ở giai đoạn hai, khi hồ sơ số đã đầy đủ và nhất quán."
glossary:
  - { term: "eTechLog / ELB", meaning: "Sổ nhật ký kỹ thuật, nhật ký bay điện tử thay trang giấy trên tàu bay." }
  - { term: "MRO", meaning: "Bảo dưỡng, sửa chữa và đại tu máy bay." }
  - { term: "CAMO", meaning: "Tổ chức quản lý duy trì tính đủ điều kiện bay liên tục." }
  - { term: "EFB", meaning: "Túi bay điện tử: thiết bị, ứng dụng số hỗ trợ tổ bay." }
  - { term: "Deferred defect", meaning: "Hỏng hóc được phép hoãn sửa trong giới hạn quy định." }
  - { term: "Parallel run", meaning: "Giai đoạn chạy đồng thời giấy và điện tử để đối chiếu." }
sources:
  - title: "How Emirates is using UAE GCAA-approved eTechlog to transform aircraft maintenance"
    url: "https://gulfnews.com/business/aviation/how-emirates-is-using-uae-gcaa-approved-etechlog-to-transform-aircraft-maintenance-1.500779115"
    publisher: "Gulf News, 10/12/2026"
  - title: "Condor goes live with AMOSeTL"
    url: "https://swiss-as.com/news/condor-goes-live-amosetl"
    publisher: "Swiss-AS, 14/09/2026"
  - title: "A Roadmap for an Airline Implementation of Electronic Logbook / Technical Log"
    url: "https://www.iata.org/contentassets/fafa409c883d41198aeb87628c848851/elb-implementation-roadmap_master_final_2024_05_03.pdf"
    publisher: "IATA, bản 1, 04/2024"
  - title: "Vietnam Airlines hợp tác cùng FPT và Skywise thúc đẩy ứng dụng AI trong lĩnh vực hàng không"
    url: "https://daibieunhandan.vn/vietnam-airlines-hop-tac-cung-fpt-va-skywise-thuc-day-ung-dung-ai-trong-linh-vuc-hang-khong-10441873.html"
    publisher: "Báo Đại biểu Nhân dân, tin ngày 04/11/2026"
---

## Một trang giấy quyết định máy bay có được cất cánh [en] One sheet of paper decides whether an aircraft departs

**Sổ nhật ký kỹ thuật** là nơi tổ bay ghi hỏng hóc và nhiên liệu nạp, còn kỹ thuật viên ghi việc đã xử lý và ký cho phép bay tiếp. Khi sổ còn là giấy, trung tâm điều hành bảo dưỡng chỉ biết chắc nội dung khi trang giấy đến tay và được nhập lại vào hệ thống.

[en] The **technical log** is where crews record defects and fuel uplift, and where engineers note the fix and release the aircraft. While it is on paper, maintenance control only knows the contents for certain once the page arrives and is re-keyed into the system.

Ngày 10/12/2026, Gulf News đưa tin **Emirates**, hãng hàng không của Dubai, đã triển khai **eTechlog** trên 79 máy bay và mở rộng hằng tuần, được Tổng cục Hàng không dân dụng UAE phê duyệt. Tổ bay báo lỗi cho kỹ thuật ngay theo thời gian thực, kỳ vọng rút ngắn thời gian quay đầu và bớt lỗi do đọc chữ viết tay.

[en] On 10 December 2026, Gulf News reported that **Emirates**, the Dubai airline, has put **eTechlog** on 79 aircraft, adding more weekly, with approval from the UAE General Civil Aviation Authority. Crews report defects to engineering in real time, which the airline expects to speed turnarounds and reduce errors from handwriting.

[[visual:0]]

## Hai con đường: tự làm và mua đóng gói [en] Two routes: build or buy

Emirates tự phát triển cùng IT của tập đoàn, trên nền **Airbus Skywise**. **Condor**, hãng hàng không của Đức, chọn **AMOSeTL** của Swiss-AS: thiết bị lắp và nối với hệ thống bảo dưỡng AMOS từ tháng 12/2025, chạy song song với giấy, hoàn tất đào tạo bắt buộc cho phi công, tiếp viên và thợ máy cuối tháng 6/2026, đi vào vận hành tháng 7/2026 với khoảng 60 máy bay.

[en] Emirates built its system with Group IT on the **Airbus Skywise** platform. **Condor**, the German airline, chose Swiss-AS's **AMOSeTL**: devices were fitted and connected to the AMOS maintenance system in December 2025, ran alongside paper, mandatory training for pilots, cabin crew and mechanics finished by the end of June 2026, and it went live in July 2026 across about 60 aircraft.

[[visual:2]]

## Phần khó nằm ngoài ứng dụng [en] The hard part sits outside the app

Lộ trình của **IATA** (Hiệp hội Vận tải Hàng không Quốc tế) khuyên làm việc sớm với nhà chức trách để được chấp thuận bỏ giấy làm sổ chính, coi **chữ ký điện tử** là câu hỏi phê duyệt lớn nhất, và viết sẵn quy trình quay về giấy. Ứng dụng phải chạy được khi mất kết nối qua nhiều chặng, và trước mỗi chuyến bay phải để lại mặt đất một bản ghi, bằng số hoặc giấy.

[en] The roadmap from **IATA** (International Air Transport Association) advises engaging the regulator early to get approval for retiring paper as the primary log, treats **electronic signatures** as the biggest approval question, and calls for a written revert-to-paper procedure. The app must work offline across several sectors, and a copy, digital or paper, must be left on the ground before each flight.

[[visual:1]]

| Hạng mục [en] Work item | Câu hỏi cần trả lời [en] Question to answer | Rủi ro nếu bỏ qua [en] Risk if skipped |
|---|---|---|
| Phê duyệt [en] Approval | Nhà chức trách yêu cầu gì để bỏ giấy? [en] What does the regulator need to retire paper? | Phải duy trì hai hệ thống [en] Two systems run indefinitely |
| Tích hợp MRO [en] MRO integration | Dữ liệu vào hệ thống bảo dưỡng ra sao? [en] How does data reach the maintenance system? | Vẫn nhập tay ở mặt đất [en] Manual re-keying remains |
| Ngoại tuyến [en] Offline | Mất mạng thì bàn giao thế nào? [en] How is handover done without a network? | Chậm chuyến [en] Delayed departures |
| Đào tạo [en] Training | Ai phải hoàn tất trước ngày chạy thật? [en] Who must finish before go-live? | Ghi sai, ghi thiếu [en] Wrong or missing entries |

## Cơ hội tại Việt Nam [en] The opportunity in Vietnam

Theo tin ngày 04/11/2026, **Vietnam Airlines**, FPT và Skywise hợp tác đưa AI vào bảo dưỡng và khai thác, dữ liệu khai thác thuộc hãng bay. Bài này không tìm được nguồn xác nhận tình trạng dùng sổ kỹ thuật điện tử tại các hãng Việt Nam, nên đây là câu hỏi đầu tiên cần hỏi khi khảo sát. Emirates nói sẽ thêm AI để phát hiện lỗi lặp lại; thứ tự hợp lý vẫn là **hồ sơ số sạch trước, mô hình sau**.

[en] According to a report of 4 November 2026, **Vietnam Airlines**, FPT and Skywise are working together to bring AI into maintenance and operations, with the airline owning its operating data. We found no source confirming the status of electronic technical logs at Vietnamese airlines, so ask that first in discovery. Emirates says it will add AI to spot recurring defects; the sensible order remains **clean digital records first, models second**.

> **Lưu ý:** số liệu lợi ích của Emirates là kỳ vọng do hãng công bố; mức giảm công nhập liệu của IATA là ước tính chung, không phải cam kết cho một hãng cụ thể.
>
> [en] **Note:** Emirates' benefit figures are the airline's own expectations; IATA's data entry figure is a general estimate, not a commitment for any particular airline.
