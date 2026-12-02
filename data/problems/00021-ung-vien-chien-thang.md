---
title: "Ứng viên chiến thắng"
slug: "ung-vien-chien-thang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Candidate`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về mã định danh (id) và tên của một ứng viên.

Bảng: `Vote`

| Column Name | Type |
| :--- | :--- |
| id | int |
| candidateId | int |

`id` là khóa chính tự tăng của bảng này.  
`candidateId` là khóa ngoại tham chiếu đến cột `id` trong bảng `Candidate`.  
Mỗi dòng trong bảng này ghi nhận lượt bình chọn thứ `id` dành cho ứng viên có mã `candidateId`.

Viết truy vấn SQL để báo cáo tên của ứng viên chiến thắng (tức là ứng viên nhận được nhiều phiếu bầu nhất).

Dữ liệu đầu vào được đảm bảo rằng luôn có **duy nhất một ứng viên chiến thắng** trong cuộc bầu cử.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Candidate`:

| id | name |
| :--- | :--- |
| 1 | A |
| 2 | B |
| 3 | C |
| 4 | D |
| 5 | E |

Bảng `Vote`:

| id | candidateId |
| :--- | :--- |
| 1 | 2 |
| 2 | 4 |
| 3 | 3 |
| 4 | 2 |
| 5 | 5 |

#### Kết quả đầu ra (Output):

| name |
| :--- |
| B |

#### Giải thích:

Ứng viên B nhận được 2 phiếu bầu. Các ứng viên C, D và E mỗi người nhận được 1 phiếu bầu.  
Ứng viên B là người có số phiếu cao nhất nên là người chiến thắng.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT c.name
FROM Candidate c
JOIN Vote v ON c.id = v.candidateId
GROUP BY c.id, c.name
ORDER BY COUNT(v.id) DESC
LIMIT 1;
```

```sql:solution:mssql
SELECT TOP 1 c.[name]
FROM [Candidate] c
JOIN [Vote] v ON c.[id] = v.[candidateId]
GROUP BY c.[id], c.[name]
ORDER BY COUNT(v.[id]) DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Candidate (
    id INT,
    name VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS Vote (
    id INT,
    candidateId INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Candidate')
CREATE TABLE [Candidate] (
    [id] INT,
    [name] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Vote')
CREATE TABLE [Vote] (
    [id] INT,
    [candidateId] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'A');
INSERT INTO Candidate (id, name) VALUES (2, 'B');
INSERT INTO Candidate (id, name) VALUES (3, 'C');
INSERT INTO Candidate (id, name) VALUES (4, 'D');
INSERT INTO Candidate (id, name) VALUES (5, 'E');
INSERT INTO Vote (id, candidateId) VALUES (1, 2);
INSERT INTO Vote (id, candidateId) VALUES (2, 4);
INSERT INTO Vote (id, candidateId) VALUES (3, 3);
INSERT INTO Vote (id, candidateId) VALUES (4, 2);
INSERT INTO Vote (id, candidateId) VALUES (5, 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'A');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'B');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'C');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'D');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'E');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'Alice');
INSERT INTO Candidate (id, name) VALUES (2, 'Bob');
INSERT INTO Candidate (id, name) VALUES (3, 'Charlie');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'Alice');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Bob');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Charlie');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 2);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Vote (id, candidateId) VALUES (1, 4);
INSERT INTO Vote (id, candidateId) VALUES (2, 4);
INSERT INTO Vote (id, candidateId) VALUES (3, 4);
INSERT INTO Vote (id, candidateId) VALUES (4, 4);
INSERT INTO Vote (id, candidateId) VALUES (5, 4);
INSERT INTO Vote (id, candidateId) VALUES (6, 4);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 1);
INSERT INTO Vote (id, candidateId) VALUES (11, 3);
INSERT INTO Vote (id, candidateId) VALUES (12, 5);
INSERT INTO Vote (id, candidateId) VALUES (13, 5);
INSERT INTO Vote (id, candidateId) VALUES (14, 5);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 5);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Vote (id, candidateId) VALUES (1, 5);
INSERT INTO Vote (id, candidateId) VALUES (2, 5);
INSERT INTO Vote (id, candidateId) VALUES (3, 5);
INSERT INTO Vote (id, candidateId) VALUES (4, 5);
INSERT INTO Vote (id, candidateId) VALUES (5, 5);
INSERT INTO Vote (id, candidateId) VALUES (6, 5);
INSERT INTO Vote (id, candidateId) VALUES (7, 5);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 1);
INSERT INTO Vote (id, candidateId) VALUES (11, 1);
INSERT INTO Vote (id, candidateId) VALUES (12, 1);
INSERT INTO Vote (id, candidateId) VALUES (13, 3);
INSERT INTO Vote (id, candidateId) VALUES (14, 4);
INSERT INTO Vote (id, candidateId) VALUES (15, 4);
INSERT INTO Vote (id, candidateId) VALUES (16, 6);
INSERT INTO Vote (id, candidateId) VALUES (17, 6);
INSERT INTO Vote (id, candidateId) VALUES (18, 6);
INSERT INTO Vote (id, candidateId) VALUES (19, 6);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (15, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (16, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (17, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (18, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (19, 6);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Vote (id, candidateId) VALUES (1, 6);
INSERT INTO Vote (id, candidateId) VALUES (2, 6);
INSERT INTO Vote (id, candidateId) VALUES (3, 6);
INSERT INTO Vote (id, candidateId) VALUES (4, 2);
INSERT INTO Vote (id, candidateId) VALUES (5, 4);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 4);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Candidate (id, name) VALUES (8, 'Kelly');
INSERT INTO Vote (id, candidateId) VALUES (1, 7);
INSERT INTO Vote (id, candidateId) VALUES (2, 7);
INSERT INTO Vote (id, candidateId) VALUES (3, 7);
INSERT INTO Vote (id, candidateId) VALUES (4, 7);
INSERT INTO Vote (id, candidateId) VALUES (5, 1);
INSERT INTO Vote (id, candidateId) VALUES (6, 2);
INSERT INTO Vote (id, candidateId) VALUES (7, 2);
INSERT INTO Vote (id, candidateId) VALUES (8, 4);
INSERT INTO Vote (id, candidateId) VALUES (9, 5);
INSERT INTO Vote (id, candidateId) VALUES (10, 5);
INSERT INTO Vote (id, candidateId) VALUES (11, 8);
INSERT INTO Vote (id, candidateId) VALUES (12, 8);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Candidate] ([id], [name]) VALUES (8, 'Kelly');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 8);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Candidate (id, name) VALUES (8, 'Kelly');
INSERT INTO Candidate (id, name) VALUES (9, 'Leo');
INSERT INTO Vote (id, candidateId) VALUES (1, 8);
INSERT INTO Vote (id, candidateId) VALUES (2, 8);
INSERT INTO Vote (id, candidateId) VALUES (3, 8);
INSERT INTO Vote (id, candidateId) VALUES (4, 8);
INSERT INTO Vote (id, candidateId) VALUES (5, 8);
INSERT INTO Vote (id, candidateId) VALUES (6, 2);
INSERT INTO Vote (id, candidateId) VALUES (7, 3);
INSERT INTO Vote (id, candidateId) VALUES (8, 3);
INSERT INTO Vote (id, candidateId) VALUES (9, 4);
INSERT INTO Vote (id, candidateId) VALUES (10, 4);
INSERT INTO Vote (id, candidateId) VALUES (11, 4);
INSERT INTO Vote (id, candidateId) VALUES (12, 6);
INSERT INTO Vote (id, candidateId) VALUES (13, 7);
INSERT INTO Vote (id, candidateId) VALUES (14, 7);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Candidate] ([id], [name]) VALUES (8, 'Kelly');
INSERT INTO [Candidate] ([id], [name]) VALUES (9, 'Leo');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 7);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 1);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
INSERT INTO Vote (id, candidateId) VALUES (5, 1);
INSERT INTO Vote (id, candidateId) VALUES (6, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 1);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
INSERT INTO Vote (id, candidateId) VALUES (5, 1);
INSERT INTO Vote (id, candidateId) VALUES (6, 1);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 2);
INSERT INTO Vote (id, candidateId) VALUES (9, 2);
INSERT INTO Vote (id, candidateId) VALUES (10, 2);
INSERT INTO Vote (id, candidateId) VALUES (11, 2);
INSERT INTO Vote (id, candidateId) VALUES (12, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Vote (id, candidateId) VALUES (1, 3);
INSERT INTO Vote (id, candidateId) VALUES (2, 3);
INSERT INTO Vote (id, candidateId) VALUES (3, 3);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Vote (id, candidateId) VALUES (1, 2);
INSERT INTO Vote (id, candidateId) VALUES (2, 2);
INSERT INTO Vote (id, candidateId) VALUES (3, 2);
INSERT INTO Vote (id, candidateId) VALUES (4, 2);
INSERT INTO Vote (id, candidateId) VALUES (5, 3);
INSERT INTO Vote (id, candidateId) VALUES (6, 3);
INSERT INTO Vote (id, candidateId) VALUES (7, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 1);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
INSERT INTO Vote (id, candidateId) VALUES (5, 1);
INSERT INTO Vote (id, candidateId) VALUES (6, 2);
INSERT INTO Vote (id, candidateId) VALUES (7, 2);
INSERT INTO Vote (id, candidateId) VALUES (8, 3);
INSERT INTO Vote (id, candidateId) VALUES (9, 3);
INSERT INTO Vote (id, candidateId) VALUES (10, 3);
INSERT INTO Vote (id, candidateId) VALUES (11, 5);
INSERT INTO Vote (id, candidateId) VALUES (12, 6);
INSERT INTO Vote (id, candidateId) VALUES (13, 6);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 6);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Vote (id, candidateId) VALUES (1, 7);
INSERT INTO Vote (id, candidateId) VALUES (2, 7);
INSERT INTO Vote (id, candidateId) VALUES (3, 7);
INSERT INTO Vote (id, candidateId) VALUES (4, 7);
INSERT INTO Vote (id, candidateId) VALUES (5, 7);
INSERT INTO Vote (id, candidateId) VALUES (6, 7);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 1);
INSERT INTO Vote (id, candidateId) VALUES (11, 3);
INSERT INTO Vote (id, candidateId) VALUES (12, 4);
INSERT INTO Vote (id, candidateId) VALUES (13, 4);
INSERT INTO Vote (id, candidateId) VALUES (14, 5);
INSERT INTO Vote (id, candidateId) VALUES (15, 5);
INSERT INTO Vote (id, candidateId) VALUES (16, 5);
INSERT INTO Vote (id, candidateId) VALUES (17, 6);
INSERT INTO Vote (id, candidateId) VALUES (18, 6);
INSERT INTO Vote (id, candidateId) VALUES (19, 6);
INSERT INTO Vote (id, candidateId) VALUES (20, 6);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (15, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (16, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (17, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (18, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (19, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (20, 6);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Candidate (id, name) VALUES (8, 'Kelly');
INSERT INTO Vote (id, candidateId) VALUES (1, 7);
INSERT INTO Vote (id, candidateId) VALUES (2, 7);
INSERT INTO Vote (id, candidateId) VALUES (3, 7);
INSERT INTO Vote (id, candidateId) VALUES (4, 7);
INSERT INTO Vote (id, candidateId) VALUES (5, 7);
INSERT INTO Vote (id, candidateId) VALUES (6, 7);
INSERT INTO Vote (id, candidateId) VALUES (7, 7);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 1);
INSERT INTO Vote (id, candidateId) VALUES (11, 2);
INSERT INTO Vote (id, candidateId) VALUES (12, 2);
INSERT INTO Vote (id, candidateId) VALUES (13, 2);
INSERT INTO Vote (id, candidateId) VALUES (14, 2);
INSERT INTO Vote (id, candidateId) VALUES (15, 3);
INSERT INTO Vote (id, candidateId) VALUES (16, 3);
INSERT INTO Vote (id, candidateId) VALUES (17, 3);
INSERT INTO Vote (id, candidateId) VALUES (18, 3);
INSERT INTO Vote (id, candidateId) VALUES (19, 3);
INSERT INTO Vote (id, candidateId) VALUES (20, 5);
INSERT INTO Vote (id, candidateId) VALUES (21, 6);
INSERT INTO Vote (id, candidateId) VALUES (22, 6);
INSERT INTO Vote (id, candidateId) VALUES (23, 8);
INSERT INTO Vote (id, candidateId) VALUES (24, 8);
INSERT INTO Vote (id, candidateId) VALUES (25, 8);
INSERT INTO Vote (id, candidateId) VALUES (26, 8);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Candidate] ([id], [name]) VALUES (8, 'Kelly');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (15, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (16, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (17, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (18, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (19, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (20, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (21, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (22, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (23, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (24, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (25, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (26, 8);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Candidate (id, name) VALUES (8, 'Kelly');
INSERT INTO Candidate (id, name) VALUES (9, 'Leo');
INSERT INTO Vote (id, candidateId) VALUES (1, 7);
INSERT INTO Vote (id, candidateId) VALUES (2, 7);
INSERT INTO Vote (id, candidateId) VALUES (3, 7);
INSERT INTO Vote (id, candidateId) VALUES (4, 2);
INSERT INTO Vote (id, candidateId) VALUES (5, 4);
INSERT INTO Vote (id, candidateId) VALUES (6, 6);
INSERT INTO Vote (id, candidateId) VALUES (7, 8);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Candidate] ([id], [name]) VALUES (8, 'Kelly');
INSERT INTO [Candidate] ([id], [name]) VALUES (9, 'Leo');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 8);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 1);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Vote (id, candidateId) VALUES (1, 3);
INSERT INTO Vote (id, candidateId) VALUES (2, 3);
INSERT INTO Vote (id, candidateId) VALUES (3, 3);
INSERT INTO Vote (id, candidateId) VALUES (4, 3);
INSERT INTO Vote (id, candidateId) VALUES (5, 3);
INSERT INTO Vote (id, candidateId) VALUES (6, 1);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 2);
INSERT INTO Vote (id, candidateId) VALUES (9, 2);
INSERT INTO Vote (id, candidateId) VALUES (10, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Vote (id, candidateId) VALUES (1, 3);
INSERT INTO Vote (id, candidateId) VALUES (2, 3);
INSERT INTO Vote (id, candidateId) VALUES (3, 3);
INSERT INTO Vote (id, candidateId) VALUES (4, 3);
INSERT INTO Vote (id, candidateId) VALUES (5, 3);
INSERT INTO Vote (id, candidateId) VALUES (6, 3);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 1);
INSERT INTO Vote (id, candidateId) VALUES (11, 4);
INSERT INTO Vote (id, candidateId) VALUES (12, 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Vote (id, candidateId) VALUES (1, 5);
INSERT INTO Vote (id, candidateId) VALUES (2, 5);
INSERT INTO Vote (id, candidateId) VALUES (3, 5);
INSERT INTO Vote (id, candidateId) VALUES (4, 5);
INSERT INTO Vote (id, candidateId) VALUES (5, 5);
INSERT INTO Vote (id, candidateId) VALUES (6, 5);
INSERT INTO Vote (id, candidateId) VALUES (7, 5);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 2);
INSERT INTO Vote (id, candidateId) VALUES (11, 2);
INSERT INTO Vote (id, candidateId) VALUES (12, 2);
INSERT INTO Vote (id, candidateId) VALUES (13, 3);
INSERT INTO Vote (id, candidateId) VALUES (14, 3);
INSERT INTO Vote (id, candidateId) VALUES (15, 3);
INSERT INTO Vote (id, candidateId) VALUES (16, 3);
INSERT INTO Vote (id, candidateId) VALUES (17, 4);
INSERT INTO Vote (id, candidateId) VALUES (18, 4);
INSERT INTO Vote (id, candidateId) VALUES (19, 4);
INSERT INTO Vote (id, candidateId) VALUES (20, 4);
INSERT INTO Vote (id, candidateId) VALUES (21, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (15, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (16, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (17, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (18, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (19, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (20, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (21, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Vote (id, candidateId) VALUES (1, 3);
INSERT INTO Vote (id, candidateId) VALUES (2, 3);
INSERT INTO Vote (id, candidateId) VALUES (3, 3);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
INSERT INTO Vote (id, candidateId) VALUES (5, 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 1);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
INSERT INTO Vote (id, candidateId) VALUES (5, 2);
INSERT INTO Vote (id, candidateId) VALUES (6, 2);
INSERT INTO Vote (id, candidateId) VALUES (7, 4);
INSERT INTO Vote (id, candidateId) VALUES (8, 5);
INSERT INTO Vote (id, candidateId) VALUES (9, 5);
INSERT INTO Vote (id, candidateId) VALUES (10, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Candidate (id, name) VALUES (8, 'Kelly');
INSERT INTO Vote (id, candidateId) VALUES (1, 7);
INSERT INTO Vote (id, candidateId) VALUES (2, 7);
INSERT INTO Vote (id, candidateId) VALUES (3, 7);
INSERT INTO Vote (id, candidateId) VALUES (4, 7);
INSERT INTO Vote (id, candidateId) VALUES (5, 7);
INSERT INTO Vote (id, candidateId) VALUES (6, 1);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 3);
INSERT INTO Vote (id, candidateId) VALUES (10, 4);
INSERT INTO Vote (id, candidateId) VALUES (11, 4);
INSERT INTO Vote (id, candidateId) VALUES (12, 5);
INSERT INTO Vote (id, candidateId) VALUES (13, 5);
INSERT INTO Vote (id, candidateId) VALUES (14, 5);
INSERT INTO Vote (id, candidateId) VALUES (15, 8);
INSERT INTO Vote (id, candidateId) VALUES (16, 8);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Candidate] ([id], [name]) VALUES (8, 'Kelly');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 7);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (15, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (16, 8);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Candidate (id, name) VALUES (4, 'Grace');
INSERT INTO Candidate (id, name) VALUES (5, 'Henry');
INSERT INTO Candidate (id, name) VALUES (6, 'Ivy');
INSERT INTO Candidate (id, name) VALUES (7, 'Jack');
INSERT INTO Candidate (id, name) VALUES (8, 'Kelly');
INSERT INTO Candidate (id, name) VALUES (9, 'Leo');
INSERT INTO Vote (id, candidateId) VALUES (1, 6);
INSERT INTO Vote (id, candidateId) VALUES (2, 6);
INSERT INTO Vote (id, candidateId) VALUES (3, 6);
INSERT INTO Vote (id, candidateId) VALUES (4, 6);
INSERT INTO Vote (id, candidateId) VALUES (5, 6);
INSERT INTO Vote (id, candidateId) VALUES (6, 6);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 1);
INSERT INTO Vote (id, candidateId) VALUES (9, 1);
INSERT INTO Vote (id, candidateId) VALUES (10, 1);
INSERT INTO Vote (id, candidateId) VALUES (11, 3);
INSERT INTO Vote (id, candidateId) VALUES (12, 4);
INSERT INTO Vote (id, candidateId) VALUES (13, 4);
INSERT INTO Vote (id, candidateId) VALUES (14, 5);
INSERT INTO Vote (id, candidateId) VALUES (15, 5);
INSERT INTO Vote (id, candidateId) VALUES (16, 5);
INSERT INTO Vote (id, candidateId) VALUES (17, 8);
INSERT INTO Vote (id, candidateId) VALUES (18, 9);
INSERT INTO Vote (id, candidateId) VALUES (19, 9);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Candidate] ([id], [name]) VALUES (4, 'Grace');
INSERT INTO [Candidate] ([id], [name]) VALUES (5, 'Henry');
INSERT INTO [Candidate] ([id], [name]) VALUES (6, 'Ivy');
INSERT INTO [Candidate] ([id], [name]) VALUES (7, 'Jack');
INSERT INTO [Candidate] ([id], [name]) VALUES (8, 'Kelly');
INSERT INTO [Candidate] ([id], [name]) VALUES (9, 'Leo');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 6);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (10, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (11, 3);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (12, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (13, 4);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (14, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (15, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (16, 5);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (17, 8);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (18, 9);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (19, 9);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Vote (id, candidateId) VALUES (1, 1);
INSERT INTO Vote (id, candidateId) VALUES (2, 1);
INSERT INTO Vote (id, candidateId) VALUES (3, 1);
INSERT INTO Vote (id, candidateId) VALUES (4, 1);
INSERT INTO Vote (id, candidateId) VALUES (5, 1);
INSERT INTO Vote (id, candidateId) VALUES (6, 1);
INSERT INTO Vote (id, candidateId) VALUES (7, 1);
INSERT INTO Vote (id, candidateId) VALUES (8, 2);
INSERT INTO Vote (id, candidateId) VALUES (9, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (4, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (5, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (6, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (7, 1);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (8, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (9, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Candidate (id, name) VALUES (1, 'David');
INSERT INTO Candidate (id, name) VALUES (2, 'Emma');
INSERT INTO Candidate (id, name) VALUES (3, 'Frank');
INSERT INTO Vote (id, candidateId) VALUES (1, 2);
INSERT INTO Vote (id, candidateId) VALUES (2, 2);
INSERT INTO Vote (id, candidateId) VALUES (3, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Candidate] ([id], [name]) VALUES (1, 'David');
INSERT INTO [Candidate] ([id], [name]) VALUES (2, 'Emma');
INSERT INTO [Candidate] ([id], [name]) VALUES (3, 'Frank');
INSERT INTO [Vote] ([id], [candidateId]) VALUES (1, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (2, 2);
INSERT INTO [Vote] ([id], [candidateId]) VALUES (3, 2);
```
