---
title: "Truy vấn giá trị hiện tại ròng"
slug: "truy-van-gia-tri-hien-tai-rong"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "LEFT JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `NPV`

| Column Name | Type |
| :--- | :--- |
| id | int |
| year | int |
| npv | int |

Tổ hợp `(id, year)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về mã tồn kho `id`, năm `year` và giá trị hiện tại ròng (`npv - net present value`) tương ứng.

Bảng: `Queries`

| Column Name | Type |
| :--- | :--- |
| id | int |
| year | int |

Tổ hợp `(id, year)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các truy vấn `(id, year)` cần tìm giá trị `npv`.

Viết giải pháp SQL để tìm giá trị `npv` cho từng truy vấn trong bảng `Queries`.  
Nếu một truy vấn `(id, year)` không có bản ghi tương ứng trong bảng `NPV`, hãy đặt giá trị `npv` bằng `0`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `NPV`:

| id | year | npv |
| :--- | :--- | :--- |
| 1 | 2018 | 100 |
| 7 | 2020 | 30 |
| 13 | 2019 | 40 |
| 1 | 2019 | 113 |
| 2 | 2008 | 121 |
| 3 | 2009 | 12 |
| 11 | 2020 | 99 |
| 7 | 2019 | 0 |

Bảng `Queries`:

| id | year |
| :--- | :--- |
| 1 | 2019 |
| 2 | 2008 |
| 3 | 2009 |
| 7 | 2018 |
| 7 | 2019 |
| 7 | 2020 |
| 13 | 2019 |

#### Kết quả đầu ra (Output):

| id | year | npv |
| :--- | :--- | :--- |
| 1 | 2019 | 113 |
| 2 | 2008 | 121 |
| 3 | 2009 | 12 |
| 7 | 2018 | 0 |
| 7 | 2019 | 0 |
| 7 | 2020 | 30 |
| 13 | 2019 | 40 |

#### Giải thích:

- Truy vấn (7, 2018) không có trong bảng NPV nên npv được gán bằng 0.
- Các truy vấn còn lại lấy giá trị npv tương ứng từ bảng NPV.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    q.id,
    q.year,
    IFNULL(n.npv, 0) AS npv
FROM Queries q
LEFT JOIN NPV n ON q.id = n.id AND q.year = n.year;
```

```sql:solution:mssql
SELECT
    q.[id],
    q.[year],
    COALESCE(n.[npv], 0) AS npv
FROM [Queries] q
LEFT JOIN [NPV] n ON q.[id] = n.[id] AND q.[year] = n.[year];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS NPV (
    id INT,
    year INT,
    npv INT
);

CREATE TABLE IF NOT EXISTS Queries (
    id INT,
    year INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'NPV')
CREATE TABLE [NPV] (
    [id] INT,
    [year] INT,
    [npv] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Queries')
CREATE TABLE [Queries] (
    [id] INT,
    [year] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2018', '100');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2020', '30');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2019', '40');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2019', '113');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2008', '121');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2009', '21');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2020', '99');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2019', '0');

INSERT INTO Queries (id, year) VALUES ('1', '2019');

INSERT INTO Queries (id, year) VALUES ('2', '2008');

INSERT INTO Queries (id, year) VALUES ('3', '2009');

INSERT INTO Queries (id, year) VALUES ('7', '2018');

INSERT INTO Queries (id, year) VALUES ('7', '2019');

INSERT INTO Queries (id, year) VALUES ('7', '2020');

INSERT INTO Queries (id, year) VALUES ('13', '2019');
```

```testcase:001-sample:sample:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2018, 100);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2020, 30);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2019, 40);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2019, 113);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2008, 121);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2009, 21);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2020, 99);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2019, 0);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2008);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2009);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (13, 2019);
```

```testcase:002-sample:sample:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2018', '100');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2018', '100');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2020', '30');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2020', '30');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2019', '40');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2019', '40');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2019', '113');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2019', '113');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2008', '121');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2008', '121');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2009', '21');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2009', '21');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2020', '99');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2020', '99');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2019', '0');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2019', '0');

INSERT INTO Queries (id, year) VALUES ('1', '2019');

INSERT INTO Queries (id, year) VALUES ('1', '2019');

INSERT INTO Queries (id, year) VALUES ('2', '2008');

INSERT INTO Queries (id, year) VALUES ('2', '2008');

INSERT INTO Queries (id, year) VALUES ('3', '2009');

INSERT INTO Queries (id, year) VALUES ('3', '2009');

INSERT INTO Queries (id, year) VALUES ('7', '2018');

INSERT INTO Queries (id, year) VALUES ('7', '2018');

INSERT INTO Queries (id, year) VALUES ('7', '2019');

INSERT INTO Queries (id, year) VALUES ('7', '2019');

INSERT INTO Queries (id, year) VALUES ('7', '2020');

INSERT INTO Queries (id, year) VALUES ('7', '2020');

INSERT INTO Queries (id, year) VALUES ('13', '2019');

INSERT INTO Queries (id, year) VALUES ('13', '2019');
```

```testcase:002-sample:sample:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2018, 100);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2018, 100);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2020, 30);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2020, 30);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2019, 40);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2019, 40);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2019, 113);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2019, 113);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2008, 121);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2008, 121);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2009, 21);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2009, 21);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2020, 99);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2020, 99);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2019, 0);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2019, 0);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2008);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2008);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2009);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2009);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (13, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (13, 2019);
```

```testcase:003-sample:sample:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2018', '100');
```

```testcase:003-sample:sample:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2018, 100);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2020', '500');

INSERT INTO Queries (id, year) VALUES ('1', '2020');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2020, 500);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2020);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2020', '500');

INSERT INTO Queries (id, year) VALUES ('1', '2021');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2020, 500);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2021);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Queries (id, year) VALUES ('1', '2019');

INSERT INTO Queries (id, year) VALUES ('2', '2020');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Queries] ([id], [year]) VALUES (1, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2020);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2019', '10');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2020', '20');

INSERT INTO Queries (id, year) VALUES ('1', '2019');

INSERT INTO Queries (id, year) VALUES ('2', '2020');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2019, 10);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2020, 20);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2020);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('1', '2020', '0');

INSERT INTO Queries (id, year) VALUES ('1', '2020');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2020, 0);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2020);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('20', '2024', '784');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2022', '781');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2017', '434');

INSERT INTO NPV (id, year, npv) VALUES ('18', '2016', '256');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2024', '35');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2020', '194');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2024', '198');

INSERT INTO Queries (id, year) VALUES ('5', '2018');

INSERT INTO Queries (id, year) VALUES ('10', '2017');

INSERT INTO Queries (id, year) VALUES ('3', '2022');

INSERT INTO Queries (id, year) VALUES ('9', '2020');

INSERT INTO Queries (id, year) VALUES ('18', '2016');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2024, 784);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2022, 781);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2017, 434);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2016, 256);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2024, 35);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2020, 194);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2024, 198);

INSERT INTO [Queries] ([id], [year]) VALUES (5, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (10, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (9, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (18, 2016);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('14', '2021', '876');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2016', '627');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2021', '941');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2019', '944');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2021', '749');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2017', '239');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2024', '96');

INSERT INTO NPV (id, year, npv) VALUES ('20', '2022', '927');

INSERT INTO Queries (id, year) VALUES ('22', '2018');

INSERT INTO Queries (id, year) VALUES ('16', '2022');

INSERT INTO Queries (id, year) VALUES ('18', '2023');

INSERT INTO Queries (id, year) VALUES ('10', '2017');

INSERT INTO Queries (id, year) VALUES ('8', '2024');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2021, 876);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2016, 627);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2021, 941);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2019, 944);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2021, 749);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2017, 239);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2024, 96);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2022, 927);

INSERT INTO [Queries] ([id], [year]) VALUES (22, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (16, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (18, 2023);

INSERT INTO [Queries] ([id], [year]) VALUES (10, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (8, 2024);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('4', '2025', '514');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2019', '13');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2021', '970');

INSERT INTO NPV (id, year, npv) VALUES ('18', '2024', '291');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2021', '394');

INSERT INTO NPV (id, year, npv) VALUES ('12', '2025', '940');

INSERT INTO NPV (id, year, npv) VALUES ('19', '2023', '885');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2021', '140');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2022', '812');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2024', '687');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2016', '298');

INSERT INTO NPV (id, year, npv) VALUES ('5', '2017', '68');

INSERT INTO NPV (id, year, npv) VALUES ('5', '2015', '902');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2018', '312');

INSERT INTO Queries (id, year) VALUES ('5', '2022');

INSERT INTO Queries (id, year) VALUES ('5', '2015');

INSERT INTO Queries (id, year) VALUES ('17', '2024');

INSERT INTO Queries (id, year) VALUES ('14', '2022');

INSERT INTO Queries (id, year) VALUES ('12', '2025');

INSERT INTO Queries (id, year) VALUES ('19', '2023');

INSERT INTO Queries (id, year) VALUES ('15', '2024');

INSERT INTO Queries (id, year) VALUES ('14', '2024');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2025, 514);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2019, 13);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2021, 970);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2024, 291);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2021, 394);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (12, 2025, 940);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (19, 2023, 885);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2021, 140);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2022, 812);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2024, 687);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2016, 298);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (5, 2017, 68);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (5, 2015, 902);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2018, 312);

INSERT INTO [Queries] ([id], [year]) VALUES (5, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (5, 2015);

INSERT INTO [Queries] ([id], [year]) VALUES (17, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (12, 2025);

INSERT INTO [Queries] ([id], [year]) VALUES (19, 2023);

INSERT INTO [Queries] ([id], [year]) VALUES (15, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2024);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('2', '2016', '71');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2024', '682');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2025', '465');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2015', '800');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2018', '880');

INSERT INTO NPV (id, year, npv) VALUES ('12', '2019', '332');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2015', '27');

INSERT INTO Queries (id, year) VALUES ('6', '2017');

INSERT INTO Queries (id, year) VALUES ('8', '2023');

INSERT INTO Queries (id, year) VALUES ('2', '2016');

INSERT INTO Queries (id, year) VALUES ('5', '2024');

INSERT INTO Queries (id, year) VALUES ('2', '2023');

INSERT INTO Queries (id, year) VALUES ('15', '2025');

INSERT INTO Queries (id, year) VALUES ('19', '2020');

INSERT INTO Queries (id, year) VALUES ('12', '2017');

INSERT INTO Queries (id, year) VALUES ('7', '2018');

INSERT INTO Queries (id, year) VALUES ('12', '2019');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2016, 71);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2024, 682);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2025, 465);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2015, 800);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2018, 880);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (12, 2019, 332);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2015, 27);

INSERT INTO [Queries] ([id], [year]) VALUES (6, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (8, 2023);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2016);

INSERT INTO [Queries] ([id], [year]) VALUES (5, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2023);

INSERT INTO [Queries] ([id], [year]) VALUES (15, 2025);

INSERT INTO [Queries] ([id], [year]) VALUES (19, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (12, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (12, 2019);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('13', '2021', '631');

INSERT INTO NPV (id, year, npv) VALUES ('4', '2015', '40');

INSERT INTO NPV (id, year, npv) VALUES ('4', '2024', '482');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2025', '840');

INSERT INTO Queries (id, year) VALUES ('7', '2025');

INSERT INTO Queries (id, year) VALUES ('4', '2024');

INSERT INTO Queries (id, year) VALUES ('15', '2019');

INSERT INTO Queries (id, year) VALUES ('16', '2021');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2021, 631);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2015, 40);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2024, 482);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2025, 840);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2025);

INSERT INTO [Queries] ([id], [year]) VALUES (4, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (15, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (16, 2021);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('2', '2015', '765');

INSERT INTO NPV (id, year, npv) VALUES ('12', '2022', '158');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2020', '334');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2019', '805');

INSERT INTO NPV (id, year, npv) VALUES ('17', '2021', '580');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2016', '202');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2022', '900');

INSERT INTO NPV (id, year, npv) VALUES ('16', '2021', '525');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2020', '619');

INSERT INTO Queries (id, year) VALUES ('14', '2019');

INSERT INTO Queries (id, year) VALUES ('10', '2020');

INSERT INTO Queries (id, year) VALUES ('13', '2020');

INSERT INTO Queries (id, year) VALUES ('2', '2020');

INSERT INTO Queries (id, year) VALUES ('16', '2020');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2015, 765);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (12, 2022, 158);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2020, 334);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2019, 805);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (17, 2021, 580);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2016, 202);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2022, 900);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (16, 2021, 525);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2020, 619);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (10, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (13, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (16, 2020);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('20', '2015', '246');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2022', '270');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2021', '526');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2017', '406');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2021', '423');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2016', '501');

INSERT INTO NPV (id, year, npv) VALUES ('18', '2015', '444');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2023', '172');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2021', '848');

INSERT INTO NPV (id, year, npv) VALUES ('5', '2020', '767');

INSERT INTO NPV (id, year, npv) VALUES ('15', '2025', '472');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2024', '486');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2016', '8');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2017', '20');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2019', '295');

INSERT INTO Queries (id, year) VALUES ('14', '2023');

INSERT INTO Queries (id, year) VALUES ('20', '2015');

INSERT INTO Queries (id, year) VALUES ('6', '2021');

INSERT INTO Queries (id, year) VALUES ('20', '2022');

INSERT INTO Queries (id, year) VALUES ('11', '2021');

INSERT INTO Queries (id, year) VALUES ('18', '2015');

INSERT INTO Queries (id, year) VALUES ('9', '2019');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2015, 246);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2022, 270);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2021, 526);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2017, 406);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2021, 423);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2016, 501);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2015, 444);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2023, 172);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2021, 848);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (5, 2020, 767);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (15, 2025, 472);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2024, 486);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2016, 8);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2017, 20);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2019, 295);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2023);

INSERT INTO [Queries] ([id], [year]) VALUES (20, 2015);

INSERT INTO [Queries] ([id], [year]) VALUES (6, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (20, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (11, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (18, 2015);

INSERT INTO [Queries] ([id], [year]) VALUES (9, 2019);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('11', '2021', '131');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2015', '377');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2023', '674');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2015', '356');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2024', '837');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2019', '304');

INSERT INTO NPV (id, year, npv) VALUES ('4', '2025', '836');

INSERT INTO Queries (id, year) VALUES ('6', '2024');

INSERT INTO Queries (id, year) VALUES ('7', '2015');

INSERT INTO Queries (id, year) VALUES ('6', '2015');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2021, 131);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2015, 377);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2023, 674);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2015, 356);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2024, 837);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2019, 304);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2025, 836);

INSERT INTO [Queries] ([id], [year]) VALUES (6, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2015);

INSERT INTO [Queries] ([id], [year]) VALUES (6, 2015);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('20', '2020', '364');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2024', '680');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2021', '590');

INSERT INTO NPV (id, year, npv) VALUES ('4', '2018', '160');

INSERT INTO Queries (id, year) VALUES ('20', '2020');

INSERT INTO Queries (id, year) VALUES ('2', '2024');

INSERT INTO Queries (id, year) VALUES ('14', '2020');

INSERT INTO Queries (id, year) VALUES ('10', '2021');

INSERT INTO Queries (id, year) VALUES ('25', '2018');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2020, 364);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2024, 680);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2021, 590);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2018, 160);

INSERT INTO [Queries] ([id], [year]) VALUES (20, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (10, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (25, 2018);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('2', '2018', '316');

INSERT INTO NPV (id, year, npv) VALUES ('12', '2017', '233');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2023', '311');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2020', '945');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2024', '52');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2017', '195');

INSERT INTO NPV (id, year, npv) VALUES ('20', '2018', '284');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2022', '497');

INSERT INTO NPV (id, year, npv) VALUES ('17', '2018', '17');

INSERT INTO NPV (id, year, npv) VALUES ('15', '2025', '455');

INSERT INTO NPV (id, year, npv) VALUES ('19', '2016', '277');

INSERT INTO NPV (id, year, npv) VALUES ('18', '2017', '394');

INSERT INTO Queries (id, year) VALUES ('18', '2017');

INSERT INTO Queries (id, year) VALUES ('9', '2020');

INSERT INTO Queries (id, year) VALUES ('19', '2016');

INSERT INTO Queries (id, year) VALUES ('2', '2018');

INSERT INTO Queries (id, year) VALUES ('7', '2018');

INSERT INTO Queries (id, year) VALUES ('15', '2025');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2018, 316);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (12, 2017, 233);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2023, 311);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2020, 945);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2024, 52);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2017, 195);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2018, 284);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2022, 497);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (17, 2018, 17);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (15, 2025, 455);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (19, 2016, 277);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2017, 394);

INSERT INTO [Queries] ([id], [year]) VALUES (18, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (9, 2020);

INSERT INTO [Queries] ([id], [year]) VALUES (19, 2016);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (7, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (15, 2025);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('18', '2015', '497');

INSERT INTO NPV (id, year, npv) VALUES ('20', '2017', '158');

INSERT INTO NPV (id, year, npv) VALUES ('16', '2022', '516');

INSERT INTO NPV (id, year, npv) VALUES ('4', '2022', '734');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2020', '28');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2021', '572');

INSERT INTO NPV (id, year, npv) VALUES ('18', '2016', '623');

INSERT INTO Queries (id, year) VALUES ('16', '2022');

INSERT INTO Queries (id, year) VALUES ('18', '2015');

INSERT INTO Queries (id, year) VALUES ('5', '2021');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2015, 497);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2017, 158);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (16, 2022, 516);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2022, 734);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2020, 28);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2021, 572);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2016, 623);

INSERT INTO [Queries] ([id], [year]) VALUES (16, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (18, 2015);

INSERT INTO [Queries] ([id], [year]) VALUES (5, 2021);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('14', '2017', '309');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2015', '648');

INSERT INTO NPV (id, year, npv) VALUES ('17', '2020', '351');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2021', '195');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2017', '974');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2015', '682');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2022', '196');

INSERT INTO Queries (id, year) VALUES ('9', '2015');

INSERT INTO Queries (id, year) VALUES ('8', '2021');

INSERT INTO Queries (id, year) VALUES ('17', '2020');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2017, 309);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2015, 648);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (17, 2020, 351);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2021, 195);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2017, 974);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2015, 682);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2022, 196);

INSERT INTO [Queries] ([id], [year]) VALUES (9, 2015);

INSERT INTO [Queries] ([id], [year]) VALUES (8, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (17, 2020);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('14', '2020', '556');

INSERT INTO NPV (id, year, npv) VALUES ('17', '2021', '426');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2018', '129');

INSERT INTO NPV (id, year, npv) VALUES ('3', '2025', '556');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2024', '694');

INSERT INTO NPV (id, year, npv) VALUES ('14', '2021', '368');

INSERT INTO Queries (id, year) VALUES ('17', '2021');

INSERT INTO Queries (id, year) VALUES ('22', '2017');

INSERT INTO Queries (id, year) VALUES ('2', '2022');

INSERT INTO Queries (id, year) VALUES ('3', '2019');

INSERT INTO Queries (id, year) VALUES ('3', '2018');

INSERT INTO Queries (id, year) VALUES ('5', '2018');

INSERT INTO Queries (id, year) VALUES ('14', '2021');

INSERT INTO Queries (id, year) VALUES ('14', '2020');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2020, 556);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (17, 2021, 426);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2018, 129);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (3, 2025, 556);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2024, 694);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (14, 2021, 368);

INSERT INTO [Queries] ([id], [year]) VALUES (17, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (22, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (5, 2018);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (14, 2020);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('4', '2021', '528');

INSERT INTO NPV (id, year, npv) VALUES ('6', '2017', '38');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2022', '641');

INSERT INTO NPV (id, year, npv) VALUES ('17', '2018', '11');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2016', '955');

INSERT INTO NPV (id, year, npv) VALUES ('13', '2020', '526');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2023', '524');

INSERT INTO NPV (id, year, npv) VALUES ('2', '2025', '799');

INSERT INTO NPV (id, year, npv) VALUES ('8', '2017', '862');

INSERT INTO NPV (id, year, npv) VALUES ('7', '2016', '590');

INSERT INTO Queries (id, year) VALUES ('2', '2025');

INSERT INTO Queries (id, year) VALUES ('4', '2021');

INSERT INTO Queries (id, year) VALUES ('1', '2016');

INSERT INTO Queries (id, year) VALUES ('4', '2024');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2021, 528);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (6, 2017, 38);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2022, 641);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (17, 2018, 11);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2016, 955);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (13, 2020, 526);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2023, 524);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (2, 2025, 799);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (8, 2017, 862);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (7, 2016, 590);

INSERT INTO [Queries] ([id], [year]) VALUES (2, 2025);

INSERT INTO [Queries] ([id], [year]) VALUES (4, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2016);

INSERT INTO [Queries] ([id], [year]) VALUES (4, 2024);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('18', '2019', '249');

INSERT INTO NPV (id, year, npv) VALUES ('19', '2020', '771');

INSERT INTO NPV (id, year, npv) VALUES ('19', '2017', '128');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2025', '820');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2017', '755');

INSERT INTO Queries (id, year) VALUES ('17', '2019');

INSERT INTO Queries (id, year) VALUES ('3', '2021');

INSERT INTO Queries (id, year) VALUES ('1', '2022');

INSERT INTO Queries (id, year) VALUES ('20', '2017');

INSERT INTO Queries (id, year) VALUES ('19', '2017');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (18, 2019, 249);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (19, 2020, 771);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (19, 2017, 128);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2025, 820);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2017, 755);

INSERT INTO [Queries] ([id], [year]) VALUES (17, 2019);

INSERT INTO [Queries] ([id], [year]) VALUES (3, 2021);

INSERT INTO [Queries] ([id], [year]) VALUES (1, 2022);

INSERT INTO [Queries] ([id], [year]) VALUES (20, 2017);

INSERT INTO [Queries] ([id], [year]) VALUES (19, 2017);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO NPV (id, year, npv) VALUES ('20', '2017', '892');

INSERT INTO NPV (id, year, npv) VALUES ('12', '2025', '164');

INSERT INTO NPV (id, year, npv) VALUES ('11', '2016', '363');

INSERT INTO NPV (id, year, npv) VALUES ('10', '2022', '77');

INSERT INTO NPV (id, year, npv) VALUES ('1', '2021', '602');

INSERT INTO NPV (id, year, npv) VALUES ('16', '2025', '993');

INSERT INTO NPV (id, year, npv) VALUES ('16', '2019', '143');

INSERT INTO NPV (id, year, npv) VALUES ('12', '2020', '430');

INSERT INTO NPV (id, year, npv) VALUES ('4', '2022', '779');

INSERT INTO NPV (id, year, npv) VALUES ('9', '2021', '788');

INSERT INTO Queries (id, year) VALUES ('11', '2025');

INSERT INTO Queries (id, year) VALUES ('9', '2024');

INSERT INTO Queries (id, year) VALUES ('12', '2024');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [NPV] ([id], [year], [npv]) VALUES (20, 2017, 892);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (12, 2025, 164);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (11, 2016, 363);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (10, 2022, 77);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (1, 2021, 602);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (16, 2025, 993);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (16, 2019, 143);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (12, 2020, 430);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (4, 2022, 779);

INSERT INTO [NPV] ([id], [year], [npv]) VALUES (9, 2021, 788);

INSERT INTO [Queries] ([id], [year]) VALUES (11, 2025);

INSERT INTO [Queries] ([id], [year]) VALUES (9, 2024);

INSERT INTO [Queries] ([id], [year]) VALUES (12, 2024);
```
