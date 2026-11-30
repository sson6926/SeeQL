---
title: "Xếp hạng điểm số"
slug: "xep-hang-diem-so"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Scores`

| Column Name | Type |
| :--- | :--- |
| id | int |
| score | decimal |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng chứa điểm số (số thập phân làm tròn đến 2 chữ số) của một trò chơi.

Viết truy vấn SQL để tìm thứ hạng của các điểm số theo quy tắc:
- Điểm số được xếp hạng từ cao nhất đến thấp nhất.
- Nếu có hai điểm số bằng nhau, cả hai đều nhận cùng một thứ hạng.
- Sau khi có điểm hòa, thứ hạng tiếp theo phải là số nguyên liên tiếp kế tiếp (tức là không được bỏ qua bất kỳ thứ hạng nào, theo kiểu Dense Rank).

Trả về bảng kết quả gồm `score` và `rank` được sắp xếp giảm dần theo `score`.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Scores`:

| id | score |
| :--- | :--- |
| 1 | 3.50 |
| 2 | 3.65 |
| 3 | 4.00 |
| 4 | 3.85 |
| 5 | 4.00 |
| 6 | 3.65 |

#### Kết quả đầu ra (Output):

| score | rank |
| :--- | :--- |
| 4.00 | 1 |
| 4.00 | 1 |
| 3.85 | 2 |
| 3.65 | 3 |
| 3.65 | 3 |
| 3.50 | 4 |

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS 'rank'
FROM Scores;
```

```sql:solution:mssql
SELECT [score], DENSE_RANK() OVER (ORDER BY [score] DESC) AS [rank]
FROM [Scores];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Scores (id INT, score DECIMAL(3,2));
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Scores')
CREATE TABLE [Scores] (
    [id] INT,
    [score] DECIMAL(3,2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.50);
INSERT INTO Scores (id, score) VALUES (2, 3.65);
INSERT INTO Scores (id, score) VALUES (3, 4.00);
INSERT INTO Scores (id, score) VALUES (4, 3.85);
INSERT INTO Scores (id, score) VALUES (5, 4.00);
INSERT INTO Scores (id, score) VALUES (6, 3.65);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.65);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 4.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 3.85);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 4.00);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.65);
```

```testcase:002-sample:sample:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.50);
INSERT INTO Scores (id, score) VALUES (2, 3.50);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.50);
```

```testcase:003-sample:sample:mysql
INSERT INTO Scores (id, score) VALUES (1, 4.00);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 4.00);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.00);
INSERT INTO Scores (id, score) VALUES (2, 3.00);
INSERT INTO Scores (id, score) VALUES (3, 3.00);
INSERT INTO Scores (id, score) VALUES (4, 3.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 3.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 4.00);
INSERT INTO Scores (id, score) VALUES (2, 3.00);
INSERT INTO Scores (id, score) VALUES (3, 2.00);
INSERT INTO Scores (id, score) VALUES (4, 1.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 4.00);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 2.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 1.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 1.00);
INSERT INTO Scores (id, score) VALUES (2, 2.00);
INSERT INTO Scores (id, score) VALUES (3, 3.00);
INSERT INTO Scores (id, score) VALUES (4, 4.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 1.00);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.00);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 4.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 0.00);
INSERT INTO Scores (id, score) VALUES (2, 0.00);
INSERT INTO Scores (id, score) VALUES (3, 4.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 0.00);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 0.00);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 4.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 2.50);
INSERT INTO Scores (id, score) VALUES (2, 2.50);
INSERT INTO Scores (id, score) VALUES (3, 2.51);
INSERT INTO Scores (id, score) VALUES (4, 2.51);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 2.50);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.50);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 2.51);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 2.51);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.25);
INSERT INTO Scores (id, score) VALUES (2, 3.50);
INSERT INTO Scores (id, score) VALUES (3, 3.00);
INSERT INTO Scores (id, score) VALUES (4, 3.25);
INSERT INTO Scores (id, score) VALUES (5, 3.50);
INSERT INTO Scores (id, score) VALUES (6, 3.00);
INSERT INTO Scores (id, score) VALUES (7, 3.25);
INSERT INTO Scores (id, score) VALUES (8, 3.50);
INSERT INTO Scores (id, score) VALUES (9, 3.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.25);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 3.25);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 3.25);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 3.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 1.27);
INSERT INTO Scores (id, score) VALUES (2, 1.04);
INSERT INTO Scores (id, score) VALUES (3, 2.68);
INSERT INTO Scores (id, score) VALUES (4, 1.26);
INSERT INTO Scores (id, score) VALUES (5, 1.06);
INSERT INTO Scores (id, score) VALUES (6, 0.52);
INSERT INTO Scores (id, score) VALUES (7, 2.58);
INSERT INTO Scores (id, score) VALUES (8, 1.83);
INSERT INTO Scores (id, score) VALUES (9, 3.72);
INSERT INTO Scores (id, score) VALUES (10, 3.74);
INSERT INTO Scores (id, score) VALUES (11, 0.04);
INSERT INTO Scores (id, score) VALUES (12, 2.48);
INSERT INTO Scores (id, score) VALUES (13, 2.25);
INSERT INTO Scores (id, score) VALUES (14, 0.40);
INSERT INTO Scores (id, score) VALUES (15, 2.15);
INSERT INTO Scores (id, score) VALUES (16, 2.02);
INSERT INTO Scores (id, score) VALUES (17, 0.53);
INSERT INTO Scores (id, score) VALUES (18, 1.40);
INSERT INTO Scores (id, score) VALUES (19, 0.28);
INSERT INTO Scores (id, score) VALUES (20, 0.98);
INSERT INTO Scores (id, score) VALUES (21, 1.14);
INSERT INTO Scores (id, score) VALUES (22, 1.75);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 1.27);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 1.04);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 2.68);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 1.26);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 1.06);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 0.52);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 2.58);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 1.83);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 3.72);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 3.74);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 0.04);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 2.48);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 2.25);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 0.40);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 2.15);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.02);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 0.53);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 1.40);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 0.28);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 0.98);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 1.14);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 1.75);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 2.81);
INSERT INTO Scores (id, score) VALUES (2, 2.45);
INSERT INTO Scores (id, score) VALUES (3, 3.95);
INSERT INTO Scores (id, score) VALUES (4, 2.62);
INSERT INTO Scores (id, score) VALUES (5, 0.03);
INSERT INTO Scores (id, score) VALUES (6, 3.27);
INSERT INTO Scores (id, score) VALUES (7, 1.20);
INSERT INTO Scores (id, score) VALUES (8, 2.65);
INSERT INTO Scores (id, score) VALUES (9, 3.76);
INSERT INTO Scores (id, score) VALUES (10, 0.54);
INSERT INTO Scores (id, score) VALUES (11, 0.46);
INSERT INTO Scores (id, score) VALUES (12, 0.43);
INSERT INTO Scores (id, score) VALUES (13, 2.21);
INSERT INTO Scores (id, score) VALUES (14, 1.09);
INSERT INTO Scores (id, score) VALUES (15, 2.42);
INSERT INTO Scores (id, score) VALUES (16, 2.87);
INSERT INTO Scores (id, score) VALUES (17, 0.81);
INSERT INTO Scores (id, score) VALUES (18, 2.54);
INSERT INTO Scores (id, score) VALUES (19, 1.06);
INSERT INTO Scores (id, score) VALUES (20, 1.95);
INSERT INTO Scores (id, score) VALUES (21, 3.62);
INSERT INTO Scores (id, score) VALUES (22, 3.38);
INSERT INTO Scores (id, score) VALUES (23, 0.37);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 2.81);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.45);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 3.95);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 2.62);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 0.03);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.27);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 1.20);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 2.65);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 3.76);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 0.54);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 0.46);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 0.43);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 2.21);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 1.09);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 2.42);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.87);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 0.81);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 2.54);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 1.06);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 1.95);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 3.62);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 3.38);
INSERT INTO [Scores] ([id], [score]) VALUES (23, 0.37);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.32);
INSERT INTO Scores (id, score) VALUES (2, 0.18);
INSERT INTO Scores (id, score) VALUES (3, 1.33);
INSERT INTO Scores (id, score) VALUES (4, 0.52);
INSERT INTO Scores (id, score) VALUES (5, 3.92);
INSERT INTO Scores (id, score) VALUES (6, 0.65);
INSERT INTO Scores (id, score) VALUES (7, 1.77);
INSERT INTO Scores (id, score) VALUES (8, 2.82);
INSERT INTO Scores (id, score) VALUES (9, 2.24);
INSERT INTO Scores (id, score) VALUES (10, 0.45);
INSERT INTO Scores (id, score) VALUES (11, 3.78);
INSERT INTO Scores (id, score) VALUES (12, 2.76);
INSERT INTO Scores (id, score) VALUES (13, 0.60);
INSERT INTO Scores (id, score) VALUES (14, 0.14);
INSERT INTO Scores (id, score) VALUES (15, 1.48);
INSERT INTO Scores (id, score) VALUES (16, 2.21);
INSERT INTO Scores (id, score) VALUES (17, 1.72);
INSERT INTO Scores (id, score) VALUES (18, 0.17);
INSERT INTO Scores (id, score) VALUES (19, 1.46);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.32);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 0.18);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.33);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.52);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 3.92);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 0.65);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 1.77);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 2.82);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 2.24);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 0.45);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 3.78);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 2.76);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 0.60);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 0.14);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 1.48);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.21);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 1.72);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 0.17);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 1.46);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.60);
INSERT INTO Scores (id, score) VALUES (2, 0.84);
INSERT INTO Scores (id, score) VALUES (3, 1.00);
INSERT INTO Scores (id, score) VALUES (4, 0.41);
INSERT INTO Scores (id, score) VALUES (5, 3.12);
INSERT INTO Scores (id, score) VALUES (6, 3.54);
INSERT INTO Scores (id, score) VALUES (7, 1.63);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.60);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 0.84);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.41);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 3.12);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.54);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 1.63);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.00);
INSERT INTO Scores (id, score) VALUES (2, 3.70);
INSERT INTO Scores (id, score) VALUES (3, 0.95);
INSERT INTO Scores (id, score) VALUES (4, 0.65);
INSERT INTO Scores (id, score) VALUES (5, 3.20);
INSERT INTO Scores (id, score) VALUES (6, 0.71);
INSERT INTO Scores (id, score) VALUES (7, 1.65);
INSERT INTO Scores (id, score) VALUES (8, 0.72);
INSERT INTO Scores (id, score) VALUES (9, 3.70);
INSERT INTO Scores (id, score) VALUES (10, 3.13);
INSERT INTO Scores (id, score) VALUES (11, 1.65);
INSERT INTO Scores (id, score) VALUES (12, 2.68);
INSERT INTO Scores (id, score) VALUES (13, 2.94);
INSERT INTO Scores (id, score) VALUES (14, 0.99);
INSERT INTO Scores (id, score) VALUES (15, 0.64);
INSERT INTO Scores (id, score) VALUES (16, 2.81);
INSERT INTO Scores (id, score) VALUES (17, 1.53);
INSERT INTO Scores (id, score) VALUES (18, 0.15);
INSERT INTO Scores (id, score) VALUES (19, 1.88);
INSERT INTO Scores (id, score) VALUES (20, 0.80);
INSERT INTO Scores (id, score) VALUES (21, 3.67);
INSERT INTO Scores (id, score) VALUES (22, 1.40);
INSERT INTO Scores (id, score) VALUES (23, 3.28);
INSERT INTO Scores (id, score) VALUES (24, 3.49);
INSERT INTO Scores (id, score) VALUES (25, 0.89);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.70);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 0.95);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.65);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 3.20);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 0.71);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 1.65);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 0.72);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 3.70);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 3.13);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 1.65);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 2.68);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 2.94);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 0.99);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 0.64);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.81);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 1.53);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 0.15);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 1.88);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 0.80);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 3.67);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 1.40);
INSERT INTO [Scores] ([id], [score]) VALUES (23, 3.28);
INSERT INTO [Scores] ([id], [score]) VALUES (24, 3.49);
INSERT INTO [Scores] ([id], [score]) VALUES (25, 0.89);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 1.59);
INSERT INTO Scores (id, score) VALUES (2, 1.11);
INSERT INTO Scores (id, score) VALUES (3, 0.28);
INSERT INTO Scores (id, score) VALUES (4, 3.09);
INSERT INTO Scores (id, score) VALUES (5, 1.40);
INSERT INTO Scores (id, score) VALUES (6, 2.04);
INSERT INTO Scores (id, score) VALUES (7, 2.72);
INSERT INTO Scores (id, score) VALUES (8, 3.37);
INSERT INTO Scores (id, score) VALUES (9, 1.32);
INSERT INTO Scores (id, score) VALUES (10, 0.11);
INSERT INTO Scores (id, score) VALUES (11, 3.51);
INSERT INTO Scores (id, score) VALUES (12, 1.04);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 1.59);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 1.11);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 0.28);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 3.09);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 1.40);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 2.04);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 2.72);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 3.37);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 1.32);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 0.11);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 3.51);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 1.04);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.85);
INSERT INTO Scores (id, score) VALUES (2, 1.06);
INSERT INTO Scores (id, score) VALUES (3, 0.43);
INSERT INTO Scores (id, score) VALUES (4, 1.74);
INSERT INTO Scores (id, score) VALUES (5, 2.91);
INSERT INTO Scores (id, score) VALUES (6, 1.25);
INSERT INTO Scores (id, score) VALUES (7, 2.42);
INSERT INTO Scores (id, score) VALUES (8, 2.05);
INSERT INTO Scores (id, score) VALUES (9, 1.54);
INSERT INTO Scores (id, score) VALUES (10, 2.31);
INSERT INTO Scores (id, score) VALUES (11, 1.02);
INSERT INTO Scores (id, score) VALUES (12, 2.84);
INSERT INTO Scores (id, score) VALUES (13, 0.01);
INSERT INTO Scores (id, score) VALUES (14, 3.70);
INSERT INTO Scores (id, score) VALUES (15, 2.15);
INSERT INTO Scores (id, score) VALUES (16, 2.88);
INSERT INTO Scores (id, score) VALUES (17, 2.97);
INSERT INTO Scores (id, score) VALUES (18, 2.68);
INSERT INTO Scores (id, score) VALUES (19, 1.46);
INSERT INTO Scores (id, score) VALUES (20, 0.28);
INSERT INTO Scores (id, score) VALUES (21, 2.66);
INSERT INTO Scores (id, score) VALUES (22, 1.32);
INSERT INTO Scores (id, score) VALUES (23, 1.26);
INSERT INTO Scores (id, score) VALUES (24, 3.39);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.85);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 1.06);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 0.43);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 1.74);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 2.91);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 1.25);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 2.42);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 2.05);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 1.54);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 2.31);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 1.02);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 2.84);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 0.01);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 3.70);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 2.15);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.88);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 2.97);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 2.68);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 1.46);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 0.28);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 2.66);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 1.32);
INSERT INTO [Scores] ([id], [score]) VALUES (23, 1.26);
INSERT INTO [Scores] ([id], [score]) VALUES (24, 3.39);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 2.03);
INSERT INTO Scores (id, score) VALUES (2, 2.67);
INSERT INTO Scores (id, score) VALUES (3, 1.30);
INSERT INTO Scores (id, score) VALUES (4, 2.79);
INSERT INTO Scores (id, score) VALUES (5, 2.22);
INSERT INTO Scores (id, score) VALUES (6, 0.77);
INSERT INTO Scores (id, score) VALUES (7, 2.66);
INSERT INTO Scores (id, score) VALUES (8, 1.52);
INSERT INTO Scores (id, score) VALUES (9, 2.99);
INSERT INTO Scores (id, score) VALUES (10, 0.70);
INSERT INTO Scores (id, score) VALUES (11, 2.28);
INSERT INTO Scores (id, score) VALUES (12, 1.62);
INSERT INTO Scores (id, score) VALUES (13, 3.33);
INSERT INTO Scores (id, score) VALUES (14, 1.22);
INSERT INTO Scores (id, score) VALUES (15, 0.84);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 2.03);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.67);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.30);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 2.79);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 2.22);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 0.77);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 2.66);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 1.52);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 2.99);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 0.70);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 2.28);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 1.62);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 3.33);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 1.22);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 0.84);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 2.43);
INSERT INTO Scores (id, score) VALUES (2, 1.29);
INSERT INTO Scores (id, score) VALUES (3, 1.77);
INSERT INTO Scores (id, score) VALUES (4, 2.70);
INSERT INTO Scores (id, score) VALUES (5, 2.04);
INSERT INTO Scores (id, score) VALUES (6, 3.17);
INSERT INTO Scores (id, score) VALUES (7, 3.84);
INSERT INTO Scores (id, score) VALUES (8, 2.94);
INSERT INTO Scores (id, score) VALUES (9, 2.64);
INSERT INTO Scores (id, score) VALUES (10, 1.14);
INSERT INTO Scores (id, score) VALUES (11, 2.66);
INSERT INTO Scores (id, score) VALUES (12, 2.48);
INSERT INTO Scores (id, score) VALUES (13, 0.37);
INSERT INTO Scores (id, score) VALUES (14, 3.81);
INSERT INTO Scores (id, score) VALUES (15, 0.94);
INSERT INTO Scores (id, score) VALUES (16, 1.24);
INSERT INTO Scores (id, score) VALUES (17, 3.23);
INSERT INTO Scores (id, score) VALUES (18, 0.59);
INSERT INTO Scores (id, score) VALUES (19, 0.18);
INSERT INTO Scores (id, score) VALUES (20, 3.94);
INSERT INTO Scores (id, score) VALUES (21, 2.45);
INSERT INTO Scores (id, score) VALUES (22, 3.07);
INSERT INTO Scores (id, score) VALUES (23, 1.82);
INSERT INTO Scores (id, score) VALUES (24, 3.54);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 2.43);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 1.29);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.77);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 2.70);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 2.04);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.17);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 3.84);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 2.94);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 2.64);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 1.14);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 2.66);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 2.48);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 0.37);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 3.81);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 0.94);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 1.24);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 3.23);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 0.59);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 0.18);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 3.94);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 2.45);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 3.07);
INSERT INTO [Scores] ([id], [score]) VALUES (23, 1.82);
INSERT INTO [Scores] ([id], [score]) VALUES (24, 3.54);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 0.78);
INSERT INTO Scores (id, score) VALUES (2, 2.79);
INSERT INTO Scores (id, score) VALUES (3, 1.98);
INSERT INTO Scores (id, score) VALUES (4, 0.98);
INSERT INTO Scores (id, score) VALUES (5, 2.62);
INSERT INTO Scores (id, score) VALUES (6, 0.02);
INSERT INTO Scores (id, score) VALUES (7, 3.00);
INSERT INTO Scores (id, score) VALUES (8, 3.08);
INSERT INTO Scores (id, score) VALUES (9, 0.43);
INSERT INTO Scores (id, score) VALUES (10, 1.70);
INSERT INTO Scores (id, score) VALUES (11, 0.70);
INSERT INTO Scores (id, score) VALUES (12, 3.83);
INSERT INTO Scores (id, score) VALUES (13, 2.07);
INSERT INTO Scores (id, score) VALUES (14, 0.20);
INSERT INTO Scores (id, score) VALUES (15, 1.00);
INSERT INTO Scores (id, score) VALUES (16, 3.39);
INSERT INTO Scores (id, score) VALUES (17, 1.83);
INSERT INTO Scores (id, score) VALUES (18, 3.21);
INSERT INTO Scores (id, score) VALUES (19, 2.67);
INSERT INTO Scores (id, score) VALUES (20, 3.95);
INSERT INTO Scores (id, score) VALUES (21, 2.38);
INSERT INTO Scores (id, score) VALUES (22, 3.80);
INSERT INTO Scores (id, score) VALUES (23, 3.57);
INSERT INTO Scores (id, score) VALUES (24, 2.45);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 0.78);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.79);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.98);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.98);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 2.62);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 0.02);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 3.00);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 3.08);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 0.43);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 1.70);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 0.70);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 3.83);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 2.07);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 0.20);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 1.00);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 3.39);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 1.83);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 3.21);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 2.67);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 3.95);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 2.38);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 3.80);
INSERT INTO [Scores] ([id], [score]) VALUES (23, 3.57);
INSERT INTO [Scores] ([id], [score]) VALUES (24, 2.45);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 1.71);
INSERT INTO Scores (id, score) VALUES (2, 3.63);
INSERT INTO Scores (id, score) VALUES (3, 1.78);
INSERT INTO Scores (id, score) VALUES (4, 0.64);
INSERT INTO Scores (id, score) VALUES (5, 3.45);
INSERT INTO Scores (id, score) VALUES (6, 1.80);
INSERT INTO Scores (id, score) VALUES (7, 3.01);
INSERT INTO Scores (id, score) VALUES (8, 3.36);
INSERT INTO Scores (id, score) VALUES (9, 1.11);
INSERT INTO Scores (id, score) VALUES (10, 3.11);
INSERT INTO Scores (id, score) VALUES (11, 1.94);
INSERT INTO Scores (id, score) VALUES (12, 0.96);
INSERT INTO Scores (id, score) VALUES (13, 1.76);
INSERT INTO Scores (id, score) VALUES (14, 2.85);
INSERT INTO Scores (id, score) VALUES (15, 0.94);
INSERT INTO Scores (id, score) VALUES (16, 1.34);
INSERT INTO Scores (id, score) VALUES (17, 3.57);
INSERT INTO Scores (id, score) VALUES (18, 0.32);
INSERT INTO Scores (id, score) VALUES (19, 0.60);
INSERT INTO Scores (id, score) VALUES (20, 1.53);
INSERT INTO Scores (id, score) VALUES (21, 0.61);
INSERT INTO Scores (id, score) VALUES (22, 0.86);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 1.71);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.63);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.78);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.64);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 3.45);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 1.80);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 3.01);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 3.36);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 1.11);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 3.11);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 1.94);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 0.96);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 1.76);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 2.85);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 0.94);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 1.34);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 3.57);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 0.32);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 0.60);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 1.53);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 0.61);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 0.86);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 1.63);
INSERT INTO Scores (id, score) VALUES (2, 2.17);
INSERT INTO Scores (id, score) VALUES (3, 1.66);
INSERT INTO Scores (id, score) VALUES (4, 0.83);
INSERT INTO Scores (id, score) VALUES (5, 1.68);
INSERT INTO Scores (id, score) VALUES (6, 3.62);
INSERT INTO Scores (id, score) VALUES (7, 2.34);
INSERT INTO Scores (id, score) VALUES (8, 2.78);
INSERT INTO Scores (id, score) VALUES (9, 3.43);
INSERT INTO Scores (id, score) VALUES (10, 3.06);
INSERT INTO Scores (id, score) VALUES (11, 1.52);
INSERT INTO Scores (id, score) VALUES (12, 0.02);
INSERT INTO Scores (id, score) VALUES (13, 1.41);
INSERT INTO Scores (id, score) VALUES (14, 3.01);
INSERT INTO Scores (id, score) VALUES (15, 3.41);
INSERT INTO Scores (id, score) VALUES (16, 3.81);
INSERT INTO Scores (id, score) VALUES (17, 1.68);
INSERT INTO Scores (id, score) VALUES (18, 2.99);
INSERT INTO Scores (id, score) VALUES (19, 2.18);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 1.63);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.17);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.66);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.83);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 1.68);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.62);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 2.34);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 2.78);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 3.43);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 3.06);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 1.52);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 0.02);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 1.41);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 3.01);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 3.41);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 3.81);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 1.68);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 2.99);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 2.18);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 3.59);
INSERT INTO Scores (id, score) VALUES (2, 1.95);
INSERT INTO Scores (id, score) VALUES (3, 1.09);
INSERT INTO Scores (id, score) VALUES (4, 1.94);
INSERT INTO Scores (id, score) VALUES (5, 1.56);
INSERT INTO Scores (id, score) VALUES (6, 2.68);
INSERT INTO Scores (id, score) VALUES (7, 3.19);
INSERT INTO Scores (id, score) VALUES (8, 2.90);
INSERT INTO Scores (id, score) VALUES (9, 3.36);
INSERT INTO Scores (id, score) VALUES (10, 3.68);
INSERT INTO Scores (id, score) VALUES (11, 3.92);
INSERT INTO Scores (id, score) VALUES (12, 2.14);
INSERT INTO Scores (id, score) VALUES (13, 3.63);
INSERT INTO Scores (id, score) VALUES (14, 2.37);
INSERT INTO Scores (id, score) VALUES (15, 2.65);
INSERT INTO Scores (id, score) VALUES (16, 0.34);
INSERT INTO Scores (id, score) VALUES (17, 1.71);
INSERT INTO Scores (id, score) VALUES (18, 3.47);
INSERT INTO Scores (id, score) VALUES (19, 0.73);
INSERT INTO Scores (id, score) VALUES (20, 1.04);
INSERT INTO Scores (id, score) VALUES (21, 1.31);
INSERT INTO Scores (id, score) VALUES (22, 1.82);
INSERT INTO Scores (id, score) VALUES (23, 1.35);
INSERT INTO Scores (id, score) VALUES (24, 3.52);
INSERT INTO Scores (id, score) VALUES (25, 1.11);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.59);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 1.95);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 1.09);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 1.94);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 1.56);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 2.68);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 3.19);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 2.90);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 3.36);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 3.68);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 3.92);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 2.14);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 3.63);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 2.37);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 2.65);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 0.34);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 1.71);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 3.47);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 0.73);
INSERT INTO [Scores] ([id], [score]) VALUES (20, 1.04);
INSERT INTO [Scores] ([id], [score]) VALUES (21, 1.31);
INSERT INTO [Scores] ([id], [score]) VALUES (22, 1.82);
INSERT INTO [Scores] ([id], [score]) VALUES (23, 1.35);
INSERT INTO [Scores] ([id], [score]) VALUES (24, 3.52);
INSERT INTO [Scores] ([id], [score]) VALUES (25, 1.11);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 1.01);
INSERT INTO Scores (id, score) VALUES (2, 0.33);
INSERT INTO Scores (id, score) VALUES (3, 0.08);
INSERT INTO Scores (id, score) VALUES (4, 2.16);
INSERT INTO Scores (id, score) VALUES (5, 4.00);
INSERT INTO Scores (id, score) VALUES (6, 1.40);
INSERT INTO Scores (id, score) VALUES (7, 2.60);
INSERT INTO Scores (id, score) VALUES (8, 3.12);
INSERT INTO Scores (id, score) VALUES (9, 2.61);
INSERT INTO Scores (id, score) VALUES (10, 3.02);
INSERT INTO Scores (id, score) VALUES (11, 3.80);
INSERT INTO Scores (id, score) VALUES (12, 0.80);
INSERT INTO Scores (id, score) VALUES (13, 0.08);
INSERT INTO Scores (id, score) VALUES (14, 0.61);
INSERT INTO Scores (id, score) VALUES (15, 0.50);
INSERT INTO Scores (id, score) VALUES (16, 2.68);
INSERT INTO Scores (id, score) VALUES (17, 2.26);
INSERT INTO Scores (id, score) VALUES (18, 0.87);
INSERT INTO Scores (id, score) VALUES (19, 2.80);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 1.01);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 0.33);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 0.08);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 2.16);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 4.00);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 1.40);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 2.60);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 3.12);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 2.61);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 3.02);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 3.80);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 0.80);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 0.08);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 0.61);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 0.50);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.68);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 2.26);
INSERT INTO [Scores] ([id], [score]) VALUES (18, 0.87);
INSERT INTO [Scores] ([id], [score]) VALUES (19, 2.80);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES (1, 0.67);
INSERT INTO Scores (id, score) VALUES (2, 2.43);
INSERT INTO Scores (id, score) VALUES (3, 2.99);
INSERT INTO Scores (id, score) VALUES (4, 0.46);
INSERT INTO Scores (id, score) VALUES (5, 3.28);
INSERT INTO Scores (id, score) VALUES (6, 3.86);
INSERT INTO Scores (id, score) VALUES (7, 0.43);
INSERT INTO Scores (id, score) VALUES (8, 0.10);
INSERT INTO Scores (id, score) VALUES (9, 1.25);
INSERT INTO Scores (id, score) VALUES (10, 2.71);
INSERT INTO Scores (id, score) VALUES (11, 3.83);
INSERT INTO Scores (id, score) VALUES (12, 1.59);
INSERT INTO Scores (id, score) VALUES (13, 2.86);
INSERT INTO Scores (id, score) VALUES (14, 0.30);
INSERT INTO Scores (id, score) VALUES (15, 2.76);
INSERT INTO Scores (id, score) VALUES (16, 2.51);
INSERT INTO Scores (id, score) VALUES (17, 0.41);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 0.67);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 2.43);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 2.99);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 0.46);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 3.28);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.86);
INSERT INTO [Scores] ([id], [score]) VALUES (7, 0.43);
INSERT INTO [Scores] ([id], [score]) VALUES (8, 0.10);
INSERT INTO [Scores] ([id], [score]) VALUES (9, 1.25);
INSERT INTO [Scores] ([id], [score]) VALUES (10, 2.71);
INSERT INTO [Scores] ([id], [score]) VALUES (11, 3.83);
INSERT INTO [Scores] ([id], [score]) VALUES (12, 1.59);
INSERT INTO [Scores] ([id], [score]) VALUES (13, 2.86);
INSERT INTO [Scores] ([id], [score]) VALUES (14, 0.30);
INSERT INTO [Scores] ([id], [score]) VALUES (15, 2.76);
INSERT INTO [Scores] ([id], [score]) VALUES (16, 2.51);
INSERT INTO [Scores] ([id], [score]) VALUES (17, 0.41);
```
