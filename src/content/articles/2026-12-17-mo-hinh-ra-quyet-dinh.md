---
title: "Mô hình nhỏ chuyên đưa ra quyết định đang trở thành một thành phần riêng trong hệ thống AI agent"
dek: "Ngày 15/12/2026, NVIDIA và Google cùng phát hành mô hình không viết văn bản, chỉ chấm điểm các phương án cho sẵn. Với dự án agent, đây là cách mới để chia việc giữa mô hình rẻ, mô hình lớn và con người."
category: xu-huong
publishedAt: 2026-12-17T06:30:00+07:00
readMinutes: 6
tags: ["AI agent", "Mô hình ra quyết định", "NVIDIA", "Google", "Kiến trúc AI"]
en:
  title: "Small decision-only models are becoming a separate component in AI agent systems"
  dek: "On 15 December 2026 both NVIDIA and Google released models that write no text and only score supplied options. For agent projects, it is a new way to split work between a cheap model, a large model and a person."
  keyPoints:
    - "A decision model takes a context and a set of options and returns a score or probability for each, without generating prose."
    - "NVIDIA's model is open-weight and self-hostable; Google's is a hosted API at $0.10 per million input tokens."
    - "Scores are not guarantees. Thresholds have to be set and re-tested on the client's own data."
  implications:
    - "Review agent designs for steps that are really classification or routing. Those are candidates for a decision model."
    - "Quote a hybrid: decision model for routine branches, large model for open-ended work, human review below a confidence threshold."
    - "For clients with data residency requirements, check where the decision model runs. Google's Cloud preview makes no residency commitment."
    - "Make threshold calibration on client data an explicit work package, including re-calibration when the model version changes."
keyPoints:
  - "Mô hình ra quyết định nhận ngữ cảnh và một bộ phương án, trả về điểm hoặc xác suất cho từng phương án, không sinh câu chữ."
  - "Mô hình của NVIDIA có trọng số mở, tự vận hành được; của Google là API với giá 0,10 USD mỗi triệu token đầu vào."
  - "Điểm số không phải bảo đảm. Ngưỡng tự động phải được đặt và kiểm lại trên dữ liệu của chính khách hàng."
stats:
  - { value: "~20%", label: "quyết định trong một vòng lặp agent đủ đơn giản cho mô hình loại này, theo NVIDIA tự đánh giá", label_en: "of decisions in an agent loop are simple enough for such a model, per NVIDIA's own estimate" }
  - { value: "98 ms", label: "thời gian trung bình mỗi tác vụ của Nemotron 3.5 Decision trên endpoint DeepInfra bản trước phát hành", label_en: "average time per task for Nemotron 3.5 Decision on a pre-release DeepInfra endpoint" }
  - { value: "0,10 USD", label: "giá mỗi triệu token đầu vào của Gemini Decision 2 (Google)", label_en: "$0.10 per million input tokens for Gemini Decision 2 (Google)" }
visuals:
  - type: cards
    title: "Hai mô hình ra mắt ngày 15/12/2026"
    title_en: "Two models released on 15 December 2026"
    items:
      - { tag: "Trọng số mở", tag_en: "Open weights", title: "Nemotron 3.5 Decision", text: "8,49 tỷ tham số, giấy phép OpenMDW 1.1, chỉ nhận văn bản và JSON", text_en: "8.49B parameters, OpenMDW 1.1 license, text and JSON only" }
      - { tag: "API", tag_en: "API", title: "Gemini Decision 2", text: "Nhận văn bản, ảnh, âm thanh, video, PDF; public preview trên Google Cloud", text_en: "Text, images, audio, video, PDF; public preview on Google Cloud" }
  - type: flow
    title: "Cách đặt mô hình ra quyết định vào một quy trình agent"
    title_en: "Placing a decision model in an agent workflow"
    steps:
      - { title: "Yêu cầu đến", title_en: "Request arrives", text: "Ticket, email, hồ sơ", text_en: "Ticket, email, case file" }
      - { title: "Chấm phương án", title_en: "Score options", text: "Mô hình nhỏ trả xác suất cho từng nhánh", text_en: "Small model returns a probability per branch" }
      - { title: "So ngưỡng", title_en: "Check threshold", text: "Đủ chắc thì đi tiếp tự động", text_en: "Confident enough: proceed automatically" }
      - { title: "Chuyển cấp", title_en: "Escalate", text: "Chưa chắc thì sang mô hình lớn hoặc người duyệt", text_en: "Unsure: hand to a large model or a reviewer" }
      - { title: "Ghi nhật ký", title_en: "Log", text: "Lưu điểm, nhánh chọn và kết quả để hiệu chỉnh", text_en: "Keep score, branch and outcome for recalibration" }
implications:
  - "Rà thiết kế agent để tìm các bước thực chất là phân loại hoặc định tuyến. Đó là ứng viên cho mô hình ra quyết định."
  - "Báo giá theo kiến trúc lai: mô hình ra quyết định cho nhánh thường gặp, mô hình lớn cho việc mở, người duyệt khi độ tin cậy dưới ngưỡng."
  - "Với khách hàng có yêu cầu lưu trú dữ liệu, kiểm tra mô hình chạy ở đâu. Bản preview trên Google Cloud chưa cam kết lưu trú dữ liệu."
  - "Tách việc hiệu chỉnh ngưỡng trên dữ liệu khách hàng thành một hạng mục công việc, kể cả hiệu chỉnh lại khi đổi phiên bản mô hình."
glossary:
  - { term: "Decision model", meaning: "Mô hình chấm điểm hoặc chọn trong các phương án cho sẵn thay vì sinh văn bản tự do." }
  - { term: "Routing", meaning: "Định tuyến: chọn hệ thống, mô hình hoặc nhóm xử lý phù hợp cho một yêu cầu." }
  - { term: "Triage", meaning: "Phân loại mức ưu tiên ban đầu, ví dụ với ticket hỗ trợ." }
  - { term: "Calibration", meaning: "Hiệu chỉnh: làm cho điểm tin cậy khớp với tỷ lệ đúng thực tế." }
  - { term: "Guardrail", meaning: "Lớp kiểm soát chặn đầu vào hoặc đầu ra không an toàn." }
  - { term: "Latency", meaning: "Độ trễ: thời gian từ lúc gửi yêu cầu đến lúc nhận kết quả." }
sources:
  - title: "Nvidia says nearly 1/5 of AI agent decisions are simple enough to hand to its open Nemotron 3.5 Decision"
    url: "https://venturebeat.com/data/nvidia-says-nearly-1-5-of-ai-agent-decisions-are-simple-enough-to-hand-to-its-open-nemotron-3-5-decision"
    publisher: "VentureBeat, 15/12/2026"
  - title: "Nvidia's new Nemotron decision model gives AI agents two modes to choose from"
    url: "https://thenewstack.io/nvidia-nemotron-decision-model/"
    publisher: "The New Stack, 15/12/2026"
  - title: "Google Releases Gemini Decision 2 for Probability-Based AI Decisions"
    url: "https://www.unite.ai/google-releases-gemini-decision-2-for-probability-based-ai-decisions/"
    publisher: "Unite.AI, phát hành 15/12/2026"
---

## Một loại mô hình không viết gì [en] A model that writes nothing

Phần lớn dự án AI agent hiện dùng một mô hình ngôn ngữ lớn cho mọi bước, kể cả những câu hỏi chỉ có vài đáp án: email này thuộc phòng nào, hóa đơn này có trùng không, thao tác này có cần người duyệt không. Gọi một mô hình lớn để trả lời “có” hoặc “không” là **chậm và đắt hơn cần thiết**.

[en] Most AI agent projects use one large language model for every step, including questions with only a few possible answers: which team owns this email, is this invoice a duplicate, does this action need approval. Calling a large model to answer yes or no is **slower and more expensive than it needs to be**.

Ngày 15/12/2026, hai hãng cùng đưa ra lời giải giống nhau. **NVIDIA**, hãng chip Mỹ, phát hành Nemotron 3.5 Decision. **Google** phát hành Gemini Decision 2. Cả hai là **mô hình ra quyết định**: nhận ngữ cảnh và các phương án, trả về xác suất hoặc điểm tin cậy cho từng phương án.

[en] On 15 December 2026 two companies offered the same answer. **NVIDIA**, the US chipmaker, released Nemotron 3.5 Decision. **Google** released Gemini Decision 2. Both are **decision models**: they take a context and a set of options and return a probability or confidence score for each.

[[visual:0]]

## Hai cách đóng gói [en] Two ways of packaging it

Mô hình của NVIDIA có **trọng số mở**, tải từ Hugging Face và tự vận hành được. Theo The New Stack, nó cần khoảng 4–6 GB bộ nhớ ở định dạng NVFP4 và khoảng 17 GB ở BF16. Có hai chế độ: Fast đọc ngữ cảnh một lần cho nhiều câu hỏi, Accurate đọc lại cho từng câu, chậm hơn nhưng trả lời tốt hơn.

[en] NVIDIA's model is **open-weight**, downloadable from Hugging Face and self-hostable. According to The New Stack it needs about 4–6 GB of memory in NVFP4 and about 17 GB in BF16. It has two modes: Fast reads the context once for several questions, while Accurate re-reads it for each question, which is slower but gives better answers.

Gemini Decision 2 là **dịch vụ API**. Theo Unite.AI, giá trả phí là 0,10 USD mỗi triệu token đầu vào, không phát sinh token đầu ra, độ trễ 120–170 ms. Một yêu cầu chứa được từ 1 đến 1.000 câu hỏi, và đầu vào có thể là ảnh, âm thanh, video hoặc PDF.

[en] Gemini Decision 2 is an **API service**. Unite.AI reports paid usage at $0.10 per million input tokens, with no output tokens and latency of 120–170 ms. One request can hold 1 to 1,000 questions, and inputs can include images, audio, video or PDFs.

| Tiêu chí [en] Criterion | Nemotron 3.5 Decision | Gemini Decision 2 |
|---|---|---|
| Cách dùng [en] Access | Trọng số mở, tự vận hành hoặc GPU cloud [en] Open weights, self-host or GPU cloud | Gemini Decisions API; preview trên Google Cloud [en] Gemini Decisions API; preview on Google Cloud |
| Đầu vào [en] Inputs | Văn bản, JSON [en] Text, JSON | Văn bản, ảnh, âm thanh, video, PDF [en] Text, images, audio, video, PDF |
| Ngữ cảnh [en] Context | Tới 131.072 token [en] Up to 131,072 tokens | 262.144 token, dùng chung cho cả câu hỏi [en] 262,144 tokens, shared with the questions |
| Điểm Artificial Analysis Decision Index [en] Artificial Analysis Decision Index | 66 | 79 (Google công bố) [en] 79 (as claimed by Google) |
| Điểm cần lưu ý [en] Watch out for | Điểm tin cậy chưa hiệu chỉnh [en] Confidence scores not calibrated | Preview chưa cam kết lưu trú dữ liệu [en] Preview has no data residency commitment |

## Dùng vào việc gì [en] Where it fits

VentureBeat dẫn một số kết quả từ bên dùng sớm, do các công ty tự báo cáo: **SAP** đạt 98,7% trên 4.062 quyết định phát hiện hóa đơn trùng, **Docusign** nâng F1 phân loại tài liệu từ khoảng 66% lên 82%, **CrowdStrike** báo độ chính xác tăng tương đối 15%. Điểm chung là các bài toán lặp lại, khối lượng lớn, đáp án hữu hạn.

[en] VentureBeat cites results reported by early users: **SAP** reached 98.7% on 4,062 duplicate-invoice decisions, **Docusign** raised document classification F1 from about 66% to 82%, and **CrowdStrike** reported a 15% relative accuracy gain. What they share is repetitive, high-volume work with a finite set of answers.

Trong danh mục giải pháp quen thuộc, có thể hình dung ngay: phân luồng yêu cầu hỗ trợ trong CRM, phân loại hồ sơ bồi thường, kiểm tra chứng từ trước khi vào ERP, chọn hàng đợi xử lý cho dịch vụ công trực tuyến.

[en] Familiar solution areas come to mind at once: routing support requests in CRM, classifying insurance claims, checking vouchers before they enter the ERP, choosing a processing queue for online public services.

[[visual:1]]

## Điều chưa nên hứa với khách hàng [en] What not to promise a client

Model card của NVIDIA, theo VentureBeat, nêu rõ điểm tin cậy **không phải xác suất đúng đã hiệu chỉnh** và mô hình không thay thế các lớp guardrail chuyên dụng. Phía Google khuyến nghị coi đầu vào là không đáng tin, kiểm thử đối kháng và thêm người hoặc bước xác minh thứ hai cho thao tác rủi ro cao. Ngoài ra, chuyển từ Decision 1 sang Decision 2 đòi hỏi **đặt lại ngưỡng**.

[en] NVIDIA's model card, as reported by VentureBeat, states that confidence scores **are not calibrated probabilities of correctness** and that the model does not replace dedicated guardrails. Google advises treating inputs as untrusted, testing adversarially and adding human or secondary verification for high-stakes actions. Moving from Decision 1 to Decision 2 also requires **resetting thresholds**.

Thực hành hợp lý cho một pilot: lấy vài nghìn quyết định lịch sử đã có đáp án của khách hàng, chạy mô hình ở chế độ bóng (chỉ chấm, không hành động), rồi mới chọn ngưỡng cho phép tự động. Báo cáo nghiệm thu nên tách hai con số: **tỷ lệ yêu cầu được tự xử lý** và **tỷ lệ sai trong phần tự xử lý đó**.

[en] A sound pilot: take a few thousand historical decisions with known answers from the client, run the model in shadow mode (scoring without acting), and only then pick the automation threshold. The acceptance report should separate two numbers: **the share of requests handled automatically** and **the error rate within that share**.

> **Lưu ý khi dùng số liệu:** tốc độ, điểm benchmark và kết quả khách hàng trong bài là do NVIDIA, Google hoặc bên dùng sớm công bố, chưa có đánh giá độc lập cho bài toán cụ thể tại Việt Nam, kể cả với tiếng Việt.
>
> [en] **Note on the figures:** speeds, benchmark scores and customer results here are reported by NVIDIA, Google or early users. There is no independent evaluation for specific Vietnamese use cases, or for the Vietnamese language.
