---
title: "Phân tích quyền người dùng bằng phép toán bitwise"
slug: "phan-tich-quyen-nguoi-dung-bang-phep-toan-bitwise"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "BITWISE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `user_permissions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| permissions | int |

`user_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã người dùng `user_id` và quyền hạn của họ được mã hóa dưới dạng một số nguyên `permissions`.

Mỗi bit trong biểu diễn nhị phân của số nguyên `permissions` thể hiện một tính năng hoặc mức độ truy cập cụ thể của người dùng.

Hãy viết một giải pháp SQL để tính toán:
- `common_perms`: Quyền hạn được cấp cho **tất cả người dùng**. Giá trị này được tính bằng **phép toán bitwise AND** trên tất cả các giá trị của cột `permissions`.
- `any_perms`: Quyền hạn được cấp cho **ít nhất một người dùng**. Giá trị này được tính bằng **phép toán bitwise OR** trên tất cả các giá trị của cột `permissions`.

Trả về bảng kết quả gồm hai cột `common_perms` và `any_perms`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `user_permissions`:

| user_id | permissions |
| :--- | :--- |
| 1 | 5 |
| 2 | 12 |
| 3 | 7 |
| 4 | 3 |

#### Kết quả đầu ra (Output):

| common_perms | any_perms |
| :--- | :--- |
| 0 | 15 |

#### Giải thích:

Biểu diễn nhị phân của các quyền hạn:
- User 1: 5 = 0101 (nhị phân)
- User 2: 12 = 1100 (nhị phân)
- User 3: 7 = 0111 (nhị phân)
- User 4: 3 = 0011 (nhị phân)

- Phép toán bitwise AND trên tất cả người dùng:  
  `0101 & 1100 & 0111 & 0011 = 0000` (thập phân: 0). Do đó `common_perms = 0`.
- Phép toán bitwise OR trên tất cả người dùng:  
  `0101 | 1100 | 0111 | 0011 = 1111` (thập phân: 15). Do đó `any_perms = 15`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    COALESCE(BIT_AND(permissions), 0) AS common_perms,
    COALESCE(BIT_OR(permissions), 0) AS any_perms
FROM user_permissions;
```

```sql:solution:mssql
WITH Bits AS (
    SELECT 0 AS b, 1 AS val
    UNION ALL
    SELECT b + 1, val * 2 FROM Bits WHERE b < 30
),
AggBits AS (
    SELECT
        b.val,
        CASE WHEN COUNT(CASE WHEN (p.permissions & b.val) > 0 THEN 1 END) = COUNT(p.user_id) AND COUNT(p.user_id) > 0 THEN b.val ELSE 0 END AS in_and,
        CASE WHEN MAX(CASE WHEN (p.permissions & b.val) > 0 THEN 1 ELSE 0 END) = 1 THEN b.val ELSE 0 END AS in_or
    FROM Bits b
    CROSS JOIN user_permissions p
    GROUP BY b.val
)
SELECT
    COALESCE(SUM(in_and), 0) AS common_perms,
    COALESCE(SUM(in_or), 0) AS any_perms
FROM AggBits;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS user_permissions (
    user_id INT,
    permissions INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'user_permissions')
CREATE TABLE [user_permissions] (
    [user_id] INT,
    [permissions] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 5);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 12);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 7);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 3);
```

```testcase:001-sample:sample:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 5);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 12);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 7);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 7);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 7);
```

```testcase:002-sample:sample:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 7);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 7);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 15);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 15);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 2);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 4);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 8);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 2);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 4);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 8);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 31);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 31);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 31);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 31);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 31);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 31);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 0);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 15);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 0);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 15);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 3);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 7);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 15);
INSERT INTO user_permissions (user_id, permissions) VALUES (5, 31);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 3);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 7);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 15);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (5, 31);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 65);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 66);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 67);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 68);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 65);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 66);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 67);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 68);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 1024);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 2048);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 1024);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 2048);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 255);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 255);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 127);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 255);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 255);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 127);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 2);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 4);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 6);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 8);
INSERT INTO user_permissions (user_id, permissions) VALUES (5, 10);
INSERT INTO user_permissions (user_id, permissions) VALUES (6, 12);
INSERT INTO user_permissions (user_id, permissions) VALUES (7, 14);
INSERT INTO user_permissions (user_id, permissions) VALUES (8, 16);
INSERT INTO user_permissions (user_id, permissions) VALUES (9, 18);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 2);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 4);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 6);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 8);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (5, 10);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (6, 12);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (7, 14);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (8, 16);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (9, 18);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 42);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 42);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 42);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 42);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 42);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 42);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 42);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 42);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 100);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 200);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 300);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 100);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 200);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 300);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 1048575);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 1048575);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 1048575);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 1048575);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (5, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (5, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 0);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 0);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 0);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 0);
INSERT INTO user_permissions (user_id, permissions) VALUES (5, 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 0);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 0);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 0);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 0);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (5, 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 21);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 21);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 21);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 21);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 9);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 10);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 12);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 9);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 10);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 12);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 1);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 2);
INSERT INTO user_permissions (user_id, permissions) VALUES (3, 4);
INSERT INTO user_permissions (user_id, permissions) VALUES (4, 8);
INSERT INTO user_permissions (user_id, permissions) VALUES (5, 16);
INSERT INTO user_permissions (user_id, permissions) VALUES (6, 32);
INSERT INTO user_permissions (user_id, permissions) VALUES (7, 64);
INSERT INTO user_permissions (user_id, permissions) VALUES (8, 128);
INSERT INTO user_permissions (user_id, permissions) VALUES (9, 256);
INSERT INTO user_permissions (user_id, permissions) VALUES (10, 512);
INSERT INTO user_permissions (user_id, permissions) VALUES (11, 1024);
INSERT INTO user_permissions (user_id, permissions) VALUES (12, 2048);
INSERT INTO user_permissions (user_id, permissions) VALUES (13, 4096);
INSERT INTO user_permissions (user_id, permissions) VALUES (14, 8192);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 1);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 2);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (3, 4);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (4, 8);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (5, 16);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (6, 32);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (7, 64);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (8, 128);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (9, 256);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (10, 512);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (11, 1024);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (12, 2048);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (13, 4096);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (14, 8192);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 15);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 240);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 15);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 240);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 170);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 85);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 170);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 85);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (1, 170);
INSERT INTO user_permissions (user_id, permissions) VALUES (2, 170);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (1, 170);
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (2, 170);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO user_permissions (user_id, permissions) VALUES (99, 12345);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [user_permissions] ([user_id], [permissions]) VALUES (99, 12345);
```
