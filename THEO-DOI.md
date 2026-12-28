# Danh sách theo dõi cho Điểm tin

Mỗi sáng, tác vụ tự động đọc file này để biết cần quét công ty và nguồn nào. Muốn thêm hoặc bớt, sửa trực tiếp file này trên GitHub (bấm biểu tượng bút chì, sửa, rồi Commit). Từ hôm sau, thay đổi sẽ được áp dụng.

## 1. Ông lớn công nghệ thế giới
Microsoft, Google / Google Cloud, AWS (Amazon), Oracle, SAP, Salesforce, ServiceNow, IBM, NVIDIA, OpenAI, Anthropic, Meta, Huawei Cloud, Alibaba Cloud, Workday, UiPath, Palantir, Snowflake, Databricks

## 2. Lĩnh vực ưu tiên khi lọc tin
ERP, CRM, quản lý hợp đồng, quản lý đầu tư – mua sắm, MES / sản xuất thông minh, WMS / kho vận, IOC / trung tâm điều hành, đô thị thông minh, hàng không (EFB, điều hành khai thác), nền tảng dữ liệu, nền tảng AI / AI agent, chính phủ số

## 3. Doanh nghiệp công nghệ Việt Nam cần theo dõi
FPT (FPT IS, FPT Smart Cloud, FPT AI), CMC (CMC TS, CMC AIX), VNPT (VNPT AI, VNPT IT), MobiFone, MISA, Base.vn, Bkav, VNG / GreenNode, Fast, 1Office, Getfly, NTQ, Rikkeisoft, TMA, KMS, Savvycom, Zalo AI, VinAI / Qualcomm AI R&D Việt Nam, VinBigData, các hãng nước ngoài có hoạt động tại Việt Nam (Microsoft, AWS, Google, Oracle, SAP, Salesforce, Odoo)

## 4. Nguồn tin
- **Thế giới:** TechCrunch, VentureBeat, The Verge, Reuters Technology, InfoQ, Constellation Research, blog và newsroom chính thức của từng hãng
- **Startup & dòng vốn:** TechCrunch, Crunchbase News, Tech in Asia, e27, DealStreetAsia, Vietcetera Innovators Digest
- **Việt Nam:** VnExpress Số hóa, VietNamNet ICT, ICTNews, VnEconomy, CafeF, Báo Đầu tư, Vietnam Investment Review, VCCI, trang tin và mục "Tin tức" trên website của các doanh nghiệp ở mục 3
- **Mạng xã hội (khi tìm được qua công cụ tìm kiếm):** fanpage Facebook, LinkedIn, YouTube, TikTok chính thức của các doanh nghiệp ở mục 3
- **Nhu cầu khách hàng:** khảo sát và báo cáo ngành (PwC, Deloitte, EY, KPMG, IDC, Gartner, Strand Partners), Hệ thống mạng đấu thầu quốc gia (muasamcong.mpi.gov.vn), thông báo mời thầu CNTT trên báo, chính sách và kế hoạch chuyển đổi số của bộ, ngành, địa phương

## 5. Từ khóa gợi ý
ra mắt, công bố, giới thiệu, hợp tác chiến lược, ký kết, gọi vốn, mời thầu, triển khai thành công, launch, announces, raises, Series A/B/C, general availability

## Giải pháp theo lĩnh vực (category giai-phap, bắt buộc có field)

Các lĩnh vực (field, 17): hang-khong (Hàng không), ngan-hang (Ngân hàng), bao-hiem (Bảo hiểm), erp-tai-chinh, hop-dong-mua-sam, san-xuat, kho-van, do-thi-thong-minh, crm-ban-hang, du-lieu-ai, duoc-y-te (Dược & y tế), lap-rap-co-khi (Lắp ráp & cơ khí chế tạo), ban-le-thuong-mai (Bán lẻ & thương mại), du-lich-khach-san (Du lịch & khách sạn), giai-tri-truyen-thong (Giải trí & truyền thông), chung-khoan (Chứng khoán & đầu tư), tai-chinh-fintech (Tài chính & fintech). Cần rải tin và bài đều các lĩnh vực, không chỉ hàng không và ngân hàng; có thể thêm lĩnh vực mới khi khách hàng cần (sửa FIELDS trong src/content.config.ts). Mỗi lĩnh vực có trang riêng tại /chuyen-muc/giai-phap/<field>. Điểm tin cũng có mục `giai-phap` (Giải pháp theo lĩnh vực); mỗi tin trong mục này bắt buộc có `field`.

## Ngân hàng (giai-phap field ngan-hang)

- Bài toán: ngân hàng lõi (core banking) và hiện đại hóa hệ thống lõi, ngân hàng số và mở (open banking/API), thanh toán và QR, cho vay số và chấm điểm tín dụng, chống gian lận, chống rửa tiền (AML), định danh điện tử (eKYC), quản trị rủi ro, báo cáo tuân thủ, AI trong chăm sóc khách hàng và vận hành.
- Nhà cung cấp quốc tế: Temenos, Finastra, FIS, Fiserv, Oracle (FLEXCUBE), Infosys Finacle, TCS BaNCS, Thought Machine, Mambu, nCino, SAS, NICE Actimize.
- Việt Nam: các ngân hàng (Vietcombank, BIDV, VietinBank, Agribank, Techcombank, MB, TPBank, VPBank, ACB...), NAPAS, các công ty CNTT và fintech trong nước (FPT IS, CMC, MISA, MoMo, VNPAY, ZaloPay...).
- Nguồn: Ngân hàng Nhà nước (sbv.gov.vn), thời báo Ngân hàng, The Banker, Finextra, The Financial Brand, báo cáo của McKinsey, BCG về ngân hàng.

## Bảo hiểm (giai-phap field bao-hiem)

- Bài toán: hệ thống lõi bảo hiểm (policy admin), khai thác và phát hành hợp đồng, bồi thường (claims) và giám định số, kênh phân phối số và bancassurance, định phí, chống trục lợi bảo hiểm, chăm sóc khách hàng, báo cáo theo quy định mới (IFRS 17).
- Nhà cung cấp quốc tế: Guidewire, Duck Creek, Sapiens, Majesco, EIS, Shift Technology (chống trục lợi), Tractable (giám định bằng AI).
- Việt Nam: các doanh nghiệp bảo hiểm (Bảo Việt, PVI, Bảo Minh, PTI, Prudential, Manulife, AIA, Dai-ichi...), các nền tảng insurtech trong nước (Saladin, Papaya, Global Care...).
- Nguồn: Cục Quản lý, giám sát bảo hiểm (Bộ Tài chính), Hiệp hội Bảo hiểm Việt Nam, Insurance Journal, Digital Insurance, báo cáo của McKinsey, Swiss Re.

## Công nghệ hàng không (giai-phap field hang-khong, cả bài phân tích và mục Điểm tin giai-phap)

- Hãng chế tạo và thiết bị: Airbus (Skywise), Boeing (Boeing Global Services, Jeppesen, Dataliner), Embraer, Safran, GE Aerospace, Rolls-Royce, Pratt & Whitney, Honeywell, Thales, Collins Aerospace.
- Phần mềm và dịch vụ cho hãng bay, sân bay: Amadeus, Sabre, SITA, Lufthansa Systems, Navblue, Swiss-AS (AMOS), IBS Software, Lufthansa Technik (AVIATAR).
- Kết nối trên tàu bay: Starlink, Amazon Leo, Viasat, Panasonic Avionics.
- Việt Nam: Vietnam Airlines, VAECO, Vietjet, Bamboo Airways, Sun PhuQuoc Airways, Vietravel Airlines, ACV, VATM, Cục Hàng không Việt Nam, Cảng HKQT Long Thành.
- Chủ đề ưu tiên: bảo dưỡng dự đoán và MRO số, EFB, điều hành khai thác (OCC), tối ưu nhiên liệu, sân bay thông minh và sinh trắc học, quản lý phi hành đoàn, doanh thu và bán vé (NDC), dữ liệu và AI trong hàng không.
- Nguồn: FlightGlobal, Aviation Week, Aviation Business News, AeroTime, Simple Flying, Asian Aviation, Aviation News Online, caa.gov.vn, acv.vn, spirit.vietnamairlines.com.

## Kiến thức CNTT (chuyên mục kien-thuc)

Bài tri thức nền tảng, không chạy theo tin tức. Mỗi bài giải thích một khái niệm từ gốc đến ứng dụng, đủ sâu để người đọc hiểu bản chất, không chỉ biết tên gọi.

- Ưu tiên chủ đề AI theo lộ trình từ nền tảng đến nâng cao:
  - Đã có: cách mô hình ngôn ngữ lớn hoạt động (token, embedding, self-attention, sinh văn bản).
  - Gợi ý tiếp theo: RAG và tìm kiếm ngữ nghĩa; vector database; fine-tuning, so với prompt engineering và RAG; AI agent và tool use, MCP; đánh giá chất lượng mô hình (benchmark, eval); ảo giác và cách kiểm soát; suy luận (reasoning models); mô hình đa phương thức; mô hình mã nguồn mở và triển khai on-premise; chi phí suy luận và tối ưu; an toàn và quản trị AI; học máy cơ bản (supervised, unsupervised, reinforcement learning); MLOps/LLMOps.
  - Ngoài AI, xen kẽ: kiến trúc dữ liệu (data warehouse, data lake, lakehouse), kiến trúc doanh nghiệp (TOGAF), microservices và API, cloud và container, bảo mật (zero trust), tích hợp hệ thống.
- Nguồn bắt buộc ưu tiên: bài báo gốc (arXiv, NeurIPS, ICML, ACL), tài liệu chính thức của nhà phát triển (Google, OpenAI, Anthropic, Microsoft, AWS, Meta, Hugging Face), khóa học uy tín (Stanford, DeepLearning.AI, Google ML Crash Course). Mỗi bài tổng hợp từ ít nhất 3 nguồn.
- Không lặp lại chủ đề đã có; có thể viết thành loạt bài nối tiếp, bài sau dẫn lại bài trước.

## Các lĩnh vực mở rộng (giai-phap field mới)

Mỗi lĩnh vực dưới đây xử lý như mục Ngân hàng và Bảo hiểm ở trên: nhà cung cấp quốc tế, doanh nghiệp Việt Nam, bài toán, nguồn. Chỉ đưa tin đã kiểm chứng; nếu lĩnh vực chưa có tin trong ngày thì bỏ qua, không gượng ép.

- **Dược & y tế (duoc-y-te):** bài toán: hồ sơ sức khỏe điện tử, bệnh viện thông minh, quản lý nhà thuốc và chuỗi cung ứng thuốc, truy xuất nguồn gốc, thử nghiệm lâm sàng, tuân thủ GMP/GDP/GSP, AI chẩn đoán hình ảnh. Doanh nghiệp: Epic, Oracle Health, Veeva, IQVIA, Siemens Healthineers; Việt Nam: Bộ Y tế, Cục Quản lý Dược, Dược Hậu Giang, Imexpharm, Pharmacity, Long Châu (FPT Retail), VNPT Health, Viettel Health. Nguồn: Bộ Y tế (moh.gov.vn), Cục Quản lý Dược, Fierce Healthcare, Fierce Pharma, STAT News, Healthcare IT News, báo Sức khỏe & Đời sống.
- **Lắp ráp & cơ khí chế tạo (lap-rap-co-khi):** bài toán: dây chuyền lắp ráp, quản lý cấu hình sản phẩm (PLM/BOM), chuỗi cung ứng linh kiện, robot và tự động hóa, kiểm soát chất lượng bằng thị giác máy, bảo trì dự đoán. Doanh nghiệp: Siemens, Dassault Systèmes, PTC, Rockwell Automation, ABB, Fanuc; Việt Nam: VinFast, THACO, Hòa Phát, Samsung Việt Nam, Foxconn Việt Nam, các nhà máy FDI. Nguồn: The Manufacturer, Automation World, Assembly Magazine, VnExpress, Báo Công Thương.
- **Bán lẻ & thương mại (ban-le-thuong-mai):** bài toán: omnichannel, quản lý chuỗi cửa hàng và tồn kho, thương mại điện tử, khuyến mãi và giá động, khách hàng thân thiết, thanh toán, dự báo nhu cầu. Doanh nghiệp: Shopify, Salesforce Commerce, SAP, Oracle Retail, Adobe; Việt Nam: Thế Giới Di Động, Masan (WinCommerce), Saigon Co.op, MobiFone, Shopee, Lazada, TikTok Shop, Tiki, Haravan, KiotViet, Sapo. Nguồn: Retail Dive, Chain Store Age, Modern Retail, Vietnam Retail, CafeF, Báo Công Thương, Cục Thương mại điện tử và Kinh tế số.
- **Du lịch & khách sạn (du-lich-khach-san):** bài toán: quản lý khách sạn (PMS), đặt phòng và đặt tour, quản lý doanh thu, trải nghiệm khách, điểm đến thông minh, thanh toán cho du khách. Doanh nghiệp: Amadeus, Sabre, Oracle Hospitality, Booking.com, Expedia, Agoda; Việt Nam: Vietravel, Saigontourist, VinPearl, Sun Group, Traveloka, Tổng cục Du lịch. Nguồn: Skift, PhocusWire, Hospitality Net, Travel Weekly, Tạp chí Du lịch, VnExpress Du lịch.
- **Giải trí & truyền thông (giai-tri-truyen-thong):** bài toán: phát hành nội dung số và phát trực tuyến, trò chơi, sự kiện và bán vé, quản lý bản quyền, đo lường khán giả, cá nhân hóa nội dung, AI tạo nội dung. Doanh nghiệp: Netflix, Spotify, Disney, Unity, Nielsen; Việt Nam: VNG, Zing, FPT Play, VieON, Galaxy Play, VTV, Ticketbox, các hãng game. Nguồn: Variety, The Hollywood Reporter, Deadline, Game Developer, Billboard, Cục Điện ảnh, Cục Phát thanh truyền hình.
- **Chứng khoán & đầu tư (chung-khoan):** bài toán: hệ thống giao dịch và thanh toán bù trừ, mở tài khoản điện tử (eKYC), quản lý quỹ, tư vấn đầu tư số, giám sát thị trường, an toàn thông tin, báo cáo tuân thủ. Doanh nghiệp: Nasdaq, Broadridge, SS&C, Bloomberg, Refinitiv (LSEG); Việt Nam: UBCK Nhà nước, HOSE, HNX, VSDC, SSI, VPS, VNDirect, Techcom Securities, FPT Securities. Nguồn: ssc.gov.vn, hsx.vn, hnx.vn, Vietstock, CafeF, Tin nhanh chứng khoán, The TRADE, Finextra.
- **Tài chính & fintech (tai-chinh-fintech):** bài toán: ví điện tử và thanh toán, cho vay số, công ty tài chính tiêu dùng, chấm điểm tín dụng, nhận diện giao dịch bất thường, hạ tầng thanh toán. Doanh nghiệp: Stripe, Adyen, Visa, Mastercard, Plaid; Việt Nam: MoMo, VNPAY, ZaloPay, ShopeePay, NAPAS, Home Credit, FE Credit, Mcredit, CIC. Nguồn: Ngân hàng Nhà nước (sbv.gov.vn), Finextra, Fintech News Singapore, Tech in Asia, Thời báo Ngân hàng, Vietnam Fintech.
