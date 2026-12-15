---
title: "Sự cố IndiGo cho thấy check-in dự phòng mới là nửa bài toán, nửa còn lại là điều hành gián đoạn"
dek: "IndiGo bật được check-in dự phòng trong đêm 13/12/2026 nhưng vẫn hủy 287 chuyến ngày 14/12. Với hãng bay và sân bay, đề bài tư vấn cần gồm quy trình thủ công, phụ thuộc bên thứ ba và khôi phục lịch bay."
category: giai-phap
field: hang-khong
publishedAt: 2026-12-16T06:30:00+07:00
readMinutes: 6
tags: ["Hàng không", "Liên tục kinh doanh", "Điều hành khai thác", "Azure", "Check-in"]
en:
  title: "The IndiGo outage shows backup check-in is only half the job; disruption management is the other half"
  dek: "IndiGo had backup check-in running overnight on 13 December 2026 and still cancelled 287 flights on 14 December. For airlines and airports, the advisory scope has to include manual procedures, third-party dependencies and schedule recovery."
  keyPoints:
    - "IndiGo cancelled 287 of 2,253 scheduled flights on 14 December 2026; 51,264 passengers were affected."
    - "Its main systems were back around 06:00 India time, but flight operations took much of the day to stabilise."
    - "India's regulator had issued a circular on 10 December 2026 requiring manual or offline procedures and fixed outage reporting deadlines."
  implications:
    - "Open with a dependency map: which passenger and flight processes stop if one cloud region or one vendor fails."
    - "Separate two recovery targets in the proposal: time to restore the system and time to restore the schedule."
    - "Scope a disruption management module for the operations control center: re-accommodation, crew legality and passenger messaging."
    - "Price a yearly drill of manual check-in, boarding and weight-and-balance as a service line."
keyPoints:
  - "IndiGo hủy 287 trong 2.253 chuyến theo lịch ngày 14/12/2026; 51.264 hành khách bị ảnh hưởng."
  - "Hệ thống chính trở lại khoảng 06:00 giờ Ấn Độ, nhưng việc điều hành chuyến bay cần phần lớn ngày hôm đó để ổn định."
  - "Cơ quan quản lý Ấn Độ đã ra thông tư ngày 10/12/2026 yêu cầu có quy trình thủ công hoặc offline và thời hạn báo cáo sự cố."
stats:
  - value: "287"
    label: "chuyến IndiGo hủy ngày 14/12/2026, trên 2.253 chuyến theo lịch"
    label_en: "IndiGo flights cancelled on 14 December 2026, out of 2,253 scheduled"
  - value: "51.264"
    label: "hành khách bị ảnh hưởng (Bộ Hàng không Dân dụng Ấn Độ)"
    label_en: "passengers affected (India's Ministry of Civil Aviation)"
  - value: "2 giờ"
    label: "hạn báo cáo sự cố CNTT đáng kể theo thông tư DGCA ngày 10/12/2026 (Travel Market News)"
    label_en: "deadline to report a significant IT outage under the DGCA circular of 10 December 2026 (Travel Market News)"
visuals:
  - type: flow
    title: "Diễn biến đêm 13 và ngày 14/12/2026, giờ Ấn Độ"
    title_en: "Timeline of 13–14 December 2026, India time"
    steps:
      - { title: "Khoảng 22:50, 13/12", title_en: "About 22:50, 13 Dec", text: "Azure Storage bắt đầu lỗi", text_en: "Azure Storage fault begins" }
      - { title: "Trước 00:30, 14/12", title_en: "By 00:30, 14 Dec", text: "IndiGo bật check-in dự phòng", text_en: "IndiGo activates backup check-in" }
      - { title: "Khoảng 06:00", title_en: "About 06:00", text: "Hệ thống của IndiGo trở lại", text_en: "IndiGo's systems come back" }
      - { title: "Khoảng 10:00", title_en: "About 10:00", text: "Kết thúc khung sự cố Microsoft ghi nhận", text_en: "End of Microsoft's impact window" }
      - { title: "Tối 14/12", title_en: "Evening, 14 Dec", text: "Hãng nói không dự kiến hủy thêm đáng kể", text_en: "Airline expects no further significant cancellations" }
    source: "IndMoney; Travel Market News; The American Bazaar"
  - type: cards
    title: "Bốn lớp của một đề xuất liên tục khai thác"
    title_en: "Four layers of an operational continuity proposal"
    items:
      - { tag: "Lớp 1", tag_en: "Layer 1", title: "Hệ thống", title_en: "Systems", text: "Dự phòng vùng, check-in dự phòng, sao chép dữ liệu", text_en: "Regional failover, backup check-in, data replication" }
      - { tag: "Lớp 2", tag_en: "Layer 2", title: "Quy trình thủ công", title_en: "Manual procedures", text: "Check-in, lên máy bay, hành lý, cân bằng trọng tải khi mất hệ thống", text_en: "Check-in, boarding, baggage, weight and balance without systems" }
      - { tag: "Lớp 3", tag_en: "Layer 3", title: "Điều hành gián đoạn", title_en: "Disruption management", text: "Xếp lại chuyến, tổ bay, tàu bay và hành khách", text_en: "Re-planning flights, crews, aircraft and passengers" }
      - { tag: "Lớp 4", tag_en: "Layer 4", title: "Báo cáo và hợp đồng", title_en: "Reporting and contracts", text: "Báo cáo nhà chức trách, SLA và nghĩa vụ của nhà cung cấp", text_en: "Regulatory reports, SLAs and vendor obligations" }
implications:
  - "Mở đầu bằng bản đồ phụ thuộc: quy trình hành khách và chuyến bay nào dừng nếu một vùng đám mây hoặc một nhà cung cấp gặp sự cố."
  - "Tách hai mục tiêu khôi phục trong đề xuất: thời gian khôi phục hệ thống và thời gian khôi phục lịch bay."
  - "Đưa vào phạm vi một mô-đun điều hành gián đoạn cho trung tâm điều hành khai thác: xếp lại hành khách, giới hạn giờ làm của tổ bay, thông báo cho khách."
  - "Báo giá buổi diễn tập hằng năm cho check-in, lên máy bay và cân bằng trọng tải thủ công như một hạng mục dịch vụ."
glossary:
  - { term: "DCS", meaning: "Departure control system: hệ thống kiểm soát khởi hành, xử lý check-in, lên máy bay và trọng tải." }
  - { term: "OCC", meaning: "Operations control center: trung tâm điều hành khai thác của hãng bay." }
  - { term: "IROPS", meaning: "Irregular operations: khai thác bất thường do thời tiết, kỹ thuật hoặc sự cố hệ thống." }
  - { term: "Weight and balance", meaning: "Tính trọng lượng và trọng tâm máy bay trước khi cất cánh." }
  - { term: "Re-accommodation", meaning: "Bố trí lại hành khách sang chuyến bay khác." }
  - { term: "DGCA", meaning: "Tổng cục Hàng không Dân dụng Ấn Độ, cơ quan quản lý an toàn hàng không." }
sources:
  - title: "Microsoft outage disrupts IndiGo flights, affecting more than 51,000 passengers"
    url: "https://americanbazaaronline.com/2026/12/14/microsoft-outage-disrupts-indigo-flights-494508/"
    publisher: "The American Bazaar, 14/12/2026"
  - title: "IndiGo Flights Cancelled: Microsoft Azure Outage Hits 287"
    url: "https://travelmarketnews.com/indigo-flights-cancelled-microsoft-azure-outage-dgca-december-2026"
    publisher: "Travel Market News (truy cập 16/12/2026)"
  - title: "Microsoft Azure Outage: Timeline, IndiGo Impact and What Investors Should Watch"
    url: "https://www.indmoney.com/blog/us-stocks/microsoft-azure-outage-indigo-flight-cancellations"
    publisher: "INDmoney (truy cập 16/12/2026)"
---

## Chuyện gì đã xảy ra [en] What happened

**IndiGo** là hãng hàng không lớn nhất Ấn Độ, chạy hệ thống đặt chỗ và check-in trên đám mây **Microsoft Azure**. Đêm 13/12/2026, một phần hạ tầng Azure Storage ở nhiều vùng gặp lỗi, kéo theo máy ảo và cơ sở dữ liệu phụ thuộc. Microsoft cho biết điều tra ban đầu không thấy dấu hiệu tấn công mạng và lần lỗi về phần mềm quản lý máy chủ phía sau dịch vụ lưu trữ.

[en] **IndiGo** is India's largest airline and runs its reservation and check-in systems on **Microsoft Azure**. On the night of 13 December 2026, part of Azure Storage failed across several regions, taking dependent virtual machines and databases with it. Microsoft said its initial investigation found no sign of a cyberattack and traced the fault to software that manages the servers behind the storage service.

Hãng phản ứng khá nhanh: **check-in dự phòng** chạy trước 00:30 giờ Ấn Độ ngày 14/12, hệ thống chính trở lại khoảng 06:00. Dù vậy, 287 trong 2.253 chuyến theo lịch ngày hôm đó bị hủy. Bộ Hàng không Dân dụng Ấn Độ cho biết 51.264 hành khách bị ảnh hưởng; tại thời điểm cập nhật buổi chiều, 31.134 người đã được xếp chuyến khác và 3.497 người chọn hoàn tiền.

[en] The airline reacted fairly quickly: **backup check-in** was running by 00:30 India time on 14 December and the main systems were back around 06:00. Even so, 287 of that day's 2,253 scheduled flights were cancelled. India's civil aviation ministry said 51,264 passengers were affected; as of its afternoon update, 31,134 had been rebooked and 3,497 had chosen refunds.

[[visual:0]]

## Vì sao hệ thống lên rồi mà chuyến vẫn hủy [en] Why flights were still cancelled after systems returned

Lịch bay là một chuỗi. Máy bay lỡ chặng buổi sáng sẽ kéo trễ các chặng sau, tổ bay chạm giới hạn giờ làm, cửa ra và bãi đỗ bị chiếm. Theo INDmoney, IndiGo chủ động hủy chuyến để chặn độ trễ lan ra toàn mạng. Đó là quyết định của **trung tâm điều hành khai thác (OCC)**, và chất lượng quyết định phụ thuộc vào công cụ **điều hành gián đoạn** nhiều hơn vào hệ thống check-in.

[en] A flight schedule is a chain. An aircraft that misses its morning leg delays the later ones, crews hit duty-time limits, and gates and stands stay occupied. According to INDmoney, IndiGo cancelled flights deliberately to stop delays spreading across its network. That is a decision for the **operations control center (OCC)**, and its quality depends more on **disruption management** tools than on the check-in system.

| Câu hỏi [en] Question | Ai trả lời [en] Who owns it | Hệ thống liên quan [en] Systems involved |
|---|---|---|
| Khách lên máy bay bằng cách nào khi mất hệ thống [en] How do passengers board without systems | Dịch vụ mặt đất [en] Ground operations | **DCS** dự phòng, mẫu giấy [en] Backup **DCS**, paper forms |
| Chuyến nào hủy, chuyến nào giữ [en] Which flights to cancel or keep | OCC | Điều phối tàu bay, tổ bay [en] Aircraft and crew scheduling |
| Khách bị ảnh hưởng đi chuyến nào [en] Where affected passengers go | Thương mại và chăm sóc khách [en] Commercial and customer service | Đặt chỗ, **re-accommodation**, thông báo [en] Reservations, **re-accommodation**, messaging |
| Báo cáo gì, cho ai, khi nào [en] What to report, to whom, by when | Tuân thủ và CNTT [en] Compliance and IT | Nhật ký sự cố, giám sát [en] Incident logs, monitoring |

## Nhà chức trách đã bắt đầu quy định [en] The regulator has already moved

Ba ngày trước sự cố, ngày 10/12/2026, **DGCA** của Ấn Độ ra thông tư về gián đoạn hệ thống CNTT. Theo Travel Market News, hãng bay phải duy trì **quy trình thủ công hoặc offline** cho check-in, lên máy bay, hành lý và giấy tờ cân bằng trọng tải, xác định các nhà cung cấp CNTT trọng yếu, báo sự cố đáng kể trong 2 giờ, nộp báo cáo sơ bộ trong 24 giờ và báo cáo nguyên nhân gốc trong 7 ngày.

[en] Three days before the outage, on 10 December 2026, India's **DGCA** issued a circular on IT disruptions. According to Travel Market News, airlines must maintain **manual or offline procedures** for check-in, boarding, baggage and weight-and-balance paperwork, identify critical IT providers, report significant outages within 2 hours, file a preliminary report within 24 hours and a root-cause report within 7 days.

Rủi ro cũng không riêng một đám mây. Cùng nguồn cho biết ngày 09/12/2026, một lỗi ở hệ thống do Amadeus cung cấp khiến Japan Airlines hủy 116 chuyến nội địa, ảnh hưởng 14.154 hành khách; Amadeus liên hệ sự cố với một thay đổi cấu hình hạ tầng.

[en] Nor is the risk specific to one cloud. The same source reports that on 9 December 2026 a fault in Amadeus-supplied systems forced Japan Airlines to cancel 116 domestic flights, affecting 14,154 passengers; Amadeus linked it to an infrastructure configuration change.

## Đề bài cho hãng bay và sân bay Việt Nam [en] What to propose to Vietnamese airlines and airports

Chúng tôi chưa thấy nguồn nào cho biết hãng bay Việt Nam bị ảnh hưởng bởi sự cố này. Nhưng câu hỏi khảo sát thì dùng được ngay với hãng bay, công ty phục vụ mặt đất và cảng hàng không: nếu nhà cung cấp check-in hoặc vùng đám mây chính ngừng sáu giờ vào cao điểm Tết, bao nhiêu chuyến giữ được và ai ra quyết định.

[en] We have seen no source saying a Vietnamese airline was affected. But the discovery question works immediately with airlines, ground handlers and airport operators: if the check-in provider or the primary cloud region went down for six hours during the Tet peak, how many flights could still operate and who would make the call?

[[visual:1]]

> **Lưu ý khi dùng số liệu:** con số chuyến chậm khác nhau tùy thời điểm lấy dữ liệu FlightAware (699 và 812 trong các nguồn), nên bài chỉ dùng số chuyến hủy và số khách do hãng và bộ công bố. Nguyên nhân của Microsoft mới là kết quả điều tra sơ bộ.
>
> [en] **Note on the data:** delay counts differ with when FlightAware data was pulled (699 and 812 across sources), so this piece uses only cancellation and passenger figures from the airline and ministry. Microsoft's explanation is still a preliminary finding.
