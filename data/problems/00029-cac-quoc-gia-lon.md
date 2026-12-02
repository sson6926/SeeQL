---
title: "Các quốc gia lớn"
slug: "cac-quoc-gia-lon"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["BASIC", "WHERE CLAUSE"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `World`

| Column Name | Type |
| :--- | :--- |
| name | varchar |
| continent | varchar |
| area | int |
| population | int |
| gdp | bigint |

`name` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về tên của một quốc gia, châu lục, diện tích, dân số và tổng sản phẩm quốc nội (GDP).

Một quốc gia được xem là **quốc gia lớn** nếu thỏa mãn ít nhất một trong hai điều kiện sau:
- Có diện tích ít nhất 3.000.000 km² (`area >= 3000000`).
- Có dân số ít nhất 25.000.000 người (`population >= 25000000`).

Viết truy vấn SQL để tìm tên (`name`), dân số (`population`) và diện tích (`area`) của tất cả các quốc gia lớn.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `World`:

| name | continent | area | population | gdp |
| :--- | :--- | :--- | :--- | :--- |
| Afghanistan | Asia | 652230 | 25500100 | 20343000000 |
| Albania | Europe | 28748 | 2831741 | 12960000000 |
| Algeria | Africa | 2381741 | 37100000 | 188681000000 |
| Andorra | Europe | 468 | 78115 | 3712000000 |
| Angola | Africa | 1246700 | 20609294 | 100990000000 |

#### Kết quả đầu ra (Output):

| name | population | area |
| :--- | :--- | :--- |
| Afghanistan | 25500100 | 652230 |
| Algeria | 37100000 | 2381741 |

#### Giải thích:

- Afghanistan có dân số 25.500.100 >= 25.000.000 nên là quốc gia lớn.
- Algeria có dân số 37.100.000 >= 25.000.000 nên là quốc gia lớn.
- Các quốc gia còn lại không thỏa mãn điều kiện về diện tích lẫn dân số.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT name, population, area
FROM World
WHERE area >= 3000000 OR population >= 25000000;
```

```sql:solution:mssql
SELECT [name], [population], [area]
FROM [World]
WHERE [area] >= 3000000 OR [population] >= 25000000;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS World (
    name VARCHAR(255),
    continent VARCHAR(255),
    area INT,
    population INT,
    gdp BIGINT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'World')
CREATE TABLE [World] (
    [name] VARCHAR(255),
    [continent] VARCHAR(255),
    [area] INT,
    [population] INT,
    [gdp] BIGINT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Albania', 'Europe', 28748, 2831741, 12960000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Algeria', 'Africa', 2381741, 37100000, 188681000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Andorra', 'Europe', 468, 78115, 3712000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Angola', 'Africa', 1246700, 20609294, 100990000000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Albania', 'Europe', 28748, 2831741, 12960000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Algeria', 'Africa', 2381741, 37100000, 188681000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Andorra', 'Europe', 468, 78115, 3712000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Angola', 'Africa', 1246700, 20609294, 100990000000);
```

```testcase:002-sample:sample:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('CountryA', 'Asia', 3000000, 100, 1000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('CountryB', 'Asia', 100, 25000000, 1000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('CountryC', 'Asia', 2999999, 24999999, 1000);
```

```testcase:002-sample:sample:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('CountryA', 'Asia', 3000000, 100, 1000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('CountryB', 'Asia', 100, 25000000, 1000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('CountryC', 'Asia', 2999999, 24999999, 1000);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_3_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_3_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_3_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_3_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_3_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_3_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_3_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_3_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_3_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_3_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_4_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_4_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_4_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_4_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_4_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_4_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_4_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_4_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_4_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_4_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_5_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_5_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_5_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_5_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_5_5', 'Asia', 0, 0, 25000000000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_5_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_5_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_5_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_5_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_5_5', 'Asia', 0, 0, 25000000000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_6_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_6_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_6_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_6_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_6_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_6_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_6_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_6_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_6_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_6_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_7_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_7_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_7_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_7_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_7_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_7_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_7_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_7_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_7_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_7_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_8_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_8_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_8_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_8_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_8_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_8_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_8_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_8_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_8_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_8_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_9_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_9_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_9_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_9_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_9_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_9_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_9_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_9_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_9_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_9_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_10_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_10_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_10_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_10_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_10_5', 'Asia', 0, 0, 25000000000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_10_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_10_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_10_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_10_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_10_5', 'Asia', 0, 0, 25000000000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_11_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_11_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_11_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_11_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_11_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_11_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_11_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_11_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_11_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_11_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_12_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_12_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_12_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_12_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_12_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_12_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_12_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_12_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_12_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_12_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_13_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_13_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_13_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_13_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_13_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_13_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_13_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_13_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_13_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_13_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_14_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_14_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_14_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_14_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_14_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_14_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_14_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_14_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_14_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_14_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_15_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_15_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_15_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_15_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_15_5', 'Asia', 0, 0, 25000000000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_15_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_15_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_15_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_15_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_15_5', 'Asia', 0, 0, 25000000000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_16_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_16_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_16_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_16_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_16_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_16_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_16_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_16_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_16_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_16_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_17_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_17_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_17_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_17_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_17_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_17_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_17_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_17_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_17_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_17_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_18_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_18_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_18_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_18_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_18_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_18_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_18_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_18_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_18_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_18_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_19_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_19_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_19_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_19_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_19_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_19_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_19_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_19_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_19_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_19_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada_20_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_20_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_20_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_20_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_20_5', 'Asia', 0, 0, 25000000000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada_20_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_20_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_20_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_20_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_20_5', 'Asia', 0, 0, 25000000000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('China_21_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_21_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_21_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_21_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_21_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('China_21_1', 'Asia', 2000000, 10000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_21_2', 'Asia', 3000000, 20000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_21_3', 'Asia', 4000000, 30000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_21_4', 'Asia', 0, 40000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_21_5', 'Asia', 1000000, 0, 25000000000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('India_22_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_22_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_22_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_22_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_22_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('India_22_1', 'Asia', 3000000, 20000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_22_2', 'Asia', 4000000, 40000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_22_3', 'Asia', 0, 10000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_22_4', 'Asia', 1000000, 30000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_22_5', 'Asia', 2000000, 0, 25000000000);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Russia_23_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_23_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_23_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_23_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_23_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Russia_23_1', 'Asia', 4000000, 30000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_23_2', 'Asia', 0, 10000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_23_3', 'Asia', 1000000, 40000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_23_4', 'Asia', 2000000, 20000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_23_5', 'Asia', 3000000, 0, 25000000000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('United States_24_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_24_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_24_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_24_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_24_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('United States_24_1', 'Asia', 0, 40000000, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_24_2', 'Asia', 1000000, 30000000, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_24_3', 'Asia', 2000000, 20000000, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_24_4', 'Asia', 3000000, 10000000, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_24_5', 'Asia', 4000000, 0, 25000000000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Vietnam_25_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Japan_25_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Germany_25_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('France_25_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil_25_5', 'Asia', 0, 0, 25000000000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Vietnam_25_1', 'Asia', 1000000, 0, 5000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Japan_25_2', 'Asia', 2000000, 0, 10000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Germany_25_3', 'Asia', 3000000, 0, 15000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('France_25_4', 'Asia', 4000000, 0, 20000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil_25_5', 'Asia', 0, 0, 25000000000);
```
