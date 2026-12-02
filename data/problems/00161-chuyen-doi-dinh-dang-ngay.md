---
title: "Chuyển đổi định dạng ngày"
slug: "chuyen-doi-dinh-dang-ngay"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Days`

| Column Name | Type |
| :--- | :--- |
| day | date |

`day` là cột có giá trị duy nhất (unique) trong bảng này.  
Mỗi dòng lưu thông tin về một ngày cụ thể.

Viết giải pháp SQL để chuyển đổi từng ngày trong bảng `Days` thành chuỗi văn bản theo định dạng:  
`"day_name, month_name day, year"` (ví dụ: `"Tuesday, April 12, 2022"`).  
Lưu ý:
- `day_name`: Tên đầy đủ của thứ trong tuần bằng tiếng Anh (ví dụ: `Monday`, `Tuesday`,...).
- `month_name`: Tên đầy đủ của tháng bằng tiếng Anh (ví dụ: `January`, `April`, `August`,...).
- `day`: Ngày trong tháng, không có số `0` ở đầu (ví dụ: `9`, `12`, `26`).
- `year`: Năm gồm 4 chữ số (ví dụ: `2022`).
- Chuỗi kết quả phân biệt chữ hoa chữ thường (case-sensitive) theo đúng chuẩn tiếng Anh.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Days`:

| day |
| :--- |
| 2022-04-12 |
| 2021-08-09 |
| 2020-06-26 |

#### Kết quả đầu ra (Output):

| day |
| :--- |
| Tuesday, April 12, 2022 |
| Monday, August 9, 2021 |
| Friday, June 26, 2020 |

#### Giải thích:

- `2022-04-12` là Thứ Ba, ngày 12 tháng 4 năm 2022 -> `Tuesday, April 12, 2022`.
- `2021-08-09` là Thứ Hai, ngày 9 tháng 8 năm 2021 -> `Monday, August 9, 2021`.
- `2020-06-26` là Thứ Sáu, ngày 26 tháng 6 năm 2020 -> `Friday, June 26, 2020`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DATE_FORMAT(day, '%W, %M %e, %Y') AS day
FROM Days;
```

```sql:solution:mssql
SELECT FORMAT(day, 'dddd, MMMM d, yyyy', 'en-US') AS day
FROM [Days];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Days (
    day DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Days')
CREATE TABLE [Days] (
    [day] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Days (day) VALUES ('2022-04-12');
INSERT INTO Days (day) VALUES ('2021-08-09');
INSERT INTO Days (day) VALUES ('2020-06-26');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Days] ([day]) VALUES ('2022-04-12');
INSERT INTO [Days] ([day]) VALUES ('2021-08-09');
INSERT INTO [Days] ([day]) VALUES ('2020-06-26');
```

```testcase:002-sample:sample:mysql
INSERT INTO Days (day) VALUES ('2017-01-01');
INSERT INTO Days (day) VALUES ('2018-02-02');
INSERT INTO Days (day) VALUES ('2019-03-03');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Days] ([day]) VALUES ('2017-01-01');
INSERT INTO [Days] ([day]) VALUES ('2018-02-02');
INSERT INTO [Days] ([day]) VALUES ('2019-03-03');
```

```testcase:003-sample:sample:mysql
INSERT INTO Days (day) VALUES ('2000-02-29');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Days] ([day]) VALUES ('2000-02-29');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('1990-01-01');
INSERT INTO Days (day) VALUES ('1995-12-31');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('1990-01-01');
INSERT INTO [Days] ([day]) VALUES ('1995-12-31');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2024-02-29');
INSERT INTO Days (day) VALUES ('2023-02-28');
INSERT INTO Days (day) VALUES ('2020-01-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2024-02-29');
INSERT INTO [Days] ([day]) VALUES ('2023-02-28');
INSERT INTO [Days] ([day]) VALUES ('2020-01-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2015-05-01');
INSERT INTO Days (day) VALUES ('2016-07-04');
INSERT INTO Days (day) VALUES ('2017-09-02');
INSERT INTO Days (day) VALUES ('2018-11-11');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2015-05-01');
INSERT INTO [Days] ([day]) VALUES ('2016-07-04');
INSERT INTO [Days] ([day]) VALUES ('2017-09-02');
INSERT INTO [Days] ([day]) VALUES ('2018-11-11');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2022-12-25');
INSERT INTO Days (day) VALUES ('2023-01-01');
INSERT INTO Days (day) VALUES ('2023-12-31');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2022-12-25');
INSERT INTO [Days] ([day]) VALUES ('2023-01-01');
INSERT INTO [Days] ([day]) VALUES ('2023-12-31');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2021-03-08');
INSERT INTO Days (day) VALUES ('2021-10-20');
INSERT INTO Days (day) VALUES ('2021-11-20');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2021-03-08');
INSERT INTO [Days] ([day]) VALUES ('2021-10-20');
INSERT INTO [Days] ([day]) VALUES ('2021-11-20');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('1980-04-30');
INSERT INTO Days (day) VALUES ('1985-05-01');
INSERT INTO Days (day) VALUES ('1999-09-09');
INSERT INTO Days (day) VALUES ('2005-05-05');
INSERT INTO Days (day) VALUES ('2010-10-10');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('1980-04-30');
INSERT INTO [Days] ([day]) VALUES ('1985-05-01');
INSERT INTO [Days] ([day]) VALUES ('1999-09-09');
INSERT INTO [Days] ([day]) VALUES ('2005-05-05');
INSERT INTO [Days] ([day]) VALUES ('2010-10-10');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2025-01-01');
INSERT INTO Days (day) VALUES ('2025-06-15');
INSERT INTO Days (day) VALUES ('2025-12-25');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2025-01-01');
INSERT INTO [Days] ([day]) VALUES ('2025-06-15');
INSERT INTO [Days] ([day]) VALUES ('2025-12-25');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2001-07-07');
INSERT INTO Days (day) VALUES ('2002-08-08');
INSERT INTO Days (day) VALUES ('2003-09-09');
INSERT INTO Days (day) VALUES ('2004-10-10');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2001-07-07');
INSERT INTO [Days] ([day]) VALUES ('2002-08-08');
INSERT INTO [Days] ([day]) VALUES ('2003-09-09');
INSERT INTO [Days] ([day]) VALUES ('2004-10-10');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('1900-01-01');
INSERT INTO Days (day) VALUES ('1950-06-01');
INSERT INTO Days (day) VALUES ('1975-04-30');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('1900-01-01');
INSERT INTO [Days] ([day]) VALUES ('1950-06-01');
INSERT INTO [Days] ([day]) VALUES ('1975-04-30');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2020-07-01');
INSERT INTO Days (day) VALUES ('2020-07-02');
INSERT INTO Days (day) VALUES ('2020-07-03');
INSERT INTO Days (day) VALUES ('2020-07-04');
INSERT INTO Days (day) VALUES ('2020-07-05');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2020-07-01');
INSERT INTO [Days] ([day]) VALUES ('2020-07-02');
INSERT INTO [Days] ([day]) VALUES ('2020-07-03');
INSERT INTO [Days] ([day]) VALUES ('2020-07-04');
INSERT INTO [Days] ([day]) VALUES ('2020-07-05');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2011-11-11');
INSERT INTO Days (day) VALUES ('2012-12-12');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2011-11-11');
INSERT INTO [Days] ([day]) VALUES ('2012-12-12');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2019-06-01');
INSERT INTO Days (day) VALUES ('2019-06-02');
INSERT INTO Days (day) VALUES ('2019-06-03');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2019-06-01');
INSERT INTO [Days] ([day]) VALUES ('2019-06-02');
INSERT INTO [Days] ([day]) VALUES ('2019-06-03');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2013-04-01');
INSERT INTO Days (day) VALUES ('2014-04-01');
INSERT INTO Days (day) VALUES ('2015-04-01');
INSERT INTO Days (day) VALUES ('2016-04-01');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2013-04-01');
INSERT INTO [Days] ([day]) VALUES ('2014-04-01');
INSERT INTO [Days] ([day]) VALUES ('2015-04-01');
INSERT INTO [Days] ([day]) VALUES ('2016-04-01');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2008-08-08');
INSERT INTO Days (day) VALUES ('2018-08-08');
INSERT INTO Days (day) VALUES ('2028-08-08');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2008-08-08');
INSERT INTO [Days] ([day]) VALUES ('2018-08-08');
INSERT INTO [Days] ([day]) VALUES ('2028-08-08');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2020-03-01');
INSERT INTO Days (day) VALUES ('2020-03-02');
INSERT INTO Days (day) VALUES ('2020-03-03');
INSERT INTO Days (day) VALUES ('2020-03-04');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2020-03-01');
INSERT INTO [Days] ([day]) VALUES ('2020-03-02');
INSERT INTO [Days] ([day]) VALUES ('2020-03-03');
INSERT INTO [Days] ([day]) VALUES ('2020-03-04');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2022-09-01');
INSERT INTO Days (day) VALUES ('2022-09-02');
INSERT INTO Days (day) VALUES ('2022-09-03');
INSERT INTO Days (day) VALUES ('2022-09-04');
INSERT INTO Days (day) VALUES ('2022-09-05');
INSERT INTO Days (day) VALUES ('2022-09-06');
INSERT INTO Days (day) VALUES ('2022-09-07');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2022-09-01');
INSERT INTO [Days] ([day]) VALUES ('2022-09-02');
INSERT INTO [Days] ([day]) VALUES ('2022-09-03');
INSERT INTO [Days] ([day]) VALUES ('2022-09-04');
INSERT INTO [Days] ([day]) VALUES ('2022-09-05');
INSERT INTO [Days] ([day]) VALUES ('2022-09-06');
INSERT INTO [Days] ([day]) VALUES ('2022-09-07');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2023-05-15');
INSERT INTO Days (day) VALUES ('2023-05-16');
INSERT INTO Days (day) VALUES ('2023-05-17');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2023-05-15');
INSERT INTO [Days] ([day]) VALUES ('2023-05-16');
INSERT INTO [Days] ([day]) VALUES ('2023-05-17');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('1998-10-01');
INSERT INTO Days (day) VALUES ('1998-10-02');
INSERT INTO Days (day) VALUES ('1998-10-03');
INSERT INTO Days (day) VALUES ('1998-10-04');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('1998-10-01');
INSERT INTO [Days] ([day]) VALUES ('1998-10-02');
INSERT INTO [Days] ([day]) VALUES ('1998-10-03');
INSERT INTO [Days] ([day]) VALUES ('1998-10-04');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2010-01-10');
INSERT INTO Days (day) VALUES ('2010-02-20');
INSERT INTO Days (day) VALUES ('2010-03-30');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2010-01-10');
INSERT INTO [Days] ([day]) VALUES ('2010-02-20');
INSERT INTO [Days] ([day]) VALUES ('2010-03-30');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2024-01-01');
INSERT INTO Days (day) VALUES ('2024-04-01');
INSERT INTO Days (day) VALUES ('2024-07-01');
INSERT INTO Days (day) VALUES ('2024-10-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2024-01-01');
INSERT INTO [Days] ([day]) VALUES ('2024-04-01');
INSERT INTO [Days] ([day]) VALUES ('2024-07-01');
INSERT INTO [Days] ([day]) VALUES ('2024-10-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Days (day) VALUES ('2022-01-01');
INSERT INTO Days (day) VALUES ('2022-02-01');
INSERT INTO Days (day) VALUES ('2022-03-01');
INSERT INTO Days (day) VALUES ('2022-04-01');
INSERT INTO Days (day) VALUES ('2022-05-01');
INSERT INTO Days (day) VALUES ('2022-06-01');
INSERT INTO Days (day) VALUES ('2022-07-01');
INSERT INTO Days (day) VALUES ('2022-08-01');
INSERT INTO Days (day) VALUES ('2022-09-01');
INSERT INTO Days (day) VALUES ('2022-10-01');
INSERT INTO Days (day) VALUES ('2022-11-01');
INSERT INTO Days (day) VALUES ('2022-12-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Days] ([day]) VALUES ('2022-01-01');
INSERT INTO [Days] ([day]) VALUES ('2022-02-01');
INSERT INTO [Days] ([day]) VALUES ('2022-03-01');
INSERT INTO [Days] ([day]) VALUES ('2022-04-01');
INSERT INTO [Days] ([day]) VALUES ('2022-05-01');
INSERT INTO [Days] ([day]) VALUES ('2022-06-01');
INSERT INTO [Days] ([day]) VALUES ('2022-07-01');
INSERT INTO [Days] ([day]) VALUES ('2022-08-01');
INSERT INTO [Days] ([day]) VALUES ('2022-09-01');
INSERT INTO [Days] ([day]) VALUES ('2022-10-01');
INSERT INTO [Days] ([day]) VALUES ('2022-11-01');
INSERT INTO [Days] ([day]) VALUES ('2022-12-01');
```
