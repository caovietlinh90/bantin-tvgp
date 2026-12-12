---
title: "Con số của nhà cung cấp chỉ dùng được sau khi hỏi rõ phạm vi, mốc so sánh và người đo"
dek: "Bốn công bố đầu tháng 12/2026 cho thấy một bộ câu hỏi ngắn giúp presale trích số liệu mà không hứa quá mức với khách hàng."
category: ky-nang
publishedAt: 2026-12-13T06:30:00+07:00
readMinutes: 5
tags: ["Presale", "ROI", "Đánh giá giải pháp", "PoC"]
en:
  title: "Vendor numbers are usable only after checking scope, baseline and who measured"
  dek: "Four early-December 2026 announcements show how a short set of questions lets presales cite figures without overpromising."
  keyPoints:
    - "Check what was measured, against which baseline, and by whom."
    - "Median and average can differ widely for the same service."
    - "Turn a vendor claim into a PoC hypothesis, never a contractual promise."
  implications:
    - "Label every self-reported figure in proposals."
    - "Agree the baseline with the customer before a pilot starts."
    - "Write success criteria into the PoC plan."
keyPoints:
  - "Luôn hỏi: đo cái gì, so với mốc nào và ai đo."
  - "Số trung vị và số trung bình của cùng một dịch vụ có thể chênh nhau nhiều lần."
  - "Biến tuyên bố của hãng thành giả thuyết cho PoC, không thành cam kết hợp đồng."
stats:
  - { value: "80%", label: "mức giảm thời gian lập bản đồ ERP cũ, Conduct tự công bố (10/12/2026)", label_en: "cut in legacy ERP mapping time, self-reported by Conduct (10 Dec 2026)" }
  - { value: "30–50%", label: "mức giảm thời gian xử lý hồ sơ khi thí điểm C-GOV, CMC tự công bố", label_en: "cut in case-processing time in the C-GOV pilot, self-reported by CMC" }
visuals:
  - type: bar
    title: "Điện cho một truy vấn ChatGPT (Wh), theo OpenAI"
    title_en: "Electricity per ChatGPT query (Wh), per OpenAI"
    unit: " Wh"
    data:
      - { label: "Trung vị", label_en: "Median", value: 0.33 }
      - { label: "Trung bình", label_en: "Average", value: 2.9 }
    source: "AI Weekly dẫn OpenAI, 10/12/2026"
  - type: flow
    title: "Từ tuyên bố đến cam kết"
    title_en: "From claim to commitment"
    steps:
      - { title: "Ghi nguồn", title_en: "Cite", text: "Ai công bố, ngày nào", text_en: "Who said it and when" }
      - { title: "Hỏi phạm vi", title_en: "Scope", text: "Tác vụ, dữ liệu, loại trừ", text_en: "Task, data, exclusions" }
      - { title: "Đo mốc", title_en: "Baseline", text: "Số hiện tại của khách", text_en: "Customer's current figure" }
      - { title: "PoC", title_en: "PoC", text: "Đo lại trên dữ liệu thật", text_en: "Re-measure on real data" }
      - { title: "Cam kết", title_en: "Commit", text: "Chỉ phần đã kiểm chứng", text_en: "Only what was verified" }
    source: "Đề xuất của bản tin"
implications:
  - "Trong hồ sơ, ghi rõ con số nào do nhà cung cấp tự công bố."
  - "Thống nhất cách đo và mốc hiện tại với khách trước khi chạy thử."
  - "Đưa tiêu chí đạt, không đạt vào kế hoạch PoC."
glossary:
  - { term: "PoC", meaning: "Proof of concept: thử nghiệm nhỏ để chứng minh giải pháp làm được việc." }
  - { term: "Baseline", meaning: "Số đo hiện trạng dùng làm mốc so sánh." }
  - { term: "Median", meaning: "Trung vị: giá trị đứng giữa, ít bị các trường hợp cực đoan kéo lệch." }
  - { term: "Average", meaning: "Trung bình cộng, dễ bị một số ít trường hợp rất lớn kéo lên." }
  - { term: "ROI", meaning: "Tỷ suất hoàn vốn đầu tư." }
sources:
  - title: "OpenAI publishes per-query water and power use for ChatGPT"
    url: "https://aiweekly.co/alerts/openai-publishes-per-query-water-and-power-use-for-chatgpt"
    publisher: "AI Weekly, 10/12/2026"
  - title: "Conduct raises $100M at $1.35B valuation to speed up ERP upgrades"
    url: "https://siliconangle.com/2026/12/10/conduct-raises-100m-at-1-35b-valuation-to-speed-up-erp-upgrades/"
    publisher: "SiliconANGLE, 10/12/2026"
  - title: "CMC mang gì đến Ngày hội Khởi nghiệp sáng tạo quốc gia 2026?"
    url: "https://cafef.vn/cmc-mang-gi-den-ngay-hoi-khoi-nghiep-sang-tao-quoc-gia-2026-188261212114533276.chn"
    publisher: "CafeF, 12/12/2026"
  - title: "TCS says AI cuts insurer research from weeks to minutes"
    url: "https://theoutpost.ai/news-story/tcs-says-its-new-ai-cuts-weeks-of-health-insurer-competitor-research-to-minutes-35052"
    publisher: "TheOutpost.ai, 12/12/2026"
  - title: "Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    publisher: "Anthropic, Claude Platform Docs"
---

## Con số hay chưa chắc là con số của khách hàng [en] A good number may not be your customer's number

Trong hồ sơ giải pháp, một tỷ lệ phần trăm đẹp rất dễ bị hiểu thành lời hứa. Bốn ví dụ được đưa tin trong các ngày 10–12/12/2026: **Conduct** nói giảm 80% thời gian lập bản đồ hệ thống ERP cũ; **CMC** nói nền tảng C-GOV thí điểm tại Lào Cai giảm 30–50% thời gian xử lý hồ sơ; **TCS**, hãng dịch vụ công nghệ Ấn Độ, nói công cụ phân tích đối thủ cho hãng bảo hiểm y tế rút việc vài tuần còn vài phút; và **OpenAI** công bố điện năng cho mỗi truy vấn ChatGPT.

[en] In a proposal, an attractive percentage is easily read as a promise. Four examples reported between 10 and 12 December 2026: **Conduct** says it cuts legacy ERP mapping time by 80%; **CMC** says its C-GOV platform, piloted in Lao Cai, cuts case-processing time by 30–50%; **TCS**, an Indian IT services firm, says its competitor analysis tool for health insurers turns weeks of work into minutes; and **OpenAI** published electricity use per ChatGPT query.

Cả bốn đều là số **do chính công ty đưa ra**. Riêng TCS, nguồn tin nói rõ số liệu đến từ buổi demo ra mắt và chưa có kiểm thử độc lập. Điều đó không có nghĩa số sai, chỉ có nghĩa ta chưa biết nó đúng trong điều kiện nào.

[en] All four are **reported by the companies themselves**. For TCS, the source says the figures come from its launch demo with no independent testing. That does not make them wrong; it means we do not yet know under which conditions they hold.

## Ba câu hỏi trước khi trích dẫn [en] Three questions before citing

**Đo cái gì?** Giảm 80% thời gian lập bản đồ không phải giảm 80% thời gian dự án. Theo SiliconANGLE, chính Conduct nói mức này có thể đưa tới giảm khoảng 30% chi phí dự án. Hai con số khác nhau về bản chất.

[en] **What was measured?** An 80% cut in mapping time is not an 80% cut in project time. SiliconANGLE reports Conduct itself says it can mean about a 30% cut in project costs. These are different quantities.

**So với mốc nào?** Mức giảm 30–50% thời gian xử lý hồ sơ phụ thuộc quy trình đang làm ra sao. Cơ quan đã số hóa tốt sẽ có ít dư địa hơn nơi còn làm giấy.

[en] **Against which baseline?** A 30–50% cut in processing time depends on the current process. A well-digitised agency has less room to improve than a paper-based one.

**Trung vị hay trung bình?** OpenAI cho biết truy vấn **trung vị** dùng 0,33 Wh, còn **trung bình** 2,9 Wh, hai con số chênh nhau nhiều lần. Trung bình bị một số ít truy vấn nặng kéo lên. Nếu khách dùng nhiều tác vụ dài, lấy số trung vị để ước tính sẽ thấp hơn thực tế. Dữ liệu này cũng chỉ phủ hơn một phần tư năng lực suy luận và không gồm huấn luyện hay API.

[en] **Median or average?** OpenAI says the **median** query uses 0.33 Wh while the **average** uses 2.9 Wh, a wide gap. A few heavy queries pull the average up. A customer running long tasks would be underestimated by the median. The data also covers just over a quarter of inference capacity and excludes training and API traffic.

[[visual:0]]

## Ghi nguồn đúng cách trong hồ sơ [en] Cite properly in the proposal

Mỗi con số nên đi kèm ba thông tin: **ai công bố**, **ngày nào** và **điều kiện đo** nếu nguồn có nêu. Nếu nguồn không nêu điều kiện, hãy viết thẳng như vậy thay vì tự đoán. Số lấy từ bài báo dẫn lại lời công ty nên được ghi là theo công ty, không ghi như kết quả khảo sát của tờ báo. Khi nguồn là bản demo hoặc dự án thí điểm, nêu rõ tính chất đó, vì quy mô nhỏ và dữ liệu chọn lọc có thể cho kết quả đẹp hơn vận hành thật.

[en] Each figure should carry three facts: **who reported it**, **when**, and the **measurement conditions** if the source gives them. If it does not, say so instead of guessing. A figure a news article attributes to a company should be cited as the company's claim, not as the publication's finding. If it comes from a demo or pilot, say that too, because small scale and selected data can look better than live operations.

Với khách hàng, câu nên chuẩn bị sẵn là: con số này đúng trong điều kiện của họ, còn điều kiện của anh chị khác ở đâu? Câu hỏi đó mở ra phần **khảo sát hiện trạng**, là việc đội tư vấn làm tốt hơn một trang quảng cáo.

[en] A useful line for customer meetings: this figure held under their conditions, so how do yours differ? It opens the **current-state assessment**, which a consulting team does far better than a brochure.

## Biến tuyên bố thành giả thuyết [en] Turn a claim into a hypothesis

Tài liệu hướng dẫn của Anthropic khuyên xác định **tiêu chí thành công** và cách kiểm thử trước khi tối ưu. Nguyên tắc đó dùng được cho mọi PoC: viết con số của hãng thành câu có thể kiểm chứng, ví dụ thời gian xử lý một loại hồ sơ giảm ít nhất một mức đã thống nhất, đo trên một số hồ sơ thật trong một khoảng thời gian định trước.

[en] Anthropic's guidance advises defining **success criteria** and tests before optimising. That applies to any PoC: rewrite the vendor figure as a testable statement, such as processing time for one case type falling by at least an agreed amount, measured on real files over a set period.

[[visual:1]]

| Cách viết nên tránh [en] Avoid | Cách viết nên dùng [en] Prefer |
|---|---|
| Giải pháp giảm 80% thời gian [en] The solution cuts time by 80% | Hãng công bố giảm 80% thời gian ở bước lập bản đồ [en] The vendor reports an 80% cut at the mapping step |
| Tiết kiệm ngay chi phí [en] Immediate cost savings | Mức tiết kiệm sẽ đo trong PoC [en] Savings will be measured in the PoC |
| Đã được chứng minh [en] Proven | Số từ demo, chưa kiểm thử độc lập [en] Demo figures, not independently tested |

Cách viết cẩn trọng không làm hồ sơ yếu đi. Nó cho khách thấy đội tư vấn **biết mình đang biết gì**, và bảo vệ AM khi nghiệm thu.

[en] Careful wording does not weaken a proposal. It shows the customer that the team **knows what it actually knows**, and protects the account manager at acceptance.
