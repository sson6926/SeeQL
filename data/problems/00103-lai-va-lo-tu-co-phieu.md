---
title: "Lãi và lỗ từ cổ phiếu"
slug: "lai-va-lo-tu-co-phieu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Stocks`

| Column Name | Type |
| :--- | :--- |
| stock_name | varchar |
| operation | enum |
| operation_day | int |
| price | int |

Tổ hợp `(stock_name, operation_day)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Cột `operation` là kiểu ENUM có các giá trị ('Sell', 'Buy').  
Mỗi dòng trong bảng này cho biết mã cổ phiếu `stock_name` đã thực hiện thao tác mua (`Buy`) hoặc bán (`Sell`) vào ngày `operation_day` với giá `price`.  
Đảm bảo rằng mỗi giao dịch 'Sell' của một cổ phiếu đều có một giao dịch 'Buy' tương ứng vào một ngày trước đó. Đồng thời, mỗi giao dịch 'Buy' của một cổ phiếu đều có một giao dịch 'Sell' tương ứng vào một ngày sau đó.

Viết giải pháp SQL để báo cáo **lãi/lỗ vốn** (`capital_gain_loss`) của từng mã cổ phiếu.

**Lãi/lỗ vốn** của một cổ phiếu là tổng số tiền lãi hoặc lỗ sau khi mua và bán cổ phiếu đó một hoặc nhiều lần (bằng tổng tiền thu được từ tất cả các lần bán trừ đi tổng tiền đã bỏ ra trong tất cả các lần mua).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Stocks`:

| stock_name | operation | operation_day | price |
| :--- | :--- | :--- | :--- |
| Leetcode | Buy | 1 | 1000 |
| Corona Masks | Buy | 2 | 10 |
| Leetcode | Sell | 5 | 9000 |
| Handbags | Buy | 17 | 30000 |
| Corona Masks | Sell | 3 | 1010 |
| Corona Masks | Buy | 4 | 1000 |
| Corona Masks | Sell | 5 | 500 |
| Corona Masks | Buy | 6 | 1000 |
| Handbags | Sell | 29 | 7000 |
| Corona Masks | Sell | 10 | 10000 |

#### Kết quả đầu ra (Output):

| stock_name | capital_gain_loss |
| :--- | :--- |
| Corona Masks | 9500 |
| Leetcode | 8000 |
| Handbags | -23000 |

#### Giải thích:

- Cổ phiếu Leetcode: Mua ngày 1 giá 1000, bán ngày 5 giá 9000 -> Lãi: 9000 - 1000 = 8000.
- Cổ phiếu Handbags: Mua ngày 17 giá 30000, bán ngày 29 giá 7000 -> Lỗ: 7000 - 30000 = -23000.
- Cổ phiếu Corona Masks:
  - Lần 1: Mua ngày 2 giá 10, bán ngày 3 giá 1010 -> Lãi: 1000.
  - Lần 2: Mua ngày 4 giá 1000, bán ngày 5 giá 500 -> Lỗ: -500.
  - Lần 3: Mua ngày 6 giá 1000, bán ngày 10 giá 10000 -> Lãi: 9000.
  - Tổng lãi: 1000 - 500 + 9000 = 9500.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    stock_name,
    SUM(CASE WHEN operation = 'Sell' THEN price ELSE -price END) AS capital_gain_loss
FROM Stocks
GROUP BY stock_name;
```

```sql:solution:mssql
SELECT
    [stock_name],
    SUM(CASE WHEN [operation] = 'Sell' THEN [price] ELSE -[price] END) AS capital_gain_loss
FROM [Stocks]
GROUP BY [stock_name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Stocks (
    stock_name VARCHAR(15),
    operation ENUM('Sell', 'Buy'),
    operation_day INT,
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Stocks')
CREATE TABLE [Stocks] (
    [stock_name] VARCHAR(15),
    [operation] VARCHAR(10),
    [operation_day] INT,
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Buy', '1', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '2', '10');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Sell', '5', '9000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Handbags', 'Buy', '17', '30000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '3', '1010');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '4', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '5', '500');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '6', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Handbags', 'Sell', '29', '7000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '10', '10000');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Buy', 1, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 2, 10);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Sell', 5, 9000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Handbags', 'Buy', 17, 30000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 3, 1010);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 4, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 5, 500);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 6, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Handbags', 'Sell', 29, 7000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 10, 10000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Buy', '1', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Buy', '1', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '2', '10');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '2', '10');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Sell', '5', '9000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Sell', '5', '9000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Handbags', 'Buy', '17', '30000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Handbags', 'Buy', '17', '30000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '3', '1010');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '3', '1010');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '4', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '4', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '5', '500');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '5', '500');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '6', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Buy', '6', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Handbags', 'Sell', '29', '7000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Handbags', 'Sell', '29', '7000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '10', '10000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Corona Masks', 'Sell', '10', '10000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Buy', 1, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Buy', 1, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 2, 10);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 2, 10);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Sell', 5, 9000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Sell', 5, 9000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Handbags', 'Buy', 17, 30000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Handbags', 'Buy', 17, 30000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 3, 1010);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 3, 1010);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 4, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 4, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 5, 500);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 5, 500);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 6, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Buy', 6, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Handbags', 'Sell', 29, 7000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Handbags', 'Sell', 29, 7000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 10, 10000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Corona Masks', 'Sell', 10, 10000);
```

```testcase:003-sample:sample:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Leetcode', 'Buy', '1', '1000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Leetcode', 'Buy', 1, 1000);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Apple', 'Buy', '1', '150');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Apple', 'Sell', '2', '150');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Apple', 'Buy', 1, 150);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Apple', 'Sell', 2, 150);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Tesla', 'Buy', '1', '1000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Tesla', 'Sell', '5', '400');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Tesla', 'Buy', 1, 1000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Tesla', 'Sell', 5, 400);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Google', 'Buy', '1', '2000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Google', 'Sell', '2', '2500');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Google', 'Buy', '3', '2400');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Google', 'Sell', '4', '3000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Amazon', 'Buy', '1', '3000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Amazon', 'Sell', '3', '3500');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Google', 'Buy', 1, 2000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Google', 'Sell', 2, 2500);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Google', 'Buy', 3, 2400);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Google', 'Sell', 4, 3000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Amazon', 'Buy', 1, 3000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Amazon', 'Sell', 3, 3500);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Berkshire', 'Buy', '1', '400000');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('Berkshire', 'Sell', '10', '520000');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Berkshire', 'Buy', 1, 400000);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('Berkshire', 'Sell', 10, 520000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('A', 'Buy', '1', '10');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('B', 'Buy', '2', '20');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('A', 'Sell', '3', '15');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('B', 'Sell', '4', '25');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('A', 'Buy', 1, 10);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('B', 'Buy', 2, 20);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('A', 'Sell', 3, 15);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('B', 'Sell', 4, 25);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '1', '465');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '2', '356');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '3', '456');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '4', '131');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '5', '260');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '6', '94');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '7', '77');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '8', '237');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '9', '32');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '10', '240');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '11', '364');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '12', '140');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '13', '103');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '14', '429');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '15', '450');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '16', '434');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '17', '126');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '18', '596');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '19', '54');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '20', '387');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '21', '113');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '22', '233');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 1, 465);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 2, 356);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 3, 456);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 4, 131);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 5, 260);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 6, 94);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 7, 77);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 8, 237);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 9, 32);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 10, 240);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 11, 364);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 12, 140);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 13, 103);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 14, 429);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 15, 450);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 16, 434);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 17, 126);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 18, 596);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 19, 54);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 20, 387);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 21, 113);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 22, 233);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '1', '280');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '2', '207');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '3', '372');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '4', '546');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '5', '161');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '6', '52');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '7', '256');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '8', '159');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '9', '225');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '10', '535');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '11', '139');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '12', '112');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '13', '480');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '14', '366');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '15', '59');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '16', '102');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '17', '166');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '18', '506');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '19', '351');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '20', '137');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '21', '372');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '22', '402');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '23', '20');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '24', '573');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '25', '254');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '26', '413');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '27', '205');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '28', '464');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 1, 280);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 2, 207);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 3, 372);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 4, 546);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 5, 161);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 6, 52);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 7, 256);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 8, 159);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 9, 225);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 10, 535);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 11, 139);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 12, 112);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 13, 480);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 14, 366);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 15, 59);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 16, 102);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 17, 166);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 18, 506);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 19, 351);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 20, 137);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 21, 372);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 22, 402);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 23, 20);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 24, 573);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 25, 254);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 26, 413);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 27, 205);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 28, 464);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '1', '176');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '2', '312');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Buy', '3', '288');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Sell', '4', '255');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '5', '328');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '6', '234');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '7', '127');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '8', '405');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '9', '306');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '10', '96');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '11', '340');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '12', '399');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 1, 176);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 2, 312);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Buy', 3, 288);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Sell', 4, 255);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 5, 328);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 6, 234);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 7, 127);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 8, 405);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 9, 306);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 10, 96);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 11, 340);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 12, 399);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '1', '55');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '2', '577');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '3', '84');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '4', '46');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '5', '177');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '6', '291');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '7', '284');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '8', '107');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '9', '243');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '10', '326');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 1, 55);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 2, 577);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 3, 84);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 4, 46);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 5, 177);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 6, 291);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 7, 284);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 8, 107);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 9, 243);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 10, 326);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Buy', '1', '368');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Sell', '2', '508');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '3', '78');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '4', '350');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '5', '341');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '6', '78');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '7', '442');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '8', '38');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '9', '330');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '10', '176');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '11', '220');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '12', '449');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '13', '432');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '14', '306');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '15', '404');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '16', '303');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '17', '222');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '18', '268');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '19', '146');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '20', '543');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '21', '27');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '22', '419');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '23', '178');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '24', '440');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '25', '82');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '26', '149');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '27', '244');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '28', '464');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '29', '468');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '30', '589');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Buy', 1, 368);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Sell', 2, 508);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 3, 78);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 4, 350);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 5, 341);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 6, 78);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 7, 442);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 8, 38);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 9, 330);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 10, 176);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 11, 220);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 12, 449);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 13, 432);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 14, 306);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 15, 404);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 16, 303);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 17, 222);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 18, 268);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 19, 146);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 20, 543);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 21, 27);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 22, 419);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 23, 178);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 24, 440);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 25, 82);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 26, 149);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 27, 244);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 28, 464);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 29, 468);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 30, 589);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '1', '435');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '2', '351');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '3', '133');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '4', '482');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '5', '372');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '6', '395');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 1, 435);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 2, 351);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 3, 133);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 4, 482);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 5, 372);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 6, 395);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '1', '324');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '2', '63');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '3', '488');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '4', '158');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '5', '281');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '6', '369');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 1, 324);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 2, 63);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 3, 488);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 4, 158);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 5, 281);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 6, 369);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '1', '139');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '2', '454');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '3', '403');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '4', '102');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '5', '397');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '6', '399');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '7', '306');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '8', '498');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '9', '162');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '10', '208');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 1, 139);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 2, 454);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 3, 403);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 4, 102);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 5, 397);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 6, 399);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 7, 306);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 8, 498);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 9, 162);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 10, 208);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '1', '493');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '2', '349');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '3', '64');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '4', '374');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '5', '353');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '6', '536');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '7', '155');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '8', '96');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '9', '486');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '10', '491');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '11', '214');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '12', '63');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '13', '347');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '14', '295');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '15', '258');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '16', '33');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '17', '78');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '18', '191');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '19', '320');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '20', '255');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '21', '158');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '22', '375');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '23', '349');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '24', '394');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '25', '178');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '26', '212');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 1, 493);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 2, 349);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 3, 64);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 4, 374);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 5, 353);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 6, 536);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 7, 155);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 8, 96);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 9, 486);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 10, 491);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 11, 214);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 12, 63);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 13, 347);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 14, 295);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 15, 258);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 16, 33);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 17, 78);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 18, 191);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 19, 320);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 20, 255);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 21, 158);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 22, 375);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 23, 349);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 24, 394);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 25, 178);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 26, 212);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '1', '400');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '2', '474');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '3', '433');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '4', '290');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '5', '85');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '6', '460');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '7', '460');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '8', '341');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '9', '376');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '10', '291');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '11', '60');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '12', '584');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 1, 400);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 2, 474);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 3, 433);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 4, 290);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 5, 85);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 6, 460);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 7, 460);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 8, 341);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 9, 376);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 10, 291);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 11, 60);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 12, 584);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '1', '181');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '2', '546');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '3', '174');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '4', '465');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '5', '368');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '6', '574');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '7', '338');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '8', '287');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Buy', '9', '369');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('META', 'Sell', '10', '155');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '11', '394');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '12', '174');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '13', '220');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '14', '25');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '15', '147');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '16', '369');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Buy', '17', '490');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMD', 'Sell', '18', '445');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '19', '146');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '20', '371');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '21', '378');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '22', '268');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 1, 181);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 2, 546);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 3, 174);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 4, 465);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 5, 368);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 6, 574);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 7, 338);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 8, 287);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Buy', 9, 369);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('META', 'Sell', 10, 155);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 11, 394);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 12, 174);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 13, 220);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 14, 25);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 15, 147);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 16, 369);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Buy', 17, 490);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMD', 'Sell', 18, 445);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 19, 146);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 20, 371);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 21, 378);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 22, 268);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '1', '194');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '2', '300');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '3', '20');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '4', '350');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '5', '64');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '6', '387');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '7', '381');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '8', '17');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '9', '429');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '10', '286');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 1, 194);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 2, 300);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 3, 20);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 4, 350);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 5, 64);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 6, 387);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 7, 381);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 8, 17);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 9, 429);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 10, 286);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Buy', '1', '499');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Sell', '2', '227');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Buy', '3', '119');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Sell', '4', '309');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Buy', '5', '308');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Sell', '6', '232');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Buy', '7', '398');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('MSFT', 'Sell', '8', '484');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '9', '478');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '10', '96');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '11', '407');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '12', '183');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Buy', '13', '163');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AMZN', 'Sell', '14', '456');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '15', '182');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '16', '560');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '17', '104');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '18', '466');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '19', '318');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '20', '280');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '21', '395');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '22', '184');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '23', '374');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '24', '294');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Buy', 1, 499);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Sell', 2, 227);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Buy', 3, 119);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Sell', 4, 309);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Buy', 5, 308);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Sell', 6, 232);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Buy', 7, 398);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('MSFT', 'Sell', 8, 484);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 9, 478);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 10, 96);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 11, 407);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 12, 183);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Buy', 13, 163);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AMZN', 'Sell', 14, 456);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 15, 182);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 16, 560);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 17, 104);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 18, 466);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 19, 318);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 20, 280);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 21, 395);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 22, 184);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 23, 374);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 24, 294);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '1', '302');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '2', '566');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '3', '173');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '4', '100');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '5', '121');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '6', '59');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Buy', '7', '370');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('INTC', 'Sell', '8', '134');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '9', '173');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '10', '558');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '11', '214');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '12', '156');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '13', '377');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '14', '356');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 1, 302);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 2, 566);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 3, 173);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 4, 100);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 5, 121);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 6, 59);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Buy', 7, 370);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('INTC', 'Sell', 8, 134);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 9, 173);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 10, 558);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 11, 214);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 12, 156);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 13, 377);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 14, 356);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '1', '131');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '2', '92');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Buy', '3', '382');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('TSLA', 'Sell', '4', '407');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '5', '449');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '6', '256');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Buy', '7', '63');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NFLX', 'Sell', '8', '110');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '9', '197');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '10', '492');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '11', '317');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '12', '151');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '13', '328');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '14', '36');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Buy', '15', '448');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('AAPL', 'Sell', '16', '405');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 1, 131);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 2, 92);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Buy', 3, 382);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('TSLA', 'Sell', 4, 407);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 5, 449);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 6, 256);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Buy', 7, 63);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NFLX', 'Sell', 8, 110);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 9, 197);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 10, 492);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 11, 317);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 12, 151);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 13, 328);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 14, 36);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Buy', 15, 448);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('AAPL', 'Sell', 16, 405);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '1', '231');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '2', '387');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '3', '74');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '4', '509');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '5', '216');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '6', '196');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Buy', '7', '420');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('NVDA', 'Sell', '8', '462');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '9', '130');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '10', '14');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '11', '164');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '12', '159');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Buy', '13', '364');

INSERT INTO Stocks (stock_name, operation, operation_day, price) VALUES ('GOOG', 'Sell', '14', '125');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 1, 231);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 2, 387);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 3, 74);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 4, 509);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 5, 216);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 6, 196);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Buy', 7, 420);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('NVDA', 'Sell', 8, 462);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 9, 130);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 10, 14);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 11, 164);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 12, 159);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Buy', 13, 364);

INSERT INTO [Stocks] ([stock_name], [operation], [operation_day], [price]) VALUES ('GOOG', 'Sell', 14, 125);
```
