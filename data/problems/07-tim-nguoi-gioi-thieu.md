---
title: "Tìm người giới thiệu"
slug: "tim-nguoi-gioi-thieu"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Filter"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customer`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| referee_id | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này cho biết mã ID của một khách hàng, tên của họ, và mã ID của người đã giới thiệu họ (`referee_id`).

Viết câu lệnh SQL để tìm tên của các khách hàng thỏa mãn:
1. Được giới thiệu bởi khách hàng có `id != 2`, hoặc
2. Không có ai giới thiệu (nghĩa là `referee_id` có giá trị `null`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customer`:

| id | name | referee_id |
| :--- | :--- | :--- |
| 1 | Will | null |
| 2 | Jane | null |
| 3 | Alex | 2 |
| 4 | Bill | null |
| 5 | Zack | 1 |
| 6 | Mark | 2 |

#### Kết quả đầu ra (Output):

| name |
| :--- |
| Will |
| Jane |
| Bill |
| Zack |

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT name
FROM Customer
WHERE referee_id != 2 OR referee_id IS NULL;
```

```sql:solution:mssql
SELECT [name]
FROM [Customer]
WHERE [referee_id] != 2 OR [referee_id] IS NULL;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customer (
    id INT,
    name VARCHAR(25),
    referee_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customer')
CREATE TABLE [Customer] (
    [id] INT,
    [name] VARCHAR(25),
    [referee_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customer (id, name, referee_id) VALUES ('1', 'Will', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES ('2', 'Jane', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES ('3', 'Alex', '2');
INSERT INTO Customer (id, name, referee_id) VALUES ('4', 'Bill', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES ('5', 'Zack', '1');
INSERT INTO Customer (id, name, referee_id) VALUES ('6', 'Mark', '2');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Will', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Jane', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Alex', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'Bill', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Zack', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'Mark', 2);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES ('1', 'Will', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES ('2', 'Jane', '2');
INSERT INTO Customer (id, name, referee_id) VALUES ('3', 'Alex', '3');
INSERT INTO Customer (id, name, referee_id) VALUES ('4', 'Bill', '2');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Will', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Jane', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Alex', 3);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'Bill', 2);
```
