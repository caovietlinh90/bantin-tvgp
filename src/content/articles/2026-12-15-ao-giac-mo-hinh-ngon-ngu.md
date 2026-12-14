---
title: "Ảo giác của mô hình ngôn ngữ đến từ cách huấn luyện và chấm điểm, nên phải kiểm soát bằng thiết kế"
dek: "Mô hình được thưởng khi đoán đúng nhưng không bị phạt nặng khi đoán sai, nên nói sai một cách tự tin. Tra cứu tài liệu làm giảm lỗi nhưng không xóa được."
category: kien-thuc
publishedAt: 2026-12-15T06:30:00+07:00
readMinutes: 7
tags: ["Ảo giác", "Đánh giá mô hình", "RAG", "Kiểm soát chất lượng"]
en:
  title: "Language model hallucinations come from how models are trained and graded, so they must be controlled by design"
  dek: "Models are rewarded for guessing right but not penalised enough for guessing wrong, so they state errors with confidence. Retrieval lowers the error rate without removing it."
  keyPoints:
    - "OpenAI researchers argue that standard training and grading reward guessing over admitting uncertainty."
    - "A Stanford study found specialised legal research tools still hallucinated in more than 17% and more than 34% of queries."
    - "Allowing \"I don't know\", quoting sources and checking citations reduce errors, but important output still needs verification."
  implications:
    - "Do not promise a client zero hallucinations. Commit to a measured error rate on an agreed test set and a process for handling errors."
    - "Put \"refuse when evidence is missing\" into acceptance criteria and test it with questions whose answers are not in the documents."
    - "For legal, financial and claims use cases, require a quoted source for each conclusion and a human sign-off."
    - "When comparing models, ask for accuracy, error rate and abstention rate, not accuracy alone."
keyPoints:
  - "Nhóm nghiên cứu của OpenAI cho rằng cách huấn luyện và chấm điểm phổ biến thưởng cho việc đoán hơn là nhận là không biết."
  - "Nghiên cứu của Stanford: công cụ tra cứu pháp luật chuyên dụng vẫn ảo giác ở hơn 17% và hơn 34% câu hỏi."
  - "Cho phép nói \"không biết\", trích nguyên văn và kiểm trích dẫn giúp giảm lỗi, nhưng kết quả quan trọng vẫn phải được kiểm tra."
stats:
  - value: "75%"
    label: "tỷ lệ trả lời sai của o4-mini trên SimpleQA, khi hầu như không từ chối (OpenAI, 05/09/2025)"
    label_en: "o4-mini error rate on SimpleQA while almost never abstaining (OpenAI, 5 September 2025)"
  - value: "26%"
    label: "tỷ lệ sai của gpt-5-thinking-mini trên cùng bộ đề, khi từ chối 52% câu"
    label_en: "gpt-5-thinking-mini error rate on the same test, abstaining on 52%"
  - value: ">17%"
    label: "câu hỏi pháp lý mà Lexis+ AI trả lời sai thông tin (Stanford HAI, 23/05/2024)"
    label_en: "of legal queries where Lexis+ AI gave incorrect information (Stanford HAI, 23 May 2024)"
visuals:
  - type: compare
    title: "SimpleQA: hai mô hình, hai cách xử lý khi không chắc"
    title_en: "SimpleQA: two models, two ways of handling uncertainty"
    unit: "%"
    series: ["gpt-5-thinking-mini", "o4-mini"]
    data:
      - { label: "Từ chối trả lời", label_en: "Abstention", values: [52, 1] }
      - { label: "Trả lời đúng", label_en: "Accurate", values: [22, 24] }
      - { label: "Trả lời sai", label_en: "Error", values: [26, 75] }
    source: "OpenAI, Why language models hallucinate, 05/09/2025"
  - type: flow
    title: "Luồng kiểm soát cho trợ lý trả lời dựa trên tài liệu"
    title_en: "Control flow for a document-grounded assistant"
    steps:
      - { title: "Tra cứu", title_en: "Retrieve", text: "Lấy đoạn liên quan từ kho tài liệu được phép", text_en: "Fetch relevant passages from approved documents" }
      - { title: "Trích nguyên văn", title_en: "Quote", text: "Không có đoạn phù hợp thì nói không tìm thấy", text_en: "If nothing fits, say nothing was found" }
      - { title: "Trả lời", title_en: "Answer", text: "Chỉ dùng tài liệu đã cung cấp", text_en: "Use only the supplied documents" }
      - { title: "Kiểm trích dẫn", title_en: "Check citations", text: "Bỏ khẳng định không có đoạn trích đỡ", text_en: "Drop claims no quote supports" }
      - { title: "Người duyệt", title_en: "Human review", text: "Bắt buộc với quyết định rủi ro cao", text_en: "Required for high-risk decisions" }
implications:
  - "Không hứa với khách hàng \"không còn ảo giác\". Cam kết tỷ lệ lỗi đo trên bộ đề đã thống nhất và quy trình xử lý khi sai."
  - "Đưa yêu cầu \"từ chối khi thiếu căn cứ\" vào tiêu chí nghiệm thu, thử bằng câu hỏi mà tài liệu không có đáp án."
  - "Với bài toán pháp lý, tài chính, bồi thường, yêu cầu đoạn trích nguồn cho từng kết luận và người ký duyệt."
  - "Khi so sánh mô hình, hỏi đủ tỷ lệ đúng, tỷ lệ sai và tỷ lệ từ chối, không chỉ tỷ lệ đúng."
glossary:
  - { term: "Hallucination", meaning: "Ảo giác: mô hình đưa ra thông tin sai nhưng trình bày như đúng." }
  - { term: "Abstention", meaning: "Từ chối trả lời hoặc nói không chắc khi thiếu căn cứ." }
  - { term: "Grounding", meaning: "Buộc câu trả lời dựa trên tài liệu hoặc dữ liệu cụ thể." }
  - { term: "Misgrounded", meaning: "Nội dung đúng nhưng nguồn được dẫn không đỡ cho khẳng định đó." }
  - { term: "Benchmark", meaning: "Bộ đề chuẩn để đo và so sánh mô hình." }
  - { term: "RAG", meaning: "Cho mô hình tra cứu tài liệu trước khi trả lời." }
sources:
  - title: "Why Language Models Hallucinate (arXiv:2509.04664)"
    url: "https://arxiv.org/abs/2509.04664"
    publisher: "Kalai và cộng sự, 04/09/2025"
  - title: "Why language models hallucinate"
    url: "https://openai.com/index/why-language-models-hallucinate/"
    publisher: "OpenAI, 05/09/2025"
  - title: "AI on Trial: Legal Models Hallucinate in 1 out of 6 (or More) Benchmarking Queries"
    url: "https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries"
    publisher: "Stanford HAI, 23/05/2024, cập nhật 30/05/2024"
  - title: "Reduce hallucinations"
    url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
    publisher: "Anthropic, tài liệu cho nhà phát triển (truy cập 15/12/2026)"
---

## Ảo giác là gì [en] What hallucination means

**Ảo giác** là khi mô hình ngôn ngữ đưa ra một điều sai với giọng điệu chắc chắn: một ngày sinh, một điều khoản, một bản án không tồn tại. Nghiên cứu của Stanford về công cụ tra cứu pháp luật tách hai dạng: **nội dung sai**, và **dẫn nguồn sai**, tức mô tả đúng nhưng nguồn được dẫn không đỡ cho khẳng định. Dạng thứ hai khó phát hiện hơn vì nhìn có vẻ đã được kiểm chứng.

[en] A **hallucination** is when a language model states something false with confidence: a birth date, a clause, a court ruling that does not exist. Stanford's study of legal research tools separates two kinds: **incorrect content**, and **misgrounded** answers, where the description is right but the cited source does not support it. The second is harder to spot because it looks verified.

## Vì sao mô hình đoán [en] Why models guess

Bài nghiên cứu của Adam Tauman Kalai và cộng sự, công bố trên arXiv ngày 04/09/2025, nêu hai nguyên nhân. Thứ nhất, ở giai đoạn **tiền huấn luyện**, những dữ kiện hiếm và tùy ý, ví dụ ngày sinh của một người, không suy ra được từ quy luật ngôn ngữ, nên mô hình tạo ra câu nghe hợp lý nhưng sai. Thứ hai, các **bộ đề đánh giá** phổ biến chỉ tính đúng hay sai. Giống thi trắc nghiệm không trừ điểm, bỏ trống được không điểm còn đoán thì có cơ hội, nên mô hình học cách đoán.

[en] The paper by Adam Tauman Kalai and colleagues, posted to arXiv on 4 September 2025, gives two causes. First, in **pretraining**, rare and arbitrary facts, such as someone's birthday, cannot be inferred from language patterns, so the model produces plausible but false statements. Second, popular **evaluations** only score right or wrong. As in a multiple-choice exam with no penalty, a blank earns nothing while a guess might score, so models learn to guess.

Đề xuất của nhóm là **phạt lỗi tự tin nặng hơn** việc nói không chắc, và cho điểm một phần khi mô hình rào đón đúng mực. Theo họ, chỉ thêm vài bài kiểm tra về sự không chắc chắn là chưa đủ; phải đổi cách chấm của chính các bảng xếp hạng đang dùng.

[en] The authors propose **penalising confident errors more** than uncertainty and giving partial credit for appropriate hedging. In their view, adding a few uncertainty tests on the side is not enough; the scoring of the leaderboards in use has to change.

[[visual:0]]

Số liệu trên cho thấy vì sao nhìn mỗi **tỷ lệ đúng** sẽ chọn nhầm. o4-mini đúng 24%, nhỉnh hơn mức 22% của gpt-5-thinking-mini, nhưng sai tới 75% vì gần như không bao giờ từ chối. Mô hình còn lại từ chối 52% câu và chỉ sai 26%. Đây là kết quả trên một bộ đề hỏi dữ kiện ngắn do chính OpenAI công bố, không phải tỷ lệ lỗi chung của mọi công việc.

[en] These figures show why **accuracy** alone leads to the wrong choice. o4-mini scored 24%, slightly above gpt-5-thinking-mini's 22%, but was wrong 75% of the time because it almost never abstained. The other model abstained on 52% and was wrong on 26%. This is one short-fact test published by OpenAI itself, not a general error rate for all work.

## Tra cứu tài liệu giúp nhưng chưa đủ [en] Retrieval helps but is not enough

Cho mô hình **tra cứu tài liệu** trước khi trả lời (RAG) là cách giảm lỗi phổ biến. Nghiên cứu của Stanford HAI công bố ngày 23/05/2024, cập nhật ngày 30/05/2024, thử hơn 200 câu hỏi mở đăng ký trước. Lexis+ AI và Ask Practical Law AI trả lời sai thông tin ở hơn 17% câu; công cụ AI-Assisted Research của Westlaw ảo giác ở hơn 34%. Cả ba là sản phẩm chuyên ngành có tra cứu nguồn. Một nghiên cứu trước đó ghi nhận chatbot phổ thông ảo giác 58–82% trên câu hỏi pháp lý. Kết quả đo ở thời điểm năm 2024, sản phẩm hiện tại có thể khác.

[en] Letting a model **retrieve documents** before answering (RAG) is the common fix. A Stanford HAI study published on 23 May 2024 and updated on 30 May 2024 ran more than 200 pre-registered open-ended queries. Lexis+ AI and Ask Practical Law AI gave incorrect information more than 17% of the time; Westlaw's AI-Assisted Research hallucinated more than 34% of the time. All three are specialised retrieval-based products. An earlier study found general chatbots hallucinating 58–82% of the time on legal queries. These are 2024 measurements and current products may differ.

## Kiểm soát bằng thiết kế [en] Control by design

Tài liệu dành cho nhà phát triển của Anthropic nêu vài kỹ thuật dễ áp dụng: **cho phép mô hình nói không biết**; với tài liệu dài, yêu cầu **trích nguyên văn** trước rồi mới phân tích; buộc mỗi khẳng định có **trích dẫn đỡ** và rút lại nếu không tìm được; giới hạn chỉ dùng tài liệu đã cấp. Với việc quan trọng, có thể chạy cùng câu hỏi nhiều lần và so sánh: kết quả lệch nhau là tín hiệu nghi ngờ. Chính tài liệu này nói các kỹ thuật **giảm chứ không loại bỏ** ảo giác.

[en] Anthropic's developer documentation lists practical techniques: **allow the model to say it does not know**; for long documents, ask for **word-for-word quotes** before analysis; require a **supporting quote** for every claim and retract those without one; restrict answers to the supplied documents. For important work, run the same question several times and compare: disagreement is a warning sign. The documentation itself says these techniques **reduce but do not eliminate** hallucinations.

[[visual:1]]

| Kỹ thuật [en] Technique | Chặn loại lỗi nào [en] What it catches | Giá phải trả [en] Cost |
|---|---|---|
| Cho phép nói không biết [en] Allow "I don't know" | Đoán khi thiếu dữ kiện [en] Guessing without facts | Nhiều câu bị từ chối hơn [en] More unanswered questions |
| Trích nguyên văn trước [en] Quote first | Diễn giải lệch tài liệu [en] Drifting from the document | Phản hồi dài và chậm hơn [en] Longer, slower replies |
| Kiểm từng trích dẫn [en] Verify each citation | Dẫn nguồn không đỡ [en] Misgrounded claims | Thêm bước xử lý [en] Extra processing step |
| Chạy nhiều lần rồi so [en] Run several times and compare | Câu trả lời thiếu ổn định [en] Unstable answers | Chi phí gọi mô hình tăng [en] Higher model cost |
| Người duyệt [en] Human review | Lỗi lọt qua các lớp trên [en] Errors that slip through | Cần nhân sự và thời gian [en] Staff time |

> **Lưu ý:** một trợ lý không bao giờ từ chối là dấu hiệu cần kiểm tra, không phải ưu điểm. Khi nghiệm thu, nên có sẵn một nhóm câu hỏi mà tài liệu không trả lời được.
>
> [en] **Note:** an assistant that never refuses is something to investigate, not a strength. Acceptance tests should include questions the documents cannot answer.
