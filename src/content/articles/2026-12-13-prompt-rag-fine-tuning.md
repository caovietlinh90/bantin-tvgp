---
title: "Prompt, RAG và fine-tuning giải ba vấn đề khác nhau, nên bắt đầu từ cách rẻ nhất"
dek: "Muốn mô hình ngôn ngữ làm đúng việc của doanh nghiệp, trước hết phải xác định nó đang thiếu gì: chỉ dẫn, kiến thức hay hành vi ổn định."
category: kien-thuc
publishedAt: 2026-12-13T06:30:00+07:00
readMinutes: 7
tags: ["LLM", "Prompt engineering", "RAG", "Fine-tuning", "LoRA"]
en:
  title: "Prompting, RAG and fine-tuning solve different problems, so start with the cheapest"
  dek: "To make a language model do a business task well, first identify what it lacks: instructions, knowledge or consistent behaviour."
  keyPoints:
    - "Prompting fixes instructions, RAG supplies knowledge, fine-tuning shapes behaviour and format."
    - "Set success criteria and a baseline before changing anything."
    - "LoRA makes fine-tuning much lighter by training small added matrices instead of the whole model."
  implications:
    - "Ask the client what fails today: missing information, wrong format or unclear instructions."
    - "Budget an evaluation set before any tuning work."
    - "Price fine-tuning with training, hosting and retraining costs, not training alone."
keyPoints:
  - "Prompt sửa chỉ dẫn, RAG cấp kiến thức, fine-tuning định hình hành vi và định dạng."
  - "Đặt tiêu chí thành công và đường cơ sở trước khi thay đổi bất cứ gì."
  - "LoRA làm fine-tuning nhẹ hơn nhiều: chỉ huấn luyện các ma trận nhỏ thêm vào."
stats:
  - { value: "10.000×", label: "mức giảm tối đa số tham số phải huấn luyện với LoRA trên GPT-3 175B (Hu và cộng sự, 2021)", label_en: "maximum reduction in trainable parameters with LoRA on GPT-3 175B (Hu et al., 2021)" }
  - { value: "3×", label: "mức giảm bộ nhớ GPU so với fine-tuning thường, cùng nghiên cứu", label_en: "lower GPU memory use than full fine-tuning, same study" }
visuals:
  - type: flow
    title: "Thứ tự nên thử"
    title_en: "Order of attempts"
    steps:
      - { title: "Đặt tiêu chí", title_en: "Define success", text: "Bộ câu hỏi mẫu và cách chấm", text_en: "Sample questions and scoring" }
      - { title: "Viết prompt", title_en: "Write the prompt", text: "Chỉ dẫn rõ, có ví dụ", text_en: "Clear instructions with examples" }
      - { title: "Thêm RAG", title_en: "Add RAG", text: "Khi thiếu dữ liệu riêng hoặc mới", text_en: "When private or fresh data is missing" }
      - { title: "Fine-tune", title_en: "Fine-tune", text: "Khi hành vi vẫn chưa ổn định", text_en: "When behaviour is still inconsistent" }
    source: "Tổng hợp từ tài liệu Microsoft, Google Cloud, Anthropic"
  - type: cards
    title: "Ba công cụ, ba loại thiếu hụt"
    title_en: "Three tools, three gaps"
    items:
      - { tag: "Chỉ dẫn", tag_en: "Instructions", title: "Prompt engineering", text: "Mô hình biết làm nhưng chưa được nói rõ.", text_en: "The model can do it but was not told clearly." }
      - { tag: "Kiến thức", tag_en: "Knowledge", title: "RAG", text: "Mô hình không có dữ liệu riêng hoặc mới nhất.", text_en: "The model lacks private or recent data." }
      - { tag: "Hành vi", tag_en: "Behaviour", title: "Fine-tuning", text: "Cần giọng văn, định dạng, tác vụ hẹp ổn định.", text_en: "Tone, format or a narrow task must be consistent." }
    source: "Microsoft Learn; Google Cloud"
implications:
  - "Hỏi khách hàng hiện đang hỏng ở đâu: thiếu thông tin, sai định dạng hay chỉ dẫn chưa rõ."
  - "Dự trù công xây bộ đánh giá trước khi nói đến tinh chỉnh."
  - "Báo giá fine-tuning gồm cả huấn luyện, lưu trữ mô hình và huấn luyện lại, không chỉ lần đầu."
glossary:
  - { term: "Prompt engineering", meaning: "Thiết kế chỉ dẫn và ví dụ đưa vào mô hình để có đầu ra mong muốn." }
  - { term: "RAG", meaning: "Truy xuất tài liệu liên quan rồi đưa vào ngữ cảnh trước khi mô hình trả lời." }
  - { term: "Fine-tuning", meaning: "Huấn luyện thêm mô hình đã có bằng dữ liệu của mình để thay đổi hành vi." }
  - { term: "LoRA", meaning: "Tinh chỉnh bằng cách giữ nguyên trọng số gốc và học thêm các ma trận hạng thấp nhỏ." }
  - { term: "Baseline", meaning: "Kết quả đo trước khi cải tiến, dùng làm mốc so sánh." }
  - { term: "Distillation", meaning: "Dùng đầu ra của mô hình lớn để huấn luyện mô hình nhỏ, nhanh hơn." }
sources:
  - title: "Customizing LLMs: prompt engineering, RAG, and fine-tuning"
    url: "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/customizing-llms"
    publisher: "Microsoft Learn, cập nhật 27/02/2026"
  - title: "To tune or not to tune? A guide to leveraging your data with LLMs"
    url: "https://cloud.google.com/blog/products/ai-machine-learning/to-tune-or-not-to-tune-a-guide-to-leveraging-your-data-with-llms"
    publisher: "Google Cloud, 17/05/2024"
  - title: "Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    publisher: "Anthropic, Claude Platform Docs"
  - title: "LoRA: Low-Rank Adaptation of Large Language Models"
    url: "https://arxiv.org/abs/2106.09685"
    publisher: "Hu và cộng sự, arXiv, 17/06/2021"
---

## Bắt đầu bằng câu hỏi mô hình đang thiếu gì [en] Start by asking what the model lacks

Khi trợ lý AI trả lời chưa đạt, phản xạ thường gặp là đòi huấn luyện riêng. Nhưng một [mô hình ngôn ngữ lớn](/bai/2026-12-05-llm-hoat-dong-the-nao) có thể sai vì ba lý do khác nhau: **chưa được chỉ dẫn rõ**, **không có thông tin** cần thiết, hoặc **hành vi chưa ổn định** dù đã có đủ cả hai. Mỗi lý do ứng với một công cụ.

[en] When an AI assistant underperforms, a common reflex is to ask for custom training. Yet a [large language model](/bai/2026-12-05-llm-hoat-dong-the-nao) can fail for three different reasons: **unclear instructions**, **missing information**, or **inconsistent behaviour** even with both. Each points to a different tool.

[[visual:1]]

## Prompt engineering: sửa chỉ dẫn [en] Prompt engineering: fix the instructions

Đây là việc viết chỉ dẫn, ngữ cảnh và ví dụ cho mô hình, không đụng vào trọng số (các con số bên trong mô hình). Tài liệu của Microsoft khuyên dùng nó đầu tiên. Ví dụ: thêm giọng văn và giá trị thương hiệu vào yêu cầu viết mô tả sản phẩm.

[en] This means writing instructions, context and examples without touching the model's weights (its internal numbers). Microsoft's documentation advises using it first, for instance adding brand tone and values to a product description request.

Anthropic lưu ý rằng trước khi chỉnh prompt cần có ba thứ: **tiêu chí thành công** rõ ràng, cách kiểm thử theo tiêu chí đó, và một bản prompt đầu tiên. Hãng cũng nói không phải lỗi nào cũng nên giải bằng prompt; độ trễ hay chi phí đôi khi xử lý dễ hơn bằng cách đổi mô hình.

[en] Anthropic notes that before tuning a prompt you need three things: clear **success criteria**, a way to test against them, and a first draft. It also says not every failure is best solved by prompting; latency or cost is sometimes easier to fix by switching models.

## RAG: cấp kiến thức [en] RAG: supply the knowledge

**RAG** (retrieval augmented generation) là truy xuất đoạn tài liệu liên quan rồi đặt vào ngữ cảnh trước khi mô hình trả lời. Google Cloud khuyên dùng khi câu trả lời phải **trích dẫn nguồn**, khi cần kiểm soát ai được xem dữ liệu nào, hoặc dữ liệu thay đổi liên tục. Microsoft nêu ví dụ trợ lý nhân sự trả lời về chế độ bảo hiểm dựa trên văn bản chính sách. Cách hoạt động được giải thích trong bài [RAG là gì](/bai/2026-12-06-rag-la-gi).

[en] **RAG** (retrieval augmented generation) retrieves relevant passages and places them in context before the model answers. Google Cloud recommends it when answers must **cite sources**, when access to data must be controlled, or when data changes often. Microsoft gives the example of an HR assistant answering insurance-plan questions from policy documents. See [what RAG is](/bai/2026-12-06-rag-la-gi) for the mechanics.

Nếu lượng dữ liệu nhỏ và ít đổi, Google cho rằng đưa thẳng vào prompt là cách đơn giản nhất, không cần dựng hệ truy xuất.

[en] If the data is small and rarely changes, Google says placing it directly in the prompt is the simplest route, with no retrieval system to build.

## Fine-tuning: định hình hành vi [en] Fine-tuning: shape the behaviour

**Fine-tuning** là huấn luyện thêm một mô hình đã có bằng dữ liệu của mình. Microsoft khuyên dùng khi cần lĩnh vực hẹp, giọng văn hay định dạng cụ thể, hoặc khi chỉ dẫn quá dài không nhét được vào prompt. Ví dụ của hãng: tinh chỉnh GPT-4o mini trên vài trăm cặp câu hỏi – câu lệnh SQL để đạt kết quả tốt hơn với chi phí và độ trễ thấp hơn.

[en] **Fine-tuning** trains an existing model further on your own data. Microsoft suggests it for a narrow domain, a specific style or format, or instructions too long for the prompt. Its example: tuning GPT-4o mini on hundreds of question-to-SQL pairs for better results at lower cost and latency.

Cái giá là phải có **dữ liệu huấn luyện chất lượng**. Dữ liệu kém có thể làm mô hình tệ đi, và nếu không có **đường cơ sở** thì khó phát hiện. Ngoài chi phí huấn luyện ban đầu còn có phí lưu trữ mô hình theo giờ khi triển khai.

[en] The price is **high-quality training data**. Poor data can make the model worse, and without a **baseline** that is hard to spot. Beyond the upfront training cost there is hourly hosting once deployed.

Google Cloud còn liệt kê vài biến thể: học có giám sát cho tác vụ rõ như phân loại hay trích xuất; học theo phản hồi ưa thích cho những thứ khó định lượng như giọng thương hiệu; và **chưng cất** (distillation) để tạo mô hình nhỏ, nhanh từ đầu ra của mô hình lớn.

[en] Google Cloud also lists variants: supervised tuning for well-defined tasks such as classification or extraction; preference-based learning for hard-to-measure traits such as brand voice; and **distillation** to build a small, fast model from a larger one's outputs.

## LoRA làm tinh chỉnh nhẹ hơn [en] LoRA makes tuning lighter

Tinh chỉnh toàn bộ một mô hình lớn rất tốn, vì mỗi bản sao đã chỉnh đều nặng như bản gốc. Bài báo **LoRA** của nhóm Microsoft (2021) giữ nguyên trọng số gốc và chỉ huấn luyện thêm các ma trận hạng thấp nhỏ ở mỗi lớp. Theo tác giả, số tham số phải huấn luyện giảm tới 10.000 lần, bộ nhớ GPU giảm khoảng 3 lần so với tinh chỉnh GPT-3 175B, mà chất lượng ngang hoặc hơn trên các mô hình họ thử, không tăng độ trễ khi suy luận.

[en] Fully tuning a large model is costly because every tuned copy is as heavy as the original. The Microsoft team's **LoRA** paper (2021) freezes the original weights and trains only small low-rank matrices added to each layer. The authors report up to 10,000 times fewer trainable parameters and about 3 times less GPU memory than tuning GPT-3 175B, with equal or better quality on the models tested and no added inference latency.

[[stats]]

## Chọn thế nào trong dự án [en] Choosing in a project

[[visual:0]]

| Triệu chứng [en] Symptom | Thử trước [en] Try first | Cần chuẩn bị [en] Prepare |
|---|---|---|
| Trả lời lan man, sai yêu cầu [en] Rambling or off-brief answers | Prompt [en] Prompt | Tiêu chí, ví dụ mẫu [en] Criteria and examples |
| Không biết quy định nội bộ [en] Unaware of internal rules | RAG | Tài liệu sạch, phân quyền [en] Clean documents and permissions |
| Định dạng lúc đúng lúc sai [en] Inconsistent format | Prompt, rồi fine-tuning [en] Prompt, then fine-tuning | Cặp đầu vào – đầu ra [en] Input-output pairs |
| Chạy đúng nhưng đắt, chậm [en] Correct but costly or slow | Đổi mô hình, chưng cất [en] Switch models or distil | Đường cơ sở chi phí [en] Cost baseline |

Ba cách **không loại trừ nhau**: Google nêu ví dụ tinh chỉnh để giữ giọng thương hiệu và đồng thời dùng RAG để lấy dữ liệu. Điểm chung của các tài liệu là bắt đầu đơn giản, đo, rồi mới thêm độ phức tạp.

[en] The three are **not mutually exclusive**: Google gives the example of tuning for brand voice while using RAG for data. The documents agree on starting simple, measuring, then adding complexity.
