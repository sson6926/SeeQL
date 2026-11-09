---
title: "Các loại khoản vay"
slug: "cac-loai-khoan-vay"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Loans`

| Column Name | Type |
| :--- | :--- |
| loan_id | int |
| user_id | int |
| loan_type | varchar |

`loan_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã khoản vay `loan_id`, mã người dùng `user_id` và loại khoản vay `loan_type`.

Viết một giải pháp SQL để tìm tất cả các mã người dùng `user_id` duy nhất có **ít nhất một** khoản vay loại **Refinance** và **ít nhất một** khoản vay loại **Mortgage**.

Trả về bảng kết quả gồm cột `user_id` được sắp xếp theo `user_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Loans`:

| loan_id | user_id | loan_type |
| :--- | :--- | :--- |
| 683 | 101 | Mortgage |
| 218 | 101 | AutoLoan |
| 802 | 101 | Insignificant |
| 593 | 102 | Mortgage |
| 138 | 102 | Refinance |
| 294 | 102 | Cash |
| 308 | 103 | Refinance |
| 389 | 104 | Mortgage |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 102 |

#### Giải thích:

- Người dùng `101`: Có các khoản vay Mortgage, AutoLoan, Insignificant (không có Refinance).
- Người dùng `102`: Có các khoản vay Mortgage, Refinance, Cash. Thỏa mãn có cả Mortgage và Refinance.
- Người dùng `103`: Chỉ có Refinance.
- Người dùng `104`: Chỉ có Mortgage.
Chỉ có người dùng 102 thỏa mãn yêu cầu.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT user_id
FROM Loans
GROUP BY user_id
HAVING SUM(CASE WHEN loan_type = 'Refinance' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN loan_type = 'Mortgage' THEN 1 ELSE 0 END) > 0
ORDER BY user_id ASC;
```

```sql:solution:mssql
SELECT [user_id]
FROM [Loans]
GROUP BY [user_id]
HAVING SUM(CASE WHEN [loan_type] = 'Refinance' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN [loan_type] = 'Mortgage' THEN 1 ELSE 0 END) > 0
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Loans (
    loan_id INT,
    user_id INT,
    loan_type VARCHAR(40)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Loans')
CREATE TABLE [Loans] (
    [loan_id] INT,
    [user_id] INT,
    [loan_type] VARCHAR(40)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (683, 101, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (218, 101, 'AutoLoan');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (802, 101, 'Insignificant');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (593, 102, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (138, 102, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (294, 102, 'Cash');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (308, 103, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (389, 104, 'Mortgage');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (683, 101, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (218, 101, 'AutoLoan');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (802, 101, 'Insignificant');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (593, 102, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (138, 102, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (294, 102, 'Cash');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (308, 103, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (389, 104, 'Mortgage');
```

```testcase:002-sample:sample:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (1, 1, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (2, 1, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (3, 2, 'Refinance');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (1, 1, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (2, 1, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (3, 2, 'Refinance');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (1, 5, 'Personal');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (1, 5, 'Personal');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (1, 10, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (2, 10, 'Refinance');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (1, 10, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (2, 10, 'Refinance');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (61, 6, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (62, 6, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (63, 106, 'StudentLoan');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (61, 6, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (62, 6, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (63, 106, 'StudentLoan');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (71, 7, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (72, 7, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (73, 107, 'StudentLoan');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (71, 7, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (72, 7, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (73, 107, 'StudentLoan');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (81, 8, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (82, 8, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (83, 108, 'StudentLoan');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (81, 8, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (82, 8, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (83, 108, 'StudentLoan');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (91, 9, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (92, 9, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (93, 109, 'StudentLoan');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (91, 9, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (92, 9, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (93, 109, 'StudentLoan');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (101, 10, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (102, 10, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (103, 110, 'StudentLoan');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (101, 10, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (102, 10, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (103, 110, 'StudentLoan');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (111, 11, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (112, 11, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (113, 111, 'StudentLoan');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (111, 11, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (112, 11, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (113, 111, 'StudentLoan');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (121, 12, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (122, 12, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (123, 112, 'StudentLoan');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (121, 12, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (122, 12, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (123, 112, 'StudentLoan');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (131, 13, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (132, 13, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (133, 113, 'StudentLoan');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (131, 13, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (132, 13, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (133, 113, 'StudentLoan');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (141, 14, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (142, 14, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (143, 114, 'StudentLoan');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (141, 14, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (142, 14, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (143, 114, 'StudentLoan');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (151, 15, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (152, 15, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (153, 115, 'StudentLoan');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (151, 15, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (152, 15, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (153, 115, 'StudentLoan');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (161, 16, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (162, 16, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (163, 116, 'StudentLoan');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (161, 16, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (162, 16, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (163, 116, 'StudentLoan');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (171, 17, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (172, 17, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (173, 117, 'StudentLoan');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (171, 17, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (172, 17, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (173, 117, 'StudentLoan');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (181, 18, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (182, 18, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (183, 118, 'StudentLoan');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (181, 18, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (182, 18, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (183, 118, 'StudentLoan');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (191, 19, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (192, 19, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (193, 119, 'StudentLoan');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (191, 19, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (192, 19, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (193, 119, 'StudentLoan');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (201, 20, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (202, 20, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (203, 120, 'StudentLoan');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (201, 20, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (202, 20, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (203, 120, 'StudentLoan');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (211, 21, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (212, 21, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (213, 121, 'StudentLoan');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (211, 21, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (212, 21, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (213, 121, 'StudentLoan');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (221, 22, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (222, 22, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (223, 122, 'StudentLoan');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (221, 22, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (222, 22, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (223, 122, 'StudentLoan');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (231, 23, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (232, 23, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (233, 123, 'StudentLoan');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (231, 23, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (232, 23, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (233, 123, 'StudentLoan');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (241, 24, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (242, 24, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (243, 124, 'StudentLoan');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (241, 24, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (242, 24, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (243, 124, 'StudentLoan');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (251, 25, 'Refinance');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (252, 25, 'Mortgage');
INSERT INTO Loans (loan_id, user_id, loan_type) VALUES (253, 125, 'StudentLoan');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (251, 25, 'Refinance');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (252, 25, 'Mortgage');
INSERT INTO [Loans] ([loan_id], [user_id], [loan_type]) VALUES (253, 125, 'StudentLoan');
```
