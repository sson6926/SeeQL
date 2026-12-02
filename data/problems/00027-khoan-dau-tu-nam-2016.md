---
title: "Khoản đầu tư năm 2016"
slug: "khoan-dau-tu-nam-2016"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Insurance`

| Column Name | Type |
| :--- | :--- |
| pid | int |
| tiv_2015 | float |
| tiv_2016 | float |
| lat | float |
| lon | float |

`pid` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về một hợp đồng bảo hiểm, trong đó:  
- `pid` là mã số hợp đồng của chủ hợp đồng bảo hiểm.  
- `tiv_2015` là tổng giá trị đầu tư năm 2015 và `tiv_2016` là tổng giá trị đầu tư năm 2016.  
- `lat` là vĩ độ của thành phố nơi chủ hợp đồng sinh sống (đảm bảo không nhận giá trị null).  
- `lon` là kinh độ của thành phố nơi chủ hợp đồng sinh sống (đảm bảo không nhận giá trị null).

Viết truy vấn SQL để báo cáo tổng các giá trị đầu tư năm 2016 (`tiv_2016`) cho tất cả các chủ hợp đồng thỏa mãn cả hai điều kiện sau:
1. Có cùng giá trị `tiv_2015` với ít nhất một chủ hợp đồng khác.
2. Không sinh sống cùng thành phố với bất kỳ chủ hợp đồng nào khác (tức là cặp tọa độ `(lat, lon)` là duy nhất).

Làm tròn kết quả `tiv_2016` đến **hai chữ số thập phân**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Insurance`:

| pid | tiv_2015 | tiv_2016 | lat | lon |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 10 | 5 | 10 | 10 |
| 2 | 20 | 20 | 20 | 20 |
| 3 | 10 | 30 | 20 | 20 |
| 4 | 10 | 40 | 40 | 40 |

#### Kết quả đầu ra (Output):

| tiv_2016 |
| :--- |
| 45.00 |

#### Giải thích:

- Bản ghi 1 và 4 đều có `tiv_2015 = 10` (trùng với bản ghi khác) và tọa độ vị trí là duy nhất.
- Bản ghi 2 không có `tiv_2015` trùng với ai, và tọa độ `(20, 20)` bị trùng với bản ghi 3.
- Bản ghi 3 có `tiv_2015 = 10` nhưng tọa độ bị trùng với bản ghi 2.
- Do đó, chỉ có bản ghi 1 và 4 thỏa mãn. Tổng `tiv_2016` = 5 + 40 = 45.00.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT ROUND(SUM(tiv_2016), 2) AS tiv_2016
FROM Insurance
WHERE tiv_2015 IN (
    SELECT tiv_2015 FROM Insurance GROUP BY tiv_2015 HAVING COUNT(*) > 1
)
AND (lat, lon) IN (
    SELECT lat, lon FROM Insurance GROUP BY lat, lon HAVING COUNT(*) = 1
);
```

```sql:solution:mssql
SELECT ROUND(CAST(SUM([tiv_2016]) AS FLOAT), 2) AS [tiv_2016]
FROM [Insurance]
WHERE [tiv_2015] IN (
    SELECT [tiv_2015] FROM [Insurance] GROUP BY [tiv_2015] HAVING COUNT(*) > 1
)
AND NOT EXISTS (
    SELECT 1 FROM [Insurance] i2
    WHERE i2.[lat] = [Insurance].[lat]
      AND i2.[lon] = [Insurance].[lon]
      AND i2.[pid] != [Insurance].[pid]
);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Insurance (
    pid INT,
    tiv_2015 FLOAT,
    tiv_2016 FLOAT,
    lat FLOAT,
    lon FLOAT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Insurance')
CREATE TABLE [Insurance] (
    [pid] INT,
    [tiv_2015] FLOAT,
    [tiv_2016] FLOAT,
    [lat] FLOAT,
    [lon] FLOAT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 10, 5, 10, 10);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 20, 20, 20, 20);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 30, 20, 20);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 10, 40, 40, 40);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 10, 5, 10, 10);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 20, 20, 20, 20);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 30, 20, 20);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 10, 40, 40, 40);
```

```testcase:002-sample:sample:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 15, 10.5, 11, 12);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 15, 25.5, 13, 14);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 30, 50.0, 15, 16);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 15, 10.5, 11, 12);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 15, 25.5, 13, 14);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 30, 50.0, 15, 16);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 13.0, 18.0, 23.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 23.0, 33.0, 43.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 33.0, 48.0, 63.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 43.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 53.0, 78.0, 103.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 63.0, 30.0, 30.0);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 13.0, 18.0, 23.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 23.0, 33.0, 43.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 33.0, 48.0, 63.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 43.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 53.0, 78.0, 103.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 63.0, 30.0, 30.0);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 14.0, 19.0, 24.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 24.0, 34.0, 44.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 34.0, 49.0, 64.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 44.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 54.0, 79.0, 104.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 64.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 74.0, 109.0, 144.0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 14.0, 19.0, 24.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 24.0, 34.0, 44.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 34.0, 49.0, 64.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 44.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 54.0, 79.0, 104.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 64.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 74.0, 109.0, 144.0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 15.0, 20.0, 25.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 25.0, 35.0, 45.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 35.0, 50.0, 65.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 45.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 55.0, 80.0, 105.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 65.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 75.0, 110.0, 145.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (8, 30, 85.0, 40.0, 40.0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 15.0, 20.0, 25.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 25.0, 35.0, 45.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 35.0, 50.0, 65.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 45.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 55.0, 80.0, 105.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 65.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 75.0, 110.0, 145.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (8, 30, 85.0, 40.0, 40.0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 16.0, 21.0, 26.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 26.0, 36.0, 46.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 36.0, 51.0, 66.0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 16.0, 21.0, 26.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 26.0, 36.0, 46.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 36.0, 51.0, 66.0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 10.0, 22.0, 27.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 20.0, 37.0, 47.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 30.0, 52.0, 67.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 40.0, 20.0, 20.0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 10.0, 22.0, 27.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 20.0, 37.0, 47.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 30.0, 52.0, 67.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 40.0, 20.0, 20.0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 11.0, 23.0, 28.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 21.0, 38.0, 48.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 31.0, 53.0, 68.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 41.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 51.0, 83.0, 108.0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 11.0, 23.0, 28.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 21.0, 38.0, 48.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 31.0, 53.0, 68.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 41.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 51.0, 83.0, 108.0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 12.0, 24.0, 29.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 22.0, 39.0, 49.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 32.0, 54.0, 69.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 42.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 52.0, 84.0, 109.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 62.0, 30.0, 30.0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 12.0, 24.0, 29.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 22.0, 39.0, 49.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 32.0, 54.0, 69.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 42.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 52.0, 84.0, 109.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 62.0, 30.0, 30.0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 13.0, 25.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 23.0, 40.0, 50.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 33.0, 55.0, 70.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 43.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 53.0, 85.0, 110.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 63.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 73.0, 115.0, 150.0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 13.0, 25.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 23.0, 40.0, 50.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 33.0, 55.0, 70.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 43.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 53.0, 85.0, 110.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 63.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 73.0, 115.0, 150.0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 14.0, 26.0, 31.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 24.0, 41.0, 51.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 34.0, 56.0, 71.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 44.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 54.0, 86.0, 111.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 64.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 74.0, 116.0, 151.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (8, 30, 84.0, 40.0, 40.0);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 14.0, 26.0, 31.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 24.0, 41.0, 51.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 34.0, 56.0, 71.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 44.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 54.0, 86.0, 111.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 64.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 74.0, 116.0, 151.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (8, 30, 84.0, 40.0, 40.0);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 15.0, 27.0, 32.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 25.0, 42.0, 52.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 35.0, 57.0, 72.0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 15.0, 27.0, 32.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 25.0, 42.0, 52.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 35.0, 57.0, 72.0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 16.0, 28.0, 33.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 26.0, 43.0, 53.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 36.0, 58.0, 73.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 46.0, 20.0, 20.0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 16.0, 28.0, 33.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 26.0, 43.0, 53.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 36.0, 58.0, 73.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 46.0, 20.0, 20.0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 10.0, 29.0, 34.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 20.0, 44.0, 54.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 30.0, 59.0, 74.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 40.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 50.0, 89.0, 114.0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 10.0, 29.0, 34.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 20.0, 44.0, 54.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 30.0, 59.0, 74.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 40.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 50.0, 89.0, 114.0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 11.0, 30.0, 35.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 21.0, 45.0, 55.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 31.0, 60.0, 75.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 41.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 51.0, 90.0, 115.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 61.0, 30.0, 30.0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 11.0, 30.0, 35.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 21.0, 45.0, 55.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 31.0, 60.0, 75.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 41.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 51.0, 90.0, 115.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 61.0, 30.0, 30.0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 12.0, 31.0, 36.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 22.0, 46.0, 56.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 32.0, 61.0, 76.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 42.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 52.0, 91.0, 116.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 62.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 72.0, 121.0, 156.0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 12.0, 31.0, 36.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 22.0, 46.0, 56.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 32.0, 61.0, 76.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 42.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 52.0, 91.0, 116.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 62.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 72.0, 121.0, 156.0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 13.0, 32.0, 37.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 23.0, 47.0, 57.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 33.0, 62.0, 77.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 43.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 53.0, 92.0, 117.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 63.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 73.0, 122.0, 157.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (8, 30, 83.0, 40.0, 40.0);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 13.0, 32.0, 37.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 23.0, 47.0, 57.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 33.0, 62.0, 77.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 43.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 53.0, 92.0, 117.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 63.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 73.0, 122.0, 157.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (8, 30, 83.0, 40.0, 40.0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 14.0, 33.0, 38.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 24.0, 48.0, 58.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 34.0, 63.0, 78.0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 14.0, 33.0, 38.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 24.0, 48.0, 58.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 34.0, 63.0, 78.0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 15.0, 34.0, 39.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 25.0, 49.0, 59.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 35.0, 64.0, 79.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 45.0, 20.0, 20.0);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 15.0, 34.0, 39.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 25.0, 49.0, 59.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 35.0, 64.0, 79.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 45.0, 20.0, 20.0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 16.0, 35.0, 40.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 26.0, 50.0, 60.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 36.0, 65.0, 80.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 46.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 56.0, 95.0, 120.0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 16.0, 35.0, 40.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 26.0, 50.0, 60.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 36.0, 65.0, 80.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 46.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 56.0, 95.0, 120.0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 10.0, 36.0, 41.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 20.0, 51.0, 61.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 30.0, 66.0, 81.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 40.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 50.0, 96.0, 121.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 60.0, 30.0, 30.0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 10.0, 36.0, 41.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 20.0, 51.0, 61.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 30.0, 66.0, 81.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 40.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 50.0, 96.0, 121.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 60.0, 30.0, 30.0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 11.0, 37.0, 42.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 21.0, 52.0, 62.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 31.0, 67.0, 82.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 41.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 51.0, 97.0, 122.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 61.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 71.0, 127.0, 162.0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 11.0, 37.0, 42.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 21.0, 52.0, 62.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 31.0, 67.0, 82.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 41.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 51.0, 97.0, 122.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 61.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 71.0, 127.0, 162.0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 12.0, 38.0, 43.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 22.0, 53.0, 63.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 32.0, 68.0, 83.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 42.0, 20.0, 20.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (5, 30, 52.0, 98.0, 123.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (6, 10, 62.0, 30.0, 30.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (7, 20, 72.0, 128.0, 163.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (8, 30, 82.0, 40.0, 40.0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 12.0, 38.0, 43.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 22.0, 53.0, 63.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 32.0, 68.0, 83.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 42.0, 20.0, 20.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (5, 30, 52.0, 98.0, 123.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (6, 10, 62.0, 30.0, 30.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (7, 20, 72.0, 128.0, 163.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (8, 30, 82.0, 40.0, 40.0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 13.0, 39.0, 44.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 23.0, 54.0, 64.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 33.0, 69.0, 84.0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 13.0, 39.0, 44.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 23.0, 54.0, 64.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 33.0, 69.0, 84.0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (1, 20, 14.0, 40.0, 45.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (2, 30, 24.0, 55.0, 65.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (3, 10, 34.0, 70.0, 85.0);
INSERT INTO Insurance (pid, tiv_2015, tiv_2016, lat, lon) VALUES (4, 20, 44.0, 20.0, 20.0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (1, 20, 14.0, 40.0, 45.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (2, 30, 24.0, 55.0, 65.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (3, 10, 34.0, 70.0, 85.0);
INSERT INTO [Insurance] ([pid], [tiv_2015], [tiv_2016], [lat], [lon]) VALUES (4, 20, 44.0, 20.0, 20.0);
```
