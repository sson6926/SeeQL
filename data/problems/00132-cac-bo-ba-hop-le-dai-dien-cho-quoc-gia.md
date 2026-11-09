---
title: "Các bộ ba hợp lệ đại diện cho quốc gia"
slug: "cac-bo-ba-hop-le-dai-dien-cho-quoc-gia"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CROSS JOIN", "JOIN", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `SchoolA`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã và tên của một học sinh ở trường A. Tất cả các giá trị `student_name` trong bảng đều đôi một khác nhau.

Bảng: `SchoolB`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã và tên của một học sinh ở trường B. Tất cả các giá trị `student_name` trong bảng đều đôi một khác nhau.

Bảng: `SchoolC`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã và tên của một học sinh ở trường C. Tất cả các giá trị `student_name` trong bảng đều đôi một khác nhau.

Một quốc gia có ba trường học, mỗi học sinh chỉ theo học tại **duy nhất một** trường. Quốc gia muốn cử một đội gồm 3 học sinh, mỗi học sinh đại diện cho một trường tham gia cuộc thi sao cho:
- `member_A` được chọn từ `SchoolA`,
- `member_B` được chọn từ `SchoolB`,
- `member_C` được chọn từ `SchoolC`, và
- Tên và mã ID của các học sinh được chọn phải **đôi một khác nhau** (tức không có hai học sinh nào trùng tên và không có hai học sinh nào trùng ID).

Viết giải pháp SQL để tìm tất cả các bộ ba hợp lệ đại diện cho quốc gia thỏa mãn các điều kiện trên.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `SchoolA`:

| student_id | student_name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |

Bảng `SchoolB`:

| student_id | student_name |
| :--- | :--- |
| 3 | Tom |

Bảng `SchoolC`:

| student_id | student_name |
| :--- | :--- |
| 3 | Tom |
| 2 | Jerry |
| 10 | Alice |

#### Kết quả đầu ra (Output):

| member_A | member_B | member_C |
| :--- | :--- | :--- |
| Alice | Tom | Jerry |
| Bob | Tom | Alice |

#### Giải thích:

Xem xét các khả năng kết hợp bộ ba:
- (Alice, Tom, Tom): Bị loại vì member_B và member_C có cùng tên và cùng ID.
- (Alice, Tom, Jerry): Hợp lệ (Alice ID 1, Tom ID 3, Jerry ID 2 - tên và ID đôi một khác nhau).
- (Alice, Tom, Alice): Bị loại vì member_A và member_C cùng tên.
- (Bob, Tom, Tom): Bị loại vì member_B và member_C trùng tên và ID.
- (Bob, Tom, Jerry): Bị loại vì member_A và member_C có cùng ID = 2.
- (Bob, Tom, Alice): Hợp lệ (Bob ID 2, Tom ID 3, Alice ID 10 - tên và ID đôi một khác nhau).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    a.student_name AS member_A,
    b.student_name AS member_B,
    c.student_name AS member_C
FROM SchoolA a
CROSS JOIN SchoolB b
CROSS JOIN SchoolC c
WHERE a.student_name != b.student_name
  AND a.student_name != c.student_name
  AND b.student_name != c.student_name
  AND a.student_id != b.student_id
  AND a.student_id != c.student_id
  AND b.student_id != c.student_id;
```

```sql:solution:mssql
SELECT
    a.[student_name] AS member_A,
    b.[student_name] AS member_B,
    c.[student_name] AS member_C
FROM [SchoolA] a
CROSS JOIN [SchoolB] b
CROSS JOIN [SchoolC] c
WHERE a.[student_name] != b.[student_name]
  AND a.[student_name] != c.[student_name]
  AND b.[student_name] != c.[student_name]
  AND a.[student_id] != b.[student_id]
  AND a.[student_id] != c.[student_id]
  AND b.[student_id] != c.[student_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS SchoolA (
    student_id INT,
    student_name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS SchoolB (
    student_id INT,
    student_name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS SchoolC (
    student_id INT,
    student_name VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SchoolA')
CREATE TABLE [SchoolA] (
    [student_id] INT,
    [student_name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SchoolB')
CREATE TABLE [SchoolB] (
    [student_id] INT,
    [student_name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SchoolC')
CREATE TABLE [SchoolC] (
    [student_id] INT,
    [student_name] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into SchoolA (student_id, student_name) values ('1', 'Alice');

insert into SchoolA (student_id, student_name) values ('2', 'Bob');

insert into SchoolB (student_id, student_name) values ('3', 'Tom');

insert into SchoolC (student_id, student_name) values ('3', 'Tom');

insert into SchoolC (student_id, student_name) values ('2', 'Jerry');

insert into SchoolC (student_id, student_name) values ('10', 'Alice');
```

```testcase:001-sample:sample:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('1', 'Alice');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('2', 'Bob');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES ('3', 'Tom');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('3', 'Tom');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('2', 'Jerry');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('10', 'Alice');
```

```testcase:002-sample:sample:mysql
insert into SchoolA (student_id, student_name) values ('1', 'Alice');

insert into SchoolA (student_id, student_name) values ('1', 'Alice');

insert into SchoolA (student_id, student_name) values ('2', 'Bob');

insert into SchoolA (student_id, student_name) values ('2', 'Bob');

insert into SchoolB (student_id, student_name) values ('3', 'Tom');

insert into SchoolB (student_id, student_name) values ('3', 'Tom');

insert into SchoolC (student_id, student_name) values ('3', 'Tom');

insert into SchoolC (student_id, student_name) values ('3', 'Tom');

insert into SchoolC (student_id, student_name) values ('2', 'Jerry');

insert into SchoolC (student_id, student_name) values ('2', 'Jerry');

insert into SchoolC (student_id, student_name) values ('10', 'Alice');

insert into SchoolC (student_id, student_name) values ('10', 'Alice');
```

```testcase:002-sample:sample:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('1', 'Alice');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('1', 'Alice');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('2', 'Bob');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('2', 'Bob');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES ('3', 'Tom');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES ('3', 'Tom');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('3', 'Tom');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('3', 'Tom');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('2', 'Jerry');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('2', 'Jerry');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('10', 'Alice');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES ('10', 'Alice');
```

```testcase:003-sample:sample:mysql
insert into SchoolA (student_id, student_name) values ('1', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES ('1', 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'Alice');

INSERT INTO SchoolB (student_id, student_name) VALUES (2, 'Bob');

INSERT INTO SchoolC (student_id, student_name) VALUES (3, 'Charlie');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (3, 'Charlie');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'Alice');

INSERT INTO SchoolB (student_id, student_name) VALUES (2, 'Alice');

INSERT INTO SchoolC (student_id, student_name) VALUES (3, 'Charlie');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (2, 'Alice');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (3, 'Charlie');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'Alice');

INSERT INTO SchoolB (student_id, student_name) VALUES (2, 'Bob');

INSERT INTO SchoolC (student_id, student_name) VALUES (2, 'Charlie');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (2, 'Charlie');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'A1'), (2, 'A2');

INSERT INTO SchoolB (student_id, student_name) VALUES (3, 'B1'), (4, 'B2');

INSERT INTO SchoolC (student_id, student_name) VALUES (5, 'C1'), (6, 'C2');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'A1'), (2, 'A2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (3, 'B1'), (4, 'B2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (5, 'C1'), (6, 'C2');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (30, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (31, 'SC2');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (30, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (31, 'SC2');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (31, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (32, 'SC2');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (31, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (32, 'SC2');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (32, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (33, 'SC2');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (32, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (33, 'SC2');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (33, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (34, 'SC2');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (33, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (34, 'SC2');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (34, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (35, 'SC2');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (34, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (35, 'SC2');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (35, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (36, 'SC2');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (35, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (36, 'SC2');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (36, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (37, 'SC2');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (36, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (37, 'SC2');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (37, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (38, 'SC2');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (37, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (38, 'SC2');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (38, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (39, 'SC2');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (38, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (39, 'SC2');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (39, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (40, 'SC2');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (39, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (40, 'SC2');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (40, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (41, 'SC2');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (40, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (41, 'SC2');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (41, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (42, 'SC2');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (41, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (42, 'SC2');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (42, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (43, 'SC2');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (42, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (43, 'SC2');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (43, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (44, 'SC2');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (43, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (44, 'SC2');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (44, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (45, 'SC2');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (44, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (45, 'SC2');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (45, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (46, 'SC2');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (45, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (46, 'SC2');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO SchoolA (student_id, student_name) VALUES (1, 'SA1');

INSERT INTO SchoolB (student_id, student_name) VALUES (11, 'SB1');

INSERT INTO SchoolC (student_id, student_name) VALUES (46, 'SC1');

INSERT INTO SchoolA (student_id, student_name) VALUES (2, 'SA2');

INSERT INTO SchoolB (student_id, student_name) VALUES (12, 'SB2');

INSERT INTO SchoolC (student_id, student_name) VALUES (47, 'SC2');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (1, 'SA1');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (11, 'SB1');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (46, 'SC1');

INSERT INTO [SchoolA] ([student_id], [student_name]) VALUES (2, 'SA2');

INSERT INTO [SchoolB] ([student_id], [student_name]) VALUES (12, 'SB2');

INSERT INTO [SchoolC] ([student_id], [student_name]) VALUES (47, 'SC2');
```

