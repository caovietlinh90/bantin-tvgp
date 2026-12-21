---
title: "Khi khảo sát khách hàng, hỏi rõ thời gian ngừng và lượng dữ liệu mất chấp nhận được (RTO, RPO) trước khi chọn kiến trúc dự phòng"
dek: "Sự cố lưu trữ Azure khoảng 11 giờ ngày 13–14/12/2026 là dịp tốt để hỏi lại khách hàng chịu ngừng được bao lâu, mất được bao nhiêu dữ liệu và chịu chi đến đâu."
category: ky-nang
publishedAt: 2026-12-15T06:30:00+07:00
readMinutes: 6
tags: ["RTO/RPO", "Khảo sát yêu cầu", "Dự phòng thảm họa", "Presale"]
en:
  title: "In discovery, ask how much downtime and data loss is acceptable (RTO, RPO) before choosing a recovery architecture"
  dek: "The roughly 11-hour Azure storage disruption of 13–14 December 2026 is a good moment to ask clients again how long they can be down, how much data they can lose and what they will pay."
  keyPoints:
    - "RTO is how fast a system must be restored; RPO is how much data loss is acceptable."
    - "AWS describes four recovery strategies, from backup and restore to multi-site active/active, with cost rising along the way."
    - "Targets need business sign-off and regular drills, not just a slide."
  implications:
    - "Add an RTO/RPO table by business process to every discovery template."
    - "Present two or three options with different cost and recovery levels instead of one design."
    - "Price recovery drills into the maintenance contract."
    - "Include a fallback communication channel for when the office suite itself is down."
keyPoints:
  - "RTO là thời gian tối đa để khôi phục hệ thống; RPO là lượng dữ liệu mất tối đa chấp nhận được."
  - "AWS mô tả bốn chiến lược, từ sao lưu rồi phục hồi đến chạy song song nhiều vùng, chi phí tăng dần."
  - "Mục tiêu phải được phía nghiệp vụ ký xác nhận và diễn tập định kỳ, không chỉ nằm trên slide."
stats:
  - value: "11 giờ"
    label: "khoảng thời gian gián đoạn một phần Azure Storage, 13–14/12/2026 (Gulf Business)"
    label_en: "approximate length of the partial Azure Storage disruption, 13–14 December 2026 (Gulf Business)"
  - value: "100×"
    label: "một nấc tin cậy thêm có thể đắt gấp 100 lần nấc trước (Google SRE)"
    label_en: "an extra increment of reliability may cost 100 times the previous one (Google SRE)"
  - value: "99,99%"
    label: "mức trên đó Microsoft xếp cho tầng tối quan trọng trong bảng ví dụ"
    label_en: "availability above which Microsoft's example places the mission-critical tier"
visuals:
  - type: flow
    title: "Năm bước chốt mục tiêu khôi phục"
    title_en: "Five steps to agree recovery targets"
    steps:
      - { title: "Liệt kê luồng việc", title_en: "List user flows", text: "Ai dùng, làm gì, ngừng thì sao", text_en: "Who uses it, for what, what breaks" }
      - { title: "Phân tầng", title_en: "Tier them", text: "Theo tác động kinh doanh", text_en: "By business impact" }
      - { title: "Chốt RTO/RPO", title_en: "Set RTO/RPO", text: "Phía nghiệp vụ ký xác nhận", text_en: "Business owners sign off" }
      - { title: "Chọn chiến lược", title_en: "Pick a strategy", text: "Đối chiếu với ngân sách", text_en: "Check against budget" }
      - { title: "Diễn tập", title_en: "Drill", text: "Khôi phục thử, đo thời gian thực", text_en: "Restore for real and time it" }
  - type: cards
    title: "Bốn chiến lược khôi phục trên đám mây"
    title_en: "Four cloud recovery strategies"
    items:
      - { tag: "Rẻ nhất", tag_en: "Cheapest", title: "Backup and restore", text: "Sao lưu, khi sự cố mới dựng lại hạ tầng", text_en: "Back up, rebuild infrastructure when needed" }
      - { tag: "Lõi bật sẵn", tag_en: "Core running", title: "Pilot light", text: "Dữ liệu nhân bản liên tục, máy chủ ứng dụng để tắt", text_en: "Data replicates continuously, app servers stay off" }
      - { tag: "Thu nhỏ", tag_en: "Scaled down", title: "Warm standby", text: "Bản thu nhỏ chạy sẵn, nhận tải ngay rồi mở rộng", text_en: "A smaller live copy takes traffic, then scales" }
      - { tag: "Đắt nhất", tag_en: "Costliest", title: "Multi-site active/active", text: "Nhiều vùng cùng phục vụ, khôi phục gần như tức thì", text_en: "Several regions serve at once, near-zero recovery" }
    source: "AWS, Disaster Recovery of Workloads on AWS"
implications:
  - "Đưa bảng RTO/RPO theo từng quy trình nghiệp vụ vào mẫu khảo sát."
  - "Trình bày hai đến ba phương án với mức chi phí và khả năng khôi phục khác nhau, thay vì một thiết kế duy nhất."
  - "Tính chi phí diễn tập khôi phục vào hợp đồng bảo trì."
  - "Chuẩn bị kênh liên lạc dự phòng cho trường hợp chính bộ công cụ văn phòng bị gián đoạn."
glossary:
  - { term: "RTO", meaning: "Recovery time objective: thời gian tối đa để khôi phục hệ thống sau gián đoạn." }
  - { term: "RPO", meaning: "Recovery point objective: lượng dữ liệu mất tối đa chấp nhận được, tính theo thời gian." }
  - { term: "SLO", meaning: "Mục tiêu mức dịch vụ, ví dụ tỷ lệ sẵn sàng." }
  - { term: "Error budget", meaning: "Phần không tin cậy được phép, bằng 100% trừ SLO." }
  - { term: "Failover", meaning: "Chuyển sang hệ thống dự phòng khi hệ thống chính lỗi." }
  - { term: "Runbook", meaning: "Tài liệu từng bước để xử lý một tình huống vận hành." }
sources:
  - title: "Disaster recovery options in the cloud"
    url: "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
    publisher: "AWS (truy cập 15/12/2026)"
  - title: "Disaster recovery – Azure Well-Architected Framework"
    url: "https://learn.microsoft.com/en-us/azure/well-architected/design-guides/disaster-recovery"
    publisher: "Microsoft Learn (truy cập 15/12/2026)"
  - title: "Embracing Risk – Site Reliability Engineering"
    url: "https://sre.google/sre-book/embracing-risk/"
    publisher: "Google (truy cập 15/12/2026)"
  - title: "Microsoft says Azure outage broadly mitigated after disruption across multiple regions"
    url: "https://gulfbusiness.com/en/2026/tech/microsoft-says-azure-outage-broadly-mitigated-after-disruption-across-multiple-regions/"
    publisher: "Gulf Business, 14/12/2026"
---

## Một câu hỏi thường bị hỏi muộn [en] A question asked too late

Theo thông báo sự cố của Microsoft được Gulf Business dẫn lại, một phần hạ tầng **Azure Storage** ở nhiều khu vực bị gián đoạn từ 17:30 UTC ngày 13/12/2026 đến 04:30 UTC ngày 14/12/2026. Những sự cố như vậy không hiếm đến mức bỏ qua được. Câu hỏi của người tư vấn không phải nhà cung cấp nào không bao giờ lỗi, mà là khi lỗi, khách hàng **chịu được đến đâu**.

[en] According to Microsoft's incident notice as reported by Gulf Business, part of **Azure Storage** in multiple regions was disrupted from 17:30 UTC on 13 December 2026 to 04:30 UTC on 14 December 2026. Such events are not rare enough to ignore. The adviser's question is not which provider never fails, but **how much the client can tolerate** when one does.

## Hai con số cần chốt [en] Two numbers to agree

**RTO** là hệ thống phải chạy lại sau bao lâu. **RPO** là được phép mất bao nhiêu dữ liệu, từ đó suy ra tần suất sao lưu hoặc nhân bản. Hướng dẫn Well-Architected của Microsoft khuyên xếp hạng từng tải công việc hoặc luồng người dùng theo tác động kinh doanh, ghi rõ ai phụ thuộc và điều gì xảy ra nếu nó ngừng, rồi để **phía nghiệp vụ ký xác nhận**. Mục tiêu phải dựa trên hậu quả thật, không phải ý kiến kỹ thuật.

[en] **RTO** is how soon the system must be running again. **RPO** is how much data may be lost, which sets backup or replication frequency. Microsoft's Well-Architected guidance advises ranking each workload or user flow by business impact, recording who depends on it and what happens if it stops, then getting **business stakeholders to sign off**. Targets should rest on real consequences, not technical opinion.

[[visual:0]]

## Bảng phân tầng để mở đầu trao đổi [en] A tiering table to open the conversation

Bảng dưới là ví dụ của Microsoft, dùng làm điểm xuất phát chứ không phải chuẩn bắt buộc. Cột ví dụ nên được thay bằng quy trình của chính khách hàng: thanh toán, bồi thường, điều hành khai thác, kho.

[en] The table below is Microsoft's example, a starting point rather than a mandatory standard. Replace the example column with the client's own processes: payments, claims, flight operations, warehousing.

| Tầng [en] Tier | SLO | RTO / RPO | Chiến lược thường gặp [en] Typical strategy |
|---|---|---|---|
| 0 – Tối quan trọng [en] Mission critical | >99,99% [en] >99.99% | Vài giây / gần bằng không [en] Seconds / near zero | Chạy song song nhiều vùng [en] Active-active, multi-region |
| 1 – Quan trọng [en] Business critical | ~99,95% [en] ~99.95% | Vài phút [en] Minutes | Song song hoặc chờ nóng [en] Active-active or warm standby |
| 2 – Vận hành [en] Business operational | ~99,9% [en] ~99.9% | Vài giờ [en] Hours | Chờ ấm hoặc nguội [en] Warm or cold standby |
| 3 – Hành chính [en] Administrative | <99,9% [en] <99.9% | RTO vài giờ đến vài ngày, RPO vài giờ [en] RTO hours to days, RPO hours | Sao lưu rồi phục hồi [en] Backup and restore |

## Gắn mục tiêu với tiền [en] Tie targets to money

[[visual:1]]

AWS lưu ý ngay cả phương án **active/active** vẫn cần bản sao lưu, vì dữ liệu hỏng sẽ được nhân bản sang mọi vùng. Sách Site Reliability Engineering của Google đưa một phép cân đơn giản: với doanh thu 1 triệu USD, nâng mức sẵn sàng từ 99,9% lên 99,99% đáng giá khoảng 900 USD; chỉ nên làm nếu chi phí thấp hơn con số đó. Con số thật của khách hàng sẽ khác, nhưng cách đặt câu hỏi dùng lại được.

[en] AWS notes that even **active/active** still needs backups, because corrupted data replicates to every region. Google's Site Reliability Engineering book offers a simple test: on $1 million of revenue, moving from 99.9% to 99.99% availability is worth about $900, so it is only worthwhile if it costs less. A client's real figures will differ, but the way of asking carries over.

Khi trình bày phương án, nên đặt ba cột cạnh nhau: khả năng khôi phục, chi phí hằng tháng và việc khách hàng phải tự làm khi sự cố xảy ra. **Pilot light** rẻ hơn vì máy chủ ứng dụng để tắt, nhưng phải có bước bật lên; **warm standby** tốn hơn đổi lại nhận tải ngay. Với phương án sao lưu rồi phục hồi, AWS khuyên dùng **hạ tầng dưới dạng mã** để dựng lại, nếu không thời gian khôi phục có thể vượt RTO. Đây là hạng mục hay bị bỏ khỏi dự toán. Người tư vấn cũng nên hỏi hệ thống nào phụ thuộc lẫn nhau, vì một ứng dụng khôi phục nhanh vẫn vô dụng nếu dịch vụ đăng nhập hay đường tích hợp của nó chưa chạy lại.

[en] When presenting options, place three things side by side: recovery capability, monthly cost and what the client's own staff must do during an incident. **Pilot light** is cheaper because application servers stay off, but they must be switched on; **warm standby** costs more and takes traffic immediately. For backup and restore, AWS advises **infrastructure as code** for rebuilding, otherwise recovery time may exceed the RTO. This item is often left out of estimates. Advisers should also ask which systems depend on each other: a quickly restored application is useless if its sign-in service or integrations are still down.

## Diễn tập mới biết có đạt không [en] Only drills show whether you meet them

AWS và Microsoft đều nhấn mạnh **kiểm thử định kỳ**. Microsoft gợi ý diễn tập khôi phục từ bản sao lưu hằng quý, ghi thời gian thực tế rồi so với RTO, và chuẩn bị **kế hoạch truyền thông** gồm ai được quyền kích hoạt, kênh chính, kênh dự phòng và mẫu thông báo viết sẵn. Sự cố Microsoft 365 ngày 14/12/2026 ảnh hưởng Teams cho thấy kênh dự phòng không nên nằm trên cùng hạ tầng.

[en] Both AWS and Microsoft stress **regular testing**. Microsoft suggests quarterly restore drills, logging the actual time against the RTO, and a **communication plan** stating who can activate recovery, primary and backup channels and prepared message templates. The 14 December 2026 Microsoft 365 outage affecting Teams shows the backup channel should not sit on the same infrastructure.

> **Lưu ý:** đừng hứa "không gián đoạn". Hãy ghi rõ kịch bản nào được bao phủ, kịch bản nào khách hàng chấp nhận rủi ro.
>
> [en] **Note:** do not promise "no downtime". State which scenarios are covered and which risks the client accepts.
