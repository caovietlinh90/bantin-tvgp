---
title: "Mô hình ngôn ngữ lớn hoạt động thế nào: từ token, cơ chế chú ý đến sinh văn bản"
dek: "Hiểu đúng bốn khái niệm token, embedding, self-attention và dự đoán token tiếp theo giúp người làm tư vấn giải thích được vì sao AI mạnh, vì sao nó sai, và vì sao chi phí tính theo token."
category: kien-thuc
publishedAt: 2026-12-05T21:00:00+07:00
readMinutes: 8
tags: ["Mô hình ngôn ngữ lớn", "Transformer", "Token", "Kiến thức AI nền tảng"]
en:
  title: "How large language models work: from tokens and attention to text generation"
  dek: "Understanding four concepts, tokens, embeddings, self-attention and next-token prediction, helps consultants explain why AI is powerful, why it makes mistakes, and why costs are counted in tokens."
  keyPoints:
    - "An LLM does not read words; it reads tokens, which can be a whole word, part of a word or a single character."
    - "The Transformer architecture (Google, 2017) relies entirely on attention, letting the model weigh how much each token affects the meaning of every other token."
    - "An LLM generates text by repeatedly predicting the next most likely token. That is the source of both its fluency and its hallucinations."
  implications:
    - "When clients ask about AI costs, explain that billing is per token (input, output and sometimes cached), so long documents and long chats cost more."
    - "Hallucination is a by-product of how LLMs work, not a bug that will be fully fixed. Solutions must include source grounding, checks and human review for important decisions."
    - "The context window limits how much the model sees at once. Large document sets need chunking, summarization or retrieval rather than pasting everything in."
    - "Token counts vary by model and language, so compare models by total tokens and cost per successful task, not by price per million tokens alone."
keyPoints:
  - "Mô hình ngôn ngữ lớn không đọc chữ mà đọc token, có thể là một từ, một phần của từ hoặc một ký tự."
  - "Kiến trúc Transformer (Google, 2017) dựa hoàn toàn vào cơ chế chú ý, cho phép mô hình cân nhắc mỗi token ảnh hưởng thế nào tới nghĩa của các token khác."
  - "Mô hình sinh văn bản bằng cách lặp lại việc dự đoán token tiếp theo có xác suất cao. Đây vừa là nguồn gốc sự trôi chảy, vừa là nguồn gốc của 'ảo giác'."
stats:
  - value: "2017"
    label: "năm Google công bố bài báo 'Attention Is All You Need', khai sinh kiến trúc Transformer"
    label_en: "year Google published 'Attention Is All You Need', introducing the Transformer architecture"
  - value: "3,5 ngày"
    label: "thời gian huấn luyện Transformer lớn trên 8 GPU P100 để đạt kỷ lục dịch Anh–Đức (Vaswani và cộng sự, 2017)"
    label_en: "training time for the big Transformer on 8 P100 GPUs to set the English–German record (Vaswani et al., 2017)"
  - value: "≈ 75 từ"
    label: "tương đương 100 token tiếng Anh theo quy ước ước lượng của OpenAI"
    label_en: "roughly equals 100 English tokens, per OpenAI's rule of thumb"
visuals:
  - type: flow
    title: "Một câu hỏi đi qua mô hình ngôn ngữ lớn như thế nào"
    title_en: "How a question travels through a large language model"
    steps:
      - { title: "Tách token", title_en: "Tokenize", text: "Câu chữ được cắt thành các token và đổi thành mã số", text_en: "Text is split into tokens and turned into IDs" }
      - { title: "Embedding", title_en: "Embed", text: "Mỗi token thành một vector số biểu diễn nghĩa", text_en: "Each token becomes a numeric vector of meaning" }
      - { title: "Các lớp chú ý", title_en: "Attention layers", text: "Mỗi token cân nhắc mức liên quan tới token khác, qua nhiều lớp", text_en: "Each token weighs its relevance to others, across many layers" }
      - { title: "Tính xác suất", title_en: "Score", text: "Gán xác suất cho từng token có thể đứng tiếp theo", text_en: "Assign a probability to each possible next token" }
      - { title: "Chọn và lặp lại", title_en: "Pick and repeat", text: "Thêm token vừa chọn vào ngữ cảnh rồi dự đoán tiếp", text_en: "Append the chosen token and predict again" }
  - type: cards
    title: "Bốn khái niệm cần nắm"
    title_en: "Four concepts to know"
    items:
      - { tag: "Đơn vị", tag_en: "Unit", title: "Token", text: "Đơn vị mô hình xử lý và tính phí. Với tiếng Anh, 1 token khoảng 4 ký tự hay ¾ từ; mỗi mô hình tách token khác nhau.", text_en: "The unit a model processes and bills. In English, 1 token is about 4 characters or ¾ of a word; each model tokenizes differently." }
      - { tag: "Biểu diễn", tag_en: "Representation", title: "Embedding", text: "Vector số biểu diễn nghĩa của token; các từ gần nghĩa có vector gần nhau.", text_en: "A numeric vector representing a token's meaning; similar words have nearby vectors." }
      - { tag: "Cơ chế", tag_en: "Mechanism", title: "Self-attention", text: "Với mỗi token, mô hình hỏi các token khác ảnh hưởng bao nhiêu tới cách hiểu token đó.", text_en: "For each token, the model asks how much every other token affects its interpretation." }
      - { tag: "Giới hạn", tag_en: "Limit", title: "Cửa sổ ngữ cảnh", text: "Tổng số token đầu vào và đầu ra mô hình xử lý được trong một lần.", text_en: "The total input and output tokens a model can handle at once." }
    source: "Google Machine Learning Crash Course; OpenAI Help Center"
glossary:
  - { term: "LLM (Large Language Model)", meaning: "Mô hình ngôn ngữ lớn: mạng nơ-ron được huấn luyện trên lượng văn bản rất lớn để dự đoán và sinh văn bản." }
  - { term: "Token", meaning: "Đơn vị văn bản nhỏ nhất mô hình xử lý: một từ, một phần của từ hoặc một ký tự." }
  - { term: "Embedding", meaning: "Vector số biểu diễn nghĩa của token hoặc đoạn văn, dùng để so sánh mức gần nghĩa." }
  - { term: "Transformer", meaning: "Kiến trúc mạng nơ-ron dựa trên cơ chế chú ý, nền tảng của hầu hết mô hình ngôn ngữ lớn hiện nay." }
  - { term: "Self-attention", meaning: "Cơ chế tự chú ý: mỗi token tính mức liên quan tới các token khác trong cùng chuỗi." }
  - { term: "Context window", meaning: "Cửa sổ ngữ cảnh: số token tối đa mô hình xử lý trong một lần, gồm cả đầu vào và đầu ra." }
  - { term: "Hallucination", meaning: "Ảo giác: mô hình tạo ra nội dung nghe hợp lý nhưng sai sự thật." }
  - { term: "Instruction tuning", meaning: "Tinh chỉnh theo chỉ dẫn: bước huấn luyện thêm giúp mô hình làm theo yêu cầu của người dùng tốt hơn." }
sources:
  - title: "Attention Is All You Need"
    url: "https://arxiv.org/abs/1706.03762"
    publisher: "Vaswani và cộng sự (Google Brain, Google Research), NIPS 2017"
  - title: "LLMs: What's a large language model? – Transformers"
    url: "https://developers.google.com/machine-learning/crash-course/llm/transformers"
    publisher: "Google Machine Learning Crash Course"
  - title: "What are tokens and how to count them?"
    url: "https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them"
    publisher: "OpenAI Help Center"
---

## Bắt đầu từ một ý tưởng: đoán chữ tiếp theo [en] It starts with one idea: guess the next word

Theo khóa học máy học của Google, về bản chất mô hình ngôn ngữ lớn (LLM) là một **cơ chế tự động hoàn thành câu** có thể dự đoán hàng nghìn token liên tiếp. Với mỗi vị trí, mô hình gán xác suất cho các phương án có thể xảy ra. Trong ví dụ của Google, hai cách viết tiếp gần giống nhau cho cùng một câu chỉ chênh nhau 3,1% và 2,9% xác suất.

[en] According to Google's machine learning course, a large language model (LLM) is essentially an **autocomplete mechanism** that can predict thousands of tokens in a row. At each position, the model assigns probabilities to the possible continuations. In Google's example, two similar continuations of the same sentence differ by only 3.1% versus 2.9% probability.

Khi người dùng đặt câu hỏi, câu hỏi đóng vai trò ngữ cảnh cho sẵn, còn câu trả lời là phần mô hình phải "điền vào". Mọi khả năng của chatbot, từ tóm tắt tài liệu đến viết mã, đều xây trên cơ chế này.

[en] When a user asks a question, the question serves as the given context and the answer is the part the model must "fill in". Every chatbot capability, from summarizing documents to writing code, is built on this mechanism.

[[visual:0]]

## Token: đơn vị thật sự của AI [en] Tokens: the real unit of AI

Mô hình không đọc từng chữ như con người. Văn bản được cắt thành **token**, có thể là một từ, một phần của từ hoặc một ký tự. Theo OpenAI, với tiếng Anh, 1 token khoảng 4 ký tự hay ¾ từ, và **100 token tương đương khoảng 75 từ**.

[en] Models do not read word by word as people do. Text is split into **tokens**, which can be a word, part of a word or a single character. According to OpenAI, in English one token is about 4 characters or ¾ of a word, and **100 tokens equal roughly 75 words**.

Token quan trọng vì ba lý do: chi phí API được tính theo token đầu vào, đầu ra và token lưu đệm; giới hạn độ dài được đo bằng token; và **mỗi mô hình tách token khác nhau**, nên cùng một văn bản có thể tốn số token khác nhau tùy mô hình. OpenAI cũng lưu ý giá thấp hơn trên mỗi triệu token chưa chắc đã rẻ hơn về tổng chi phí.

[en] Tokens matter for three reasons: API costs are billed per input, output and cached token; length limits are measured in tokens; and **each model tokenizes differently**, so the same text can cost a different number of tokens depending on the model. OpenAI also notes that a lower price per million tokens does not necessarily mean a lower total cost.

[[visual:1]]

## Transformer và cơ chế chú ý [en] The Transformer and attention

Năm 2017, nhóm nghiên cứu của Google Brain và Google Research công bố bài báo **"Attention Is All You Need"**, đề xuất kiến trúc **Transformer** chỉ dựa trên cơ chế chú ý, bỏ hẳn mạng hồi quy và mạng tích chập vốn phải xử lý tuần tự. Mô hình lớn của họ đạt điểm BLEU 28,4 trong bài dịch Anh–Đức, vượt kết quả tốt nhất trước đó hơn 2 điểm, sau **3,5 ngày huấn luyện trên 8 GPU P100**.

[en] In 2017, researchers at Google Brain and Google Research published **"Attention Is All You Need"**, proposing the **Transformer** architecture based solely on attention and dropping the recurrent and convolutional networks that had to process text sequentially. Their big model scored 28.4 BLEU on English–German translation, beating the previous best by more than 2 points, after **3.5 days of training on 8 P100 GPUs**.

Điểm then chốt là **self-attention**: với mỗi token, mô hình hỏi mọi token khác ảnh hưởng bao nhiêu tới cách hiểu token đó. Google lấy ví dụ câu "The animal didn't cross the street because it was too tired": từ "it" gắn chặt nhất với "animal"; đổi chữ cuối thành "wide" thì "it" chuyển sang gắn với "street". Nhiều "đầu chú ý" chạy song song trong mỗi lớp, nhiều lớp xếp chồng giúp mô hình hiểu ngày càng trừu tượng.

[en] The key is **self-attention**: for each token, the model asks how much every other token affects its interpretation. Google's example is the sentence "The animal didn't cross the street because it was too tired": "it" relates most strongly to "animal"; change the last word to "wide" and "it" shifts to "street". Several attention heads run in parallel in each layer, and stacked layers let the model build increasingly abstract understanding.

| Biến thể [en] Variant | Cách hoạt động [en] How it works | Ứng dụng điển hình [en] Typical use |
|---|---|---|
| Chỉ bộ mã hóa [en] Encoder-only | Nhìn ngữ cảnh hai phía, tạo embedding [en] Looks at both sides of context, produces embeddings | Phân loại, tìm kiếm ngữ nghĩa [en] Classification, semantic search |
| Chỉ bộ giải mã [en] Decoder-only | Chỉ nhìn phía trước, sinh token mới [en] Looks only at preceding text, generates new tokens | Chatbot, viết nội dung, viết mã [en] Chatbots, content, code |
| Mã hóa – giải mã [en] Encoder–decoder | Mã hóa đầu vào rồi giải mã thành đầu ra [en] Encodes input, then decodes into output | Dịch máy [en] Machine translation |

## Huấn luyện: từ đoán chữ bị che đến làm theo chỉ dẫn [en] Training: from guessing masked words to following instructions

Mô hình được huấn luyện bằng cách che bớt token và bắt đoán lại từ ngữ cảnh; sai số được dùng để điều chỉnh hàng tỷ tham số. Sau đó có thể thêm bước **tinh chỉnh theo chỉ dẫn** để mô hình làm theo yêu cầu tốt hơn. Theo Google, Transformer có thể có hàng trăm tỷ, thậm chí hàng nghìn tỷ tham số, và mô hình lớn hơn nhìn chung cho kết quả tốt hơn.

[en] Models are trained by hiding tokens and making the model guess them from context; the error is used to adjust billions of parameters. An optional **instruction tuning** step can follow so the model follows requests better. According to Google, Transformers can have hundreds of billions or even trillions of parameters, and larger ones consistently perform better.

## Vì sao mô hình "ảo giác" [en] Why models hallucinate

Vì mô hình chọn token có xác suất cao chứ không tra cứu sự thật, nó có thể viết ra nội dung **trôi chảy nhưng sai**. Google xếp ảo giác cùng chi phí tính toán và điện năng lớn, độ khó huấn luyện và thiên lệch vào nhóm vấn đề chính của LLM, và lưu ý rằng mô hình có thể trông như đang suy luận toán học nhưng thực chất là đang hoàn thành câu.

[en] Because the model picks likely tokens rather than looking up facts, it can produce content that is **fluent but wrong**. Google lists hallucination alongside high compute and electricity costs, training difficulty and bias as the main problems of LLMs, and notes that a model may look as if it is reasoning mathematically while it is really autocompleting.

> **Lưu ý:** các quy ước quy đổi token trong bài là cho tiếng Anh theo OpenAI. Với tiếng Việt và với từng mô hình khác, số token cho cùng một nội dung có thể khác; nên đo thực tế bằng công cụ đếm token của nhà cung cấp.
>
> [en] **Note:** the token conversions in this article are OpenAI's rules of thumb for English. For Vietnamese and for other models, the token count for the same content may differ; measure it with the provider's token counting tool.
