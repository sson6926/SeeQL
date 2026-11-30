---
title: "Nút trong cây"
slug: "nut-trong-cay"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Tree`

| Column Name | Type |
| :--- | :--- |
| id | int |
| p_id | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh của một nút và mã định danh của nút cha của nó trong cây.  
Cấu trúc dữ liệu đã cho luôn đảm bảo là một cây hợp lệ.

Mỗi nút trong cây có thể thuộc một trong ba loại:
- **"Root"**: nếu nút là nút gốc của cây (không có nút cha, tức `p_id` là `null`).
- **"Leaf"**: nếu nút là nút lá (không có nút con nào).
- **"Inner"**: nếu nút là nút trung gian (vừa có nút cha vừa có ít nhất một nút con).

Viết truy vấn SQL để xác định và báo cáo loại của từng nút trong cây (`id` và `type`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tree`:

| id | p_id |
| :--- | :--- |
| 1 | null |
| 2 | 1 |
| 3 | 1 |
| 4 | 2 |
| 5 | 2 |

#### Kết quả đầu ra (Output):

| id | type |
| :--- | :--- |
| 1 | Root |
| 2 | Inner |
| 3 | Leaf |
| 4 | Leaf |
| 5 | Leaf |

#### Giải thích:

- Nút 1 là nút gốc ("Root") vì `p_id` của nó là `null` và nó có các con là 2 và 3.
- Nút 2 là nút trung gian ("Inner") vì có nút cha là 1 và các nút con là 4 và 5.
- Các nút 3, 4, 5 là nút lá ("Leaf") vì chúng có cha nhưng không có nút con nào.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT id,
    CASE
        WHEN p_id IS NULL THEN 'Root'
        WHEN id IN (SELECT p_id FROM Tree WHERE p_id IS NOT NULL) THEN 'Inner'
        ELSE 'Leaf'
    END AS type
FROM Tree;
```

```sql:solution:mssql
SELECT [id],
    CASE
        WHEN [p_id] IS NULL THEN 'Root'
        WHEN [id] IN (SELECT [p_id] FROM [Tree] WHERE [p_id] IS NOT NULL) THEN 'Inner'
        ELSE 'Leaf'
    END AS [type]
FROM [Tree];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tree (
    id INT,
    p_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tree')
CREATE TABLE [Tree] (
    [id] INT,
    [p_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
INSERT INTO Tree (id, p_id) VALUES (6, 3);
INSERT INTO Tree (id, p_id) VALUES (7, 3);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 3);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
INSERT INTO Tree (id, p_id) VALUES (7, 6);
INSERT INTO Tree (id, p_id) VALUES (8, 7);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 6);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 7);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
INSERT INTO Tree (id, p_id) VALUES (6, 3);
INSERT INTO Tree (id, p_id) VALUES (7, 3);
INSERT INTO Tree (id, p_id) VALUES (8, 4);
INSERT INTO Tree (id, p_id) VALUES (9, 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (9, 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
INSERT INTO Tree (id, p_id) VALUES (7, 6);
INSERT INTO Tree (id, p_id) VALUES (8, 7);
INSERT INTO Tree (id, p_id) VALUES (9, 8);
INSERT INTO Tree (id, p_id) VALUES (10, 9);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 6);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 7);
INSERT INTO [Tree] ([id], [p_id]) VALUES (9, 8);
INSERT INTO [Tree] ([id], [p_id]) VALUES (10, 9);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
INSERT INTO Tree (id, p_id) VALUES (6, 3);
INSERT INTO Tree (id, p_id) VALUES (7, 3);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 3);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
INSERT INTO Tree (id, p_id) VALUES (7, 6);
INSERT INTO Tree (id, p_id) VALUES (8, 7);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 6);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 7);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
INSERT INTO Tree (id, p_id) VALUES (6, 3);
INSERT INTO Tree (id, p_id) VALUES (7, 3);
INSERT INTO Tree (id, p_id) VALUES (8, 4);
INSERT INTO Tree (id, p_id) VALUES (9, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (9, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
INSERT INTO Tree (id, p_id) VALUES (7, 6);
INSERT INTO Tree (id, p_id) VALUES (8, 7);
INSERT INTO Tree (id, p_id) VALUES (9, 8);
INSERT INTO Tree (id, p_id) VALUES (10, 9);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 6);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 7);
INSERT INTO [Tree] ([id], [p_id]) VALUES (9, 8);
INSERT INTO [Tree] ([id], [p_id]) VALUES (10, 9);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
INSERT INTO Tree (id, p_id) VALUES (6, 3);
INSERT INTO Tree (id, p_id) VALUES (7, 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
INSERT INTO Tree (id, p_id) VALUES (7, 6);
INSERT INTO Tree (id, p_id) VALUES (8, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 6);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
INSERT INTO Tree (id, p_id) VALUES (4, 2);
INSERT INTO Tree (id, p_id) VALUES (5, 2);
INSERT INTO Tree (id, p_id) VALUES (6, 3);
INSERT INTO Tree (id, p_id) VALUES (7, 3);
INSERT INTO Tree (id, p_id) VALUES (8, 4);
INSERT INTO Tree (id, p_id) VALUES (9, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (9, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
INSERT INTO Tree (id, p_id) VALUES (5, 4);
INSERT INTO Tree (id, p_id) VALUES (6, 5);
INSERT INTO Tree (id, p_id) VALUES (7, 6);
INSERT INTO Tree (id, p_id) VALUES (8, 7);
INSERT INTO Tree (id, p_id) VALUES (9, 8);
INSERT INTO Tree (id, p_id) VALUES (10, 9);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
INSERT INTO [Tree] ([id], [p_id]) VALUES (5, 4);
INSERT INTO [Tree] ([id], [p_id]) VALUES (6, 5);
INSERT INTO [Tree] ([id], [p_id]) VALUES (7, 6);
INSERT INTO [Tree] ([id], [p_id]) VALUES (8, 7);
INSERT INTO [Tree] ([id], [p_id]) VALUES (9, 8);
INSERT INTO [Tree] ([id], [p_id]) VALUES (10, 9);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tree (id, p_id) VALUES (1, NULL);
INSERT INTO Tree (id, p_id) VALUES (2, 1);
INSERT INTO Tree (id, p_id) VALUES (3, 2);
INSERT INTO Tree (id, p_id) VALUES (4, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tree] ([id], [p_id]) VALUES (1, NULL);
INSERT INTO [Tree] ([id], [p_id]) VALUES (2, 1);
INSERT INTO [Tree] ([id], [p_id]) VALUES (3, 2);
INSERT INTO [Tree] ([id], [p_id]) VALUES (4, 3);
```
