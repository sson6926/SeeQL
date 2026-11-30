---
title: "Sự tăng trưởng của nhà hàng"
slug: "su-tang-truong-cua-nha-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customer`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| name | varchar |
| visited_on | date |
| amount | int |

Tổ hợp `(customer_id, visited_on)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này chứa dữ liệu giao dịch của khách hàng tại một nhà hàng.  
Mỗi dòng ghi nhận khách hàng có tên `name` đến nhà hàng vào ngày `visited_on` và thanh toán số tiền `amount`.

Bạn là chủ nhà hàng và muốn theo dõi xu hướng tăng trưởng kinh doanh. Bạn cần tính tổng số tiền khách hàng chi trả và mức trung bình chi trả trong **cửa sổ 7 ngày** (tính từ ngày hiện tại và 6 ngày trước đó).  
`average_amount` phải được làm tròn đến **2 chữ số thập phân**.  
Chỉ xuất kết quả bắt đầu từ ngày có đủ dữ liệu của ít nhất 7 ngày đầu tiên.

Trả về bảng kết quả được sắp xếp theo `visited_on` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customer`:

| customer_id | name | visited_on | amount |
| :--- | :--- | :--- | :--- |
| 1 | Jhon | 2019-01-01 | 100 |
| 2 | Daniel | 2019-01-02 | 110 |
| 3 | Jade | 2019-01-03 | 120 |
| 4 | Khaled | 2019-01-04 | 130 |
| 5 | Winston | 2019-01-05 | 110 |
| 6 | Elvis | 2019-01-06 | 140 |
| 7 | Anna | 2019-01-07 | 150 |
| 8 | Maria | 2019-01-08 | 80 |
| 9 | Jaze | 2019-01-09 | 110 |
| 1 | Jhon | 2019-01-10 | 130 |
| 3 | Jade | 2019-01-10 | 150 |

#### Kết quả đầu ra (Output):

| visited_on | amount | average_amount |
| :--- | :--- | :--- |
| 2019-01-07 | 860 | 122.86 |
| 2019-01-08 | 840 | 120 |
| 2019-01-09 | 840 | 120 |
| 2019-01-10 | 1000 | 142.86 |

#### Giải thích:

- 6 ngày đầu tiên (từ 2019-01-01 đến 2019-01-06) không đủ 7 ngày nên không xuất hiện trong kết quả.
- Ngày 2019-01-07: Tổng 7 ngày đầu = 100 + 110 + 120 + 130 + 110 + 140 + 150 = 860, trung bình = 860 / 7 = 122.86.
- Ngày 2019-01-08: Cửa sổ từ 01-02 đến 01-08: tổng = 840, trung bình = 120.
- Ngày 2019-01-10: Có 2 khách hàng đến (130 + 150 = 280), tổng cửa sổ 7 ngày = 1000, trung bình = 142.86.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Daily AS (
    SELECT visited_on, SUM(amount) AS amount
    FROM Customer
    GROUP BY visited_on
),
Rolling AS (
    SELECT
        visited_on,
        SUM(amount) OVER (ORDER BY visited_on ROWS 6 PRECEDING) AS amount,
        ROUND(AVG(amount * 1.0) OVER (ORDER BY visited_on ROWS 6 PRECEDING), 2) AS average_amount,
        ROW_NUMBER() OVER (ORDER BY visited_on) AS rn
    FROM Daily
)
SELECT visited_on, amount, average_amount
FROM Rolling
WHERE rn >= 7
ORDER BY visited_on ASC;
```

```sql:solution:mssql
WITH Daily AS (
    SELECT [visited_on], SUM([amount]) AS amount
    FROM [Customer]
    GROUP BY [visited_on]
),
Rolling AS (
    SELECT
        [visited_on],
        SUM(amount) OVER (ORDER BY [visited_on] ROWS 6 PRECEDING) AS amount,
        ROUND(AVG(amount * 1.0) OVER (ORDER BY [visited_on] ROWS 6 PRECEDING), 2) AS average_amount,
        ROW_NUMBER() OVER (ORDER BY [visited_on]) AS rn
    FROM Daily
)
SELECT [visited_on], amount, average_amount
FROM Rolling
WHERE rn >= 7
ORDER BY [visited_on] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT,
    name VARCHAR(20),
    visited_on DATE,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customer')
CREATE TABLE [Customer] (
    [customer_id] INT,
    [name] VARCHAR(20),
    [visited_on] DATE,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-01', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Daniel', '2019-01-02', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Jade', '2019-01-03', '120');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'Khaled', '2019-01-04', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'Winston', '2019-01-05', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'Elvis', '2019-01-06', '140');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('7', 'Anna', '2019-01-07', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('8', 'Maria', '2019-01-08', '80');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('9', 'Jaze', '2019-01-09', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-10', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Jade', '2019-01-10', '150');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-01', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Daniel', '2019-01-02', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Jade', '2019-01-03', 120);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'Khaled', '2019-01-04', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'Winston', '2019-01-05', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'Elvis', '2019-01-06', 140);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (7, 'Anna', '2019-01-07', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (8, 'Maria', '2019-01-08', 80);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (9, 'Jaze', '2019-01-09', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-10', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Jade', '2019-01-10', 150);
```

```testcase:002-sample:sample:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-01', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-01', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Daniel', '2019-01-02', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Daniel', '2019-01-02', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Jade', '2019-01-03', '120');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Jade', '2019-01-03', '120');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'Khaled', '2019-01-04', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'Khaled', '2019-01-04', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'Winston', '2019-01-05', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'Winston', '2019-01-05', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'Elvis', '2019-01-06', '140');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'Elvis', '2019-01-06', '140');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('7', 'Anna', '2019-01-07', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('7', 'Anna', '2019-01-07', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('8', 'Maria', '2019-01-08', '80');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('8', 'Maria', '2019-01-08', '80');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('9', 'Jaze', '2019-01-09', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('9', 'Jaze', '2019-01-09', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-10', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-10', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Jade', '2019-01-10', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Jade', '2019-01-10', '150');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-01', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-01', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Daniel', '2019-01-02', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Daniel', '2019-01-02', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Jade', '2019-01-03', 120);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Jade', '2019-01-03', 120);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'Khaled', '2019-01-04', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'Khaled', '2019-01-04', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'Winston', '2019-01-05', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'Winston', '2019-01-05', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'Elvis', '2019-01-06', 140);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'Elvis', '2019-01-06', 140);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (7, 'Anna', '2019-01-07', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (7, 'Anna', '2019-01-07', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (8, 'Maria', '2019-01-08', 80);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (8, 'Maria', '2019-01-08', 80);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (9, 'Jaze', '2019-01-09', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (9, 'Jaze', '2019-01-09', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-10', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-10', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Jade', '2019-01-10', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Jade', '2019-01-10', 150);
```

```testcase:003-sample:sample:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Jhon', '2019-01-01', '100');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Jhon', '2019-01-01', 100);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'User_1', '2019-01-01', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'User_2', '2019-01-02', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'User_3', '2019-01-03', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'User_4', '2019-01-04', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'User_5', '2019-01-05', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'User_6', '2019-01-06', '100');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'User_1', '2019-01-01', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'User_2', '2019-01-02', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'User_3', '2019-01-03', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'User_4', '2019-01-04', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'User_5', '2019-01-05', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'User_6', '2019-01-06', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'User_1', '2019-01-01', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'User_2', '2019-01-02', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'User_3', '2019-01-03', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'User_4', '2019-01-04', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'User_5', '2019-01-05', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'User_6', '2019-01-06', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('7', 'User_7', '2019-01-07', '100');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'User_1', '2019-01-01', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'User_2', '2019-01-02', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'User_3', '2019-01-03', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'User_4', '2019-01-04', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'User_5', '2019-01-05', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'User_6', '2019-01-06', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (7, 'User_7', '2019-01-07', 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'User_1', '2019-01-01', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'User_2', '2019-01-02', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'User_3', '2019-01-03', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'User_4', '2019-01-04', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'User_5', '2019-01-05', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'User_6', '2019-01-06', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('7', 'User_7', '2019-01-07', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('8', 'User_8', '2019-01-08', '50');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'User_1', '2019-01-01', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'User_2', '2019-01-02', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'User_3', '2019-01-03', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'User_4', '2019-01-04', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'User_5', '2019-01-05', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'User_6', '2019-01-06', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (7, 'User_7', '2019-01-07', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (8, 'User_8', '2019-01-08', 50);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-01', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-01', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-02', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-02', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-03', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-03', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-04', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-04', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-05', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-05', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-06', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-06', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-07', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-07', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-08', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-08', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-09', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-09', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Alice', '2019-02-10', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Bob', '2019-02-10', '150');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-01', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-01', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-02', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-02', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-03', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-03', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-04', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-04', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-05', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-05', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-06', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-06', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-07', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-07', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-08', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-08', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-09', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-09', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Alice', '2019-02-10', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Bob', '2019-02-10', 150);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'U_1', '2019-03-01', '10');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'U_2', '2019-03-02', '20');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'U_3', '2019-03-03', '30');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('4', 'U_4', '2019-03-04', '40');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('5', 'U_5', '2019-03-05', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('6', 'U_6', '2019-03-06', '60');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('7', 'U_7', '2019-03-07', '70');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('8', 'U_8', '2019-03-08', '80');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('9', 'U_9', '2019-03-09', '90');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('10', 'U_10', '2019-03-10', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('11', 'U_11', '2019-03-11', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('12', 'U_12', '2019-03-12', '120');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('13', 'U_13', '2019-03-13', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('14', 'U_14', '2019-03-14', '140');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'U_1', '2019-03-01', 10);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'U_2', '2019-03-02', 20);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'U_3', '2019-03-03', 30);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (4, 'U_4', '2019-03-04', 40);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (5, 'U_5', '2019-03-05', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (6, 'U_6', '2019-03-06', 60);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (7, 'U_7', '2019-03-07', 70);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (8, 'U_8', '2019-03-08', 80);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (9, 'U_9', '2019-03-09', 90);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (10, 'U_10', '2019-03-10', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (11, 'U_11', '2019-03-11', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (12, 'U_12', '2019-03-12', 120);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (13, 'U_13', '2019-03-13', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (14, 'U_14', '2019-03-14', 140);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '156');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '68');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-01', '287');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '101');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '59');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '193');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '51');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-03', '42');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '104');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '101');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-05', '230');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '104');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '80');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '99');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '257');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-07', '54');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '205');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '230');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '159');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '111');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '111');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '92');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-13', '23');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-13', '214');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 156);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 68);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-01', 287);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 101);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 59);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 193);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 51);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-03', 42);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 104);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 101);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-05', 230);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 104);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 80);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 99);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 257);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-07', 54);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 205);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 230);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 159);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 111);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 111);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 92);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-13', 23);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-13', 214);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '166');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '70');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '291');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '48');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-02', '196');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '91');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '177');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '57');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '67');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '273');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '270');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-05', '98');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '183');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '91');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '132');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '300');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '129');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '114');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '24');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '43');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '91');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '300');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '201');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-11', '269');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 166);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 70);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 291);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 48);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-02', 196);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 91);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 177);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 57);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 67);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 273);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 270);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-05', 98);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 183);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 91);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 132);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 300);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 129);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 114);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 24);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 43);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 91);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 300);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 201);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-11', 269);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '114');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '191');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '296');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-02', '73');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '288');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '229');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '300');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '119');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '133');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '206');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-06', '256');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '179');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '107');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '125');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '229');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '220');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 114);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 191);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 296);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-02', 73);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 288);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 229);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 300);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 119);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 133);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 206);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-06', 256);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 179);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 107);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 125);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 229);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 220);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '251');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '298');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '193');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '114');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-03', '187');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '116');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '287');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-04', '224');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '66');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '176');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '224');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-06', '21');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '119');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '87');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '182');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '256');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '55');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '124');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-09', '242');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '192');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '100');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-10', '216');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '179');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '79');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '281');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-13', '173');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-13', '237');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-14', '281');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-14', '24');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-14', '207');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-15', '141');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-15', '180');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-15', '152');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 251);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 298);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 193);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 114);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-03', 187);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 116);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 287);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-04', 224);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 66);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 176);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 224);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-06', 21);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 119);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 87);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 182);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 256);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 55);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 124);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-09', 242);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 192);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 100);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-10', 216);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 179);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 79);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 281);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-13', 173);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-13', 237);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-14', 281);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-14', 24);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-14', 207);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-15', 141);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-15', 180);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-15', 152);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '117');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '190');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '194');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '127');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '236');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '177');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-04', '243');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '258');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '255');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '33');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '157');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '63');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '79');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '261');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '186');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '256');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-10', '150');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '128');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '269');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-11', '210');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 117);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 190);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 194);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 127);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 236);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 177);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-04', 243);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 258);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 255);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 33);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 157);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 63);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 79);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 261);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 186);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 256);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-10', 150);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 128);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 269);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-11', 210);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '75');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '173');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '149');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '36');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '28');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '134');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '271');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '104');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 75);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 173);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 149);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 36);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 28);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 134);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 271);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 104);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '121');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '123');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '253');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '32');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-02', '113');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '153');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '39');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '147');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '39');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-04', '175');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '219');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '21');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '58');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '24');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '87');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '105');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '275');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '125');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '238');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '31');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '298');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-10', '83');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '224');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '263');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '37');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-12', '213');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-12', '250');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 121);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 123);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 253);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 32);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-02', 113);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 153);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 39);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 147);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 39);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-04', 175);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 219);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 21);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 58);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 24);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 87);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 105);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 275);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 125);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 238);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 31);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 298);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-10', 83);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 224);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 263);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 37);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-12', 213);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-12', 250);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '93');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '289');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-01', '135');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '103');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '248');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-02', '236');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '31');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '151');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '101');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '39');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-04', '212');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '136');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '131');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-05', '212');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '293');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '35');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '174');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '229');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '224');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '285');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '221');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '110');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '174');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '145');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '294');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-12', '293');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-13', '294');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-13', '92');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-14', '251');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-14', '24');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 93);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 289);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-01', 135);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 103);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 248);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-02', 236);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 31);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 151);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 101);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 39);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-04', 212);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 136);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 131);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-05', 212);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 293);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 35);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 174);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 229);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 224);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 285);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 221);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 110);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 174);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 145);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 294);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-12', 293);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-13', 294);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-13', 92);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-14', 251);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-14', 24);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '92');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '179');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-01', '149');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '292');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '83');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '241');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-03', '269');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '127');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '194');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '200');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-05', '113');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '251');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '252');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '132');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '252');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-07', '278');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '269');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '216');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '254');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '199');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '71');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '243');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-11', '67');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '224');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-12', '227');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-12', '31');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-13', '230');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-13', '147');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-13', '85');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-14', '275');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-14', '107');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-14', '168');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-15', '177');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-15', '146');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-16', '167');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-16', '198');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 92);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 179);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-01', 149);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 292);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 83);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 241);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-03', 269);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 127);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 194);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 200);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-05', 113);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 251);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 252);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 132);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 252);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-07', 278);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 269);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 216);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 254);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 199);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 71);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 243);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-11', 67);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 224);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-12', 227);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-12', 31);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-13', 230);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-13', 147);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-13', 85);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-14', 275);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-14', 107);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-14', 168);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-15', 177);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-15', 146);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-16', 167);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-16', 198);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '272');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '291');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '175');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '58');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '269');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '160');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '35');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-04', '208');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '59');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '142');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '50');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '159');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '23');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '220');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '43');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '188');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '192');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '152');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '99');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '214');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '86');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-10', '138');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '144');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '130');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-11', '253');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '134');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-12', '277');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-12', '133');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-13', '118');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-14', '219');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-14', '93');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 272);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 291);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 175);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 58);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 269);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 160);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 35);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-04', 208);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 59);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 142);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 50);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 159);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 23);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 220);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 43);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 188);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 192);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 152);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 99);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 214);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 86);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-10', 138);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 144);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 130);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-11', 253);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 134);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-12', 277);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-12', 133);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-13', 118);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-14', 219);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-14', 93);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '276');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '109');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-01', '234');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '252');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '141');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '275');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '158');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '114');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '208');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-04', '185');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '118');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '117');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '216');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '111');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '122');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '132');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-07', '294');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '30');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '226');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '81');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '83');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-09', '25');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '172');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '164');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-10', '59');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 276);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 109);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-01', 234);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 252);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 141);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 275);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 158);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 114);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 208);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-04', 185);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 118);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 117);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 216);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 111);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 122);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 132);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-07', 294);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 30);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 226);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 81);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 83);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-09', 25);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 172);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 164);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-10', 59);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '233');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '186');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '34');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '266');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '132');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '231');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '88');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '95');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '140');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '182');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '284');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-06', '138');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '145');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '162');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '65');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '55');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '155');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '72');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '284');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-11', '210');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-11', '186');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-12', '145');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-12', '192');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-12', '139');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-13', '193');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-13', '115');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-13', '71');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 233);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 186);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 34);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 266);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 132);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 231);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 88);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 95);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 140);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 182);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 284);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-06', 138);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 145);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 162);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 65);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 55);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 155);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 72);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 284);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-11', 210);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-11', 186);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-12', 145);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-12', 192);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-12', 139);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-13', 193);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-13', 115);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-13', 71);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '177');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '127');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '286');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '62');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-02', '155');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '248');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '259');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-03', '89');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '262');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '211');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '47');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '79');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '230');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-06', '87');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '153');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 177);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 127);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 286);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 62);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-02', 155);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 248);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 259);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-03', 89);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 262);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 211);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 47);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 79);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 230);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-06', 87);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 153);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '64');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '109');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-01', '243');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '96');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '269');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '152');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-03', '234');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-03', '106');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '117');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '45');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '235');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-05', '251');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-05', '165');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '276');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '73');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '133');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '262');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '260');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '103');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '147');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '269');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '225');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 64);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 109);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-01', 243);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 96);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 269);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 152);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-03', 234);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-03', 106);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 117);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 45);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 235);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-05', 251);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-05', 165);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 276);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 73);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 133);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 262);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 260);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 103);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 147);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 269);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 225);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '179');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '297');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '117');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '143');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '153');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '242');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '200');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-06', '138');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '101');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '65');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-08', '168');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-08', '219');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-08', '207');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-09', '234');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-09', '101');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-10', '125');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-10', '210');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 179);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 297);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 117);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 143);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 153);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 242);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 200);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-06', 138);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 101);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 65);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-08', 168);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-08', 219);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-08', 207);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-09', 234);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-09', 101);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-10', 125);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-10', 210);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-01', '151');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-01', '67');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-02', '80');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-02', '83');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-03', '54');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-04', '120');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-04', '279');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-05', '208');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-06', '220');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('1', 'Cust_1', '2020-05-07', '114');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('2', 'Cust_2', '2020-05-07', '174');

INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES ('3', 'Cust_3', '2020-05-07', '217');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-01', 151);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-01', 67);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-02', 80);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-02', 83);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-03', 54);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-04', 120);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-04', 279);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-05', 208);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-06', 220);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (1, 'Cust_1', '2020-05-07', 114);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (2, 'Cust_2', '2020-05-07', 174);

INSERT INTO [Customer] ([customer_id], [name], [visited_on], [amount]) VALUES (3, 'Cust_3', '2020-05-07', 217);
```
