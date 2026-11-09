---
title: "Diễn viên và đạo diễn hợp tác ít nhất ba lần"
slug: "dien-vien-va-dao-dien-hop-tac-it-nhat-ba-lan"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `ActorDirector`

| Column Name | Type |
| :--- | :--- |
| actor_id | int |
| director_id | int |
| timestamp | int |

`timestamp` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng ghi nhận một lần hợp tác giữa một diễn viên (`actor_id`) và một đạo diễn (`director_id`) tại thời điểm `timestamp`.

Viết giải pháp SQL để tìm các cặp diễn viên và đạo diễn (`actor_id`, `director_id`) đã hợp tác cùng nhau **ít nhất 3 lần**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `ActorDirector`:

| actor_id | director_id | timestamp |
| :--- | :--- | :--- |
| 1 | 1 | 0 |
| 1 | 1 | 1 |
| 1 | 1 | 2 |
| 1 | 2 | 3 |
| 1 | 2 | 4 |
| 2 | 1 | 5 |
| 2 | 1 | 6 |

#### Kết quả đầu ra (Output):

| actor_id | director_id |
| :--- | :--- |
| 1 | 1 |

#### Giải thích:

Cặp duy nhất (`actor_id = 1`, `director_id = 1`) đã hợp tác cùng nhau 3 lần tại các thời điểm `timestamp` là 0, 1 và 2. Các cặp còn lại chỉ hợp tác 2 lần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT actor_id, director_id
FROM ActorDirector
GROUP BY actor_id, director_id
HAVING COUNT(1) >= 3;
```

```sql:solution:mssql
SELECT [actor_id], [director_id]
FROM [ActorDirector]
GROUP BY [actor_id], [director_id]
HAVING COUNT(1) >= 3;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS ActorDirector (
    actor_id INT,
    director_id INT,
    timestamp INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ActorDirector')
CREATE TABLE [ActorDirector] (
    [actor_id] INT,
    [director_id] INT,
    [timestamp] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 0);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 6);
```

```testcase:001-sample:sample:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 0);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 6);
```

```testcase:002-sample:sample:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 6);
```

```testcase:002-sample:sample:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 6);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 3);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 3);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 13);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 14);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 15);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 16);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 17);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 18);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 19);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 20);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 21);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 13);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 14);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 15);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 16);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 17);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 18);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 19);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 20);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 21);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 2, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 2, 13);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 2, 14);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 15);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 2, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 2, 13);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 2, 14);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 15);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 9);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 9);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 11);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 11);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 3, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 3, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 3, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 3, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 13);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 14);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 15);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 16);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 17);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 18);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 19);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 20);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 3, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 3, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 3, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 3, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 13);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 14);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 15);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 16);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 17);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 18);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 19);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 20);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 3, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 3, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 3, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 3, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 2, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 2, 13);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 3, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 3, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 3, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 3, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 2, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 2, 13);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 13);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 13);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 6);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 6);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 13);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 14);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 15);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 16);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 17);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 13);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 14);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 15);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 16);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 17);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 12);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 12);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 2, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 5, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 13);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 14);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 15);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 2, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 5, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 13);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 14);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 15);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 1, 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 5, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 8);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 5, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 8);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 3, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 3, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 3, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 3, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 3, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 2, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 4, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 2, 12);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 3, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 3, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 3, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 3, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 3, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 2, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 4, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 2, 12);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 1, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 4, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 3, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 3, 12);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 1, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 4, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 3, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 3, 12);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 5, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 5, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 2, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 2, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 2, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 2, 6);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 5, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 5, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 2, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 2, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 2, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 2, 6);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 1, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 2, 3);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 1, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 2, 3);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 1, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 4, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 5, 12);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (2, 4, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (1, 5, 12);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 1);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (4, 4, 2);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 3);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 4);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 5);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 6);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 5, 7);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 3, 8);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (5, 3, 9);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 10);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 11);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 12);
INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (3, 3, 13);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 1);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (4, 4, 2);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 3);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 4);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 5);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 6);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 5, 7);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 3, 8);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (5, 3, 9);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 10);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 11);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 12);
INSERT INTO [ActorDirector] ([actor_id], [director_id], [timestamp]) VALUES (3, 3, 13);
```
