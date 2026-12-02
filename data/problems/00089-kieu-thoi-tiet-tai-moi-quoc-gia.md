---
title: "Kiểu thời tiết tại mỗi quốc gia"
slug: "kieu-thoi-tiet-tai-moi-quoc-gia"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "CONDITIONAL LOGIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Countries`

| Column Name | Type |
| :--- | :--- |
| country_id | int |
| country_name | varchar |

`country_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh và tên của một quốc gia.

Bảng: `Weather`

| Column Name | Type |
| :--- | :--- |
| country_id | int |
| weather_state | int |
| day | date |

Tổ hợp `(country_id, day)` là khóa chính của bảng này.  
Mỗi dòng ghi nhận chỉ số thời tiết nhiệt độ (`weather_state`) tại một quốc gia vào ngày `day`.

Viết giải pháp SQL để xác định kiểu thời tiết (`weather_type`) của từng quốc gia trong tháng **11 năm 2019** (`2019-11`).  
Quy tắc phân loại thời tiết dựa trên nhiệt độ trung bình (`AVG(weather_state)`):
- Nếu nhiệt độ trung bình $\le 15$: thời tiết là `'Cold'`.
- Nếu nhiệt độ trung bình $\ge 25$: thời tiết là `'Hot'`.
- Ngược lại: thời tiết là `'Warm'`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Countries`:

| country_id | country_name |
| :--- | :--- |
| 2 | USA |
| 3 | Australia |
| 7 | Peru |
| 5 | China |
| 8 | Morocco |
| 9 | Spain |

Bảng `Weather`:

| country_id | weather_state | day |
| :--- | :--- | :--- |
| 2 | 15 | 2019-11-01 |
| 2 | 12 | 2019-10-28 |
| 2 | 12 | 2019-10-27 |
| 3 | -2 | 2019-11-10 |
| 3 | 0 | 2019-11-11 |
| 3 | 3 | 2019-11-12 |
| 5 | 16 | 2019-11-07 |
| 5 | 18 | 2019-11-09 |
| 5 | 21 | 2019-11-23 |
| 7 | 25 | 2019-11-28 |
| 7 | 22 | 2019-12-01 |
| 7 | 20 | 2019-12-02 |
| 8 | 25 | 2019-11-05 |
| 8 | 27 | 2019-11-15 |
| 8 | 31 | 2019-11-25 |
| 9 | 7 | 2019-10-23 |

#### Kết quả đầu ra (Output):

| country_name | weather_type |
| :--- | :--- |
| USA | Cold |
| Australia | Cold |
| Peru | Hot |
| Morocco | Hot |
| China | Warm |

#### Giải thích:

- USA: Trong tháng 11/2019 chỉ có 1 bản ghi vào ngày 2019-11-01 với nhiệt độ là 15 -> Nhiệt độ trung bình là 15 <= 15 -> 'Cold'.
- Australia: Nhiệt độ trung bình tháng 11 là (-2 + 0 + 3) / 3 = 0.33 <= 15 -> 'Cold'.
- Peru: Nhiệt độ trung bình tháng 11 là 25 >= 25 -> 'Hot'.
- China: Nhiệt độ trung bình tháng 11 là (16 + 18 + 21) / 3 = 18.33 -> 'Warm'.
- Morocco: Nhiệt độ trung bình tháng 11 là (25 + 27 + 31) / 3 = 27.67 >= 25 -> 'Hot'.
- Spain: Không có dữ liệu thời tiết trong tháng 11/2019 nên không xuất hiện trong bảng kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    c.country_name,
    CASE
        WHEN AVG(w.weather_state * 1.0) <= 15 THEN 'Cold'
        WHEN AVG(w.weather_state * 1.0) >= 25 THEN 'Hot'
        ELSE 'Warm'
    END AS weather_type
FROM Countries c
JOIN Weather w ON c.country_id = w.country_id
WHERE w.day BETWEEN '2019-11-01' AND '2019-11-30'
GROUP BY c.country_id, c.country_name;
```

```sql:solution:mssql
SELECT
    c.[country_name],
    CASE
        WHEN AVG(w.[weather_state] * 1.0) <= 15 THEN 'Cold'
        WHEN AVG(w.[weather_state] * 1.0) >= 25 THEN 'Hot'
        ELSE 'Warm'
    END AS weather_type
FROM [Countries] c
JOIN [Weather] w ON c.[country_id] = w.[country_id]
WHERE w.[day] BETWEEN '2019-11-01' AND '2019-11-30'
GROUP BY c.[country_id], c.[country_name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Countries (
    country_id INT,
    country_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Weather (
    country_id INT,
    weather_state INT,
    day DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Countries')
CREATE TABLE [Countries] (
    [country_id] INT,
    [country_name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Weather')
CREATE TABLE [Weather] (
    [country_id] INT,
    [weather_state] INT,
    [day] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('2', 'USA');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Australia');

INSERT INTO Countries (country_id, country_name) VALUES ('7', 'Peru');

INSERT INTO Countries (country_id, country_name) VALUES ('5', 'China');

INSERT INTO Countries (country_id, country_name) VALUES ('8', 'Morocco');

INSERT INTO Countries (country_id, country_name) VALUES ('9', 'Spain');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '15', '2019-11-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-10-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-10-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-2', '2019-11-10');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '0', '2019-11-11');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '3', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '16', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '18', '2019-11-09');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '21', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '25', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '22', '2019-12-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '20', '2019-12-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '25', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '27', '2019-11-15');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '31', '2019-11-25');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('9', '7', '2019-10-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('9', '3', '2019-12-23');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'USA');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Australia');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (7, 'Peru');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (5, 'China');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (8, 'Morocco');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (9, 'Spain');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 15, '2019-11-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-10-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-10-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -2, '2019-11-10');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 0, '2019-11-11');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 3, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 16, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 18, '2019-11-09');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 21, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 25, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 22, '2019-12-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 20, '2019-12-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 25, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 27, '2019-11-15');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 31, '2019-11-25');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (9, 7, '2019-10-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (9, 3, '2019-12-23');
```

```testcase:002-sample:sample:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('2', 'USA');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'USA');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Australia');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Australia');

INSERT INTO Countries (country_id, country_name) VALUES ('7', 'Peru');

INSERT INTO Countries (country_id, country_name) VALUES ('7', 'Peru');

INSERT INTO Countries (country_id, country_name) VALUES ('5', 'China');

INSERT INTO Countries (country_id, country_name) VALUES ('5', 'China');

INSERT INTO Countries (country_id, country_name) VALUES ('8', 'Morocco');

INSERT INTO Countries (country_id, country_name) VALUES ('8', 'Morocco');

INSERT INTO Countries (country_id, country_name) VALUES ('9', 'Spain');

INSERT INTO Countries (country_id, country_name) VALUES ('9', 'Spain');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '15', '2019-11-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '15', '2019-11-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-10-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-10-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-10-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-10-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-2', '2019-11-10');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-2', '2019-11-10');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '0', '2019-11-11');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '0', '2019-11-11');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '3', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '3', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '16', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '16', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '18', '2019-11-09');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '18', '2019-11-09');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '21', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '21', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '25', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '25', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '22', '2019-12-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '22', '2019-12-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '20', '2019-12-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('7', '20', '2019-12-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '25', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '25', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '27', '2019-11-15');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '27', '2019-11-15');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '31', '2019-11-25');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('8', '31', '2019-11-25');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('9', '7', '2019-10-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('9', '7', '2019-10-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('9', '3', '2019-12-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('9', '3', '2019-12-23');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'USA');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'USA');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Australia');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Australia');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (7, 'Peru');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (7, 'Peru');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (5, 'China');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (5, 'China');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (8, 'Morocco');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (8, 'Morocco');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (9, 'Spain');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (9, 'Spain');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 15, '2019-11-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 15, '2019-11-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-10-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-10-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-10-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-10-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -2, '2019-11-10');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -2, '2019-11-10');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 0, '2019-11-11');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 0, '2019-11-11');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 3, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 3, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 16, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 16, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 18, '2019-11-09');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 18, '2019-11-09');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 21, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 21, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 25, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 25, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 22, '2019-12-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 22, '2019-12-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 20, '2019-12-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (7, 20, '2019-12-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 25, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 25, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 27, '2019-11-15');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 27, '2019-11-15');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 31, '2019-11-25');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (8, 31, '2019-11-25');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (9, 7, '2019-10-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (9, 7, '2019-10-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (9, 3, '2019-12-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (9, 3, '2019-12-23');
```

```testcase:003-sample:sample:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('2', 'USA');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'USA');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Canada');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '15', '2019-11-15');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Canada');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 15, '2019-11-15');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '25', '2019-11-15');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 25, '2019-11-15');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-11-15');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-11-15');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '10', '2019-10-31');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '10', '2019-12-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 10, '2019-10-31');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 10, '2019-12-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Russia');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-10', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-20', '2019-11-20');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Russia');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -10, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -20, '2019-11-20');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '39', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '11', '2019-11-03');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '6', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-11', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '21', '2019-11-22');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '40', '2019-11-11');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 39, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 11, '2019-11-03');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 6, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -11, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 21, '2019-11-22');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 40, '2019-11-11');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Brazil');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '5', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '31', '2019-11-26');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-10', '2019-11-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-11', '2019-11-18');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '38', '2019-11-13');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Brazil');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 5, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 31, '2019-11-26');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -10, '2019-11-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -11, '2019-11-18');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 38, '2019-11-13');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-6', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '6', '2019-11-03');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '31', '2019-11-20');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '28', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '38', '2019-11-06');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '10', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '33', '2019-11-16');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '27', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-2', '2019-11-17');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '44', '2019-11-10');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '20', '2019-10-15');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -6, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 6, '2019-11-03');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 31, '2019-11-20');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 28, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 38, '2019-11-06');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 10, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 33, '2019-11-16');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 27, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -2, '2019-11-17');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 44, '2019-11-10');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 20, '2019-10-15');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Brazil');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '36', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '17', '2019-11-09');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '4', '2019-11-06');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-7', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '42', '2019-11-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '4', '2019-11-15');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '12', '2019-11-03');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-3', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '12', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '31', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-7', '2019-11-21');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '0', '2019-11-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '4', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '20', '2019-10-15');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Brazil');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 36, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 17, '2019-11-09');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 4, '2019-11-06');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -7, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 42, '2019-11-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 4, '2019-11-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 12, '2019-11-03');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -3, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 12, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 31, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -7, '2019-11-21');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 0, '2019-11-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 4, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 20, '2019-10-15');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '6', '2019-11-13');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-12', '2019-11-21');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '25', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-15', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Canada');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '31', '2019-11-17');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'Brazil');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-7', '2019-11-03');

INSERT INTO Countries (country_id, country_name) VALUES ('5', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '35', '2019-11-20');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 6, '2019-11-13');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -12, '2019-11-21');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 25, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -15, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Canada');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 31, '2019-11-17');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'Brazil');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -7, '2019-11-03');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (5, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 35, '2019-11-20');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Brazil');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '29', '2019-11-02');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '12', '2019-11-13');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '45', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '15', '2019-11-10');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-13', '2019-11-10');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '28', '2019-11-14');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Brazil');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 29, '2019-11-02');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 12, '2019-11-13');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 45, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 15, '2019-11-10');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -13, '2019-11-10');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 28, '2019-11-14');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-4', '2019-11-17');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '34', '2019-11-06');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-7', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '25', '2019-11-18');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Brazil');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-1', '2019-11-17');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-15', '2019-11-14');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -4, '2019-11-17');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 34, '2019-11-06');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -7, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 25, '2019-11-18');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Brazil');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -1, '2019-11-17');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -15, '2019-11-14');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '2', '2019-11-08');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-2', '2019-11-13');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '39', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '12', '2019-11-03');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '19', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '39', '2019-11-11');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '41', '2019-11-20');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '30', '2019-11-16');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-4', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-9', '2019-11-07');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '17', '2019-11-23');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '45', '2019-11-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '0', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '29', '2019-11-21');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '20', '2019-10-15');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 2, '2019-11-08');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -2, '2019-11-13');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 39, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 12, '2019-11-03');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 19, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 39, '2019-11-11');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 41, '2019-11-20');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 30, '2019-11-16');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -4, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -9, '2019-11-07');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 17, '2019-11-23');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 45, '2019-11-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 0, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 29, '2019-11-21');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 20, '2019-10-15');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '16', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Japan');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-5', '2019-11-20');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '2', '2019-11-09');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Canada');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-2', '2019-11-25');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-4', '2019-11-13');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '37', '2019-11-07');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 16, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Japan');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -5, '2019-11-20');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 2, '2019-11-09');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Canada');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -2, '2019-11-25');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -4, '2019-11-13');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 37, '2019-11-07');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '41', '2019-11-22');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-2', '2019-11-17');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '27', '2019-11-13');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-2', '2019-11-08');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '15', '2019-11-04');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '42', '2019-11-22');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-5', '2019-11-17');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '25', '2019-11-19');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '11', '2019-11-09');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '-7', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '36', '2019-11-28');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '40', '2019-11-21');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '32', '2019-11-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '20', '2019-10-15');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 41, '2019-11-22');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -2, '2019-11-17');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 27, '2019-11-13');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -2, '2019-11-08');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 15, '2019-11-04');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 42, '2019-11-22');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -5, '2019-11-17');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 25, '2019-11-19');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 11, '2019-11-09');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, -7, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 36, '2019-11-28');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 40, '2019-11-21');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 32, '2019-11-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 20, '2019-10-15');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Canada');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '21', '2019-11-03');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '22', '2019-11-01');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '29', '2019-11-27');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '9', '2019-11-06');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '35', '2019-11-19');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '38', '2019-11-24');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '5', '2019-11-11');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-1', '2019-11-06');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '5', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '25', '2019-11-24');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '20', '2019-10-15');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Canada');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 21, '2019-11-03');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 22, '2019-11-01');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 29, '2019-11-27');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 9, '2019-11-06');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 35, '2019-11-19');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 38, '2019-11-24');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 5, '2019-11-11');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -1, '2019-11-06');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 5, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 25, '2019-11-24');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 20, '2019-10-15');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '34', '2019-11-02');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '2', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-9', '2019-11-11');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-14', '2019-11-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '26', '2019-11-20');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '6', '2019-11-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '24', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('4', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-5', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-15', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '-4', '2019-11-20');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '13', '2019-11-26');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('4', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('5', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '28', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '12', '2019-11-06');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '36', '2019-11-18');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('5', '36', '2019-11-15');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 34, '2019-11-02');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 2, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -9, '2019-11-11');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -14, '2019-11-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 26, '2019-11-20');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 6, '2019-11-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 24, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (4, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -5, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -15, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, -4, '2019-11-20');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 13, '2019-11-26');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (4, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (5, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 28, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 12, '2019-11-06');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 36, '2019-11-18');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (5, 36, '2019-11-15');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '23', '2019-11-13');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '10', '2019-11-04');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-4', '2019-11-24');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'India');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '24', '2019-11-17');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 23, '2019-11-13');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 10, '2019-11-04');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -4, '2019-11-24');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'India');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 24, '2019-11-17');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Brazil');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-4', '2019-11-15');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '-4', '2019-11-10');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-7', '2019-11-24');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Brazil');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -4, '2019-11-15');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, -4, '2019-11-10');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -7, '2019-11-24');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Norway');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '13', '2019-11-11');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '38', '2019-11-05');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '20', '2019-10-15');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '-10', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '28', '2019-11-06');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '16', '2019-11-22');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '13', '2019-11-25');

INSERT INTO Countries (country_id, country_name) VALUES ('3', 'France');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '11', '2019-11-03');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '24', '2019-11-26');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '10', '2019-11-14');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '31', '2019-11-27');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('3', '20', '2019-10-15');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Norway');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 13, '2019-11-11');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 38, '2019-11-05');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 20, '2019-10-15');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, -10, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 28, '2019-11-06');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 16, '2019-11-22');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 13, '2019-11-25');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (3, 'France');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 11, '2019-11-03');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 24, '2019-11-26');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 10, '2019-11-14');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 31, '2019-11-27');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (3, 20, '2019-10-15');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Countries (country_id, country_name) VALUES ('1', 'Vietnam');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '25', '2019-11-07');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '34', '2019-11-12');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('1', '34', '2019-11-23');

INSERT INTO Countries (country_id, country_name) VALUES ('2', 'Egypt');

INSERT INTO Weather (country_id, weather_state, day) VALUES ('2', '16', '2019-11-05');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Countries] ([country_id], [country_name]) VALUES (1, 'Vietnam');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 25, '2019-11-07');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 34, '2019-11-12');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (1, 34, '2019-11-23');

INSERT INTO [Countries] ([country_id], [country_name]) VALUES (2, 'Egypt');

INSERT INTO [Weather] ([country_id], [weather_state], [day]) VALUES (2, 16, '2019-11-05');
```
