---
title: "Xây dựng phương trình đại số"
slug: "xay-dung-phuong-trinh-dai-so"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Terms`

| Column Name | Type |
| :--- | :--- |
| power | int |
| factor | int |

`power` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về một số hạng của phương trình đại số:
- `power` là số mũ (bậc), là một số nguyên trong khoảng `[0, 100]`.
- `factor` là hệ số, là một số nguyên khác 0 trong khoảng `[-100, 100]`.

Viết một giải pháp SQL để xây dựng chuỗi phương trình đại số một ẩn `X` từ bảng `Terms` tuân theo các quy tắc sau:
1. Chuỗi bắt đầu bằng dấu của hệ số đầu tiên (`+` nếu dương, `-` nếu âm).
2. Các số hạng được sắp xếp theo số mũ `power` theo thứ tự **giảm dần**.
3. Đối với mỗi số hạng:
   - Nếu `power = 0`: biểu diễn là dấu kèm hệ số, ví dụ `+4` hoặc `-3`.
   - Nếu `power = 1`: biểu diễn là dấu kèm hệ số theo sau bởi chữ `X`, ví dụ `+4X` hoặc `-3X`.
   - Nếu `power > 1`: biểu diễn là dấu kèm hệ số theo sau bởi `X^power`, ví dụ `+4X^2` hoặc `-3X^5`.
4. Cuối chuỗi luôn có ký tự `=0`.

Bảng `Terms` được đảm bảo có ít nhất một số hạng.

Trả về bảng kết quả với cột `equation`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Terms`:

| power | factor |
| :--- | :--- |
| 2 | 1 |
| 1 | -4 |
| 0 | 2 |

#### Kết quả đầu ra (Output):

| equation |
| :--- |
| +1X^2-4X+2=0 |

#### Giải thích:

- Số hạng với power = 2 và factor = 1: `+1X^2`.
- Số hạng với power = 1 và factor = -4: `-4X`.
- Số hạng với power = 0 và factor = 2: `+2`.
- Ghép lại theo thứ tự power giảm dần: `+1X^2-4X+2=0`.

---

### Ví dụ minh họa 2 (Example 2)

#### Dữ liệu đầu vào (Input):

Bảng `Terms`:

| power | factor |
| :--- | :--- |
| 4 | -4 |
| 2 | 1 |
| 1 | -1 |

#### Kết quả đầu ra (Output):

| equation |
| :--- |
| -4X^4+1X^2-1X=0 |

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT CONCAT(
    GROUP_CONCAT(
        CONCAT(
            IF(factor > 0, CONCAT('+', factor), factor),
            CASE
                WHEN power = 0 THEN ''
                WHEN power = 1 THEN 'X'
                ELSE CONCAT('X^', power)
            END
        )
        ORDER BY power DESC
        SEPARATOR ''
    ),
    '=0'
) AS equation
FROM Terms;
```

```sql:solution:mssql
SELECT
    STRING_AGG(
        CONCAT(
            CASE WHEN [factor] > 0 THEN '+' + CAST([factor] AS VARCHAR(20)) ELSE CAST([factor] AS VARCHAR(20)) END,
            CASE
                WHEN [power] = 0 THEN ''
                WHEN [power] = 1 THEN 'X'
                ELSE 'X^' + CAST([power] AS VARCHAR(20))
            END
        ),
        ''
    ) WITHIN GROUP (ORDER BY [power] DESC) + '=0' AS equation
FROM [Terms];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Terms (
    power INT,
    factor INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Terms')
CREATE TABLE [Terms] (
    [power] INT,
    [factor] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Terms (power, factor) VALUES (2, 1);
INSERT INTO Terms (power, factor) VALUES (1, -4);
INSERT INTO Terms (power, factor) VALUES (0, 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -4);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Terms (power, factor) VALUES (4, -4);
INSERT INTO Terms (power, factor) VALUES (2, 1);
INSERT INTO Terms (power, factor) VALUES (1, -1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (4, -4);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -1);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (0, 5);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 5);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (0, -7);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (0, -7);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (1, 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (1, -8);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -8);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (3, 10);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (3, 10);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (5, -15);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (5, -15);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (10, 2);
INSERT INTO Terms (power, factor) VALUES (5, -3);
INSERT INTO Terms (power, factor) VALUES (0, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (10, 2);
INSERT INTO [Terms] ([power], [factor]) VALUES (5, -3);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (0, 1);
INSERT INTO Terms (power, factor) VALUES (3, 1);
INSERT INTO Terms (power, factor) VALUES (1, 1);
INSERT INTO Terms (power, factor) VALUES (2, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (3, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (3, 5);
INSERT INTO Terms (power, factor) VALUES (2, 4);
INSERT INTO Terms (power, factor) VALUES (1, 3);
INSERT INTO Terms (power, factor) VALUES (0, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (3, 5);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 4);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 3);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (3, -5);
INSERT INTO Terms (power, factor) VALUES (2, -4);
INSERT INTO Terms (power, factor) VALUES (1, -3);
INSERT INTO Terms (power, factor) VALUES (0, -2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (3, -5);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, -4);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -3);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, -2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (100, 1);
INSERT INTO Terms (power, factor) VALUES (0, -1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (100, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, -1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (2, 100);
INSERT INTO Terms (power, factor) VALUES (1, -100);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 100);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -100);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (2, -9);
INSERT INTO Terms (power, factor) VALUES (0, 81);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (2, -9);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 81);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (1, 12);
INSERT INTO Terms (power, factor) VALUES (0, -6);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 12);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, -6);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (4, 1);
INSERT INTO Terms (power, factor) VALUES (3, -2);
INSERT INTO Terms (power, factor) VALUES (2, 3);
INSERT INTO Terms (power, factor) VALUES (1, -4);
INSERT INTO Terms (power, factor) VALUES (0, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (4, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (3, -2);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 3);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -4);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (50, 7);
INSERT INTO Terms (power, factor) VALUES (25, -6);
INSERT INTO Terms (power, factor) VALUES (5, 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (50, 7);
INSERT INTO [Terms] ([power], [factor]) VALUES (25, -6);
INSERT INTO [Terms] ([power], [factor]) VALUES (5, 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (2, 5);
INSERT INTO Terms (power, factor) VALUES (1, -5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 5);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (3, 1);
INSERT INTO Terms (power, factor) VALUES (2, -1);
INSERT INTO Terms (power, factor) VALUES (1, 1);
INSERT INTO Terms (power, factor) VALUES (0, -1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (3, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, -1);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, -1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (6, 2);
INSERT INTO Terms (power, factor) VALUES (4, -4);
INSERT INTO Terms (power, factor) VALUES (2, 6);
INSERT INTO Terms (power, factor) VALUES (0, -8);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (6, 2);
INSERT INTO [Terms] ([power], [factor]) VALUES (4, -4);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 6);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, -8);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (7, -1);
INSERT INTO Terms (power, factor) VALUES (5, 3);
INSERT INTO Terms (power, factor) VALUES (3, -5);
INSERT INTO Terms (power, factor) VALUES (1, 7);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (7, -1);
INSERT INTO [Terms] ([power], [factor]) VALUES (5, 3);
INSERT INTO [Terms] ([power], [factor]) VALUES (3, -5);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 7);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (1, 10);
INSERT INTO Terms (power, factor) VALUES (5, -20);
INSERT INTO Terms (power, factor) VALUES (0, 30);
INSERT INTO Terms (power, factor) VALUES (4, -40);
INSERT INTO Terms (power, factor) VALUES (2, 50);
INSERT INTO Terms (power, factor) VALUES (3, -60);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 10);
INSERT INTO [Terms] ([power], [factor]) VALUES (5, -20);
INSERT INTO [Terms] ([power], [factor]) VALUES (0, 30);
INSERT INTO [Terms] ([power], [factor]) VALUES (4, -40);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 50);
INSERT INTO [Terms] ([power], [factor]) VALUES (3, -60);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (99, -99);
INSERT INTO Terms (power, factor) VALUES (1, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (99, -99);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Terms (power, factor) VALUES (8, 1);
INSERT INTO Terms (power, factor) VALUES (7, -2);
INSERT INTO Terms (power, factor) VALUES (6, 3);
INSERT INTO Terms (power, factor) VALUES (5, -4);
INSERT INTO Terms (power, factor) VALUES (4, 5);
INSERT INTO Terms (power, factor) VALUES (3, -6);
INSERT INTO Terms (power, factor) VALUES (2, 7);
INSERT INTO Terms (power, factor) VALUES (1, -8);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Terms] ([power], [factor]) VALUES (8, 1);
INSERT INTO [Terms] ([power], [factor]) VALUES (7, -2);
INSERT INTO [Terms] ([power], [factor]) VALUES (6, 3);
INSERT INTO [Terms] ([power], [factor]) VALUES (5, -4);
INSERT INTO [Terms] ([power], [factor]) VALUES (4, 5);
INSERT INTO [Terms] ([power], [factor]) VALUES (3, -6);
INSERT INTO [Terms] ([power], [factor]) VALUES (2, 7);
INSERT INTO [Terms] ([power], [factor]) VALUES (1, -8);
```
