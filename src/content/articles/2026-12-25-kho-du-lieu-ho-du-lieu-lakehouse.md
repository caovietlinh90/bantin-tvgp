---
title: "Kho dữ liệu, hồ dữ liệu và lakehouse khác nhau ở chỗ dữ liệu được tổ chức khi nào, không chỉ ở tên gọi"
dek: "Ba cách lưu dữ liệu phục vụ báo cáo và AI, mỗi cách đánh đổi giữa tốc độ truy vấn, chi phí và độ linh hoạt. Hiểu đúng giúp tư vấn khách hàng chọn kiến trúc dữ liệu trước khi bàn đến AI."
category: kien-thuc
publishedAt: 2026-12-25T06:30:00+07:00
readMinutes: 7
tags: ["Kiến trúc dữ liệu", "Data warehouse", "Data lake", "Lakehouse", "Nền tảng dữ liệu"]
en:
  title: "Data warehouse, data lake and lakehouse differ in when data is organised, not just in name"
  dek: "Three ways to store data for reporting and AI, each trading query speed, cost and flexibility. Understanding them helps advisors guide clients on data architecture before discussing AI."
  keyPoints:
    - "A warehouse applies a schema when data is written (schema-on-write); a lake applies it when data is read (schema-on-read). That one difference drives most of the trade-offs."
    - "A lakehouse keeps data in open files on cheap storage and adds a table layer, so BI, machine learning and streaming can share one copy."
    - "The sources agree the best answer is often a combination, and that a lakehouse takes more engineering judgement because it is assembled from parts."
  implications:
    - "Ask what the client wants to do with the data (reports, machine learning, streaming) before naming a product or architecture."
    - "For a client with modest, structured data and mainly SQL reporting, a warehouse may be enough; do not propose a lakehouse by default."
    - "If a lake is proposed, include governance in the scope: ownership, quality checks and lineage, or it risks becoming a data swamp."
    - "Price the extra engineering effort of a lakehouse as its own line, and check which open table format the client's tools support."
keyPoints:
  - "Kho dữ liệu bắt dữ liệu phải gọn gàng, đúng khuôn trước khi lưu. Hồ dữ liệu cứ lưu nguyên bản trước, khi nào dùng mới sắp xếp. Chỗ khác nhau này kéo theo hầu hết ưu và nhược điểm của hai cách."
  - "Lakehouse lưu dữ liệu như hồ dữ liệu (rẻ, dùng tệp định dạng mở) nhưng thêm lớp quản lý như bảng của kho. Nhờ vậy báo cáo, học máy và dữ liệu chảy liên tục cùng dùng một bản dữ liệu, không phải sao ra nhiều bản."
  - "Các nguồn đều nói cách tốt nhất thường là kết hợp nhiều kiểu. Lakehouse cần đội kỹ thuật có kinh nghiệm hơn, vì phải tự ghép từ nhiều phần mềm."
stats:
  - { value: "2", label: "cách sắp xếp dữ liệu: trước khi lưu (kho) hoặc khi cần dùng (hồ)", label_en: "ways to apply a schema: on write (warehouse) and on read (lake)" }
  - { value: "3", label: "định dạng bảng mở được Apache Hudi nêu tên: Hudi, Iceberg, Delta Lake", label_en: "open table formats named by Apache Hudi: Hudi, Iceberg, Delta Lake" }
visuals:
  - type: cards
    title: "Ba kiểu lưu trữ dữ liệu phân tích"
    title_en: "Three kinds of analytical data storage"
    items:
      - { tag: "Có cấu trúc", tag_en: "Structured", title: "Kho dữ liệu", title_en: "Data warehouse", text: "Dữ liệu đã làm sạch, sắp xếp theo khuôn định trước; mạnh về báo cáo và BI", text_en: "Cleaned data under a predefined schema; strong for reporting and BI" }
      - { tag: "Dữ liệu thô", tag_en: "Raw data", title: "Hồ dữ liệu", title_en: "Data lake", text: "Lưu mọi loại dữ liệu ở dạng gốc trên kho lưu trữ rẻ; khi cần dùng mới sắp xếp", text_en: "Any data type in native form on cheap storage; schema applied on read" }
      - { tag: "Kết hợp", tag_en: "Hybrid", title: "Lakehouse", title_en: "Lakehouse", text: "Hồ dữ liệu thêm lớp bảng có giao dịch, phục vụ cả BI và AI", text_en: "A lake plus a transactional table layer, serving both BI and AI" }
  - type: flow
    title: "Cách lấy dữ liệu đi qua mỗi kiểu"
    title_en: "How data moves through each kind"
    steps:
      - { title: "Nguồn dữ liệu", title_en: "Data sources", text: "ERP, CRM, nhật ký, tệp, video", text_en: "ERP, CRM, logs, files, video" }
      - { title: "Nạp vào", title_en: "Load", text: "Kho: làm sạch và mô hình hóa trước; hồ: nạp dạng thô", text_en: "Warehouse: clean and model first; lake: land raw" }
      - { title: "Lớp bảng", title_en: "Table layer", text: "Lakehouse: thêm giao dịch, cập nhật, xóa theo bản ghi", text_en: "Lakehouse: adds transactions, updates and record-level deletes" }
      - { title: "Khai thác", title_en: "Use", text: "Báo cáo, dashboard, học máy, dữ liệu luồng", text_en: "Reports, dashboards, machine learning, streaming" }
  - type: flow
    title: "Các bước chọn kiến trúc"
    title_en: "Steps to choose an architecture"
    steps:
      - { title: "Làm rõ mục tiêu", title_en: "Clarify the goal", text: "Báo cáo, AI hay cả hai", text_en: "Reporting, AI or both" }
      - { title: "Xem loại và khối lượng dữ liệu", title_en: "Check data types and volume", text: "Có cấu trúc hay nhiều dạng; nhỏ hay lớn", text_en: "Structured or mixed; small or large" }
      - { title: "Chọn mức quản trị", title_en: "Set the governance level", text: "Chủ sở hữu dữ liệu, kiểm tra chất lượng, truy vết", text_en: "Data owners, quality checks, lineage" }
      - { title: "Thử nhỏ rồi mở rộng", title_en: "Pilot, then scale", text: "Bắt đầu một bộ dữ liệu và một nhóm người dùng", text_en: "Start with one dataset and one user group" }
implications:
  - "Hỏi khách hàng muốn làm gì với dữ liệu (báo cáo, học máy, dữ liệu luồng) trước khi nêu tên sản phẩm hay kiến trúc."
  - "Với khách có dữ liệu có cấu trúc, khối lượng vừa và chủ yếu làm báo cáo SQL, một kho dữ liệu có thể là đủ; đừng mặc định đề xuất lakehouse."
  - "Nếu đề xuất hồ dữ liệu, đưa quản trị vào phạm vi công việc: chủ sở hữu dữ liệu, kiểm tra chất lượng và truy vết nguồn, nếu không hồ dễ thành bãi dữ liệu lộn xộn."
  - "Báo giá riêng phần công sức kỹ thuật thêm của lakehouse, và kiểm tra định dạng bảng mở mà công cụ của khách hỗ trợ."
glossary:
  - { term: "Data warehouse", meaning: "Kho dữ liệu: nơi lưu dữ liệu đã làm sạch, theo lược đồ định trước, phục vụ báo cáo và BI." }
  - { term: "Data lake", meaning: "Hồ dữ liệu: nơi lưu khối lượng lớn dữ liệu thô, mọi định dạng, thường trên kho lưu trữ đối tượng giá rẻ." }
  - { term: "Lakehouse", meaning: "Kiến trúc kết hợp: dữ liệu ở tệp mở trên hồ, thêm lớp bảng để truy vấn và giao dịch như kho." }
  - { term: "Schema-on-write", meaning: "Áp lược đồ khi ghi: dữ liệu phải theo cấu trúc định trước trước khi vào kho." }
  - { term: "Schema-on-read", meaning: "Áp lược đồ khi đọc: dữ liệu lưu thô, cấu trúc được quyết định lúc truy vấn." }
  - { term: "ACID", meaning: "Bốn tính chất của giao dịch tin cậy: nguyên tử, nhất quán, cô lập, bền vững." }
  - { term: "Data swamp", meaning: "Bãi dữ liệu: hồ dữ liệu thiếu quản trị nên khó tìm, khó tin cậy." }
  - { term: "Open table format", meaning: "Định dạng bảng mở như Apache Hudi, Iceberg, Delta Lake: lớp siêu dữ liệu thêm giao dịch lên các tệp mở." }
sources:
  - title: "Data warehouses vs. data lakes vs. data lakehouses"
    url: "https://ibm.com/think/topics/data-warehouse-vs-data-lake-vs-data-lakehouse"
    publisher: "IBM, 25/11/2024"
  - title: "Data Lakehouse vs Data Warehouse vs Data Lake: What's the Difference?"
    url: "https://hudi.apache.org/blog/2026/07/23/lakehouse-vs-data-warehouse-vs-data-lake"
    publisher: "Apache Hudi, 23/07/2026"
  - title: "Data Lakes vs. Data Warehouses: What Your Organization Needs to Know"
    url: "https://www.databricks.com/en/blog/data-lakes-vs-data-warehouses-what-your-organization-needs-know"
    publisher: "Databricks, 09/10/2025"
  - title: "Data lake vs. data warehouse"
    url: "https://www.sap.com/resources/data-lake-vs-data-warehouse"
    publisher: "SAP (trang không ghi ngày)"
---

## Ba tên gọi, một câu hỏi: dữ liệu được sắp xếp khi nào [en] Three names, one question: when is data organised

Khi khách hàng muốn làm AI hoặc báo cáo tổng hợp, câu hỏi đầu tiên thường không phải là mô hình, mà là dữ liệu nằm ở đâu và ở dạng nào. Ba cụm từ hay gặp là **kho dữ liệu** (data warehouse), **hồ dữ liệu** (data lake) và **lakehouse**. Chúng khác nhau chủ yếu ở một điểm: dữ liệu được sắp xếp theo cấu trúc **trước khi lưu** hay **khi cần dùng**.

[en] When a client wants AI or consolidated reporting, the first question is usually not the model but where the data sits and in what form. Three terms come up often: the **data warehouse**, the **data lake** and the **lakehouse**. They differ mainly in one respect: whether data is organised into a structure **before it is stored** or **when it is needed**.

[[visual:0]]

## Kho dữ liệu: gọn, nhanh, nhưng chọn lọc [en] The warehouse: tidy and fast, but selective

Theo IBM và SAP, kho dữ liệu gom dữ liệu từ nhiều nguồn, làm sạch và sắp xếp theo một **lược đồ** định trước, phục vụ báo cáo và phân tích kinh doanh. Cách này gọi là **schema-on-write**: cấu trúc được áp dụng ngay khi ghi, nên dữ liệu nhất quán và truy vấn nhanh. Đổi lại, kho dữ liệu chủ yếu chứa dữ liệu có cấu trúc, chi phí duy trì cao, và theo IBM thì kém phù hợp với các khối lượng công việc AI và học máy.

[en] According to IBM and SAP, a warehouse gathers data from many sources, cleans it and arranges it under a predefined **schema** for reporting and business analysis. This is **schema-on-write**: structure is applied as data is written, so data is consistent and queries are fast. In return, a warehouse mainly holds structured data, costs more to maintain, and, per IBM, is poorly suited to AI and machine learning workloads.

## Hồ dữ liệu: rẻ và rộng, nhưng dễ lộn xộn [en] The lake: cheap and broad, but easily messy

Hồ dữ liệu lưu dữ liệu thô ở dạng gốc, gồm cả dữ liệu có cấu trúc, bán cấu trúc và không cấu trúc như nhật ký, văn bản, video. Databricks cho biết hồ thường nằm trên kho lưu trữ đối tượng giá rẻ, và cấu trúc được áp dụng khi đọc (**schema-on-read**). Hồ phù hợp cho khoa học dữ liệu và học máy, nhưng Databricks cảnh báo về **quản trị yếu**: thiếu truy vết nguồn, khó áp bảo mật và tuân thủ, và dữ liệu không nhất quán có thể tạo bản ghi trùng hoặc mâu thuẫn. Apache Hudi và IBM nêu rủi ro hồ thành “data swamp” (bãi dữ liệu lộn xộn) khi thiếu quản trị.

[en] A lake stores raw data in its native form, covering structured, semi-structured and unstructured data such as logs, text and video. Databricks says lakes typically sit on low-cost object storage, and structure is applied on read (**schema-on-read**). Lakes suit data science and machine learning, but Databricks warns of **weak governance**: limited lineage, difficulty enforcing security and compliance, and inconsistent data that can create duplicate or conflicting records. Apache Hudi and IBM name the risk of a lake turning into a “data swamp” without governance.

> **Ví dụ để nhớ:** kho dữ liệu giống thư viện đã dán nhãn và xếp kệ; hồ dữ liệu giống kho chứa nhận mọi thùng hàng, ai cần thì tự mở ra tìm.
>
> [en] **A way to remember it:** a warehouse is like a library with labelled shelves; a lake is like a storeroom that takes every box, where whoever needs something opens boxes and looks.

## Lakehouse: thêm lớp bảng lên hồ dữ liệu [en] The lakehouse: a table layer on top of the lake

Theo Apache Hudi, lakehouse là một hồ dữ liệu được thêm các khả năng của cơ sở dữ liệu, để **một bản sao dữ liệu** trên kho lưu trữ mở phục vụ được báo cáo, học máy và dữ liệu luồng. Khả năng này đến từ các **định dạng bảng mở** như Apache Hudi, Apache Iceberg và Delta Lake: chúng thêm một lớp siêu dữ liệu có giao dịch lên các tệp mở (Parquet, ORC), nên hồ chứa các bảng được quản lý chứ không còn là tệp rời rạc. Người ghi dữ liệu hoàn tất theo kiểu nguyên tử, người đọc không thấy kết quả dang dở, và hỗ trợ cập nhật, xóa theo từng bản ghi.

[en] According to Apache Hudi, a lakehouse is a data lake with database capabilities added, so **one copy of data** on open storage can serve reporting, machine learning and streaming. This comes from **open table formats** such as Apache Hudi, Apache Iceberg and Delta Lake: they add a transactional metadata layer over open files (Parquet, ORC), so the lake holds managed tables rather than loose files. Writers commit atomically, readers never see partial results, and record-level updates and deletes are supported.

Lakehouse không phải phép màu. IBM ghi nhận nó có thể phức tạp để thiết lập, có đường học tập và là công nghệ tương đối mới. Apache Hudi nói rõ lakehouse đòi nhiều phán đoán kỹ thuật hơn vì được lắp từ các thành phần. SAP lưu ý kiến trúc này vẫn đang phát triển và nhiều doanh nghiệp vẫn giữ kho dữ liệu truyền thống cho các báo cáo quan trọng.

[en] The lakehouse is not magic. IBM notes it can be complex to set up, has a learning curve and is a relatively new technology. Apache Hudi says plainly that it takes more engineering judgement because it is assembled from components. SAP notes the architecture is still evolving and many enterprises keep a traditional warehouse for critical reporting.

[[visual:1]]

## So sánh nhanh [en] Quick comparison

| Tiêu chí [en] Criterion | Kho dữ liệu [en] Warehouse | Hồ dữ liệu [en] Lake | Lakehouse [en] Lakehouse |
|---|---|---|---|
| Lược đồ [en] Schema | Áp khi ghi [en] On write | Áp khi đọc [en] On read | Có thể áp lược đồ [en] Can apply schemas |
| Loại dữ liệu [en] Data types | Chủ yếu có cấu trúc [en] Mainly structured | Mọi loại [en] All types | Mọi loại [en] All types |
| Người dùng điển hình [en] Typical users | Chuyên viên phân tích kinh doanh [en] Business analysts | Nhà khoa học và kỹ sư dữ liệu [en] Data scientists and engineers | BI, AI và học máy [en] BI, AI and machine learning |
| Điểm mạnh [en] Strength | Truy vấn nhanh, dữ liệu nhất quán [en] Fast queries, consistent data | Lưu trữ rẻ, mở rộng dễ [en] Cheap, scalable storage | Một bản sao cho nhiều mục đích [en] One copy for many uses |
| Điểm yếu [en] Weakness | Đắt, kém hợp AI [en] Costly, poor fit for AI | Dễ thiếu quản trị [en] Easily under-governed | Phức tạp để thiết lập [en] Complex to set up |

## Chọn thế nào trong một buổi tư vấn [en] How to choose in a client meeting

Apache Hudi gợi ý: dùng **kho dữ liệu** khi dữ liệu có cấu trúc, khối lượng vừa phải và chủ yếu là báo cáo SQL; dùng **hồ thuần** khi chỉ cần nơi chứa rẻ hoặc lưu trữ lâu dài; dùng **lakehouse** khi dữ liệu lớn hoặc đang tăng, cần cả BI và học máy trên cùng dữ liệu, có dữ liệu luồng hoặc cần xóa theo bản ghi. Databricks kết luận đáp án tốt nhất thường là kết hợp, tùy mức đánh đổi về linh hoạt, hiệu năng, quản trị, tích hợp, tổng chi phí và tính mở.

[en] Apache Hudi suggests: use a **warehouse** when data is structured, volumes are modest and the work is mainly SQL reporting; a **plain lake** when you only need a cheap landing zone or archive; and a **lakehouse** when data is large or growing, you need BI and machine learning on the same data, have streaming data or need record-level deletes. Databricks concludes that the best answer is often a combination, depending on trade-offs in flexibility, performance, governance, integration, total cost and openness.

[[visual:2]]

> **Lưu ý:** các nguồn nêu ở đây không đưa số liệu định lượng, nên bài chỉ so sánh về nguyên tắc. Chi phí và hiệu năng thực tế phụ thuộc sản phẩm, khối lượng dữ liệu và cách triển khai của từng khách hàng. Trang SAP không ghi ngày đăng.
>
> [en] **Note:** the sources cited here give no quantitative figures, so this article compares principles only. Real cost and performance depend on the product, data volume and each client's deployment. The SAP page shows no publication date.
