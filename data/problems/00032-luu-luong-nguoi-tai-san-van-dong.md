---
title: "Lưu lượng người tại sân vận động"
slug: "luu-luong-nguoi-tai-san-van-dong"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Stadium`

| Column Name | Type |
| :--- | :--- |
| id | int |
| visit_date | date |
| people | int |

`visit_date` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa ngày thăm sân vận động, mã thứ tự `id` và số lượng người có mặt trong ngày đó.  
Khi `id` tăng dần, ngày `visit_date` cũng tăng dần tương ứng.

Viết truy vấn SQL để hiển thị các bản ghi có từ **ba ngày liên tiếp trở lên** mà mỗi ngày đều có số lượng người có mặt **lớn hơn hoặc bằng 100** (`people >= 100`) với các giá trị `id` liên tiếp nhau.

Trả về bảng kết quả gồm các cột `id`, `visit_date`, `people` sắp xếp theo `visit_date` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Stadium`:

| id | visit_date | people |
| :--- | :--- | :--- |
| 1 | 2017-01-01 | 10 |
| 2 | 2017-01-02 | 109 |
| 3 | 2017-01-03 | 150 |
| 4 | 2017-01-04 | 99 |
| 5 | 2017-01-05 | 145 |
| 6 | 2017-01-06 | 1455 |
| 7 | 2017-01-07 | 199 |
| 8 | 2017-01-09 | 188 |

#### Kết quả đầu ra (Output):

| id | visit_date | people |
| :--- | :--- | :--- |
| 5 | 2017-01-05 | 145 |
| 6 | 2017-01-06 | 1455 |
| 7 | 2017-01-07 | 199 |
| 8 | 2017-01-09 | 188 |

#### Giải thích:

- Bốn ngày có `id` 5, 6, 7, 8 có các `id` liên tiếp và mỗi ngày đều có số người >= 100.
- Các ngày có `id` 2 và 3 có số người >= 100 nhưng chỉ có 2 ngày liên tiếp (không đủ 3 ngày) nên không được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH s AS (
    SELECT id, visit_date, people,
           id - ROW_NUMBER() OVER (ORDER BY id) AS grp
    FROM Stadium
    WHERE people >= 100
),
t AS (
    SELECT id, visit_date, people,
           COUNT(*) OVER (PARTITION BY grp) AS cnt
    FROM s
)
SELECT id, visit_date, people
FROM t
WHERE cnt >= 3
ORDER BY visit_date ASC;
```

```sql:solution:mssql
WITH s AS (
    SELECT id, visit_date, people,
           id - ROW_NUMBER() OVER (ORDER BY id) AS grp
    FROM [Stadium]
    WHERE people >= 100
),
t AS (
    SELECT id, visit_date, people,
           COUNT(*) OVER (PARTITION BY grp) AS cnt
    FROM s
)
SELECT [id], [visit_date], [people]
FROM t
WHERE cnt >= 3
ORDER BY [visit_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Stadium (
    id INT,
    visit_date DATE,
    people INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Stadium')
CREATE TABLE [Stadium] (
    [id] INT,
    [visit_date] DATE,
    [people] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-01-01', 10);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-01-02', 109);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-01-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-01-04', 99);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-01-05', 145);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-01-06', 1455);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-01-07', 199);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-01-09', 188);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-01-01', 10);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-01-02', 109);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-01-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-01-04', 99);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-01-05', 145);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-01-06', 1455);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-01-07', 199);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-01-09', 188);
```

```testcase:002-sample:sample:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-02-01', 100);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-02-02', 200);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-02-03', 300);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-02-04', 50);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-02-01', 100);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-02-02', 200);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-02-03', 300);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-02-04', 50);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 144);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 181);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 165);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 170);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 180);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 66);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 103);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 144);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 181);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 165);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 170);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 180);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 66);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 103);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 163);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 161);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 198);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 85);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 122);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 159);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 163);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 161);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 198);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 85);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 122);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 159);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 182);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 69);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 106);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 143);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 180);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 67);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 104);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 141);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 178);
INSERT INTO Stadium (id, visit_date, people) VALUES (10, '2017-03-10', 65);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 182);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 69);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 106);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 143);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 180);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 67);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 104);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 141);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 178);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (10, '2017-03-10', 65);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 51);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 51);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 70);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 107);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 144);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 181);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 68);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 105);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 70);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 107);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 144);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 181);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 68);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 105);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 89);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 87);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 124);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 161);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 89);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 87);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 124);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 161);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 108);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 145);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 165);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 170);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 180);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 180);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 67);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 108);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 145);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 165);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 170);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 180);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 180);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 67);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 127);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 125);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 162);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 199);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 86);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 123);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 127);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 125);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 162);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 199);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 86);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 123);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 146);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 183);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 70);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 107);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 144);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 181);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 68);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 105);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 142);
INSERT INTO Stadium (id, visit_date, people) VALUES (10, '2017-03-10', 179);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 146);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 183);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 70);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 107);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 144);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 181);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 68);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 105);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 142);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (10, '2017-03-10', 179);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 165);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 165);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 184);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 71);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 108);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 145);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 182);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 69);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 184);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 71);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 108);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 145);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 182);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 69);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 53);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 51);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 88);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 125);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 53);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 51);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 88);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 125);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 72);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 109);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 165);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 170);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 180);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 144);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 181);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 72);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 109);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 165);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 170);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 180);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 144);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 181);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 91);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 89);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 126);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 163);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 50);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 87);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 91);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 89);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 126);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 163);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 50);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 87);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 110);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 147);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 184);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 71);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 108);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 145);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 182);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 69);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 106);
INSERT INTO Stadium (id, visit_date, people) VALUES (10, '2017-03-10', 143);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 110);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 147);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 184);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 71);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 108);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 145);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 182);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 69);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 106);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (10, '2017-03-10', 143);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 129);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 129);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 148);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 185);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 72);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 109);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 146);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 183);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 148);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 185);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 72);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 109);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 146);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 183);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 167);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 165);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 52);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 89);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 167);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 165);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 52);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 89);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 186);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 73);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 165);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 170);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 180);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 108);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 145);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 186);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 73);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 165);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 170);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 180);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 108);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 145);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 55);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 53);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 90);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 127);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 164);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 51);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 55);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 53);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 90);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 127);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 164);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 51);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 74);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 111);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 148);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 185);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 72);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 109);
INSERT INTO Stadium (id, visit_date, people) VALUES (7, '2017-03-07', 146);
INSERT INTO Stadium (id, visit_date, people) VALUES (8, '2017-03-08', 183);
INSERT INTO Stadium (id, visit_date, people) VALUES (9, '2017-03-09', 70);
INSERT INTO Stadium (id, visit_date, people) VALUES (10, '2017-03-10', 107);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 74);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 111);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 148);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 185);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 72);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 109);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (7, '2017-03-07', 146);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (8, '2017-03-08', 183);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (9, '2017-03-09', 70);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (10, '2017-03-10', 107);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 93);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 140);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 150);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 160);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 175);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 93);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 140);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 150);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 160);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 175);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Stadium (id, visit_date, people) VALUES (1, '2017-03-01', 112);
INSERT INTO Stadium (id, visit_date, people) VALUES (2, '2017-03-02', 149);
INSERT INTO Stadium (id, visit_date, people) VALUES (3, '2017-03-03', 186);
INSERT INTO Stadium (id, visit_date, people) VALUES (4, '2017-03-04', 73);
INSERT INTO Stadium (id, visit_date, people) VALUES (5, '2017-03-05', 110);
INSERT INTO Stadium (id, visit_date, people) VALUES (6, '2017-03-06', 147);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (1, '2017-03-01', 112);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (2, '2017-03-02', 149);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (3, '2017-03-03', 186);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (4, '2017-03-04', 73);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (5, '2017-03-05', 110);
INSERT INTO [Stadium] ([id], [visit_date], [people]) VALUES (6, '2017-03-06', 147);
```
