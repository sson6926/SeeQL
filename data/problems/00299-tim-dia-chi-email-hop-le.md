---
title: "Tìm địa chỉ email hợp lệ"
slug: "tim-dia-chi-email-hop-le"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["REGULAR EXPRESSION", "STRING MANIPULATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| email | varchar |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin định danh người dùng `user_id` và địa chỉ email `email`.

Viết một giải pháp SQL để tìm tất cả các **địa chỉ email hợp lệ**.  
Một địa chỉ email được coi là hợp lệ nếu thỏa mãn tất cả các tiêu chí sau:
1. Chứa **đúng một** ký tự `@`.
2. Kết thúc bằng đuôi `.com`.
3. Phần tên người dùng đứng **trước** ký tự `@` chỉ được chứa các ký tự chữ cái (tiếng Anh hoa hoặc thường), chữ số (`0-9`) và dấu gạch dưới (`_`), đồng thời phải có ít nhất một ký tự.
4. Phần tên miền đứng **sau** ký tự `@` và đứng **trước** `.com` chỉ được chứa các ký tự chữ cái tiếng Anh, đồng thời phải có ít nhất một ký tự (không chứa chữ số hoặc ký tự đặc biệt).

Trả về bảng kết quả gồm các cột `user_id` và `email` sắp xếp theo `user_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | email |
| :--- | :--- |
| 1 | alice@example.com |
| 2 | bob_at_example.com |
| 3 | charlie@ietf.org |
| 4 | david@domain.com |
| 5 | eve@invalid_domain.com |

#### Kết quả đầu ra (Output):

| user_id | email |
| :--- | :--- |
| 1 | alice@example.com |
| 4 | david@domain.com |

#### Giải thích:
- `alice@example.com`: Hợp lệ vì trước `@` là "alice" (chữ cái), sau `@` là "example" (chữ cái), kết thúc bằng `.com`.
- `bob_at_example.com`: Không chứa ký tự `@`. Không hợp lệ.
- `charlie@ietf.org`: Kết thúc bằng `.org` thay vì `.com`. Không hợp lệ.
- `david@domain.com`: Hợp lệ.
- `eve@invalid_domain.com`: Phần tên miền sau `@` là "invalid_domain" chứa dấu gạch dưới `_`, vi phạm quy tắc chỉ chứa chữ cái. Không hợp lệ.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    user_id,
    email
FROM Users
WHERE email REGEXP '^[A-Za-z0-9_]+@[A-Za-z]+\\.com$'
ORDER BY user_id ASC;
```

```sql:solution:mssql
SELECT
    [user_id],
    [email]
FROM [Users]
WHERE [email] LIKE '%_@_%[.]com'
  AND [email] NOT LIKE '%@%@%'
  AND LEFT([email], CHARINDEX('@', [email]) - 1) NOT LIKE '%[^A-Za-z0-9_]%'
  AND LEN(LEFT([email], CHARINDEX('@', [email]) - 1)) > 0
  AND SUBSTRING([email], CHARINDEX('@', [email]) + 1, LEN([email]) - CHARINDEX('@', [email]) - 4) NOT LIKE '%[^A-Za-z]%'
  AND LEN(SUBSTRING([email], CHARINDEX('@', [email]) + 1, LEN([email]) - CHARINDEX('@', [email]) - 4)) > 0
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    email VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [email] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'alice@example.com');
INSERT INTO Users (user_id, email) VALUES (2, 'bob_at_example.com');
INSERT INTO Users (user_id, email) VALUES (3, 'charlie@ietf.org');
INSERT INTO Users (user_id, email) VALUES (4, 'david@domain.com');
INSERT INTO Users (user_id, email) VALUES (5, 'eve@invalid_domain.com');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'alice@example.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'bob_at_example.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (3, 'charlie@ietf.org');
INSERT INTO [Users] ([user_id], [email]) VALUES (4, 'david@domain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (5, 'eve@invalid_domain.com');
```

```testcase:002-sample:sample:mysql
INSERT INTO Users (user_id, email) VALUES (10, 'john_doe_99@test.com');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (10, 'john_doe_99@test.com');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user@domain123.com');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user@domain123.com');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user-name@domain.com');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user-name@domain.com');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user@name@domain.com');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user@name@domain.com');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'first.last@domain.com');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'first.last@domain.com');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'test@domain.net');
INSERT INTO Users (user_id, email) VALUES (2, 'test@domain.org');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'test@domain.net');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'test@domain.org');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, '@domain.com');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, '@domain.com');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user@.com');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user@.com');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (999999, 'valid_user@site.com');
INSERT INTO Users (user_id, email) VALUES (100000, 'invalid@site1.com');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (999999, 'valid_user@site.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (100000, 'invalid@site1.com');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'USER@DOMAIN.com');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'USER@DOMAIN.com');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (50, 'zebra@zoo.com');
INSERT INTO Users (user_id, email) VALUES (10, 'ant@hill.com');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (50, 'zebra@zoo.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (10, 'ant@hill.com');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user@domain.com.vn');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user@domain.com.vn');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'a@b.com');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'a@b.com');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user123@domain.com');
INSERT INTO Users (user_id, email) VALUES (2, '12345@domain.com');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user123@domain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, '12345@domain.com');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, '___@domain.com');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, '___@domain.com');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user name@domain.com');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user name@domain.com');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'valid_1@domain.com);
INSERT INTO Users (user_id, email) VALUES (2, 'bad#2@dom.org);
INSERT INTO Users (user_id, email) VALUES (3, 'valid_3@domain.com);
INSERT INTO Users (user_id, email) VALUES (4, 'bad#4@dom.org);
INSERT INTO Users (user_id, email) VALUES (5, 'valid_5@domain.com);
INSERT INTO Users (user_id, email) VALUES (6, 'bad#6@dom.org);
INSERT INTO Users (user_id, email) VALUES (7, 'valid_7@domain.com);
INSERT INTO Users (user_id, email) VALUES (8, 'bad#8@dom.org);
INSERT INTO Users (user_id, email) VALUES (9, 'valid_9@domain.com);
INSERT INTO Users (user_id, email) VALUES (10, 'bad#10@dom.org);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'valid_1@domain.com);
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'bad#2@dom.org);
INSERT INTO [Users] ([user_id], [email]) VALUES (3, 'valid_3@domain.com);
INSERT INTO [Users] ([user_id], [email]) VALUES (4, 'bad#4@dom.org);
INSERT INTO [Users] ([user_id], [email]) VALUES (5, 'valid_5@domain.com);
INSERT INTO [Users] ([user_id], [email]) VALUES (6, 'bad#6@dom.org);
INSERT INTO [Users] ([user_id], [email]) VALUES (7, 'valid_7@domain.com);
INSERT INTO [Users] ([user_id], [email]) VALUES (8, 'bad#8@dom.org);
INSERT INTO [Users] ([user_id], [email]) VALUES (9, 'valid_9@domain.com);
INSERT INTO [Users] ([user_id], [email]) VALUES (10, 'bad#10@dom.org);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user@sub.domain.com');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user@sub.domain.com');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user$name@domain.com');
INSERT INTO Users (user_id, email) VALUES (2, 'user%name@domain.com');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user$name@domain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'user%name@domain.com');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'very_long_valid_username_with_12345_numbers@verylongvalidcompanydomainname.com');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'very_long_valid_username_with_12345_numbers@verylongvalidcompanydomainname.com');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'staff_1@company.com');
INSERT INTO Users (user_id, email) VALUES (2, 'staff_2@company.com');
INSERT INTO Users (user_id, email) VALUES (3, 'staff_3@company.com');
INSERT INTO Users (user_id, email) VALUES (4, 'staff_4@company.com');
INSERT INTO Users (user_id, email) VALUES (5, 'staff_5@company.com');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'staff_1@company.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'staff_2@company.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (3, 'staff_3@company.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (4, 'staff_4@company.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (5, 'staff_5@company.com');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'user_1@corp.edu');
INSERT INTO Users (user_id, email) VALUES (2, 'user_2@corp.com');
INSERT INTO Users (user_id, email) VALUES (3, 'user_3@corp1.edu');
INSERT INTO Users (user_id, email) VALUES (4, 'user_4@corp.com');
INSERT INTO Users (user_id, email) VALUES (5, 'user_5@corp.edu');
INSERT INTO Users (user_id, email) VALUES (6, 'user_6@corp1.com');
INSERT INTO Users (user_id, email) VALUES (7, 'user_7@corp.edu');
INSERT INTO Users (user_id, email) VALUES (8, 'user_8@corp.com');
INSERT INTO Users (user_id, email) VALUES (9, 'user_9@corp1.edu');
INSERT INTO Users (user_id, email) VALUES (10, 'user_10@corp.com');
INSERT INTO Users (user_id, email) VALUES (11, 'user_11@corp.edu');
INSERT INTO Users (user_id, email) VALUES (12, 'user_12@corp1.com');
INSERT INTO Users (user_id, email) VALUES (13, 'user_13@corp.edu');
INSERT INTO Users (user_id, email) VALUES (14, 'user_14@corp.com');
INSERT INTO Users (user_id, email) VALUES (15, 'user_15@corp1.edu');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'user_1@corp.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'user_2@corp.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (3, 'user_3@corp1.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (4, 'user_4@corp.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (5, 'user_5@corp.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (6, 'user_6@corp1.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (7, 'user_7@corp.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (8, 'user_8@corp.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (9, 'user_9@corp1.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (10, 'user_10@corp.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (11, 'user_11@corp.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (12, 'user_12@corp1.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (13, 'user_13@corp.edu');
INSERT INTO [Users] ([user_id], [email]) VALUES (14, 'user_14@corp.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (15, 'user_15@corp1.edu');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, email) VALUES (1, 'worker_1@Bdomain.com');
INSERT INTO Users (user_id, email) VALUES (2, 'worker_2@Cdomain.com');
INSERT INTO Users (user_id, email) VALUES (3, 'worker_3@Ddomain.com');
INSERT INTO Users (user_id, email) VALUES (4, 'worker_4@Edomain.com');
INSERT INTO Users (user_id, email) VALUES (5, 'worker_5@Fdomain.com');
INSERT INTO Users (user_id, email) VALUES (6, 'worker_6@Gdomain.com');
INSERT INTO Users (user_id, email) VALUES (7, 'worker_7@Hdomain.com');
INSERT INTO Users (user_id, email) VALUES (8, 'worker_8@Idomain.com');
INSERT INTO Users (user_id, email) VALUES (9, 'worker_9@Jdomain.com');
INSERT INTO Users (user_id, email) VALUES (10, 'worker_10@Kdomain.com');
INSERT INTO Users (user_id, email) VALUES (11, 'worker_11@Ldomain.com');
INSERT INTO Users (user_id, email) VALUES (12, 'worker_12@Mdomain.com');
INSERT INTO Users (user_id, email) VALUES (13, 'worker_13@Ndomain.com');
INSERT INTO Users (user_id, email) VALUES (14, 'worker_14@Odomain.com');
INSERT INTO Users (user_id, email) VALUES (15, 'worker_15@Pdomain.com');
INSERT INTO Users (user_id, email) VALUES (16, 'worker_16@Qdomain.com');
INSERT INTO Users (user_id, email) VALUES (17, 'worker_17@Rdomain.com');
INSERT INTO Users (user_id, email) VALUES (18, 'worker_18@Sdomain.com');
INSERT INTO Users (user_id, email) VALUES (19, 'worker_19@Tdomain.com');
INSERT INTO Users (user_id, email) VALUES (20, 'worker_20@Udomain.com');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [email]) VALUES (1, 'worker_1@Bdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (2, 'worker_2@Cdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (3, 'worker_3@Ddomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (4, 'worker_4@Edomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (5, 'worker_5@Fdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (6, 'worker_6@Gdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (7, 'worker_7@Hdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (8, 'worker_8@Idomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (9, 'worker_9@Jdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (10, 'worker_10@Kdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (11, 'worker_11@Ldomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (12, 'worker_12@Mdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (13, 'worker_13@Ndomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (14, 'worker_14@Odomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (15, 'worker_15@Pdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (16, 'worker_16@Qdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (17, 'worker_17@Rdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (18, 'worker_18@Sdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (19, 'worker_19@Tdomain.com');
INSERT INTO [Users] ([user_id], [email]) VALUES (20, 'worker_20@Udomain.com');
```
