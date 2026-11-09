---
title: "Danh sách thành phố theo từng bang"
slug: "danh-sach-thanh-pho-theo-tung-bang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `cities`

| Column Name | Type |
| :--- | :--- |
| state | varchar |
| city | varchar |

`(state, city)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa tên một tiểu bang `state` và tên một thành phố `city` thuộc bang đó.

Viết một giải pháp SQL để tìm **tất cả các thành phố của mỗi tiểu bang** và nối chúng lại thành một **chuỗi ngăn cách nhau bởi dấu phẩy và khoảng trắng (`', '`)**.  
Các thành phố trong chuỗi phải được sắp xếp theo bảng chữ cái theo thứ tự **tăng dần**.

Trả về bảng kết quả gồm hai cột `state` và `cities`, sắp xếp theo `state` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `cities`:

| state | city |
| :--- | :--- |
| California | Los Angeles |
| California | San Francisco |
| California | San Diego |
| Texas | Houston |
| Texas | Austin |
| Texas | Dallas |
| New York | New York City |
| New York | Buffalo |
| New York | Rochester |

#### Kết quả đầu ra (Output):

| state | cities |
| :--- | :--- |
| California | Los Angeles, San Diego, San Francisco |
| New York | Buffalo, New York City, Rochester |
| Texas | Austin, Dallas, Houston |

#### Giải thích:

- California: Gồm các thành phố Los Angeles, San Diego, San Francisco (đã xếp theo thứ tự từ điển A-Z).
- New York: Gồm Buffalo, New York City, Rochester.
- Texas: Gồm Austin, Dallas, Houston.
- Các tiểu bang được sắp xếp theo tên bang tăng dần (California, New York, Texas).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    state,
    GROUP_CONCAT(city ORDER BY city ASC SEPARATOR ', ') AS cities
FROM cities
GROUP BY state
ORDER BY state ASC;
```

```sql:solution:mssql
SELECT
    [state],
    STRING_AGG([city], ', ') WITHIN GROUP (ORDER BY [city] ASC) AS cities
FROM [cities]
GROUP BY [state]
ORDER BY [state] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS cities (
    state VARCHAR(100),
    city VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'cities')
CREATE TABLE [cities] (
    [state] VARCHAR(100),
    [city] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO cities (state, city) VALUES ('California', 'Los Angeles');
INSERT INTO cities (state, city) VALUES ('California', 'San Francisco');
INSERT INTO cities (state, city) VALUES ('California', 'San Diego');
INSERT INTO cities (state, city) VALUES ('Texas', 'Houston');
INSERT INTO cities (state, city) VALUES ('Texas', 'Austin');
INSERT INTO cities (state, city) VALUES ('Texas', 'Dallas');
INSERT INTO cities (state, city) VALUES ('New York', 'New York City');
INSERT INTO cities (state, city) VALUES ('New York', 'Buffalo');
INSERT INTO cities (state, city) VALUES ('New York', 'Rochester');
```

```testcase:001-sample:sample:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('California', 'Los Angeles');
INSERT INTO [cities] ([state], [city]) VALUES ('California', 'San Francisco');
INSERT INTO [cities] ([state], [city]) VALUES ('California', 'San Diego');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'Houston');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'Austin');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'Dallas');
INSERT INTO [cities] ([state], [city]) VALUES ('New York', 'New York City');
INSERT INTO [cities] ([state], [city]) VALUES ('New York', 'Buffalo');
INSERT INTO [cities] ([state], [city]) VALUES ('New York', 'Rochester');
```

```testcase:002-sample:sample:mysql
INSERT INTO cities (state, city) VALUES ('Florida', 'Miami');
INSERT INTO cities (state, city) VALUES ('Florida', 'Orlando');
INSERT INTO cities (state, city) VALUES ('Florida', 'Tampa');
```

```testcase:002-sample:sample:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Florida', 'Miami');
INSERT INTO [cities] ([state], [city]) VALUES ('Florida', 'Orlando');
INSERT INTO [cities] ([state], [city]) VALUES ('Florida', 'Tampa');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Washington', 'Seattle');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Washington', 'Seattle');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('StateA', 'City1');
INSERT INTO cities (state, city) VALUES ('StateB', 'City2');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('StateA', 'City1');
INSERT INTO [cities] ([state], [city]) VALUES ('StateB', 'City2');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('California', 'Zebra');
INSERT INTO cities (state, city) VALUES ('California', 'Apple');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('California', 'Zebra');
INSERT INTO [cities] ([state], [city]) VALUES ('California', 'Apple');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Texas', 'B');
INSERT INTO cities (state, city) VALUES ('Texas', 'A');
INSERT INTO cities (state, city) VALUES ('Texas', 'C');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'B');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'A');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'C');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('State1', 'City1');
INSERT INTO cities (state, city) VALUES ('State2', 'City2');
INSERT INTO cities (state, city) VALUES ('State3', 'City3');
INSERT INTO cities (state, city) VALUES ('State4', 'City4');
INSERT INTO cities (state, city) VALUES ('State5', 'City5');
INSERT INTO cities (state, city) VALUES ('State6', 'City6');
INSERT INTO cities (state, city) VALUES ('State7', 'City7');
INSERT INTO cities (state, city) VALUES ('State8', 'City8');
INSERT INTO cities (state, city) VALUES ('State9', 'City9');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'City1');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'City2');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'City3');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'City4');
INSERT INTO [cities] ([state], [city]) VALUES ('State5', 'City5');
INSERT INTO [cities] ([state], [city]) VALUES ('State6', 'City6');
INSERT INTO [cities] ([state], [city]) VALUES ('State7', 'City7');
INSERT INTO [cities] ([state], [city]) VALUES ('State8', 'City8');
INSERT INTO [cities] ([state], [city]) VALUES ('State9', 'City9');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('SameState', 'CityA');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityB');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityC');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityD');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityE');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityF');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityG');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityH');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityI');
INSERT INTO cities (state, city) VALUES ('SameState', 'CityJ');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityA');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityB');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityC');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityD');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityE');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityF');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityG');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityH');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityI');
INSERT INTO [cities] ([state], [city]) VALUES ('SameState', 'CityJ');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Ohio', 'Columbus');
INSERT INTO cities (state, city) VALUES ('Ohio', 'Cleveland');
INSERT INTO cities (state, city) VALUES ('Ohio', 'Cincinnati');
INSERT INTO cities (state, city) VALUES ('Ohio', 'Dayton');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Columbus');
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Cleveland');
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Cincinnati');
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Dayton');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('State1', 'Alpha');
INSERT INTO cities (state, city) VALUES ('State1', 'Beta');
INSERT INTO cities (state, city) VALUES ('State2', 'Alpha');
INSERT INTO cities (state, city) VALUES ('State2', 'Beta');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'Alpha');
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'Beta');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'Alpha');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'Beta');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Hawaii', 'Honolulu');
INSERT INTO cities (state, city) VALUES ('Alaska', 'Anchorage');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Hawaii', 'Honolulu');
INSERT INTO [cities] ([state], [city]) VALUES ('Alaska', 'Anchorage');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Z_State', 'Z_City');
INSERT INTO cities (state, city) VALUES ('A_State', 'A_City');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Z_State', 'Z_City');
INSERT INTO [cities] ([state], [city]) VALUES ('A_State', 'A_City');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Colorado', 'Denver');
INSERT INTO cities (state, city) VALUES ('Colorado', 'Boulder');
INSERT INTO cities (state, city) VALUES ('Colorado', 'Aspen');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Denver');
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Boulder');
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Aspen');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Nevada', 'Las Vegas');
INSERT INTO cities (state, city) VALUES ('Nevada', 'Reno');
INSERT INTO cities (state, city) VALUES ('Nevada', 'Carson City');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Nevada', 'Las Vegas');
INSERT INTO [cities] ([state], [city]) VALUES ('Nevada', 'Reno');
INSERT INTO [cities] ([state], [city]) VALUES ('Nevada', 'Carson City');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('StateX', 'City with space');
INSERT INTO cities (state, city) VALUES ('StateX', 'Another city');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('StateX', 'City with space');
INSERT INTO [cities] ([state], [city]) VALUES ('StateX', 'Another city');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Illinois', 'Chicago');
INSERT INTO cities (state, city) VALUES ('Illinois', 'Springfield');
INSERT INTO cities (state, city) VALUES ('Illinois', 'Naperville');
INSERT INTO cities (state, city) VALUES ('Illinois', 'Peoria');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'Chicago');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'Springfield');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'Naperville');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'Peoria');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Arizona', 'Phoenix');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Tucson');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Mesa');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Chandler');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Scottsdale');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Phoenix');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Tucson');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Mesa');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Chandler');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Scottsdale');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Oregon', 'Portland');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Eugene');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Salem');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Gresham');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Hillsboro');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Portland');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Eugene');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Salem');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Gresham');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Hillsboro');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('S0', 'C0');
INSERT INTO cities (state, city) VALUES ('S0', 'C1');
INSERT INTO cities (state, city) VALUES ('S0', 'C2');
INSERT INTO cities (state, city) VALUES ('S1', 'C0');
INSERT INTO cities (state, city) VALUES ('S1', 'C1');
INSERT INTO cities (state, city) VALUES ('S1', 'C2');
INSERT INTO cities (state, city) VALUES ('S2', 'C0');
INSERT INTO cities (state, city) VALUES ('S2', 'C1');
INSERT INTO cities (state, city) VALUES ('S2', 'C2');
INSERT INTO cities (state, city) VALUES ('S3', 'C0');
INSERT INTO cities (state, city) VALUES ('S3', 'C1');
INSERT INTO cities (state, city) VALUES ('S3', 'C2');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('S0', 'C0');
INSERT INTO [cities] ([state], [city]) VALUES ('S0', 'C1');
INSERT INTO [cities] ([state], [city]) VALUES ('S0', 'C2');
INSERT INTO [cities] ([state], [city]) VALUES ('S1', 'C0');
INSERT INTO [cities] ([state], [city]) VALUES ('S1', 'C1');
INSERT INTO [cities] ([state], [city]) VALUES ('S1', 'C2');
INSERT INTO [cities] ([state], [city]) VALUES ('S2', 'C0');
INSERT INTO [cities] ([state], [city]) VALUES ('S2', 'C1');
INSERT INTO [cities] ([state], [city]) VALUES ('S2', 'C2');
INSERT INTO [cities] ([state], [city]) VALUES ('S3', 'C0');
INSERT INTO [cities] ([state], [city]) VALUES ('S3', 'C1');
INSERT INTO [cities] ([state], [city]) VALUES ('S3', 'C2');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Maine', 'Portland');
INSERT INTO cities (state, city) VALUES ('Maine', 'Bangor');
INSERT INTO cities (state, city) VALUES ('Maine', 'Lewiston');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Maine', 'Portland');
INSERT INTO [cities] ([state], [city]) VALUES ('Maine', 'Bangor');
INSERT INTO [cities] ([state], [city]) VALUES ('Maine', 'Lewiston');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Georgia', 'Atlanta');
INSERT INTO cities (state, city) VALUES ('Georgia', 'Savannah');
INSERT INTO cities (state, city) VALUES ('Georgia', 'Augusta');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Georgia', 'Atlanta');
INSERT INTO [cities] ([state], [city]) VALUES ('Georgia', 'Savannah');
INSERT INTO [cities] ([state], [city]) VALUES ('Georgia', 'Augusta');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('North Carolina', 'Charlotte');
INSERT INTO cities (state, city) VALUES ('North Carolina', 'Raleigh');
INSERT INTO cities (state, city) VALUES ('North Carolina', 'Greensboro');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('North Carolina', 'Charlotte');
INSERT INTO [cities] ([state], [city]) VALUES ('North Carolina', 'Raleigh');
INSERT INTO [cities] ([state], [city]) VALUES ('North Carolina', 'Greensboro');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Virginia', 'Virginia Beach');
INSERT INTO cities (state, city) VALUES ('Virginia', 'Norfolk');
INSERT INTO cities (state, city) VALUES ('Virginia', 'Chesapeake');
INSERT INTO cities (state, city) VALUES ('Virginia', 'Richmond');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Virginia Beach');
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Norfolk');
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Chesapeake');
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Richmond');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('FinalState', 'FinalCity');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('FinalState', 'FinalCity');
```
