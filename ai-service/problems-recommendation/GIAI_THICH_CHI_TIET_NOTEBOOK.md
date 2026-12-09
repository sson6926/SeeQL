# HƯỚNG DẪN CHI TIẾT TỪNG BLOCK CODE TRONG FILE SQL_RECOMMENDATION_PIPELINE.IPYNB

Tài liệu giải thích notebook `sql_recommendation_pipeline.ipynb` sau khi module gợi ý bài được tích hợp vào ai-service (08/12). Notebook không còn tự viết lại các hàm học máy mà gọi đúng mã nguồn của ai-service, nên mọi số liệu ở đây là của mô hình đang chạy thật.

Bố cục:
* PHẦN 1: công thức độ phức tạp câu lệnh SQL (giữ nguyên).
* PHẦN 2: 18 đặc trưng và cách tính từ submission thật.
* PHẦN 3: notebook mới khác notebook cũ ở đâu.
* PHẦN 4: giải thích 15 block code trong notebook.
* PHẦN 5: train lại hằng đêm bằng dữ liệu thật.

---

## PHẦN 1: TẠI SAO LẠI DÙNG CÁC HỆ SỐ TRONG CÔNG THỨC RAW_COMPLEXITY?

Công thức đo độ phức tạp câu lệnh chuẩn:
```python
raw_complexity = (
    1.0
    + 1.15 * join_count
    + 1.45 * subquery_count
    + 1.65 * cte_count
    + 1.75 * window_count
    + 0.75 * agg_count
    + 0.55 * logic_count
    + 0.35 * max(0, table_count - 1)
)
```

Các hệ số này dựa trên lý thuyết sư phạm về **Tải nhận thức (Cognitive Load Theory)**:
* **1.0 (Hằng số gốc)**: Bất kỳ câu truy vấn nào cũng cần cú pháp cơ bản, nên điểm sàn tối thiểu luôn là 1.0 (không có bài 0 điểm).
* **1.75 * window_count (Cao nhất)**: Window functions (OVER, RANK, ROW_NUMBER) đòi hỏi tư duy đa chiều khó nhất trong SQL (vừa phân vùng vừa giữ dòng và tính khung trượt).
* **1.65 * cte_count (Rất cao)**: CTE / Đệ quy (WITH, RECURSIVE) yêu cầu tư duy trừu tượng hóa phân rã bài toán lớn thành các bảng tạm logic.
* **1.45 * subquery_count (Cao)**: Subquery lồng nhau đòi hỏi tư duy từ trong ra ngoài và quản lý tầm vực biến.
* **1.15 * join_count (Khá)**: Phép kết nối bảng đòi hỏi hiểu quan hệ tập hợp, khóa chính/ngoại và tránh tích Descartes.
* **0.75 * agg_count (Trung bình)**: GROUP BY và HAVING đòi hỏi phân biệt lọc dòng trước hay sau khi gom nhóm.
* **0.55 * logic_count (Cơ bản đến khá)**: CASE WHEN, COALESCE, IFNULL rẽ nhánh điều kiện và chuẩn hóa giá trị rỗng.
* **0.35 * max(0, table_count - 1) (Phụ trợ)**: Thêm bảng làm đề bài dài hơn nhưng không khó bằng việc kết nối các bảng.

---

## PHẦN 2: CHI TIẾT 18 ĐẶC TRƯNG HỌC MÁY

Mỗi lần học viên mở trang gợi ý, ai-service dựng hồ sơ của học viên từ toàn bộ submission luyện tập (lấy từ backend), rồi tính **18 con số** cho từng bài chưa AC. Tất cả nằm trong một hàm duy nhất `feature_row` (tệp `app/features/recommendations/features.py`), dùng chung cho dữ liệu khởi tạo, train lại hằng đêm và lúc gợi ý.

Quy ước chung:
* **Nhóm chủ đề của bài**: các topic của bài sau khi gộp (xem Block 8). Bài có nhiều nhóm thì đặc trưng theo chủ đề lấy **trung bình** các nhóm, riêng số ngày chưa ôn lấy **nhỏ nhất**.
* **Lần thử**: mọi lần chạy thử (RUN) và nộp chính thức (SUBMIT). **Lần nộp**: chỉ SUBMIT.
* **Làm trơn Bayes**: `smooth(đếm, tổng, nền) = (đếm + 5 × nền) / (tổng + 5)` (xem Block 9).
* **Tỷ lệ sai nền của học viên**: `smooth(số SUBMIT sai, số SUBMIT, 0.45)`.

### NHÓM 1: CHỦ ĐỀ (5 đặc trưng)

#### 1. student_topic_fail_rate (Tỷ lệ nộp sai trong chủ đề)
* **Ý nghĩa**: học viên hay sai ở các chủ đề của bài này đến mức nào.
* **Cách tính**: `smooth(số SUBMIT sai trong nhóm, số SUBMIT trong nhóm, tỷ lệ sai nền của học viên)`, lấy trung bình các nhóm.
* **Dải giá trị**: 0 đến 1.

#### 2. student_topic_coverage_ratio (Tỷ lệ bao phủ chủ đề)
* **Ý nghĩa**: học viên đã giải được bao nhiêu phần của chủ đề.
* **Cách tính**: số bài đã AC trong nhóm / tổng số bài của nhóm, tối đa 1.
* **Dải giá trị**: 0 đến 1.

#### 3. weak_topic_overlap_ratio (Tỷ lệ chủ đề yếu)
* **Ý nghĩa**: bài này chạm vào bao nhiêu chủ đề mà học viên đang yếu.
* **Cách tính**: tỷ lệ số nhóm của bài có tỷ lệ sai (đặc trưng 1 tính riêng từng nhóm) từ 0.50 trở lên.
* **Dải giá trị**: 0 đến 1.

#### 4. days_since_last_practice_topic (Số ngày chưa ôn chủ đề)
* **Ý nghĩa**: lâu chưa luyện thì nên ôn lại (ôn cách quãng).
* **Cách tính**: số ngày từ lần thử gần nhất trong nhóm đến hiện tại, lấy nhóm gần nhất. Nhóm chưa từng làm tính là 30 ngày, tối đa 60.
* **Dải giá trị**: 0 đến 60.

#### 5. prerequisites_met (Đủ kiến thức nền)
* **Ý nghĩa**: học viên có đủ năng lực để bắt đầu bài này không.
* **Cách tính**: bằng 1 khi độ phức tạp của bài ≤ `năng lực × 2.85 + 1.15`; riêng bài HARD cần thêm năng lực từ 1.55. Ngược lại bằng 0.
* **Dải giá trị**: 0 hoặc 1.

### NHÓM 2: BÀI ĐANG LÀM DỞ (5 đặc trưng)

Bài "đang làm dở" là bài học viên đã chạy thử hoặc nộp ít nhất một lần nhưng chưa AC. Với bài chưa đụng tới, các đặc trưng 6–9 bằng 0 và đặc trưng 10 bằng 168.

#### 6. is_in_progress (Bài đang làm dở)
* **Cách tính**: 1 nếu đang làm dở, 0 nếu chưa đụng tới.

#### 7. problem_failed_submit_count (Số lần nộp sai ở bài này)
* **Cách tính**: số SUBMIT không AC của bài.
* **Dải giá trị**: từ 0 trở lên.

#### 8. problem_best_pass_ratio (Tỷ lệ test qua cao nhất)
* **Ý nghĩa**: học viên đã tiến gần lời giải đến đâu.
* **Cách tính**: lớn nhất của `số test qua / tổng số test` qua các SUBMIT.
* **Dải giá trị**: 0 đến 1.

#### 9. problem_run_to_submit_ratio (Tỷ lệ chạy thử trên nộp)
* **Ý nghĩa**: chạy thử nhiều trước khi nộp là dấu hiệu làm bài cẩn thận.
* **Cách tính**: số lần RUN / max(1, số lần SUBMIT).

#### 10. hours_since_last_attempt_problem (Số giờ từ lần thử gần nhất)
* **Ý nghĩa**: bài vừa làm hôm qua nên quay lại ngay, khi kiến thức còn mới.
* **Cách tính**: số giờ từ lần thử gần nhất ở bài này, tối đa 720 (30 ngày). Bài chưa đụng tới là 168 (1 tuần).

### NHÓM 3: NĂNG LỰC VÀ LOẠI LỖI (4 đặc trưng)

#### 11. student_skill_score (Điểm năng lực)
* **Ý nghĩa**: trình độ cao nhất học viên đã chứng minh được, không phải trung bình mọi bài đã làm.
* **Cách tính**: lấy **10 bài khó nhất** đã AC, tính trung bình cấp độ (1, 2, 3) cộng thêm 2 bài "ảo" cấp 1: `(tổng cấp 10 bài khó nhất + 2) / (số bài lấy được + 2)`.
* **Ví dụ**: AC 8 EASY, 10 MEDIUM, 6 HARD → 10 bài khó nhất là 6 HARD + 4 MEDIUM → `(18 + 8 + 2) / 12 = 2.33`. Chỉ làm bài EASY → 1.0. Mới AC 2 bài HARD → `(6 + 2) / 4 = 2.0`.
* **Vì sao không lấy trung bình mọi bài**: bản đầu (trước 08/12 chiều) lấy trung bình mọi bài đã AC, nên học viên giỏi càng làm thêm bài dễ thì năng lực càng giảm (ví dụ trên chỉ còn 1.81) và hầu như không bao giờ được gợi ý bài HARD.
* **Dải giá trị**: 1 đến 3.

#### 12. student_recent_form_rate (Phong độ gần đây)
* **Cách tính**: tỷ lệ AC trong 10 SUBMIT gần nhất. Chưa nộp lần nào thì lấy `1 − tỷ lệ sai nền`.
* **Dải giá trị**: 0 đến 1.

#### 13. student_topic_syntax_error_rate (Tỷ lệ lỗi cú pháp trong chủ đề)
* **Cách tính**: `smooth(số lần thử lỗi cú pháp, số lần thử, 0.10)`, trung bình các nhóm. Lỗi cú pháp nhận biết từ kết quả chấm: verdict RUNTIME_ERROR với thông báo lỗi MySQL 1064 hoặc có chữ "syntax".
* **Dải giá trị**: 0 đến 1.

#### 14. student_topic_timeout_rate (Tỷ lệ quá thời gian trong chủ đề)
* **Cách tính**: `smooth(số lần thử TIME_LIMIT_EXCEEDED, số lần thử, 0.05)`, trung bình các nhóm.
* **Dải giá trị**: 0 đến 1.

### NHÓM 4: ĐẶC ĐIỂM BÀI TẬP (4 đặc trưng)

#### 15. problem_difficulty_level (Cấp độ khó)
* **Cách tính**: EASY = 1, MEDIUM = 2, HARD = 3.

#### 16. difficulty_gap (Khoảng cách độ khó)
* **Ý nghĩa**: bài khó hơn hay dễ hơn năng lực của học viên bao nhiêu.
* **Cách tính**: `độ khó hiệu dụng − năng lực`, với `độ khó hiệu dụng = 0.55 × cấp độ + 0.45 × (độ phức tạp / 3.33)`. Số dương là bài khó hơn năng lực, số âm là dễ hơn.

#### 17. problem_query_complexity_score (Độ phức tạp câu lệnh)
* **Cách tính**: điểm 1–10 tính từ lời giải chuẩn (PHẦN 1, Block 3). Bài mới chưa có trong `problems_meta.json` dùng trung bình theo độ khó: 2.99 / 6.61 / 9.0.

#### 18. problem_expected_fail_rate (Tỷ lệ trượt kỳ vọng)
* **Cách tính**: tính từ lời giải chuẩn ở Block 3, trong khoảng 0.12–0.88. Bài mới dùng 0.45 / 0.71 / 0.85 theo độ khó. Khi train lại hằng đêm, ai-service thay giá trị này bằng tỷ lệ sai thật của bài (làm trơn về giá trị ban đầu) nếu bài đã có người nộp.

---

## PHẦN 3: NOTEBOOK MỚI KHÁC NOTEBOOK CŨ Ở ĐÂU?

Thuật toán chính vẫn là GBDT (Gradient Boosting) với tham số gần như cũ. Khác biệt nằm ở dữ liệu vào và cách mô hình được dùng trong hệ thống.

| Nội dung | Bản cũ | Bản mới |
|---|---|---|
| Nơi đặt code | Mọi hàm viết thẳng trong notebook | Notebook gọi code chung của ai-service (`app/features/recommendations`), số liệu chính là của mô hình đang chạy |
| Bộ đặc trưng | Bộ ở mục 6 của bản v3 | Bộ 18 đặc trưng Random Forest ở đầu notebook cũ (quyết định 08/12) |
| Chủ đề | 51 nhãn gốc | Gộp thành 14 nhóm |
| Hồ sơ học viên giả lập | Sinh thẳng các tỷ lệ | Sinh dạng số đếm như submission thật, rồi đi qua cùng hàm `feature_row` |
| Bài đang làm dở trong dữ liệu | Khoảng 2% | Khoảng 6% |
| Năng lực học viên giả | Gán thẳng theo persona (giỏi 2.25–3.0) | Tính từ bài đã giải bằng cùng công thức với học viên thật (10 bài khó nhất) |
| Mô hình | Random Forest (notebook), GBDT v3 (script riêng) | HistGradientBoosting là mô hình chính, Random Forest chỉ để đối chứng |
| Xếp hạng | Theo xác suất, nhiều bài cùng gần 100% | Theo log-odds, tối đa 2 bài mỗi nhóm chủ đề |
| Kiểm tra chéo 5 phần, đường cong theo độ sâu cây | Có | Bỏ, vì tham số đã chốt và dữ liệu khởi tạo chỉ là bước đầu |
| Học từ dữ liệu thật | Không | Train lại hằng đêm bằng nhãn thật từ backend (PHẦN 5) |
| Đầu ra | `rf_recommender_v2.joblib`, `gbdt_recommender_v3.joblib`, các tệp CSV | `ai-service/app/features/recommendations/assets/gbdt_bootstrap.joblib` và `problems_meta.json`, sinh bằng `train_bootstrap.py` |

**Lưu ý khi trình bày kết quả**: nhãn của dữ liệu khởi tạo sinh từ luật sư phạm, nên AUC 0.998 nghĩa là GBDT tái hiện tốt luật của giáo viên, chưa phải chất lượng gợi ý thật. Chất lượng thật được đo khi train lại bằng dữ liệu thật.

---

## PHẦN 4: GIẢI THÍCH CHI TIẾT TỪNG BLOCK (CELL) MÃ NGUỒN TRONG NOTEBOOK

Notebook có 6 mục. Mục 1–2 (Block 1–6) trích xuất đặc trưng từ 323 tệp bài, mục 3 (Block 7–9) định nghĩa đặc trưng, mục 4 (Block 10–11) sinh dữ liệu khởi tạo, mục 5 (Block 12–14) huấn luyện và đánh giá, mục 6 (Block 15) thử gợi ý.

---

## BLOCK 1: Nạp thư viện và mã nguồn của ai-service
**Mục đích**: Khai báo thư viện Python và nạp trực tiếp các hàm của module gợi ý bài trong ai-service, để notebook chạy đúng code mà hệ thống dùng thật.

```python
import glob
import json
import os
import re
import sys
from collections import Counter
from datetime import timedelta

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import confusion_matrix, roc_curve
from sklearn.model_selection import train_test_split

AI_SERVICE_DIR = os.path.abspath("..")
sys.path.insert(0, AI_SERVICE_DIR)

from app.features.recommendations import bootstrap
from app.features.recommendations.catalog import make_problem, topic_counts
from app.features.recommendations.features import FEATURES, smooth
from app.features.recommendations.model import GBDT_PARAMS, ModelBundle, evaluate, train
from app.features.recommendations.service import rank
from app.features.recommendations.store import BOOTSTRAP_PATH
from app.features.recommendations.topics import TOPIC_GROUPS

SEED = 42
plt.rcParams["font.sans-serif"] = ["Segoe UI", "DejaVu Sans", "Arial"]
plt.rcParams["axes.unicode_minus"] = False
plt.rcParams["figure.dpi"] = 110
print("Đã nạp thư viện và mã nguồn module gợi ý bài của ai-service.")
```

**Kết quả khi chạy:**
```text
Đã nạp thư viện và mã nguồn module gợi ý bài của ai-service.
```

### Giải thích chi tiết từng câu lệnh:
* **`import glob, json, os, re, sys`**:
  Thư viện có sẵn của Python: quét tệp trong thư mục, đọc ghi JSON, xử lý đường dẫn, biểu thức chính quy và chỉnh `sys.path`.
* **`from collections import Counter`**:
  Đếm số lần xuất hiện của từng nhãn topic gốc (dùng ở Block 8).
* **`import matplotlib.pyplot as plt, numpy as np, pandas as pd`**:
  Vẽ biểu đồ, tính toán mảng số và quản lý dữ liệu dạng bảng.
* **`from sklearn.ensemble import RandomForestClassifier`**:
  Chỉ dùng làm mô hình đối chứng. Mô hình chính là GBDT nằm trong `model.py` của ai-service.
* **`from sklearn.metrics import confusion_matrix, roc_curve`** và **`train_test_split`**:
  Vẽ ma trận nhầm lẫn, đường cong ROC và chia tập train/test.
* **`AI_SERVICE_DIR = os.path.abspath(".."); sys.path.insert(0, AI_SERVICE_DIR)`**:
  Notebook nằm trong `ai-service/problems-recommendation`, nên thư mục cha chính là `ai-service`. Thêm thư mục này vào đầu `sys.path` để Python tìm thấy package `app`.
* **`from app.features.recommendations import ...`**:
  Nạp các thành phần dùng chung với ai-service:
  * `bootstrap`: sinh học viên giả lập và gán nhãn bằng luật sư phạm.
  * `make_problem`, `topic_counts` (catalog.py): tạo đối tượng bài tập và đếm số bài theo nhóm chủ đề.
  * `FEATURES`, `smooth` (features.py): danh sách 18 đặc trưng và hàm làm trơn Bayes.
  * `GBDT_PARAMS`, `ModelBundle`, `evaluate`, `train` (model.py): tham số, đóng gói, đánh giá và huấn luyện mô hình.
  * `rank` (service.py): hàm xếp hạng mà API `/recommendations` dùng.
  * `BOOTSTRAP_PATH` (store.py): đường dẫn tệp mô hình khởi tạo `assets/gbdt_bootstrap.joblib`.
  * `TOPIC_GROUPS` (topics.py): bảng gộp 51 nhãn topic thành 14 nhóm.
* **`SEED = 42`**:
  Hạt giống ngẫu nhiên cố định, mỗi lần chạy lại đều ra cùng số liệu.
* **`plt.rcParams[...]`**:
  Chọn phông chữ có dấu tiếng Việt, tránh lỗi dấu trừ trên trục và đặt độ phân giải hình 110 dpi. Bản cũ để phần này ở một block riêng.

> **Ý nghĩa thực tế**: Mở hộp đồ nghề. Khác bản cũ ở chỗ đồ nghề chính (đặc trưng, sinh dữ liệu, huấn luyện, xếp hạng) không viết lại trong notebook mà lấy thẳng từ ai-service.

---

## BLOCK 2: Hàm đọc và bóc tách từng tệp bài tập Markdown
**Mục đích**: Đọc một tệp bài tập Markdown, lấy siêu dữ liệu (tiêu đề, slug, độ khó, topic), câu lệnh SQL giải chuẩn, lệnh tạo bảng và số testcase. Block này giữ nguyên từ bản cũ.

```python
def parse_problem_markdown_blocks(raw_content):
    text = raw_content.replace("\r\n", "\n")
    fm_match = re.search(r"^---\s*\n(.*?)\n---", text, re.DOTALL)
    frontmatter = fm_match.group(1) if fm_match else ""

    title_m = re.search(r'title:\s*["\']?(.*?)["\']?\s*$', frontmatter, re.MULTILINE)
    slug_m = re.search(r'slug:\s*["\']?(.*?)["\']?\s*$', frontmatter, re.MULTILINE)
    diff_m = re.search(r'difficulty:\s*["\']?(\w+)["\']?', frontmatter)
    time_m = re.search(r'timeLimit:\s*(\d+)', frontmatter)

    topics = []
    inline_topics = re.search(r"topics:\s*\[(.*?)\]", frontmatter, re.DOTALL)
    if inline_topics:
        topics = [t.strip().strip("\"'").upper() for t in inline_topics.group(1).split(",") if t.strip().strip("\"'")]
    if not topics:
        topics = ["BASIC"]

    sol_m = re.search(r"```sql:solution:mysql\s*\n(.*?)```", text, re.DOTALL | re.IGNORECASE)
    schema_m = re.search(r"```sql:schema:mysql\s*\n(.*?)```", text, re.DOTALL | re.IGNORECASE)

    sample_tests = re.findall(r"```testcase:[^:\n]+:sample:mysql", text, re.IGNORECASE)
    hidden_tests = re.findall(r"```testcase:[^:\n]+:hidden:mysql", text, re.IGNORECASE)

    return {
        "title": title_m.group(1).strip() if title_m else "Bài tập SQL",
        "slug": slug_m.group(1).strip() if slug_m else "bai-tap-sql",
        "difficulty": diff_m.group(1).strip().upper() if diff_m else "EASY",
        "time_limit": int(time_m.group(1)) if time_m else 1000,
        "topics": topics,
        "sql_solution": sol_m.group(1).strip() if sol_m else "",
        "sql_schema": schema_m.group(1).strip() if schema_m else "",
        "sample_count": len(sample_tests),
        "hidden_count": len(hidden_tests)
    }
```

### Giải thích chi tiết từng câu lệnh:
* **`def parse_problem_markdown_blocks(raw_content):`**:
  Định nghĩa một hàm nhận vào toàn bộ chuỗi văn bản thô của một tệp Markdown.
* **`text = raw_content.replace('\r\n', '\n')`**:
  Đồng bộ hóa ký tự xuống dòng trên Windows thành chuẩn Linux để biểu thức tìm kiếm hoạt động chính xác.
* **`fm_match = re.search(r'^---\s*\n(.*?)\n---', text, re.DOTALL)`**:
  Tìm phần mở đầu nằm giữa 2 hàng gạch ngang (---), nơi chứa thông tin siêu dữ liệu của bài.
* **`title_m, slug_m, diff_m, time_m = ...`**:
  Lần lượt dùng regex tìm tiêu đề bài (title), đường dẫn ngắn (slug), độ khó (difficulty) và thời gian giới hạn (timeLimit).
* **`inline_topics = re.search(r'topics:\s*\[(.*?)\]', frontmatter)`**:
  Lấy danh sách các chủ đề nằm trong ngoặc vuông, ví dụ: ['JOIN', 'BASIC']. Nếu không có thì gán mặc định là ['BASIC'].
* **`sol_m = re.search(r'```sql:solution:mysql\s*\n(.*?)```', text, ...)`**:
  Tìm đúng khối mã nằm giữa cặp dấu ba nháy ngược ```sql:solution:mysql để lấy câu lệnh SQL giải chuẩn của tác giả.
* **`schema_m = re.search(r'```sql:schema:mysql\s*\n(.*?)```', text, ...)`**:
  Lấy khối mã lệnh tạo bảng (CREATE TABLE).
* **`sample_tests, hidden_tests = ...`**:
  Đếm số lượng testcase công khai (sample) và testcase ẩn (hidden) có trong tệp bài tập.
* **`return { ... }`**:
  Trả về một từ điển (dictionary) chứa tất cả các thông tin sạch sẽ đã được trích xuất.

> **Ý nghĩa thực tế**: Biến một bài tập dạng file chữ thành một gói dữ liệu gọn gàng gồm tiêu đề, độ khó, câu lệnh giải, cấu trúc bảng và số testcase.

---

## BLOCK 3: Hàm đo độ phức tạp của câu lệnh SQL giải chuẩn
**Mục đích**: Phân tích câu lệnh SQL giải chuẩn để tính điểm độ phức tạp (1.0 đến 10.0) và tỷ lệ trượt kỳ vọng ban đầu. Block này giữ nguyên từ bản cũ.

```python
DIFFICULTY_MAP = {"EASY": 1, "MEDIUM": 2, "HARD": 3}

def compute_solution_structural_features(parsed_info):
    sql_upper = parsed_info["sql_solution"].upper()
    schema_upper = parsed_info["sql_schema"].upper()
    diff_level = DIFFICULTY_MAP.get(parsed_info["difficulty"], 1)

    table_count = max(1, len(re.findall(r"\bCREATE\s+TABLE\b", schema_upper)))
    join_count = len(re.findall(r"\bJOIN\b", sql_upper))
    select_count = len(re.findall(r"\bSELECT\b", sql_upper))
    subquery_count = max(0, select_count - 1)
    cte_count = len(re.findall(r"\bWITH\b", sql_upper)) + len(re.findall(r"\bRECURSIVE\b", sql_upper))
    window_count = len(re.findall(r"\b(OVER|ROW_NUMBER|RANK|DENSE_RANK|LEAD|LAG|NTILE)\b", sql_upper))
    agg_count = len(re.findall(r"\b(GROUP\s+BY|HAVING)\b", sql_upper))
    logic_count = len(re.findall(r"\b(CASE|WHEN|IFNULL|COALESCE|NULLIF|DISTINCT|UNION|EXISTS)\b", sql_upper))

    raw_complexity = (
        1.0
        + 1.15 * join_count
        + 1.45 * subquery_count
        + 1.65 * cte_count
        + 1.75 * window_count
        + 0.75 * agg_count
        + 0.55 * logic_count
        + 0.35 * max(0, table_count - 1)
    )
    query_complexity_score = round(float(np.clip(raw_complexity, 1.0, 10.0)), 2)

    total_tests = max(1, parsed_info["sample_count"] + parsed_info["hidden_count"])
    hidden_test_ratio = round(parsed_info["hidden_count"] / total_tests, 3)

    trap_signals = len(re.findall(r"\b(IFNULL|COALESCE|IS\s+NULL|IS\s+NOT\s+NULL|LEFT\s+JOIN|HAVING|DISTINCT|ROUND|DATEDIFF)\b", sql_upper))
    edge_trap_score = round(float(np.clip(trap_signals / 5.0, 0.0, 1.0)), 2)

    prior_fail = 0.16 + 0.055 * query_complexity_score + 0.06 * diff_level + 0.10 * edge_trap_score + 0.06 * hidden_test_ratio
    expected_fail_rate = round(float(np.clip(prior_fail, 0.12, 0.88)), 3)

    return {
        "problem_table_count": table_count,
        "problem_join_subquery_count": join_count + subquery_count,
        "problem_query_complexity_score": query_complexity_score,
        "problem_hidden_test_ratio": hidden_test_ratio,
        "problem_edge_trap_score": edge_trap_score,
        "problem_expected_fail_rate": expected_fail_rate
    }
```

### Giải thích chi tiết từng câu lệnh:
* **`DIFFICULTY_MAP = {'EASY': 1, 'MEDIUM': 2, 'HARD': 3}`**:
  Quy đổi chữ Dễ, Trung bình, Khó thành số nguyên 1, 2, 3 để máy tính làm toán.
* **`def compute_solution_structural_features(parsed_info):`**:
  Định nghĩa hàm nhận vào thông tin đã bóc tách từ Block 2.
* **`sql_upper = parsed_info['sql_solution'].upper()`**:
  Chuyển toàn bộ câu lệnh giải sang chữ hoa để tìm từ khóa không phân biệt hoa thường.
* **`table_count = max(1, len(re.findall(r'\bCREATE\s+TABLE\b', schema_upper)))`**:
  Đếm xem bài này có bao nhiêu bảng được tạo trong cơ sở dữ liệu.
* **`join_count, select_count, cte_count, window_count, agg_count, logic_count = ...`**:
  Đếm số lượng từng loại kỹ thuật: bao nhiêu phép JOIN, bao nhiêu SELECT, bao nhiêu WITH/RECURSIVE, bao nhiêu hàm cửa sổ OVER/RANK, bao nhiêu GROUP BY/HAVING, bao nhiêu CASE/WHEN/COALESCE.
* **`raw_complexity = 1.0 + 1.15*join + 1.45*subquery + 1.65*cte + 1.75*window + 0.75*agg + 0.55*logic + 0.35*(table-1)`**:
  Công thức tính điểm độ phức tạp dựa trên tải nhận thức (đã giải thích chi tiết ở Phần 1).
* **`query_complexity_score = round(float(np.clip(raw_complexity, 1.0, 10.0)), 2)`**:
  Dùng np.clip để kẹp điểm số luôn nằm trong đoạn [1.0, 10.0], không thể nhỏ hơn 1.0 và không vượt quá 10.0.
* **`total_tests = max(1, sample_count + hidden_count); hidden_test_ratio = ...`**:
  Tính tỷ lệ phần trăm các bộ kiểm thử ẩn so với tổng số testcase.
* **`trap_signals = len(re.findall(r'\b(IFNULL|COALESCE|IS NULL|LEFT JOIN|DISTINCT|ROUND)...', sql_upper))`**:
  Đếm các từ khóa hay gài bẫy giá trị rỗng hoặc trùng lặp dòng.
* **`prior_fail = 0.16 + 0.055*query_complexity_score + 0.06*diff_level + 0.10*edge_trap_score + 0.06*hidden_test_ratio`**:
  Công thức dự đoán trước tỷ lệ trượt kỳ vọng: bài càng nhiều bẫy, câu lệnh càng phức tạp và càng nhiều test ẩn thì xác suất trượt càng cao.
* **`expected_fail_rate = round(float(np.clip(prior_fail, 0.12, 0.88)), 3)`**:
  Kẹp tỷ lệ trượt nằm trong khoảng an toàn 12% đến 88%.
* **`return { ... }`**:
  Trả về gói 6 đặc trưng kỹ thuật thực tế của bài tập.

> **Ý nghĩa thực tế**: Đóng vai trò chuyên gia soi câu lệnh: đếm số Join, Subquery, Window function để chấm bài này phức tạp bao nhiêu điểm trên thang 10.

---

## BLOCK 4: Quét 323 bài tập và lưu vào tệp JSON
**Mục đích**: Chạy Block 2 và Block 3 cho toàn bộ tệp bài tập và lưu thành một tệp danh mục duy nhất.

```python
PROBLEMS_DIR = os.path.join(AI_SERVICE_DIR, "..", "data", "problems")
EXTRACTED_JSON_PATH = "extracted_problems_vn.json"

md_files = sorted(glob.glob(os.path.join(PROBLEMS_DIR, "*.md")))
catalog = []

for idx, file_path in enumerate(md_files, start=1):
    with open(file_path, "r", encoding="utf-8") as f:
        raw_text = f.read()
    base_info = parse_problem_markdown_blocks(raw_text)
    struct_feats = compute_solution_structural_features(base_info)
    problem_record = {
        "problem_id": idx,
        "file_name": os.path.basename(file_path),
        "title": base_info["title"],
        "slug": base_info["slug"],
        "difficulty": base_info["difficulty"],
        "difficulty_level": DIFFICULTY_MAP.get(base_info["difficulty"], 1),
        "time_limit": base_info["time_limit"],
        "topics": base_info["topics"],
        **struct_feats
    }
    catalog.append(problem_record)

with open(EXTRACTED_JSON_PATH, "w", encoding="utf-8") as f:
    json.dump(catalog, f, ensure_ascii=False, indent=2)

print(f"Đã trích xuất thành công {len(catalog)} tệp bài tập thực tế.")
print(f"Đã cập nhật tệp danh mục tại: {EXTRACTED_JSON_PATH}")
```

**Kết quả khi chạy:**
```text
Đã trích xuất thành công 323 tệp bài tập thực tế.
Đã cập nhật tệp danh mục tại: extracted_problems_vn.json
```

### Giải thích chi tiết từng câu lệnh:
* **`PROBLEMS_DIR = os.path.join(AI_SERVICE_DIR, "..", "data", "problems")`**:
  Thư mục bài tập `data/problems` ở gốc repo. Bản cũ trỏ tới đường dẫn tuyệt đối trên máy (`d:\PROJECT\...\.vscode\generated_problems_vn`), nay dùng đường dẫn tương đối nên chạy được trên máy khác.
* **`EXTRACTED_JSON_PATH = "extracted_problems_vn.json"`**:
  Tệp JSON đầu ra, nằm ngay cạnh notebook.
* **`md_files = sorted(glob.glob(...))`**:
  Lấy mọi tệp `.md` và sắp theo tên, để `problem_id` (1, 2, 3, ...) ổn định giữa các lần chạy.
* **`for idx, file_path in enumerate(md_files, start=1):`**:
  Với từng tệp: đọc nội dung, gọi `parse_problem_markdown_blocks` và `compute_solution_structural_features`, gộp thành một bản ghi.
* **`json.dump(catalog, f, ensure_ascii=False, indent=2)`**:
  Lưu danh mục, giữ nguyên chữ tiếng Việt.

**Lưu ý**: `problem_id` ở đây chỉ là số thứ tự trong notebook. Khi chạy thật, ai-service lấy bài từ backend (id thật trong MySQL) và ghép độ phức tạp, tỷ lệ trượt kỳ vọng theo **slug** từ tệp `app/features/recommendations/assets/problems_meta.json` (do `train_bootstrap.py` sinh ra). Bài mới chưa có trong tệp này dùng giá trị trung bình theo độ khó: phức tạp 2.99 / 6.61 / 9.0 và tỷ lệ trượt 0.45 / 0.71 / 0.85 cho EASY / MEDIUM / HARD (đúng bảng thống kê ở Block 5).

> **Ý nghĩa thực tế**: Chấm điểm toàn bộ kho bài một lần và cất vào sổ cái JSON để dùng dần.

---

## BLOCK 5: Bảng thống kê đặc trưng theo độ khó
**Mục đích**: Kiểm tra kết quả trích xuất có hợp lý không bằng cách tính trung bình theo từng cấp độ khó.

```python
catalog_df = pd.DataFrame(catalog)
topic_problem_counts = {}
for p in catalog:
    for t in p["topics"]:
        topic_problem_counts[t] = topic_problem_counts.get(t, 0) + 1

summary_cols = [
    "problem_table_count",
    "problem_join_subquery_count",
    "problem_query_complexity_score",
    "problem_hidden_test_ratio",
    "problem_edge_trap_score",
    "problem_expected_fail_rate"
]
print("Thống kê trung bình các đặc trưng trích xuất theo cấp độ khó:")
print(catalog_df.groupby("difficulty")[summary_cols].mean().round(2).to_string())
```

**Kết quả khi chạy:**
```text
Thống kê trung bình các đặc trưng trích xuất theo cấp độ khó:
            problem_table_count  problem_join_subquery_count  problem_query_complexity_score  problem_hidden_test_ratio  problem_edge_trap_score  problem_expected_fail_rate
difficulty                                                                                                                                                                  
EASY                       1.37                         0.61                            2.99                       0.90                     0.16                        0.45
HARD                       1.48                         3.39                            9.00                       0.91                     0.33                        0.85
MEDIUM                     1.46                         1.86                            6.61                       0.91                     0.19                        0.71
```

### Giải thích chi tiết từng câu lệnh:
* **`catalog_df = pd.DataFrame(catalog)`**:
  Chuyển danh mục bài thành bảng Pandas.
* **`topic_problem_counts`**:
  Đếm số bài của từng nhãn topic gốc, dùng để vẽ biểu đồ ở Block 6.
* **`summary_cols = [...]`**:
  Sáu cột đặc trưng cấu trúc cần xem.
* **`catalog_df.groupby("difficulty")[summary_cols].mean().round(2)`**:
  Gom theo EASY / MEDIUM / HARD rồi lấy trung bình.

Kết quả cho thấy dữ liệu phân hóa đúng chiều: điểm phức tạp tăng 2.99 → 6.61 → 9.00 và tỷ lệ trượt kỳ vọng tăng 0.45 → 0.71 → 0.85 từ dễ đến khó.

> **Ý nghĩa thực tế**: Bảng nghiệm thu: bài khó phải phức tạp hơn và dễ trượt hơn bài dễ.

---

## BLOCK 6: Vẽ 3 biểu đồ trực quan hóa kho bài tập
**Mục đích**: Vẽ cơ cấu độ khó, các topic phổ biến nhất và phân phối điểm phức tạp. Block này giữ nguyên từ bản cũ.

```python
fig, axes = plt.subplots(1, 3, figsize=(15, 4.5))

diff_counts = catalog_df["difficulty"].value_counts()
axes[0].pie(
    diff_counts,
    labels=diff_counts.index,
    autopct="%1.1f%%",
    startangle=135,
    colors=["#10b981", "#f59e0b", "#ef4444"],
    explode=[0.04] * len(diff_counts)
)
axes[0].set_title(f"Cơ cấu độ khó của {len(catalog_df)} bài tập", fontsize=11, fontweight="bold")

top_topics = pd.Series(topic_problem_counts).sort_values(ascending=True).tail(8)
axes[1].barh(top_topics.index, top_topics.values, color="#3b82f6", edgecolor="#1d4ed8")
axes[1].set_title("8 chủ đề phổ biến nhất trong kho bài tập", fontsize=11, fontweight="bold")
axes[1].set_xlabel("Số lượng bài tập")

axes[2].hist(catalog_df["problem_query_complexity_score"], bins=12, color="#8b5cf6", edgecolor="black", alpha=0.85)
axes[2].set_title("Phân phối điểm độ phức tạp câu lệnh SQL", fontsize=11, fontweight="bold")
axes[2].set_xlabel("Điểm độ phức tạp trích xuất từ lời giải")
axes[2].set_ylabel("Số lượng bài tập")

plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`fig, axes = plt.subplots(1, 3, figsize=(15, 4.5))`**:
  Tạo khung vẽ chia thành 3 ô đồ thị nằm ngang cạnh nhau.
* **`axes[0].pie(diff_counts, ...)`**:
  Ô số 1: Vẽ biểu đồ hình tròn (Pie chart) cơ cấu độ khó (Dễ: 35%, Trung bình: 44.6%, Khó: 20.4%).
* **`axes[1].barh(top_topics.index, top_topics.values, ...)`**:
  Ô số 2: Vẽ biểu đồ thanh ngang (Horizontal bar) Top 8 chủ đề xuất hiện nhiều nhất trong kho.
* **`axes[2].hist(catalog_df['problem_query_complexity_score'], bins=12, ...)`**:
  Ô số 3: Vẽ biểu đồ cột phân phối (Histogram) tần suất điểm độ phức tạp câu lệnh trải dài từ 1 đến 10.
* **`plt.tight_layout(); plt.show()`**:
  Tự động căn chỉnh khoảng cách và xuất hình ảnh ra màn hình.

> **Ý nghĩa thực tế**: Ba bức tranh tổng quan về kho bài để đưa vào báo cáo.

---

## BLOCK 7: Danh sách 18 đặc trưng
**Mục đích**: In bảng 18 đặc trưng theo đúng thứ tự mô hình nhận, kèm nhóm sư phạm của từng đặc trưng.

```python
GROUP_OF = {
    "student_topic_fail_rate": "Chủ đề", "student_topic_coverage_ratio": "Chủ đề",
    "weak_topic_overlap_ratio": "Chủ đề", "days_since_last_practice_topic": "Chủ đề",
    "prerequisites_met": "Chủ đề", "is_in_progress": "Bài đang làm",
    "problem_failed_submit_count": "Bài đang làm", "problem_best_pass_ratio": "Bài đang làm",
    "problem_run_to_submit_ratio": "Bài đang làm", "hours_since_last_attempt_problem": "Bài đang làm",
    "student_skill_score": "Năng lực", "student_recent_form_rate": "Năng lực",
    "student_topic_syntax_error_rate": "Năng lực", "student_topic_timeout_rate": "Năng lực",
    "problem_difficulty_level": "Bài tập", "difficulty_gap": "Bài tập",
    "problem_query_complexity_score": "Bài tập", "problem_expected_fail_rate": "Bài tập",
}
pd.DataFrame({"Đặc trưng": FEATURES, "Nhóm": [GROUP_OF[f] for f in FEATURES]}, index=range(1, 19))
```

**Kết quả khi chạy:**
```text
Đặc trưng          Nhóm
1            student_topic_fail_rate        Chủ đề
2       student_topic_coverage_ratio        Chủ đề
3           weak_topic_overlap_ratio        Chủ đề
4     days_since_last_practice_topic        Chủ đề
5                  prerequisites_met        Chủ đề
6                     is_in_progress  Bài đang làm
7        problem_failed_submit_count  Bài đang làm
8            problem_best_pass_ratio  Bài đang làm
9        problem_run_to_submit_ratio  Bài đang làm
10  hours_since_last_attempt_problem  Bài đang làm
11               student_skill_score      Năng lực
12          student_recent_form_rate      Năng lực
13   student_topic_syntax_error_rate      Năng lực
14        student_topic_timeout_rate      Năng lực
15          problem_difficulty_level       Bài tập
16                    difficulty_gap       Bài tập
17    problem_query_complexity_score       Bài tập
18        problem_expected_fail_rate       Bài tập
```

### Giải thích chi tiết từng câu lệnh:
* **`GROUP_OF = {...}`**:
  Từ điển chỉ dùng để hiển thị, cho biết mỗi đặc trưng thuộc nhóm nào: Chủ đề, Bài đang làm, Năng lực, Bài tập.
* **`pd.DataFrame({"Đặc trưng": FEATURES, ...}, index=range(1, 19))`**:
  `FEATURES` lấy từ `features.py` chứ không khai báo lại trong notebook. Thứ tự trong tuple này chính là thứ tự cột khi train và khi gợi ý; tệp mô hình lưu kèm danh sách này và ai-service từ chối nạp tệp có danh sách khác.

Ý nghĩa và cách tính từng đặc trưng xem PHẦN 2.

> **Ý nghĩa thực tế**: Một danh sách duy nhất cho cả notebook, train đêm và API gợi ý, nên không thể lệch nhau.

---

## BLOCK 8: Gộp topic trùng nghĩa
**Mục đích**: Tạo danh sách bài cho mô hình và gộp 51 nhãn topic gốc thành 14 nhóm.

```python
problems = [
    make_problem(id=p["problem_id"], slug=p["slug"], title=p["title"], difficulty=p["difficulty"],
                 topics=p["topics"], meta={"complexity": p["problem_query_complexity_score"],
                                           "expected_fail_rate": p["problem_expected_fail_rate"]})
    for p in catalog
]
counts = topic_counts(problems)
raw_topics = Counter(t for p in catalog for t in p["topics"])
print(f"{len(raw_topics)} nhãn topic gốc -> {len(counts)} nhóm")
pd.DataFrame(
    [(g, counts.get(g, 0), ", ".join(t for t in raws if t in raw_topics)) for g, raws in TOPIC_GROUPS.items()],
    columns=["Nhóm", "Số bài", "Nhãn gốc"],
).sort_values("Số bài", ascending=False).reset_index(drop=True)
```

**Kết quả khi chạy:**
```text
51 nhãn topic gốc -> 14 nhóm
               Nhóm  Số bài                                           Nhãn gốc
0       AGGREGATION     196                      AGGREGATION, GROUP BY, HAVING
1              JOIN     143             JOIN, LEFT JOIN, SELF JOIN, CROSS JOIN
2   WINDOW FUNCTION     101  WINDOW FUNCTION, RANK, RANKING, DENSE RANK, LE...
3       CONDITIONAL      51  CASE WHEN, CONDITIONAL, CONDITIONAL LOGIC, CON...
4             BASIC      45  BASIC, ORDER BY, MATH, ROUND, BITWISE, COALESC...
5          SUBQUERY      37                                           SUBQUERY
6         DATE TIME      36                           DATE TIME, DATE FUNCTION
7         FILTERING      29       FILTERING, FILTER, WHERE, WHERE CLAUSE, LIKE
8            STRING      23  STRING, STRING FUNCTION, STRING MANIPULATION, ...
9     SET OPERATION      19                                   UNION, UNION ALL
10              CTE      17                                                CTE
11    RECURSIVE CTE      16                           RECURSIVE, RECURSIVE CTE
12            PIVOT       5                                     PIVOT, UNPIVOT
13       PROCEDURAL       5  STORED PROCEDURE, DYNAMIC SQL, FUNCTION, DELET...
```

### Giải thích chi tiết từng câu lệnh:
* **`problems = [make_problem(...) for p in catalog]`**:
  Chuyển từng bản ghi JSON thành đối tượng `ProblemMeta` của ai-service: quy đổi độ khó ra cấp 1/2/3, gắn độ phức tạp, tỷ lệ trượt kỳ vọng và tính sẵn các nhóm chủ đề của bài (`groups`).
* **`counts = topic_counts(problems)`**:
  Đếm số bài trong mỗi nhóm, dùng làm mẫu số cho đặc trưng bao phủ chủ đề.
* **`raw_topics = Counter(...)`**:
  Đếm nhãn topic gốc để so với số nhóm sau khi gộp.
* **`pd.DataFrame([(g, counts.get(g, 0), ...) for g, raws in TOPIC_GROUPS.items()])`**:
  In bảng từng nhóm, số bài và các nhãn gốc được gộp vào.

**Vì sao phải gộp**: kho có 51 nhãn, nhiều nhãn cùng nghĩa (ví dụ GROUP BY, HAVING, AGGREGATION) và 30 nhãn có từ 5 bài trở xuống. Tính tỷ lệ sai hay độ bao phủ trên nhãn chỉ có 2–3 bài thì số liệu dao động mạnh và gần như vô nghĩa. Sau khi gộp còn 14 nhóm, nhóm nhỏ nhất có 5 bài. Topic mới do quản trị viên tạo mà chưa có trong bảng gộp sẽ được giữ nguyên làm nhóm riêng.

> **Ý nghĩa thực tế**: Gom các nhãn cùng nghĩa về một nhóm để thống kê theo chủ đề đủ dày, đủ tin cậy.

---

## BLOCK 9: Làm trơn Bayes cho mẫu nhỏ
**Mục đích**: Minh họa hàm `smooth` dùng khi tính các tỷ lệ theo chủ đề.

```python
print("Sai 1/1 lần, nền 0,35  ->", round(smooth(1, 1, 0.35), 3))
print("Chưa làm 0/0 lần, nền 0,35 ->", round(smooth(0, 0, 0.35), 3))
print("Sai 12/20 lần, nền 0,35 ->", round(smooth(12, 20, 0.35), 3))
```

**Kết quả khi chạy:**
```text
Sai 1/1 lần, nền 0,35  -> 0.458
Chưa làm 0/0 lần, nền 0,35 -> 0.35
Sai 12/20 lần, nền 0,35 -> 0.55
```

### Giải thích chi tiết từng câu lệnh:
* **`smooth(count, total, prior, m=5)`** = `(count + 5 × prior) / (total + 5)`:
  Cộng thêm 5 lần nộp "ảo" có tỷ lệ bằng `prior` vào số liệu thật.
* **Sai 1/1 lần, nền 0,35 → 0.458**:
  Tỷ lệ thô là 100%, nhưng mới có 1 lần nên kết quả chỉ nhích từ 0.35 lên 0.458.
* **Chưa làm 0/0 lần → 0.35**:
  Chưa có dữ liệu thì dùng đúng tỷ lệ nền.
* **Sai 12/20 lần → 0.55**:
  Có nhiều dữ liệu thì kết quả tiến gần tỷ lệ thật (0.60).

Trong ai-service, `prior` của tỷ lệ sai theo chủ đề là tỷ lệ sai chung của chính học viên đó (bản thân tỷ lệ chung cũng được làm trơn về 0.45). Tỷ lệ lỗi cú pháp dùng nền 0.10, tỷ lệ quá thời gian dùng nền 0.05.

> **Ý nghĩa thực tế**: Không để một lần sai đầu tiên biến chủ đề thành "rất yếu".

---

## BLOCK 10: Sinh dữ liệu khởi tạo
**Mục đích**: Sinh 1.000 học viên giả lập, mỗi người 100 cặp (học viên, bài), gán nhãn bằng luật sư phạm.

```python
X, y, personas = bootstrap.build_bootstrap_dataset(problems, counts, students=1000, samples_per_student=100, seed=SEED)
df = pd.DataFrame(X, columns=FEATURES)
df["recommended"] = y
df["persona"] = personas
print(f"Tổng số mẫu: {len(df):,} | Nhãn 1 (nên gợi ý): {y.mean() * 100:.2f}%")
df.groupby("persona")["recommended"].agg(["count", "mean"]).rename(columns={"count": "Số mẫu", "mean": "Tỉ lệ nhãn 1"}).round(3)
```

**Kết quả khi chạy:**
```text
Tổng số mẫu: 100,000 | Nhãn 1 (nên gợi ý): 31.19%
                    Số mẫu  Tỉ lệ nhãn 1
persona                                 
advanced             17600         0.058
fluctuating          14700         0.363
newbie               30100         0.347
returning             9200         0.450
stuck_intermediate   28400         0.361
```

### Giải thích chi tiết từng câu lệnh:
* **`bootstrap.build_bootstrap_dataset(problems, counts, students=1000, samples_per_student=100, seed=SEED)`**:
  Với mỗi học viên giả lập:
  1. Chọn persona theo tỷ lệ: mới học 30%, trung bình bị kẹt 30%, dao động 15%, giỏi 15%, quay lại sau thời gian nghỉ 10%. Mỗi persona có tỷ lệ sai nền, phong độ, các chủ đề yếu, mức hay lỗi cú pháp và **tỷ trọng bài EASY/MEDIUM/HARD đã giải** riêng (ví dụ người mới gần như chỉ giải bài EASY, người giỏi giải nhiều bài HARD).
  2. Năng lực **không gán thẳng** mà tính lại từ chính các bài học viên giả đã giải, bằng đúng hàm `skill_score` dùng cho học viên thật. Nhờ vậy thang năng lực lúc train và lúc chạy thật giống nhau (trung bình: mới học 1.12, bị kẹt 1.68, quay lại 1.76, dao động 1.92, giỏi 2.48).
  3. Sinh lịch sử ở dạng **số đếm** giống hệt hồ sơ dựng từ submission thật: bài đã AC, bài đang làm dở (số lần sai, tỷ lệ test qua cao nhất, số lần chạy thử, giờ thử gần nhất), số lần nộp, sai, lỗi cú pháp, quá thời gian và ngày luyện gần nhất của từng nhóm chủ đề.
  4. Lấy **toàn bộ** bài đang làm dở cộng thêm bài ngẫu nhiên chưa AC cho đủ 100 mẫu. Bản cũ chọn ngẫu nhiên nên bài đang dở chỉ chiếm khoảng 2% mẫu; bản mới khoảng 5.9%.
  5. Tính 18 đặc trưng bằng `feature_row`, rồi gán nhãn bằng `pedagogical_label` cộng nhiễu ngẫu nhiên (độ lệch chuẩn 0.20) để mô hình không học thuộc một ngưỡng cứng.
* **`df.groupby("persona")["recommended"].agg(["count", "mean"])`**:
  Kiểm tra tỷ lệ nhãn 1 theo persona. Học viên giỏi chỉ khoảng 6% vì phần lớn bài chưa làm đều quá dễ so với họ.

**Luật sư phạm (`pedagogical_label`)** gồm hai bước:
* **4 bẫy loại trừ** (gặp là nhãn 0):
  1. Thiếu nền tảng: `prerequisites_met = 0`, hoặc bài HARD mà năng lực dưới 1.60, hoặc độ phức tạp từ 5.5 mà năng lực dưới 1.45.
  2. Bài đang làm dở đã nộp sai từ 5 lần mà tỷ lệ test qua cao nhất dưới 28% (đang bế tắc).
  3. Phong độ dưới 0.35 mà bài khó hơn năng lực (`difficulty_gap > 0.15`).
  4. Tỷ lệ lỗi cú pháp trên 0.40 mà độ phức tạp từ 4.2.
* **Điểm tiện ích**: cộng 6 thành phần, từ 4.20 trở lên là nhãn 1:
  * Chủ đề: ưu tiên chủ đề yếu, sai nhiều, còn ít bài đã làm.
  * Ôn cách quãng: cộng 0.85 nếu chủ đề nghỉ 7–28 ngày, trừ 0.25 nếu vừa luyện dưới 4 ngày.
  * Đủ nền tảng: cộng 0.80.
  * Vùng phát triển gần (ZPD): khoảng cách độ khó lý tưởng là `0.10 + 0.65 × (phong độ − 0.5)`, tức phong độ tốt thì đẩy bài khó hơn một chút; càng xa khoảng cách này càng bị trừ.
  * Bài đang làm dở: cộng theo tỷ lệ test đã qua và việc có chạy thử, trừ khi sai quá 2 lần, cộng thêm nếu vừa thử trong 36 giờ.
  * Khớp lỗi: hay lỗi cú pháp thì ưu tiên bài đơn giản, hay quá thời gian thì ưu tiên bài đủ phức tạp để luyện tối ưu, và tỷ lệ trượt kỳ vọng nên gần mức hợp với năng lực.

> **Ý nghĩa thực tế**: Khi hệ thống chưa có dữ liệu thật, "dạy" mô hình bằng kinh nghiệm của giáo viên được viết thành luật.

---

## BLOCK 11: Thống kê mô tả 18 đặc trưng
**Mục đích**: Kiểm tra dải giá trị của từng đặc trưng trong dữ liệu khởi tạo.

```python
df[list(FEATURES)].describe().T[["mean", "std", "min", "max"]].round(3)
```

**Kết quả khi chạy:**
```text
mean     std    min      max
student_topic_fail_rate             0.449   0.222  0.020    0.958
student_topic_coverage_ratio        0.068   0.059  0.000    0.600
weak_topic_overlap_ratio            0.412   0.423  0.000    1.000
days_since_last_practice_topic     10.355   8.710  1.000   50.000
prerequisites_met                   0.521   0.500  0.000    1.000
is_in_progress                      0.060   0.237  0.000    1.000
problem_failed_submit_count         0.271   1.215  0.000    8.000
problem_best_pass_ratio             0.031   0.138  0.000    0.950
problem_run_to_submit_ratio         0.136   0.616  0.000    4.429
hours_since_last_attempt_problem  160.864  29.082  1.000  168.000
student_skill_score                 1.693   0.493  1.000    2.667
student_recent_form_rate            0.554   0.195  0.150    0.960
student_topic_syntax_error_rate     0.219   0.145  0.010    0.613
student_topic_timeout_rate          0.140   0.089  0.003    0.514
problem_difficulty_level            1.872   0.735  1.000    3.000
difficulty_gap                      0.134   0.928 -1.982    2.001
problem_query_complexity_score      5.899   3.255  1.000   10.000
problem_expected_fail_rate          0.654   0.197  0.328    0.880
```

### Giải thích chi tiết từng câu lệnh:
* **`df[list(FEATURES)].describe().T[["mean", "std", "min", "max"]]`**:
  Trung bình, độ lệch chuẩn, nhỏ nhất, lớn nhất của từng đặc trưng.

Một số điểm đáng chú ý trong kết quả:
* `hours_since_last_attempt_problem` trung bình khoảng 161 vì bài chưa thử nhận giá trị mặc định 168 giờ (1 tuần).
* `days_since_last_practice_topic` nhỏ nhất là 1 và lớn nhất 50, đúng khoảng ngày nghỉ của các persona (persona quay lại nghỉ tới 50 ngày).
* `student_skill_score` nằm trong [1, 2.67]: tối đa là 10 bài HARD, `(30 + 2) / 12 = 2.67`.

> **Ý nghĩa thực tế**: Nhìn nhanh để chắc chắn không có đặc trưng nào bị hằng số hoặc vượt khoảng.

---

## BLOCK 12: Chia tập 80/20, huấn luyện GBDT và Random Forest đối chứng
**Mục đích**: Huấn luyện mô hình chính và mô hình đối chứng, so sánh trên tập kiểm thử.

```python
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=SEED, stratify=y)
print(f"Train: {len(y_train):,} mẫu | Test: {len(y_test):,} mẫu")
print("Tham số GBDT:", GBDT_PARAMS)

gbdt = train(X_train, y_train)
rf = RandomForestClassifier(n_estimators=180, max_depth=11, min_samples_split=20, min_samples_leaf=8,
                            class_weight="balanced_subsample", random_state=SEED, n_jobs=-1).fit(X_train, y_train)
compare = pd.DataFrame(
    [{"Mô hình": "Random Forest (đối chứng)", **evaluate(rf, X_test, y_test)},
     {"Mô hình": "HistGradientBoosting", **evaluate(gbdt, X_test, y_test)},
     {"Mô hình": "HistGradientBoosting (trên tập train)", **evaluate(gbdt, X_train, y_train)}]
).set_index("Mô hình").drop(columns=["samples", "positive_rate"])
compare
```

**Kết quả khi chạy:**
```text
Train: 80,000 mẫu | Test: 20,000 mẫu
Tham số GBDT: {'max_iter': 260, 'learning_rate': 0.07, 'max_depth': 6, 'min_samples_leaf': 35, 'l2_regularization': 0.15, 'class_weight': 'balanced', 'random_state': 42}
                                       accuracy      f1     auc  \
Mô hình                                                           
Random Forest (đối chứng)                0.9597  0.9386  0.9960   
HistGradientBoosting                     0.9789  0.9668  0.9987   
HistGradientBoosting (trên tập train)    0.9857  0.9774  0.9995   

                                       average_precision  
Mô hình                                                   
Random Forest (đối chứng)                         0.9911  
HistGradientBoosting                              0.9971  
HistGradientBoosting (trên tập train)             0.9988
```

### Giải thích chi tiết từng câu lệnh:
* **`train_test_split(X, y, test_size=0.20, random_state=SEED, stratify=y)`**:
  Chia 80% học, 20% kiểm thử, giữ nguyên tỷ lệ nhãn 1 ở hai phần.
* **`gbdt = train(X_train, y_train)`**:
  Gọi hàm `train` của ai-service: `HistGradientBoostingClassifier` với `GBDT_PARAMS`:
  * `max_iter=260`: 260 cây nối tiếp, mỗi cây sửa lỗi của các cây trước.
  * `learning_rate=0.07`: mỗi cây chỉ đóng góp một phần nhỏ, học chậm mà chắc.
  * `max_depth=6`, `min_samples_leaf=35`: giới hạn độ sâu và số mẫu tối thiểu mỗi lá để chống học vẹt.
  * `l2_regularization=0.15`: phạt trọng số lớn, cũng để chống học vẹt.
  * `class_weight="balanced"`: cân bằng hai nhãn vì nhãn 1 chỉ khoảng 31%.
* **`rf = RandomForestClassifier(...)`**:
  Random Forest 180 cây với cấu hình như bản cũ, chỉ để đối chứng.
* **`evaluate(model, X, y)`**:
  Trả về accuracy, F1, AUC và average precision.

**Kết quả**: GBDT đạt AUC 0.9987, F1 0.9668 trên tập test, cao hơn Random Forest (AUC 0.9960, F1 0.9386). Điểm trên tập train (AUC 0.9995) chỉ nhỉnh hơn tập test một chút, nên mô hình không học vẹt.

> **Ý nghĩa thực tế**: Chọn GBDT vì tốt hơn Random Forest trên cùng dữ liệu và cùng bộ đặc trưng.

---

## BLOCK 13: Đường cong ROC và ma trận nhầm lẫn
**Mục đích**: Trực quan hóa chất lượng phân loại của GBDT trên tập test.

```python
prob = gbdt.predict_proba(X_test)[:, 1]
fpr, tpr, _ = roc_curve(y_test, prob)
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4.6))
ax1.plot(fpr, tpr, lw=2.5, color="#2563eb", label=f"AUC = {compare.loc['HistGradientBoosting', 'auc']:.4f}")
ax1.plot([0, 1], [0, 1], "--", color="#9ca3af")
ax1.set(title="Đường cong ROC (tập test)", xlabel="Tỉ lệ dương tính giả", ylabel="Tỉ lệ dương tính thật")
ax1.legend(loc="lower right")
cm = confusion_matrix(y_test, prob >= 0.5)
ax2.imshow(cm, cmap="Blues")
for (i, j), v in np.ndenumerate(cm):
    ax2.text(j, i, f"{v:,}", ha="center", va="center", color="white" if v > cm.max() / 2 else "black", fontsize=12)
ax2.set(title="Ma trận nhầm lẫn (ngưỡng 0,5)", xticks=[0, 1], yticks=[0, 1],
        xticklabels=["Dự đoán 0", "Dự đoán 1"], yticklabels=["Thực tế 0", "Thực tế 1"])
plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`prob = gbdt.predict_proba(X_test)[:, 1]`**:
  Xác suất "nên gợi ý" cho từng mẫu test.
* **`roc_curve(y_test, prob)`**:
  Tính tỷ lệ dương tính giả và dương tính thật ở mọi ngưỡng. Đường càng ôm sát góc trên bên trái thì mô hình phân biệt càng tốt; đường chéo nét đứt là đoán ngẫu nhiên.
* **`confusion_matrix(y_test, prob >= 0.5)`**:
  Đếm số mẫu đoán đúng và sai ở ngưỡng 0.5.

**Lưu ý**: khi gợi ý thật, ai-service không dùng ngưỡng 0.5 mà xếp hạng mọi bài và lấy những bài đứng đầu (Block 15). Ma trận nhầm lẫn chỉ để minh họa.

> **Ý nghĩa thực tế**: Hình ảnh hóa con số AUC để đưa vào báo cáo.

---

## BLOCK 14: Ảnh hưởng của từng đặc trưng (permutation importance)
**Mục đích**: Đo mỗi đặc trưng quan trọng đến đâu với mô hình.

```python
from sklearn.inspection import permutation_importance

sample = np.random.default_rng(SEED).choice(len(y_test), size=5000, replace=False)
imp = permutation_importance(gbdt, X_test[sample], y_test[sample], scoring="roc_auc", n_repeats=3, random_state=SEED)
order = np.argsort(imp.importances_mean)
plt.figure(figsize=(9, 6))
plt.barh(np.array(FEATURES)[order], imp.importances_mean[order], color="#3b82f6")
plt.title("Mức giảm AUC khi xáo trộn từng đặc trưng")
plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`sample = ...choice(len(y_test), size=5000, replace=False)`**:
  Lấy ngẫu nhiên 5.000 mẫu test cho nhanh.
* **`permutation_importance(gbdt, ..., scoring="roc_auc", n_repeats=3)`**:
  Lần lượt xáo trộn một cột đặc trưng, đo AUC giảm bao nhiêu, lặp 3 lần lấy trung bình. Đặc trưng làm AUC giảm nhiều là đặc trưng mô hình dựa vào nhiều.
* **`plt.barh(...)`**:
  Vẽ biểu đồ thanh ngang, sắp từ thấp đến cao.

Bản cũ dùng `feature_importances_` của Random Forest (đếm mức giảm độ không thuần khiết khi tách nút). Cách đó thường thổi phồng đặc trưng có nhiều giá trị khác nhau. Permutation importance đo thẳng trên tập test nên đáng tin hơn, và dùng được với GBDT.

> **Ý nghĩa thực tế**: Giải thích được mô hình đang dựa vào điều gì khi ra quyết định.

---

## BLOCK 15: Thử gợi ý cho một học viên giả lập
**Mục đích**: Gọi đúng mô hình và hàm xếp hạng mà API `/recommendations` của ai-service dùng.

```python
import random

bundle = ModelBundle.load(BOOTSTRAP_PATH)
rng, nrng = random.Random(7), np.random.default_rng(7)
kind, profile = bootstrap.generate_student(problems, counts, rng, nrng)
print(f"Persona: {kind} | năng lực {profile.skill} | phong độ {profile.recent_form} | đã AC {len(profile.solved)} bài")
picks = rank(profile, problems, bundle, bootstrap.BOOTSTRAP_NOW, limit=5)
pd.DataFrame(picks)[["title", "difficulty", "topics", "score", "reason"]]
```

**Kết quả khi chạy:**
```text
Persona: stuck_intermediate | năng lực 1.667 | phong độ 0.58 | đã AC 19 bài
                                               title difficulty  \
0                                   Các số liên tiếp     MEDIUM   
1                   Phân tích hoạt động trò chơi III     MEDIUM   
2  Số tài khoản không phát trực tuyến trong năm 2021     MEDIUM   
3                               Lượt xem bài viết II     MEDIUM   
4           Quản lý có ít nhất 5 nhân viên trực tiếp     MEDIUM   

                    topics  score                      reason  
0  [WINDOW FUNCTION, JOIN]     96        Khắc phục chủ đề yếu  
1        [WINDOW FUNCTION]     95        Khắc phục chủ đề yếu  
2        [JOIN, FILTERING]     93  Ôn lại chủ đề lâu chưa làm  
3    [GROUP BY, FILTERING]     92  Ôn lại chủ đề lâu chưa làm  
4         [JOIN, GROUP BY]     92  Ôn lại chủ đề lâu chưa làm
```

### Giải thích chi tiết từng câu lệnh:
* **`bundle = ModelBundle.load(BOOTSTRAP_PATH)`**:
  Nạp mô hình khởi tạo đang đóng gói trong ai-service. ai-service dùng tệp này khi chưa có phiên bản nào được train từ dữ liệu thật.
* **`bootstrap.generate_student(problems, counts, rng, nrng)`**:
  Sinh một học viên giả lập. Ví dụ in ra là persona "trung bình bị kẹt", năng lực 1.667, phong độ 0.58, đã AC 19 bài.
* **`rank(profile, problems, bundle, bootstrap.BOOTSTRAP_NOW, limit=5)`**:
  Hàm xếp hạng của ai-service:
  1. Bỏ các bài học viên đã AC.
  2. Tính 18 đặc trưng cho mọi bài còn lại.
  3. Xếp theo **log-odds** (giá trị thô của mô hình trước khi đổi ra xác suất). Bản cũ xếp theo xác suất, nhưng nhiều bài cùng đạt xác suất gần 100% nên không phân biệt được bài nào hơn; log-odds không bị chặn trên nên vẫn tách được.
  4. Mỗi nhóm chủ đề (theo nhóm đầu tiên của bài) lấy tối đa 2 bài để danh sách đa dạng.
  5. Gắn lý do sư phạm (`reasons.py`) theo thứ tự ưu tiên: hoàn thành bài đang làm dở, khắc phục chủ đề yếu, củng cố kỹ năng nền, ôn lại chủ đề lâu chưa làm, thử thách nâng trình độ, phù hợp với năng lực hiện tại.
* **Cột `score`**:
  Score = `100 × σ(log-odds)`, tức xác suất (%) mô hình dự đoán học viên sẽ làm và AC bài này trong 7 ngày tới. Mô hình khởi tạo học từ dữ liệu giả lập nên các bài top thường gần 100%; mô hình train từ dữ liệu thật cho con số thực tế hơn.

> **Ý nghĩa thực tế**: Đây là đúng thứ học viên sẽ thấy trên dashboard, chỉ khác là hồ sơ ở đây là giả lập.

---

## PHẦN 5: TRAIN LẠI HẰNG ĐÊM BẰNG DỮ LIỆU THẬT (MỤC 6.2 TRONG NOTEBOOK)

Phần này không chạy trong notebook mà chạy trong ai-service (tệp `training.py`), lúc 2:00 sáng giờ Việt Nam mỗi ngày hoặc khi quản trị viên gọi `POST /admin/recommendations/train`.

1. **Lấy dữ liệu**: gọi API nội bộ của backend để lấy danh sách bài công khai (`/api/internal/ai/recommendation/problems`) và toàn bộ submission luyện tập đã chấm (`/api/internal/ai/recommendation/submissions`, lấy theo từng trang). ai-service không lưu bản sao submission.
2. **Dựng mẫu thật**, đặc trưng tại thời điểm t chỉ tính từ submission **trước** t để mô hình không "nhìn trước tương lai":
   * Mỗi lần học viên bắt đầu một bài mới ở thời điểm t: nhãn 1 nếu AC trong 7 ngày, ngược lại là 0.
   * Thêm 3 bài học viên chưa đụng tới ở cùng thời điểm, nhãn 0.
   * Bài hệ thống đã gợi ý (lưu trong bảng `rec_impressions`) mà học viên AC trong 7 ngày: nhãn 1.
3. **Trộn với dữ liệu khởi tạo**: phần giả lập có trọng số 1 khi chưa có dữ liệu thật, giảm dần còn 0.2 khi số mẫu thật đạt 5.000. Dưới 200 mẫu thật thì bỏ qua lần train (biến `REC_MIN_REAL_SAMPLES`).
4. **Đánh giá theo thời gian**: 80% mẫu cũ nhất để train, 20% mới nhất để kiểm tra. So AUC của mô hình mới với mô hình đang chạy trên cùng tập kiểm tra; chỉ kích hoạt khi mô hình mới không kém hơn quá 0.005.
5. **Lưu phiên bản** vào `REC_MODEL_DIR`, giữ 5 bản gần nhất. Quản trị viên xem danh sách ở `GET /admin/recommendations/models` và quay lại bản cũ bằng `POST /admin/recommendations/models/{version}/activate`.

**Tạo lại mô hình khởi tạo**: từ thư mục `ai-service`, chạy `python problems-recommendation/train_bootstrap.py`. Script đọc `extracted_problems_vn.json`, sinh dữ liệu khởi tạo như Block 10, train như Block 12 rồi ghi lại hai tệp trong `assets`.