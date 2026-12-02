---
title: "Ngày đầu tiên đạt nhiệt độ cao nhất ở mỗi thành phố"
slug: "ngay-dau-tien-dat-nhiet-do-cao-nhat-o-moi-thanh-pho"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Weather`

| Column Name | Type |
| :--- | :--- |
| city_id | int |
| day | date |
| degree | int |

`(city_id, day)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về nhiệt độ được ghi nhận `degree` tại thành phố `city_id` vào ngày `day`.

Viết một giải pháp SQL để tìm ngày có nhiệt độ ghi nhận cao nhất tại mỗi thành phố.  
Nếu có nhiều ngày cùng đạt mức nhiệt độ cao nhất đó, hãy chọn ngày sớm nhất (ngày đầu tiên xuất hiện mức nhiệt độ đó).

Trả về bảng kết quả gồm ba cột `city_id`, `day`, `degree` được sắp xếp theo `city_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Weather`:

| city_id | day | degree |
| :--- | :--- | :--- |
| 1 | 2022-01-07 | -12 |
| 1 | 2022-03-07 | 5 |
| 1 | 2022-09-09 | 5 |
| 2 | 2021-06-11 | 24 |
| 2 | 2021-08-23 | 31 |
| 3 | 2022-11-10 | 18 |
| 3 | 2022-12-07 | 18 |

#### Kết quả đầu ra (Output):

| city_id | day | degree |
| :--- | :--- | :--- |
| 1 | 2022-03-07 | 5 |
| 2 | 2021-08-23 | 31 |
| 3 | 2022-11-10 | 18 |

#### Giải thích:

- Thành phố 1: Nhiệt độ cao nhất là 5, ghi nhận vào hai ngày `2022-03-07` và `2022-09-09`. Ta chọn ngày sớm hơn là `2022-03-07`.
- Thành phố 2: Nhiệt độ cao nhất là 31 vào ngày `2021-08-23`.
- Thành phố 3: Nhiệt độ cao nhất là 18 vào hai ngày `2022-11-10` và `2022-12-07`. Ta chọn ngày sớm hơn là `2022-11-10`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedWeather AS (
    SELECT
        city_id,
        day,
        degree,
        ROW_NUMBER() OVER (
            PARTITION BY city_id
            ORDER BY degree DESC, day ASC
        ) AS rn
    FROM Weather
)
SELECT city_id, day, degree
FROM RankedWeather
WHERE rn = 1
ORDER BY city_id ASC;
```

```sql:solution:mssql
WITH RankedWeather AS (
    SELECT
        [city_id],
        [day],
        [degree],
        ROW_NUMBER() OVER (
            PARTITION BY [city_id]
            ORDER BY [degree] DESC, [day] ASC
        ) AS rn
    FROM [Weather]
)
SELECT [city_id], [day], [degree]
FROM RankedWeather
WHERE rn = 1
ORDER BY [city_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Weather (
    city_id INT,
    day DATE,
    degree INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Weather')
CREATE TABLE [Weather] (
    [city_id] INT,
    [day] DATE,
    [degree] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-01-07', '-12');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-03-07', '5');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-07-07', '24');
INSERT INTO Weather (city_id, day, degree) VALUES ('2', '2022-08-07', '37');
INSERT INTO Weather (city_id, day, degree) VALUES ('2', '2022-08-17', '37');
INSERT INTO Weather (city_id, day, degree) VALUES ('3', '2022-02-07', '-7');
INSERT INTO Weather (city_id, day, degree) VALUES ('3', '2022-12-07', '-6');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-01-07', '-12');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-03-07', '5');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-07-07', '24');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('2', '2022-08-07', '37');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('2', '2022-08-17', '37');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('3', '2022-02-07', '-7');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('3', '2022-12-07', '-6');
```

```testcase:002-sample:sample:mysql
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-01-07', '-12');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-01-07', '-12');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-03-07', '5');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-03-07', '5');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-07-07', '24');
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-07-07', '24');
INSERT INTO Weather (city_id, day, degree) VALUES ('2', '2022-08-07', '37');
INSERT INTO Weather (city_id, day, degree) VALUES ('2', '2022-08-07', '37');
INSERT INTO Weather (city_id, day, degree) VALUES ('2', '2022-08-17', '37');
INSERT INTO Weather (city_id, day, degree) VALUES ('2', '2022-08-17', '37');
INSERT INTO Weather (city_id, day, degree) VALUES ('3', '2022-02-07', '-7');
INSERT INTO Weather (city_id, day, degree) VALUES ('3', '2022-02-07', '-7');
INSERT INTO Weather (city_id, day, degree) VALUES ('3', '2022-12-07', '-6');
INSERT INTO Weather (city_id, day, degree) VALUES ('3', '2022-12-07', '-6');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-01-07', '-12');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-01-07', '-12');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-03-07', '5');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-03-07', '5');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-07-07', '24');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-07-07', '24');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('2', '2022-08-07', '37');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('2', '2022-08-07', '37');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('2', '2022-08-17', '37');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('2', '2022-08-17', '37');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('3', '2022-02-07', '-7');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('3', '2022-02-07', '-7');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('3', '2022-12-07', '-6');
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('3', '2022-12-07', '-6');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES ('1', '2022-01-07', '-12');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES ('1', '2022-01-07', '-12');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-01-01', 30);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-01-01', 30);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-05-01', 25);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-05-02', 25);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-05-03', 25);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-05-01', 25);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-05-02', 25);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-05-03', 25);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-01-10', -15);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-01-11', -10);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2023-01-12', -20);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-01-10', -15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-01-11', -10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2023-01-12', -20);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 23);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 28);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 33);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 33);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 3);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 23);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 28);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 33);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 33);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 3);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 24);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 29);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 34);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 34);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 14);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 24);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 29);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 34);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 34);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 14);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 25);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 30);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 35);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 40);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 35);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 40);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 15);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 15);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 20);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 25);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 25);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 30);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 35);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 40);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 35);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 40);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 20);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 25);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 26);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 31);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 36);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 41);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 36);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 41);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 1);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 6);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 1);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 6);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 11);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 16);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 11);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 16);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 21);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 26);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-01', 21);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-02', 26);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-03', 31);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-04', 36);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 26);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 31);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 36);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 41);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 36);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 41);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 1);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 6);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 1);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 6);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 11);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 16);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 11);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 16);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 21);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 26);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-01', 21);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-02', 26);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-03', 31);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-04', 36);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 27);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 32);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 37);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 42);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 37);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 42);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 2);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 7);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 27);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 32);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 37);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 42);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 37);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 42);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 2);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 7);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 28);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 33);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 3);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 8);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 3);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 8);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 13);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 18);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 28);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 33);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 3);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 8);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 3);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 8);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 13);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 18);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 29);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 34);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 14);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 19);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 14);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 19);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 24);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 29);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 29);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 34);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 14);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 19);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 14);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 19);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 24);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 29);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 30);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 35);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 40);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 40);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 15);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 20);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 15);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 20);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 25);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 30);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-01', 25);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-02', 30);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-03', 35);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-04', 40);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 30);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 35);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 40);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 40);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 20);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 20);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 25);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 30);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-01', 25);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-02', 30);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-03', 35);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-04', 40);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 31);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 36);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 41);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 1);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 41);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 1);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 6);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 11);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 31);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 36);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 41);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 1);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 41);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 1);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 6);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 11);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 32);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 37);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 42);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 2);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 42);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 2);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 7);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 12);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 7);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 12);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 17);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 22);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 32);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 37);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 42);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 2);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 42);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 2);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 7);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 12);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 7);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 12);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 17);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 22);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 33);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 3);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 3);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 8);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 13);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 8);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 13);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 18);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 23);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 18);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 23);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 28);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 33);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 33);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 3);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 3);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 8);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 13);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 8);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 13);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 18);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 23);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 18);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 23);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 28);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 33);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 34);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 14);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 14);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 19);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 24);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 19);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 24);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 29);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 34);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-01', 29);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-02', 34);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-03', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-04', 44);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 34);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 14);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 14);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 19);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 24);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 19);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 24);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 29);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 34);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-01', 29);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-02', 34);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-03', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-04', 44);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 35);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 40);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 15);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 35);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 40);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 15);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 36);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 41);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 1);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 6);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 1);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 6);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 11);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 16);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 11);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 16);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 21);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 26);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 36);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 41);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 1);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 6);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 1);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 6);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 11);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 16);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 11);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 16);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 21);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 26);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 37);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 42);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 2);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 7);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 2);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 7);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 12);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 17);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 12);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 17);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 22);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 27);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 22);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 27);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 32);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 37);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 37);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 42);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 2);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 7);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 2);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 7);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 12);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 17);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 12);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 17);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 22);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 27);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 22);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 27);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 32);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 37);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 3);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 8);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 3);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 8);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 13);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 18);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 13);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 18);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 23);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 28);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-01', 23);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-02', 28);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-03', 33);
INSERT INTO Weather (city_id, day, degree) VALUES (4, '2022-07-04', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-01', 33);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-02', 38);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-03', 43);
INSERT INTO Weather (city_id, day, degree) VALUES (5, '2022-07-04', 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 3);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 8);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 3);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 8);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 13);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 18);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 13);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 18);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 23);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 28);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-01', 23);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-02', 28);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-03', 33);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (4, '2022-07-04', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-01', 33);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-02', 38);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-03', 43);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (5, '2022-07-04', 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 39);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 44);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 4);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 9);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 14);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 19);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 39);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 44);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 4);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 9);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 14);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 19);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-01', 40);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-02', 0);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-03', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (1, '2022-07-04', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-01', 5);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-02', 10);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-03', 15);
INSERT INTO Weather (city_id, day, degree) VALUES (2, '2022-07-04', 20);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-01', 15);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-02', 20);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-03', 25);
INSERT INTO Weather (city_id, day, degree) VALUES (3, '2022-07-04', 30);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-01', 40);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-02', 0);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-03', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (1, '2022-07-04', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-01', 5);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-02', 10);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-03', 15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (2, '2022-07-04', 20);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-01', 15);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-02', 20);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-03', 25);
INSERT INTO [Weather] ([city_id], [day], [degree]) VALUES (3, '2022-07-04', 30);
```

