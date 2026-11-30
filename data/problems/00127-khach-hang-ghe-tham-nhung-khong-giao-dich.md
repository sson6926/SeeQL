---
title: "Khách hàng ghé thăm nhưng không giao dịch"
slug: "khach-hang-ghe-tham-nhung-khong-giao-dich"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Visits`

| Column Name | Type |
| :--- | :--- |
| visit_id | int |
| customer_id | int |

`visit_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về những khách hàng đã ghé thăm một trung tâm thương mại.

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| visit_id | int |
| amount | int |

`transaction_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các giao dịch được thực hiện trong suốt các lượt ghé thăm (`visit_id`).

Viết giải pháp SQL để tìm ID của những khách hàng đã ghé thăm mà **không thực hiện bất kỳ giao dịch nào**, cùng với số lần (`count_no_trans`) họ thực hiện các lượt ghé thăm như vậy.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Visits`:

| visit_id | customer_id |
| :--- | :--- |
| 1 | 23 |
| 2 | 9 |
| 4 | 30 |
| 5 | 54 |
| 6 | 96 |
| 7 | 54 |
| 8 | 54 |

Bảng `Transactions`:

| transaction_id | visit_id | amount |
| :--- | :--- | :--- |
| 2 | 5 | 310 |
| 3 | 5 | 300 |
| 9 | 5 | 200 |
| 12 | 1 | 910 |
| 13 | 2 | 970 |

#### Kết quả đầu ra (Output):

| customer_id | count_no_trans |
| :--- | :--- |
| 30 | 1 |
| 54 | 2 |
| 96 | 1 |

#### Giải thích:

- Khách hàng 23 ghé thăm trung tâm (visit 1) và thực hiện 1 giao dịch.
- Khách hàng 9 ghé thăm trung tâm (visit 2) và thực hiện 1 giao dịch.
- Khách hàng 30 ghé thăm trung tâm (visit 4) và không thực hiện giao dịch nào (1 lần).
- Khách hàng 54 ghé thăm trung tâm 3 lần (visit 5, 7, 8). Trong lần 5 họ thực hiện 3 giao dịch, nhưng 2 lần còn lại (visit 7 và 8) họ không thực hiện giao dịch nào (2 lần).
- Khách hàng 96 ghé thăm trung tâm (visit 6) và không thực hiện giao dịch nào (1 lần).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    v.customer_id,
    COUNT(v.visit_id) AS count_no_trans
FROM Visits v
LEFT JOIN Transactions t ON v.visit_id = t.visit_id
WHERE t.transaction_id IS NULL
GROUP BY v.customer_id;
```

```sql:solution:mssql
SELECT
    v.[customer_id],
    COUNT(v.[visit_id]) AS count_no_trans
FROM [Visits] v
LEFT JOIN [Transactions] t ON v.[visit_id] = t.[visit_id]
WHERE t.[transaction_id] IS NULL
GROUP BY v.[customer_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Visits (
    visit_id INT,
    customer_id INT
);

CREATE TABLE IF NOT EXISTS Transactions (
    transaction_id INT,
    visit_id INT,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Visits')
CREATE TABLE [Visits] (
    [visit_id] INT,
    [customer_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [transaction_id] INT,
    [visit_id] INT,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Visits (visit_id, customer_id) values ('1', '23');

insert into Visits (visit_id, customer_id) values ('2', '9');

insert into Visits (visit_id, customer_id) values ('4', '30');

insert into Visits (visit_id, customer_id) values ('5', '54');

insert into Visits (visit_id, customer_id) values ('6', '96');

insert into Visits (visit_id, customer_id) values ('7', '54');

insert into Visits (visit_id, customer_id) values ('8', '54');

insert into Transactions (transaction_id, visit_id, amount) values ('2', '5', '310');

insert into Transactions (transaction_id, visit_id, amount) values ('3', '5', '300');

insert into Transactions (transaction_id, visit_id, amount) values ('9', '5', '200');

insert into Transactions (transaction_id, visit_id, amount) values ('12', '1', '910');

insert into Transactions (transaction_id, visit_id, amount) values ('13', '2', '970');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('1', '23');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('2', '9');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('4', '30');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('5', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('6', '96');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('7', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('8', '54');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('2', '5', '310');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('3', '5', '300');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('9', '5', '200');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('12', '1', '910');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('13', '2', '970');
```

```testcase:002-sample:sample:mysql
insert into Visits (visit_id, customer_id) values ('1', '23');

insert into Visits (visit_id, customer_id) values ('1', '23');

insert into Visits (visit_id, customer_id) values ('2', '9');

insert into Visits (visit_id, customer_id) values ('2', '9');

insert into Visits (visit_id, customer_id) values ('4', '30');

insert into Visits (visit_id, customer_id) values ('4', '30');

insert into Visits (visit_id, customer_id) values ('5', '54');

insert into Visits (visit_id, customer_id) values ('5', '54');

insert into Visits (visit_id, customer_id) values ('6', '96');

insert into Visits (visit_id, customer_id) values ('6', '96');

insert into Visits (visit_id, customer_id) values ('7', '54');

insert into Visits (visit_id, customer_id) values ('7', '54');

insert into Visits (visit_id, customer_id) values ('8', '54');

insert into Visits (visit_id, customer_id) values ('8', '54');

insert into Transactions (transaction_id, visit_id, amount) values ('2', '5', '310');

insert into Transactions (transaction_id, visit_id, amount) values ('2', '5', '310');

insert into Transactions (transaction_id, visit_id, amount) values ('3', '5', '300');

insert into Transactions (transaction_id, visit_id, amount) values ('3', '5', '300');

insert into Transactions (transaction_id, visit_id, amount) values ('9', '5', '200');

insert into Transactions (transaction_id, visit_id, amount) values ('9', '5', '200');

insert into Transactions (transaction_id, visit_id, amount) values ('12', '1', '910');

insert into Transactions (transaction_id, visit_id, amount) values ('12', '1', '910');

insert into Transactions (transaction_id, visit_id, amount) values ('13', '2', '970');

insert into Transactions (transaction_id, visit_id, amount) values ('13', '2', '970');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('1', '23');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('1', '23');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('2', '9');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('2', '9');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('4', '30');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('4', '30');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('5', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('5', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('6', '96');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('6', '96');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('7', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('7', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('8', '54');

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('8', '54');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('2', '5', '310');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('2', '5', '310');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('3', '5', '300');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('3', '5', '300');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('9', '5', '200');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('9', '5', '200');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('12', '1', '910');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('12', '1', '910');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('13', '2', '970');

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES ('13', '2', '970');
```

```testcase:003-sample:sample:mysql
insert into Visits (visit_id, customer_id) values ('1', '23');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES ('1', '23');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 10);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 10);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (1, 1, 100);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 10);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (1, 1, 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 10), (2, 10);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 10), (2, 10);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 10), (2, 20);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (1, 1, 50);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 10), (2, 20);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (1, 1, 50);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 10), (2, 10), (3, 10);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (1, 1, 10);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 10), (2, 10), (3, 10);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (1, 1, 10);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);

INSERT INTO Visits (visit_id, customer_id) VALUES (6, 1);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (60, 6, 120);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (6, 1);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (60, 6, 120);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);

INSERT INTO Visits (visit_id, customer_id) VALUES (6, 1);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (60, 6, 120);

INSERT INTO Visits (visit_id, customer_id) VALUES (7, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (6, 1);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (60, 6, 120);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (7, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);

INSERT INTO Visits (visit_id, customer_id) VALUES (6, 1);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (60, 6, 120);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (6, 1);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (60, 6, 120);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);

INSERT INTO Visits (visit_id, customer_id) VALUES (6, 1);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (60, 6, 120);

INSERT INTO Visits (visit_id, customer_id) VALUES (7, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (6, 1);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (60, 6, 120);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (7, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);

INSERT INTO Visits (visit_id, customer_id) VALUES (6, 1);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (60, 6, 120);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (6, 1);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (60, 6, 120);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);

INSERT INTO Visits (visit_id, customer_id) VALUES (4, 2);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (40, 4, 80);

INSERT INTO Visits (visit_id, customer_id) VALUES (5, 3);

INSERT INTO Visits (visit_id, customer_id) VALUES (6, 1);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (60, 6, 120);

INSERT INTO Visits (visit_id, customer_id) VALUES (7, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (4, 2);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (40, 4, 80);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (5, 3);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (6, 1);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (60, 6, 120);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (7, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Visits (visit_id, customer_id) VALUES (1, 2);

INSERT INTO Visits (visit_id, customer_id) VALUES (2, 3);

INSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (20, 2, 40);

INSERT INTO Visits (visit_id, customer_id) VALUES (3, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (1, 2);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (2, 3);

INSERT INTO [Transactions] ([transaction_id], [visit_id], [amount]) VALUES (20, 2, 40);

INSERT INTO [Visits] ([visit_id], [customer_id]) VALUES (3, 1);
```

