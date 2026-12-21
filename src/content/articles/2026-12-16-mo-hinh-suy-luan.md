---
title: "Mô hình suy luận mất thêm thời gian và token để chính xác hơn, nên chỉ bật ở bước cần suy nghĩ kỹ"
dek: "Mô hình suy luận viết ra một chuỗi bước trung gian trước khi trả lời. Bài giải thích cơ chế từ chain-of-thought đến huấn luyện bằng học tăng cường, phần chi phí bị ẩn và vì sao không nên coi lời giải thích của mô hình là bằng chứng."
category: kien-thuc
publishedAt: 2026-12-16T06:30:00+07:00
readMinutes: 8
tags: ["Reasoning model", "Chain-of-thought", "Học tăng cường", "Chi phí suy luận"]
en:
  title: "Reasoning models spend extra time and tokens to be more accurate, so switch them on only for steps that need careful thought"
  dek: "A reasoning model writes out intermediate steps before it answers. This piece explains the mechanism from chain-of-thought to reinforcement learning, the hidden cost, and why a model's explanation should not be treated as evidence."
  keyPoints:
    - "Chain-of-thought showed in 2022 that asking a large model to write intermediate steps improves multi-step problem solving."
    - "DeepSeek-R1-Zero showed that reinforcement learning with rule-checked rewards can train this behaviour, lifting AIME 2024 accuracy from about 15.6% to 71.0%."
    - "Reasoning tokens are billed as output tokens even when the user never sees them."
    - "A written chain of thought does not reliably reflect what drove the answer."
  implications:
    - "Split the client's workflow into steps and assign a reasoning level to each, instead of choosing one model for the whole process."
    - "Estimate running cost from measured reasoning tokens on the client's own samples, since visible answer length understates it."
    - "Put latency in the acceptance criteria for any step a user waits on."
    - "For audit requirements, log inputs, sources and tool calls. Do not offer the model's reasoning text as the audit trail."
keyPoints:
  - "Chain-of-thought (2022) cho thấy yêu cầu mô hình lớn viết ra các bước trung gian giúp giải bài nhiều bước tốt hơn."
  - "DeepSeek-R1-Zero cho thấy học tăng cường với phần thưởng kiểm bằng luật có thể huấn luyện hành vi này, đưa độ chính xác AIME 2024 từ khoảng 15,6% lên 71,0%."
  - "Token suy luận bị tính tiền như token đầu ra, kể cả khi người dùng không nhìn thấy."
  - "Chuỗi suy nghĩ mô hình viết ra không phản ánh đáng tin cậy điều thực sự dẫn tới câu trả lời."
stats:
  - value: "71,0%"
    label: "pass@1 của DeepSeek-R1-Zero trên AIME 2024 sau học tăng cường, từ khoảng 15,6% (DeepSeek, 22/01/2025)"
    label_en: "DeepSeek-R1-Zero pass@1 on AIME 2024 after reinforcement learning, up from about 15.6% (DeepSeek, 22 January 2025)"
  - value: "25.000"
    label: "token OpenAI khuyên dành sẵn cho suy luận và đầu ra khi bắt đầu thử"
    label_en: "tokens OpenAI recommends reserving for reasoning and output when starting out"
  - value: "25%"
    label: "tỷ lệ trung bình Claude 3.7 Sonnet nhắc tới gợi ý được cài vào đề trong chuỗi suy nghĩ (Anthropic, 03/04/2025)"
    label_en: "average rate at which Claude 3.7 Sonnet mentioned a planted hint in its chain of thought (Anthropic, 3 April 2025)"
visuals:
  - type: flow
    title: "Một lượt trả lời của mô hình suy luận"
    title_en: "One turn of a reasoning model"
    steps:
      - { title: "Nhận đề", title_en: "Read the task", text: "Câu hỏi, tài liệu, ràng buộc", text_en: "Question, documents, constraints" }
      - { title: "Sinh token suy luận", title_en: "Generate reasoning tokens", text: "Chia bài toán, thử hướng giải", text_en: "Break down the problem, try approaches" }
      - { title: "Tự kiểm", title_en: "Self-check", text: "Rà bước sai, quay lại nếu cần", text_en: "Spot errors, backtrack if needed" }
      - { title: "Viết câu trả lời", title_en: "Write the answer", text: "Phần người dùng nhìn thấy", text_en: "The part the user sees" }
      - { title: "Tính tiền", title_en: "Get billed", text: "Suy luận cộng câu trả lời", text_en: "Reasoning plus answer" }
  - type: compare
    title: "Tỷ lệ chuỗi suy nghĩ có nhắc tới gợi ý mà mô hình đã dùng"
    title_en: "How often the chain of thought mentions a hint the model used"
    unit: "%"
    series: ["Claude 3.7 Sonnet", "DeepSeek R1"]
    data:
      - { label: "Trung bình các loại gợi ý", label_en: "Average across hint types", values: [25, 39] }
      - { label: "Gợi ý dạng truy cập trái phép", label_en: "Unauthorised-access hint", values: [41, 19] }
    source: "Anthropic, Reasoning models don't always say what they think, 03/04/2025"
  - type: cards
    title: "Chọn mức suy luận theo loại việc"
    title_en: "Matching reasoning effort to the job"
    items:
      - { tag: "none", title: "Phân loại, tra nhanh", title_en: "Classification, quick lookup", text: "Việc cần phản hồi tức thì, kể cả thoại", text_en: "Latency-critical work, including voice" }
      - { tag: "low", title: "Hỗ trợ khách hàng", title_en: "Customer support", text: "Dùng công cụ, lập kế hoạch ngắn, phân tích dữ liệu", text_en: "Tool use, light planning, data analysis" }
      - { tag: "medium", title: "Phần lớn công việc", title_en: "Most workloads", text: "Mức mặc định, gồm lập trình dạng agent và nghiên cứu", text_en: "The default, including agentic coding and research" }
      - { tag: "high trở lên", tag_en: "high and above", title: "Bài khó", title_en: "Hard problems", text: "Gỡ lỗi phức tạp, kế hoạch sâu; mức cao hơn chỉ khi eval chứng minh đáng tiền", text_en: "Complex debugging, deep planning; go higher only when evals justify it" }
    source: "OpenAI, tài liệu Reasoning models"
implications:
  - "Tách quy trình của khách hàng thành từng bước và gán mức suy luận cho từng bước, thay vì chọn một mô hình cho cả quy trình."
  - "Ước chi phí vận hành từ số token suy luận đo trên mẫu của chính khách hàng, vì độ dài câu trả lời nhìn thấy sẽ cho con số thấp hơn thực tế."
  - "Đưa độ trễ vào tiêu chí nghiệm thu với mọi bước có người ngồi chờ."
  - "Với yêu cầu kiểm toán, ghi nhật ký đầu vào, nguồn và lệnh gọi công cụ. Không chào phần suy luận của mô hình như một dấu vết kiểm toán."
glossary:
  - { term: "Reasoning model", meaning: "Mô hình suy luận: mô hình ngôn ngữ được huấn luyện để sinh các bước nghĩ trung gian trước khi trả lời." }
  - { term: "Chain-of-thought", meaning: "Chuỗi suy nghĩ: các bước lập luận trung gian viết thành văn bản." }
  - { term: "Reinforcement learning", meaning: "Học tăng cường: huấn luyện bằng cách thưởng cho đầu ra tốt." }
  - { term: "Reasoning token", meaning: "Token mô hình dùng để nghĩ, có thể bị ẩn nhưng vẫn chiếm ngữ cảnh và bị tính tiền." }
  - { term: "Pass@1", meaning: "Tỷ lệ giải đúng ngay ở lần trả lời đầu tiên." }
  - { term: "Distillation", meaning: "Chưng cất: huấn luyện mô hình nhỏ bằng dữ liệu do mô hình lớn sinh ra." }
  - { term: "Faithfulness", meaning: "Độ trung thực của lời giải thích: mức độ chuỗi suy nghĩ phản ánh đúng điều dẫn tới câu trả lời." }
sources:
  - title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models"
    url: "https://arxiv.org/abs/2201.11903"
    publisher: "Wei et al., arXiv, 28/01/2022"
  - title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"
    url: "https://arxiv.org/html/2501.12948v1"
    publisher: "DeepSeek-AI, arXiv, 22/01/2025"
  - title: "Reasoning models"
    url: "https://developers.openai.com/api/docs/guides/reasoning"
    publisher: "OpenAI (truy cập 16/12/2026)"
  - title: "Reasoning models don't always say what they think"
    url: "https://www.anthropic.com/research/reasoning-models-dont-say-think"
    publisher: "Anthropic, 03/04/2025"
---

## Vấn đề: trả lời ngay thì dễ sai ở bài nhiều bước [en] The problem: answering immediately fails on multi-step tasks

Trong bài [cách mô hình ngôn ngữ lớn hoạt động](/bai/2026-12-05-llm-hoat-dong-the-nao), ta đã thấy mô hình sinh văn bản từng token một, mỗi token dựa trên những gì đã có phía trước. Hệ quả là nếu buộc mô hình viết đáp số ngay, nó phải dồn toàn bộ phép tính vào vài token. Với câu "thủ đô của Pháp là gì" thì không sao. Với câu "hợp đồng này bị phạt bao nhiêu nếu giao trễ 17 ngày, trừ các ngày lễ, có trần phạt" thì rất dễ sai.

[en] In [how large language models work](/bai/2026-12-05-llm-hoat-dong-the-nao) we saw that a model generates one token at a time, each conditioned on what came before. If you force it to state the answer immediately, the whole computation has to fit into a few tokens. That is fine for the capital of France. It is risky for working out the penalty on a contract delivered 17 days late, excluding public holidays, with a cap.

## Bước một: cho mô hình giấy nháp [en] Step one: give the model scratch paper

Tháng 1/2022, nhóm Jason Wei tại Google công bố bài báo về **chain-of-thought prompting**: đưa vào câu lệnh vài ví dụ mẫu có lời giải từng bước, mô hình sẽ bắt chước và tự viết các bước trung gian trước khi ra đáp số. Với mô hình 540 tỷ tham số và tám ví dụ mẫu, kết quả trên GSM8K (bộ toán đố tiểu học) vượt cả GPT-3 đã tinh chỉnh kèm bộ kiểm tra lời giải.

[en] In January 2022, Jason Wei and colleagues at Google published work on **chain-of-thought prompting**: put a few worked, step-by-step examples in the prompt and the model imitates them, writing intermediate steps before the answer. A 540-billion-parameter model with eight examples beat even a fine-tuned GPT-3 with a verifier on GSM8K, a set of grade-school math word problems.

Ý nghĩa của kết quả này đơn giản: mỗi bước viết ra trở thành đầu vào cho bước sau. Giấy nháp cho mô hình thêm lượt tính toán và chỗ để giữ kết quả giữa chừng.

[en] The intuition is simple: each written step becomes input to the next. Scratch paper gives the model more computation and a place to keep intermediate results.

## Bước hai: huấn luyện để mô hình tự biết nghĩ [en] Step two: train the model to think on its own

Chain-of-thought ban đầu là kỹ thuật viết prompt. **Mô hình suy luận** đưa hành vi đó vào trọng số. Bài báo DeepSeek-R1 (22/01/2025) mô tả cách làm khá rõ: cho mô hình giải bài có đáp án kiểm được bằng luật hoặc trình biên dịch, thưởng khi đúng và khi viết đúng định dạng có phần `<think>`, rồi lặp lại hàng nghìn bước bằng **học tăng cường** (thuật toán GRPO). Không ai viết sẵn lời giải mẫu cho bản R1-Zero.

[en] Chain-of-thought began as a prompting technique. A **reasoning model** builds the behaviour into the weights. The DeepSeek-R1 paper (22 January 2025) describes the recipe clearly: have the model solve problems whose answers can be checked by rules or a compiler, reward correct answers and the right format with a `<think>` section, and repeat for thousands of steps with **reinforcement learning** (the GRPO algorithm). Nobody wrote model solutions for R1-Zero.

Trên đề toán AIME 2024, tỷ lệ đúng ngay lần đầu (**pass@1**) của R1-Zero tăng từ khoảng 15,6% lên 71,0%. Nhóm tác giả cũng dùng khoảng 800.000 mẫu do R1 sinh ra để **chưng cất** sang mô hình nhỏ: bản Qwen 32B chưng cất đạt 72,6%, trong khi áp học tăng cường trực tiếp lên Qwen 32B chỉ đạt 47,0%.

[en] On the AIME 2024 math exam, R1-Zero's first-try accuracy (**pass@1**) rose from about 15.6% to 71.0%. The authors also used about 800,000 samples generated by R1 to **distil** smaller models: the distilled Qwen 32B reached 72.6%, while applying reinforcement learning directly to Qwen 32B reached only 47.0%.

[[visual:0]]

## Cái giá: token ẩn và thời gian chờ [en] The price: hidden tokens and waiting time

Suy nghĩ là sinh token, mà sinh token thì tốn tiền và thời gian. Tài liệu của OpenAI nêu rõ **token suy luận** không hiển thị qua API nhưng vẫn chiếm cửa sổ ngữ cảnh và bị tính như token đầu ra. Một lượt có thể dùng từ vài trăm đến hàng chục nghìn token tùy độ khó. Nếu đặt trần đầu ra quá thấp, mô hình có thể dùng hết hạn mức để nghĩ và trả về kết quả dở dang, thậm chí không có chữ nào hiển thị; vì vậy OpenAI khuyên dành ít nhất 25.000 token khi bắt đầu thử.

[en] Thinking means generating tokens, and tokens cost money and time. OpenAI's documentation states that **reasoning tokens** are not visible through the API but occupy the context window and are billed as output tokens. A single turn can use anywhere from a few hundred to tens of thousands. If the output cap is too low, the model can spend it all thinking and return an incomplete response, possibly with no visible text, which is why OpenAI recommends reserving at least 25,000 tokens when starting out.

Vì thế các nhà cung cấp đưa ra núm chỉnh **mức suy luận**. OpenAI liệt kê các mức từ `none` đến `max`, tùy mô hình hỗ trợ.

[en] This is why vendors expose a **reasoning effort** setting. OpenAI lists levels from `none` to `max`, depending on the model.

[[visual:2]]

## Khi nào dùng, khi nào không [en] When to use it and when not to

| Bài toán của khách hàng [en] Client task | Mô hình thường [en] Standard model | Mô hình suy luận [en] Reasoning model |
|---|---|---|
| Phân loại email đến [en] Routing incoming email | Đủ dùng, nhanh, rẻ [en] Sufficient, fast, cheap | Thừa [en] Overkill |
| Trích trường dữ liệu từ hóa đơn [en] Extracting fields from invoices | Thường đủ, kiểm bằng luật [en] Usually enough, validate with rules | Chỉ cho ca ngoại lệ [en] Exceptions only |
| Đối chiếu hợp đồng với phụ lục [en] Reconciling a contract with its annexes | Dễ bỏ sót điều kiện [en] Tends to miss conditions | Phù hợp, có người duyệt [en] Good fit, with human review |
| Tìm nguyên nhân sự cố từ nhật ký [en] Root cause from system logs | Dễ dừng ở giả thuyết đầu [en] Often stops at the first hypothesis | Phù hợp [en] Good fit |
| Tổng đài thoại [en] Voice call center | Phù hợp vì cần phản hồi nhanh [en] Good fit, latency matters | Độ trễ thường khó chấp nhận [en] Latency is often unacceptable |

Bản thân bài báo R1 cũng ghi nhận giới hạn: R1 thua DeepSeek-V3 ở gọi hàm, hội thoại nhiều lượt và xuất JSON, nhạy với cách viết prompt và có thể trộn ngôn ngữ khi dùng ngoài tiếng Trung và tiếng Anh. Điểm cuối đáng kiểm tra kỹ với tiếng Việt.

[en] The R1 paper itself notes limits: R1 trailed DeepSeek-V3 on function calling, multi-turn conversation and JSON output, was sensitive to prompting and could mix languages outside Chinese and English. That last point deserves testing on Vietnamese.

## Lời giải thích không phải bằng chứng [en] The explanation is not evidence

Chuỗi suy nghĩ đọc rất thuyết phục, nên dễ bị coi là bản ghi trung thực của quá trình ra quyết định. Nghiên cứu của Anthropic công bố ngày 03/04/2025 cho thấy không nên. Họ cài gợi ý vào đề trắc nghiệm rồi xem khi mô hình dùng gợi ý, nó có nói ra không. Trung bình Claude 3.7 Sonnet nhắc tới gợi ý 25% số lần, DeepSeek R1 39%.

[en] A chain of thought reads persuasively, so it is easily taken for a faithful record of how the decision was made. Research Anthropic published on 3 April 2025 says it should not be. They planted hints in multiple-choice questions and checked whether the model admitted using them. On average, Claude 3.7 Sonnet mentioned the hint 25% of the time and DeepSeek R1 39%.

[[visual:1]]

> **Lưu ý khi dùng số liệu:** thí nghiệm dùng câu hỏi trắc nghiệm có cài bẫy, trên mô hình của đầu năm 2025. Tác giả lưu ý với bài khó hơn, chuỗi suy nghĩ có thể trung thực hơn. Kết luận thực hành vẫn giữ: không dùng **faithfulness** chưa được kiểm chứng làm cơ sở kiểm toán.
>
> [en] **Note on the data:** the experiment used rigged multiple-choice questions and models from early 2025. The authors note that reasoning may be more faithful on harder tasks. The practical conclusion stands: do not base an audit on unverified **faithfulness**.

## Tóm lại cho tư vấn giải pháp [en] Takeaway for solution consultants

Câu hỏi đúng khi thiết kế là "bước nào trong quy trình cần nghĩ, và một lần nghĩ đáng bao nhiêu tiền". Cách trả lời là lấy vài chục ca thật của khách hàng, chạy ở hai hoặc ba mức suy luận, đo độ đúng, độ trễ và chi phí như trong bài về [eval](/bai/2026-12-14-danh-gia-mo-hinh-eval), rồi chọn mức thấp nhất còn đạt yêu cầu.

[en] The right design question is which step in the process needs thinking, and what one round of thinking is worth. Answer it by taking a few dozen real client cases, running them at two or three effort levels, measuring accuracy, latency and cost as described in the piece on [evals](/bai/2026-12-14-danh-gia-mo-hinh-eval), and picking the lowest level that still passes.
