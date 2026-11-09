---
title: "Tìm các công việc con chưa được thực hiện"
slug: "tim-cac-cong-viec-con-chua-duoc-thuc-hien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE CTE", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Tasks`

| Column Name | Type |
| :--- | :--- |
| task_id | int |
| subtasks_count | int |

`task_id` là khóa chính của bảng này.  
Mỗi dòng trong bảng này chỉ ra rằng công việc `task_id` được chia thành `subtasks_count` công việc con được đánh số thứ tự từ `1` đến `subtasks_count`.  
Đảm bảo rằng `2 <= subtasks_count <= 20`.

Bảng: `Executed`

| Column Name | Type |
| :--- | :--- |
| task_id | int |
| subtask_id | int |

`(task_id, subtask_id)` là khóa chính của bảng này.  
Mỗi dòng trong bảng này chỉ ra rằng đối với công việc `task_id`, công việc con có mã `subtask_id` đã được thực thi thành công.  
Đảm bảo rằng `subtask_id <= subtasks_count` cho mỗi `task_id`.

Viết giải pháp SQL để báo cáo mã định danh của các công việc con còn thiếu (`subtask_id`) cho từng công việc `task_id` (những công việc con chưa được thực thi thành công).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tasks`:

| task_id | subtasks_count |
| :--- | :--- |
| 1 | 3 |
| 2 | 2 |
| 3 | 4 |

Bảng `Executed`:

| task_id | subtask_id |
| :--- | :--- |
| 1 | 2 |
| 3 | 1 |
| 3 | 2 |
| 3 | 3 |
| 3 | 4 |

#### Kết quả đầu ra (Output):

| task_id | subtask_id |
| :--- | :--- |
| 1 | 1 |
| 1 | 3 |
| 2 | 1 |
| 2 | 2 |

#### Giải thích:

- Công việc 1 có 3 công việc con (1, 2, 3). Chỉ có công việc con 2 đã hoàn thành, nên còn thiếu (1, 1) và (1, 3).
- Công việc 2 có 2 công việc con (1, 2). Chưa có công việc con nào hoàn thành, nên còn thiếu (2, 1) và (2, 2).
- Công việc 3 có 4 công việc con (1, 2, 3, 4). Tất cả các công việc con đều đã hoàn thành.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE T AS (
    SELECT task_id, subtasks_count AS subtask_id
    FROM Tasks
    UNION ALL
    SELECT task_id, subtask_id - 1
    FROM T
    WHERE subtask_id > 1
)
SELECT T.task_id, T.subtask_id
FROM T
LEFT JOIN Executed e ON T.task_id = e.task_id AND T.subtask_id = e.subtask_id
WHERE e.subtask_id IS NULL;
```

```sql:solution:mssql
WITH T AS (
    SELECT [task_id], [subtasks_count] AS [subtask_id]
    FROM [Tasks]
    UNION ALL
    SELECT [task_id], [subtask_id] - 1
    FROM T
    WHERE [subtask_id] > 1
)
SELECT T.[task_id], T.[subtask_id]
FROM T
LEFT JOIN [Executed] e ON T.[task_id] = e.[task_id] AND T.[subtask_id] = e.[subtask_id]
WHERE e.[subtask_id] IS NULL;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tasks (
    task_id INT,
    subtasks_count INT
);

CREATE TABLE IF NOT EXISTS Executed (
    task_id INT,
    subtask_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tasks')
CREATE TABLE [Tasks] (
    [task_id] INT,
    [subtasks_count] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Executed')
CREATE TABLE [Executed] (
    [task_id] INT,
    [subtask_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Tasks (task_id, subtasks_count) values ('1', '3');

insert into Tasks (task_id, subtasks_count) values ('2', '2');

insert into Tasks (task_id, subtasks_count) values ('3', '4');

insert into Executed (task_id, subtask_id) values ('1', '2');

insert into Executed (task_id, subtask_id) values ('3', '1');

insert into Executed (task_id, subtask_id) values ('3', '2');

insert into Executed (task_id, subtask_id) values ('3', '3');

insert into Executed (task_id, subtask_id) values ('3', '4');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('1', '3');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('2', '2');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('3', '4');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('1', '2');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '1');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '2');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '3');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '4');
```

```testcase:002-sample:sample:mysql
insert into Tasks (task_id, subtasks_count) values ('1', '3');

insert into Tasks (task_id, subtasks_count) values ('1', '3');

insert into Tasks (task_id, subtasks_count) values ('2', '2');

insert into Tasks (task_id, subtasks_count) values ('2', '2');

insert into Tasks (task_id, subtasks_count) values ('3', '4');

insert into Tasks (task_id, subtasks_count) values ('3', '4');

insert into Executed (task_id, subtask_id) values ('1', '2');

insert into Executed (task_id, subtask_id) values ('1', '2');

insert into Executed (task_id, subtask_id) values ('3', '1');

insert into Executed (task_id, subtask_id) values ('3', '1');

insert into Executed (task_id, subtask_id) values ('3', '2');

insert into Executed (task_id, subtask_id) values ('3', '2');

insert into Executed (task_id, subtask_id) values ('3', '3');

insert into Executed (task_id, subtask_id) values ('3', '3');

insert into Executed (task_id, subtask_id) values ('3', '4');

insert into Executed (task_id, subtask_id) values ('3', '4');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('1', '3');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('1', '3');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('2', '2');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('2', '2');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('3', '4');

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('3', '4');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('1', '2');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('1', '2');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '1');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '1');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '2');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '2');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '3');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '3');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '4');

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES ('3', '4');
```

```testcase:003-sample:sample:mysql
insert into Tasks (task_id, subtasks_count) values ('1', '3');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES ('1', '3');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (10, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (20, 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (10, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (20, 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 20);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 20);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 20);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 20);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 4);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 4);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 5);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 7);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 5);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 8);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 5);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 7);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 5);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 8);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 6);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 6);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 6);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 6);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 5);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 1);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 5);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 1);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (5, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 8);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (5, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 8);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 6);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 6);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 6);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 6);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 6);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 6);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 7);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 7);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 4);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 4);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 4);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 4);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 4);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 6);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 7);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (5, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 4);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 6);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 7);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (5, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 4);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 6);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 6);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 1);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 5);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (5, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 6);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 4);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 6);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 6);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 1);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 5);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (5, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 6);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 5);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (5, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 6);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 5);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (5, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 6);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 6);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 5);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 6);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 5);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (1, 6);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 6);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (1, 6);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 6);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (2, 8);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 4);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 5);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 7);

INSERT INTO Executed (task_id, subtask_id) VALUES (2, 8);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 2);

INSERT INTO Executed (task_id, subtask_id) VALUES (3, 2);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (4, 6);

INSERT INTO Executed (task_id, subtask_id) VALUES (4, 4);

INSERT INTO Tasks (task_id, subtasks_count) VALUES (5, 3);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 1);

INSERT INTO Executed (task_id, subtask_id) VALUES (5, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (1, 3);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (2, 8);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 4);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 5);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 7);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (2, 8);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (3, 2);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (3, 2);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (4, 6);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (4, 4);

INSERT INTO [Tasks] ([task_id], [subtasks_count]) VALUES (5, 3);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 1);

INSERT INTO [Executed] ([task_id], [subtask_id]) VALUES (5, 2);
```
