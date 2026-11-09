---
title: "Tính lượng nước mưa đọng lại"
slug: "tinh-luong-nuoc-mua-dong-lai"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Heights`

| Column Name | Type |
| :--- | :--- |
| id | int |
| height | int |

`id` là khóa chính (cột có các giá trị duy nhất) của bảng này và được đảm bảo là các số nguyên tăng dần liên tiếp.  
Mỗi dòng của bảng này biểu diễn độ cao (`height`) của một cột địa hình tại vị trí `id`. Mỗi cột có độ rộng bằng `1` đơn vị.

Hãy viết một giải pháp SQL để tính tổng lượng nước mưa có thể bị giữ lại (đọng lại) giữa các cột địa hình sau một cơn mưa lớn.

Trả về bảng kết quả gồm cột `total_trapped_water` chứa tổng lượng nước mưa đọng lại. Thứ tự dòng bất kỳ.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Heights`:

| id | height |
| :--- | :--- |
| 1 | 0 |
| 2 | 1 |
| 3 | 0 |
| 4 | 2 |
| 5 | 1 |
| 6 | 0 |
| 7 | 1 |
| 8 | 3 |
| 9 | 2 |
| 10 | 1 |
| 11 | 2 |
| 12 | 1 |

#### Kết quả đầu ra (Output):

| total_trapped_water |
| :--- |
| 6 |

#### Giải thích:

Biểu đồ địa hình biểu diễn độ cao các cột lần lượt là `[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]`.  
- Tại vị trí id = 3 (height = 0): Cột cao nhất bên trái là 1, bên phải là 3 -> Lượng nước = min(1, 3) - 0 = 1.  
- Tại vị trí id = 5 (height = 1): Cột cao nhất bên trái là 2, bên phải là 3 -> Lượng nước = min(2, 3) - 1 = 1.  
- Tại vị trí id = 6 (height = 0): Cột cao nhất bên trái là 2, bên phải là 3 -> Lượng nước = min(2, 3) - 0 = 2.  
- Tại vị trí id = 7 (height = 1): Cột cao nhất bên trái là 2, bên phải là 3 -> Lượng nước = min(2, 3) - 1 = 1.  
- Tại vị trí id = 10 (height = 1): Cột cao nhất bên trái là 3, bên phải là 2 -> Lượng nước = min(3, 2) - 1 = 1.  
Tổng lượng nước mưa đọng lại là: 1 + 1 + 2 + 1 + 1 = 6 đơn vị.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        id,
        height,
        MAX(height) OVER (ORDER BY id ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS l,
        MAX(height) OVER (ORDER BY id DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS r
    FROM Heights
)
SELECT
    COALESCE(SUM(LEAST(l, r) - height), 0) AS total_trapped_water
FROM T;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [id],
        [height],
        MAX([height]) OVER (ORDER BY [id] ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS l,
        MAX([height]) OVER (ORDER BY [id] DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS r
    FROM [Heights]
)
SELECT
    COALESCE(SUM(CASE WHEN l < r THEN l ELSE r END - [height]), 0) AS total_trapped_water
FROM T;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Heights (
    id INT,
    height INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Heights')
CREATE TABLE [Heights] (
    [id] INT,
    [height] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Heights (id, height) VALUES (1, 0);
INSERT INTO Heights (id, height) VALUES (2, 1);
INSERT INTO Heights (id, height) VALUES (3, 0);
INSERT INTO Heights (id, height) VALUES (4, 2);
INSERT INTO Heights (id, height) VALUES (5, 1);
INSERT INTO Heights (id, height) VALUES (6, 0);
INSERT INTO Heights (id, height) VALUES (7, 1);
INSERT INTO Heights (id, height) VALUES (8, 3);
INSERT INTO Heights (id, height) VALUES (9, 2);
INSERT INTO Heights (id, height) VALUES (10, 1);
INSERT INTO Heights (id, height) VALUES (11, 2);
INSERT INTO Heights (id, height) VALUES (12, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (7, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (8, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (9, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (10, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (11, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (12, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Heights (id, height) VALUES (1, 4);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 0);
INSERT INTO Heights (id, height) VALUES (4, 3);
INSERT INTO Heights (id, height) VALUES (5, 2);
INSERT INTO Heights (id, height) VALUES (6, 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 5);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 5);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 3);
INSERT INTO Heights (id, height) VALUES (2, 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 1);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 3);
INSERT INTO Heights (id, height) VALUES (4, 4);
INSERT INTO Heights (id, height) VALUES (5, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 5);
INSERT INTO Heights (id, height) VALUES (2, 4);
INSERT INTO Heights (id, height) VALUES (3, 3);
INSERT INTO Heights (id, height) VALUES (4, 2);
INSERT INTO Heights (id, height) VALUES (5, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 3);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 3);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 3);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 3);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 0);
INSERT INTO Heights (id, height) VALUES (4, 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 0);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 0);
INSERT INTO Heights (id, height) VALUES (4, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 2);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 2);
INSERT INTO Heights (id, height) VALUES (4, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 2);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 2);
INSERT INTO Heights (id, height) VALUES (4, 0);
INSERT INTO Heights (id, height) VALUES (5, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 5);
INSERT INTO Heights (id, height) VALUES (2, 1);
INSERT INTO Heights (id, height) VALUES (3, 2);
INSERT INTO Heights (id, height) VALUES (4, 1);
INSERT INTO Heights (id, height) VALUES (5, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 0);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 10);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 5);
INSERT INTO Heights (id, height) VALUES (4, 0);
INSERT INTO Heights (id, height) VALUES (5, 10);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 10);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 10);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 1);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 1);
INSERT INTO Heights (id, height) VALUES (4, 2);
INSERT INTO Heights (id, height) VALUES (5, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 6);
INSERT INTO Heights (id, height) VALUES (2, 4);
INSERT INTO Heights (id, height) VALUES (3, 2);
INSERT INTO Heights (id, height) VALUES (4, 0);
INSERT INTO Heights (id, height) VALUES (5, 3);
INSERT INTO Heights (id, height) VALUES (6, 2);
INSERT INTO Heights (id, height) VALUES (7, 0);
INSERT INTO Heights (id, height) VALUES (8, 3);
INSERT INTO Heights (id, height) VALUES (9, 1);
INSERT INTO Heights (id, height) VALUES (10, 4);
INSERT INTO Heights (id, height) VALUES (11, 5);
INSERT INTO Heights (id, height) VALUES (12, 3);
INSERT INTO Heights (id, height) VALUES (13, 2);
INSERT INTO Heights (id, height) VALUES (14, 7);
INSERT INTO Heights (id, height) VALUES (15, 5);
INSERT INTO Heights (id, height) VALUES (16, 3);
INSERT INTO Heights (id, height) VALUES (17, 0);
INSERT INTO Heights (id, height) VALUES (18, 1);
INSERT INTO Heights (id, height) VALUES (19, 2);
INSERT INTO Heights (id, height) VALUES (20, 1);
INSERT INTO Heights (id, height) VALUES (21, 3);
INSERT INTO Heights (id, height) VALUES (22, 0);
INSERT INTO Heights (id, height) VALUES (23, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 6);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (7, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (8, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (9, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (10, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (11, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (12, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (13, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (14, 7);
INSERT INTO [Heights] ([id], [height]) VALUES (15, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (16, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (17, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (18, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (19, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (20, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (21, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (22, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (23, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 0);
INSERT INTO Heights (id, height) VALUES (2, 1);
INSERT INTO Heights (id, height) VALUES (3, 2);
INSERT INTO Heights (id, height) VALUES (4, 3);
INSERT INTO Heights (id, height) VALUES (5, 4);
INSERT INTO Heights (id, height) VALUES (6, 5);
INSERT INTO Heights (id, height) VALUES (7, 4);
INSERT INTO Heights (id, height) VALUES (8, 3);
INSERT INTO Heights (id, height) VALUES (9, 2);
INSERT INTO Heights (id, height) VALUES (10, 1);
INSERT INTO Heights (id, height) VALUES (11, 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (7, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (8, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (9, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (10, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (11, 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 5);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 0);
INSERT INTO Heights (id, height) VALUES (4, 0);
INSERT INTO Heights (id, height) VALUES (5, 0);
INSERT INTO Heights (id, height) VALUES (6, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 1);
INSERT INTO Heights (id, height) VALUES (2, 0);
INSERT INTO Heights (id, height) VALUES (3, 1);
INSERT INTO Heights (id, height) VALUES (4, 0);
INSERT INTO Heights (id, height) VALUES (5, 1);
INSERT INTO Heights (id, height) VALUES (6, 0);
INSERT INTO Heights (id, height) VALUES (7, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (7, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 100);
INSERT INTO Heights (id, height) VALUES (2, 50);
INSERT INTO Heights (id, height) VALUES (3, 20);
INSERT INTO Heights (id, height) VALUES (4, 50);
INSERT INTO Heights (id, height) VALUES (5, 100);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 100);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 50);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 20);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 50);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 100);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 3);
INSERT INTO Heights (id, height) VALUES (2, 1);
INSERT INTO Heights (id, height) VALUES (3, 2);
INSERT INTO Heights (id, height) VALUES (4, 4);
INSERT INTO Heights (id, height) VALUES (5, 0);
INSERT INTO Heights (id, height) VALUES (6, 1);
INSERT INTO Heights (id, height) VALUES (7, 3);
INSERT INTO Heights (id, height) VALUES (8, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (7, 3);
INSERT INTO [Heights] ([id], [height]) VALUES (8, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 4);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 4);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 5);
INSERT INTO Heights (id, height) VALUES (2, 2);
INSERT INTO Heights (id, height) VALUES (3, 1);
INSERT INTO Heights (id, height) VALUES (4, 2);
INSERT INTO Heights (id, height) VALUES (5, 1);
INSERT INTO Heights (id, height) VALUES (6, 5);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 5);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (5, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (6, 5);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Heights (id, height) VALUES (1, 2);
INSERT INTO Heights (id, height) VALUES (2, 1);
INSERT INTO Heights (id, height) VALUES (3, 0);
INSERT INTO Heights (id, height) VALUES (4, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Heights] ([id], [height]) VALUES (1, 2);
INSERT INTO [Heights] ([id], [height]) VALUES (2, 1);
INSERT INTO [Heights] ([id], [height]) VALUES (3, 0);
INSERT INTO [Heights] ([id], [height]) VALUES (4, 2);
```
