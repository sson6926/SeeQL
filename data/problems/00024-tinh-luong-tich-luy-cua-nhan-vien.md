---
title: "Tính lương tích lũy của nhân viên"
slug: "tinh-luong-tich-luy-cua-nhan-vien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "SELF JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| id | int |
| month | int |
| salary | int |

`(id, month)` là khóa chính (sự kết hợp của các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng ghi nhận mức lương của một nhân viên trong một tháng cụ thể của năm.

Viết truy vấn SQL để tính **tổng lương tích lũy** cho mỗi nhân viên theo các quy tắc sau:
- Đối với mỗi tháng mà nhân viên làm việc, tính tổng lương của **tháng đó** cùng với tối đa **hai tháng trước đó** trong phạm vi 3 tháng liên tiếp (`month - 2` đến `month`). Nếu nhân viên không làm việc trong tháng nào đó trước đó, lương của tháng đó được coi là `0`.
- **Không bao gồm** tháng làm việc gần đây nhất (**tháng lớn nhất**) của từng nhân viên trong kết quả.
- **Không bao gồm** những tháng mà nhân viên không làm việc.

Trả về bảng kết quả gồm các cột `id`, `month`, `Salary` sắp xếp theo `id` **tăng dần**, nếu cùng `id` thì sắp xếp theo `month` **giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | month | salary |
| :--- | :--- | :--- |
| 1 | 1 | 20 |
| 2 | 1 | 20 |
| 1 | 2 | 30 |
| 2 | 2 | 30 |
| 3 | 2 | 40 |
| 1 | 3 | 40 |
| 3 | 3 | 60 |
| 1 | 4 | 60 |
| 3 | 4 | 70 |
| 1 | 7 | 90 |
| 1 | 8 | 90 |

#### Kết quả đầu ra (Output):

| id | month | Salary |
| :--- | :--- | :--- |
| 1 | 7 | 90 |
| 1 | 4 | 130 |
| 1 | 3 | 90 |
| 1 | 2 | 50 |
| 1 | 1 | 20 |
| 2 | 1 | 20 |
| 3 | 3 | 100 |
| 3 | 2 | 40 |

#### Giải thích:

- Nhân viên 1 có các tháng: 1, 2, 3, 4, 7, 8. Tháng gần nhất là tháng 8 bị loại bỏ.
  - Tháng 7: lương = 90 (tháng 5, 6 không làm việc nên tổng là 90).
  - Tháng 4: lương = 60 + 40 + 30 = 130 (tháng 4, 3, 2).
  - Tháng 3: lương = 40 + 30 + 20 = 90 (tháng 3, 2, 1).
  - Tháng 2: lương = 30 + 20 = 50.
  - Tháng 1: lương = 20.
- Nhân viên 2 chỉ có tháng 1 và 2. Loại bỏ tháng 2, còn lại tháng 1 với lương = 20.
- Nhân viên 3 có tháng 2, 3, 4. Loại bỏ tháng 4, tháng 3 có lương 60 + 40 = 100, tháng 2 có lương 40.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    e1.id,
    e1.month,
    SUM(e2.salary) AS Salary
FROM Employee e1
JOIN Employee e2 ON e1.id = e2.id AND e2.month BETWEEN e1.month - 2 AND e1.month
WHERE (e1.id, e1.month) NOT IN (
    SELECT id, MAX(month)
    FROM Employee
    GROUP BY id
)
GROUP BY e1.id, e1.month
ORDER BY e1.id ASC, e1.month DESC;
```

```sql:solution:mssql
SELECT
    e1.[id],
    e1.[month],
    SUM(e2.[salary]) AS [Salary]
FROM [Employee] e1
JOIN [Employee] e2 ON e1.[id] = e2.[id] AND e2.[month] BETWEEN e1.[month] - 2 AND e1.[month]
WHERE NOT EXISTS (
    SELECT 1
    FROM [Employee] m
    WHERE m.[id] = e1.[id]
    GROUP BY m.[id]
    HAVING MAX(m.[month]) = e1.[month]
)
GROUP BY e1.[id], e1.[month]
ORDER BY e1.[id] ASC, e1.[month] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (
    id INT,
    month INT,
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [id] INT,
    [month] INT,
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 1, 20);
INSERT INTO Employee (id, month, salary) VALUES (2, 1, 20);
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 30);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 30);
INSERT INTO Employee (id, month, salary) VALUES (3, 2, 40);
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 40);
INSERT INTO Employee (id, month, salary) VALUES (3, 3, 60);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 60);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 70);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 90);
INSERT INTO Employee (id, month, salary) VALUES (1, 8, 90);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 1, 20);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 1, 20);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 30);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 30);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 2, 40);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 40);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 3, 60);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 60);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 70);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 90);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 8, 90);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 1, 100);
INSERT INTO Employee (id, month, salary) VALUES (2, 1, 50);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 70);
INSERT INTO Employee (id, month, salary) VALUES (2, 3, 80);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 1, 100);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 1, 50);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 70);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 3, 80);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 8, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 8, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 220);
INSERT INTO Employee (id, month, salary) VALUES (2, 13, 245);
INSERT INTO Employee (id, month, salary) VALUES (2, 14, 270);
INSERT INTO Employee (id, month, salary) VALUES (3, 2, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 155);
INSERT INTO Employee (id, month, salary) VALUES (4, 2, 140);
INSERT INTO Employee (id, month, salary) VALUES (4, 4, 165);
INSERT INTO Employee (id, month, salary) VALUES (4, 7, 190);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 8, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 8, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 13, 245);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 14, 270);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 2, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 2, 140);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 4, 165);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 7, 190);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 11, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (1, 16, 260);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 11, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 16, 260);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (2, 3, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 6, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 3, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 6, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 8, 195);
INSERT INTO Employee (id, month, salary) VALUES (3, 2, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 8, 205);
INSERT INTO Employee (id, month, salary) VALUES (3, 10, 230);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 8, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 2, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 8, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 10, 230);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 5, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 11, 220);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 5, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 10, 205);
INSERT INTO Employee (id, month, salary) VALUES (3, 11, 230);
INSERT INTO Employee (id, month, salary) VALUES (3, 13, 255);
INSERT INTO Employee (id, month, salary) VALUES (4, 4, 140);
INSERT INTO Employee (id, month, salary) VALUES (4, 5, 165);
INSERT INTO Employee (id, month, salary) VALUES (4, 7, 190);
INSERT INTO Employee (id, month, salary) VALUES (4, 10, 215);
INSERT INTO Employee (id, month, salary) VALUES (4, 11, 240);
INSERT INTO Employee (id, month, salary) VALUES (4, 13, 265);
INSERT INTO Employee (id, month, salary) VALUES (4, 16, 290);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 5, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 11, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 5, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 10, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 11, 230);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 13, 255);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 4, 140);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 5, 165);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 7, 190);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 10, 215);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 11, 240);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 13, 265);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 16, 290);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 9, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 12, 210);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 9, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 12, 210);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 8, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 8, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 220);
INSERT INTO Employee (id, month, salary) VALUES (2, 13, 245);
INSERT INTO Employee (id, month, salary) VALUES (2, 14, 270);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 8, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 8, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 13, 245);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 14, 270);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 11, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (1, 16, 260);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 5, 145);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 5, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 11, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 16, 260);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 5, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 5, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (2, 3, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 6, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (3, 3, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 6, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 9, 205);
INSERT INTO Employee (id, month, salary) VALUES (4, 3, 140);
INSERT INTO Employee (id, month, salary) VALUES (4, 6, 165);
INSERT INTO Employee (id, month, salary) VALUES (4, 7, 190);
INSERT INTO Employee (id, month, salary) VALUES (4, 9, 215);
INSERT INTO Employee (id, month, salary) VALUES (4, 12, 240);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 3, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 6, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 3, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 6, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 9, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 3, 140);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 6, 165);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 7, 190);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 9, 215);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 12, 240);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 5, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 11, 220);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 5, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 11, 220);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 9, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 12, 210);
INSERT INTO Employee (id, month, salary) VALUES (2, 3, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 6, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 9, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 12, 220);
INSERT INTO Employee (id, month, salary) VALUES (2, 13, 245);
INSERT INTO Employee (id, month, salary) VALUES (3, 3, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 6, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 9, 205);
INSERT INTO Employee (id, month, salary) VALUES (3, 12, 230);
INSERT INTO Employee (id, month, salary) VALUES (3, 13, 255);
INSERT INTO Employee (id, month, salary) VALUES (3, 15, 280);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 9, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 12, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 3, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 6, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 9, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 12, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 13, 245);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 3, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 6, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 9, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 12, 230);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 13, 255);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 15, 280);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 8, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 8, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 220);
INSERT INTO Employee (id, month, salary) VALUES (2, 13, 245);
INSERT INTO Employee (id, month, salary) VALUES (2, 14, 270);
INSERT INTO Employee (id, month, salary) VALUES (3, 2, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 155);
INSERT INTO Employee (id, month, salary) VALUES (4, 2, 140);
INSERT INTO Employee (id, month, salary) VALUES (4, 4, 165);
INSERT INTO Employee (id, month, salary) VALUES (4, 7, 190);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 8, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 8, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 13, 245);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 14, 270);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 2, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 2, 140);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 4, 165);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 7, 190);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 11, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (1, 16, 260);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 11, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 16, 260);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (2, 3, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 6, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 3, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 6, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 8, 195);
INSERT INTO Employee (id, month, salary) VALUES (3, 2, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 8, 205);
INSERT INTO Employee (id, month, salary) VALUES (3, 10, 230);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 8, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 2, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 8, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 10, 230);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 5, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 11, 220);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 5, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 10, 205);
INSERT INTO Employee (id, month, salary) VALUES (3, 11, 230);
INSERT INTO Employee (id, month, salary) VALUES (3, 13, 255);
INSERT INTO Employee (id, month, salary) VALUES (4, 4, 140);
INSERT INTO Employee (id, month, salary) VALUES (4, 5, 165);
INSERT INTO Employee (id, month, salary) VALUES (4, 7, 190);
INSERT INTO Employee (id, month, salary) VALUES (4, 10, 215);
INSERT INTO Employee (id, month, salary) VALUES (4, 11, 240);
INSERT INTO Employee (id, month, salary) VALUES (4, 13, 265);
INSERT INTO Employee (id, month, salary) VALUES (4, 16, 290);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 5, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 11, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 5, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 10, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 11, 230);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 13, 255);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 4, 140);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 5, 165);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 7, 190);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 10, 215);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 11, 240);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 13, 265);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 16, 290);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 9, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 12, 210);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 9, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 12, 210);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 8, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (2, 2, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 8, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 220);
INSERT INTO Employee (id, month, salary) VALUES (2, 13, 245);
INSERT INTO Employee (id, month, salary) VALUES (2, 14, 270);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 8, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 2, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 8, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 220);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 13, 245);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 14, 270);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (1, 11, 210);
INSERT INTO Employee (id, month, salary) VALUES (1, 13, 235);
INSERT INTO Employee (id, month, salary) VALUES (1, 16, 260);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 5, 145);
INSERT INTO Employee (id, month, salary) VALUES (3, 4, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 5, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 11, 210);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 13, 235);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 16, 260);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 5, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 4, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 5, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 3, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 6, 135);
INSERT INTO Employee (id, month, salary) VALUES (2, 3, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 6, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (3, 3, 130);
INSERT INTO Employee (id, month, salary) VALUES (3, 6, 155);
INSERT INTO Employee (id, month, salary) VALUES (3, 7, 180);
INSERT INTO Employee (id, month, salary) VALUES (3, 9, 205);
INSERT INTO Employee (id, month, salary) VALUES (4, 3, 140);
INSERT INTO Employee (id, month, salary) VALUES (4, 6, 165);
INSERT INTO Employee (id, month, salary) VALUES (4, 7, 190);
INSERT INTO Employee (id, month, salary) VALUES (4, 9, 215);
INSERT INTO Employee (id, month, salary) VALUES (4, 12, 240);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 3, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 6, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 3, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 6, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 3, 130);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 6, 155);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 7, 180);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (3, 9, 205);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 3, 140);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 6, 165);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 7, 190);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 9, 215);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (4, 12, 240);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 2, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 2, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, month, salary) VALUES (1, 4, 110);
INSERT INTO Employee (id, month, salary) VALUES (1, 5, 135);
INSERT INTO Employee (id, month, salary) VALUES (1, 7, 160);
INSERT INTO Employee (id, month, salary) VALUES (1, 10, 185);
INSERT INTO Employee (id, month, salary) VALUES (2, 4, 120);
INSERT INTO Employee (id, month, salary) VALUES (2, 5, 145);
INSERT INTO Employee (id, month, salary) VALUES (2, 7, 170);
INSERT INTO Employee (id, month, salary) VALUES (2, 10, 195);
INSERT INTO Employee (id, month, salary) VALUES (2, 11, 220);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 4, 110);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 5, 135);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 7, 160);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (1, 10, 185);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 4, 120);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 5, 145);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 7, 170);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 10, 195);
INSERT INTO [Employee] ([id], [month], [salary]) VALUES (2, 11, 220);
```
