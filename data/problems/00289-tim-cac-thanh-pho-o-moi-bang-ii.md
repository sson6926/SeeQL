---
title: "Tìm các thành phố ở mỗi bang II"
slug: "tim-cac-thanh-pho-o-moi-bang-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING AGGREGATION", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `cities`

| Column Name | Type |
| :--- | :--- |
| state | varchar |
| city | varchar |

`(state, city)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa tên bang `state` và tên một thành phố `city` trực thuộc bang đó.

Viết một giải pháp SQL để tìm danh sách tất cả các thành phố của mỗi bang thỏa mãn các điều kiện sau:
1. Gộp tất cả các thành phố của mỗi bang thành một chuỗi văn bản, ngăn cách bởi dấu phẩy và khoảng trắng (`', '`), các thành phố được sắp xếp theo thứ tự bảng chữ cái **tăng dần** (ví dụ: `Buffalo, New York City, Rochester`).
2. Chỉ lấy những bang có **ít nhất 3 thành phố** (`COUNT(city) >= 3`).
3. Chỉ lấy những bang có **ít nhất 1 thành phố** mà chữ cái bắt đầu của tên thành phố trùng với chữ cái bắt đầu của tên bang (`LEFT(city, 1) = LEFT(state, 1)`).
4. Tính tổng số lượng thành phố có chữ cái bắt đầu trùng với chữ cái bắt đầu của tên bang và đặt tên cột là `matching_letter_count`.

Trả về bảng kết quả gồm các cột `state`, `cities`, và `matching_letter_count` sắp xếp theo `matching_letter_count` **giảm dần**, sau đó theo `state` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `cities`:

| state | city |
| :--- | :--- |
| California | Los Angeles |
| California | San Francisco |
| California | San Diego |
| California | Carlsbad |
| Texas | Houston |
| Texas | Austin |
| Texas | Dallas |
| New York | New York City |
| New York | Buffalo |
| New York | Rochester |

#### Kết quả đầu ra (Output):

| state | cities | matching_letter_count |
| :--- | :--- | :--- |
| California | Carlsbad, Los Angeles, San Diego, San Francisco | 1 |
| New York | Buffalo, New York City, Rochester | 1 |

#### Giải thích:
- Bang California:
  - Có 4 thành phố (>= 3): Carlsbad, Los Angeles, San Diego, San Francisco.
  - Thành phố "Carlsbad" bắt đầu bằng chữ 'C', trùng với chữ cái đầu của "California" $\rightarrow matching\_letter\_count = 1$.
  - Thỏa mãn điều kiện.
- Bang Texas:
  - Có 3 thành phố (>= 3): Austin, Dallas, Houston.
  - Không có thành phố nào bắt đầu bằng chữ 'T' (trùng với Texas) $\rightarrow matching\_letter\_count = 0$. Không thỏa mãn điều kiện.
- Bang New York:
  - Có 3 thành phố (>= 3): Buffalo, New York City, Rochester.
  - "New York City" bắt đầu bằng chữ 'N', trùng với chữ cái đầu của "New York" $\rightarrow matching\_letter\_count = 1$.
  - Thỏa mãn điều kiện.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    state,
    GROUP_CONCAT(city ORDER BY city ASC SEPARATOR ', ') AS cities,
    SUM(CASE WHEN LEFT(city, 1) = LEFT(state, 1) THEN 1 ELSE 0 END) AS matching_letter_count
FROM cities
GROUP BY state
HAVING COUNT(city) >= 3 AND SUM(CASE WHEN LEFT(city, 1) = LEFT(state, 1) THEN 1 ELSE 0 END) > 0
ORDER BY matching_letter_count DESC, state ASC;
```

```sql:solution:mssql
SELECT
    state,
    STRING_AGG(city, ', ') WITHIN GROUP (ORDER BY city ASC) AS cities,
    SUM(CASE WHEN LEFT(city, 1) = LEFT(state, 1) THEN 1 ELSE 0 END) AS matching_letter_count
FROM [cities]
GROUP BY state
HAVING COUNT(city) >= 3 AND SUM(CASE WHEN LEFT(city, 1) = LEFT(state, 1) THEN 1 ELSE 0 END) > 0
ORDER BY matching_letter_count DESC, state ASC;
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
INSERT INTO cities (state, city) VALUES ('California', 'Carlsbad');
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
INSERT INTO [cities] ([state], [city]) VALUES ('California', 'Carlsbad');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'Houston');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'Austin');
INSERT INTO [cities] ([state], [city]) VALUES ('Texas', 'Dallas');
INSERT INTO [cities] ([state], [city]) VALUES ('New York', 'New York City');
INSERT INTO [cities] ([state], [city]) VALUES ('New York', 'Buffalo');
INSERT INTO [cities] ([state], [city]) VALUES ('New York', 'Rochester');
```

```testcase:002-sample:sample:mysql
INSERT INTO cities (state, city) VALUES ('Ohio', 'Columbus');
INSERT INTO cities (state, city) VALUES ('Ohio', 'Cleveland');
INSERT INTO cities (state, city) VALUES ('Ohio', 'Oxford');
```

```testcase:002-sample:sample:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Columbus');
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Cleveland');
INSERT INTO [cities] ([state], [city]) VALUES ('Ohio', 'Oxford');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Alaska', 'Anchorage');
INSERT INTO cities (state, city) VALUES ('Alaska', 'Juneau');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Alaska', 'Anchorage');
INSERT INTO [cities] ([state], [city]) VALUES ('Alaska', 'Juneau');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Florida', 'Miami');
INSERT INTO cities (state, city) VALUES ('Florida', 'Orlando');
INSERT INTO cities (state, city) VALUES ('Florida', 'Tampa');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Florida', 'Miami');
INSERT INTO [cities] ([state], [city]) VALUES ('Florida', 'Orlando');
INSERT INTO [cities] ([state], [city]) VALUES ('Florida', 'Tampa');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Michigan', 'Munising');
INSERT INTO cities (state, city) VALUES ('Michigan', 'Marquette');
INSERT INTO cities (state, city) VALUES ('Michigan', 'Midland');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Michigan', 'Munising');
INSERT INTO [cities] ([state], [city]) VALUES ('Michigan', 'Marquette');
INSERT INTO [cities] ([state], [city]) VALUES ('Michigan', 'Midland');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Colorado', 'Denver');
INSERT INTO cities (state, city) VALUES ('Colorado', 'Boulder');
INSERT INTO cities (state, city) VALUES ('Colorado', 'Colorado Springs');
INSERT INTO cities (state, city) VALUES ('Colorado', 'Centennial');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Denver');
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Boulder');
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Colorado Springs');
INSERT INTO [cities] ([state], [city]) VALUES ('Colorado', 'Centennial');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Washington', 'Seattle');
INSERT INTO cities (state, city) VALUES ('Washington', 'Spokane');
INSERT INTO cities (state, city) VALUES ('Washington', 'Tacoma');
INSERT INTO cities (state, city) VALUES ('Washington', 'Vancouver');
INSERT INTO cities (state, city) VALUES ('Washington', 'Wenatchee');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Washington', 'Seattle');
INSERT INTO [cities] ([state], [city]) VALUES ('Washington', 'Spokane');
INSERT INTO [cities] ([state], [city]) VALUES ('Washington', 'Tacoma');
INSERT INTO [cities] ([state], [city]) VALUES ('Washington', 'Vancouver');
INSERT INTO [cities] ([state], [city]) VALUES ('Washington', 'Wenatchee');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Virginia', 'Virginia Beach');
INSERT INTO cities (state, city) VALUES ('Virginia', 'Norfolk');
INSERT INTO cities (state, city) VALUES ('Virginia', 'Richmond');
INSERT INTO cities (state, city) VALUES ('Alabama', 'Auburn');
INSERT INTO cities (state, city) VALUES ('Alabama', 'Birmingham');
INSERT INTO cities (state, city) VALUES ('Alabama', 'Mobile');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Virginia Beach');
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Norfolk');
INSERT INTO [cities] ([state], [city]) VALUES ('Virginia', 'Richmond');
INSERT INTO [cities] ([state], [city]) VALUES ('Alabama', 'Auburn');
INSERT INTO [cities] ([state], [city]) VALUES ('Alabama', 'Birmingham');
INSERT INTO [cities] ([state], [city]) VALUES ('Alabama', 'Mobile');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Utah', 'Utah Lake');
INSERT INTO cities (state, city) VALUES ('Utah', 'Salt Lake City');
INSERT INTO cities (state, city) VALUES ('Utah', 'Provo');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Utah', 'Utah Lake');
INSERT INTO [cities] ([state], [city]) VALUES ('Utah', 'Salt Lake City');
INSERT INTO [cities] ([state], [city]) VALUES ('Utah', 'Provo');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('State1', 'S-City');
INSERT INTO cities (state, city) VALUES ('State2', 'A');
INSERT INTO cities (state, city) VALUES ('State2', 'B');
INSERT INTO cities (state, city) VALUES ('State3', 'A');
INSERT INTO cities (state, city) VALUES ('State3', 'B');
INSERT INTO cities (state, city) VALUES ('State3', 'C');
INSERT INTO cities (state, city) VALUES ('State4', 'S4-A');
INSERT INTO cities (state, city) VALUES ('State4', 'B');
INSERT INTO cities (state, city) VALUES ('State4', 'C');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'S-City');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'A');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'B');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'A');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'B');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'C');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'S4-A');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'B');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'C');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Georgia', 'Savannah');
INSERT INTO cities (state, city) VALUES ('Georgia', 'Augusta');
INSERT INTO cities (state, city) VALUES ('Georgia', 'Gainesville');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Georgia', 'Savannah');
INSERT INTO [cities] ([state], [city]) VALUES ('Georgia', 'Augusta');
INSERT INTO [cities] ([state], [city]) VALUES ('Georgia', 'Gainesville');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Pennsylvania', 'Philadelphia');
INSERT INTO cities (state, city) VALUES ('Pennsylvania', 'Pittsburgh');
INSERT INTO cities (state, city) VALUES ('Pennsylvania', 'Pittsburgh East');
INSERT INTO cities (state, city) VALUES ('Pennsylvania', 'Allentown');
INSERT INTO cities (state, city) VALUES ('Pennsylvania', 'Erie');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Pennsylvania', 'Philadelphia');
INSERT INTO [cities] ([state], [city]) VALUES ('Pennsylvania', 'Pittsburgh');
INSERT INTO [cities] ([state], [city]) VALUES ('Pennsylvania', 'Pittsburgh East');
INSERT INTO [cities] ([state], [city]) VALUES ('Pennsylvania', 'Allentown');
INSERT INTO [cities] ([state], [city]) VALUES ('Pennsylvania', 'Erie');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Hawaii', 'Honolulu');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Hawaii', 'Honolulu');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Indiana', 'Indianapolis');
INSERT INTO cities (state, city) VALUES ('Indiana', 'Ingalls');
INSERT INTO cities (state, city) VALUES ('Indiana', 'Irvington');
INSERT INTO cities (state, city) VALUES ('Indiana', 'Idaville');
INSERT INTO cities (state, city) VALUES ('Indiana', 'Gary');
INSERT INTO cities (state, city) VALUES ('Indiana', 'Fort Wayne');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Indiana', 'Indianapolis');
INSERT INTO [cities] ([state], [city]) VALUES ('Indiana', 'Ingalls');
INSERT INTO [cities] ([state], [city]) VALUES ('Indiana', 'Irvington');
INSERT INTO [cities] ([state], [city]) VALUES ('Indiana', 'Idaville');
INSERT INTO [cities] ([state], [city]) VALUES ('Indiana', 'Gary');
INSERT INTO [cities] ([state], [city]) VALUES ('Indiana', 'Fort Wayne');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Nevada', 'North Las Vegas');
INSERT INTO cities (state, city) VALUES ('Nevada', 'Las Vegas');
INSERT INTO cities (state, city) VALUES ('Nevada', 'Reno');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Ontario');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Portland');
INSERT INTO cities (state, city) VALUES ('Oregon', 'Salem');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Nevada', 'North Las Vegas');
INSERT INTO [cities] ([state], [city]) VALUES ('Nevada', 'Las Vegas');
INSERT INTO [cities] ([state], [city]) VALUES ('Nevada', 'Reno');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Ontario');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Portland');
INSERT INTO [cities] ([state], [city]) VALUES ('Oregon', 'Salem');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Wisconsin', 'Wausau');
INSERT INTO cities (state, city) VALUES ('Wisconsin', 'Madison');
INSERT INTO cities (state, city) VALUES ('Wisconsin', 'Milwaukee');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Avondale');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Phoenix');
INSERT INTO cities (state, city) VALUES ('Arizona', 'Tucson');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Wisconsin', 'Wausau');
INSERT INTO [cities] ([state], [city]) VALUES ('Wisconsin', 'Madison');
INSERT INTO [cities] ([state], [city]) VALUES ('Wisconsin', 'Milwaukee');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Avondale');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Phoenix');
INSERT INTO [cities] ([state], [city]) VALUES ('Arizona', 'Tucson');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Maryland', 'Manchester');
INSERT INTO cities (state, city) VALUES ('Maryland', 'Middletown');
INSERT INTO cities (state, city) VALUES ('Maryland', 'Myersville');
INSERT INTO cities (state, city) VALUES ('Maryland', 'Mount Airy');
INSERT INTO cities (state, city) VALUES ('Maryland', 'Millington');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Maryland', 'Manchester');
INSERT INTO [cities] ([state], [city]) VALUES ('Maryland', 'Middletown');
INSERT INTO [cities] ([state], [city]) VALUES ('Maryland', 'Myersville');
INSERT INTO [cities] ([state], [city]) VALUES ('Maryland', 'Mount Airy');
INSERT INTO [cities] ([state], [city]) VALUES ('Maryland', 'Millington');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('New Mexico', 'North Valley');
INSERT INTO cities (state, city) VALUES ('New Mexico', 'Albuquerque');
INSERT INTO cities (state, city) VALUES ('New Mexico', 'Santa Fe');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('New Mexico', 'North Valley');
INSERT INTO [cities] ([state], [city]) VALUES ('New Mexico', 'Albuquerque');
INSERT INTO [cities] ([state], [city]) VALUES ('New Mexico', 'Santa Fe');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('A-State', 'A1');
INSERT INTO cities (state, city) VALUES ('A-State', 'A2');
INSERT INTO cities (state, city) VALUES ('A-State', 'A3');
INSERT INTO cities (state, city) VALUES ('B-State', 'B1');
INSERT INTO cities (state, city) VALUES ('B-State', 'B2');
INSERT INTO cities (state, city) VALUES ('B-State', 'X1');
INSERT INTO cities (state, city) VALUES ('C-State', 'C1');
INSERT INTO cities (state, city) VALUES ('C-State', 'X2');
INSERT INTO cities (state, city) VALUES ('C-State', 'X3');
INSERT INTO cities (state, city) VALUES ('D-State', 'X4');
INSERT INTO cities (state, city) VALUES ('D-State', 'X5');
INSERT INTO cities (state, city) VALUES ('D-State', 'X6');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('A-State', 'A1');
INSERT INTO [cities] ([state], [city]) VALUES ('A-State', 'A2');
INSERT INTO [cities] ([state], [city]) VALUES ('A-State', 'A3');
INSERT INTO [cities] ([state], [city]) VALUES ('B-State', 'B1');
INSERT INTO [cities] ([state], [city]) VALUES ('B-State', 'B2');
INSERT INTO [cities] ([state], [city]) VALUES ('B-State', 'X1');
INSERT INTO [cities] ([state], [city]) VALUES ('C-State', 'C1');
INSERT INTO [cities] ([state], [city]) VALUES ('C-State', 'X2');
INSERT INTO [cities] ([state], [city]) VALUES ('C-State', 'X3');
INSERT INTO [cities] ([state], [city]) VALUES ('D-State', 'X4');
INSERT INTO [cities] ([state], [city]) VALUES ('D-State', 'X5');
INSERT INTO [cities] ([state], [city]) VALUES ('D-State', 'X6');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Massachusetts', 'Manchester-by-the-Sea');
INSERT INTO cities (state, city) VALUES ('Massachusetts', 'Boston');
INSERT INTO cities (state, city) VALUES ('Massachusetts', 'Worcester');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Massachusetts', 'Manchester-by-the-Sea');
INSERT INTO [cities] ([state], [city]) VALUES ('Massachusetts', 'Boston');
INSERT INTO [cities] ([state], [city]) VALUES ('Massachusetts', 'Worcester');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('State X', 'S1');
INSERT INTO cities (state, city) VALUES ('State X', 'S2');
INSERT INTO cities (state, city) VALUES ('State Y', 'S3');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('State X', 'S1');
INSERT INTO [cities] ([state], [city]) VALUES ('State X', 'S2');
INSERT INTO [cities] ([state], [city]) VALUES ('State Y', 'S3');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('StateA', 'A-City1');
INSERT INTO cities (state, city) VALUES ('StateA', 'A-City2');
INSERT INTO cities (state, city) VALUES ('StateA', 'A-City3');
INSERT INTO cities (state, city) VALUES ('StateB', 'B-City1');
INSERT INTO cities (state, city) VALUES ('StateB', 'B-City2');
INSERT INTO cities (state, city) VALUES ('StateB', 'B-City3');
INSERT INTO cities (state, city) VALUES ('StateC', 'C-City1');
INSERT INTO cities (state, city) VALUES ('StateC', 'C-City2');
INSERT INTO cities (state, city) VALUES ('StateC', 'C-City3');
INSERT INTO cities (state, city) VALUES ('StateD', 'D-City1');
INSERT INTO cities (state, city) VALUES ('StateD', 'D-City2');
INSERT INTO cities (state, city) VALUES ('StateD', 'D-City3');
INSERT INTO cities (state, city) VALUES ('StateE', 'E-City1');
INSERT INTO cities (state, city) VALUES ('StateE', 'E-City2');
INSERT INTO cities (state, city) VALUES ('StateE', 'E-City3');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('StateA', 'A-City1');
INSERT INTO [cities] ([state], [city]) VALUES ('StateA', 'A-City2');
INSERT INTO [cities] ([state], [city]) VALUES ('StateA', 'A-City3');
INSERT INTO [cities] ([state], [city]) VALUES ('StateB', 'B-City1');
INSERT INTO [cities] ([state], [city]) VALUES ('StateB', 'B-City2');
INSERT INTO [cities] ([state], [city]) VALUES ('StateB', 'B-City3');
INSERT INTO [cities] ([state], [city]) VALUES ('StateC', 'C-City1');
INSERT INTO [cities] ([state], [city]) VALUES ('StateC', 'C-City2');
INSERT INTO [cities] ([state], [city]) VALUES ('StateC', 'C-City3');
INSERT INTO [cities] ([state], [city]) VALUES ('StateD', 'D-City1');
INSERT INTO [cities] ([state], [city]) VALUES ('StateD', 'D-City2');
INSERT INTO [cities] ([state], [city]) VALUES ('StateD', 'D-City3');
INSERT INTO [cities] ([state], [city]) VALUES ('StateE', 'E-City1');
INSERT INTO [cities] ([state], [city]) VALUES ('StateE', 'E-City2');
INSERT INTO [cities] ([state], [city]) VALUES ('StateE', 'E-City3');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('Illinois', 'C-Town1');
INSERT INTO cities (state, city) VALUES ('Illinois', 'I-Town2');
INSERT INTO cities (state, city) VALUES ('Illinois', 'C-Town3');
INSERT INTO cities (state, city) VALUES ('Illinois', 'I-Town4');
INSERT INTO cities (state, city) VALUES ('Illinois', 'C-Town5');
INSERT INTO cities (state, city) VALUES ('Illinois', 'I-Town6');
INSERT INTO cities (state, city) VALUES ('Illinois', 'C-Town7');
INSERT INTO cities (state, city) VALUES ('Illinois', 'I-Town8');
INSERT INTO cities (state, city) VALUES ('Illinois', 'C-Town9');
INSERT INTO cities (state, city) VALUES ('Illinois', 'I-Town10');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'C-Town1');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'I-Town2');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'C-Town3');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'I-Town4');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'C-Town5');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'I-Town6');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'C-Town7');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'I-Town8');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'C-Town9');
INSERT INTO [cities] ([state], [city]) VALUES ('Illinois', 'I-Town10');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO cities (state, city) VALUES ('State1', 'SCity1');
INSERT INTO cities (state, city) VALUES ('State1', 'OCity2');
INSERT INTO cities (state, city) VALUES ('State1', 'SCity3');
INSERT INTO cities (state, city) VALUES ('State1', 'OCity4');
INSERT INTO cities (state, city) VALUES ('State2', 'OCity1');
INSERT INTO cities (state, city) VALUES ('State2', 'SCity2');
INSERT INTO cities (state, city) VALUES ('State2', 'OCity3');
INSERT INTO cities (state, city) VALUES ('State2', 'SCity4');
INSERT INTO cities (state, city) VALUES ('State3', 'SCity1');
INSERT INTO cities (state, city) VALUES ('State3', 'OCity2');
INSERT INTO cities (state, city) VALUES ('State3', 'SCity3');
INSERT INTO cities (state, city) VALUES ('State3', 'OCity4');
INSERT INTO cities (state, city) VALUES ('State4', 'OCity1');
INSERT INTO cities (state, city) VALUES ('State4', 'SCity2');
INSERT INTO cities (state, city) VALUES ('State4', 'OCity3');
INSERT INTO cities (state, city) VALUES ('State4', 'SCity4');
INSERT INTO cities (state, city) VALUES ('State5', 'SCity1');
INSERT INTO cities (state, city) VALUES ('State5', 'OCity2');
INSERT INTO cities (state, city) VALUES ('State5', 'SCity3');
INSERT INTO cities (state, city) VALUES ('State5', 'OCity4');
INSERT INTO cities (state, city) VALUES ('State6', 'OCity1');
INSERT INTO cities (state, city) VALUES ('State6', 'SCity2');
INSERT INTO cities (state, city) VALUES ('State6', 'OCity3');
INSERT INTO cities (state, city) VALUES ('State6', 'SCity4');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'SCity1');
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'OCity2');
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'SCity3');
INSERT INTO [cities] ([state], [city]) VALUES ('State1', 'OCity4');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'OCity1');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'SCity2');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'OCity3');
INSERT INTO [cities] ([state], [city]) VALUES ('State2', 'SCity4');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'SCity1');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'OCity2');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'SCity3');
INSERT INTO [cities] ([state], [city]) VALUES ('State3', 'OCity4');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'OCity1');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'SCity2');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'OCity3');
INSERT INTO [cities] ([state], [city]) VALUES ('State4', 'SCity4');
INSERT INTO [cities] ([state], [city]) VALUES ('State5', 'SCity1');
INSERT INTO [cities] ([state], [city]) VALUES ('State5', 'OCity2');
INSERT INTO [cities] ([state], [city]) VALUES ('State5', 'SCity3');
INSERT INTO [cities] ([state], [city]) VALUES ('State5', 'OCity4');
INSERT INTO [cities] ([state], [city]) VALUES ('State6', 'OCity1');
INSERT INTO [cities] ([state], [city]) VALUES ('State6', 'SCity2');
INSERT INTO [cities] ([state], [city]) VALUES ('State6', 'OCity3');
INSERT INTO [cities] ([state], [city]) VALUES ('State6', 'SCity4');
```
