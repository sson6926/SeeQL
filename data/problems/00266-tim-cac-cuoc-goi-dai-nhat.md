---
title: "Tìm các cuộc gọi dài nhất"
slug: "tim-cac-cuoc-goi-dai-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Contacts`

| Column Name | Type |
| :--- | :--- |
| id | int |
| first_name | varchar |
| last_name | varchar |

`id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh người liên hệ `id`, tên `first_name` và họ `last_name`.

Bảng: `Calls`

| Column Name | Type |
| :--- | :--- |
| contact_id | int |
| type | enum |
| duration | int |

`(contact_id, type, duration)` là khóa chính (cụm cột có giá trị duy nhất) của bảng này.  
`contact_id` là khóa ngoại tham chiếu đến bảng `Contacts`.  
Cột `type` là kiểu ENUM gồm hai giá trị: `'incoming'` (cuộc gọi đến) và `'outgoing'` (cuộc gọi đi).  
Cột `duration` biểu thị thời lượng cuộc gọi tính bằng giây.

Viết một giải pháp SQL để tìm **3 cuộc gọi dài nhất** cho mỗi loại cuộc gọi (`incoming` và `outgoing`).

Yêu cầu định dạng:
- Định dạng thời lượng cuộc gọi thành chuỗi `HH:MM:SS`.
- Nếu có sự đồng hạng về thời lượng cuộc gọi dẫn đến việc phân chia top 3, sử dụng hàm xếp hạng để giữ lại tất cả các cuộc gọi có thứ hạng `<= 3`.
- Bảng kết quả gồm các cột: `first_name`, `type`, `duration_formatted`.
- Sắp xếp kết quả theo `type` **giảm dần**, `duration_formatted` **giảm dần**, sau đó theo `first_name` **giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Contacts`:

| id | first_name | last_name |
| :--- | :--- | :--- |
| 1 | John | Doe |
| 2 | Jane | Smith |
| 3 | Alice | Johnson |
| 4 | Michael | Brown |
| 5 | Emily | Davis |

Bảng `Calls`:

| contact_id | type | duration |
| :--- | :--- | :--- |
| 1 | incoming | 120 |
| 1 | outgoing | 180 |
| 2 | incoming | 300 |
| 2 | outgoing | 240 |
| 3 | incoming | 150 |
| 3 | outgoing | 360 |
| 4 | incoming | 420 |
| 4 | outgoing | 200 |
| 5 | incoming | 180 |
| 5 | outgoing | 280 |

#### Kết quả đầu ra (Output):

| first_name | type | duration_formatted |
| :--- | :--- | :--- |
| Alice | outgoing | 00:06:00 |
| Emily | outgoing | 00:04:40 |
| Jane | outgoing | 00:04:00 |
| Michael | incoming | 00:07:00 |
| Jane | incoming | 00:05:00 |
| Emily | incoming | 00:03:00 |

#### Giải thích:

- Đối với cuộc gọi đi (`outgoing`):
  - Alice có cuộc gọi 360s (00:06:00) -> Hạng 1.
  - Emily có cuộc gọi 280s (00:04:40) -> Hạng 2.
  - Jane có cuộc gọi 240s (00:04:00) -> Hạng 3.
- Đối với cuộc gọi đến (`incoming`):
  - Michael có cuộc gọi 420s (00:07:00) -> Hạng 1.
  - Jane có cuộc gọi 300s (00:05:00) -> Hạng 2.
  - Emily có cuộc gọi 180s (00:03:00) -> Hạng 3.
- Kết quả được sắp xếp theo `type` giảm dần (outgoing trước incoming), tiếp đến thời lượng giảm dần và tên giảm dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        c2.first_name,
        c1.type,
        DATE_FORMAT(SEC_TO_TIME(c1.duration), "%H:%i:%s") AS duration_formatted,
        RANK() OVER (
            PARTITION BY c1.type
            ORDER BY c1.duration DESC
        ) AS rk
    FROM Calls c1
    JOIN Contacts c2 ON c1.contact_id = c2.id
)
SELECT
    first_name,
    type,
    duration_formatted
FROM T
WHERE rk <= 3
ORDER BY type DESC, duration_formatted DESC, first_name DESC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        c2.[first_name],
        c1.[type],
        RIGHT('0' + CAST(c1.[duration] / 3600 AS VARCHAR(10)), 2) + ':' +
        RIGHT('0' + CAST((c1.[duration] % 3600) / 60 AS VARCHAR(2)), 2) + ':' +
        RIGHT('0' + CAST(c1.[duration] % 60 AS VARCHAR(2)), 2) AS duration_formatted,
        RANK() OVER (
            PARTITION BY c1.[type]
            ORDER BY c1.[duration] DESC
        ) AS rk
    FROM [Calls] c1
    JOIN [Contacts] c2 ON c1.[contact_id] = c2.[id]
)
SELECT
    [first_name],
    [type],
    duration_formatted
FROM T
WHERE rk <= 3
ORDER BY [type] DESC, duration_formatted DESC, [first_name] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Contacts (
    id INT,
    first_name VARCHAR(20),
    last_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Calls (
    contact_id INT,
    type ENUM('incoming', 'outgoing'),
    duration INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Contacts')
CREATE TABLE [Contacts] (
    [id] INT,
    [first_name] VARCHAR(20),
    [last_name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Calls')
CREATE TABLE [Calls] (
    [contact_id] INT,
    [type] VARCHAR(20),
    [duration] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'John', 'Doe');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Jane', 'Smith');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'Alice', 'Johnson');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'Michael', 'Brown');
INSERT INTO Contacts (id, first_name, last_name) VALUES (5, 'Emily', 'Davis');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 120);
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 180);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 240);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'incoming', 150);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'outgoing', 360);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'incoming', 420);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'outgoing', 200);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'incoming', 180);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'outgoing', 280);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'John', 'Doe');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Jane', 'Smith');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'Alice', 'Johnson');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'Michael', 'Brown');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (5, 'Emily', 'Davis');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 120);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 180);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 240);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'incoming', 150);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'outgoing', 360);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'incoming', 420);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'outgoing', 200);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'incoming', 180);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'outgoing', 280);
```

```testcase:002-sample:sample:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Alex', 'Lee');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Bob', 'Ray');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 60);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 90);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Alex', 'Lee');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Bob', 'Ray');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 60);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 90);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Alone', 'Guy');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Alone', 'Guy');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'User', 'One');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'User', 'One');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'User', 'Two');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 200);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'User', 'Two');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 200);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'C', 'Z');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 200);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'incoming', 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'C', 'Z');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 200);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'incoming', 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'C', 'Z');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 200);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'outgoing', 100);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'C', 'Z');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 200);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'outgoing', 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', 'Z');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 500);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 500);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', 'Z');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 500);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 500);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'C', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'D', 'Z');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 400);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'incoming', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'incoming', 300);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'C', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'D', 'Z');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 400);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'incoming', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'incoming', 300);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'C', 'Z');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'D', 'Z');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 500);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 400);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'outgoing', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'outgoing', 200);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'C', 'Z');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'D', 'Z');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 500);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 400);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'outgoing', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'outgoing', 200);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Long', 'Call');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 3661);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Long', 'Call');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 3661);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Zero', 'Sec');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Zero', 'Sec');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'TenHours', 'Caller');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 36000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'TenHours', 'Caller');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 36000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Name1', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Name2', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'Name3', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'Name4', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (5, 'Name5', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (6, 'Name6', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (7, 'Name7', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (8, 'Name8', 'Last');
INSERT INTO Contacts (id, first_name, last_name) VALUES (9, 'Name9', 'Last');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 123);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 246);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'outgoing', 369);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'incoming', 492);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'outgoing', 615);
INSERT INTO Calls (contact_id, type, duration) VALUES (6, 'incoming', 738);
INSERT INTO Calls (contact_id, type, duration) VALUES (7, 'outgoing', 861);
INSERT INTO Calls (contact_id, type, duration) VALUES (8, 'incoming', 984);
INSERT INTO Calls (contact_id, type, duration) VALUES (9, 'outgoing', 1107);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Name1', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Name2', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'Name3', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'Name4', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (5, 'Name5', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (6, 'Name6', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (7, 'Name7', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (8, 'Name8', 'Last');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (9, 'Name9', 'Last');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 123);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 246);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'outgoing', 369);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'incoming', 492);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'outgoing', 615);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (6, 'incoming', 738);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (7, 'outgoing', 861);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (8, 'incoming', 984);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (9, 'outgoing', 1107);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Multi', 'Calls');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 100);
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 200);
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 400);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Multi', 'Calls');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 100);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 200);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 400);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Zach', 'A');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Adam', 'B');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 300);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 300);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Zach', 'A');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Adam', 'B');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 300);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 300);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Aaron', 'A');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Zoe', 'B');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 250);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 250);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Aaron', 'A');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Zoe', 'B');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 250);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 250);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Person1', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Person2', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'Person3', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'Person4', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (5, 'Person5', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (6, 'Person6', 'Test');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 950);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 900);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'incoming', 850);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'incoming', 800);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'incoming', 750);
INSERT INTO Calls (contact_id, type, duration) VALUES (6, 'incoming', 700);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Person1', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Person2', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'Person3', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'Person4', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (5, 'Person5', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (6, 'Person6', 'Test');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 950);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 900);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'incoming', 850);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'incoming', 800);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'incoming', 750);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (6, 'incoming', 700);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Person1', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'Person2', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'Person3', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'Person4', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (5, 'Person5', 'Test');
INSERT INTO Contacts (id, first_name, last_name) VALUES (6, 'Person6', 'Test');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 950);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 900);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'outgoing', 850);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'outgoing', 800);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'outgoing', 750);
INSERT INTO Calls (contact_id, type, duration) VALUES (6, 'outgoing', 700);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Person1', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'Person2', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'Person3', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'Person4', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (5, 'Person5', 'Test');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (6, 'Person6', 'Test');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 950);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 900);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'outgoing', 850);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'outgoing', 800);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'outgoing', 750);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (6, 'outgoing', 700);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', '1');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', '2');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'C', '3');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'D', '4');
INSERT INTO Contacts (id, first_name, last_name) VALUES (5, 'E', '5');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 500);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 500);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'incoming', 500);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'incoming', 500);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'incoming', 500);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', '1');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', '2');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'C', '3');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'D', '4');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (5, 'E', '5');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 500);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 500);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'incoming', 500);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'incoming', 500);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'incoming', 500);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', '1');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', '2');
INSERT INTO Contacts (id, first_name, last_name) VALUES (3, 'C', '3');
INSERT INTO Contacts (id, first_name, last_name) VALUES (4, 'D', '4');
INSERT INTO Contacts (id, first_name, last_name) VALUES (5, 'E', '5');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 600);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 600);
INSERT INTO Calls (contact_id, type, duration) VALUES (3, 'outgoing', 600);
INSERT INTO Calls (contact_id, type, duration) VALUES (4, 'outgoing', 600);
INSERT INTO Calls (contact_id, type, duration) VALUES (5, 'outgoing', 600);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', '1');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', '2');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (3, 'C', '3');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (4, 'D', '4');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (5, 'E', '5');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 600);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 600);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (3, 'outgoing', 600);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (4, 'outgoing', 600);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (5, 'outgoing', 600);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Quick', 'Call');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 5);
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 8);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Quick', 'Call');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 5);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 8);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'A', 'X');
INSERT INTO Contacts (id, first_name, last_name) VALUES (2, 'B', 'Y');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 7200);
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'outgoing', 3600);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'incoming', 1800);
INSERT INTO Calls (contact_id, type, duration) VALUES (2, 'outgoing', 900);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'A', 'X');
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (2, 'B', 'Y');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 7200);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'outgoing', 3600);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'incoming', 1800);
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (2, 'outgoing', 900);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Contacts (id, first_name, last_name) VALUES (1, 'Final', 'User');
INSERT INTO Calls (contact_id, type, duration) VALUES (1, 'incoming', 45);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Contacts] ([id], [first_name], [last_name]) VALUES (1, 'Final', 'User');
INSERT INTO [Calls] ([contact_id], [type], [duration]) VALUES (1, 'incoming', 45);
```
