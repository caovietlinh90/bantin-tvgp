---
title: "AI agent là mô hình ngôn ngữ biết gọi công cụ trong một vòng lặp, MCP chuẩn hóa cách cắm công cụ"
dek: "Hiểu vòng lặp suy luận – hành động, cách gọi hàm và giao thức MCP giúp đội tư vấn biết agent làm được gì, rủi ro ở đâu và phải tích hợp thế nào."
category: kien-thuc
publishedAt: 2026-12-12T06:30:00+07:00
readMinutes: 7
tags: ["AI agent", "Tool use", "MCP", "Tích hợp hệ thống"]
en:
  title: "An AI agent is a language model that calls tools in a loop, and MCP standardises how tools plug in"
  dek: "Understanding the reason-and-act loop, function calling and the Model Context Protocol tells consultants what an agent can do, where the risks are and how to integrate it."
  keyPoints:
    - "The model does not run anything itself: it proposes a tool call, and your application executes it."
    - "An agent decides its own next step; a workflow follows a predefined path. Choose the simpler one that works."
    - "MCP standardises how AI applications connect to data and tools, but consent and permissions remain the implementer's job."
  implications:
    - "In discovery, list the actions an agent would need (read, create, approve) and the API behind each. Missing APIs are usually the real project."
    - "Propose a fixed workflow for stable processes and reserve agents for tasks whose steps cannot be predicted."
    - "Ask whether the client's core systems can expose an MCP server, and who owns its permissions and logs."
    - "Put tool approval, call limits and audit logs in the scope and the estimate from the start."
keyPoints:
  - "Mô hình không tự chạy gì cả: nó đề xuất lời gọi công cụ, ứng dụng của bạn mới là bên thực thi."
  - "Agent tự quyết bước tiếp theo, còn workflow đi theo đường định sẵn. Nên chọn phương án đơn giản nhất làm được việc."
  - "MCP chuẩn hóa cách ứng dụng AI kết nối dữ liệu và công cụ, nhưng đồng ý của người dùng và phân quyền vẫn là việc của bên triển khai."
stats:
  - { value: "34%", label: "mức tăng tuyệt đối tỷ lệ thành công của ReAct trên ALFWorld (bài báo gốc, 2022)", label_en: "absolute success-rate gain of ReAct on ALFWorld (original paper, 2022)" }
  - { value: "< 20", label: "số hàm nên mở sẵn ở đầu mỗi lượt, mức gợi ý mềm (OpenAI)", label_en: "functions available at the start of a turn, a soft guideline (OpenAI)" }
visuals:
  - type: flow
    title: "Năm bước của một lần gọi công cụ"
    title_en: "The five steps of a tool call"
    steps:
      - { title: "Gửi yêu cầu", title_en: "Send request", text: "Kèm danh sách công cụ được dùng", text_en: "With the list of available tools" }
      - { title: "Mô hình chọn", title_en: "Model chooses", text: "Trả về tên hàm và tham số", text_en: "Returns function name and arguments" }
      - { title: "Ứng dụng chạy", title_en: "App executes", text: "Kiểm quyền rồi gọi API", text_en: "Checks permission, then calls the API" }
      - { title: "Trả kết quả", title_en: "Return output", text: "Gửi kết quả lại cho mô hình", text_en: "Send the output back to the model" }
      - { title: "Trả lời", title_en: "Respond", text: "Câu trả lời hoặc lời gọi tiếp theo", text_en: "Final answer or more tool calls" }
    source: "OpenAI, Function calling guide"
  - type: cards
    title: "Năm mẫu workflow trước khi cần đến agent"
    title_en: "Five workflow patterns to try before an agent"
    items:
      - { tag: "Tuần tự", tag_en: "Sequential", title: "Prompt chaining", text: "Chia việc thành các bước nối tiếp.", text_en: "Split work into sequential steps." }
      - { tag: "Phân loại", tag_en: "Classify", title: "Routing", text: "Phân loại yêu cầu rồi chuyển đúng nhánh.", text_en: "Classify the request and send it down the right branch." }
      - { tag: "Song song", tag_en: "Parallel", title: "Parallelization", text: "Chia nhỏ hoặc cho nhiều lượt cùng bỏ phiếu.", text_en: "Split the work or let several runs vote." }
      - { tag: "Điều phối", tag_en: "Coordinate", title: "Orchestrator-workers", text: "Một mô hình chia việc cho các mô hình khác.", text_en: "One model delegates to others." }
      - { tag: "Đánh giá", tag_en: "Review", title: "Evaluator-optimizer", text: "Một bên làm, một bên chấm và yêu cầu sửa.", text_en: "One produces, another critiques and asks for fixes." }
    source: "Anthropic, Building effective agents, 19/12/2024"
  - type: bar
    title: "ReAct so với phương pháp học bắt chước và học tăng cường: điểm cộng thêm về tỷ lệ thành công"
    title_en: "ReAct versus imitation and reinforcement learning: added success rate"
    unit: " điểm %"
    data:
      - { label: "ALFWorld", value: 34 }
      - { label: "WebShop", value: 10 }
    source: "Yao và cộng sự, ReAct, arXiv 2210.03629"
implications:
  - "Khi khảo sát, liệt kê các hành động agent cần làm (đọc, tạo, phê duyệt) và API đứng sau từng hành động. Phần thiếu API thường mới là dự án thật."
  - "Quy trình ổn định nên đề xuất workflow cố định; dành agent cho việc không đoán trước được số bước."
  - "Hỏi hệ thống lõi của khách có mở được máy chủ MCP không, và ai chịu trách nhiệm phân quyền, nhật ký."
  - "Đưa phê duyệt công cụ, giới hạn số lần gọi và nhật ký truy vết vào phạm vi và dự toán ngay từ đầu."
glossary:
  - { term: "Tool use / Function calling", meaning: "Cơ chế để mô hình đề xuất gọi một hàm có tên và tham số; ứng dụng thực thi rồi trả kết quả lại." }
  - { term: "ReAct", meaning: "Cách làm xen kẽ suy luận và hành động: nghĩ, gọi công cụ, quan sát kết quả, rồi nghĩ tiếp." }
  - { term: "Workflow", meaning: "Luồng xử lý theo đường định sẵn trong mã." }
  - { term: "MCP (Model Context Protocol)", meaning: "Giao thức mở để ứng dụng AI kết nối với nguồn dữ liệu và công cụ theo một chuẩn chung." }
  - { term: "Host / Client / Server", meaning: "Trong MCP: ứng dụng AI, bộ kết nối nằm trong ứng dụng, và dịch vụ cung cấp dữ liệu, công cụ." }
  - { term: "Guardrails", meaning: "Các chốt kiểm soát giới hạn việc agent được làm." }
sources:
  - title: "ReAct: Synergizing Reasoning and Acting in Language Models"
    url: "https://arxiv.org/abs/2210.03629"
    publisher: "arXiv, 06/10/2022 (bản v3 ngày 10/03/2023)"
  - title: "Building effective agents"
    url: "https://www.anthropic.com/research/building-effective-agents"
    publisher: "Anthropic, 19/12/2024"
  - title: "Function calling guide"
    url: "https://developers.openai.com/api/docs/guides/function-calling"
    publisher: "OpenAI, tài liệu cho nhà phát triển, đọc ngày 12/12/2026"
  - title: "Model Context Protocol Specification, phiên bản 2026-07-28"
    url: "https://modelcontextprotocol.io/specification/2026-07-28/index"
    publisher: "modelcontextprotocol.io, 28/07/2026"
---

## Từ trả lời sang hành động [en] From answering to acting

Bài [mô hình ngôn ngữ lớn hoạt động thế nào](/bai/2026-12-05-llm-hoat-dong-the-nao) cho thấy mô hình chỉ sinh ra văn bản, từng token một. Bài [RAG](/bai/2026-12-06-rag-la-gi) giúp nó đọc tài liệu trước khi trả lời. **AI agent** đi thêm một bước: mô hình được phép đề nghị làm một việc, chẳng hạn tra tồn kho hay tạo đề nghị mua hàng, rồi đọc kết quả để quyết định bước sau.

[en] The article on [how large language models work](/bai/2026-12-05-llm-hoat-dong-the-nao) showed that a model only produces text, one token at a time. The [RAG](/bai/2026-12-06-rag-la-gi) article let it read documents before answering. An **AI agent** goes one step further: the model may ask for something to be done, such as checking stock or raising a purchase request, then read the result and decide the next step.

## Gọi công cụ: mô hình đề xuất, ứng dụng thực thi [en] Tool calling: the model proposes, the application executes

Với **function calling**, nhà phát triển khai báo mỗi công cụ bằng tên, mô tả và cấu trúc tham số (JSON Schema). Mô hình không chạm vào hệ thống. Nó chỉ trả về lời đề nghị gọi hàm kèm tham số, còn ứng dụng kiểm tra, thực thi và gửi kết quả trở lại.

[en] With **function calling**, developers declare each tool with a name, a description and a parameter structure (JSON Schema). The model never touches the system. It returns a proposed call with arguments, and the application checks it, runs it and sends the output back.

[[visual:0]]

Chính chỗ "ứng dụng thực thi" là nơi đặt kiểm soát: kiểm quyền, giới hạn giá trị, yêu cầu người duyệt. Tài liệu của OpenAI khuyên đặt thời hạn và **số lần gọi tối đa** cho cả tác vụ, đếm trước khi chạy. Tài liệu này cũng gợi ý giữ số hàm mở sẵn ở mức nhỏ, dưới 20 là mức tham khảo, đặt tên và mô tả thật rõ.

[en] That "application executes" step is where controls belong: permission checks, value limits, human approval. OpenAI's guide advises setting a deadline and a **maximum number of calls** for the whole task, counting before running. It also suggests keeping the initial set of functions small, with under 20 as a soft guide, and naming and describing them clearly.

## Vòng lặp ReAct [en] The ReAct loop

Bài báo **ReAct** (Yao và cộng sự, công bố bản đầu ngày 06/10/2022) đề xuất cho mô hình xen kẽ hai loại đầu ra: **suy luận** (lập kế hoạch, theo dõi, điều chỉnh) và **hành động** (truy vấn Wikipedia hay môi trường tương tác). Chỉ với một hoặc hai ví dụ trong câu lệnh, cách này vượt các phương pháp học bắt chước và học tăng cường trên hai bộ thử ALFWorld và WebShop.

[en] The **ReAct** paper (Yao et al., first released 6 October 2022) had the model interleave two kinds of output: **reasoning** (planning, tracking, adjusting) and **actions** (querying Wikipedia or an interactive environment). With only one or two examples in the prompt, it beat imitation and reinforcement learning methods on the ALFWorld and WebShop benchmarks.

[[visual:2]]

## Khi nào cần agent, khi nào chỉ cần workflow [en] When you need an agent and when a workflow is enough

Anthropic phân biệt **workflow**, nơi mô hình và công cụ đi theo đường mã định sẵn, với **agent**, nơi mô hình tự điều khiển quy trình và cách dùng công cụ. Lời khuyên của họ: tìm giải pháp đơn giản nhất trước, chỉ tăng độ phức tạp khi cần. Agent hợp với bài toán mở, không đoán được số bước, nhưng tốn chi phí hơn và lỗi có thể cộng dồn, nên cần thử trong môi trường cách ly và có chốt kiểm soát.

[en] Anthropic separates **workflows**, where models and tools follow predefined code paths, from **agents**, where the model directs its own process and tool use. Its advice: find the simplest solution first and add complexity only when needed. Agents suit open-ended problems with unpredictable steps, but cost more and can compound errors, so test them in a sandbox with guardrails.

[[visual:1]]

| Tiêu chí [en] Criterion | Workflow | Agent |
|---|---|---|
| Đường đi [en] Path | Định sẵn trong mã [en] Predefined in code | Mô hình tự quyết [en] Decided by the model |
| Phù hợp [en] Fits | Quy trình ổn định, cần kiểm toán [en] Stable, auditable processes | Việc mở, số bước thay đổi [en] Open tasks with variable steps |
| Chi phí và lỗi [en] Cost and errors | Dễ dự toán hơn [en] Easier to estimate | Cao hơn, lỗi có thể cộng dồn [en] Higher; errors can compound |

## MCP: một chuẩn để cắm công cụ [en] MCP: one standard for plugging in tools

Nếu mỗi ứng dụng AI phải viết riêng kết nối tới từng hệ thống, công việc nhân lên rất nhanh. **Model Context Protocol (MCP)** là giao thức mở giải quyết việc này, dùng thông điệp JSON-RPC 2.0 giữa **host** (ứng dụng AI), **client** (bộ kết nối trong host) và **server** (dịch vụ cung cấp ngữ cảnh và chức năng). Theo bản đặc tả ngày 28/07/2026, server có thể cung cấp **resources** (dữ liệu), **prompts** (mẫu câu lệnh) và **tools** (hàm để mô hình gọi).

[en] If every AI application had to build its own connector to every system, the work would multiply quickly. The **Model Context Protocol (MCP)** is an open protocol that addresses this, using JSON-RPC 2.0 messages between a **host** (the AI application), a **client** (the connector inside it) and a **server** (the service providing context and capabilities). Under the 28 July 2026 specification, a server can offer **resources** (data), **prompts** (templates) and **tools** (functions the model can call).

Đặc tả yêu cầu host phải được người dùng **đồng ý rõ ràng** trước khi gọi công cụ hoặc chuyển dữ liệu người dùng cho server, và coi công cụ như việc chạy mã tùy ý. Đặc tả cũng nói rõ giao thức không tự cưỡng chế được các nguyên tắc này. Vì vậy, có MCP không có nghĩa là đã an toàn.

[en] The specification requires hosts to obtain **explicit user consent** before invoking a tool or exposing user data to a server, and treats tools as arbitrary code execution. It also says the protocol cannot enforce these principles itself. Having MCP therefore does not mean being secure.

> **Lưu ý khi tư vấn:** kết quả ReAct là trên bộ thử nghiệm nghiên cứu năm 2022, không phải số đo cho hệ thống doanh nghiệp. Muốn cam kết hiệu quả cần thử trên dữ liệu và quy trình của khách.
>
> [en] **Consulting note:** the ReAct results come from 2022 research benchmarks, not enterprise systems. Any performance commitment needs testing on the client's own data and processes.
