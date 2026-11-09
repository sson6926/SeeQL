---
title: "Tìm tất cả các tên miền email duy nhất"
slug: "tim-tat-ca-cac-ten-mien-email-duy-nhat"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Emails`

| Column Name | Type |
| :--- | :--- |
| id | int |
| email | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về địa chỉ email của một cá nhân. Tất cả các email đều được viết bằng chữ thường và chứa đúng một ký tự `@`.

Viết một giải pháp SQL để tìm tất cả các **tên miền email duy nhất** (phần chuỗi nằm sau ký tự `@`) và đếm số lượng người dùng tương ứng với từng tên miền đó.  
**Chỉ xét** các tên miền kết thúc bằng đuôi **`.com`**.

Trả về bảng kết quả gồm hai cột `email_domain` và `count`, được sắp xếp theo `email_domain` **tăng dần** (theo thứ tự bảng chữ cái).

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Emails`:

| id | email |
| :--- | :--- |
| 336 | hwkiy@test.edu |
| 489 | adcmaf@outlook.com |
| 449 | vrzmwyum@yahoo.com |
| 95 | tof@test.edu |
| 320 | jxhbagkpm@example.org |
| 411 | zxcf@outlook.com |

#### Kết quả đầu ra (Output):

| email_domain | count |
| :--- | :--- |
| outlook.com | 2 |
| yahoo.com | 1 |

#### Giải thích:

- Các địa chỉ email hợp lệ có đuôi `.com` là: `adcmaf@outlook.com`, `vrzmwyum@yahoo.com`, và `zxcf@outlook.com`.
- Tên miền `outlook.com` xuất hiện 2 lần.
- Tên miền `yahoo.com` xuất hiện 1 lần.
- Các email có đuôi `.edu` và `.org` bị loại bỏ.
Bảng kết quả được sắp xếp theo `email_domain` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    SUBSTRING_INDEX(email, '@', -1) AS email_domain,
    COUNT(*) AS count
FROM Emails
WHERE email LIKE '%.com'
GROUP BY SUBSTRING_INDEX(email, '@', -1)
ORDER BY email_domain ASC;
```

```sql:solution:mssql
SELECT
    SUBSTRING([email], CHARINDEX('@', [email]) + 1, LEN([email])) AS email_domain,
    COUNT(*) AS count
FROM [Emails]
WHERE [email] LIKE '%.com'
GROUP BY SUBSTRING([email], CHARINDEX('@', [email]) + 1, LEN([email]))
ORDER BY email_domain ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Emails (
    id INT,
    email VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Emails')
CREATE TABLE [Emails] (
    [id] INT,
    [email] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Emails (id, email) VALUES (336, 'hwkiy@test.edu');
INSERT INTO Emails (id, email) VALUES (489, 'adcmaf@outlook.com');
INSERT INTO Emails (id, email) VALUES (449, 'vrzmwyum@yahoo.com');
INSERT INTO Emails (id, email) VALUES (95, 'tof@test.edu');
INSERT INTO Emails (id, email) VALUES (320, 'jxhbagkpm@example.org');
INSERT INTO Emails (id, email) VALUES (411, 'zxcf@outlook.com');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (336, 'hwkiy@test.edu');
INSERT INTO [Emails] ([id], [email]) VALUES (489, 'adcmaf@outlook.com');
INSERT INTO [Emails] ([id], [email]) VALUES (449, 'vrzmwyum@yahoo.com');
INSERT INTO [Emails] ([id], [email]) VALUES (95, 'tof@test.edu');
INSERT INTO [Emails] ([id], [email]) VALUES (320, 'jxhbagkpm@example.org');
INSERT INTO [Emails] ([id], [email]) VALUES (411, 'zxcf@outlook.com');
```

```testcase:002-sample:sample:mysql
INSERT INTO Emails (id, email) VALUES (1, 'alice@gmail.com');
INSERT INTO Emails (id, email) VALUES (2, 'bob@gmail.com');
INSERT INTO Emails (id, email) VALUES (3, 'carol@company.com');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (1, 'alice@gmail.com');
INSERT INTO [Emails] ([id], [email]) VALUES (2, 'bob@gmail.com');
INSERT INTO [Emails] ([id], [email]) VALUES (3, 'carol@company.com');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (1, 'only_net@service.net');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (1, 'only_net@service.net');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (1, 'single@target.com');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (1, 'single@target.com');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (61, 'user1@domain6.com');
INSERT INTO Emails (id, email) VALUES (62, 'user2@domain6.com');
INSERT INTO Emails (id, email) VALUES (63, 'user3@company6.org');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (61, 'user1@domain6.com');
INSERT INTO [Emails] ([id], [email]) VALUES (62, 'user2@domain6.com');
INSERT INTO [Emails] ([id], [email]) VALUES (63, 'user3@company6.org');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (71, 'user1@domain7.com');
INSERT INTO Emails (id, email) VALUES (72, 'user2@domain7.com');
INSERT INTO Emails (id, email) VALUES (73, 'user3@company7.org');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (71, 'user1@domain7.com');
INSERT INTO [Emails] ([id], [email]) VALUES (72, 'user2@domain7.com');
INSERT INTO [Emails] ([id], [email]) VALUES (73, 'user3@company7.org');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (81, 'user1@domain8.com');
INSERT INTO Emails (id, email) VALUES (82, 'user2@domain8.com');
INSERT INTO Emails (id, email) VALUES (83, 'user3@company8.org');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (81, 'user1@domain8.com');
INSERT INTO [Emails] ([id], [email]) VALUES (82, 'user2@domain8.com');
INSERT INTO [Emails] ([id], [email]) VALUES (83, 'user3@company8.org');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (91, 'user1@domain9.com');
INSERT INTO Emails (id, email) VALUES (92, 'user2@domain9.com');
INSERT INTO Emails (id, email) VALUES (93, 'user3@company9.org');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (91, 'user1@domain9.com');
INSERT INTO [Emails] ([id], [email]) VALUES (92, 'user2@domain9.com');
INSERT INTO [Emails] ([id], [email]) VALUES (93, 'user3@company9.org');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (101, 'user1@domain10.com');
INSERT INTO Emails (id, email) VALUES (102, 'user2@domain10.com');
INSERT INTO Emails (id, email) VALUES (103, 'user3@company10.org');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (101, 'user1@domain10.com');
INSERT INTO [Emails] ([id], [email]) VALUES (102, 'user2@domain10.com');
INSERT INTO [Emails] ([id], [email]) VALUES (103, 'user3@company10.org');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (111, 'user1@domain11.com');
INSERT INTO Emails (id, email) VALUES (112, 'user2@domain11.com');
INSERT INTO Emails (id, email) VALUES (113, 'user3@company11.org');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (111, 'user1@domain11.com');
INSERT INTO [Emails] ([id], [email]) VALUES (112, 'user2@domain11.com');
INSERT INTO [Emails] ([id], [email]) VALUES (113, 'user3@company11.org');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (121, 'user1@domain12.com');
INSERT INTO Emails (id, email) VALUES (122, 'user2@domain12.com');
INSERT INTO Emails (id, email) VALUES (123, 'user3@company12.org');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (121, 'user1@domain12.com');
INSERT INTO [Emails] ([id], [email]) VALUES (122, 'user2@domain12.com');
INSERT INTO [Emails] ([id], [email]) VALUES (123, 'user3@company12.org');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (131, 'user1@domain13.com');
INSERT INTO Emails (id, email) VALUES (132, 'user2@domain13.com');
INSERT INTO Emails (id, email) VALUES (133, 'user3@company13.org');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (131, 'user1@domain13.com');
INSERT INTO [Emails] ([id], [email]) VALUES (132, 'user2@domain13.com');
INSERT INTO [Emails] ([id], [email]) VALUES (133, 'user3@company13.org');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (141, 'user1@domain14.com');
INSERT INTO Emails (id, email) VALUES (142, 'user2@domain14.com');
INSERT INTO Emails (id, email) VALUES (143, 'user3@company14.org');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (141, 'user1@domain14.com');
INSERT INTO [Emails] ([id], [email]) VALUES (142, 'user2@domain14.com');
INSERT INTO [Emails] ([id], [email]) VALUES (143, 'user3@company14.org');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (151, 'user1@domain15.com');
INSERT INTO Emails (id, email) VALUES (152, 'user2@domain15.com');
INSERT INTO Emails (id, email) VALUES (153, 'user3@company15.org');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (151, 'user1@domain15.com');
INSERT INTO [Emails] ([id], [email]) VALUES (152, 'user2@domain15.com');
INSERT INTO [Emails] ([id], [email]) VALUES (153, 'user3@company15.org');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (161, 'user1@domain16.com');
INSERT INTO Emails (id, email) VALUES (162, 'user2@domain16.com');
INSERT INTO Emails (id, email) VALUES (163, 'user3@company16.org');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (161, 'user1@domain16.com');
INSERT INTO [Emails] ([id], [email]) VALUES (162, 'user2@domain16.com');
INSERT INTO [Emails] ([id], [email]) VALUES (163, 'user3@company16.org');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (171, 'user1@domain17.com');
INSERT INTO Emails (id, email) VALUES (172, 'user2@domain17.com');
INSERT INTO Emails (id, email) VALUES (173, 'user3@company17.org');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (171, 'user1@domain17.com');
INSERT INTO [Emails] ([id], [email]) VALUES (172, 'user2@domain17.com');
INSERT INTO [Emails] ([id], [email]) VALUES (173, 'user3@company17.org');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (181, 'user1@domain18.com');
INSERT INTO Emails (id, email) VALUES (182, 'user2@domain18.com');
INSERT INTO Emails (id, email) VALUES (183, 'user3@company18.org');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (181, 'user1@domain18.com');
INSERT INTO [Emails] ([id], [email]) VALUES (182, 'user2@domain18.com');
INSERT INTO [Emails] ([id], [email]) VALUES (183, 'user3@company18.org');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (191, 'user1@domain19.com');
INSERT INTO Emails (id, email) VALUES (192, 'user2@domain19.com');
INSERT INTO Emails (id, email) VALUES (193, 'user3@company19.org');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (191, 'user1@domain19.com');
INSERT INTO [Emails] ([id], [email]) VALUES (192, 'user2@domain19.com');
INSERT INTO [Emails] ([id], [email]) VALUES (193, 'user3@company19.org');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (201, 'user1@domain20.com');
INSERT INTO Emails (id, email) VALUES (202, 'user2@domain20.com');
INSERT INTO Emails (id, email) VALUES (203, 'user3@company20.org');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (201, 'user1@domain20.com');
INSERT INTO [Emails] ([id], [email]) VALUES (202, 'user2@domain20.com');
INSERT INTO [Emails] ([id], [email]) VALUES (203, 'user3@company20.org');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (211, 'user1@domain21.com');
INSERT INTO Emails (id, email) VALUES (212, 'user2@domain21.com');
INSERT INTO Emails (id, email) VALUES (213, 'user3@company21.org');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (211, 'user1@domain21.com');
INSERT INTO [Emails] ([id], [email]) VALUES (212, 'user2@domain21.com');
INSERT INTO [Emails] ([id], [email]) VALUES (213, 'user3@company21.org');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (221, 'user1@domain22.com');
INSERT INTO Emails (id, email) VALUES (222, 'user2@domain22.com');
INSERT INTO Emails (id, email) VALUES (223, 'user3@company22.org');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (221, 'user1@domain22.com');
INSERT INTO [Emails] ([id], [email]) VALUES (222, 'user2@domain22.com');
INSERT INTO [Emails] ([id], [email]) VALUES (223, 'user3@company22.org');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (231, 'user1@domain23.com');
INSERT INTO Emails (id, email) VALUES (232, 'user2@domain23.com');
INSERT INTO Emails (id, email) VALUES (233, 'user3@company23.org');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (231, 'user1@domain23.com');
INSERT INTO [Emails] ([id], [email]) VALUES (232, 'user2@domain23.com');
INSERT INTO [Emails] ([id], [email]) VALUES (233, 'user3@company23.org');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (241, 'user1@domain24.com');
INSERT INTO Emails (id, email) VALUES (242, 'user2@domain24.com');
INSERT INTO Emails (id, email) VALUES (243, 'user3@company24.org');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (241, 'user1@domain24.com');
INSERT INTO [Emails] ([id], [email]) VALUES (242, 'user2@domain24.com');
INSERT INTO [Emails] ([id], [email]) VALUES (243, 'user3@company24.org');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Emails (id, email) VALUES (251, 'user1@domain25.com');
INSERT INTO Emails (id, email) VALUES (252, 'user2@domain25.com');
INSERT INTO Emails (id, email) VALUES (253, 'user3@company25.org');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Emails] ([id], [email]) VALUES (251, 'user1@domain25.com');
INSERT INTO [Emails] ([id], [email]) VALUES (252, 'user2@domain25.com');
INSERT INTO [Emails] ([id], [email]) VALUES (253, 'user3@company25.org');
```
