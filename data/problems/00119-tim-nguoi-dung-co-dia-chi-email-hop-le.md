---
title: "Tìm người dùng có địa chỉ email hợp lệ"
slug: "tim-nguoi-dung-co-dia-chi-email-hop-le"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["REGEX", "STRING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| name | varchar |
| mail | varchar |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về những người dùng đã đăng ký tài khoản trên một trang web.

Viết giải pháp SQL để tìm những người dùng có **địa chỉ email hợp lệ**.

Một địa chỉ email được xem là hợp lệ nếu bao gồm phần tiền tố (`prefix`) và phần tên miền (`domain`) thỏa mãn các quy tắc sau:
- **Tiền tố (prefix)**: Có thể chứa các chữ cái tiếng Anh (hoa hoặc thường), chữ số (`0-9`), dấu gạch dưới (`'_'`), dấu chấm (`'.'`), và/hoặc dấu gạch ngang (`'-'`). Tiền tố **bắt buộc phải bắt đầu bằng một chữ cái**.
- **Tên miền (domain)**: Phải chính xác là `'@leetcode.com'` (chữ thường).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | name | mail |
| :--- | :--- | :--- |
| 1 | Winston | winston@leetcode.com |
| 2 | Jonathan | jonathanisgreat |
| 3 | Annabelle | bella-@leetcode.com |
| 4 | Sally | sally.come@leetcode.com |
| 5 | Marwan | quarExtra#@leetcode.com |
| 6 | David | david69@gmail.com |
| 7 | Shapiro | .shapo@leetcode.com |

#### Kết quả đầu ra (Output):

| user_id | name | mail |
| :--- | :--- | :--- |
| 1 | Winston | winston@leetcode.com |
| 3 | Annabelle | bella-@leetcode.com |
| 4 | Sally | sally.come@leetcode.com |

#### Giải thích:

- Người dùng 1: 'winston@leetcode.com' hợp lệ.
- Người dùng 2: Không có tên miền '@leetcode.com'.
- Người dùng 3: 'bella-@leetcode.com' hợp lệ (dấu gạch ngang được cho phép).
- Người dùng 4: 'sally.come@leetcode.com' hợp lệ (dấu chấm được cho phép).
- Người dùng 5: Chứa ký tự '#' không hợp lệ.
- Người dùng 6: Tên miền là '@gmail.com' thay vì '@leetcode.com'.
- Người dùng 7: Bắt đầu bằng dấu chấm '.' thay vì chữ cái.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT user_id, name, mail
FROM Users
WHERE mail REGEXP '^[a-zA-Z][a-zA-Z0-9_.-]*@leetcode[.]com$';
```

```sql:solution:mssql
SELECT [user_id], [name], [mail]
FROM [Users]
WHERE [mail] LIKE '[a-zA-Z]%@leetcode.com'
  AND LEFT([mail], LEN([mail]) - 13) NOT LIKE '%[^a-zA-Z0-9_.-]%'
  AND RIGHT([mail], 13) = '@leetcode.com';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    name VARCHAR(30),
    mail VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [name] VARCHAR(30),
    [mail] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Winston', 'winston@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Jonathan', 'jonathanisgreat');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Annabelle', 'bella-@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Sally', 'sally.come@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Marwan', 'quarz#2020@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'David', 'david69@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Shapiro', '.shapo@leetcode.com');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Winston', 'winston@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Jonathan', 'jonathanisgreat');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Annabelle', 'bella-@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Sally', 'sally.come@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Marwan', 'quarz#2020@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'David', 'david69@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Shapiro', '.shapo@leetcode.com');
```

```testcase:002-sample:sample:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Winston', 'winston@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Winston', 'winston@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Jonathan', 'jonathanisgreat');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Jonathan', 'jonathanisgreat');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Annabelle', 'bella-@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Annabelle', 'bella-@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Sally', 'sally.come@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Sally', 'sally.come@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Marwan', 'quarz#2020@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Marwan', 'quarz#2020@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'David', 'david69@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'David', 'david69@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Shapiro', '.shapo@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Shapiro', '.shapo@leetcode.com');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Winston', 'winston@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Winston', 'winston@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Jonathan', 'jonathanisgreat');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Jonathan', 'jonathanisgreat');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Annabelle', 'bella-@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Annabelle', 'bella-@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Sally', 'sally.come@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Sally', 'sally.come@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Marwan', 'quarz#2020@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Marwan', 'quarz#2020@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'David', 'david69@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'David', 'david69@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Shapiro', '.shapo@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Shapiro', '.shapo@leetcode.com');
```

```testcase:003-sample:sample:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Winston', 'winston@leetcode.com');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Winston', 'winston@leetcode.com');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'User1', 'a1_2-3.4@leetcode.com');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'User1', 'a1_2-3.4@leetcode.com');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'User2', '1alex@leetcode.com');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'User2', '1alex@leetcode.com');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'User3', '_alex@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'User4', '-alex@leetcode.com');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'User3', '_alex@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'User4', '-alex@leetcode.com');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'A', 'a@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Z', 'Z@leetcode.com');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'A', 'a@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Z', 'Z@leetcode.com');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'User5', 'alex@leetcode.com.vn');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'User6', 'alex@leetcode?com');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'User5', 'alex@leetcode.com.vn');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'User6', 'alex@leetcode?com');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Bob', 'a1@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Alice', 'bob-992@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Frank', 'alice.smith3@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Bob', 'john4@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'David', 'a5@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Bob', 'john6@leetcode.com');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Bob', 'a1@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Alice', 'bob-992@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Frank', 'alice.smith3@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Bob', 'john4@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'David', 'a5@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Bob', 'john6@leetcode.com');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Emma', '.bob1@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Bob', 'bob-992@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'David', 'super_coder13@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Emma', 'john4@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Bob', 'k.l-m_n5leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Emma', 'super_coder16@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Emma', 'jane_doe7@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'David', 'user#18@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'David', '-alice9@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('10', 'Grace', 'user#110@leetcode.org');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Emma', '.bob1@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Bob', 'bob-992@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'David', 'super_coder13@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Emma', 'john4@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Bob', 'k.l-m_n5leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Emma', 'super_coder16@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Emma', 'jane_doe7@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'David', 'user#18@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'David', '-alice9@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (10, 'Grace', 'user#110@leetcode.org');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Bob', 'super_coder11@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Bob', 'has space2@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Charlie', 'a3@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Charlie', 'k.l-m_n4@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Emma', 'john5@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Grace', 'bad!email6@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Bob', 'super_coder17@yahoo.com');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Bob', 'super_coder11@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Bob', 'has space2@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Charlie', 'a3@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Charlie', 'k.l-m_n4@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Emma', 'john5@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Grace', 'bad!email6@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Bob', 'super_coder17@yahoo.com');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Alice', 'super_coder11@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Charlie', 'bob-992@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Frank', 'super_coder13@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Emma', 'bob-994@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Bob', 'k.l-m_n5@leetcode.com');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Alice', 'super_coder11@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Charlie', 'bob-992@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Frank', 'super_coder13@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Emma', 'bob-994@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Bob', 'k.l-m_n5@leetcode.com');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Frank', 'bob-991@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Frank', 'k.l-m_n2@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'David', 'alice.smith3@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Charlie', 'alice.smith4@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Charlie', 'alice.smith5@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Emma', 'k.l-m_n6@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Alice', 'bob-997@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'Alice', '_jane8@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'Frank', 'john9@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('10', 'Frank', 'bob-9910@gmail.com');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Frank', 'bob-991@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Frank', 'k.l-m_n2@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'David', 'alice.smith3@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Charlie', 'alice.smith4@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Charlie', 'alice.smith5@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Emma', 'k.l-m_n6@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Alice', 'bob-997@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'Alice', '_jane8@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'Frank', 'john9@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (10, 'Frank', 'bob-9910@gmail.com');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'David', 'alice.smith1@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Charlie', '_jane2@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Charlie', 'user#13@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Alice', 'super_coder14@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Emma', 'super_coder15@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Frank', 'has space6@leetcode.org');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'David', 'k.l-m_n7@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'David', 'john8@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'Emma', 'a9@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('10', 'David', 'k.l-m_n10@leetcode.com');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'David', 'alice.smith1@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Charlie', '_jane2@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Charlie', 'user#13@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Alice', 'super_coder14@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Emma', 'super_coder15@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Frank', 'has space6@leetcode.org');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'David', 'k.l-m_n7@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'David', 'john8@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'Emma', 'a9@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (10, 'David', 'k.l-m_n10@leetcode.com');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Charlie', '.bob1@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Alice', 'jane_doe2@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Charlie', 'a3@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Alice', 'alice.smith4@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Bob', 'john5@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Emma', 'k.l-m_n6@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Charlie', 'alice.smith7@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'Alice', '-alice8@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'Emma', 'john9@leetcode.com');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Charlie', '.bob1@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Alice', 'jane_doe2@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Charlie', 'a3@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Alice', 'alice.smith4@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Bob', 'john5@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Emma', 'k.l-m_n6@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Charlie', 'alice.smith7@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'Alice', '-alice8@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'Emma', 'john9@leetcode.com');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Frank', 'super_coder11@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Alice', '_jane2@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Emma', 'bob-993@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Emma', '-alice4@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Grace', 'bob-995@leetcode.com');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Frank', 'super_coder11@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Alice', '_jane2@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Emma', 'bob-993@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Emma', '-alice4@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Grace', 'bob-995@leetcode.com');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'David', 'bob-991@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'David', 'super_coder12@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Grace', '-alice3@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Grace', 'bob-994@leetcode.com');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'David', 'bob-991@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'David', 'super_coder12@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Grace', '-alice3@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Grace', 'bob-994@leetcode.com');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Charlie', 'bob-991@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Charlie', 'john2@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Bob', 'bad!email3@leetcode.org');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Alice', '.bob4@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Alice', 'super_coder15@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Alice', 'k.l-m_n6@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Frank', 'jane_doe7@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'Bob', 'user#18@yahoo.com');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Charlie', 'bob-991@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Charlie', 'john2@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Bob', 'bad!email3@leetcode.org');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Alice', '.bob4@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Alice', 'super_coder15@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Alice', 'k.l-m_n6@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Frank', 'jane_doe7@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'Bob', 'user#18@yahoo.com');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Charlie', 'super_coder11@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Bob', '-alice2@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'David', 'alice.smith3@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Bob', 'jane_doe4@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Emma', 'k.l-m_n5@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'David', '-alice6@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Bob', 'super_coder17@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'Alice', 'jane_doe8@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'Charlie', 'jane_doe9@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('10', 'Bob', 'a10@leetcode.com');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Charlie', 'super_coder11@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Bob', '-alice2@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'David', 'alice.smith3@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Bob', 'jane_doe4@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Emma', 'k.l-m_n5@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'David', '-alice6@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Bob', 'super_coder17@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'Alice', 'jane_doe8@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'Charlie', 'jane_doe9@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (10, 'Bob', 'a10@leetcode.com');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Grace', '.bob1@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Bob', '1john2@leetcode.org');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Grace', 'bad!email3@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Frank', 'has space4@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'David', 'alice.smith5@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'David', 'a6@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Grace', 'super_coder17@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'David', 'k.l-m_n8@leetcode.com.net');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Grace', '.bob1@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Bob', '1john2@leetcode.org');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Grace', 'bad!email3@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Frank', 'has space4@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'David', 'alice.smith5@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'David', 'a6@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Grace', 'super_coder17@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'David', 'k.l-m_n8@leetcode.com.net');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Emma', 'super_coder11@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Grace', 'bob-992@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Grace', 'has space3@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Frank', 'alice.smith4@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Grace', 'jane_doe5@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Bob', 'jane_doe6leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Grace', 'john7@leetcode.com');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Emma', 'super_coder11@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Grace', 'bob-992@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Grace', 'has space3@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Frank', 'alice.smith4@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Grace', 'jane_doe5@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Bob', 'jane_doe6leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Grace', 'john7@leetcode.com');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Frank', '-alice1@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Emma', 'alice.smith2@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Charlie', 'alice.smith3@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Charlie', 'alice.smith4@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Emma', 'john5@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Alice', 'alice.smith6@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Frank', 'bad!email7@gmail.com');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Frank', '-alice1@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Emma', 'alice.smith2@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Charlie', 'alice.smith3@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Charlie', 'alice.smith4@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Emma', 'john5@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Alice', 'alice.smith6@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Frank', 'bad!email7@gmail.com');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Grace', 'a1@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Grace', 'user#12@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Charlie', 'a3@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Frank', 'super_coder14@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Alice', 'john5@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Alice', 'a6@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Grace', '1john7@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'Bob', 'jane_doe8@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'Alice', '.bob9@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('10', 'David', 'alice.smith10@leetcode.org');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Grace', 'a1@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Grace', 'user#12@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Charlie', 'a3@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Frank', 'super_coder14@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Alice', 'john5@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Alice', 'a6@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Grace', '1john7@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'Bob', 'jane_doe8@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'Alice', '.bob9@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (10, 'David', 'alice.smith10@leetcode.org');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, name, mail) VALUES ('1', 'Frank', 'super_coder11@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('2', 'Grace', '.bob2@leetcode.com.net');

INSERT INTO Users (user_id, name, mail) VALUES ('3', 'Grace', 'super_coder13@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('4', 'Alice', 'k.l-m_n4@leetcode.org');

INSERT INTO Users (user_id, name, mail) VALUES ('5', 'Frank', 'a5@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('6', 'Bob', '.bob6@yahoo.com');

INSERT INTO Users (user_id, name, mail) VALUES ('7', 'Alice', 'bob-997@leetcode.com');

INSERT INTO Users (user_id, name, mail) VALUES ('8', 'Emma', 'user#18@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('9', 'Grace', 'user#19@gmail.com');

INSERT INTO Users (user_id, name, mail) VALUES ('10', 'Grace', 'has space10@leetcode.com.net');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (1, 'Frank', 'super_coder11@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (2, 'Grace', '.bob2@leetcode.com.net');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (3, 'Grace', 'super_coder13@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (4, 'Alice', 'k.l-m_n4@leetcode.org');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (5, 'Frank', 'a5@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (6, 'Bob', '.bob6@yahoo.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (7, 'Alice', 'bob-997@leetcode.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (8, 'Emma', 'user#18@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (9, 'Grace', 'user#19@gmail.com');

INSERT INTO [Users] ([user_id], [name], [mail]) VALUES (10, 'Grace', 'has space10@leetcode.com.net');
```
