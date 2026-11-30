---
title: "Số lượng giao dịch mỗi lượt truy cập"
slug: "so-luong-giao-dich-moi-luot-truy-cap"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "CTE", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Visits`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| visit_date | date |

Tổ hợp `(user_id, visit_date)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết người dùng `user_id` đã ghé thăm ngân hàng vào ngày `visit_date`.

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| transaction_date | date |
| amount | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng ghi nhận người dùng `user_id` đã thực hiện giao dịch với số tiền `amount` vào ngày `transaction_date`.  
Đảm bảo rằng khách hàng chỉ thực hiện giao dịch vào các ngày mà họ có ghé thăm ngân hàng (tức bảng `Visits` luôn chứa cặp `(user_id, transaction_date)`).

Một ngân hàng muốn thống kê biểu đồ phân bố số lượng giao dịch mà khách hàng thực hiện trong mỗi lượt ghé thăm ngân hàng.

Bảng kết quả gồm 2 cột:
- `transactions_count`: Số lượng giao dịch thực hiện trong một lượt ghé thăm.
- `visits_count`: Số lượng lượt ghé thăm ngân hàng có đúng `transactions_count` giao dịch tương ứng.

Cột `transactions_count` phải nhận đầy đủ tất cả các giá trị số nguyên liên tục từ `0` đến giá trị lớn nhất `max(transactions_count)` mà một lượt ghé thăm bất kỳ đạt được.

Trả về bảng kết quả được sắp xếp theo `transactions_count` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Visits`:

| user_id | visit_date |
| :--- | :--- |
| 1 | 2020-01-01 |
| 2 | 2020-01-02 |
| 12 | 2020-01-01 |
| 19 | 2020-01-03 |
| 1 | 2020-01-02 |
| 2 | 2020-01-03 |
| 1 | 2020-01-04 |
| 7 | 2020-01-11 |
| 9 | 2020-01-25 |
| 8 | 2020-01-28 |

Bảng `Transactions`:

| user_id | transaction_date | amount |
| :--- | :--- | :--- |
| 1 | 2020-01-02 | 120 |
| 2 | 2020-01-03 | 22 |
| 7 | 2020-01-11 | 232 |
| 1 | 2020-01-04 | 7 |
| 9 | 2020-01-25 | 33 |
| 9 | 2020-01-25 | 66 |
| 8 | 2020-01-28 | 1 |
| 9 | 2020-01-25 | 99 |

#### Kết quả đầu ra (Output):

| transactions_count | visits_count |
| :--- | :--- |
| 0 | 4 |
| 1 | 5 |
| 2 | 0 |
| 3 | 1 |

#### Giải thích:

- `transactions_count = 0`: Có 4 lượt ghé thăm không thực hiện giao dịch nào: (1, '2020-01-01'), (2, '2020-01-02'), (12, '2020-01-01'), (19, '2020-01-03') -> `visits_count = 4`.
- `transactions_count = 1`: Có 5 lượt ghé thăm thực hiện đúng 1 giao dịch: (2, '2020-01-03'), (7, '2020-01-11'), (8, '2020-01-28'), (1, '2020-01-02'), (1, '2020-01-04') -> `visits_count = 5`.
- `transactions_count = 2`: Không có lượt ghé thăm nào thực hiện đúng 2 giao dịch -> `visits_count = 0`.
- `transactions_count = 3`: Có 1 lượt ghé thăm của người dùng 9 vào ngày 2020-01-25 thực hiện 3 giao dịch -> `visits_count = 1`.
- Giá trị giao dịch lớn nhất là 3, nên dãy kết thúc ở `transactions_count = 3`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE
    T AS (
        SELECT v.user_id, v.visit_date, COUNT(t.amount) AS cnt
        FROM Visits v
        LEFT JOIN Transactions t ON v.user_id = t.user_id AND v.visit_date = t.transaction_date
        GROUP BY v.user_id, v.visit_date
    ),
    S AS (
        SELECT 0 AS n
        UNION ALL
        SELECT n + 1
        FROM S
        WHERE n < COALESCE((SELECT MAX(cnt) FROM T), 0)
    )
SELECT s.n AS transactions_count, COUNT(t.user_id) AS visits_count
FROM S s
LEFT JOIN T t ON s.n = t.cnt
GROUP BY s.n
ORDER BY s.n ASC;
```

```sql:solution:mssql
WITH
    T AS (
        SELECT v.[user_id], v.[visit_date], COUNT(t.[amount]) AS cnt
        FROM [Visits] v
        LEFT JOIN [Transactions] t ON v.[user_id] = t.[user_id] AND v.[visit_date] = t.[transaction_date]
        GROUP BY v.[user_id], v.[visit_date]
    ),
    S AS (
        SELECT 0 AS n
        UNION ALL
        SELECT n + 1
        FROM S
        WHERE n < COALESCE((SELECT MAX(cnt) FROM T), 0)
    )
SELECT s.n AS transactions_count, COUNT(t.[user_id]) AS visits_count
FROM S s
LEFT JOIN T t ON s.n = t.cnt
GROUP BY s.n
ORDER BY s.n ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Visits (
    user_id INT,
    visit_date DATE
);

CREATE TABLE IF NOT EXISTS Transactions (
    user_id INT,
    transaction_date DATE,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Visits')
CREATE TABLE [Visits] (
    [user_id] INT,
    [visit_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [user_id] INT,
    [transaction_date] DATE,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-02');

INSERT INTO Visits (user_id, visit_date) VALUES ('12', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('19', '2020-01-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-02');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-01-11');

INSERT INTO Visits (user_id, visit_date) VALUES ('9', '2020-01-25');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-01-28');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-02', '120');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-01-03', '22');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-01-11', '232');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-04', '7');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '33');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '66');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-01-28', '1');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '99');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-02');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (12, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (19, '2020-01-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-02');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-01-11');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (9, '2020-01-25');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-01-28');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-02', 120);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-01-03', 22);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-01-11', 232);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-04', 7);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 33);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 66);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-01-28', 1);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 99);
```

```testcase:002-sample:sample:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-02');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-02');

INSERT INTO Visits (user_id, visit_date) VALUES ('12', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('12', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('19', '2020-01-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('19', '2020-01-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-02');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-02');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-01-11');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-01-11');

INSERT INTO Visits (user_id, visit_date) VALUES ('9', '2020-01-25');

INSERT INTO Visits (user_id, visit_date) VALUES ('9', '2020-01-25');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-01-28');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-01-28');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-02', '120');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-02', '120');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-01-03', '22');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-01-03', '22');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-01-11', '232');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-01-11', '232');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-04', '7');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-04', '7');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '33');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '33');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '66');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '66');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-01-28', '1');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-01-28', '1');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '99');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('9', '2020-01-25', '99');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-02');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-02');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (12, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (12, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (19, '2020-01-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (19, '2020-01-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-02');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-02');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-01-11');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-01-11');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (9, '2020-01-25');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (9, '2020-01-25');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-01-28');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-01-28');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-02', 120);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-02', 120);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-01-03', 22);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-01-03', 22);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-01-11', 232);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-01-11', 232);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-04', 7);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-04', 7);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 33);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 33);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 66);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 66);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-01-28', 1);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-01-28', 1);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 99);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (9, '2020-01-25', 99);
```

```testcase:003-sample:sample:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-01', '50');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-01', 50);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-01', '10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-01', '20');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-01', 10);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-01', 20);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-01-01', '100');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-01-01', 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-01-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-01-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-01-01', '10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-01-01', '10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-01-01', '20');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-01-01', '30');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-01-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-01-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-01-01', 10);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-01-01', 10);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-01-01', 20);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-01-01', 30);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '327');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '101');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '317');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '213');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-13');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-13', '270');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-10', '66');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-10', '386');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-08');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-12', '166');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-12', '17');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-11');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-03');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-03', '281');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-03', '312');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-07');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-06');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-06', '111');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-06', '230');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-06', '322');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-06', '471');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-06');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-06', '469');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-11');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 327);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 101);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 317);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 213);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-13');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-13', 270);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-10', 66);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-10', 386);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-08');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-12', 166);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-12', 17);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-11');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-03');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-03', 281);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-03', 312);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-07');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-06');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-06', 111);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-06', 230);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-06', 322);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-06', 471);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-06');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-06', 469);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-11');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-12', '368');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-12', '340');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '234');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-11');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-11', '67');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-14', '245');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-12', 368);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-12', 340);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 234);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-11');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-11', 67);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-14', 245);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-05', '238');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-05', '331');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-03');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-03', '20');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-03', '200');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-05', '454');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-05', '404');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-15');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-15', '217');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-15', '124');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-15', '136');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-15', '284');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-02');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-05', 238);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-05', 331);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-03');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-03', 20);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-03', 200);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-05', 454);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-05', 404);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-15');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-15', 217);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-15', 124);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-15', 136);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-15', 284);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-02');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-07');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-09');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-09', '322');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-09', '143');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-15');

INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-15');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-15', '320');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-15', '411');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-12', '433');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-01', '263');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-01', '401');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-01', '206');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-12', '153');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-12', '106');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-08');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-03');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-03', '283');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-03', '430');

INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-07');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-07', '476');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-07', '260');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-07', '407');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-07', '297');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-07');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-09');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-09', 322);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-09', 143);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-15');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-15');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-15', 320);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-15', 411);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-12', 433);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-01', 263);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-01', 401);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-01', 206);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-12', 153);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-12', 106);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-08');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-03');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-03', 283);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-03', 430);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-07');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-07', 476);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-07', 260);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-07', 407);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-07', 297);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-11');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-11', '310');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-11', '37');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-11', '367');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-11', '182');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-06');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-06', '51');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-07');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-07', '58');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-09');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-09');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-11');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-11', 310);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-11', 37);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-11', 367);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-11', 182);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-06');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-06', 51);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-07');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-07', 58);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-09');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-09');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-07');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-13');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-08');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '269');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '13');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-01', '495');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-07');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-13');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-08');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 269);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 13);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-01', 495);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-14');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-05', '211');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-05', '214');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-15');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-15', '304');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-15', '109');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-08');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-12');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-02', '423');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-02', '376');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-07');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-12');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-07');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-13');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-13', '474');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-11');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-14');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-05', 211);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-05', 214);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-15');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-15', 304);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-15', 109);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-08');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-12');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-02', 423);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-02', 376);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-07');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-12');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-07');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-13');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-13', 474);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-11');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-14', '35');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-14', '182');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-14', '393');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-14', '188');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-11');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-10', '458');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-02', '118');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-02', '324');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-05', '398');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-05', '108');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-05', '234');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-14', '114');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-14', '109');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-11');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-09');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-14', 35);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-14', 182);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-14', 393);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-14', 188);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-11');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-10', 458);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-02', 118);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-02', 324);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-05', 398);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-05', 108);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-05', 234);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-14', 114);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-14', 109);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-11');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-09');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-03');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-03', '45');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-15');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-02', '431');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-09');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-09', '408');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-09', '146');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-09', '301');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-09');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-14', '423');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-14');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-05', '383');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-05', '155');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-05', '174');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-11');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-11', '370');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-11', '369');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-11', '137');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-03');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-03', 45);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-15');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-02', 431);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-09');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-09', 408);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-09', 146);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-09', 301);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-09');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-14', 423);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-14');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-05', 383);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-05', 155);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-05', 174);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-11');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-11', 370);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-11', 369);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-11', 137);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-03');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-14', '67');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-14', '121');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-14', '294');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-14', '102');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-13');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-13', '154');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '31');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '420');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '336');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-10');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-03');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-14', 67);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-14', 121);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-14', 294);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-14', 102);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-13');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-13', 154);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 31);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 420);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 336);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-10');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-07');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-07', '427');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-07', '369');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-05');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-05');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-10', '199');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-01');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '140');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '216');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '169');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-01', '399');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-05', '254');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-06');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-06', '308');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-05');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-07');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-07', 427);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-07', 369);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-05');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-05');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-10', 199);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-01');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 140);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 216);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 169);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-01', 399);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-05', 254);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-06');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-06', 308);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-05');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-05', '162');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-08');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-08', '248');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-08', '22');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-08');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-04');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-04', '470');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-08');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-03');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-03', '82');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-09');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-09', '463');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-09', '46');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-14', '50');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-14', '171');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-14', '118');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-14', '51');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-05', 162);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-08');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-08', 248);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-08', 22);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-08');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-04');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-04', 470);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-08');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-03');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-03', 82);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-09');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-09', 463);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-09', 46);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-14', 50);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-14', 171);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-14', 118);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-14', 51);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-07');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-07', '144');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-07', '452');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-07', '116');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-07', '418');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-08');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-08', '237');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-08', '137');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-02', '130');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-11');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-11', '144');

INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-13');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-14');

INSERT INTO Visits (user_id, visit_date) VALUES ('8', '2020-02-05');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('8', '2020-02-05', '156');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-10', '310');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-10', '303');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-07');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-07', 144);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-07', 452);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-07', 116);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-07', 418);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-08');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-08', 237);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-08', 137);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-02', 130);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-11');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-11', 144);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-13');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-14');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (8, '2020-02-05');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (8, '2020-02-05', 156);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-10', 310);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-10', 303);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('1', '2020-02-15');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-15', '93');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('1', '2020-02-15', '35');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-10', '312');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-12', '492');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-12', '251');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-12', '313');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-12', '385');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-12', '441');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-07');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-08');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-08', '129');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-08', '66');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-08', '466');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-02', '437');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('5', '2020-02-02', '352');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-09');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-14');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-14', '340');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-02');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-02', '444');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-02', '378');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-02', '152');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('4', '2020-02-02', '472');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (1, '2020-02-15');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-15', 93);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (1, '2020-02-15', 35);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-10', 312);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-12', 492);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-12', 251);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-12', 313);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-12', 385);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-12', 441);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-07');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-08');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-08', 129);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-08', 66);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-08', 466);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-02', 437);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (5, '2020-02-02', 352);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-09');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-14');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-14', 340);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-02');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-02', 444);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-02', 378);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-02', 152);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (4, '2020-02-02', 472);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-12', '82');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-06');

INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-13');

INSERT INTO Visits (user_id, visit_date) VALUES ('4', '2020-02-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-12', 82);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-06');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-13');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (4, '2020-02-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-01');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-12');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-12', '125');

INSERT INTO Visits (user_id, visit_date) VALUES ('3', '2020-02-03');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-03', '471');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('3', '2020-02-03', '309');

INSERT INTO Visits (user_id, visit_date) VALUES ('5', '2020-02-12');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-04');

INSERT INTO Visits (user_id, visit_date) VALUES ('6', '2020-02-08');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-08', '236');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-08', '441');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-08', '177');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('6', '2020-02-08', '149');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-06');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-06', '430');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-06', '117');

INSERT INTO Visits (user_id, visit_date) VALUES ('7', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-10', '143');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('7', '2020-02-10', '461');

INSERT INTO Visits (user_id, visit_date) VALUES ('2', '2020-02-10');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-10', '408');

INSERT INTO Transactions (user_id, transaction_date, amount) VALUES ('2', '2020-02-10', '477');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-01');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-12');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-12', 125);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (3, '2020-02-03');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-03', 471);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (3, '2020-02-03', 309);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (5, '2020-02-12');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-04');

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (6, '2020-02-08');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-08', 236);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-08', 441);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-08', 177);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (6, '2020-02-08', 149);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-06');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-06', 430);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-06', 117);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (7, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-10', 143);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (7, '2020-02-10', 461);

INSERT INTO [Visits] ([user_id], [visit_date]) VALUES (2, '2020-02-10');

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-10', 408);

INSERT INTO [Transactions] ([user_id], [transaction_date], [amount]) VALUES (2, '2020-02-10', 477);
```
