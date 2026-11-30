---
title: "Người cuối cùng đủ chỗ trên xe bus"
slug: "nguoi-cuoi-cung-du-cho-tren-xe-bus"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "CUMULATIVE SUM"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Queue`

| Column Name | Type |
| :--- | :--- |
| person_id | int |
| person_name | varchar |
| weight | int |
| turn | int |

`person_id` là cột có giá trị duy nhất của bảng này.  
Bảng này chứa thông tin về những người đang xếp hàng để lên xe bus.  
Cột `turn` xác định thứ tự bước lên xe bus của từng người (từ 1 đến n, với 1 là người lên đầu tiên).  
Cột `weight` là cân nặng (tính bằng kg) của người đó.

Xe bus có giới hạn tải trọng tối đa là `1000` kg.

Viết truy vấn SQL để tìm tên của người cuối cùng (`person_name`) có thể bước lên xe bus mà tổng cân nặng của tất cả những người đã lên xe không vượt quá giới hạn tải trọng. Đảm bảo rằng người đầu tiên luôn có cân nặng không vượt quá giới hạn.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Queue`:

| person_id | person_name | weight | turn |
| :--- | :--- | :--- | :--- |
| 5 | Alice | 250 | 1 |
| 4 | Bob | 175 | 5 |
| 3 | Alex | 350 | 2 |
| 6 | John Winston | 400 | 3 |
| 2 | Marie | 200 | 4 |
| 1 | Winston | 500 | 6 |

#### Kết quả đầu ra (Output):

| person_name |
| :--- |
| John Winston |

#### Giải thích:

Thứ tự lên xe bus theo cột `turn`:
- Lượt 1: Alice (250 kg) -> Tổng cân nặng: 250 kg.
- Lượt 2: Alex (350 kg) -> Tổng cân nặng: 250 + 350 = 600 kg.
- Lượt 3: John Winston (400 kg) -> Tổng cân nặng: 600 + 400 = 1000 kg (vẫn thỏa mãn <= 1000 kg).
- Lượt 4: Marie (200 kg) -> Tổng cân nặng: 1000 + 200 = 1200 kg (vượt quá 1000 kg).
Do đó, John Winston là người cuối cùng có thể bước lên xe bus.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH CumulativeQueue AS (
    SELECT
        person_name,
        turn,
        SUM(weight) OVER (ORDER BY turn ASC) AS total_weight
    FROM Queue
)
SELECT person_name
FROM CumulativeQueue
WHERE total_weight <= 1000
ORDER BY turn DESC
LIMIT 1;
```

```sql:solution:mssql
WITH CumulativeQueue AS (
    SELECT
        [person_name],
        [turn],
        SUM([weight]) OVER (ORDER BY [turn] ASC) AS total_weight
    FROM [Queue]
)
SELECT TOP 1 [person_name]
FROM CumulativeQueue
WHERE total_weight <= 1000
ORDER BY [turn] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Queue (
    person_id INT,
    person_name VARCHAR(50),
    weight INT,
    turn INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Queue')
CREATE TABLE [Queue] (
    [person_id] INT,
    [person_name] VARCHAR(50),
    [weight] INT,
    [turn] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Queue (person_id, person_name, weight, turn) values ('5', 'Alice', '250', '1');
insert into Queue (person_id, person_name, weight, turn) values ('4', 'Bob', '175', '5');
insert into Queue (person_id, person_name, weight, turn) values ('3', 'Alex', '350', '2');
insert into Queue (person_id, person_name, weight, turn) values ('6', 'John Cena', '400', '3');
insert into Queue (person_id, person_name, weight, turn) values ('1', 'Winston', '500', '6');
insert into Queue (person_id, person_name, weight, turn) values ('2', 'Marie', '200', '4');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (5, 'Alice', 250, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (4, 'Bob', 175, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (3, 'Alex', 350, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (6, 'John Cena', 400, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (1, 'Winston', 500, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (2, 'Marie', 200, 4);
```

```testcase:002-sample:sample:mysql
insert into Queue (person_id, person_name, weight, turn) values ('5', 'Alice', '250', '1');
insert into Queue (person_id, person_name, weight, turn) values ('5', 'Alice', '250', '1');
insert into Queue (person_id, person_name, weight, turn) values ('4', 'Bob', '175', '5');
insert into Queue (person_id, person_name, weight, turn) values ('4', 'Bob', '175', '5');
insert into Queue (person_id, person_name, weight, turn) values ('3', 'Alex', '350', '2');
insert into Queue (person_id, person_name, weight, turn) values ('3', 'Alex', '350', '2');
insert into Queue (person_id, person_name, weight, turn) values ('6', 'John Cena', '400', '3');
insert into Queue (person_id, person_name, weight, turn) values ('6', 'John Cena', '400', '3');
insert into Queue (person_id, person_name, weight, turn) values ('1', 'Winston', '500', '6');
insert into Queue (person_id, person_name, weight, turn) values ('1', 'Winston', '500', '6');
insert into Queue (person_id, person_name, weight, turn) values ('2', 'Marie', '200', '4');
insert into Queue (person_id, person_name, weight, turn) values ('2', 'Marie', '200', '4');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (5, 'Alice', 250, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (5, 'Alice', 250, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (4, 'Bob', 175, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (4, 'Bob', 175, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (3, 'Alex', 350, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (3, 'Alex', 350, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (6, 'John Cena', 400, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (6, 'John Cena', 400, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (1, 'Winston', 500, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (1, 'Winston', 500, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (2, 'Marie', 200, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (2, 'Marie', 200, 4);
```

```testcase:003-hidden:hidden:mysql
insert into Queue (person_id, person_name, weight, turn) values ('5', 'Alice', '250', '1');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (5, 'Alice', 250, 1);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (1, 'Heavy Person', 1000, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (1, 'Heavy Person', 1000, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Frank', 338, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Bob', 344, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Alice', 311, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Henry', 175, 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Frank', 338, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Bob', 344, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Alice', 311, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Henry', 175, 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Frank', 315, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'David', 317, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Alice', 215, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Grace', 285, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Bob', 300, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Henry', 122, 6);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Frank', 315, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'David', 317, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Alice', 215, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Grace', 285, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Bob', 300, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Henry', 122, 6);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Alice', 107, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Frank', 111, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Bob', 196, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Ivy', 286, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Charlie', 209, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Jack', 343, 6);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Alice', 107, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Frank', 111, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Bob', 196, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Ivy', 286, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Charlie', 209, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Jack', 343, 6);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Henry', 295, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Ivy', 136, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Emma', 223, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Alice', 313, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Grace', 227, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'David', 241, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Bob', 319, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Charlie', 106, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Frank', 261, 9);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Henry', 295, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Ivy', 136, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Emma', 223, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Alice', 313, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Grace', 227, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'David', 241, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Bob', 319, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Charlie', 106, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Frank', 261, 9);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Emma', 143, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Frank', 223, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Bob', 277, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Charlie', 276, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Henry', 185, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Grace', 322, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Jack', 221, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Ivy', 316, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Alice', 142, 9);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (100, 'David', 102, 10);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Emma', 143, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Frank', 223, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Bob', 277, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Charlie', 276, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Henry', 185, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Grace', 322, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Jack', 221, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Ivy', 316, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Alice', 142, 9);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (100, 'David', 102, 10);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Frank', 143, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Ivy', 196, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Bob', 306, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Grace', 337, 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Frank', 143, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Ivy', 196, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Bob', 306, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Grace', 337, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Emma', 150, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Alice', 151, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'David', 109, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Jack', 260, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Charlie', 326, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Emma', 150, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Alice', 151, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'David', 109, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Jack', 260, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Charlie', 326, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'David', 330, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Frank', 231, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Emma', 150, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Ivy', 252, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Jack', 222, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Bob', 155, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Charlie', 338, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Henry', 228, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Alice', 207, 9);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'David', 330, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Frank', 231, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Emma', 150, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Ivy', 252, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Jack', 222, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Bob', 155, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Charlie', 338, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Henry', 228, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Alice', 207, 9);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Grace', 313, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Charlie', 157, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Bob', 164, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'David', 178, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Jack', 304, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Frank', 195, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Ivy', 343, 7);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Grace', 313, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Charlie', 157, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Bob', 164, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'David', 178, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Jack', 304, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Frank', 195, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Ivy', 343, 7);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Charlie', 273, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'David', 164, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Frank', 151, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Emma', 107, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Jack', 268, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Grace', 280, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Bob', 199, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Ivy', 273, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Henry', 199, 9);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Charlie', 273, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'David', 164, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Frank', 151, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Emma', 107, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Jack', 268, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Grace', 280, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Bob', 199, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Ivy', 273, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Henry', 199, 9);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Emma', 334, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Bob', 319, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Grace', 274, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Frank', 194, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Henry', 277, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Ivy', 110, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Jack', 287, 7);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Emma', 334, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Bob', 319, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Grace', 274, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Frank', 194, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Henry', 277, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Ivy', 110, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Jack', 287, 7);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Alice', 190, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Charlie', 101, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Frank', 133, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Grace', 298, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Ivy', 345, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Alice', 190, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Charlie', 101, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Frank', 133, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Grace', 298, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Ivy', 345, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'David', 202, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Jack', 296, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Bob', 298, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Henry', 165, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Charlie', 236, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'David', 202, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Jack', 296, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Bob', 298, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Henry', 165, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Charlie', 236, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Frank', 190, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Grace', 283, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Bob', 290, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Henry', 211, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Emma', 141, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Charlie', 287, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'David', 162, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Jack', 338, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Alice', 314, 9);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Frank', 190, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Grace', 283, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Bob', 290, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Henry', 211, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Emma', 141, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Charlie', 287, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'David', 162, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Jack', 338, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Alice', 314, 9);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'David', 149, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Ivy', 219, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Alice', 143, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Frank', 179, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Emma', 246, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Grace', 334, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Charlie', 232, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Henry', 198, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Jack', 311, 9);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (100, 'Bob', 132, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'David', 149, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Ivy', 219, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Alice', 143, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Frank', 179, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Emma', 246, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Grace', 334, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Charlie', 232, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Henry', 198, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Jack', 311, 9);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (100, 'Bob', 132, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Emma', 291, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Grace', 346, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Henry', 103, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Frank', 152, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Ivy', 297, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Bob', 239, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Charlie', 158, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Emma', 291, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Grace', 346, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Henry', 103, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Frank', 152, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Ivy', 297, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Bob', 239, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Charlie', 158, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Henry', 246, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Alice', 319, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Ivy', 325, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'David', 284, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Grace', 300, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Jack', 236, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Charlie', 332, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Frank', 104, 8);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Henry', 246, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Alice', 319, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Ivy', 325, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'David', 284, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Grace', 300, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Jack', 236, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Charlie', 332, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Frank', 104, 8);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'Ivy', 203, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Alice', 200, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Grace', 335, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Bob', 301, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Frank', 207, 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'Ivy', 203, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Alice', 200, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Grace', 335, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Bob', 301, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Frank', 207, 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'David', 100, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Jack', 227, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Ivy', 130, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Bob', 296, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Henry', 238, 5);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (60, 'Grace', 286, 6);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (70, 'Charlie', 163, 7);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (80, 'Frank', 333, 8);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (90, 'Alice', 322, 9);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (100, 'Emma', 254, 10);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'David', 100, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Jack', 227, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Ivy', 130, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Bob', 296, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Henry', 238, 5);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (60, 'Grace', 286, 6);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (70, 'Charlie', 163, 7);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (80, 'Frank', 333, 8);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (90, 'Alice', 322, 9);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (100, 'Emma', 254, 10);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (10, 'David', 169, 1);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (20, 'Charlie', 170, 2);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (30, 'Jack', 274, 3);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (40, 'Frank', 144, 4);
INSERT INTO Queue (person_id, person_name, weight, turn) VALUES (50, 'Ivy', 255, 5);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (10, 'David', 169, 1);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (20, 'Charlie', 170, 2);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (30, 'Jack', 274, 3);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (40, 'Frank', 144, 4);
INSERT INTO [Queue] ([person_id], [person_name], [weight], [turn]) VALUES (50, 'Ivy', 255, 5);
```