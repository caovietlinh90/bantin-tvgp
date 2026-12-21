---
title: "Cơ sở dữ liệu vector tìm theo nghĩa nhanh hơn, đổi lại có thể bỏ sót một số kết quả"
dek: "Đây là phần lõi của bước truy xuất trong RAG. Hiểu đánh đổi giữa độ chính xác, tốc độ và bộ nhớ giúp người tư vấn đặt đúng câu hỏi trước khi chọn công nghệ."
category: kien-thuc
publishedAt: 2026-12-08T06:30:00+07:00
readMinutes: 7
tags: ["Cơ sở dữ liệu vector", "Embedding", "HNSW", "RAG"]
en: {"title": "Vector databases: faster search by meaning at the price of missing some results", "dek": "It is the core of retrieval in RAG. Understanding the trade-off between recall, speed and memory helps consultants ask the right questions before choosing a technology.", "keyPoints": ["Embeddings turn content into vectors; vectors that are close represent more closely related content.", "Exact search returns complete results; approximate indexes trade some recall for speed.", "Filtering (such as by permission) on approximate indexes can return too few results unless configured properly."], "implications": ["Ask clients about document volume, growth and acceptable misses before choosing an index.", "If the client already runs PostgreSQL, evaluate pgvector before proposing another system.", "Include permission-filtered search tests in acceptance criteria.", "Measure recall on real questions against exact search results."]}
keyPoints: ["Embedding biến nội dung thành vector; vector gần nhau thể hiện nội dung liên quan hơn.", "Tìm chính xác cho kết quả đầy đủ; chỉ mục xấp xỉ đổi một phần độ bao phủ lấy tốc độ.", "Lọc theo điều kiện (như quyền truy cập) trên chỉ mục xấp xỉ có thể làm thiếu kết quả nếu không cấu hình đúng."]
implications: ["Hỏi khách hàng về số lượng tài liệu, tốc độ tăng và mức bỏ sót chấp nhận được trước khi chọn chỉ mục.", "Nếu khách đã dùng PostgreSQL, đánh giá pgvector trước khi đề xuất thêm một hệ thống mới.", "Đưa kiểm thử tìm kiếm có phân quyền vào tiêu chí nghiệm thu.", "Đo độ bao phủ trên câu hỏi thật, so với kết quả tìm chính xác."]
stats: [{"value": "2016", "label": "năm bài báo về thuật toán HNSW được gửi lên arXiv lần đầu", "label_en": "year the HNSW paper was first submitted to arXiv"}, {"value": "2.000", "label": "số chiều tối đa để đánh chỉ mục kiểu vector trong pgvector", "label_en": "maximum indexable dimensions for the vector type in pgvector"}, {"value": "40", "label": "giá trị mặc định của hnsw.ef_search trong pgvector", "label_en": "default hnsw.ef_search in pgvector"}]
visuals: [{"type": "flow", "title": "Từ tài liệu đến kết quả tìm kiếm", "title_en": "From documents to search results", "steps": [{"title": "Tạo embedding", "title_en": "Embed", "text": "Nội dung được đổi thành vector", "text_en": "Content becomes vectors"}, {"title": "Đánh chỉ mục", "title_en": "Index", "text": "Vector được tổ chức để tìm nhanh", "text_en": "Vectors are organized for fast search"}, {"title": "Truy vấn", "title_en": "Query", "text": "Câu hỏi cũng được đổi thành vector", "text_en": "The question becomes a vector too"}, {"title": "So khoảng cách", "title_en": "Compare", "text": "Lấy các vector gần nhất", "text_en": "Return the nearest vectors"}]}, {"type": "cards", "title": "Ba cách tìm trong pgvector", "title_en": "Three ways to search in pgvector", "source": "pgvector", "items": [{"tag": "Mặc định", "tag_en": "Default", "title": "Tìm chính xác", "title_en": "Exact search", "text": "Bao phủ đầy đủ, không dùng chỉ mục xấp xỉ.", "text_en": "Perfect recall, no approximate index."}, {"tag": "Đồ thị", "tag_en": "Graph", "title": "HNSW", "title_en": "HNSW", "text": "Cân bằng tốc độ và độ bao phủ tốt hơn; dựng chậm hơn, tốn bộ nhớ hơn.", "text_en": "Better speed-recall trade-off; slower to build, more memory."}, {"tag": "Phân cụm", "tag_en": "Clusters", "title": "IVFFlat", "title_en": "IVFFlat", "text": "Dựng nhanh, ít bộ nhớ; truy vấn kém hơn.", "text_en": "Faster build, less memory; lower query performance."}]}]
glossary: [{"term": "Embedding", "meaning": "Vector số biểu diễn đặc điểm của một đối tượng như đoạn văn, hình ảnh."}, {"term": "Láng giềng gần nhất", "meaning": "Những vector có khoảng cách nhỏ nhất tới vector truy vấn."}, {"term": "Tìm xấp xỉ (ANN)", "meaning": "Tìm láng giềng gần nhất nhanh hơn nhưng có thể bỏ sót một số kết quả."}, {"term": "Độ bao phủ (recall)", "meaning": "Tỷ lệ kết quả đúng mà phép tìm lấy lại được."}, {"term": "HNSW", "meaning": "Chỉ mục dạng đồ thị nhiều tầng cho tìm kiếm xấp xỉ."}, {"term": "IVFFlat", "meaning": "Chỉ mục chia vector thành các danh sách và chỉ quét một số danh sách gần nhất."}]
sources: [{"title": "Embedding space", "url": "https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space", "publisher": "Google Machine Learning Crash Course"}, {"title": "Hierarchical Navigable Small World graphs", "url": "https://arxiv.org/abs/1603.09320", "publisher": "Malkov và Yashunin (arXiv)"}, {"title": "The Faiss library", "url": "https://arxiv.org/abs/2401.08281", "publisher": "Douze và cộng sự (arXiv)"}, {"title": "pgvector", "url": "https://github.com/pgvector/pgvector", "publisher": "Dự án mã nguồn mở pgvector"}]
---

## Vì sao cần tìm theo nghĩa [en] Why search by meaning

Bài trước trong loạt này giải thích RAG: hệ thống tìm tài liệu liên quan rồi mới để mô hình trả lời. Tìm theo từ khóa dễ trượt khi người hỏi dùng từ khác với tài liệu. Cách giải là **embedding**: mỗi đoạn văn trở thành một vector. Theo khóa học học máy của Google, khoảng cách giữa hai vector được đọc như **mức độ tương đồng** tương đối; các mục nằm gần nhau liên quan chặt hơn trong cách mô hình biểu diễn.

[en] The previous article in this series explained RAG: the system finds relevant documents before the model answers. Keyword search often misses when the user's words differ from the document's. The answer is **embedding**: each passage becomes a vector. Google's machine learning course explains that the distance between two vectors is read as relative **similarity**; items close together are more related in the model's representation.

**Cơ sở dữ liệu vector** là nơi lưu các vector này và trả về những vector gần nhất với câu hỏi. Thư viện Faiss, được mô tả trong bài báo của Douze và cộng sự, coi tìm kiếm tương đồng vector là chức năng cốt lõi của loại cơ sở dữ liệu này, kèm các công cụ đánh chỉ mục, phân cụm, nén và biến đổi vector.

[en] A **vector database** stores these vectors and returns those nearest to a question. The Faiss library, described by Douze and colleagues, treats vector similarity search as the core function of such databases, with tools to index, cluster, compress and transform vectors.

[[visual:0]]

## Chính xác hay nhanh [en] Exact or fast

Cách đơn giản nhất là so câu hỏi với mọi vector. Đây là **tìm chính xác**, cho độ bao phủ đầy đủ và là mặc định của pgvector, phần mở rộng đưa tìm kiếm vector vào PostgreSQL. Khi dữ liệu lớn, người ta thêm **chỉ mục xấp xỉ**: nhanh hơn nhưng chấp nhận bỏ sót một phần. Tài liệu pgvector lưu ý kết quả truy vấn có thể thay đổi sau khi thêm chỉ mục loại này.

[en] The simplest way is to compare the question with every vector. This **exact search** has perfect recall and is the default in pgvector, an extension that adds vector search to PostgreSQL. As data grows, teams add an **approximate index**: faster, but some results may be missed. The pgvector documentation notes that query results can change after adding one.

**HNSW**, do Malkov và Yashunin đề xuất, xếp các vector thành đồ thị nhiều tầng. Phép tìm bắt đầu ở tầng thưa trên cùng rồi đi dần xuống tầng dày hơn. Các tác giả cho biết độ phức tạp tăng theo hàm logarit, tức là chậm hơn nhiều so với tốc độ tăng của dữ liệu.

[en] **HNSW**, proposed by Malkov and Yashunin, arranges vectors in a multi-layer graph. Search starts in the sparse top layer and moves down to denser ones. The authors report logarithmic complexity scaling, so cost grows much more slowly than the data.

[[visual:1]]

| Tiêu chí [en] Criterion | HNSW [en] HNSW | IVFFlat [en] IVFFlat |
|---|---|---|
| Cân bằng tốc độ và độ bao phủ [en] Speed-recall balance | Tốt hơn [en] Better | Thấp hơn [en] Lower |
| Thời gian dựng [en] Build time | Chậm hơn [en] Slower | Nhanh hơn [en] Faster |
| Bộ nhớ [en] Memory | Nhiều hơn [en] More | Ít hơn [en] Less |
| Khi bảng còn trống [en] On an empty table | Tạo được [en] Can be created | Nên tạo sau khi nạp dữ liệu [en] Create after loading data |

## Cái bẫy khi lọc theo quyền [en] The trap in permission filtering

Doanh nghiệp thường yêu cầu người dùng chỉ tìm thấy tài liệu mình được xem. Với chỉ mục xấp xỉ trong pgvector, điều kiện lọc được áp **sau khi quét chỉ mục**. Tài liệu đưa ví dụ: nếu điều kiện chỉ khớp 10% số dòng và ef_search là 40, trung bình chỉ còn khoảng 4 dòng khớp. Cách xử lý gồm quét lặp, chỉ mục từng phần, phân vùng bảng, hoặc đánh chỉ mục thường khi điều kiện chỉ khớp một phần nhỏ.

[en] Enterprises usually require that users find only documents they may see. With approximate indexes in pgvector, the filter is applied **after the index scan**. The documentation gives an example: if a condition matches 10% of rows and ef_search is 40, only about 4 rows match on average. Remedies include iterative scans, partial indexes, partitioning, or ordinary indexes when the condition matches a small share.

## Câu hỏi cần làm rõ khi tư vấn [en] Questions to settle when advising

Trước khi chọn sản phẩm, cần biết: có bao nhiêu đoạn tài liệu, dữ liệu thay đổi thường xuyên đến đâu, người dùng chờ được bao lâu, bỏ sót một kết quả có gây hậu quả không, và phân quyền ở mức nào. **Số chiều vector** cũng cần kiểm tra: pgvector giới hạn đánh chỉ mục ở 2.000 chiều với kiểu vector và 4.000 chiều với kiểu halfvec.

[en] Before choosing a product, find out: how many passages there are, how often data changes, how long users can wait, whether a missed result matters, and how fine permissions are. Check **vector dimensions** too: pgvector indexes up to 2,000 dimensions for the vector type and 4,000 for halfvec.

> **Lưu ý:** bài này không so sánh hiệu năng giữa các sản phẩm; cần đo trên dữ liệu của chính khách hàng.
>
> [en] **Note:** this article does not benchmark products against each other; test on the client's own data.
