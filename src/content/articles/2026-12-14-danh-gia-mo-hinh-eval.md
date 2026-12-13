---
title: "Eval là bộ đề thi riêng của dự án AI, bảng xếp hạng công khai không thay được"
dek: "Muốn biết hệ thống AI có làm đúng việc của khách hàng, phải tự viết bài kiểm tra, chọn cách chấm và chạy lại sau mỗi lần thay đổi."
category: kien-thuc
publishedAt: 2026-12-14T06:30:00+07:00
readMinutes: 7
tags: ["Eval", "Benchmark", "Đánh giá mô hình", "AI agent", "Kiến thức AI nền tảng"]
en:
  title: "An eval is your AI project's own exam, and public leaderboards cannot replace it"
  dek: "To know whether an AI system does the client's job, write your own tests, choose how to grade them and rerun them after every change."
  keyPoints:
    - "Benchmarks help shortlist models; only your own eval shows fitness for the task."
    - "Three grader types: code, model and human, each with its own weakness."
    - "Twenty to fifty tasks drawn from real failures are a good start."
  implications:
    - "Put an evaluation set and acceptance thresholds in the proposal and the contract."
    - "Ask the client for real examples of past errors during discovery."
    - "Budget for rerunning evals whenever the model, prompt or data changes."
keyPoints:
  - "Benchmark giúp chọn ứng viên; chỉ eval riêng mới cho biết hệ thống hợp việc hay không."
  - "Ba cách chấm: bằng mã, bằng mô hình và bằng người, mỗi cách có điểm yếu."
  - "20–50 tác vụ lấy từ lỗi thật là điểm khởi đầu tốt."
stats:
  - { value: "17,9%", label: "tỷ lệ kịch bản lõi mỗi mô hình được đánh giá trung bình trước HELM; HELM nâng lên 96,0%", label_en: "average share of core scenarios models were tested on before HELM; HELM raised it to 96.0%" }
  - { value: "20–50", label: "tác vụ đơn giản từ lỗi thật để bắt đầu (Anthropic)", label_en: "simple tasks from real failures to start with (Anthropic)" }
visuals:
  - type: flow
    title: "Vòng đánh giá năm bước"
    title_en: "Five-step evaluation loop"
    steps:
      - { title: "Mục tiêu", title_en: "Objective", text: "Thế nào là làm đúng", text_en: "Define success" }
      - { title: "Dữ liệu", title_en: "Dataset", text: "Câu hỏi giống thực tế", text_en: "Realistic cases" }
      - { title: "Chỉ số", title_en: "Metrics", text: "Cách chấm và ngưỡng đạt", text_en: "Grading and thresholds" }
      - { title: "Chạy, so sánh", title_en: "Run and compare", text: "Đối chiếu các phiên bản", text_en: "Compare versions" }
      - { title: "Lặp lại", title_en: "Repeat", text: "Đánh giá liên tục", text_en: "Evaluate continuously" }
    source: "OpenAI, Evaluation best practices"
  - type: cards
    title: "Ba loại bộ chấm"
    title_en: "Three kinds of grader"
    items:
      - { tag: "Mã", tag_en: "Code", title: "Chấm bằng quy tắc", text: "Nhanh, rẻ, lặp lại được; cứng nhắc với câu trả lời đúng theo cách khác.", text_en: "Fast, cheap, reproducible; brittle to valid variations." }
      - { tag: "Mô hình", tag_en: "Model", title: "LLM làm giám khảo", text: "Linh hoạt; không tất định, cần đối chiếu với người.", text_en: "Flexible; non-deterministic and needs human calibration." }
      - { tag: "Người", tag_en: "Human", title: "Chuyên gia chấm", text: "Chuẩn nhất; chậm và tốn.", text_en: "Gold standard; slow and costly." }
    source: "Anthropic"
implications:
  - "Đưa bộ đánh giá và ngưỡng nghiệm thu vào đề xuất và hợp đồng."
  - "Khi khảo sát, xin khách hàng ví dụ lỗi thật đã gặp."
  - "Dự trù công chạy lại eval mỗi khi đổi mô hình, prompt hoặc dữ liệu."
glossary:
  - { term: "Eval", meaning: "Bài kiểm tra chất lượng hệ thống AI, gồm đầu vào, tiêu chí đúng và cách chấm." }
  - { term: "Benchmark", meaning: "Bộ đề chuẩn công khai để so sánh các mô hình." }
  - { term: "Grader", meaning: "Bộ chấm điểm một khía cạnh của kết quả." }
  - { term: "Trial", meaning: "Một lần chạy thử cho một tác vụ." }
  - { term: "Regression eval", meaning: "Bộ kiểm tra để phát hiện thứ từng chạy đúng nay bị hỏng." }
  - { term: "LLM-as-a-judge", meaning: "Dùng một mô hình ngôn ngữ để chấm đầu ra của hệ thống AI." }
  - { term: "Transcript", meaning: "Bản ghi đầy đủ một lần chạy, gồm câu trả lời và các lần gọi công cụ." }
sources:
  - title: "Demystifying evals for AI agents"
    url: "https://anthropic.com/engineering/demystifying-evals-for-ai-agents"
    publisher: "Anthropic, 09/01/2026"
  - title: "Evaluation best practices"
    url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
    publisher: "OpenAI Developers"
  - title: "Holistic Evaluation of Language Models (HELM)"
    url: "https://arxiv.org/pdf/2211.09110"
    publisher: "Stanford CRFM, arXiv 2211.09110"
---

## Benchmark và eval khác nhau thế nào [en] Benchmarks versus evals

**Benchmark** là bộ đề chung để so các mô hình. **Eval** là bài kiểm tra do dự án tự viết, đo xem hệ thống có làm được việc cụ thể hay không, ví dụ trích đúng số hợp đồng hay từ chối đúng câu hỏi ngoài phạm vi. Điểm cao trên bảng xếp hạng chưa nói gì về hồ sơ của khách hàng.

[en] A **benchmark** is a shared test for comparing models. An **eval** is a test the project writes to check whether the system does a specific job, such as extracting the right contract number or declining out-of-scope questions. A high leaderboard score says nothing about the client's own files.

Một điểm số duy nhất cũng dễ che khuất đánh đổi. Nghiên cứu **HELM** của Stanford đánh giá 30 mô hình theo bảy chỉ số: độ chính xác, hiệu chỉnh độ tin cậy, độ bền, công bằng, thiên lệch, độc hại và hiệu quả. Đây là nghiên cứu công bố từ trước, nên dùng cho phương pháp chứ không dùng để xếp hạng mô hình hiện nay.

[en] A single score can also hide trade-offs. Stanford's **HELM** study evaluated 30 models on seven measures: accuracy, calibration, robustness, fairness, bias, toxicity and efficiency. It is an older study, so use it for method, not to rank today's models.

## Cấu tạo một eval [en] Anatomy of an eval

Theo Anthropic, mỗi **tác vụ** có đầu vào và tiêu chí thành công. Vì đầu ra thay đổi giữa các lần chạy, một tác vụ được chạy nhiều **lần thử**. **Bộ chấm** cho điểm, còn **bản ghi** lưu lại toàn bộ quá trình. Với AI agent, nên chấm cả **kết quả cuối** trong hệ thống: đơn đặt chỗ có thật sự nằm trong cơ sở dữ liệu không, thay vì tin câu agent nói "đã đặt xong".

[en] As Anthropic describes it, each **task** has inputs and success criteria. Because outputs vary, a task is run in several **trials**. **Graders** score it and the **transcript** records what happened. For agents, also grade the **outcome** in the system: is the booking actually in the database, rather than trusting the agent's "done".

[[visual:0]]

## Chọn cách chấm [en] Choosing how to grade

[[visual:1]]

Thứ gì kiểm tra được bằng mã thì nên chấm bằng mã. Khi dùng mô hình làm giám khảo, OpenAI khuyên dùng so sánh cặp hoặc đạt/không đạt, kiểm soát độ dài câu trả lời vì giám khảo dễ thiên về câu dài, và đối chiếu với nhãn của người trước khi mở rộng.

[en] Grade with code whatever code can check. When using a model as judge, OpenAI advises pairwise or pass/fail scoring, controlling for response length because judges can favour longer answers, and validating against human labels before scaling.

## Một lần đúng chưa phải ổn định [en] One success is not reliability

Anthropic phân biệt **pass@k** (ít nhất một trong k lần đúng) với **pass^k** (cả k lần đều đúng). Ví dụ hãng nêu: tỷ lệ đúng 75% mỗi lần thì xác suất đúng cả ba lần chỉ khoảng 42%. Công cụ phục vụ khách hàng thường cần chỉ số thứ hai.

[en] Anthropic separates **pass@k** (at least one success in k tries) from **pass^k** (all k succeed). Its example: a 75% per-trial rate gives only about a 42% chance of three successes in a row. Customer-facing tools usually need the second measure.

| Loại eval [en] Eval type | Mục đích [en] Purpose | Kỳ vọng điểm [en] Expected score |
|---|---|---|
| Năng lực [en] Capability | Đo việc hệ thống chưa làm tốt [en] Measures what the system cannot yet do well | Bắt đầu thấp, có đích để cải thiện [en] Starts low, gives a target |
| Hồi quy [en] Regression | Phát hiện lỗi quay lại [en] Catches things that break again | Gần 100% [en] Close to 100% |

## Bắt đầu từ đâu [en] Where to start

Không cần hàng trăm câu. Anthropic cho rằng **20–50 tác vụ** đơn giản lấy từ lỗi thật là khởi đầu tốt. Mỗi tác vụ nên rõ ràng, có đáp án tham chiếu, và bộ đề phải gồm cả trường hợp hệ thống **nên làm** lẫn **không nên làm**. Sau đó hãy đọc bản ghi thường xuyên để biết bộ chấm có chấm đúng.

[en] You do not need hundreds of cases. Anthropic says **20 to 50 simple tasks** drawn from real failures are a great start. Each should be unambiguous with a reference solution, and the set should cover cases where the system **should** and **should not** act. Then read transcripts regularly to check the graders.

OpenAI nêu các lỗi hay gặp: chỉ số quá chung chung, dữ liệu kiểm tra không giống lưu lượng thật, đánh giá theo cảm giác và bỏ qua phản hồi của người dùng.

[en] OpenAI lists common mistakes: overly generic metrics, test data unlike real traffic, judging by feel and ignoring user feedback.

> **Cho tư vấn giải pháp:** một bảng gồm tác vụ, ngưỡng đạt và người chấm, thống nhất trước khi làm thử nghiệm, giúp tránh tranh cãi lúc nghiệm thu.
>
> [en] **For solution consultants:** a sheet of tasks, pass thresholds and graders, agreed before the pilot, avoids arguments at acceptance.
