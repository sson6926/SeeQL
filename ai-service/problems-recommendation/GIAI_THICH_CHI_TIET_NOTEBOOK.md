# HƯỚNG DẪN CHI TIẾT TỪNG BLOCK CODE TRONG FILE SQL_RECOMMENDATION_PIPELINE.IPYNB

Tài liệu này được biên soạn dành riêng cho người mới bắt đầu học máy và khoa học dữ liệu.
Toàn bộ 26 khối mã (Code Block) trong sổ tay được trình bày nguyên văn kèm giải thích cặn kẽ từng dòng lệnh, ý nghĩa biến số và mục đích thực tế.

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

## PHẦN 2: CHI TIẾT 18 ĐẶC TRƯNG HỌC MÁY LÀ GÌ?

Mỗi lần học viên mở hệ thống gợi ý, mô hình AI dựa trên đúng **18 con số định lượng** sau để quyết định có nên đề xuất bài tập hay không.
18 đặc trưng được chia thành **5 nhóm sư phạm cân bằng**:

### NHÓM 1: TƯƠNG TÁC VỚI CHỦ ĐỀ HỌC TẬP (4 đặc trưng)

#### 1. student_topic_fail_rate (Tỷ lệ làm sai trong chủ đề)
* **Ý nghĩa đời thực**: Tỷ lệ nộp bài bị sai của học viên trong các chủ đề mà bài tập này yêu cầu.
* **Cách tính**: (Số lần nộp sai + 5 * Tỷ lệ sai nền tảng) / (Tổng số lần nộp + 5). Đã dùng làm trơn Bayes để tránh nhảy vọt lên 100% khi mới thử 1 lần.
* **Dải giá trị**: `Từ 0.0 (chưa bao giờ làm sai) đến 1.0 (toàn làm sai).`
* **Ví dụ cụ thể**: Học viên làm 10 bài về JOIN bị sai 7 bài thì con số này khoảng 0.65.
* **Tại sao AI cần đặc trưng này**: Giúp AI nhận diện ngay học viên đang yếu ở mảng nào để ưu tiên đề xuất bài chữa cháy.

#### 2. student_topic_coverage_ratio (Tỷ lệ bao phủ bài tập trong chủ đề)
* **Ý nghĩa đời thực**: Học viên đã giải được bao nhiêu phần trăm tổng số bài của chủ đề này trong kho.
* **Cách tính**: Số bài giải đúng trong chủ đề / Tổng số bài của chủ đề đó có trong hệ thống.
* **Dải giá trị**: `Từ 0.0 (chưa giải được bài nào) đến 1.0 (đã giải sạch toàn bộ kho bài của chủ đề này).`
* **Ví dụ cụ thể**: Chủ đề GROUP BY có 20 bài, học viên đã giải đúng 5 bài thì tỷ lệ này là 5 / 20 = 0.25 (25%).
* **Tại sao AI cần đặc trưng này**: Nếu một chủ đề học viên đã giải hết 95% số bài rồi thì AI sẽ không gợi ý nữa mà chuyển sang chủ đề khác còn nhiều bài mới.

#### 3. weak_topic_overlap_ratio (Tỷ lệ trùng khớp chủ đề yếu)
* **Ý nghĩa đời thực**: Bài tập này có bao nhiêu phần trăm chủ đề rơi đúng vào danh sách các chủ đề mà học viên đang bị hổng kiến thức.
* **Cách tính**: Số chủ đề yếu có trong bài / Tổng số chủ đề của bài đó.
* **Dải giá trị**: `Từ 0.0 (không liên quan điểm yếu) đến 1.0 (toàn bộ chủ đề của bài đều là điểm yếu của học viên).`
* **Ví dụ cụ thể**: Bài tập yêu cầu cả JOIN và SUBQUERY. Học viên yếu cả 2 phần này thì tỷ lệ trùng khớp là 1.0 (100%).
* **Tại sao AI cần đặc trưng này**: Giúp AI bốc đúng thuốc trị đúng bệnh, tập trung vào đúng bài rèn luyện điểm yếu trọng tâm.

#### 4. days_since_last_practice_topic (Số ngày chưa ôn lại chủ đề)
* **Ý nghĩa đời thực**: Đã bao nhiêu ngày trôi qua kể từ lần gần nhất học viên làm một bài tập thuộc chủ đề này.
* **Cách tính**: Ngày hiện tại trừ đi ngày nộp bài gần nhất của học viên trong chủ đề đó.
* **Dải giá trị**: `Từ 0 ngày (vừa mới làm hôm nay) đến 30 ngày hoặc hơn.`
* **Ví dụ cụ thể**: Học viên từng làm bài về WINDOW FUNCTION rất tốt nhưng đã 18 ngày rồi không đụng lại.
* **Tại sao AI cần đặc trưng này**: Dựa trên nguyên lý Lặp lại ngắt quãng (Spaced Repetition): Nếu một kiến thức đã 10 đến 20 ngày không dùng tới thì AI sẽ gợi ý ôn tập nhẹ để não bộ không bị quên.

### NHÓM 2: ĐIỀU KIỆN TIÊN QUYẾT ĐỘNG (1 đặc trưng)

#### 5. prerequisites_met (Cờ đạt điều kiện kiến thức nền tảng)
* **Ý nghĩa đời thực**: Học viên đã đủ trình độ để tiếp thu bài tập này hay chưa.
* **Cách tính**: So sánh điểm năng lực học viên với điểm độ phức tạp câu lệnh của bài. Trả về 1 nếu học viên đủ sức tiếp thu, trả về 0 nếu bài quá khó so với trình độ hiện tại.
* **Dải giá trị**: `Chỉ nhận 2 giá trị nhị phân: 1 (Đạt điều kiện) hoặc 0 (Chưa đạt).`
* **Ví dụ cụ thể**: Một bạn mới học trình độ 1.1 mà gặp bài đệ quy lồng nhau độ phức tạp 9.0 thì biến này sẽ bằng 0.
* **Tại sao AI cần đặc trưng này**: Làm chốt chặn an toàn: Ngăn AI không bao giờ gợi ý những bài vượt quá khả năng khiến học viên bị choáng ngợp và nản chí.

### NHÓM 3: BÀI TẬP ĐANG LÀM DỞ VÀ TRẠNG THÁI NỘP BÀI (5 đặc trưng)

#### 6. is_in_progress (Cờ bài tập đang làm dở)
* **Ý nghĩa đời thực**: Bài tập này học viên đã từng bấm chạy thử hoặc nộp bài nhưng chưa vượt qua hoàn toàn hay chưa.
* **Cách tính**: 1 nếu học viên đã có lịch sử nộp bài này nhưng chưa đúng hoàn toàn; 0 nếu là bài mới tinh chưa từng thử.
* **Dải giá trị**: `Chỉ nhận 2 giá trị: 1 (Đang dở dang) hoặc 0 (Chưa thử).`
* **Ví dụ cụ thể**: Hôm qua học viên vừa thử nộp bài này 2 lần mà bị sai thì biến này bằng 1.
* **Tại sao AI cần đặc trưng này**: Giúp AI phân biệt bài học viên đang dang dở với hàng trăm bài tập mới tinh trong kho.

#### 7. problem_failed_submit_count (Số lần nộp chính thức bị sai)
* **Ý nghĩa đời thực**: Số lần học viên bấm Nộp bài chính thức (SUBMIT) trên chính bài này nhưng nhận kết quả sai.
* **Cách tính**: Đếm tổng số lượt nộp SUBMIT không đạt trạng thái ACCEPTED trên bài này.
* **Dải giá trị**: `Từ 0 lần đến 10 lần hoặc hơn.`
* **Ví dụ cụ thể**: Học viên đã nộp 3 lần và đều bị sai.
* **Tại sao AI cần đặc trưng này**: Phân biệt giữa bài mới thử 1 lần đang hào hứng với bài đã nộp sai 10 lần đang bế tắc tuyệt vọng. Nếu sai quá nhiều lần (> 4 lần), AI sẽ giảm ưu tiên để học viên đi làm bài dễ hơn trước.

#### 8. problem_best_pass_ratio (Tỷ lệ testcase cao nhất đã vượt qua)
* **Ý nghĩa đời thực**: Trong các lần nộp bài này, thành tích tốt nhất của học viên là vượt qua được bao nhiêu phần trăm bộ kiểm thử.
* **Cách tính**: Số testcase đúng cao nhất / Tổng số testcase của bài. Nếu chưa làm bài này bao giờ thì bằng 0.0.
* **Dải giá trị**: `Từ 0.0 (chưa qua testcase nào) đến 1.0 (qua hết 100%).`
* **Ví dụ cụ thể**: Bài có 10 testcase, học viên từng nộp được 8 testcase đúng (đạt 0.8) chỉ bị vướng 2 testcase ẩn.
* **Tại sao AI cần đặc trưng này**: Nếu học viên đã giải được 80% đến 90% bài toán, đây là cơ hội vàng để AI gợi ý làm tiếp vì chỉ cần sửa một chút là xong, mang lại cảm giác giải phóng sự bế tắc.

#### 9. problem_run_to_submit_ratio (Tỷ lệ chạy thử trên nộp thật)
* **Ý nghĩa đời thực**: Thói quen làm bài của học viên: bấm Chạy thử (RUN) bao nhiêu lần trước khi bấm Nộp chính thức (SUBMIT).
* **Cách tính**: Số lần bấm RUN / max(1, Số lần bấm SUBMIT).
* **Dải giá trị**: `Từ 0.0 đến 5.0 hoặc cao hơn.`
* **Ví dụ cụ thể**: Học viên chạy thử 4 lần rồi mới nộp 1 lần thì tỷ lệ này là 4.0.
* **Tại sao AI cần đặc trưng này**: Đo lường mức độ cẩn thận và quá trình thử nghiệm của học viên trên bài tập đó.

#### 10. hours_since_last_attempt_problem (Số giờ từ lần thử gần nhất)
* **Ý nghĩa đời thực**: Đã bao nhiêu giờ trôi qua kể từ lần gần nhất học viên đụng vào bài tập này.
* **Cách tính**: Thời điểm hiện tại trừ đi thời điểm nộp bài gần nhất tính bằng giờ. Nếu bài chưa từng làm thì gán mặc định là 168 giờ (1 tuần).
* **Dải giá trị**: `Từ 1 giờ đến 168 giờ.`
* **Ví dụ cụ thể**: Học viên vừa thử làm bài này cách đây 4 giờ.
* **Tại sao AI cần đặc trưng này**: Nếu vừa mới làm cách đây vài tiếng, đầu óc học viên vẫn còn nhớ đề và luồng tư duy, gợi ý lại lúc này là hiệu quả nhất.

### NHÓM 4: NĂNG LỰC CÁ NHÂN VÀ PHÂN LOẠI LỖI (4 đặc trưng)

#### 11. student_skill_score (Điểm năng lực hiện tại của học viên)
* **Ý nghĩa đời thực**: Trình độ thực tế hiện tại của học viên dựa trên các bài đã giải được.
* **Cách tính**: Điểm số thực liên tục từ 1.0 (Mới bắt đầu), 2.0 (Khá) đến 3.0 (Thành thạo chuyên sâu).
* **Dải giá trị**: `Thang điểm từ 1.0 đến 3.0.`
* **Ví dụ cụ thể**: Một bạn học viên khá có điểm là 1.85.
* **Tại sao AI cần đặc trưng này**: Thước đo căn bản nhất đại diện cho đẳng cấp của học viên để so sánh với độ khó bài tập.

#### 12. student_recent_form_rate (Phong độ 10 lần nộp gần nhất)
* **Ý nghĩa đời thực**: Tỷ lệ nộp bài đúng trong 10 lần nộp bài gần đây nhất của học viên.
* **Cách tính**: Số bài đúng trong 10 lần nộp gần nhất / 10.
* **Dải giá trị**: `Từ 0.0 (10 lần gần nhất toàn sai) đến 1.0 (10 lần gần nhất toàn đúng).`
* **Ví dụ cụ thể**: Học viên đúng 7 trong 10 bài vừa nộp -> phong độ đạt 0.7 (70%).
* **Tại sao AI cần đặc trưng này**: Nếu học viên đang có phong độ cao (đang vào guồng), AI sẽ tự tin gợi ý bài khó hơn để thử thách. Nếu học viên đang làm sai liên tiếp (xuống tinh thần), AI sẽ giảm độ khó để lấy lại tự tin.

#### 13. student_topic_syntax_error_rate (Tỷ lệ hay mắc lỗi cú pháp trong chủ đề)
* **Ý nghĩa đời thực**: Học viên có hay bị lỗi cú pháp lệnh hoặc lỗi thực thi (Runtime Error) khi làm chủ đề này không.
* **Cách tính**: Số lần bị lỗi cú pháp / Tổng số lần nộp bài trong chủ đề đó.
* **Dải giá trị**: `Từ 0.0 đến 1.0.`
* **Ví dụ cụ thể**: Học viên hay quên dấu ngoặc hoặc gõ sai tên cột trong câu lệnh JOIN (tỷ lệ 0.35).
* **Tại sao AI cần đặc trưng này**: Giúp AI nhận diện học viên đang lúng túng về mặt ngữ pháp câu lệnh, từ đó ưu tiên gợi ý các bài có cấu trúc lệnh ngắn gọn để rèn cú pháp.

#### 14. student_topic_timeout_rate (Tỷ lệ hay mắc lỗi chạy quá thời gian)
* **Ý nghĩa đời thực**: Học viên có hay bị máy chấm báo lỗi quá thời gian (Time Limit Exceeded) trong chủ đề này không.
* **Cách tính**: Số lần bị lỗi quá thời gian / Tổng số lần nộp bài trong chủ đề đó.
* **Dải giá trị**: `Từ 0.0 đến 1.0.`
* **Ví dụ cụ thể**: Học viên viết câu lệnh tích Descartes làm chậm đơ cơ sở dữ liệu khiến máy chấm ngắt kết nối.
* **Tại sao AI cần đặc trưng này**: Giúp AI biết học viên đang gặp vấn đề về tối ưu hóa hiệu năng, từ đó gợi ý các bài rèn kỹ năng viết câu truy vấn chạy nhanh.

### NHÓM 5: ĐẶC TRƯNG CẤU TRÚC VÀ ĐỘ KHÓ BÀI TẬP (4 đặc trưng)

#### 15. problem_difficulty_level (Cấp độ khó của bài tập)
* **Ý nghĩa đời thực**: Nhãn độ khó do người tạo bài tập gắn sẵn ban đầu.
* **Cách tính**: Quy đổi: EASY = 1, MEDIUM = 2, HARD = 3.
* **Dải giá trị**: `Chỉ nhận 3 giá trị nguyên: 1, 2 hoặc 3.`
* **Ví dụ cụ thể**: Bài tập có nhãn MEDIUM thì con số này là 2.
* **Tại sao AI cần đặc trưng này**: Làm khung định vị độ khó cơ bản của bài tập.

#### 16. difficulty_gap (Khoảng cách độ khó giữa bài tập và học viên)
* **Ý nghĩa đời thực**: Độ chênh lệch giữa độ khó thực sự của bài tập và trình độ hiện tại của học viên.
* **Cách tính**: Độ khó thực tế của bài trừ đi Điểm năng lực của học viên.
* **Dải giá trị**: `Có thể âm (bài quá dễ) hoặc dương (bài khó hơn học viên). Mức đẹp nhất là quanh khoảng +0.10 đến +0.25 (hơi khó hơn một chút).`
* **Ví dụ cụ thể**: Bài khó mức 2.0 mà học viên trình độ 1.85 thì khoảng cách là 2.0 - 1.85 = +0.15.
* **Tại sao AI cần đặc trưng này**: Đặc trưng quan trọng nhất của mô hình (đóng góp tới 13.92%): Đảm bảo học viên luôn được học trong Vùng phát triển gần nhất, không quá dễ gây chán và không quá khó gây nản.

#### 17. problem_query_complexity_score (Điểm độ phức tạp câu lệnh SQL)
* **Ý nghĩa đời thực**: Điểm định lượng độ phức tạp cấu trúc thực sự của câu lệnh giải chuẩn trên thang điểm 10.
* **Cách tính**: Tính từ số phép JOIN, Subquery, CTE, Window function, Group by, Case when, số lượng bảng theo công thức tải nhận thức.
* **Dải giá trị**: `Từ 1.0 đến 10.0.`
* **Ví dụ cụ thể**: Một bài dùng 2 phép JOIN và 1 câu SELECT lồng có điểm là 4.5.
* **Tại sao AI cần đặc trưng này**: Phản ánh độ phức tạp kỹ thuật chính xác hơn rất nhiều so với nhãn độ khó tĩnh chỉ có 3 nấc.

#### 18. problem_expected_fail_rate (Tỷ lệ làm sai kỳ vọng ban đầu của bài)
* **Ý nghĩa đời thực**: Dự đoán trước xem bài này sẽ có khoảng bao nhiêu phần trăm học viên nộp bài bị sai.
* **Cách tính**: Tính kết hợp từ điểm phức tạp câu lệnh, cấp độ khó, tỷ lệ testcase ẩn và bẫy giá trị rỗng.
* **Dải giá trị**: `Từ 0.12 (12%) đến 0.88 (88%).`
* **Ví dụ cụ thể**: Một bài có nhiều bẫy giá trị NULL và 90% testcase ẩn có tỷ lệ trượt kỳ vọng là 0.75 (75%).
* **Tại sao AI cần đặc trưng này**: Giúp hệ thống biết trước bài này có hiểm hóc hay không ngay cả khi chưa có bất kỳ học viên nào nộp bài.

---

## PHẦN 3: GIẢI THÍCH CHI TIẾT TỪNG BLOCK (CELL) MÃ NGUỒN TRONG NOTEBOOK

## BLOCK 1: Nạp các thư viện cần thiết
**Mục đích**: Khai báo các bộ công cụ lập trình Python cần dùng cho toàn bộ chương trình.

```python
import os
import re
import json
import glob
import random
import joblib
import warnings
import numpy as np
import pandas as pd
import matplotlib
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_validate, validation_curve
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, roc_curve, confusion_matrix, classification_report
)

warnings.filterwarnings("ignore")
random.seed(42)
np.random.seed(42)
print("Đã nạp thành công toàn bộ thư viện cốt lõi.")
```

### Giải thích chi tiết từng câu lệnh:
* **`import os, glob`**:
  Thư viện có sẵn của Python để tương tác với hệ điều hành và quét danh sách các tệp tin trong thư mục.
* **`import re`**:
  Regular Expression (Biểu thức chính quy) dùng để tìm kiếm các từ khóa SQL và bóc tách văn bản trong tệp Markdown.
* **`import json`**:
  Dùng để đọc và ghi dữ liệu dạng JSON (tương tự như bảng từ điển lưu thông tin bài tập).
* **`import random`**:
  Thư viện sinh số ngẫu nhiên cơ bản của Python.
* **`import joblib`**:
  Công cụ đóng gói và nén mô hình học máy thành tệp tin nhị phân (.joblib) để nạp vào backend dùng lại.
* **`import numpy as np`**:
  Thư viện toán học xử lý mảng và ma trận số cực mạnh trong Python. Viết tắt là np để viết ngắn hơn.
* **`import pandas as pd`**:
  Thư viện quản lý dữ liệu dạng bảng (DataFrame) tương tự như trang tính Excel. Viết tắt là pd.
* **`import matplotlib.pyplot as plt`**:
  Thư viện vẽ biểu đồ và đồ thị trực quan số một của Python. Viết tắt là plt.
* **`from sklearn.model_selection import ...`**:
  Lấy các hàm chia tách dữ liệu (train_test_split), chia phần kiểm tra chéo (StratifiedKFold) và vẽ đường cong học tập (validation_curve).
* **`from sklearn.ensemble import RandomForestClassifier`**:
  Lấy thuật toán học máy Rừng ngẫu nhiên (Random Forest) chuyên dùng phân loại nhãn.
* **`from sklearn.metrics import ...`**:
  Lấy các hàm chấm điểm độ chính xác (accuracy, precision, recall, f1, roc_auc, ma trận nhầm lẫn confusion_matrix).
* **`random.seed(42), np.random.seed(42)`**:
  Cố định con số hạt giống ngẫu nhiên (42). Điều này cực kỳ quan trọng: nó giúp máy tính của bạn mỗi lần chạy lại đều ra cùng một kết quả giống hệt nhau, không bị ngẫu nhiên làm thay đổi số liệu.

> **Ý nghĩa thực tế**: Tóm lại: Khối này giống như việc bạn mở hộp đồ nghề, lấy ra kìm, búa, thước đo và cố định số đo ban đầu để bắt đầu làm việc.

---

## BLOCK 2: Cài đặt hiển thị đồ thị
**Mục đích**: Chỉnh sửa giao diện biểu đồ để khi vẽ ra trông đẹp mắt, rõ ràng và không bị lỗi phông chữ tiếng Việt.

```python
plt.rcParams["font.sans-serif"] = ["Segoe UI", "DejaVu Sans", "Arial"]
plt.rcParams["axes.unicode_minus"] = False
plt.rcParams["figure.figsize"] = (11, 5)
plt.rcParams["figure.dpi"] = 110
print("Đã thiết lập cấu hình đồ họa trực quan.")
```

### Giải thích chi tiết từng câu lệnh:
* **`plt.rcParams['font.sans-serif'] = ['Segoe UI', 'DejaVu Sans', 'Arial']`**:
  Chọn các phông chữ phổ biến có sẵn trên Windows và Linux hỗ trợ tiếng Việt có dấu, tránh bị lỗi ô vuông.
* **`plt.rcParams['axes.unicode_minus'] = False`**:
  Đảm bảo dấu trừ (-) trên trục tọa độ không bị hiển thị thành ký tự lạ.
* **`plt.rcParams['figure.figsize'] = (11, 5)`**:
  Kích thước mặc định của mỗi bức hình là chiều rộng 11 inch và chiều cao 5 inch.
* **`plt.rcParams['figure.dpi'] = 110`**:
  Độ phân giải hiển thị (Dots Per Inch) đạt 110 điểm ảnh giúp hình ảnh sắc nét trên màn hình.

> **Ý nghĩa thực tế**: Tóm lại: Thiết lập bảng vẽ và bút vẽ chuẩn để đồ thị xuất ra rõ nét và đọc được chữ tiếng Việt.

---

## BLOCK 3: Hàm đọc và bóc tách từng tệp bài tập Markdown
**Mục đích**: Tự động đọc nội dung văn bản của 1 bài tập SQL và tách ra thành các thông tin có cấu trúc.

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

> **Ý nghĩa thực tế**: Tóm lại: Biến một bài tập dạng file chữ lộn xộn thành một gói dữ liệu gọn gàng gồm: tiêu đề, độ khó, câu lệnh giải, cấu trúc bảng và số testcase.

---

## BLOCK 4: Hàm đo độ phức tạp của câu lệnh SQL giải chuẩn
**Mục đích**: Phân tích câu lệnh SQL giải chuẩn để tính ra điểm độ phức tạp (1.0 đến 10.0) và tỷ lệ trượt kỳ vọng ban đầu.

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
  Định nghĩa hàm nhận vào thông tin đã bóc tách từ Block 3.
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

> **Ý nghĩa thực tế**: Tóm lại: Đóng vai trò như một chuyên gia soi câu lệnh: đếm xem có bao nhiêu Join, Subquery, Window function để chấm điểm bài này phức tạp bao nhiêu điểm trên thang 10.

---

## BLOCK 5: Quét 323 bài tập và lưu vào tệp JSON
**Mục đích**: Chạy hàm ở Block 3 và Block 4 cho toàn bộ 323 tệp bài tập và lưu lại thành 1 tệp dữ liệu duy nhất.

```python
PROBLEMS_DIR = r"d:\PROJECT\SHAWNIX-SEEQL\.vscode\generated_problems_vn"
EXTRACTED_JSON_PATH = r"d:\PROJECT\SHAWNIX-SEEQL\.vscode\recommendation_ml\extracted_problems_vn.json"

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

### Giải thích chi tiết từng câu lệnh:
* **`PROBLEMS_DIR = ...`**:
  Đường dẫn tới thư mục chứa 323 tệp bài tập markdown.
* **`EXTRACTED_JSON_PATH = ...`**:
  Đường dẫn tệp JSON đầu ra để lưu kết quả.
* **`md_files = sorted(glob.glob(os.path.join(PROBLEMS_DIR, '*.md')))`**:
  Lấy danh sách tất cả các tệp có đuôi .md và sắp xếp theo thứ tự chữ cái.
* **`catalog = []`**:
  Tạo một danh sách rỗng để chứa thông tin của tất cả bài tập.
* **`for idx, file_path in enumerate(md_files, start=1):`**:
  Duyệt qua từng tệp một: mở tệp ra đọc, gọi 2 hàm ở Block 3 và 4, gom thành 1 bản ghi bài tập hoàn chỉnh.
* **`catalog.append(problem_record)`**:
  Thêm bài tập vừa phân tích xong vào danh sách catalog.
* **`with open(EXTRACTED_JSON_PATH, 'w', encoding='utf-8') as f: json.dump(catalog, f, ...)`**:
  Lưu toàn bộ danh mục 323 bài vào tệp JSON với định dạng tiếng Việt rõ đẹp.
* **`print(...)`**:
  In thông báo đã trích xuất thành công 323 tệp bài tập.

> **Ý nghĩa thực tế**: Tóm lại: Chấm điểm toàn bộ 323 bài tập trong kho và cất vào một tệp sổ cái (JSON) để dùng dần, từ nay không phải đọc lại từng file chữ nữa.

---

## BLOCK 6: Bảng thống kê đặc trưng theo độ khó
**Mục đích**: Kiểm tra xem kết quả vừa trích xuất có đúng thực tế hay không bằng cách tính trung bình theo từng cấp độ.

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

### Giải thích chi tiết từng câu lệnh:
* **`catalog_df = pd.DataFrame(catalog)`**:
  Chuyển danh sách bài tập thành bảng dữ liệu DataFrame của Pandas để dễ thao tác tính toán.
* **`topic_problem_counts = {}`**:
  Đếm xem mỗi chủ đề (ví dụ JOIN, BASIC, WINDOW FUNCTION) có tổng cộng bao nhiêu bài trong kho.
* **`summary_cols = ['problem_table_count', 'problem_join_subquery_count', ...]`**:
  Chọn các cột đặc trưng quan trọng cần xem thống kê.
* **`print(catalog_df.groupby('difficulty')[summary_cols].mean().round(2).to_string())`**:
  Gom nhóm theo độ khó EASY, MEDIUM, HARD và tính giá trị trung bình làm tròn 2 chữ số thập phân.

> **Ý nghĩa thực tế**: Tóm lại: In bảng nghiệm thu: xem trung bình bài Dễ phức tạp bao nhiêu điểm, bài Khó phức tạp bao nhiêu điểm để chắc chắn dữ liệu phân hóa hợp lý.

---

## BLOCK 7: Vẽ 3 biểu đồ trực quan hóa kho bài tập
**Mục đích**: Vẽ hình ảnh minh họa về kho bài tập để báo cáo và kiểm tra độ cân bằng dữ liệu.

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

> **Ý nghĩa thực tế**: Tóm lại: Xuất 3 bức tranh trực quan về kho bài tập: biểu đồ tròn độ khó, biểu đồ các chủ đề phổ biến nhất và biểu đồ phân phối điểm phức tạp.

---

## BLOCK 8: Định nghĩa danh sách 18 đặc trưng
**Mục đích**: Khai báo tên của 18 tiêu chí (Features) mà mô hình AI sẽ dùng để ra quyết định.

```python
FEATURES_18 = [
    "student_topic_fail_rate",
    "student_topic_coverage_ratio",
    "weak_topic_overlap_ratio",
    "days_since_last_practice_topic",
    "prerequisites_met",
    "is_in_progress",
    "problem_failed_submit_count",
    "problem_best_pass_ratio",
    "problem_run_to_submit_ratio",
    "hours_since_last_attempt_problem",
    "student_skill_score",
    "student_recent_form_rate",
    "student_topic_syntax_error_rate",
    "student_topic_timeout_rate",
    "problem_difficulty_level",
    "difficulty_gap",
    "problem_query_complexity_score",
    "problem_expected_fail_rate"
]
print(f"Tổng số đặc trưng đầu vào của mô hình: {len(FEATURES_18)} đặc trưng.")
```

### Giải thích chi tiết từng câu lệnh:
* **`FEATURES_18 = [ ... ]`**:
  Khai báo danh sách gồm đúng 18 chuỗi ký tự tên các cột:
* **`student_topic_fail_rate, student_topic_coverage_ratio, ...`**:
  4 chỉ số về chủ đề của học viên.
* **`prerequisites_met`**:
  1 chỉ số kiểm tra đã đủ kiến thức nền tảng chưa (1 là đạt, 0 là chưa).
* **`is_in_progress, problem_failed_submit_count, ...`**:
  5 chỉ số theo dõi bài tập học viên đang làm dở.
* **`student_skill_score, student_recent_form_rate, ...`**:
  4 chỉ số về năng lực cá nhân và loại lỗi hay gặp (cú pháp, quá thời gian).
* **`problem_difficulty_level, difficulty_gap, ...`**:
  4 chỉ số về độ khó bài tập, khoảng cách độ khó và độ phức tạp câu lệnh.

> **Ý nghĩa thực tế**: Tóm lại: Liệt kê 18 tiêu chí chấm điểm như một bản tiêu chuẩn đánh giá: xem học viên có hợp với bài tập này hay không.

---

## BLOCK 9: Hàm làm trơn Bayes và kiểm tra điều kiện tiên quyết động
**Mục đích**: Giải quyết bài toán chủ đề mới/ít dữ liệu và kiểm tra xem học viên có đủ sức làm bài khó hay không.

```python
def bayesian_smooth_rate(fail_count, total_attempts, prior_rate, m=5.0):
    return round(float((fail_count + m * prior_rate) / (total_attempts + m)), 3)

def check_dynamic_prerequisites(student_skill_score, query_complexity_score, difficulty_level):
    max_allowed_complexity = student_skill_score * 2.85 + 1.15
    if difficulty_level == 3 and student_skill_score < 1.55:
        return 0
    return 1 if query_complexity_score <= max_allowed_complexity else 0

print("Ví dụ làm trơn Bayes khi nộp sai 1 trên 1 lần đầu với tỷ lệ nền 0.35:", bayesian_smooth_rate(1, 1, 0.35))
print("Ví dụ làm trơn Bayes khi chưa từng gặp chủ đề mới với 0 trên 0 lần:", bayesian_smooth_rate(0, 0, 0.35))
```

### Giải thích chi tiết từng câu lệnh:
* **`def bayesian_smooth_rate(fail_count, total_attempts, prior_rate, m=5.0):`**:
  Hàm làm trơn Bayes: nhận số lần sai, tổng số lần làm, tỷ lệ sai nền tảng và hệ số quán tính m=5.0.
* **`return round(float((fail_count + m * prior_rate) / (total_attempts + m)), 3)`**:
  Công thức Bayes: Nếu mới nộp 1 lần bị sai, tỷ lệ không bị nhảy lên 100% mà được kéo về gần mức sai trung bình của học viên. Tránh bị sốc dữ liệu.
* **`def check_dynamic_prerequisites(student_skill_score, query_complexity_score, difficulty_level):`**:
  Hàm kiểm tra điều kiện tiên quyết động.
* **`max_allowed_complexity = student_skill_score * 2.85 + 1.15`**:
  Tính mức độ phức tạp tối đa mà học viên có thể tiếp thu được dựa trên điểm năng lực hiện tại.
* **`if difficulty_level == 3 and student_skill_score < 1.55: return 0`**:
  Nếu bài là HARD mà học viên vẫn còn ở mức mới bắt đầu (< 1.55) thì chặn lại ngay (trả về 0).
* **`return 1 if query_complexity_score <= max_allowed_complexity else 0`**:
  Nếu câu lệnh vừa sức thì trả về 1 (đủ điều kiện), nếu quá sức thì trả về 0.

> **Ý nghĩa thực tế**: Tóm lại: Cung cấp 2 công cụ thông minh: một công cụ giúp làm mượt tỷ lệ sai khi gặp chủ đề mới, và một công cụ làm 'bảo vệ' ngăn học viên mới bị đẩy vào bài quá khó.

---

## BLOCK 10: Hàm sinh hồ sơ học viên giả lập đa dạng
**Mục đích**: Tạo ra một học viên ảo với đầy đủ lịch sử làm bài để phục vụ sinh dữ liệu huấn luyện mô hình.

```python
ALL_TOPICS = sorted(list(topic_problem_counts.keys()))

def generate_simulated_student(student_id):
    skill_score = round(float(np.random.choice(
        [np.random.uniform(1.0, 1.65), np.random.uniform(1.65, 2.35), np.random.uniform(2.35, 3.0)],
        p=[0.40, 0.38, 0.22]
    )), 2)
    base_fail_prior = round(float(np.clip(0.78 - 0.21 * skill_score + np.random.normal(0, 0.05), 0.12, 0.82)), 3)
    recent_form_rate = round(float(np.clip(1.0 - base_fail_prior + np.random.normal(0, 0.12), 0.10, 0.96)), 2)

    weak_topics = set(random.sample(ALL_TOPICS, k=random.randint(3, 6)))
    topic_stats = {}
    for t in ALL_TOPICS:
        total_p = topic_problem_counts[t]
        attempts = random.randint(0, 22) if random.random() > 0.10 else 0
        true_fail_prob = np.clip(base_fail_prior + (0.25 if t in weak_topics else -0.10), 0.08, 0.92)
        fails = np.random.binomial(attempts, true_fail_prob) if attempts > 0 else 0
        smoothed_fail = bayesian_smooth_rate(fails, attempts, base_fail_prior, m=5.0)
        coverage = round(float(np.random.uniform(0.05, 0.45) if t in weak_topics else np.random.uniform(0.35, 0.95)), 3)
        syntax_rate = round(float(np.random.uniform(0.25, 0.65) if random.random() < 0.45 else np.random.uniform(0.02, 0.24)), 3)
        timeout_rate = round(float(np.random.uniform(0.22, 0.58) if random.random() < 0.40 else np.random.uniform(0.01, 0.20)), 3)
        topic_stats[t] = {
            "fail_rate": smoothed_fail,
            "coverage": coverage,
            "days_Idle": random.randint(1, 35),
            "syntax_rate": syntax_rate,
            "timeout_rate": timeout_rate,
            "is_weak": smoothed_fail >= 0.48 or (t in weak_topics)
        }
    return {
        "student_id": student_id,
        "student_skill_score": skill_score,
        "base_fail_prior": base_fail_prior,
        "student_recent_form_rate": recent_form_rate,
        "topic_stats": topic_stats
    }
```

### Giải thích chi tiết từng câu lệnh:
* **`ALL_TOPICS = sorted(list(topic_problem_counts.keys()))`**:
  Lấy toàn bộ danh sách các chủ đề có trong hệ thống.
* **`def generate_simulated_student(student_id):`**:
  Hàm tạo một học viên giả lập theo mã định danh student_id.
* **`skill_score = np.random.choice([1.0-1.65, 1.65-2.35, 2.35-3.0], p=[0.40, 0.38, 0.22])`**:
  Sinh điểm năng lực ngẫu nhiên với tỷ lệ thực tế: 40% người mới, 38% người khá, 22% người giỏi.
* **`base_fail_prior = ...`**:
  Tính tỷ lệ nộp bài sai nền tảng: người càng giỏi thì tỷ lệ sai trung bình càng thấp.
* **`recent_form_rate = ...`**:
  Sinh phong độ làm bài trong 10 bài gần nhất.
* **`weak_topics = set(random.sample(ALL_TOPICS, k=random.randint(3, 6)))`**:
  Chọn ngẫu nhiên 3 đến 6 chủ đề mà học viên này bị yếu.
* **`for t in ALL_TOPICS: ... topic_stats[t] = { ... }`**:
  Duyệt qua từng chủ đề, giả lập số lần làm bài, số lần sai (dùng làm trơn Bayes), số bài giải được, tỷ lệ gặp lỗi cú pháp, tỷ lệ quá thời gian và số ngày chưa ôn lại.
* **`return { ... }`**:
  Trả về một hồ sơ học viên hoàn chỉnh.

> **Ý nghĩa thực tế**: Tóm lại: Đóng vai trò 'máy tạo người ảo': mỗi lần gọi sẽ sinh ra một bạn học viên với trình độ, điểm yếu, lịch sử làm bài và phong độ khác nhau.

---

## BLOCK 11: Hàm chấm điểm lợi ích sư phạm đa nhân tố
**Mục đích**: Đóng vai trò chuyên gia sư phạm: quyết định xem cặp (Học viên này, Bài tập này) có NÊN GỢI Ý hay không (nhãn 1 hoặc 0).

```python
def compute_pedagogical_utility(feat_row):
    u_topic = (
        1.05 * feat_row["weak_topic_overlap_ratio"]
        + 1.15 * feat_row["student_topic_fail_rate"]
        + 2.15 * (1.0 - feat_row["student_topic_coverage_ratio"])
    )
    days_idle = feat_row["days_since_last_practice_topic"]
    u_spaced = 0.85 if 7 <= days_idle <= 25 else (-0.30 if days_idle < 4 else 0.20)
    u_prereq = 0.75 if feat_row["prerequisites_met"] == 1 else -0.95

    recent_form = feat_row["student_recent_form_rate"]
    diff_gap = feat_row["difficulty_gap"]
    optimal_gap = 0.10 + 0.65 * (recent_form - 0.50)
    u_zpd = 1.10 - 1.20 * abs(diff_gap - optimal_gap) + 1.35 * (recent_form if diff_gap >= 0 else (1.0 - recent_form))

    if feat_row["is_in_progress"] == 1:
        u_prog = (
            0.65
            + 1.10 * feat_row["problem_best_pass_ratio"]
            + 0.25 * min(feat_row["problem_run_to_submit_ratio"], 3.5)
            - 0.25 * max(0, feat_row["problem_failed_submit_count"] - 3)
            + (0.45 if feat_row["hours_since_last_attempt_problem"] <= 36 else -0.20)
        )
    else:
        u_prog = -0.15

    comp_score = feat_row["problem_query_complexity_score"]
    skill = feat_row["student_skill_score"]
    u_error_fit = (
        2.10 * feat_row["student_topic_syntax_error_rate"] * (1.0 if comp_score <= 4.5 else -0.65)
        + 2.20 * feat_row["student_topic_timeout_rate"] * (1.0 if comp_score >= 3.5 else -0.60)
        - 0.80 * abs(feat_row["problem_expected_fail_rate"] - (0.72 - 0.12 * skill))
    )
    latent_score = u_topic + u_spaced + u_prereq + u_zpd + u_prog + u_error_fit + np.random.normal(0, 0.25)
    return 1 if latent_score >= 4.25 else 0
```

### Giải thích chi tiết từng câu lệnh:
* **`def compute_pedagogical_utility(feat_row):`**:
  Hàm nhận vào một dòng chứa đủ 18 chỉ số đo lường.
* **`u_topic = 1.05*weak + 1.15*fail + 2.15*(1 - cov)`**:
  Điểm ưu tiên chủ đề: Bài tập trúng chủ đề yếu, tỷ lệ sai cao và chưa giải được nhiều bài sẽ được cộng điểm rất cao.
* **`u_spaced = 0.85 if 7 <= days_idle <= 25 else ...`**:
  Điểm lặp lại ngắt quãng: Nếu đã 7 đến 25 ngày chưa ôn lại chủ đề này thì cộng điểm thưởng để chống quên kiến thức.
* **`u_prereq = 0.75 if prereq == 1 else -0.95`**:
  Điểm điều kiện tiên quyết: Nếu đủ kiến thức nền thì cộng điểm, nếu chưa đủ thì phạt nặng (-0.95) để tránh gây nản.
* **`u_zpd = 1.10 - 1.20 * abs(diff_gap - optimal_gap) ...`**:
  Điểm vùng phát triển gần nhất: Bài hơi khó hơn trình độ học viên một chút sẽ đạt điểm tối đa.
* **`u_prog = 0.65 + 1.10*best_pass ... if is_in_progress == 1 else -0.15`**:
  Điểm bài đang làm dở: Nếu học viên đang làm dở mà qua được nhiều testcase và mới thử gần đây thì cộng điểm ưu tiên để làm dứt điểm.
* **`u_error_fit = 2.10*syntax + 2.20*timeout - 0.80*abs(...)`**:
  Điểm phù hợp loại lỗi: Ghép bài phù hợp với kiểu lỗi cú pháp hoặc lỗi quá thời gian mà học viên hay mắc.
* **`latent_score = u_topic + u_spaced + u_prereq + u_zpd + u_prog + u_error_fit + nhiễu_ngẫu_nhiên`**:
  Cộng tổng tất cả các điểm thành phần cộng thêm chút dao động tự nhiên mô phỏng sai số thực tế.
* **`return 1 if latent_score >= 4.25 else 0`**:
  Nếu tổng điểm đạt từ 4.25 trở lên thì gán nhãn 1 (Nên gợi ý), ngược lại gán nhãn 0 (Không gợi ý).

> **Ý nghĩa thực tế**: Tóm lại: Đóng vai 'thầy giáo chấm điểm': cân đo đong đếm xem bài tập này có đúng lúc, đúng chỗ, vừa sức và giúp ích cho học viên hay không để quyết định Có (1) hoặc Không (0).

---

## BLOCK 12: Hàm tổng hợp mẫu tương tác 18 đặc trưng
**Mục đích**: Ghép 1 học viên cụ thể với 1 bài tập cụ thể để tính ra dòng dữ liệu 18 cột và nhãn mục tiêu.

```python
def build_interaction_sample(student, problem):
    t_Data = [student["topic_stats"][t] for t in problem["topics"]]
    skill = student["student_skill_score"]
    comp_score = problem["problem_query_complexity_score"]
    diff_lvl = problem["difficulty_level"]
    effective_diff = round(0.55 * diff_lvl + 0.45 * (comp_score / 3.33), 2)

    is_in_prog = 1 if random.random() < 0.35 else 0
    feat_row = {
        "student_topic_fail_rate": round(float(np.mean([d["fail_rate"] for d in t_Data])), 3),
        "student_topic_coverage_ratio": round(float(np.mean([d["coverage"] for d in t_Data])), 3),
        "weak_topic_overlap_ratio": round(float(np.mean([1.0 if d["is_weak"] else 0.0 for d in t_Data])), 3),
        "days_since_last_practice_topic": int(np.min([d["days_Idle"] for d in t_Data])),
        "prerequisites_met": check_dynamic_prerequisites(skill, comp_score, diff_lvl),
        "is_in_progress": is_in_prog,
        "problem_failed_submit_count": random.randint(1, 8) if is_in_prog else 0,
        "problem_best_pass_ratio": round(random.uniform(0.15, 0.95), 2) if is_in_prog else 0.0,
        "problem_run_to_submit_ratio": round(random.uniform(0.4, 4.5), 2) if is_in_prog else 0.0,
        "hours_since_last_attempt_problem": random.randint(1, 96) if is_in_prog else 168,
        "student_skill_score": skill,
        "student_recent_form_rate": student["student_recent_form_rate"],
        "student_topic_syntax_error_rate": round(float(np.mean([d["syntax_rate"] for d in t_Data])), 3),
        "student_topic_timeout_rate": round(float(np.mean([d["timeout_rate"] for d in t_Data])), 3),
        "problem_difficulty_level": diff_lvl,
        "difficulty_gap": round(effective_diff - skill, 2),
        "problem_query_complexity_score": comp_score,
        "problem_expected_fail_rate": problem["problem_expected_fail_rate"]
    }
    feat_row["recommended"] = compute_pedagogical_utility(feat_row)
    return feat_row
```

### Giải thích chi tiết từng câu lệnh:
* **`def build_interaction_sample(student, problem):`**:
  Hàm nhận vào thông tin của 1 học viên và 1 bài tập.
* **`t_Data = [student['topic_stats'][t] for t in problem['topics']]`**:
  Lấy lịch sử học tập của học viên trên tất cả các chủ đề mà bài tập này yêu cầu.
* **`feat_row = { ... }`**:
  Tính toán 18 con số định lượng: tỷ lệ sai, độ phủ, tỷ lệ trùng chủ đề yếu, số ngày nghỉ, điều kiện tiên quyết, trạng thái làm dở, điểm năng lực, độ lệch độ khó...
* **`feat_row['recommended'] = compute_pedagogical_utility(feat_row)`**:
  Gọi hàm ở Block 11 để gắn nhãn mục tiêu 1 hoặc 0 cho dòng dữ liệu này.
* **`return feat_row`**:
  Trả về dòng dữ liệu hoàn chỉnh.

> **Ý nghĩa thực tế**: Tóm lại: Lắp ráp thông tin của học viên và bài tập lại với nhau thành một dòng gồm 18 chỉ số kèm kết quả Nên gợi ý hay không.

---

## BLOCK 13: Sinh tập dữ liệu 31,200 mẫu tương tác
**Mục đích**: Tạo ra một tập dữ liệu lớn mô phỏng quá trình hàng trăm học viên tương tác với kho bài tập để đưa vào huấn luyện AI.

```python
records = []
num_students = 260
samples_per_student = 120

for s_id in range(1, num_students + 1):
    student_obj = generate_simulated_student(s_id)
    sampled_problems = random.sample(catalog, k=min(samples_per_student, len(catalog)))
    for prob in sampled_problems:
        records.append(build_interaction_sample(student_obj, prob))

df = pd.DataFrame(records)
print(f"Tổng số mẫu tương tác đã sinh: {len(df):,} bản ghi.")
label_dist = df["recommended"].value_counts(normalize=True).round(4)
print("Tỷ lệ phân phối nhãn mục tiêu:")
print(f"Nhãn 0 Không gợi ý chiếm: {label_dist.get(0, 0)*100:.2f}%")
print(f"Nhãn 1 Gợi ý phù hợp chiếm: {label_dist.get(1, 0)*100:.2f}%")
```

### Giải thích chi tiết từng câu lệnh:
* **`records = []; num_students = 260; samples_per_student = 120`**:
  Thiết lập quy mô: khảo sát 260 học viên, mỗi bạn được ghép với 120 bài tập ngẫu nhiên trong kho.
* **`for s_id in range(1, num_students + 1): ...`**:
  Vòng lặp sinh từng học viên và ghép với bài tập, gọi Block 12 để tạo dữ liệu và nạp vào danh sách records.
* **`df = pd.DataFrame(records)`**:
  Chuyển toàn bộ danh sách thành bảng dữ liệu DataFrame.
* **`print(f'Tổng số mẫu tương tác đã sinh: {len(df):,} bản ghi.')`**:
  In ra tổng số dòng dữ liệu: 31,200 dòng.
* **`label_dist = df['recommended'].value_counts(normalize=True).round(4)`**:
  Tính tỷ lệ phân phối nhãn mục tiêu.
* **`print(...)`**:
  In ra: Nhãn 0 chiếm 74.10% (Không gợi ý), Nhãn 1 chiếm 25.90% (Gợi ý phù hợp).

> **Ý nghĩa thực tế**: Tóm lại: Nhân bản ra 31,200 tình huống học tập thực tế để làm bài tập cho AI học.

---

## BLOCK 14: Chia dữ liệu thành tập Học (80%) và tập Thi (20%)
**Mục đích**: Chia dữ liệu thành 2 phần độc lập để đảm bảo AI học xong phải được kiểm tra trên dữ liệu hoàn toàn mới.

```python
X = df[FEATURES_18]
y = df["recommended"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)
print(f"Kích thước tập huấn luyện: {X_train.shape[0]:,} mẫu x {X_train.shape[1]} đặc trưng.")
print(f"Kích thước tập kiểm thử: {X_test.shape[0]:,} mẫu x {X_test.shape[1]} đặc trưng.")
```

### Giải thích chi tiết từng câu lệnh:
* **`X = df[FEATURES_18]`**:
  Lấy 18 cột đặc trưng làm dữ liệu đầu vào (Input).
* **`y = df['recommended']`**:
  Lấy cột nhãn recommended làm kết quả đầu ra cần dự đoán (Target).
* **`X_train, X_test, y_train, y_test = train_test_split(..., test_size=0.20, random_state=42, stratify=y)`**:
  Chia tách 80% để học (Train: 24,960 dòng) và 20% cất riêng để thi (Test: 6,240 dòng).
* **`stratify=y`**:
  Giữ nguyên tỷ lệ 25.9% bài nên gợi ý ở cả hai tập, tránh việc một tập toàn nhãn 0 còn tập kia toàn nhãn 1.

> **Ý nghĩa thực tế**: Tóm lại: Cất 20% dữ liệu vào két sắt làm đề thi, chỉ dùng 80% dữ liệu còn lại để dạy học cho AI.

---

## BLOCK 15: Khảo sát đường cong xác thực theo độ sâu cây
**Mục đích**: Tìm ra độ sâu tối ưu của cây quyết định để tránh bị học vẹt (Overfitting) hoặc học chưa tới (Underfitting).

```python
depth_range = [2, 4, 6, 8, 10, 12, 15, 18]
train_scores, val_scores = validation_curve(
    RandomForestClassifier(
        n_estimators=70,
        min_samples_split=20,
        min_samples_leaf=8,
        max_features="sqrt",
        class_weight="balanced_subsample",
        random_state=42,
        n_jobs=-1
    ),
    X_train, y_train,
    param_name="max_depth",
    param_range=depth_range,
    cv=3,
    scoring="f1",
    n_jobs=-1
)

train_mean = train_scores.mean(axis=1)
val_mean = val_scores.mean(axis=1)
gap_series = train_mean - val_mean

for d, tr, va, gp in zip(depth_range, train_mean, val_mean, gap_series):
    print(f"Độ sâu {d:2d} | F1 Huấn luyện: {tr:.4f} | F1 Kiểm định: {va:.4f} | Độ lệch: {gp:.4f}")
```

### Giải thích chi tiết từng câu lệnh:
* **`depth_range = [2, 4, 6, 8, 10, 12, 15, 18]`**:
  Thử nghiệm 8 mức độ sâu của cây từ nông (2) đến rất sâu (18).
* **`train_scores, val_scores = validation_curve(..., param_name='max_depth', cv=3, scoring='f1')`**:
  Chạy thuật toán kiểm tra chéo 3 phần với từng mức độ sâu, tính điểm F1 trên tập học và tập kiểm định.
* **`train_mean = train_scores.mean(axis=1); val_mean = val_scores.mean(axis=1)`**:
  Tính điểm trung bình của các lần chạy.
* **`for d, tr, va, gp in zip(...): print(...)`**:
  In ra bảng đối chiếu: Độ sâu, F1 tập học, F1 tập kiểm định và độ chênh lệch giữa hai tập.

> **Ý nghĩa thực tế**: Tóm lại: Cho AI thử làm bài thi với các mức độ phức tạp của não bộ khác nhau để tìm xem mức nào là vừa vặn nhất.

---

## BLOCK 16: Vẽ biểu đồ đường cong xác thực
**Mục đích**: Vẽ hình ảnh minh họa để nhìn thấy trực quan vùng Underfitting, vùng tối ưu và vùng Overfitting.

```python
plt.figure(figsize=(10, 4.5))
plt.plot(depth_range, train_mean, marker="o", linewidth=2, color="#2563eb", label="Điểm F1 tập huấn luyện")
plt.plot(depth_range, val_mean, marker="s", linewidth=2, color="#10b981", label="Điểm F1 kiểm định chéo")
plt.axvline(x=10, color="#ef4444", linestyle="--", linewidth=1.8, label="Độ sâu tối ưu được chọn là 10")
plt.axvspan(2, 4.5, color="#fef3c7", alpha=0.5, label="Vùng dưới khớp")
plt.axvspan(14, 18, color="#fee2e2", alpha=0.45, label="Vùng bắt đầu quá khớp")
plt.title("Đường cong xác thực kiểm soát dưới khớp và quá khớp theo độ sâu cây", fontsize=12, fontweight="bold")
plt.xlabel("Độ sâu tối đa của cây quyết định")
plt.ylabel("Điểm số F1")
plt.legend(loc="lower right")
plt.grid(True, linestyle=":", alpha=0.6)
plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`plt.figure(figsize=(10, 4.5))`**:
  Khởi tạo khung vẽ kích thước 10 x 4.5 inch.
* **`plt.plot(depth_range, train_mean, ..., label='Điểm F1 tập huấn luyện')`**:
  Vẽ đường màu xanh dương biểu thị điểm bài tập về nhà (Train).
* **`plt.plot(depth_range, val_mean, ..., label='Điểm F1 kiểm định chéo')`**:
  Vẽ đường màu xanh lá biểu thị điểm bài thi thử (Validation).
* **`plt.axvline(x=10, color='#ef4444', linestyle='--', ...)`**:
  Vạch một đường đứt nét màu đỏ tại độ sâu = 10, đây là điểm dừng tối ưu.
* **`plt.axvspan(2, 4.5, color='#fef3c7', ...)`**:
  Tô màu vàng nhạt cho vùng độ sâu 2 đến 4 (Vùng Underfitting: học chưa tới).
* **`plt.axvspan(14, 18, color='#fee2e2', ...)`**:
  Tô màu đỏ nhạt cho vùng độ sâu trên 14 (Vùng Overfitting: học vẹt).
* **`plt.show()`**:
  Hiển thị đồ thị.

> **Ý nghĩa thực tế**: Tóm lại: Vẽ đồ thị chỉ ra rõ ràng: không nên để cây quá nông (học dốt) và cũng không để cây quá sâu (học vẹt), mức 10 là đỉnh cao nhất.

---

## BLOCK 17: Huấn luyện mô hình Rừng ngẫu nhiên chính thức
**Mục đích**: Tạo ra và huấn luyện mô hình hoàn chỉnh với các thông số bảo vệ chống học vẹt tốt nhất.

```python
model = RandomForestClassifier(
    n_estimators=220,
    max_depth=10,
    min_samples_split=20,
    min_samples_leaf=8,
    max_features="sqrt",
    ccp_alpha=0.00015,
    oob_score=True,
    class_weight="balanced_subsample",
    random_state=42,
    n_jobs=-1
)
model.fit(X_train, y_train)
print("Đã huấn luyện hoàn tất mô hình rừng ngẫu nhiên 18 đặc trưng.")
print(f"Điểm chính xác nội tại ngoài túi đạt: {model.oob_score_:.4f}")
```

### Giải thích chi tiết từng câu lệnh:
* **`model = RandomForestClassifier(...)`**:
  Khởi tạo mô hình gồm 220 cây quyết định hợp lực bỏ phiếu.
* **`max_depth=10`**:
  Khóa độ sâu tối đa ở mức 10 như đã tìm ra ở Block 16.
* **`min_samples_split=20, min_samples_leaf=8`**:
  Một nút phải có ít nhất 20 mẫu mới được tách đôi, và lá cuối cùng phải có ít nhất 8 mẫu.
* **`max_features='sqrt'`**:
  Mỗi lần chia nhánh chỉ nhìn vào căn bậc hai của 18 đặc trưng (~4 đặc trưng ngẫu nhiên) để các cây không bị giống hệt nhau.
* **`ccp_alpha=0.00015`**:
  Hệ số cắt tỉa cành thừa (Cost-Complexity Pruning) để loại bỏ những quy tắc râu ria vô ích.
* **`oob_score=True`**:
  Bật tính năng tự chấm điểm nội tại bằng những mẫu nằm ngoài túi (Out-of-Bag).
* **`class_weight='balanced_subsample'`**:
  Tự động tăng sức nặng cho nhãn 1 (chiếm 25.9%) để mô hình không thiên vị nhãn 0.
* **`model.fit(X_train, y_train)`**:
  Bắt đầu quá trình huấn luyện AI trên tập 24,960 mẫu.
* **`print(f'Điểm chính xác nội tại ngoài túi đạt: {model.oob_score_:.4f}')`**:
  In ra kết quả chấm điểm khách quan ngoài túi: đạt 90.49%.

> **Ý nghĩa thực tế**: Tóm lại: Đưa AI vào lò luyện với 220 cây quyết định, có đủ luật lệ chống học vẹt và bắt đầu học từ 24,960 ví dụ.

---

## BLOCK 18: Kiểm tra chéo 5 phần và lập bảng đối chiếu Train vs Test
**Mục đích**: Đánh giá toàn diện trên cả tập học, 5 phần thi thử và tập thi độc lập để kiểm chứng độ bền vững của mô hình.

```python
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
cv_results = cross_validate(
    model, X_train, y_train, cv=skf,
    scoring=["accuracy", "precision", "recall", "f1", "roc_auc"],
    n_jobs=-1
)

y_train_pred = model.predict(X_train)
y_train_prob = model.predict_proba(X_train)[:, 1]
y_test_pred = model.predict(X_test)
y_test_prob = model.predict_proba(X_test)[:, 1]

comparison_df = pd.DataFrame({
    "Tập huấn luyện": [
        accuracy_score(y_train, y_train_pred),
        precision_score(y_train, y_train_pred),
        recall_score(y_train, y_train_pred),
        f1_score(y_train, y_train_pred),
        roc_auc_score(y_train, y_train_prob)
    ],
    "Trung bình 5 phần kiểm định": [
        cv_results["test_accuracy"].mean(),
        cv_results["test_precision"].mean(),
        cv_results["test_recall"].mean(),
        cv_results["test_f1"].mean(),
        cv_results["test_roc_auc"].mean()
    ],
    "Tập kiểm thử độc lập": [
        accuracy_score(y_test, y_test_pred),
        precision_score(y_test, y_test_pred),
        recall_score(y_test, y_test_pred),
        f1_score(y_test, y_test_pred),
        roc_auc_score(y_test, y_test_prob)
    ]
}, index=["Độ chính xác tổng thể", "Độ chuẩn xác dương", "Độ phủ phát hiện", "Điểm cân bằng F1", "Diện tích dưới đường cong ROC"])

comparison_df["Độ lệch Huấn luyện và Kiểm thử"] = (
    comparison_df["Tập huấn luyện"] - comparison_df["Tập kiểm thử độc lập"]
)
print("Bảng đối chiếu hiệu năng kiểm soát quá khớp:")
print(comparison_df.round(4).to_string())
```

### Giải thích chi tiết từng câu lệnh:
* **`skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)`**:
  Chia tập huấn luyện làm 5 phần độc lập để thi chéo.
* **`cv_results = cross_validate(..., cv=skf, scoring=...)`**:
  Đo đạc 5 chỉ số trên cả 5 phần thi chéo.
* **`y_train_pred = model.predict(X_train); y_test_pred = model.predict(X_test)`**:
  Cho mô hình dự đoán nhãn trên cả tập học và tập thi độc lập.
* **`comparison_df = pd.DataFrame({ ... })`**:
  Lập bảng so sánh gồm 3 cột: Tập học, Trung bình 5 phần thi chéo, và Tập thi độc lập 6,240 mẫu.
* **`comparison_df['Độ lệch Huấn luyện và Kiểm thử'] = ...`**:
  Tính độ lệch: Nếu độ lệch nhỏ hơn 3% thì mô hình cực kỳ hoàn hảo, không bị quá khớp.
* **`print(comparison_df.round(4).to_string())`**:
  In ra bảng đối chiếu: Độ chính xác đạt 90.72%, điểm F1 đạt 83.75%, độ lệch chỉ quanh mức 1% đến 2%.

> **Ý nghĩa thực tế**: Tóm lại: Cho AI làm bài thi thật trên 6,240 bài toán chưa từng thấy và in ra bảng điểm tổng kết để chứng minh AI hiểu bài thật chứ không học vẹt.

---

## BLOCK 19: Vẽ đường cong ROC và Ma trận nhầm lẫn
**Mục đích**: Trực quan hóa năng lực phân loại của mô hình trên tập kiểm thử độc lập.

```python
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4.6))

fpr, tpr, _ = roc_curve(y_test, y_test_prob)
auc_val = roc_auc_score(y_test, y_test_prob)
ax1.plot(fpr, tpr, color="#2563eb", lw=2.5, label=f"Diện tích ROC đạt {auc_val:.4f}")
ax1.plot([0, 1], [0, 1], color="#9ca3af", linestyle="--")
ax1.set_title("Đường cong ROC trên tập kiểm thử", fontsize=11, fontweight="bold")
ax1.set_xlabel("Tỷ lệ dương tính giả")
ax1.set_ylabel("Tỷ lệ dương tính thật")
ax1.legend(loc="lower right")
ax1.grid(True, linestyle=":", alpha=0.6)

cm = confusion_matrix(y_test, y_test_pred)
im = ax2.imshow(cm, cmap="Blues")
ax2.set_xticks([0, 1])
ax2.set_yticks([0, 1])
ax2.set_xticklabels(["Dự đoán Không gợi ý", "Dự đoán Nên gợi ý"])
ax2.set_yticklabels(["Thực tế Không gợi ý", "Thực tế Nên gợi ý"])
ax2.set_title("Ma trận nhầm lẫn tập kiểm thử", fontsize=11, fontweight="bold")

for i in range(2):
    for j in range(2):
        ax2.text(j, i, f"{cm[i, j]:,}", ha="center", va="center", color="black", fontsize=12, fontweight="bold")

plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4.6))`**:
  Tạo 2 ô đồ thị nằm ngang.
* **`fpr, tpr, _ = roc_curve(y_test, y_test_prob); auc_val = roc_auc_score(...)`**:
  Tính tỷ lệ đoán trúng (TPR) và đoán nhầm (FPR) ở các ngưỡng xác suất khác nhau.
* **`ax1.plot(fpr, tpr, ..., label=f'Diện tích ROC đạt {auc_val:.4f}')`**:
  Ô 1: Vẽ đường cong ROC. Diện tích đạt 0.9730 (gần mức tuyệt đối 1.0), chứng minh khả năng phân tách bài nên gợi ý và không nên gợi ý là xuất sắc.
* **`cm = confusion_matrix(y_test, y_test_pred)`**:
  Tính ma trận nhầm lẫn gồm 4 ô: Đoán Đúng là Đúng, Đoán Sai là Sai, Đoán Nhầm Đúng thành Sai, Đoán Nhầm Sai thành Đúng.
* **`im = ax2.imshow(cm, cmap='Blues')`**:
  Ô 2: Hiển thị ma trận nhầm lẫn dạng bản đồ nhiệt màu xanh lam.
* **`for i in range(2): for j in range(2): ax2.text(...)`**:
  In con số cụ thể vào từng ô trong ma trận nhầm lẫn để người xem dễ nhìn.

> **Ý nghĩa thực tế**: Tóm lại: Xuất 2 biểu đồ chứng minh AI thông minh: một đồ thị đo độ tinh mắt (ROC đạt 97.3%) và một bảng thống kê số câu đoán trúng và đoán trượt.

---

## BLOCK 20: Phân tích mức độ đóng góp của 18 đặc trưng
**Mục đích**: Xem mô hình coi trọng yếu tố nào nhất khi quyết định gợi ý bài tập.

```python
importances = pd.Series(model.feature_importances_ * 100, index=FEATURES_18).sort_values(ascending=True)
print("Tỷ trọng đóng góp của 18 đặc trưng theo phần trăm:")
for feat_name, val in importances.sort_values(ascending=False).items():
    print(f"{feat_name:34s}: {val:.2f}%")

plt.figure(figsize=(10.5, 6.2))
bars = plt.barh(importances.index, importances.values, color="#10b981", edgecolor="#047857")
plt.title("Mức độ đóng góp cân bằng của 18 đặc trưng trong mô hình mới", fontsize=12, fontweight="bold")
plt.xlabel("Tỷ trọng đóng góp phần trăm")
for bar in bars:
    w = bar.get_width()
    plt.text(w + 0.15, bar.get_y() + bar.get_height()/2, f"{w:.2f}%", va="center", fontsize=9)
plt.xlim(0, max(importances.values) * 1.15)
plt.grid(axis="x", linestyle=":", alpha=0.6)
plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`importances = pd.Series(model.feature_importances_ * 100, index=FEATURES_18)...`**:
  Lấy tỷ lệ phần trăm đóng góp của từng đặc trưng trong 220 cây quyết định.
* **`for feat_name, val in importances.sort_values(ascending=False).items(): print(...)`**:
  In danh sách tỷ trọng đóng góp từ cao xuống thấp.
* **`bars = plt.barh(importances.index, importances.values, ...)`**:
  Vẽ biểu đồ thanh ngang biểu diễn mức đóng góp: Dẫn đầu là độ lệch độ khó (13.92%) và điều kiện tiên quyết (11.07%), tiếp theo là độ phức tạp câu lệnh, tỷ lệ trượt, các bài đang làm dở...
* **`plt.show()`**:
  Hiển thị biểu đồ.

> **Ý nghĩa thực tế**: Tóm lại: Mở bộ não của AI ra xem: nó quan tâm nhất đến việc bài tập có vừa sức học viên không, sau đó mới xét đến độ khó câu lệnh và bài đang làm dở.

---

## BLOCK 21: Hàm tổng hợp chỉ số chủ đề khi suy diễn
**Mục đích**: Xử lý tình huống thực tế khi học viên mở trang gợi ý: tra cứu xem học viên đã làm những gì trong các chủ đề của bài tập ứng viên.

```python
def aggregate_inference_topic_metrics(p_topics, t_history, prior_fail):
    fail_rates, cov_ratios, weak_flags, days_list, syn_rates, tim_rates = [], [], [], [], [], []
    for t in p_topics:
        if t in t_history:
            st = t_history[t]
            sm_fail = bayesian_smooth_rate(st["fails"], st["attempts"], prior_fail, m=5.0)
            cov = round(st["solved"] / max(1, topic_problem_counts.get(t, 10)), 3)
            fail_rates.append(sm_fail)
            cov_ratios.append(cov)
            weak_flags.append(1.0 if sm_fail >= 0.50 else 0.0)
            days_list.append(st["days_idle"])
            syn_rates.append(st["syntax_rate"])
            tim_rates.append(st["timeout_rate"])
        else:
            sm_fail = bayesian_smooth_rate(0, 0, prior_fail, m=5.0)
            fail_rates.append(sm_fail)
            cov_ratios.append(0.0)
            weak_flags.append(1.0 if sm_fail >= 0.50 else 0.0)
            days_list.append(14)
            syn_rates.append(round(prior_fail * 0.25, 3))
            tim_rates.append(round(prior_fail * 0.15, 3))
    return {
        "student_topic_fail_rate": round(float(np.mean(fail_rates)), 3),
        "student_topic_coverage_ratio": round(float(np.mean(cov_ratios)), 3),
        "weak_topic_overlap_ratio": round(float(np.mean(weak_flags)), 3),
        "days_since_last_practice_topic": int(np.min(days_list)),
        "student_topic_syntax_error_rate": round(float(np.mean(syn_rates)), 3),
        "student_topic_timeout_rate": round(float(np.mean(tim_rates)), 3)
    }
```

### Giải thích chi tiết từng câu lệnh:
* **`def aggregate_inference_topic_metrics(p_topics, t_history, prior_fail):`**:
  Nhận danh sách chủ đề của bài, lịch sử làm bài của học viên và tỷ lệ sai nền tảng.
* **`for t in p_topics:`**:
  Duyệt qua từng chủ đề của bài:
* **`if t in t_history:`**:
  Nếu học viên đã từng làm chủ đề này: lấy số lần làm, số lần sai để tính tỷ lệ làm trơn Bayes, tính độ phủ, cờ chủ đề yếu, số ngày nghỉ, lỗi cú pháp, lỗi quá thời gian.
* **`else:`**:
  Nếu đây là CHỦ ĐỀ MỚI TINH chưa từng làm: tự động áp dụng công thức Bayes gán tỷ lệ sai bằng đúng mức sai nền tảng prior_fail, độ phủ = 0, số ngày nghỉ mặc định 14 ngày.
* **`return { ... }`**:
  Trả về trung bình các chỉ số chủ đề của bài tập đó.

> **Ý nghĩa thực tế**: Tóm lại: Đóng vai trò thư ký tra cứu: tra xem học viên này đối với các chủ đề của bài tập ứng viên thì học hành ra sao, nếu gặp chủ đề mới thì xử lý khéo léo để không bị lỗi.

---

## BLOCK 22: Hàm xây dựng 18 đặc trưng cho toàn bộ bài tập ứng viên
**Mục đích**: Chuẩn bị sẵn ma trận 18 cột cho toàn bộ các bài tập trong kho để chuẩn bị đưa vào mô hình chấm điểm.

```python
def build_inference_features(student_profile, candidate_problems):
    rows = []
    skill = student_profile["student_skill_score"]
    prior_fail = student_profile["base_fail_prior"]
    recent_form = student_profile["student_recent_form_rate"]
    t_history = student_profile["topic_stats"]
    p_attempts = student_profile.get("problem_attempts", {})

    for p in candidate_problems:
        pid = p["problem_id"]
        if pid in student_profile.get("solved_problem_ids", set()):
            continue
        t_metrics = aggregate_inference_topic_metrics(p["topics"], t_history, prior_fail)
        comp_score = p["problem_query_complexity_score"]
        diff_lvl = p["difficulty_level"]
        effective_diff = round(0.55 * diff_lvl + 0.45 * (comp_score / 3.33), 2)
        p_state = p_attempts.get(pid, None)

        rows.append({
            "problem_meta": p,
            **t_metrics,
            "prerequisites_met": check_dynamic_prerequisites(skill, comp_score, diff_lvl),
            "is_in_progress": 1 if p_state else 0,
            "problem_failed_submit_count": p_state["failed_submits"] if p_state else 0,
            "problem_best_pass_ratio": p_state["best_pass_ratio"] if p_state else 0.0,
            "problem_run_to_submit_ratio": p_state["run_to_submit_ratio"] if p_state else 0.0,
            "hours_since_last_attempt_problem": p_state["hours_ago"] if p_state else 168,
            "student_skill_score": skill,
            "student_recent_form_rate": recent_form,
            "problem_difficulty_level": diff_lvl,
            "difficulty_gap": round(effective_diff - skill, 2),
            "problem_query_complexity_score": comp_score,
            "problem_expected_fail_rate": p["problem_expected_fail_rate"]
        })
    return pd.DataFrame(rows)
```

### Giải thích chi tiết từng câu lệnh:
* **`def build_inference_features(student_profile, candidate_problems):`**:
  Nhận hồ sơ học viên và danh sách tất cả bài tập trong kho.
* **`for p in candidate_problems:`**:
  Duyệt qua từng bài tập:
* **`if pid in student_profile.get('solved_problem_ids', set()): continue`**:
  NẾU HỌC VIÊN ĐÃ GIẢI ĐÚNG BÀI NÀY RỒI: Bỏ qua ngay lập tức! (Không bao giờ gợi ý bài đã giải xong).
* **`t_metrics = aggregate_inference_topic_metrics(...)`**:
  Gọi hàm ở Block 21 để lấy chỉ số chủ đề.
* **`p_state = p_attempts.get(pid, None)`**:
  Kiểm tra xem học viên có đang làm dở bài này không: nếu có thì lấy số lần nộp sai, tỷ lệ testcase đã qua, nếu không thì gán mặc định.
* **`rows.append({ ... })`**:
  Gom đủ 18 giá trị đặc trưng cho bài tập này vào danh sách.
* **`return pd.DataFrame(rows)`**:
  Trả về bảng dữ liệu gồm tất cả các bài tập chưa giải sẵn sàng để AI chấm điểm.

> **Ý nghĩa thực tế**: Tóm lại: Lọc bỏ những bài đã làm xong, sau đó tính toán đầy đủ 18 chỉ số cho từng bài tập còn lại trong kho.

---

## BLOCK 23: Thuật toán chọn 5 bài tập cân bằng đa mục tiêu
**Mục đích**: Chấm điểm toàn bộ bài tập và chọn ra đúng 5 bài đóng 5 vai trò sư phạm bổ trợ nhau.

```python
def recommend_top5_balanced(student_profile, candidate_problems, rf_model):
    inf_df = build_inference_features(student_profile, candidate_problems)
    probs = rf_model.predict_proba(inf_df[FEATURES_18])[:, 1]
    inf_df["match_score"] = (probs * 100).round(1)
    inf_df = inf_df.sort_values("match_score", ascending=False).reset_index(drop=True)

    selected = []
    used_ids = set()

    role_rules = [
        ("Khắc phục điểm yếu trọng tâm", lambda r: r["is_in_progress"] == 0 and r["weak_topic_overlap_ratio"] >= 0.5 and r["prerequisites_met"] == 1),
        ("Bổ trợ kỹ năng chủ đề yếu", lambda r: r["is_in_progress"] == 0 and r["student_topic_fail_rate"] >= 0.45 and r["difficulty_gap"] <= 0.4),
        ("Hoàn thành bài tập đang làm dở", lambda r: r["is_in_progress"] == 1),
        ("Ôn tập ngắt quãng chống quên", lambda r: r["is_in_progress"] == 0 and r["days_since_last_practice_topic"] >= 10 and r["weak_topic_overlap_ratio"] < 0.5),
        ("Thử thách nâng tầm năng lực", lambda r: r["is_in_progress"] == 0 and 0.1 <= r["difficulty_gap"] <= 0.65 and r["prerequisites_met"] == 1)
    ]

    for role_label, cond_fn in role_rules:
        for _, row in inf_df.iterrows():
            pid = row["problem_meta"]["problem_id"]
            if pid not in used_ids and cond_fn(row):
                used_ids.add(pid)
                selected.append((role_label, row))
                break

    for _, row in inf_df.iterrows():
        if len(selected) >= 5:
            break
        pid = row["problem_meta"]["problem_id"]
        if pid not in used_ids:
            used_ids.add(pid)
            selected.append(("Gợi ý tối ưu bổ sung", row))

    return selected
```

### Giải thích chi tiết từng câu lệnh:
* **`def recommend_top5_balanced(student_profile, candidate_problems, rf_model):`**:
  Hàm gợi ý chính nhận hồ sơ học viên, kho bài tập và mô hình AI.
* **`inf_df = build_inference_features(...)`**:
  Lấy bảng 18 đặc trưng từ Block 22.
* **`probs = rf_model.predict_proba(inf_df[FEATURES_18])[:, 1]`**:
  Cho mô hình AI dự đoán xác suất phù hợp cho từng bài.
* **`inf_df['match_score'] = (probs * 100).round(1)`**:
  Quy đổi xác suất thành điểm số phù hợp trên thang 100 điểm và sắp xếp giảm dần.
* **`role_rules = [ ... ]`**:
  Định nghĩa 5 vai trò sư phạm tương ứng với 5 mục tiêu học tập:
* **`1. Khắc phục điểm yếu trọng tâm`**:
  Ưu tiên bài thuộc chủ đề yếu mà học viên có đủ kiến thức nền tảng để sửa sai.
* **`2. Bổ trợ kỹ năng chủ đề yếu`**:
  Chọn bài cùng chủ đề yếu nhưng có độ khó vừa sức hơn để luyện tập lại kỹ năng.
* **`3. Hoàn thành bài đang làm dở`**:
  Chọn bài học viên đã từng thử sức nhưng chưa hoàn thành dứt điểm.
* **`4. Ôn tập ngắt quãng chống quên`**:
  Chọn bài thuộc chủ đề học viên đã làm tốt nhưng đã lâu (> 10 ngày) chưa đụng lại.
* **`5. Thử thách nâng tầm năng lực`**:
  Chọn bài hơi khó hơn một chút (độ lệch 0.1 đến 0.65) để bứt phá giới hạn.
* **`for role_label, cond_fn in role_rules: ...`**:
  Duyệt tìm bài có điểm phù hợp cao nhất thỏa mãn từng vai trò và thêm vào danh sách kết quả.
* **`return selected`**:
  Trả về đúng 5 bài tập tối ưu.

> **Ý nghĩa thực tế**: Tóm lại: Chấm điểm tất cả các bài, sau đó chọn ra 5 bài ứng với 5 nhiệm vụ khác nhau: trị điểm yếu, rèn kỹ năng, giải quyết bài bế tắc, ôn bài cũ và bài thử thách.

---

## BLOCK 24: Chạy thử nghiệm gợi ý cho học viên Nguyễn Minh Khoa
**Mục đích**: Giả lập một học viên thực tế để chạy thử toàn bộ quy trình từ đầu đến cuối.

```python
medium_candidates = [
    p["problem_id"] for p in catalog
    if p["problem_id"] > 10 and p["difficulty"] == "MEDIUM" and 3.0 <= p["problem_query_complexity_score"] <= 4.6
]
in_prog_id_1 = medium_candidates[0]
in_prog_id_2 = medium_candidates[1]

mock_student = {
    "name": "Nguyễn Minh Khoa",
    "student_skill_score": 1.85,
    "base_fail_prior": 0.38,
    "student_recent_form_rate": 0.65,
    "solved_problem_ids": {1, 2, 3},
    "topic_stats": {
        "JOIN": {"fails": 9, "attempts": 12, "solved": 2, "days_idle": 6, "syntax_rate": 0.32, "timeout_rate": 0.25},
        "GROUP BY": {"fails": 6, "attempts": 10, "solved": 3, "days_idle": 15, "syntax_rate": 0.28, "timeout_rate": 0.15},
        "BASIC": {"fails": 1, "attempts": 10, "solved": 8, "days_idle": 18, "syntax_rate": 0.08, "timeout_rate": 0.02},
        "FILTERING": {"fails": 2, "attempts": 9, "solved": 6, "days_idle": 12, "syntax_rate": 0.10, "timeout_rate": 0.04}
    },
    "problem_attempts": {
        in_prog_id_1: {"failed_submits": 2, "best_pass_ratio": 0.85, "run_to_submit_ratio": 2.5, "hours_ago": 12},
        in_prog_id_2: {"failed_submits": 3, "best_pass_ratio": 0.70, "run_to_submit_ratio": 1.8, "hours_ago": 24}
    }
}

top5_recs = recommend_top5_balanced(mock_student, catalog, model)
print(f"Danh sách 5 bài tập gợi ý cho học viên {mock_student['name']}:")
for idx, (role_name, row_data) in enumerate(top5_recs, start=1):
    p_meta = row_data["problem_meta"]
    print(f"{idx}. Vai trò {role_name}: {p_meta['title']} | Độ khó: {p_meta['difficulty']} | Độ phức tạp SQL: {p_meta['problem_query_complexity_score']} | Điểm phù hợp: {row_data['match_score']} trên 100")
```

### Giải thích chi tiết từng câu lệnh:
* **`medium_candidates = [ ... ]`**:
  Tìm các bài tập mức Trung bình trong kho để gán làm bài đang làm dở cho học viên.
* **`mock_student = { ... }`**:
  Tạo hồ sơ học viên Nguyễn Minh Khoa: năng lực 1.85, đang yếu phần JOIN và GROUP BY, đã giải đúng bài 1, 2, 3 và đang làm dở 2 bài tập.
* **`top5_recs = recommend_top5_balanced(mock_student, catalog, model)`**:
  Gọi hàm gợi ý ở Block 23.
* **`for idx, (role_name, row_data) in enumerate(top5_recs, start=1): print(...)`**:
  In ra màn hình kết quả 5 bài tập kèm vai trò sư phạm, độ khó và điểm số phù hợp trên 100.

> **Ý nghĩa thực tế**: Tóm lại: Bấm nút chạy thử cho một học viên thật xem hệ thống chọn ra 5 bài gì.

---

## BLOCK 25: Vẽ biểu đồ xếp hạng 5 bài tập gợi ý
**Mục đích**: Vẽ biểu đồ trực quan kết quả 5 bài tập gợi ý cho học viên nhìn thấy trên màn hình.

```python
labels = [f"{r[0]}: {r[1]['problem_meta']['title'][:28]}" for r in top5_recs]
scores = [r[1]["match_score"] for r in top5_recs]
colors = ["#ef4444", "#f59e0b", "#8b5cf6", "#3b82f6", "#10b981"]

plt.figure(figsize=(10.5, 4.5))
bars = plt.barh(labels[::-1], scores[::-1], color=colors[::-1], edgecolor="black", height=0.58)
plt.xlim(0, 110)
plt.xlabel("Điểm số phù hợp trên thang 100")
plt.title(f"Bảng xếp hạng 5 bài tập gợi ý cho học viên {mock_student['name']}", fontsize=12, fontweight="bold")
for bar in bars:
    w = bar.get_width()
    plt.text(w + 1.2, bar.get_y() + bar.get_height()/2, f"{w:.1f} điểm", va="center", fontweight="bold")
plt.grid(axis="x", linestyle=":", alpha=0.6)
plt.tight_layout()
plt.show()
```

### Giải thích chi tiết từng câu lệnh:
* **`labels = [f'{r[0]}: {r[1]["problem_meta"]["title"][:28]}' for r in top5_recs]`**:
  Tạo nhãn gồm vai trò sư phạm và tên bài tập rút gọn.
* **`scores = [r[1]['match_score'] for r in top5_recs]`**:
  Lấy điểm số phù hợp của 5 bài (từ 88 đến 98 điểm).
* **`colors = ['#ef4444', '#f59e0b', '#8b5cf6', '#3b82f6', '#10b981']`**:
  Gán 5 màu sắc khác nhau cho 5 vai trò sư phạm.
* **`bars = plt.barh(labels[::-1], scores[::-1], ...)`**:
  Vẽ biểu đồ thanh ngang từ dưới lên trên.
* **`for bar in bars: plt.text(...)`**:
  Ghi rõ con số điểm lên từng thanh biểu đồ.
* **`plt.show()`**:
  Hiển thị biểu đồ xếp hạng.

> **Ý nghĩa thực tế**: Tóm lại: Vẽ bảng xếp hạng 5 thanh màu đẹp mắt thể hiện 5 bài tập được đề xuất.

---

## BLOCK 26: Đóng gói và lưu trữ mô hình ra tệp tin
**Mục đích**: Lưu toàn bộ sản phẩm hoàn thiện thành tệp nhị phân để Backend nạp vào phục vụ người dùng thực tế.

```python
MODEL_PATH = r"d:\PROJECT\SHAWNIX-SEEQL\.vscode\recommendation_ml\rf_recommender_v2.joblib"
DATASET_PATH = r"d:\PROJECT\SHAWNIX-SEEQL\.vscode\recommendation_ml\dataset_recommendation_v2.csv"

joblib.dump({
    "model": model,
    "features": FEATURES_18,
    "bayesian_m": 5.0,
    "topic_problem_counts": topic_problem_counts
}, MODEL_PATH)
df.to_csv(DATASET_PATH, index=False, encoding="utf-8")

print("Đã hoàn tất toàn bộ quy trình xây dựng và huấn luyện lại mô hình.")
print(f"Đã lưu tệp mô hình tại: {MODEL_PATH}")
print(f"Đã lưu tập dữ liệu tương tác tại: {DATASET_PATH}")
```

### Giải thích chi tiết từng câu lệnh:
* **`MODEL_PATH = ...`**:
  Đường dẫn lưu tệp mô hình rf_recommender_v2.joblib.
* **`DATASET_PATH = ...`**:
  Đường dẫn lưu tập dữ liệu tương tác dataset_recommendation_v2.csv.
* **`joblib.dump({ ... }, MODEL_PATH)`**:
  Đóng gói mô hình Rừng ngẫu nhiên, danh sách 18 đặc trưng, hệ số m=5.0 và số lượng bài theo chủ đề thành 1 tệp tin duy nhất.
* **`df.to_csv(DATASET_PATH, index=False, encoding='utf-8')`**:
  Lưu 31,200 dòng dữ liệu vào tệp CSV để tiện tra cứu hoặc phân tích sau này.
* **`print('Đã hoàn tất toàn bộ quy trình xây dựng và huấn luyện lại mô hình.')`**:
  In thông báo kết thúc thành công tốt đẹp.

> **Ý nghĩa thực tế**: Tóm lại: Đóng gói toàn bộ bộ não của AI vào một chiếc USB ảo (tệp .joblib) để cắm vào máy chủ backend là chạy được ngay.

---

