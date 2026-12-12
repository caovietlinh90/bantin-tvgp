---
title: "Điểm phê duyệt của con người đang trở thành tính năng có sẵn trong sản phẩm AI agent"
dek: "Trong các ngày 08–09/12/2026, ba công bố về bộ ứng dụng văn phòng, xác thực sinh trắc và ERP cùng đặt người vào trước thao tác rủi ro. Hồ sơ giải pháp nên coi đây là yêu cầu chức năng."
category: xu-huong
publishedAt: 2026-12-12T06:30:00+07:00
readMinutes: 5
tags: ["AI agent", "Human-in-the-loop", "Quản trị AI", "ERP"]
en:
  title: "Human approval points are becoming a built-in feature of AI agent products"
  dek: "On 8 and 9 December 2026, three announcements spanning office suites, biometrics and ERP all put a person in front of risky actions. Proposals should treat this as a functional requirement."
  keyPoints:
    - "Google's Gemini agent waits for approval before external actions go out."
    - "iProov ties a face-verified approval to the specific action and logs it."
    - "Lensing lets agents work on live data without changing the books until changes are approved."
  implications:
    - "Write an approval matrix into the proposal: which action, which threshold, who approves, how it is logged."
    - "Ask vendors to demonstrate rejection and rollback, not only the successful path."
    - "Match the strength of approval to the risk, so people are not asked to confirm everything."
keyPoints:
  - "Gemini agent của Google chờ người dùng duyệt trước khi hành động gửi ra ngoài."
  - "iProov gắn phê duyệt bằng khuôn mặt với đúng thao tác và ghi nhật ký."
  - "Lensing cho agent làm việc trên dữ liệu thật nhưng chưa đổi sổ sách đến khi được duyệt."
stats:
  - { value: "27%", label: "lãnh đạo nêu rủi ro riêng tư, bảo mật, tuân thủ là rào cản (Zapier, 2026)", label_en: "of leaders name privacy, security and compliance risk as a barrier (Zapier, 2026)" }
  - { value: "24%", label: "nêu độ chính xác và lỗi (Zapier, 2026)", label_en: "name accuracy and errors (Zapier, 2026)" }
visuals:
  - type: cards
    title: "Ba cách đặt người vào vòng lặp"
    title_en: "Three ways to put a person in the loop"
    items:
      - { tag: "Văn phòng", tag_en: "Office", title: "Duyệt trước khi gửi", text: "Gemini agent: người dùng duyệt hành động gửi ra ngoài.", text_en: "Gemini agent: the user approves external actions." }
      - { tag: "Danh tính", tag_en: "Identity", title: "Duyệt bằng sinh trắc", text: "iProov: xác nhận khuôn mặt cho thao tác rủi ro cao.", text_en: "iProov: a face check for high-risk actions." }
      - { tag: "ERP", title: "Thử rồi mới ghi sổ", title_en: "Test then post", text: "Lensing Live Sandbox: thay đổi được kiểm tra, duyệt rồi mới áp dụng.", text_en: "Lensing Live Sandbox: changes are tested and approved first." }
    source: "9to5Google; Help Net Security; SiliconANGLE"
  - type: flow
    title: "Thiết kế một điểm phê duyệt"
    title_en: "Designing an approval point"
    steps:
      - { title: "Phân loại thao tác", title_en: "Classify the action", text: "Đọc, tạo nháp, ghi sổ, chuyển tiền", text_en: "Read, draft, post, pay" }
      - { title: "Đặt ngưỡng", title_en: "Set thresholds", text: "Giá trị, đối tượng, khả năng hoàn tác", text_en: "Value, counterparty, reversibility" }
      - { title: "Tạm dừng và hiển thị", title_en: "Pause and show", text: "Người duyệt thấy agent định làm gì", text_en: "The approver sees what the agent intends" }
      - { title: "Ghi nhật ký", title_en: "Log", text: "Ai duyệt, duyệt gì, vì sao", text_en: "Who approved what and why" }
implications:
  - "Đưa ma trận phê duyệt vào hồ sơ: thao tác nào, ngưỡng nào, ai duyệt, ghi vết ra sao."
  - "Yêu cầu nhà cung cấp demo cả trường hợp từ chối và hoàn tác, không chỉ luồng thành công."
  - "Độ mạnh của phê duyệt tương xứng với rủi ro, để người dùng không phải bấm đồng ý cho mọi việc."
glossary:
  - { term: "Human-in-the-loop", meaning: "Con người phê duyệt hoặc kiểm tra tại một số bước của quy trình tự động." }
  - { term: "Sandbox", meaning: "Vùng chạy thử tách biệt, thay đổi chưa tác động đến dữ liệu chính." }
  - { term: "Audit log", meaning: "Nhật ký ghi ai làm gì, lúc nào, phục vụ kiểm toán." }
  - { term: "Policy engine", meaning: "Bộ máy quyết định một thao tác được phép, bị chặn hay cần duyệt theo quy tắc." }
  - { term: "Least privilege", meaning: "Chỉ cấp quyền tối thiểu cần cho công việc." }
sources:
  - title: "Gemini agent and minis for business are coming to Google Workspace"
    url: "https://9to5google.com/2026/12/09/gemini-agent-google-workspace/"
    publisher: "9to5Google, 09/12/2026"
  - title: "iProov adds verified human approval for high-risk AI agent actions"
    url: "https://www.helpnetsecurity.com/2026/12/08/iproov-workforce-for-agentic-ai/"
    publisher: "Help Net Security, 08/12/2026"
  - title: "Lensing brings AI agents to ERP with a sandboxed approach to automation"
    url: "https://siliconangle.com/2026/12/09/lensing-brings-ai-agents-to-erp-with-a-sandboxed-approach-to-automation/"
    publisher: "SiliconANGLE, 09/12/2026"
  - title: "Model Context Protocol Specification, phiên bản 2026-07-28"
    url: "https://modelcontextprotocol.io/specification/2026-07-28/index"
    publisher: "modelcontextprotocol.io, 28/07/2026"
  - title: "88% of enterprises now use or test AI agents, but most still need a human in the loop"
    url: "https://zapier.com/blog/ai-agents-survey/"
    publisher: "Zapier, 09/11/2026"
---

## Ba công bố, một điểm chung [en] Three announcements, one common thread

Ngày 09/12/2026, **Google** mở rộng Gemini agent cho Workspace; theo 9to5Google, agent chờ người dùng **duyệt hành động gửi ra ngoài**. Ngày 08/12/2026, **iProov**, công ty xác thực khuôn mặt, công bố bước phê duyệt sinh trắc cho thao tác rủi ro cao. Ngày 09/12/2026, **Lensing**, hãng ERP thiết kế quanh AI, giới thiệu Live Sandbox cho agent tài chính.

[en] On 9 December 2026, **Google** widened Gemini agent to Workspace; according to 9to5Google, it waits for users to **approve external actions**. On 8 December 2026, **iProov**, a face verification company, announced biometric approval for high-risk actions. On 9 December 2026, **Lensing**, an AI-native ERP vendor, introduced a Live Sandbox for finance agents.

[[visual:0]]

Ba công bố không chứng minh cả thị trường đã làm như vậy. Chúng cho thấy câu hỏi **ai chịu trách nhiệm khi agent hành động** đã được trả lời bằng tính năng cụ thể, không chỉ bằng chính sách trên giấy.

[en] Three announcements do not prove the whole market works this way. They do show that the question of **who is accountable when an agent acts** is being answered with concrete features, not only paper policy.

## Vì sao phải đặt ở tầng ứng dụng [en] Why it belongs in the application layer

Đặc tả **MCP** ngày 28/07/2026 yêu cầu người dùng đồng ý rõ ràng trước khi gọi công cụ, nhưng cũng nói giao thức không tự cưỡng chế được. Nghĩa là **bên triển khai phải xây** luồng đồng ý, phân quyền và nhật ký. Khảo sát của Zapier công bố ngày 09/11/2026 trên 513 nhà quản lý Mỹ cho thấy rủi ro riêng tư, bảo mật, tuân thủ và độ chính xác là hai rào cản đứng đầu; báo cáo khuyên thiết kế điểm duyệt ngay trong quy trình thay vì giám sát mọi bước.

[en] The 28 July 2026 **MCP** specification requires explicit user consent before tools are invoked, yet says the protocol cannot enforce it. That means **implementers must build** the consent flow, permissions and logs. Zapier's survey of 513 US managers, published on 9 November 2026, ranks privacy, security and compliance risk and accuracy as the top two barriers, and advises building review points into the workflow rather than watching every step.

[[visual:1]]

| Loại thao tác [en] Action type | Ví dụ [en] Example | Mức kiểm soát gợi ý [en] Suggested control |
|---|---|---|
| Đọc, tóm tắt [en] Read, summarise | Tra hợp đồng [en] Look up a contract | Phân quyền dữ liệu, ghi nhật ký [en] Data permissions and logging |
| Tạo nháp [en] Draft | Đề nghị mua hàng [en] Purchase request | Người tạo yêu cầu xem lại [en] Requester reviews |
| Ghi vào hệ thống [en] Write to system | Hạch toán [en] Post an entry | Chạy thử, duyệt theo ngưỡng [en] Sandbox, threshold approval |
| Khó hoàn tác [en] Hard to reverse | Chuyển tiền [en] Payment | Xác thực mạnh và duyệt hai người [en] Strong authentication and dual approval |

## Việc cho đội tư vấn [en] What consultants should do

Cột thứ ba của bảng là gợi ý thiết kế, không phải quy định. Với ngân hàng Việt Nam, cần đối chiếu thêm [Thông tư 53/2026/TT-NHNN](/bai/2026-12-06-thong-tu-53-ai-ngan-hang). Khi chào giải pháp, mang theo một **ma trận phê duyệt** mẫu theo quy trình của khách sẽ thuyết phục hơn một trang cam kết chung về an toàn AI.

[en] The third column is a design suggestion, not a regulation. For Vietnamese banks, also check [Circular 53/2026/TT-NHNN](/bai/2026-12-06-thong-tu-53-ai-ngan-hang). A sample **approval matrix** built on the client's own process persuades more than a page of general AI safety promises.
