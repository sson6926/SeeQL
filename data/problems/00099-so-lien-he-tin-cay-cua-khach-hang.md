---
title: "Số liên hệ tin cậy của khách hàng"
slug: "so-lien-he-tin-cay-cua-khach-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "CONDITIONAL LOGIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| customer_name | varchar |
| email | varchar |

`customer_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh, họ tên và địa chỉ email của một khách hàng trên sàn mua sắm trực tuyến.

Bảng: `Contacts`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| contact_name | varchar |
| contact_email | varchar |

Tổ hợp `(user_id, contact_email)` là khóa chính của bảng này.  
Mỗi dòng lưu thông tin một người liên hệ của khách hàng `user_id`, bao gồm tên `contact_name` và địa chỉ email `contact_email`.

Bảng: `Invoices`

| Column Name | Type |
| :--- | :--- |
| invoice_id | int |
| price | int |
| user_id | int |

`invoice_id` là khóa chính của bảng này.  
Mỗi dòng lưu thông tin hóa đơn thanh toán: mã hóa đơn `invoice_id`, số tiền `price` và mã khách hàng `user_id`.

Viết giải pháp SQL để tìm thông tin chi tiết cho từng hóa đơn:
- `invoice_id`: Mã hóa đơn.
- `customer_name`: Tên của khách hàng tương ứng.
- `price`: Số tiền hóa đơn.
- `contacts_cnt`: Tổng số người liên hệ của khách hàng đó.
- `trusted_contacts_cnt`: Số người liên hệ tin cậy của khách hàng (người liên hệ được coi là tin cậy nếu địa chỉ `contact_email` của họ cũng là email của một khách hàng đã đăng ký trong bảng `Customers`).

Trả về bảng kết quả được sắp xếp theo `invoice_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | customer_name | email |
| :--- | :--- | :--- |
| 1 | Alice | alice@leetcode.com |
| 2 | Bob | bob@leetcode.com |
| 13 | John | john@leetcode.com |
| 6 | Alex | alex@leetcode.com |

Bảng `Contacts`:

| user_id | contact_name | contact_email |
| :--- | :--- | :--- |
| 1 | Bob | bob@leetcode.com |
| 1 | John | john@leetcode.com |
| 1 | Jal | jal@leetcode.com |
| 2 | Omar | omar@leetcode.com |
| 2 | Meir | meir@leetcode.com |
| 6 | Alice | alice@leetcode.com |

Bảng `Invoices`:

| invoice_id | price | user_id |
| :--- | :--- | :--- |
| 77 | 100 | 1 |
| 88 | 200 | 1 |
| 99 | 300 | 2 |
| 66 | 400 | 2 |
| 55 | 500 | 13 |
| 44 | 600 | 6 |

#### Kết quả đầu ra (Output):

| invoice_id | customer_name | price | contacts_cnt | trusted_contacts_cnt |
| :--- | :--- | :--- | :--- | :--- |
| 44 | Alex | 600 | 1 | 1 |
| 55 | John | 500 | 0 | 0 |
| 66 | Bob | 400 | 2 | 0 |
| 77 | Alice | 100 | 3 | 2 |
| 88 | Alice | 200 | 3 | 2 |
| 99 | Bob | 300 | 2 | 0 |

#### Giải thích:

- Alice có 3 người liên hệ (Bob, John, Jal), trong đó Bob và John là khách hàng -> `contacts_cnt = 3, trusted_contacts_cnt = 2`.
- Bob có 2 người liên hệ (Omar, Meir), không ai là khách hàng -> `contacts_cnt = 2, trusted_contacts_cnt = 0`.
- John không có người liên hệ nào -> `contacts_cnt = 0, trusted_contacts_cnt = 0`.
- Alex có 1 người liên hệ (Alice) và Alice là khách hàng -> `contacts_cnt = 1, trusted_contacts_cnt = 1`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    i.invoice_id,
    c.customer_name,
    i.price,
    COUNT(ct.user_id) AS contacts_cnt,
    COUNT(tc.email) AS trusted_contacts_cnt
FROM Invoices i
JOIN Customers c ON i.user_id = c.customer_id
LEFT JOIN Contacts ct ON i.user_id = ct.user_id
LEFT JOIN Customers tc ON ct.contact_email = tc.email
GROUP BY i.invoice_id, c.customer_name, i.price
ORDER BY i.invoice_id ASC;
```

```sql:solution:mssql
SELECT
    i.[invoice_id],
    c.[customer_name],
    i.[price],
    COUNT(ct.[user_id]) AS contacts_cnt,
    COUNT(tc.[email]) AS trusted_contacts_cnt
FROM [Invoices] i
JOIN [Customers] c ON i.[user_id] = c.[customer_id]
LEFT JOIN [Contacts] ct ON i.[user_id] = ct.[user_id]
LEFT JOIN [Customers] tc ON ct.[contact_email] = tc.[email]
GROUP BY i.[invoice_id], c.[customer_name], i.[price]
ORDER BY i.[invoice_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (
    customer_id INT,
    customer_name VARCHAR(20),
    email VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Contacts (
    user_id INT,
    contact_name VARCHAR(20),
    contact_email VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Invoices (
    invoice_id INT,
    price INT,
    user_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [customer_id] INT,
    [customer_name] VARCHAR(20),
    [email] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Contacts')
CREATE TABLE [Contacts] (
    [user_id] INT,
    [contact_name] VARCHAR(20),
    [contact_email] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Invoices')
CREATE TABLE [Invoices] (
    [invoice_id] INT,
    [price] INT,
    [user_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'alice@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Bob', 'bob@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('13', 'John', 'john@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Alex', 'alex@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Bob', 'bob@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'John', 'john@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Jal', 'jal@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Omar', 'omar@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Meir', 'meir@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Alice', 'alice@leetcode.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('77', '100', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('88', '200', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('99', '300', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('66', '400', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('55', '500', '13');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('44', '60', '6');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'alice@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Bob', 'bob@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (13, 'John', 'john@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Alex', 'alex@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Bob', 'bob@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'John', 'john@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Jal', 'jal@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Omar', 'omar@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Meir', 'meir@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Alice', 'alice@leetcode.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (77, 100, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (88, 200, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (99, 300, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (66, 400, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (55, 500, 13);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (44, 60, 6);
```

```testcase:002-sample:sample:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'alice@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'alice@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Bob', 'bob@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Bob', 'bob@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('13', 'John', 'john@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('13', 'John', 'john@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Alex', 'alex@leetcode.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Alex', 'alex@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Bob', 'bob@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Bob', 'bob@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'John', 'john@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'John', 'john@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Jal', 'jal@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Jal', 'jal@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Omar', 'omar@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Omar', 'omar@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Meir', 'meir@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Meir', 'meir@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Alice', 'alice@leetcode.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Alice', 'alice@leetcode.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('77', '100', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('77', '100', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('88', '200', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('88', '200', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('99', '300', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('99', '300', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('66', '400', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('66', '400', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('55', '500', '13');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('55', '500', '13');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('44', '60', '6');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('44', '60', '6');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'alice@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'alice@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Bob', 'bob@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Bob', 'bob@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (13, 'John', 'john@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (13, 'John', 'john@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Alex', 'alex@leetcode.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Alex', 'alex@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Bob', 'bob@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Bob', 'bob@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'John', 'john@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'John', 'john@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Jal', 'jal@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Jal', 'jal@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Omar', 'omar@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Omar', 'omar@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Meir', 'meir@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Meir', 'meir@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Alice', 'alice@leetcode.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Alice', 'alice@leetcode.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (77, 100, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (77, 100, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (88, 200, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (88, 200, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (99, 300, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (99, 300, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (66, 400, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (66, 400, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (55, 500, 13);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (55, 500, 13);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (44, 60, 6);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (44, 60, 6);
```

```testcase:003-sample:sample:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'alice@leetcode.com');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'alice@leetcode.com');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'a@mail.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '100', '1');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'a@mail.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 100, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'a@mail.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Bob', 'b@mail.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Bob', 'b@mail.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '50', '1');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'a@mail.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Bob', 'b@mail.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Bob', 'b@mail.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 50, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'a@mail.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Stranger', 'stranger@mail.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '50', '1');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'a@mail.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Stranger', 'stranger@mail.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 50, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'a@mail.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'C1', 'c1@mail.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('10', '100', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('20', '200', '1');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'a@mail.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'C1', 'c1@mail.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (10, 100, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (20, 200, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Alice', 'a@mail.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Bob', 'b@mail.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Charlie', 'c@mail.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Bob', 'b@mail.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Charlie', 'c@mail.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('1', '300', '1');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Alice', 'a@mail.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Bob', 'b@mail.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Charlie', 'c@mail.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Bob', 'b@mail.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Charlie', 'c@mail.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (1, 300, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Cust_6', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'external_1_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'external_1_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_2', 'external_1_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_2', 'external_5_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_3', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_1', 'external_6_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_2', 'user5@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '134', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '783', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '743', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '843', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '139', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '373', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '462', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '325', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '57', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '485', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('110', '258', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('111', '597', '6');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('112', '132', '6');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Cust_6', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'external_1_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'external_1_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_2', 'external_1_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_2', 'external_5_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_3', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_1', 'external_6_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_2', 'user5@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 134, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 783, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 743, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 843, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 139, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 373, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 462, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 325, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 57, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 485, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (110, 258, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (111, 597, 6);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (112, 132, 6);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Cust_6', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_2', 'external_1_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_3', 'external_1_3@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_2', 'external_3_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_3', 'external_3_3@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_1', 'external_4_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_2', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'external_5_0@other.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '387', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '189', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '465', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '255', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '971', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '705', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '503', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '608', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '463', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '412', '6');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Cust_6', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_2', 'external_1_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_3', 'external_1_3@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_2', 'external_3_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_3', 'external_3_3@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_1', 'external_4_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_2', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'external_5_0@other.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 387, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 189, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 465, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 255, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 971, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 705, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 503, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 608, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 463, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 412, 6);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Cust_6', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'user5@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '353', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '231', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '199', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '996', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '951', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '376', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '839', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '561', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '916', '6');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Cust_6', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'user5@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 353, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 231, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 199, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 996, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 951, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 376, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 839, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 561, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 916, 6);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'external_2_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'external_4_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'external_5_1@other.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '597', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '144', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '950', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '995', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '788', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '927', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '839', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '504', '5');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'external_2_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'external_4_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'external_5_1@other.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 597, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 144, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 950, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 995, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 788, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 927, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 839, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 504, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'external_4_0@other.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '819', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '132', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '481', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '979', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '121', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '565', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '978', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '751', '4');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'external_4_0@other.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 819, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 132, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 481, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 979, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 121, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 565, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 978, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 751, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_2', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'external_4_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'user2@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '317', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '722', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '476', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '820', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '937', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '773', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '468', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '722', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '459', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '165', '5');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_2', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'external_4_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'user2@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 317, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 722, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 476, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 820, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 937, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 773, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 468, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 722, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 459, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 165, 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_2', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_3', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_1', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_2', 'user3@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '255', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '806', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '157', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '127', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '644', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '109', '4');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_2', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_3', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_1', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_2', 'user3@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 255, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 806, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 157, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 127, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 644, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 109, 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Cust_6', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'external_1_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_2', 'external_2_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_3', 'external_2_3@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_2', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_1', 'external_4_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_2', 'external_4_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'external_5_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_2', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_0', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_1', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_2', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_3', 'user1@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '865', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '555', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '393', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '801', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '54', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '633', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '595', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '331', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '698', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '646', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('110', '473', '6');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('111', '317', '6');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Cust_6', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'external_1_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_2', 'external_2_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_3', 'external_2_3@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_2', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_1', 'external_4_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_2', 'external_4_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'external_5_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_2', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_0', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_1', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_2', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_3', 'user1@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 865, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 555, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 393, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 801, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 54, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 633, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 595, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 331, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 698, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 646, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (110, 473, 6);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (111, 317, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'external_2_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_2', 'external_2_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'external_4_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_1', 'external_4_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_2', 'user2@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '722', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '423', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '623', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '844', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '227', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '768', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '412', '4');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'external_2_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_2', 'external_2_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'external_4_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_1', 'external_4_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_2', 'user2@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 722, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 423, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 623, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 844, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 227, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 768, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 412, 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_2', 'external_3_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_3', 'user1@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '672', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '828', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '675', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '398', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '964', '3');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_2', 'external_3_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_3', 'user1@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 672, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 828, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 675, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 398, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 964, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'external_1_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'external_1_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_2', 'external_1_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'external_2_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_2', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'external_5_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'external_5_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_2', 'external_5_2@other.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '70', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '357', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '185', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '952', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '879', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '619', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '347', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '176', '5');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'external_1_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'external_1_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_2', 'external_1_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'external_2_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_2', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'external_5_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'external_5_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_2', 'external_5_2@other.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 70, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 357, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 185, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 952, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 879, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 619, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 347, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 176, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('6', 'Cust_6', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'external_1_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_2', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'external_2_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'user6@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'external_3_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'user2@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('6', 'Contact_0', 'user1@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '297', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '316', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '217', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '913', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '146', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '495', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '54', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '79', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '907', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '256', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('110', '972', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('111', '694', '6');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (6, 'Cust_6', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'external_1_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_2', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'external_2_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'user6@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'external_3_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'user2@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (6, 'Contact_0', 'user1@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 297, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 316, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 217, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 913, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 146, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 495, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 54, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 79, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 907, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 256, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (110, 972, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (111, 694, 6);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_0', 'external_5_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_2', 'external_5_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('5', 'Contact_3', 'user3@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '185', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '539', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '143', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '428', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '564', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '288', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '636', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '546', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '263', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '925', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('110', '152', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('111', '496', '5');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_0', 'external_5_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_2', 'external_5_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (5, 'Contact_3', 'user3@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 185, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 539, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 143, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 428, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 564, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 288, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 636, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 546, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 263, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 925, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (110, 152, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (111, 496, 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'external_1_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'external_4_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_1', 'external_4_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_2', 'external_4_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_3', 'user2@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '624', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '124', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '297', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '381', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '835', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '392', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '557', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '243', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '862', '4');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'external_1_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'external_4_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_1', 'external_4_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_2', 'external_4_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_3', 'user2@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 624, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 124, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 297, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 381, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 835, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 392, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 557, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 243, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 862, 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'external_2_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_2', 'external_2_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user2@test.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '641', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '352', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '250', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '793', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '166', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '213', '3');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'external_2_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_2', 'external_2_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user2@test.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 641, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 352, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 250, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 793, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 166, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 213, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name, email) VALUES ('1', 'Cust_1', 'user1@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('2', 'Cust_2', 'user2@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('3', 'Cust_3', 'user3@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('4', 'Cust_4', 'user4@test.com');

INSERT INTO Customers (customer_id, customer_name, email) VALUES ('5', 'Cust_5', 'user5@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_0', 'external_1_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_1', 'external_1_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('1', 'Contact_2', 'external_1_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_0', 'external_2_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_1', 'user4@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('2', 'Contact_2', 'external_2_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_0', 'external_3_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_1', 'user1@test.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_2', 'external_3_2@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('3', 'Contact_3', 'external_3_3@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_0', 'external_4_0@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_1', 'external_4_1@other.com');

INSERT INTO Contacts (user_id, contact_name, contact_email) VALUES ('4', 'Contact_2', 'external_4_2@other.com');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('100', '266', '1');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('101', '401', '2');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('102', '312', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('103', '828', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('104', '122', '3');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('105', '50', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('106', '494', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('107', '166', '4');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('108', '496', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('109', '132', '5');

INSERT INTO Invoices (invoice_id, price, user_id) VALUES ('110', '758', '5');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (1, 'Cust_1', 'user1@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (2, 'Cust_2', 'user2@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (3, 'Cust_3', 'user3@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (4, 'Cust_4', 'user4@test.com');

INSERT INTO [Customers] ([customer_id], [customer_name], [email]) VALUES (5, 'Cust_5', 'user5@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_0', 'external_1_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_1', 'external_1_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (1, 'Contact_2', 'external_1_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_0', 'external_2_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_1', 'user4@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (2, 'Contact_2', 'external_2_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_0', 'external_3_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_1', 'user1@test.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_2', 'external_3_2@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (3, 'Contact_3', 'external_3_3@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_0', 'external_4_0@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_1', 'external_4_1@other.com');

INSERT INTO [Contacts] ([user_id], [contact_name], [contact_email]) VALUES (4, 'Contact_2', 'external_4_2@other.com');

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (100, 266, 1);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (101, 401, 2);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (102, 312, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (103, 828, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (104, 122, 3);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (105, 50, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (106, 494, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (107, 166, 4);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (108, 496, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (109, 132, 5);

INSERT INTO [Invoices] ([invoice_id], [price], [user_id]) VALUES (110, 758, 5);
```
