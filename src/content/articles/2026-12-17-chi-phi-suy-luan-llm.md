---
title: "Chi phí chạy mô hình ngôn ngữ lớn phụ thuộc vào bộ nhớ và cách xếp hàng yêu cầu nhiều hơn vào khối lượng tính toán"
dek: "Vì sao hai hệ thống dùng cùng một mô hình lại có hóa đơn khác hẳn nhau. Bài giải thích từ gốc: prefill, decode, KV cache, batching, lượng tử hóa và prompt caching."
category: kien-thuc
publishedAt: 2026-12-17T06:30:00+07:00
readMinutes: 8
tags: ["Chi phí suy luận", "LLM", "KV cache", "Prompt caching", "Hạ tầng AI"]
en:
  title: "Running a large language model costs more because of memory and request queuing than because of raw computation"
  dek: "Why two systems using the same model can have very different bills. An explanation from first principles: prefill, decode, KV cache, batching, quantization and prompt caching."
  keyPoints:
    - "A request has two phases: prefill reads the prompt in parallel, decode writes the answer one token at a time and is limited by memory bandwidth."
    - "The KV cache grows with context length and concurrent users. In NVIDIA's example it takes about 2 GB for one 4,096-token sequence on Llama 2 7B."
    - "Batching, paged memory, quantization and prompt caching attack different parts of the cost, so they can be combined."
  implications:
    - "Ask for average input tokens, output tokens and peak concurrent requests before sizing hardware or quoting API costs."
    - "For on-premises quotes, budget GPU memory for the KV cache on top of the model weights."
    - "Design prompts so the stable part comes first and is reused. This is often the cheapest saving available on an API."
    - "Put cost per completed business task in the pilot acceptance criteria, next to accuracy."
keyPoints:
  - "Một yêu cầu có hai pha: prefill đọc câu lệnh song song, decode viết câu trả lời từng token một và bị giới hạn bởi băng thông bộ nhớ."
  - "KV cache tăng theo độ dài ngữ cảnh và số người dùng đồng thời. Trong ví dụ của NVIDIA, một chuỗi 4.096 token trên Llama 2 7B đã chiếm khoảng 2 GB."
  - "Batching, quản lý bộ nhớ theo trang, lượng tử hóa và prompt caching đánh vào các phần chi phí khác nhau, nên có thể dùng kết hợp."
stats:
  - { value: "~2 GB", label: "KV cache cho một chuỗi 4.096 token, Llama 2 7B ở 16-bit (NVIDIA)", label_en: "KV cache for one 4,096-token sequence, Llama 2 7B at 16-bit (NVIDIA)" }
  - { value: "~14 GB", label: "bộ nhớ riêng cho trọng số của Llama 2 7B ở 16-bit (NVIDIA)", label_en: "memory for the Llama 2 7B weights alone at 16-bit (NVIDIA)" }
  - { value: "2–4 lần", label: "mức tăng thông lượng của vLLM so với FasterTransformer và Orca ở cùng độ trễ (Kwon và cộng sự, 2023)", label_en: "2–4x throughput of vLLM over FasterTransformer and Orca at the same latency (Kwon et al., 2023)" }
  - { value: "10%", label: "giá token đọc từ cache so với giá token đầu vào thường, theo bảng giá trong bài của Anthropic", label_en: "price of a cached input token relative to a normal one, per Anthropic's published table" }
visuals:
  - type: flow
    title: "Đường đi của một yêu cầu qua mô hình"
    title_en: "The path of a request through the model"
    steps:
      - { title: "Nhận câu lệnh", title_en: "Receive prompt", text: "Chỉ dẫn, tài liệu, lịch sử hội thoại", text_en: "Instructions, documents, chat history" }
      - { title: "Prefill", title_en: "Prefill", text: "Xử lý mọi token đầu vào song song", text_en: "Process all input tokens in parallel" }
      - { title: "Lập KV cache", title_en: "Build KV cache", text: "Lưu key và value của từng token", text_en: "Store keys and values for each token" }
      - { title: "Decode", title_en: "Decode", text: "Sinh từng token, mỗi bước đọc lại trọng số và cache", text_en: "Generate token by token, re-reading weights and cache" }
      - { title: "Giải phóng", title_en: "Release", text: "Trả bộ nhớ cho yêu cầu kế tiếp", text_en: "Free memory for the next request" }
  - type: bar
    title: "Bộ nhớ cần cho Llama 2 7B ở 16-bit, một yêu cầu 4.096 token"
    title_en: "Memory for Llama 2 7B at 16-bit, one 4,096-token request"
    unit: "GB"
    data:
      - { label: "Trọng số mô hình", label_en: "Model weights", value: 14 }
      - { label: "KV cache của một chuỗi", label_en: "KV cache for one sequence", value: 2 }
    source: "NVIDIA Technical Blog, Mastering LLM Techniques: Inference Optimization (giá trị xấp xỉ)"
  - type: cards
    title: "Bốn đòn bẩy chi phí"
    title_en: "Four cost levers"
    items:
      - { tag: "Thông lượng", tag_en: "Throughput", title: "In-flight batching", text: "Yêu cầu xong rời lô ngay, yêu cầu mới vào thay", text_en: "Finished requests leave the batch at once and new ones take their place" }
      - { tag: "Bộ nhớ", tag_en: "Memory", title: "PagedAttention", text: "Chia KV cache thành các khối như trang bộ nhớ", text_en: "Splits the KV cache into blocks, like memory pages" }
      - { tag: "Kích thước", tag_en: "Size", title: "Quantization", text: "Giảm độ chính xác số, thường xuống 8 bit hoặc thấp hơn", text_en: "Lowers numeric precision, often to 8 bits or fewer" }
      - { tag: "Tái sử dụng", tag_en: "Reuse", title: "Prompt caching", text: "Không tính lại phần câu lệnh lặp lại giữa các lần gọi", text_en: "Avoids reprocessing the part of the prompt repeated across calls" }
implications:
  - "Trước khi tính cấu hình máy hay báo giá API, hỏi khách hàng ba số: token đầu vào trung bình, token đầu ra trung bình và số yêu cầu đồng thời lúc cao điểm."
  - "Với báo giá triển khai tại chỗ, dành bộ nhớ GPU cho KV cache ngoài phần trọng số. Cấu hình chỉ vừa đủ chứa mô hình sẽ nghẽn khi có nhiều người dùng."
  - "Thiết kế câu lệnh để phần cố định đứng trước và được dùng lại. Với dịch vụ API, đây thường là khoản tiết kiệm dễ lấy nhất."
  - "Đưa chi phí trên một tác vụ nghiệp vụ hoàn thành vào tiêu chí nghiệm thu pilot, đặt cạnh độ chính xác."
glossary:
  - { term: "Inference", meaning: "Suy luận: giai đoạn chạy mô hình đã huấn luyện để trả lời yêu cầu." }
  - { term: "Prefill", meaning: "Pha xử lý toàn bộ câu lệnh đầu vào, chạy song song trên các token." }
  - { term: "Decode", meaning: "Pha sinh câu trả lời, từng token nối tiếp nhau." }
  - { term: "KV cache", meaning: "Bộ nhớ đệm lưu key và value của các token đã xử lý để không phải tính lại." }
  - { term: "Throughput", meaning: "Thông lượng: khối lượng yêu cầu hoặc token hệ thống xử lý trong một đơn vị thời gian." }
  - { term: "Quantization", meaning: "Lượng tử hóa: biểu diễn trọng số hoặc giá trị trung gian bằng ít bit hơn." }
  - { term: "Speculative inference", meaning: "Mô hình nhỏ đoán trước vài token, mô hình lớn kiểm tra song song và giữ phần đúng." }
sources:
  - title: "Mastering LLM Techniques: Inference Optimization"
    url: "https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization"
    publisher: "NVIDIA Technical Blog, 17/11/2023 (cập nhật 27/12/2025)"
  - title: "Efficient Memory Management for Large Language Model Serving with PagedAttention"
    url: "https://arxiv.org/abs/2309.06180"
    publisher: "Kwon và cộng sự, arXiv, 12/09/2023 (SOSP 2023)"
  - title: "Prompt caching with Claude"
    url: "https://claude.com/resources/articles/prompt-caching"
    publisher: "Anthropic, trang đề ngày 14/08/2025"
---

## Vấn đề [en] The problem

Một trợ lý AI chạy tốt khi demo cho mười người có thể trở nên chậm và đắt khi mở cho cả nghìn nhân viên, dù **mô hình không đổi**. Để giải thích điều đó với khách hàng, người tư vấn cần hiểu việc gì xảy ra trên máy chủ từ lúc câu hỏi tới đến lúc câu trả lời xong. Bài này nối tiếp loạt bài về cách mô hình ngôn ngữ lớn hoạt động: ở đó ta đã biết mô hình sinh văn bản từng token một. Ở đây ta xem điều đó tốn kém ra sao.

[en] An AI assistant that runs well in a demo for ten people can become slow and expensive once it is opened to a thousand employees, even though **the model has not changed**. To explain this to a client, an advisor needs to know what happens on the server between the question arriving and the answer finishing. This piece follows on from our series on how large language models work: there we saw that a model generates text one token at a time. Here we look at what that costs.

## Hai pha rất khác nhau [en] Two very different phases

Pha thứ nhất là **prefill**. Mô hình nhận toàn bộ câu lệnh và xử lý mọi token đầu vào cùng lúc. Theo tài liệu kỹ thuật của NVIDIA, đây là phép nhân ma trận với ma trận, song song hóa cao và tận dụng tốt GPU.

[en] The first phase is **prefill**. The model takes the whole prompt and processes all input tokens at once. As NVIDIA's technical guide explains, this is a matrix-matrix operation that is highly parallel and uses the GPU well.

Pha thứ hai là **decode**. Mô hình viết câu trả lời từng token, token sau phụ thuộc token trước. Mỗi bước là phép nhân ma trận với vector, không dùng hết năng lực tính toán. Thứ quyết định tốc độ lúc này là dữ liệu (trọng số và các giá trị đã lưu) được chuyển từ bộ nhớ lên GPU nhanh đến đâu. Người trong nghề gọi tình trạng này là **memory-bound**.

[en] The second phase is **decode**. The model writes the answer token by token, each depending on the previous ones. Each step is a matrix-vector operation that leaves much of the compute idle. What sets the speed now is how fast data (weights and stored values) moves from memory to the GPU. Practitioners call this being **memory-bound**.

[[visual:0]]

## KV cache: chỗ tốn bộ nhớ ít được tính đến [en] The KV cache: the memory cost people forget

Cơ chế attention cần so token mới với mọi token trước đó. Để khỏi tính lại từ đầu ở mỗi bước, hệ thống lưu lại hai nhóm giá trị của từng token, gọi là key và value. Vùng lưu này là **KV cache**.

[en] Attention compares each new token with all earlier ones. To avoid recomputing everything at every step, the system stores two sets of values for each token, called keys and values. That store is the **KV cache**.

NVIDIA đưa ra một ví dụ dễ nhớ. Với Llama 2 7B ở độ chính xác 16-bit, riêng trọng số chiếm khoảng 14 GB. Một yêu cầu duy nhất dài 4.096 token cần thêm khoảng 2 GB cho KV cache. Công thức tỷ lệ thuận với cả độ dài chuỗi và số yêu cầu chạy cùng lúc, nên **ngữ cảnh dài hơn hoặc nhiều người dùng hơn đều ăn thẳng vào bộ nhớ GPU**.

[en] NVIDIA gives a memorable example. For Llama 2 7B at 16-bit precision, the weights alone take about 14 GB. A single 4,096-token request needs roughly another 2 GB for the KV cache. The formula scales with both sequence length and the number of concurrent requests, so **longer context or more users both eat directly into GPU memory**.

[[visual:1]]

## Bốn cách giảm chi phí [en] Four ways to cut the cost

**Batching** gom nhiều yêu cầu chạy chung để một lần đọc trọng số phục vụ nhiều người. Cách gom tĩnh có nhược điểm là cả lô phải chờ yêu cầu dài nhất. **In-flight batching** khắc phục bằng cách cho yêu cầu đã xong rời lô ngay và đưa yêu cầu mới vào.

[en] **Batching** runs many requests together so that one read of the weights serves several users. Static batching has a drawback: the whole batch waits for the longest request. **In-flight batching** fixes this by removing finished requests immediately and admitting new ones.

**PagedAttention** xử lý chuyện lãng phí bộ nhớ. Nhóm tác giả vLLM mượn ý tưởng phân trang của hệ điều hành: chia KV cache thành các khối, cấp dần theo nhu cầu thay vì giữ sẵn một dải lớn cho mỗi yêu cầu. Trong bài báo năm 2023, vLLM đạt thông lượng cao hơn 2–4 lần so với FasterTransformer và Orca ở cùng mức độ trễ.

[en] **PagedAttention** tackles wasted memory. The vLLM authors borrowed paging from operating systems: the KV cache is split into blocks allocated as needed, instead of reserving one large region per request. In the 2023 paper, vLLM reached 2–4x the throughput of FasterTransformer and Orca at the same latency.

**Quantization** (lượng tử hóa) biểu diễn trọng số bằng ít bit hơn, thường là 8 bit hoặc thấp hơn, nên mô hình nhỏ lại và cần ít băng thông hơn. Trọng số dễ lượng tử hóa vì cố định sau huấn luyện; các giá trị trung gian khó hơn vì có điểm ngoại lai. Đổi lại, cần đo lại chất lượng trên dữ liệu của khách hàng.

[en] **Quantization** stores weights in fewer bits, often 8 or fewer, so the model shrinks and needs less bandwidth. Weights are easier to quantize because they are fixed after training; activations are harder because they contain outliers. The trade-off is that quality must be re-measured on the client's data.

**Prompt caching** nhắm vào phần lặp lại: chỉ dẫn hệ thống, quy chế, tài liệu sản phẩm được gửi y hệt ở mọi lần gọi. Theo bảng giá trong bài giới thiệu của Anthropic, token đọc từ cache có giá bằng 10% token đầu vào thường, còn lần ghi vào cache đắt hơn giá gốc (25% với Claude 3.5 Sonnet). Hãng tự công bố mức giảm tới 90% chi phí với câu lệnh dài. Kỹ thuật này chỉ có lãi khi cùng một đoạn được dùng lại đủ nhiều.

[en] **Prompt caching** targets repetition: system instructions, policies and product documents sent identically on every call. In the pricing table of Anthropic's announcement, a cached token costs 10% of a normal input token, while writing to the cache costs more than the base price (25% more for Claude 3.5 Sonnet). Anthropic claims up to 90% lower cost for long prompts. It only pays off when the same block is reused often enough.

[[visual:2]]

## Chọn đòn bẩy nào [en] Which lever to pull

| Tình huống [en] Situation | Nút thắt [en] Bottleneck | Hướng xử lý trước [en] Try first |
|---|---|---|
| Hỏi đáp trên cùng một bộ quy chế dài [en] Q&A over the same long policy set | Prefill lặp lại [en] Repeated prefill | Prompt caching [en] Prompt caching |
| Nhiều nhân viên dùng cùng giờ, tự vận hành [en] Many staff at peak hours, self-hosted | Bộ nhớ cho KV cache [en] Memory for KV cache | Máy chủ suy luận có paging và in-flight batching [en] Serving engine with paging and in-flight batching |
| Mô hình không vừa GPU hiện có [en] Model does not fit existing GPUs | Bộ nhớ cho trọng số [en] Memory for weights | Quantization, hoặc mô hình nhỏ hơn [en] Quantization, or a smaller model |
| Câu trả lời dài, người dùng chờ lâu [en] Long answers, users waiting | Decode tuần tự [en] Sequential decode | Giới hạn độ dài đầu ra, cân nhắc speculative inference [en] Cap output length, consider speculative inference |

## Áp vào một buổi tư vấn [en] Applying it in a client meeting

Khi khách hàng hỏi “chạy cái này tốn bao nhiêu”, đừng trả lời bằng giá mỗi triệu token. Hãy đi theo chuỗi: một tác vụ nghiệp vụ cần bao nhiêu lần gọi mô hình, mỗi lần bao nhiêu token vào và ra, phần nào lặp lại, và giờ cao điểm có bao nhiêu yêu cầu cùng lúc. Bốn câu trả lời đó quyết định cả **cấu hình hạ tầng** lẫn việc nên dùng API hay tự vận hành.

[en] When a client asks what this will cost to run, do not answer with a price per million tokens. Walk the chain instead: how many model calls one business task needs, how many tokens go in and out of each, which part repeats, and how many requests arrive at once at peak. Those four answers drive both the **infrastructure sizing** and the choice between an API and self-hosting.

> **Lưu ý khi dùng số liệu:** các con số 2 GB, 14 GB và 2–4 lần gắn với mô hình, cấu hình và thời điểm cụ thể trong nguồn. Bảng giá prompt caching là giá tại bài giới thiệu của Anthropic và có thể đã đổi; khi báo giá cần lấy bảng giá hiện hành.
>
> [en] **Note on the figures:** the 2 GB, 14 GB and 2–4x numbers belong to specific models, setups and dates in the sources. The prompt caching prices are those in Anthropic's announcement and may have changed; use the current price list for any quote.
