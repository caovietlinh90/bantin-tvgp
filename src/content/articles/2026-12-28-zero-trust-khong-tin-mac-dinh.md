---
title: "Zero trust: không tin mặc định ai, kể cả người đang ở trong mạng nội bộ"
dek: "Mô hình bảo mật cũ coi mạng nội bộ là nơi an toàn. Zero trust đổi lại: mỗi yêu cầu truy cập đều phải được kiểm tra, mỗi lần, theo danh tính, thiết bị và ngữ cảnh."
category: kien-thuc
publishedAt: 2026-12-28T06:30:00+07:00
readMinutes: 7
tags: ["Zero trust", "Bảo mật", "NIST SP 800-207", "Kiến trúc"]
en:
  title: "Zero trust: no implicit trust for anyone, even people inside the internal network"
  dek: "The old security model treated the internal network as safe. Zero trust reverses this: every access request is checked, every time, based on identity, device and context."
  keyPoints:
    - "NIST SP 800-207 (August 2020) defines zero trust as moving defence from fixed network perimeters to users, assets and resources."
    - "A zero trust architecture has three logical parts: a policy engine decides, a policy administrator carries out the decision, a policy enforcement point opens and closes the connection."
    - "Zero trust is a design approach, not a product. Microsoft states it does not assume compromise can always be prevented."
  implications:
    - "When a client says 'we have a firewall and VPN, so we are secure', use the zero trust questions: who is asking, from which device, for which resource, and for how long."
    - "Propose zero trust in stages, starting with identity and multi-factor authentication, then device health, then per-application access. Do not sell it as one product."
    - "Legacy systems that cannot sit behind a gateway are a common case. NIST's enclave-based variation is the option to raise."
    - "For AI agents and integrations, treat each service account as a user: least privilege, per-session credentials and logs."
keyPoints:
  - "NIST SP 800-207 (tháng 8/2020) định nghĩa zero trust là chuyển phòng thủ từ vành đai mạng cố định sang người dùng, tài sản và tài nguyên."
  - "Kiến trúc zero trust có ba phần logic: bộ máy chính sách ra quyết định, bộ quản trị chính sách thực thi quyết định, điểm thực thi chính sách mở và đóng kết nối."
  - "Zero trust là cách thiết kế, không phải một sản phẩm. Microsoft nêu rõ đây không phải kỳ vọng rằng mọi cuộc xâm nhập đều ngăn được."
stats:
  - value: "7"
    label: "nguyên tắc zero trust trong NIST SP 800-207 (2020)"
    label_en: "zero trust tenets in NIST SP 800-207 (2020)"
  - value: "3"
    label: "thành phần logic: PE, PA, PEP"
    label_en: "logical components: PE, PA, PEP"
  - value: "4"
    label: "cách triển khai NIST mô tả"
    label_en: "deployment variations described by NIST"
visuals:
  - type: flow
    title: "Một yêu cầu truy cập đi qua zero trust như thế nào"
    title_en: "How an access request moves through zero trust"
    steps:
      - { title: "Yêu cầu", title_en: "Request", text: "Người dùng hoặc dịch vụ xin truy cập một tài nguyên", text_en: "A user or service asks for a resource" }
      - { title: "Đánh giá", title_en: "Evaluate", text: "Policy Engine cân nhắc chính sách, danh tính, trạng thái thiết bị, dữ liệu đe dọa", text_en: "The Policy Engine weighs policy, identity, device state and threat data" }
      - { title: "Quyết định", title_en: "Decide", text: "Cho phép, từ chối hoặc thu hồi, và ghi nhật ký", text_en: "Grant, deny or revoke, and log the decision" }
      - { title: "Thiết lập", title_en: "Set up", text: "Policy Administrator tạo đường truyền và cấp thông tin xác thực theo phiên", text_en: "The Policy Administrator sets the path and issues session credentials" }
      - { title: "Thực thi và đánh giá lại", title_en: "Enforce and re-evaluate", text: "Policy Enforcement Point mở, giám sát và đóng kết nối", text_en: "The Policy Enforcement Point opens, monitors and closes the connection" }
    source: "NIST SP 800-207, mục 2 và 3"
  - type: cards
    title: "Bốn cách triển khai trong NIST SP 800-207"
    title_en: "Four deployment variations in NIST SP 800-207"
    items:
      - { tag: "Thiết bị", tag_en: "Device", title: "Agent trên thiết bị và cổng", text: "Mỗi thiết bị có agent chuyển yêu cầu; cổng đặt trước từng tài nguyên chỉ cho kết nối được duyệt.", text_en: "Each device has an agent that routes requests; a gateway in front of each resource admits only approved connections." }
      - { tag: "Vùng", tag_en: "Enclave", title: "Theo vùng tài nguyên", text: "Cổng đặt ở biên một vùng như trung tâm dữ liệu. Phù hợp hệ thống cũ không làm việc trực tiếp với cổng.", text_en: "Gateways sit at the edge of an enclave such as a data centre. Suits legacy systems that cannot work with a gateway directly." }
      - { tag: "Cổng", tag_en: "Portal", title: "Cổng tài nguyên", text: "Một cổng duy nhất đứng trước nhóm tài nguyên, không cần cài phần mềm trên máy khách. Linh hoạt cho thiết bị cá nhân nhưng khó thấy trạng thái thiết bị.", text_en: "A single portal fronts a group of resources, with no client software. Flexible for personal devices but with limited device visibility." }
      - { tag: "Ứng dụng", tag_en: "Application", title: "Cô lập ứng dụng trên thiết bị", text: "Ứng dụng đã kiểm định chạy trong ngăn riêng, vẫn được bảo vệ khi máy chủ bị xâm nhập.", text_en: "Vetted apps run in isolated compartments, staying protected even if the host is compromised." }
    source: "NIST SP 800-207, mục 3.2"
implications:
  - "Khi khách nói 'đã có tường lửa và VPN là an toàn', dùng bộ câu hỏi của zero trust: ai đang xin truy cập, từ thiết bị nào, vào tài nguyên nào, trong bao lâu."
  - "Đề xuất zero trust theo giai đoạn: bắt đầu từ danh tính và xác thực nhiều lớp, rồi tình trạng thiết bị, rồi truy cập theo từng ứng dụng. Không bán như một sản phẩm đơn lẻ."
  - "Hệ thống cũ không đặt sau cổng được là tình huống thường gặp. Cách triển khai theo vùng của NIST là phương án nên nêu."
  - "Với AI agent và các kết nối tích hợp, coi mỗi tài khoản dịch vụ như một người dùng: quyền tối thiểu, thông tin xác thực theo phiên và nhật ký."
glossary:
  - { term: "Zero trust", meaning: "Cách thiết kế bảo mật không tin mặc định ai hay thiết bị nào chỉ vì vị trí mạng." }
  - { term: "Perimeter", meaning: "Vành đai mạng: ranh giới được tường lửa bảo vệ, coi bên trong là an toàn." }
  - { term: "Least privilege", meaning: "Quyền tối thiểu: chỉ cấp quyền cần thiết, trong thời gian cần thiết." }
  - { term: "Policy Engine (PE)", meaning: "Bộ máy chính sách: ra quyết định cho phép, từ chối hoặc thu hồi truy cập." }
  - { term: "Policy Enforcement Point (PEP)", meaning: "Điểm thực thi chính sách: mở, giám sát và đóng kết nối giữa người dùng và tài nguyên." }
  - { term: "Multi-factor authentication (MFA)", meaning: "Xác thực nhiều lớp: dùng từ hai yếu tố trở lên, ví dụ mật khẩu và mã trên điện thoại." }
  - { term: "BeyondCorp", meaning: "Mô hình của Google bỏ mạng nội bộ đặc quyền, kiểm tra từng yêu cầu truy cập." }
sources:
  - title: "NIST SP 800-207: Zero Trust Architecture"
    url: "https://csrc.nist.gov/pubs/sp/800/207/final"
    publisher: "NIST, tháng 8/2020 (Rose, Borchert, Mitchell, Connelly)"
  - title: "BeyondCorp: A New Approach to Enterprise Security"
    url: "https://research.google/pubs/beyondcorp-a-new-approach-to-enterprise-security/"
    publisher: "Google Research, ;login: tập 39 số 6, 2014 (Ward, Beyer)"
  - title: "Zero Trust overview"
    url: "https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview"
    publisher: "Microsoft Learn"
  - title: "Zero Trust Maturity Model"
    url: "https://www.cisa.gov/zero-trust-maturity-model"
    publisher: "CISA"
---

## Vì sao mô hình vành đai không còn đủ [en] Why the perimeter model is no longer enough

Trong nhiều năm, doanh nghiệp bảo vệ mạng như bảo vệ một tòa nhà: có **tường lửa** ở cổng, ai vào được bên trong thì được tin. Năm 2014, hai kỹ sư Google là Rory Ward và Betsy Beyer chỉ ra điểm yếu: khi kẻ tấn công vượt qua vành đai, họ dễ dàng chạm tới mạng nội bộ có đặc quyền. Khi nhân viên dùng thiết bị di động và dịch vụ đám mây, vành đai cũng khó giữ hơn.

[en] For years, companies guarded networks like a building: a **firewall** at the gate, and anyone inside was trusted. In 2014 two Google engineers, Rory Ward and Betsy Beyer, pointed out the weakness: once an attacker gets past the perimeter, the privileged internal network is easy to reach. As staff adopt mobile devices and cloud services, the perimeter is also harder to hold.

Google trả lời bằng **BeyondCorp**: bỏ mạng nội bộ đặc quyền, đưa ứng dụng nội bộ ra Internet, và kiểm tra bảo mật với từng yêu cầu truy cập. Nhân viên làm việc từ mạng không tin cậy mà vẫn an toàn.

[en] Google's answer was **BeyondCorp**: drop the privileged intranet, move corporate applications onto the Internet, and put every access request through security checks. Employees can work from untrusted networks and stay safe.

## NIST định nghĩa zero trust thế nào [en] How NIST defines zero trust

Tháng 8/2020, NIST (Viện Tiêu chuẩn và Công nghệ Hoa Kỳ) phát hành **SP 800-207**. Văn bản mô tả zero trust là tập hợp các cách tiếp cận bảo mật chuyển phòng thủ từ **vành đai mạng cố định** sang người dùng, tài sản và tài nguyên. Ba ý nền tảng: không tin mặc định chỉ vì vị trí mạng hay quyền sở hữu thiết bị; xác thực và phân quyền diễn ra **trước khi** mở phiên truy cập; bảo vệ tập trung vào tài nguyên thay vì vùng mạng.

[en] In August 2020 NIST (the US National Institute of Standards and Technology) published **SP 800-207**. It describes zero trust as a set of security approaches that move defence from **fixed network perimeters** to users, assets and resources. Three core ideas: no implicit trust based on network location or device ownership; authentication and authorization happen **before** a session opens; protection focuses on resources rather than network segments.

Tài liệu nêu bảy nguyên tắc. Đáng chú ý nhất là quyền truy cập cấp **theo từng phiên** với quyền tối thiểu, quyết định dựa trên chính sách động (danh tính, trạng thái thiết bị, hành vi, bối cảnh), và xác thực **liên tục** thay vì một lần.

[en] It lists seven tenets. The most notable: access is granted **per session** with least privilege, decisions rest on dynamic policy (identity, device state, behaviour, context), and authentication is **continuous** rather than one-time.

[[visual:0]]

## Ba thành phần chính [en] The three main components

Kiến trúc của NIST có ba phần logic. **Policy Engine** ra quyết định cuối cùng cho phép, từ chối hay thu hồi truy cập và ghi lại. **Policy Administrator** thực hiện quyết định: dựng hoặc phá đường truyền và cấp thông tin xác thực riêng cho phiên. **Policy Enforcement Point** mở, giám sát và kết thúc kết nối.

[en] NIST's architecture has three logical parts. The **Policy Engine** makes the final grant, deny or revoke decision and logs it. The **Policy Administrator** carries out the decision: it builds or tears down the path and issues session-specific credentials. The **Policy Enforcement Point** enables, monitors and ends the connection.

| Tiêu chí [en] Criterion | Mô hình vành đai [en] Perimeter model | Zero trust [en] Zero trust |
|---|---|---|
| Niềm tin [en] Trust | Ở trong mạng là được tin [en] Inside the network means trusted | Không tin mặc định, kiểm tra từng yêu cầu [en] No default trust; every request is checked |
| Điểm bảo vệ [en] What is protected | Vùng mạng [en] Network segments | Từng tài nguyên [en] Individual resources |
| Thời điểm kiểm tra [en] When checked | Một lần khi vào mạng [en] Once, on entering | Mỗi phiên và liên tục [en] Each session and continuously |
| Khi một máy bị xâm nhập [en] If one machine is compromised | Dễ lan sang hệ thống khác [en] Can spread to other systems | Quyền tối thiểu hạn chế phạm vi [en] Least privilege limits the reach |

## Bốn cách triển khai và hiểu cho đúng [en] Four ways to deploy, and how to read it correctly

NIST mô tả bốn cách triển khai, mỗi cách hợp một hoàn cảnh khác nhau, từ cổng trước từng tài nguyên đến cô lập ứng dụng trên thiết bị. Điều này cho thấy zero trust không phải một sản phẩm mua về là xong.

[en] NIST describes four deployment variations, each suited to a different situation, from a gateway in front of every resource to application isolation on the device. This shows zero trust is not a product you buy and finish.

[[visual:1]]

Microsoft tóm tắt ba nguyên tắc: **xác minh rõ ràng**, **quyền tối thiểu**, và **giả định đã bị xâm nhập**. Cách diễn đạt của Microsoft nhấn mạnh zero trust không phải kỳ vọng rằng mọi cuộc xâm nhập đều ngăn được, mà là thiết kế để hạn chế thiệt hại và phát hiện sớm. Cơ quan CISA của Hoa Kỳ cũng cảnh báo việc chuyển sang zero trust có thể đòi hỏi thay đổi cả văn hóa và cách nghĩ về an ninh mạng, và mô hình trưởng thành của họ chia mỗi trụ cột thành ba mức: truyền thống, nâng cao, tối ưu.

[en] Microsoft summarises three principles: **verify explicitly**, **least privilege** and **assume compromise**. Its wording stresses that zero trust is not an expectation that every compromise can be prevented, but a design to limit damage and detect early. The US agency CISA also warns that moving to zero trust may require changing an organization's security culture and mindset, and its maturity model rates each pillar at three levels: traditional, advanced and optimal.

> **Lưu ý:** tài liệu NIST đưa nguyên tắc và kiến trúc, không đưa danh sách sản phẩm hay lộ trình cụ thể. Với khách hàng, cần tự xác định tài nguyên quan trọng trước, rồi mới chọn cách triển khai.
>
> [en] **Note:** the NIST document gives principles and architecture, not a product list or a fixed roadmap. With clients, identify the critical resources first, then choose the deployment variation.
