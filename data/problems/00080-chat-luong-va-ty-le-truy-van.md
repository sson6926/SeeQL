---
title: "Chất lượng và tỷ lệ truy vấn"
slug: "chat-luong-va-ty-le-truy-van"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Queries`

| Column Name | Type |
| :--- | :--- |
| query_name | varchar |
| result | varchar |
| position | int |
| rating | int |

Bảng này có thể chứa các dòng trùng lặp.  
Bảng này chứa dữ liệu thu thập được từ một số truy vấn trên cơ sở dữ liệu.  
Cột `position` có giá trị từ `1` đến `500`.  
Cột `rating` có giá trị từ `1` đến `5`. Truy vấn có `rating` nhỏ hơn `3` được định nghĩa là **truy vấn kém (poor query)**.

Chúng tôi định nghĩa:
- **Chất lượng truy vấn (`quality`)**: Giá trị trung bình của tỷ lệ giữa đánh giá (`rating`) và vị trí hiển thị (`position`) của truy vấn.
- **Tỷ lệ truy vấn kém (`poor_query_percentage`)**: Tỷ lệ phần trăm các kết quả truy vấn có `rating` nhỏ hơn `3`.

Viết truy vấn SQL để tìm cho mỗi tên truy vấn (`query_name`): chất lượng truy vấn (`quality`) và tỷ lệ truy vấn kém (`poor_query_percentage`).

Cả hai chỉ số trên đều phải được làm tròn đến **2 chữ số thập phân**. Bỏ qua các hàng có `query_name` mang giá trị `null`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Queries`:

| query_name | result | position | rating |
| :--- | :--- | :--- | :--- |
| Dog | Golden Retriever | 1 | 5 |
| Dog | German Shepherd | 2 | 5 |
| Dog | Mule | 200 | 1 |
| Cat | Shirazi | 5 | 2 |
| Cat | Siamese | 3 | 3 |
| Cat | Sphynx | 7 | 4 |

#### Kết quả đầu ra (Output):

| query_name | quality | poor_query_percentage |
| :--- | :--- | :--- |
| Dog | 2.50 | 33.33 |
| Cat | 0.66 | 33.33 |

#### Giải thích:

- Truy vấn "Dog":
  - `quality` = `((5 / 1) + (5 / 2) + (1 / 200)) / 3 = (5 + 2.5 + 0.005) / 3 = 7.505 / 3 = 2.5016... ≈ 2.50`.
  - `poor_query_percentage`: Có 1 trên 3 kết quả có `rating < 3` (kết quả "Mule" có rating 1), tỷ lệ là `(1 / 3) * 100 = 33.33%`.
- Truy vấn "Cat":
  - `quality` = `((2 / 5) + (3 / 3) + (4 / 7)) / 3 = (0.4 + 1 + 0.5714) / 3 = 1.9714 / 3 ≈ 0.66`.
  - `poor_query_percentage`: Có 1 trên 3 kết quả có `rating < 3` (kết quả "Shirazi" có rating 2), tỷ lệ là `(1 / 3) * 100 = 33.33%`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    query_name,
    ROUND(AVG(rating / position), 2) AS quality,
    ROUND(
        SUM(CASE WHEN rating < 3 THEN 1.0 ELSE 0.0 END) / COUNT(*) * 100,
        2
    ) AS poor_query_percentage
FROM Queries
WHERE query_name IS NOT NULL
GROUP BY query_name;
```

```sql:solution:mssql
SELECT
    [query_name],
    ROUND(AVG([rating] * 1.0 / [position]), 2) AS [quality],
    ROUND(
        SUM(CASE WHEN [rating] < 3 THEN 1.0 ELSE 0.0 END) / COUNT(*) * 100,
        2
    ) AS [poor_query_percentage]
FROM [Queries]
WHERE [query_name] IS NOT NULL
GROUP BY [query_name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Queries (
    query_name VARCHAR(50),
    result VARCHAR(100),
    position INT,
    rating INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Queries')
CREATE TABLE [Queries] (
    [query_name] VARCHAR(50),
    [result] VARCHAR(100),
    [position] INT,
    [rating] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Queries (query_name, result, position, rating) values ('Dog', 'Golden Retriever', '1', '5');
insert into Queries (query_name, result, position, rating) values ('Dog', 'German Shepherd', '2', '5');
insert into Queries (query_name, result, position, rating) values ('Dog', 'Mule', '200', '1');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Shirazi', '5', '2');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Siamese', '3', '3');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Sphynx', '7', '4');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Golden Retriever', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'German Shepherd', 2, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Mule', 200, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Shirazi', 5, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Siamese', 3, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Sphynx', 7, 4);
```

```testcase:002-sample:sample:mysql
insert into Queries (query_name, result, position, rating) values ('Dog', 'Golden Retriever', '1', '5');
insert into Queries (query_name, result, position, rating) values ('Dog', 'Golden Retriever', '1', '5');
insert into Queries (query_name, result, position, rating) values ('Dog', 'German Shepherd', '2', '5');
insert into Queries (query_name, result, position, rating) values ('Dog', 'German Shepherd', '2', '5');
insert into Queries (query_name, result, position, rating) values ('Dog', 'Mule', '200', '1');
insert into Queries (query_name, result, position, rating) values ('Dog', 'Mule', '200', '1');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Shirazi', '5', '2');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Shirazi', '5', '2');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Siamese', '3', '3');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Siamese', '3', '3');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Sphynx', '7', '4');
insert into Queries (query_name, result, position, rating) values ('Cat', 'Sphynx', '7', '4');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Golden Retriever', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Golden Retriever', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'German Shepherd', 2, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'German Shepherd', 2, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Mule', 200, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Mule', 200, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Shirazi', 5, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Shirazi', 5, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Siamese', 3, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Siamese', 3, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Sphynx', 7, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Sphynx', 7, 4);
```

```testcase:003-hidden:hidden:mysql
insert into Queries (query_name, result, position, rating) values ('Dog', 'Golden Retriever', '1', '5');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Golden Retriever', 1, 5);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Mule', 1, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Golden', 1, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Mule', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Golden', 1, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_6', 6, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_19', 18, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_3', 2, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_2', 15, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_9', 16, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_2', 2, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_1', 12, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_20', 17, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_5', 5, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_4', 6, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_2', 16, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_16', 4, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_15', 17, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_8', 5, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_6', 6, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_19', 18, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_3', 2, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_2', 15, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_9', 16, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_2', 2, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_1', 12, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_20', 17, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_5', 5, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_4', 6, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_2', 16, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_16', 4, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_15', 17, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_8', 5, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_9', 1, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_2', 9, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_8', 12, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_13', 18, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_1', 15, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_20', 1, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_17', 15, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_12', 10, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 13, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_5', 12, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_7', 5, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_12', 2, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_11', 5, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_9', 1, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_2', 9, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_8', 12, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_13', 18, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_1', 15, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_20', 1, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_17', 15, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_12', 10, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 13, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_5', 12, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_7', 5, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_12', 2, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_11', 5, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_15', 19, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_19', 6, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_18', 16, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_4', 2, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_2', 20, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_9', 2, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_19', 12, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_10', 10, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_16', 4, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_6', 17, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_3', 17, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_15', 19, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_19', 6, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_18', 16, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_4', 2, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_2', 20, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_9', 2, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_19', 12, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_10', 10, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_16', 4, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_6', 17, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_3', 17, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_9', 13, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_4', 8, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_12', 12, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_9', 1, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_3', 20, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_3', 20, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_15', 17, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_2', 20, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_19', 5, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_18', 9, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_4', 20, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_9', 13, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_4', 8, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_12', 12, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_9', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_3', 20, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_3', 20, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_15', 17, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_2', 20, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_19', 5, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_18', 9, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_4', 20, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_2', 13, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_8', 7, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_4', 14, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_19', 1, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 11, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_10', 13, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_2', 13, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_8', 7, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_4', 14, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_19', 1, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 11, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_10', 13, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_8', 3, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_6', 2, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_1', 19, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_8', 5, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_10', 3, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_4', 7, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_12', 7, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_10', 7, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_8', 3, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_6', 2, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_1', 19, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_8', 5, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_10', 3, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_4', 7, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_12', 7, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_10', 7, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_4', 19, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_15', 10, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_18', 18, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_9', 4, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_7', 12, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_3', 10, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 9, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_4', 19, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_15', 10, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_18', 18, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_9', 4, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_7', 12, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_3', 10, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 9, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 14, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_17', 5, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_3', 10, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_3', 14, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_19', 17, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_13', 4, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_18', 7, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_9', 6, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_17', 7, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_12', 1, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_20', 19, 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 14, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_17', 5, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_3', 10, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_3', 14, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_19', 17, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_13', 4, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_18', 7, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_9', 6, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_17', 7, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_12', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_20', 19, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_15', 18, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_1', 7, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_6', 14, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_11', 18, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_3', 15, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_8', 1, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_2', 19, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_17', 17, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_4', 19, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_6', 10, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_19', 3, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_3', 8, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_14', 6, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_20', 7, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_15', 18, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_1', 7, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_6', 14, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_11', 18, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_3', 15, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_8', 1, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_2', 19, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_17', 17, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_4', 19, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_6', 10, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_19', 3, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_3', 8, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_14', 6, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_20', 7, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 3, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_5', 17, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_16', 9, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_17', 2, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_10', 13, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_17', 17, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_17', 9, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_17', 5, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_10', 18, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 5, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_16', 10, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_18', 18, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_1', 17, 5);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 3, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_5', 17, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_16', 9, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_17', 2, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_10', 13, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_17', 17, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_17', 9, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_17', 5, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_10', 18, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 5, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_16', 10, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_18', 18, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_1', 17, 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_1', 18, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_13', 17, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_5', 7, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_13', 3, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_5', 6, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_10', 15, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_2', 4, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_1', 11, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_13', 10, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_12', 9, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_15', 6, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_6', 15, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_11', 19, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_6', 17, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_8', 16, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_1', 18, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_13', 17, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_5', 7, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_13', 3, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_5', 6, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_10', 15, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_2', 4, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_1', 11, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_13', 10, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_12', 9, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_15', 6, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_6', 15, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_11', 19, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_6', 17, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_8', 16, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_19', 19, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_15', 7, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_1', 2, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_14', 8, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_11', 5, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_12', 1, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_8', 7, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_3', 12, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_17', 12, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_4', 1, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_14', 7, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_16', 8, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 3, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 8, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_10', 1, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_20', 5, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_1', 12, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_19', 19, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_15', 7, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_1', 2, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_14', 8, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_11', 5, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_12', 1, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_8', 7, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_3', 12, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_17', 12, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_4', 1, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_14', 7, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_16', 8, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 3, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 8, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_10', 1, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_20', 5, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_1', 12, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_5', 8, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_2', 7, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_8', 1, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_11', 3, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_20', 14, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_8', 20, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_8', 18, 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_5', 8, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_2', 7, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_8', 1, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_11', 3, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_20', 14, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_8', 20, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_8', 18, 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_5', 14, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_4', 10, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_19', 11, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_8', 11, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 6, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_4', 19, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_10', 15, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_18', 5, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 11, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_2', 17, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_6', 4, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 2, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_16', 14, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_15', 4, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_5', 14, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_4', 10, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_19', 11, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_8', 11, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 6, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_4', 19, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_10', 15, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_18', 5, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 11, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_2', 17, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_6', 4, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 2, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_16', 14, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_15', 4, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_7', 17, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_1', 4, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_16', 17, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 7, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_15', 2, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_10', 3, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_17', 12, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_12', 13, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_14', 17, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_7', 19, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_13', 11, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 18, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_5', 12, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_20', 20, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_10', 5, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_18', 11, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_16', 14, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_12', 11, 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_7', 17, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_1', 4, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_16', 17, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 7, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_15', 2, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_10', 3, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_17', 12, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_12', 13, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_14', 17, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_7', 19, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_13', 11, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 18, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_5', 12, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_20', 20, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_10', 5, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_18', 11, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_16', 14, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_12', 11, 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_15', 1, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_4', 10, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_4', 12, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_17', 2, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_16', 15, 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_15', 1, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_4', 10, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_4', 12, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_17', 2, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_16', 15, 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_8', 14, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_1', 4, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_10', 1, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_1', 19, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_16', 2, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_5', 5, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_11', 2, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_2', 11, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_3', 20, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_10', 1, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_8', 14, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_1', 4, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_10', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_1', 19, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_16', 2, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_5', 5, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_11', 2, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_2', 11, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_3', 20, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_10', 1, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_7', 17, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_4', 6, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_17', 5, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_19', 17, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_17', 8, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_7', 20, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_4', 7, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_20', 20, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_2', 14, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_13', 8, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_20', 19, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_9', 1, 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_7', 17, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_4', 6, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_17', 5, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_19', 17, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_17', 8, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_7', 20, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_4', 7, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_20', 20, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_2', 14, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_13', 8, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_20', 19, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_9', 1, 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_3', 13, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_1', 9, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_10', 20, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_4', 16, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_18', 15, 4);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_3', 13, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_1', 9, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_10', 20, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_4', 16, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_18', 15, 4);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_11', 3, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_17', 9, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_5', 15, 2);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_17', 12, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_13', 20, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_6', 18, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_13', 15, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_11', 3, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Result_19', 15, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_15', 20, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_13', 2, 1);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Fish', 'Result_15', 20, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Horse', 'Result_3', 12, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_10', 11, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES (NULL, 'Result_14', 14, 4);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Bird', 'Result_20', 1, 5);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_19', 20, 3);
INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Result_7', 8, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_11', 3, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_17', 9, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_5', 15, 2);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_17', 12, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_13', 20, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_6', 18, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_13', 15, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_11', 3, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Dog', 'Result_19', 15, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_15', 20, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_13', 2, 1);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Fish', 'Result_15', 20, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Horse', 'Result_3', 12, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_10', 11, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES (NULL, 'Result_14', 14, 4);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Bird', 'Result_20', 1, 5);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_19', 20, 3);
INSERT INTO [Queries] ([query_name], [result], [position], [rating]) VALUES ('Cat', 'Result_7', 8, 2);
```