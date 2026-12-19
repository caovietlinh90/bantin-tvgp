---
title: "Mô hình trọng số mở cho phép tự vận hành AI tại chỗ, nhưng chi phí chuyển sang hạ tầng và trách nhiệm vận hành"
dek: "Phân biệt trọng số mở với mã nguồn mở, và cách cân nhắc giữa gọi API và tự chạy mô hình khi khách hàng đòi kiểm soát dữ liệu, giảm phụ thuộc một nhà cung cấp."
category: kien-thuc
publishedAt: 2026-12-20T06:30:00+07:00
readMinutes: 7
tags: ["Mô hình trọng số mở", "Triển khai tại chỗ", "Open source AI", "Hạ tầng AI", "Quản trị AI"]
en:
  title: "Open-weight models make on-premises AI possible, but the cost moves to infrastructure and operations"
  dek: "Telling open weights apart from open source, and how to weigh calling an API against self-hosting when a client wants data control and less dependence on one vendor."
  keyPoints:
    - "Open weights means the trained parameters can be downloaded. It is not the same as open source AI, which the OSI defines through four freedoms and access to the preferred form for making modifications."
    - "Self-hosting trades per-token fees for GPUs, engineering and security work. Mistral's December 2026 previews show the scale: one H100 for the 95B Nano, eight H100s for the 422B Flash."
    - "Demand for control is real: in an EY survey of 504 US leaders, 85% called reliance on a single AI vendor a significant risk."
  implications:
    - "Ask the client why they want self-hosting before sizing: data residency, regulation, cost at volume or vendor risk each lead to different answers."
    - "Read the license of every model before quoting. The press reports on Mistral's previews did not state it."
    - "Quote GPUs, engineering time, monitoring and security as separate lines, next to the API alternative."
    - "Keep the application layer portable so the model can be swapped; that addresses vendor risk even if the client stays on an API."
keyPoints:
  - "Trọng số mở nghĩa là có thể tải các tham số đã huấn luyện. Điều đó khác với AI mã nguồn mở theo định nghĩa của OSI, vốn đòi bốn quyền tự do và quyền tiếp cận dạng ưu tiên để sửa đổi hệ thống."
  - "Tự vận hành đổi phí theo token lấy GPU, nhân lực kỹ thuật và công việc bảo mật. Bản xem trước tháng 12/2026 của Mistral cho thấy quy mô: một H100 cho Nano 95 tỷ tham số, tám H100 cho Flash 422 tỷ tham số."
  - "Nhu cầu kiểm soát là có thật: trong khảo sát EY với 504 lãnh đạo Mỹ, 85% coi việc phụ thuộc một nhà cung cấp AI là rủi ro đáng kể."
stats:
  - { value: "85%", label: "lãnh đạo coi phụ thuộc một nhà cung cấp AI là rủi ro đáng kể (EY US AI Pulse, 504 người, Mỹ)", label_en: "of leaders call reliance on a single AI vendor a significant risk (EY US AI Pulse, 504 respondents, US)" }
  - { value: "52% → 28%", label: "tỷ lệ chiến lược ưu tiên mô hình đóng độc quyền sau hai năm (EY, qua Fortune)", label_en: "share of closed-proprietary-first strategies over two years (EY, via Fortune)" }
  - { value: "1 GPU", label: "Mistral 5 Nano (95 tỷ tham số) chạy trên một NVIDIA H100 (TechCrunch, 17/12/2026)", label_en: "Mistral 5 Nano (95B parameters) runs on a single NVIDIA H100 (TechCrunch, 17 December 2026)" }
  - { value: "8 GPU", label: "Mistral 5 Flash (422 tỷ tham số) cần tám H100 (TechCrunch, 17/12/2026)", label_en: "Mistral 5 Flash (422B parameters) needs eight H100s (TechCrunch, 17 December 2026)" }
visuals:
  - type: cards
    title: "Ba cách một mô hình có thể được “mở”"
    title_en: "Three ways a model can be “open”"
    items:
      - { tag: "Dịch vụ", tag_en: "Service", title: "API đóng", title_en: "Closed API", text: "Chỉ gọi qua dịch vụ của nhà cung cấp, không có tham số", text_en: "Only called through the vendor's service; no parameters" }
      - { tag: "Tải về", tag_en: "Download", title: "Trọng số mở", title_en: "Open weights", text: "Tải tham số về chạy riêng; điều khoản do giấy phép quy định", text_en: "Download the parameters and run them yourself; terms set by the license" }
      - { tag: "Định nghĩa OSI", tag_en: "OSI definition", title: "AI mã nguồn mở", title_en: "Open source AI", text: "Bốn quyền tự do: dùng, nghiên cứu, sửa đổi, chia sẻ", text_en: "Four freedoms: use, study, modify, share" }
  - type: bar
    title: "Số GPU NVIDIA H100 để chạy hai mô hình Mistral 5 xem trước"
    title_en: "NVIDIA H100 GPUs needed to run the two Mistral 5 previews"
    unit: "GPU"
    data:
      - { label: "Nano (95 tỷ tham số)", label_en: "Nano (95B parameters)", value: 1 }
      - { label: "Flash (422 tỷ tham số)", label_en: "Flash (422B parameters)", value: 8 }
    source: "TechCrunch, 17/12/2026. Flash cũng có thể chạy trên bốn H200 hoặc hai B200/B300."
  - type: bar
    title: "Ưu tiên của lãnh đạo AI tại Mỹ"
    title_en: "Priorities of US AI leaders"
    unit: "%"
    data:
      - { label: "Coi phụ thuộc một nhà cung cấp là rủi ro đáng kể", label_en: "Call single-vendor reliance a significant risk", value: 85 }
      - { label: "Ưu tiên bảo mật, tuân thủ hơn tốc độ ra thị trường", label_en: "Prioritise security and compliance over speed to market", value: 69 }
      - { label: "Ưu tiên kiểm soát dữ liệu hơn tốc độ triển khai", label_en: "Prioritise data control over deployment speed", value: 64 }
      - { label: "Ưu tiên khả năng kiểm toán hơn cấu hình ít bảo trì", label_en: "Prioritise auditability over low-maintenance setups", value: 60 }
    source: "EY US AI Pulse, 504 người ra quyết định tại Mỹ, qua Fortune 16/12/2026"
  - type: flow
    title: "Quy trình cân nhắc trước khi chọn tự vận hành"
    title_en: "A decision path before choosing to self-host"
    steps:
      - { title: "Làm rõ lý do", title_en: "Clarify the reason", text: "Dữ liệu, quy định, chi phí hay rủi ro nhà cung cấp", text_en: "Data, regulation, cost or vendor risk" }
      - { title: "Thử bằng API", title_en: "Test via API", text: "Đo chất lượng trên dữ liệu thật trước", text_en: "Measure quality on real data first" }
      - { title: "Kiểm tra giấy phép", title_en: "Check the license", text: "Điều khoản dùng thương mại, tái phân phối", text_en: "Commercial use and redistribution terms" }
      - { title: "Tính hạ tầng và vận hành", title_en: "Size infrastructure and operations", text: "GPU, giám sát, bảo mật, nhân sự", text_en: "GPUs, monitoring, security, staff" }
      - { title: "Quyết định và giữ khả năng đổi", title_en: "Decide and keep the exit open", text: "Tầng ứng dụng không buộc vào một mô hình", text_en: "An application layer not tied to one model" }
implications:
  - "Hỏi khách hàng vì sao muốn tự vận hành trước khi tính cấu hình: cư trú dữ liệu, quy định, chi phí ở khối lượng lớn hay rủi ro nhà cung cấp dẫn tới các câu trả lời khác nhau."
  - "Đọc giấy phép của từng mô hình trước khi báo giá. Các bài báo đã đọc về bản xem trước của Mistral không nêu giấy phép."
  - "Báo giá GPU, nhân lực kỹ thuật, giám sát và bảo mật thành các dòng riêng, đặt cạnh phương án dùng API."
  - "Giữ tầng ứng dụng đủ linh hoạt để đổi mô hình. Cách này giải quyết rủi ro nhà cung cấp ngay cả khi khách hàng vẫn dùng API."
glossary:
  - { term: "Open weights", meaning: "Trọng số mở: các tham số đã huấn luyện được công bố để tải về và chạy riêng." }
  - { term: "On-premises", meaning: "Tại chỗ: chạy trên hạ tầng của chính khách hàng, không qua dịch vụ đám mây công cộng." }
  - { term: "Parameters", meaning: "Tham số: các giá trị mô hình học được trong huấn luyện, nằm trong trọng số." }
  - { term: "Active parameters", meaning: "Tham số hoạt động: phần tham số thực sự dùng cho mỗi lượt xử lý trong mô hình chuyên gia hỗn hợp." }
  - { term: "Vendor lock-in", meaning: "Bị khóa vào nhà cung cấp: khó đổi sang giải pháp khác vì chi phí hoặc phụ thuộc kỹ thuật." }
  - { term: "License", meaning: "Giấy phép: điều khoản quy định được dùng, sửa và phân phối lại mô hình ra sao." }
sources:
  - title: "Mistral takes aim at China's open AI dominance with two new models"
    url: "https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/"
    publisher: "TechCrunch, 17/12/2026"
  - title: "Mistral announces Nano and Flash, the first two Mistral 5 AI family models"
    url: "https://siliconangle.com/2026/12/17/mistral-announces-nano-and-flash-the-first-two-mistral-5-ai-family-models/"
    publisher: "SiliconANGLE, 17/12/2026"
  - title: "The Open Source AI Definition 1.0"
    url: "https://opensource.org/ai"
    publisher: "Open Source Initiative (trang nhận định nghĩa, cập nhật 05/11/2026)"
  - title: "Insurers are betting big on AI: here's where they are seeing gains"
    url: "https://fortune.com/2026/12/16/insurers-are-betting-big-on-ai-heres-where-they-are-seeing-gains-and-changing-workflows-from-underwriting-to-claims-processing/"
    publisher: "Fortune, 16/12/2026 (dẫn khảo sát EY US AI Pulse)"
---

## Vì sao câu hỏi này quay lại bàn tư vấn [en] Why this question is back on the table

Khi khách hàng nói “chúng tôi muốn chạy AI trong hệ thống của mình”, họ thường gộp nhiều mong muốn khác nhau: giữ dữ liệu trong nước, đáp ứng quy định, giảm hóa đơn khi dùng nhiều, hoặc không bị buộc vào một nhà cung cấp. Khảo sát EY US AI Pulse với 504 người ra quyết định tại Mỹ cho thấy mối lo này khá phổ biến: **85% coi việc phụ thuộc một nhà cung cấp AI là rủi ro kinh doanh đáng kể**, và tỷ lệ chiến lược ưu tiên mô hình đóng giảm từ 52% xuống 28% sau hai năm. Đây là số liệu của doanh nghiệp Mỹ, nhưng nó giải thích vì sao câu hỏi về mô hình mở xuất hiện trong nhiều cuộc họp.

[en] When a client says “we want to run AI inside our own systems”, they usually bundle several wishes: keeping data in-country, meeting regulation, lowering the bill at high usage, or avoiding dependence on one vendor. The EY US AI Pulse survey of 504 US decision makers shows how common the concern is: **85% call reliance on a single AI vendor a significant business risk**, and the share of strategies that put closed models first fell from 52% to 28% over two years. These are US figures, but they explain why open models keep coming up in meetings.

[[visual:2]]

## Trọng số mở không đồng nghĩa với mã nguồn mở [en] Open weights is not the same as open source

Một mô hình là tập **tham số** đã huấn luyện cùng mã để chạy chúng. Khi nhà phát triển công bố tham số để tải về, ta gọi đó là **trọng số mở** (open weights). Bạn có thể chạy mô hình trên máy của mình, nhưng điều bạn được làm tiếp, chẳng hạn dùng thương mại hay phân phối lại, do **giấy phép** của từng mô hình quy định.

[en] A model is a set of trained **parameters** plus the code to run them. When a developer publishes the parameters for download, that is **open weights**. You can run the model on your own machines, but what you may do next, such as commercial use or redistribution, is set by each model's **license**.

“AI mã nguồn mở” là một khái niệm chặt hơn. Định nghĩa 1.0 của Open Source Initiative (OSI) nêu bốn quyền tự do: dùng hệ thống cho mọi mục đích, nghiên cứu cách nó hoạt động, sửa đổi nó và chia sẻ nó. Mỗi quyền đi kèm điều kiện được tiếp cận “dạng ưu tiên để sửa đổi hệ thống”. Vì vậy, một mô hình có thể tải về được mà vẫn chưa đáp ứng định nghĩa này; muốn kết luận phải đối chiếu giấy phép và các thành phần được công bố.

[en] “Open source AI” is a stricter idea. The Open Source Initiative's (OSI) definition 1.0 names four freedoms: to use the system for any purpose, to study how it works, to modify it and to share it. Each comes with a precondition of access to “the preferred form to make modifications to the system”. A model can therefore be downloadable and still fall short of this definition; to conclude either way, check the license and which components are published.

[[visual:0]]

## Quy mô hạ tầng: ví dụ từ Mistral 5 [en] The scale of infrastructure: the Mistral 5 example

Ngày 17/12/2026, Mistral công bố bản xem trước của hai mô hình. Theo TechCrunch, **Nano** (95 tỷ tham số, 7 tỷ hoạt động mỗi lượt) chạy trên một GPU NVIDIA H100, còn **Flash** (422 tỷ tham số, 24 tỷ hoạt động) cần tám H100, bốn H200 hoặc hai B200/B300. Cả hai được huấn luyện từ đầu cùng NVIDIA. Mistral nhắm Nano vào việc xử lý nhiều token như phân tích tài liệu, và Flash vào tài chính, kỹ thuật agent và phòng thủ mạng. Các điểm so sánh với mô hình khác là do hãng tự công bố.

[en] On 17 December 2026 Mistral announced previews of two models. According to TechCrunch, **Nano** (95 billion parameters, 7 billion active per request) runs on a single NVIDIA H100, while **Flash** (422 billion parameters, 24 billion active) needs eight H100s, four H200s or two B200/B300s. Both were pretrained from scratch with NVIDIA. Mistral aims Nano at high-volume token work such as document analysis, and Flash at finance, agentic engineering and cyber defence. The comparisons with other models are the company's own claims.

Với người làm tư vấn, điểm đáng giữ là khoảng cách **một GPU so với tám GPU**. Số tham số chỉ là một phần của bài toán; như bài về chi phí suy luận đã nêu, bộ nhớ cho trọng số và bộ nhớ cho KV cache theo số người dùng đồng thời mới quyết định cấu hình thực tế.

[en] For an advisor, the gap worth remembering is **one GPU versus eight**. Parameter count is only part of the problem; as our piece on inference cost explained, memory for the weights and for the KV cache across concurrent users decides the real configuration.

[[visual:1]]

## API hay tự vận hành [en] API or self-hosting

| Tiêu chí [en] Criterion | Gọi API [en] Call an API | Tự vận hành trọng số mở [en] Self-host open weights |
|---|---|---|
| Chi phí chính [en] Main cost | Phí theo token [en] Per-token fees | GPU, nhân lực, điện và vận hành [en] GPUs, staff, power and operations |
| Kiểm soát dữ liệu [en] Data control | Theo cam kết và hợp đồng của nhà cung cấp [en] Per the vendor's commitments and contract | Dữ liệu nằm trong hạ tầng của khách hàng [en] Data stays in the client's infrastructure |
| Cập nhật mô hình [en] Model updates | Nhà cung cấp lo [en] Vendor handles it | Khách hàng tự quyết, tự kiểm thử lại [en] Client decides and re-tests |
| Rủi ro phụ thuộc [en] Dependence risk | Cao hơn nếu ứng dụng buộc vào một API [en] Higher if the app is tied to one API | Thấp hơn, nhưng phụ thuộc giấy phép [en] Lower, but depends on the license |
| Bảo mật [en] Security | Nhà cung cấp bảo vệ dịch vụ [en] Vendor secures the service | Khách hàng tự bảo vệ máy chủ suy luận [en] Client secures the inference servers |

Bảng này chỉ là khung so sánh. **Tự vận hành không mặc nhiên rẻ hơn**: nó chỉ có lợi khi khối lượng đủ lớn và đơn vị có đội vận hành. Nếu nhu cầu chỉ là giữ dữ liệu trong nước, một số dịch vụ đám mây trong nước cũng có thể đáp ứng, nên cần hỏi lại nhu cầu gốc.

[en] This table is only a comparison frame. **Self-hosting is not automatically cheaper**: it pays off only at sufficient volume and with an operations team. If the real need is only to keep data in-country, some domestic cloud services may meet it, so go back to the underlying need.

[[visual:3]]

## Áp vào một buổi tư vấn [en] Applying it in a client meeting

Hãy bắt đầu bằng ba câu hỏi: dữ liệu nào không được rời hạ tầng, khối lượng yêu cầu ở giờ cao điểm là bao nhiêu, và ai sẽ vận hành máy chủ suy luận sau khi dự án bàn giao. Sau đó thử mô hình bằng API trên dữ liệu thật để biết chất lượng đã đủ chưa, rồi mới tính hạ tầng. Cuối cùng, thiết kế tầng ứng dụng để đổi được mô hình; đây là cách giảm rủi ro phụ thuộc rẻ nhất, dù khách hàng chọn phương án nào.

[en] Start with three questions: which data must not leave the infrastructure, how many requests arrive at peak, and who will run the inference servers after handover. Then test the model through an API on real data to see whether quality is sufficient, and only then size the infrastructure. Finally, design the application layer so the model can be swapped; that is the cheapest way to reduce dependence, whichever option the client chooses.

> **Lưu ý khi dùng số liệu:** số GPU của Mistral 5 lấy từ bản tin ngày 17/12/2026 về bản xem trước và có thể thay đổi khi phát hành chính thức. Các bài báo đã đọc không nêu giấy phép. Số liệu EY là khảo sát tại Mỹ, được dẫn qua Fortune.
>
> [en] **Note on the figures:** the Mistral 5 GPU counts come from a 17 December 2026 report on preview models and may change at general release. The press reports read did not state the license. The EY figures are from a US survey, cited via Fortune.
