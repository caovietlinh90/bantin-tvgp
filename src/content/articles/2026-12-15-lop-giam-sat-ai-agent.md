---
title: "Công cụ giám sát AI agent độc lập đang trở thành khoản mua sắm riêng của doanh nghiệp"
dek: "Khi agent được quyền truy cập dữ liệu và thực hiện thao tác, doanh nghiệp cần một lớp theo dõi và chặn đứng ngoài chính agent. Gartner và các startup đang định hình lớp này."
category: xu-huong
publishedAt: 2026-12-15T06:30:00+07:00
readMinutes: 6
tags: ["AI agent", "Guardian agent", "Quản trị AI", "An toàn thông tin"]
en:
  title: "Independent AI agent monitoring tools are becoming a separate purchase for enterprises"
  dek: "Once agents can reach data and take actions, companies need a layer that watches and blocks from outside the agent itself. Gartner and startups are shaping that layer."
  keyPoints:
    - "In a Harness survey, 81% of organisations had an agent-related security incident in a year and 55% saw an agent take consequential action without approval."
    - "Gartner projects guardian agents will be 10–15% of the agentic AI market by 2030."
    - "On 8 December 2026 White Circle raised $60 million to supervise agents in real time."
  implications:
    - "Give oversight its own line in proposals: agent inventory, permissions, logs, blocking rules and a stop button."
    - "Ask whether the oversight layer also covers third-party agents, not only those you build."
    - "Banking and insurance clients should define which actions always need human approval before choosing a tool."
    - "Treat vendor survey figures as a checklist prompt, then measure the client's own environment."
keyPoints:
  - "Khảo sát Harness: 81% tổ chức gặp sự cố an ninh liên quan agent trong một năm, 55% có agent làm việc hệ trọng mà không được phê duyệt."
  - "Gartner dự báo \"guardian agent\" chiếm 10–15% thị trường agentic AI vào năm 2030."
  - "Ngày 08/12/2026, White Circle gọi 60 triệu USD để giám sát agent theo thời gian thực."
stats:
  - value: "81%"
    label: "tổ chức gặp sự cố liên quan AI agent trong một năm (Harness, 09/12/2026)"
    label_en: "of organisations had an AI agent incident in a year (Harness, 9 December 2026)"
  - value: "66%"
    label: "phát hiện agent viết phần mềm mà bộ phận an ninh không biết"
    label_en: "found coding agents that security did not know about"
  - value: "10–15%"
    label: "thị phần dự báo của guardian agent trong agentic AI năm 2030 (Gartner)"
    label_en: "forecast share of agentic AI held by guardian agents by 2030 (Gartner)"
visuals:
  - type: bar
    title: "Sự cố và lỗ hổng tầm nhìn theo khảo sát Harness"
    title_en: "Incidents and visibility gaps in the Harness survey"
    unit: "%"
    data:
      - { label: "Gặp sự cố liên quan agent", label_en: "Had an agent-related incident", value: 81 }
      - { label: "Phát hiện agent không được biết", label_en: "Found unknown agents", value: 66 }
      - { label: "Agent truy cập ngoài phạm vi", label_en: "Agent accessed out-of-scope data", value: 62 }
      - { label: "Gặp lại cùng một sự cố", label_en: "Saw the same problem repeat", value: 59 }
      - { label: "Agent tự làm việc hệ trọng", label_en: "Consequential action without approval", value: 55 }
    source: "Harness / Sapio Research, 700 người làm an ninh tại 5 nước, khảo sát tháng 9/2026"
  - type: cards
    title: "Ba chức năng của guardian agent theo Gartner"
    title_en: "Gartner's three functions of guardian agents"
    items:
      - { tag: "Rà soát", tag_en: "Reviewer", title: "Reviewers", text: "Kiểm nội dung AI tạo ra về độ chính xác và tuân thủ", text_en: "Check AI output for accuracy and compliance" }
      - { tag: "Theo dõi", tag_en: "Monitor", title: "Monitors", text: "Ghi nhận hành vi của AI để người hoặc hệ thống khác xử lý", text_en: "Track AI behaviour for people or systems to follow up" }
      - { tag: "Ngăn chặn", tag_en: "Protector", title: "Protectors", text: "Can thiệp ngay, sửa hoặc chặn hành động rủi ro", text_en: "Step in to adjust or block risky actions" }
    source: "Gartner, công bố tháng 6/2025"
implications:
  - "Đưa giám sát agent thành hạng mục riêng trong đề án: danh sách agent, phân quyền, nhật ký, luật chặn và nút dừng."
  - "Hỏi lớp giám sát có quản được agent của bên thứ ba hay chỉ agent do mình xây."
  - "Khách hàng ngân hàng, bảo hiểm nên xác định thao tác nào luôn cần người duyệt trước khi chọn công cụ."
  - "Coi số liệu khảo sát của hãng bán công cụ là gợi ý để kiểm tra, sau đó đo trên chính môi trường của khách hàng."
glossary:
  - { term: "Guardian agent", meaning: "Agent hoặc công cụ chuyên giám sát, kiểm soát hành vi của agent khác." }
  - { term: "Kill switch", meaning: "Nút dừng khẩn cấp do con người kiểm soát." }
  - { term: "Least privilege", meaning: "Chỉ cấp quyền tối thiểu cần cho công việc." }
  - { term: "Shadow IT", meaning: "Công cụ, hệ thống được dùng mà bộ phận CNTT không quản lý." }
  - { term: "Guardrail", meaning: "Luật chặn đầu vào, đầu ra hoặc thao tác không được phép." }
sources:
  - title: "New Harness Report Finds AI Agents Are Causing Repeat Security Incidents Inside the Enterprise"
    url: "https://www.harness.io/press-and-news/new-harness-report-finds-ai-agents-are-causing-repeat-security-incidents-inside-the-enterprise"
    publisher: "Harness, 09/12/2026"
  - title: "Guardian AI Agents Poised to Take 15% of Agentic AI Market by 2030, Gartner Says"
    url: "https://events.mitsloanme.com/guardian-ai-agents-poised-to-take-15-of-agentic-ai-market-by-2030-gartner-says/"
    publisher: "MIT Sloan Management Review Middle East, 06/2025"
  - title: "Entersekt Announces Adaptive Authentication Platform"
    url: "https://finance.yahoo.com/technology/ai/articles/entersekt-announces-adaptive-authentication-platform-140000994.html"
    publisher: "Yahoo Finance (PR Newswire), 10/12/2026"
  - title: "White Circle raises $60M to supervise AI agents in real time"
    url: "https://thenextweb.com/news/white-circle-60m-series-a-ai-agent-supervision"
    publisher: "The Next Web, 08/12/2026"
---

## Vì sao giám sát bên trong agent là chưa đủ [en] Why checks inside the agent fall short

**AI agent** không chỉ trả lời mà còn gọi công cụ, đọc dữ liệu và ghi vào hệ thống qua nhiều bước. **Harness**, hãng phần mềm cho đội phát triển và vận hành, công bố ngày 09/12/2026 khảo sát 700 người làm an ninh tại Mỹ, Anh, Pháp, Đức và Ấn Độ, do Sapio Research thực hiện tháng 9/2026. 41% đang chạy hơn 1.000 agent trong môi trường thật. 71% nói nhân viên triển khai agent nhanh hơn tốc độ đội an ninh đánh giá kịp.

[en] An **AI agent** does more than answer: it calls tools, reads data and writes to systems over many steps. On 9 December 2026 **Harness**, a software delivery platform company, released a survey of 700 security staff in the US, UK, France, Germany and India, run by Sapio Research in September 2026. 41% run more than 1,000 agents in production. 71% say employees deploy agents faster than security can assess them.

[[visual:0]]

Điểm đáng chú ý là khoảng cách giữa cảm nhận và thực tế: 87% nói họ nhìn thấy đầy đủ mọi agent, nhưng 66% lại phát hiện agent viết phần mềm mà bộ phận an ninh không hề biết. Vì vậy bước đầu tiên không phải mua công cụ chặn mà là **lập danh sách agent** và chủ sở hữu của từng cái. Lưu ý đây là khảo sát do một hãng bán công cụ bảo mật công bố.

[en] The gap between perception and reality stands out: 87% say they see every agent, yet 66% found coding agents security did not know about. So the first step is not a blocking tool but an **agent inventory** with an owner for each. Note that a security tool vendor published this survey.

## Lớp giám sát gồm những gì [en] What the oversight layer contains

**Gartner**, hãng nghiên cứu và tư vấn công nghệ, gọi lớp này là **guardian agent** và chia thành ba chức năng. Trong tài liệu công bố tháng 6/2025, hãng dự báo nhóm này chiếm 10–15% thị trường agentic AI vào năm 2030. Một khảo sát nhanh của Gartner với 147 CIO và lãnh đạo CNTT khi đó cho thấy 24% đã triển khai vài agent, chỉ 4% triển khai hơn một tá.

[en] **Gartner**, a technology research and advisory firm, calls this layer **guardian agents** and splits it into three functions. In material released in June 2025 it forecast they would take 10–15% of the agentic AI market by 2030. A Gartner poll of 147 CIOs and IT leaders at the time found 24% had deployed a few agents and only 4% more than a dozen.

[[visual:1]]

## Thị trường đã bắt đầu rót vốn [en] Money is moving in

Ngày 08/12/2026, **White Circle**, công ty làm nền tảng kiểm soát độc lập cho AI, công bố vòng Series A 60 triệu USD do DST Global Partners dẫn dắt. Theo The Next Web, công ty cho rằng một hội thoại với agent tự chủ có thể kích hoạt hàng trăm quyết định liên kết, nên bộ lọc chỉ xét từng cặp câu hỏi và trả lời không còn đủ. Cái khó kỹ thuật là phải phán quyết cả chuỗi hành động trong dưới 100 mili giây, và chi phí gọi mô hình cho giám sát cao hơn nhiều so với chatbot trước đây.

[en] On 8 December 2026 **White Circle**, which builds an independent AI control platform, announced a $60 million Series A led by DST Global Partners. According to The Next Web, the company argues that one conversation with an autonomous agent can trigger hundreds of linked decisions, so filters that judge one prompt and reply are no longer enough. The technical challenge is ruling on whole action trajectories in under 100 milliseconds, and oversight needs far more model calls than earlier chatbots did.

## Cách đưa vào đề xuất giải pháp [en] Putting it into proposals

Lớp giám sát không thay **phân quyền tối thiểu** ở hệ thống đích. Một agent mua sắm không cần quyền phê duyệt thì đừng cấp. Công cụ giám sát chỉ bắt phần còn lại: hành vi bất thường, thao tác ngoài phạm vi, câu trả lời vi phạm chính sách. 88% người được Harness hỏi cho rằng pháp luật nên bắt buộc có **nút dừng do con người kiểm soát**.

[en] An oversight layer does not replace **least privilege** in the target system. If a procurement agent does not need approval rights, do not grant them. Monitoring catches the rest: unusual behaviour, out-of-scope actions and replies that break policy. 88% of Harness respondents say a **human-controlled kill switch** should be a legal requirement.

Với ngân hàng và bảo hiểm, bài toán còn đến từ phía khách hàng. Ngày 10/12/2026, **Entersekt**, công ty chuyên xác thực giao dịch tài chính và chống gian lận, công bố nền tảng giúp ngân hàng phát hiện tự động hóa, kể cả AI agent không tự khai báo, rồi cho phép, yêu cầu xác thực thêm hoặc chặn theo chính sách. Vì vậy đề án giám sát nên tách hai hướng: agent **của doanh nghiệp** làm việc bên trong, và agent **của người khác** gõ cửa từ bên ngoài. Hai hướng này thường thuộc hai đơn vị phụ trách khác nhau ở phía khách hàng, cần hỏi rõ ngay từ buổi khảo sát đầu.

[en] For banks and insurers the problem also arrives from the customer side. On 10 December 2026 **Entersekt**, a financial authentication and fraud prevention company, announced a platform that helps banks detect automation, including AI agents that do not identify themselves, then allow, challenge or block it under their policies. So an oversight proposal should separate two directions: the company's **own agents** working inside, and **other people's agents** knocking from outside. These usually belong to different owners at the client, which is worth asking about in the first discovery session.

| Câu hỏi khảo sát khách hàng [en] Discovery question | Nếu chưa trả lời được [en] If there is no answer |
|---|---|
| Đang có bao nhiêu agent, ai sở hữu? [en] How many agents exist and who owns them? | Làm kiểm kê trước [en] Run an inventory first |
| Agent ghi được vào hệ thống nào? [en] Which systems can agents write to? | Thu hẹp quyền [en] Narrow permissions |
| Thao tác nào bắt buộc người duyệt? [en] Which actions require human approval? | Lập ma trận phê duyệt [en] Draw up an approval matrix |
| Nhật ký lưu gì, ai xem? [en] What is logged and who reads it? | Thiết kế truy vết [en] Design audit trails |
| Dừng agent bằng cách nào, mất bao lâu? [en] How is an agent stopped, and how fast? | Diễn tập nút dừng [en] Drill the kill switch |

> **Lưu ý:** "guardian agent" cũng là một mô hình AI và có thể sai. Với thao tác không đảo ngược được, luật cứng và người duyệt vẫn là lớp chính.
>
> [en] **Note:** a guardian agent is also an AI model and can be wrong. For irreversible actions, hard rules and human approval remain the main safeguard.
