---
title: "Tìm các thành phố đắt đỏ"
slug: "tim-cac-thanh-pho-dat-do"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Listings`

| Column Name | Type |
| :--- | :--- |
| listing_id | int |
| city | varchar |
| price | int |

`listing_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã bất động sản `listing_id`, tên thành phố `city` và giá bán `price`.

Viết một giải pháp SQL để tìm các **thành phố** có **giá nhà trung bình** cao hơn **giá nhà trung bình toàn quốc** (trung bình của tất cả các tin đăng trong bảng `Listings`).

Trả về bảng kết quả gồm cột `city` được sắp xếp theo tên thành phố **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Listings`:

| listing_id | city | price |
| :--- | :--- | :--- |
| 113 | LosAngeles | 7560386 |
| 136 | SanFrancisco | 2380268 |
| 92 | Chicago | 9807795 |
| 17 | NewYork | 9390310 |
| 115 | NewYork | 8511496 |
| 35 | SanFrancisco | 6991725 |
| 15 | NewYork | 567087 |
| 160 | Chicago | 6833885 |
| 140 | Chicago | 6023395 |

#### Kết quả đầu ra (Output):

| city |
| :--- |
| Chicago |
| LosAngeles |

#### Giải thích:

- Giá trung bình toàn quốc là: `(7560386 + 2380268 + 9807795 + 9390310 + 8511496 + 6991725 + 567087 + 6833885 + 6023395) / 9 = 6451816.33`.
- Giá trung bình của từng thành phố:
  - `Chicago`: `(9807795 + 6833885 + 6023395) / 3 = 7555025.00` (lớn hơn trung bình toàn quốc).
  - `LosAngeles`: `7560386.00` (lớn hơn trung bình toàn quốc).
  - `SanFrancisco`: `(2380268 + 6991725) / 2 = 4685996.50` (thấp hơn).
  - `NewYork`: `(9390310 + 8511496 + 567087) / 3 = 6156297.67` (thấp hơn).
Kết quả trả về `Chicago` và `LosAngeles` theo thứ tự bảng chữ cái.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT city
FROM Listings
GROUP BY city
HAVING AVG(price) > (SELECT AVG(price) FROM Listings)
ORDER BY city ASC;
```

```sql:solution:mssql
SELECT [city]
FROM [Listings]
GROUP BY [city]
HAVING AVG(1.0 * [price]) > (SELECT AVG(1.0 * [price]) FROM [Listings])
ORDER BY [city] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Listings (
    listing_id INT,
    city VARCHAR(50),
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Listings')
CREATE TABLE [Listings] (
    [listing_id] INT,
    [city] VARCHAR(50),
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (113, 'LosAngeles', 7560386);
INSERT INTO Listings (listing_id, city, price) VALUES (136, 'SanFrancisco', 2380268);
INSERT INTO Listings (listing_id, city, price) VALUES (92, 'Chicago', 9807795);
INSERT INTO Listings (listing_id, city, price) VALUES (17, 'NewYork', 9390310);
INSERT INTO Listings (listing_id, city, price) VALUES (115, 'NewYork', 8511496);
INSERT INTO Listings (listing_id, city, price) VALUES (35, 'SanFrancisco', 6991725);
INSERT INTO Listings (listing_id, city, price) VALUES (15, 'NewYork', 567087);
INSERT INTO Listings (listing_id, city, price) VALUES (160, 'Chicago', 6833885);
INSERT INTO Listings (listing_id, city, price) VALUES (140, 'Chicago', 6023395);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (113, 'LosAngeles', 7560386);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (136, 'SanFrancisco', 2380268);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (92, 'Chicago', 9807795);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (17, 'NewYork', 9390310);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (115, 'NewYork', 8511496);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (35, 'SanFrancisco', 6991725);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (15, 'NewYork', 567087);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (160, 'Chicago', 6833885);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (140, 'Chicago', 6023395);
```

```testcase:002-sample:sample:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Hanoi', 100);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Saigon', 300);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Hanoi', 100);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Saigon', 300);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Hanoi', 500);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Hanoi', 500);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'CityA', 100);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'CityB', 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'CityA', 100);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'CityB', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1300);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 2600);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 560);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1500);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 2980);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1300);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 2600);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 560);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1500);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 2980);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1350);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 2700);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 570);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1550);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3060);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1350);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 2700);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 570);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1550);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3060);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1400);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 2800);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 580);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1600);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3140);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1400);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 2800);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 580);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1600);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3140);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1450);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 2900);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 590);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1650);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3220);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1450);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 2900);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 590);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1650);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3220);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1500);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3000);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 600);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1700);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3300);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1500);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3000);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 600);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1700);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3300);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1550);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3100);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 610);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1750);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3380);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1550);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3100);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 610);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1750);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3380);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1600);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3200);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 620);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1800);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3460);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1600);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3200);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 620);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1800);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3460);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1650);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3300);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 630);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1850);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3540);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1650);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3300);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 630);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1850);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3540);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1700);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3400);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 640);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1900);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3620);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1700);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3400);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 640);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1900);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3620);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1750);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3500);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 650);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 1950);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3700);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1750);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3500);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 650);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 1950);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3700);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1800);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3600);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 660);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2000);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3780);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1800);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3600);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 660);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2000);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3780);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1850);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3700);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 670);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2050);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3860);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1850);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3700);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 670);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2050);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3860);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1900);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3800);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 680);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2100);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 3940);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1900);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3800);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 680);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2100);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 3940);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 1950);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 3900);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 690);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2150);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4020);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 1950);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 3900);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 690);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2150);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4020);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 2000);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 4000);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 700);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2200);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4100);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 2000);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 4000);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 700);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2200);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4100);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 2050);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 4100);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 710);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2250);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4180);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 2050);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 4100);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 710);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2250);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4180);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 2100);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 4200);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 720);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2300);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4260);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 2100);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 4200);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 720);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2300);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4260);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 2150);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 4300);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 730);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2350);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4340);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 2150);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 4300);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 730);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2350);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4340);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 2200);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 4400);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 740);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2400);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4420);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 2200);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 4400);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 740);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2400);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4420);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Listings (listing_id, city, price) VALUES (1, 'Alpha', 2250);
INSERT INTO Listings (listing_id, city, price) VALUES (2, 'Beta', 4500);
INSERT INTO Listings (listing_id, city, price) VALUES (3, 'Gamma', 750);
INSERT INTO Listings (listing_id, city, price) VALUES (4, 'Alpha', 2450);
INSERT INTO Listings (listing_id, city, price) VALUES (5, 'Beta', 4500);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (1, 'Alpha', 2250);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (2, 'Beta', 4500);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (3, 'Gamma', 750);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (4, 'Alpha', 2450);
INSERT INTO [Listings] ([listing_id], [city], [price]) VALUES (5, 'Beta', 4500);
```
