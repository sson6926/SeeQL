---
title: "Kết hợp hai bảng"
slug: "ket-hop-hai-bang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Person`

| Column Name | Type |
| :--- | :--- |
| personId | int |
| lastName | varchar |
| firstName | varchar |

`personId` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về mã định danh (ID) cùng họ và tên của một số người.

Bảng: `Address`

| Column Name | Type |
| :--- | :--- |
| addressId | int |
| personId | int |
| city | varchar |
| state | varchar |

`addressId` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về thành phố và tiểu bang của một người có mã ID = `personId`.

Viết truy vấn SQL để báo cáo thông tin tên (`firstName`), họ (`lastName`), thành phố (`city`), và tiểu bang (`state`) của từng người trong bảng `Person`. Nếu địa chỉ của `personId` không tồn tại trong bảng `Address`, hiển thị giá trị `null`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Person`:

| personId | lastName | firstName |
| :--- | :--- | :--- |
| 1 | Wang | Allen |
| 2 | Alice | Bob |

Bảng `Address`:

| addressId | personId | city | state |
| :--- | :--- | :--- | :--- |
| 1 | 2 | New York City | New York |
| 2 | 3 | Leetcode | California |

#### Kết quả đầu ra (Output):

| firstName | lastName | city | state |
| :--- | :--- | :--- | :--- |
| Allen | Wang | null | null |
| Bob | Alice | New York City | New York |

#### Giải thích:

Người có `personId = 1` không có thông tin địa chỉ trong bảng `Address`, vì vậy cột `city` và `state` hiển thị `null`.  
Người có `personId = 2` có địa chỉ tương ứng trong bảng `Address` là New York City, New York.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT p.firstName, p.lastName, a.city, a.state
FROM Person p
LEFT JOIN Address a ON p.personId = a.personId;
```

```sql:solution:mssql
SELECT p.[firstName], p.[lastName], a.[city], a.[state]
FROM [Person] p
LEFT JOIN [Address] a ON p.[personId] = a.[personId];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Person (
    personId INT,
    firstName VARCHAR(255),
    lastName VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS Address (
    addressId INT,
    personId INT,
    city VARCHAR(255),
    state VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Person')
CREATE TABLE [Person] (
    [personId] INT,
    [firstName] VARCHAR(255),
    [lastName] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Address')
CREATE TABLE [Address] (
    [addressId] INT,
    [personId] INT,
    [city] VARCHAR(255),
    [state] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');

insert into Person (personId, lastName, firstName) values ('2', 'Alice', 'Bob');

insert into Address (addressId, personId, city, state) values ('1', '2', 'New York City', 'New York');

insert into Address (addressId, personId, city, state) values ('2', '3', 'Leetcode', 'California');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');

INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (2, 'Alice', 'Bob');

INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 2, 'New York City', 'New York');

INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (2, 3, 'Leetcode', 'California');
```

```testcase:002-sample:sample:mysql
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');

insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');

insert into Person (personId, lastName, firstName) values ('2', 'Alice', 'Bob');

insert into Person (personId, lastName, firstName) values ('2', 'Alice', 'Bob');

insert into Address (addressId, personId, city, state) values ('1', '2', 'New York City', 'New York');

insert into Address (addressId, personId, city, state) values ('1', '2', 'New York City', 'New York');

insert into Address (addressId, personId, city, state) values ('2', '3', 'Leetcode', 'California');

insert into Address (addressId, personId, city, state) values ('2', '3', 'Leetcode', 'California');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');

INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');

INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (2, 'Alice', 'Bob');

INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (2, 'Alice', 'Bob');

INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 2, 'New York City', 'New York');

INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 2, 'New York City', 'New York');

INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (2, 3, 'Leetcode', 'California');

INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (2, 3, 'Leetcode', 'California');
```

```testcase:003-sample:sample:mysql
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('1', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('14', '13', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('5', '45', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('40', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('31', '3', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('23', '1', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('11', '30', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('1', '32', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('42', '39', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('31', '24', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('25', '35', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('47', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('44', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('6', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('24', '19', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('5', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('45', '19', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('2', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('3', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('50', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('34', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('47', 'Wang', 'Allen');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (14, 13, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (5, 45, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (40, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (31, 3, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (23, 1, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (11, 30, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 32, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (42, 39, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (31, 24, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (25, 35, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (47, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (44, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 19, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (5, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (45, 19, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (2, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (3, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (50, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (34, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (47, 'Wang', 'Allen');
```

```testcase:006-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('26', '32', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('21', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('32', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('49', 'Wang', 'Allen');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (26, 32, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (32, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (49, 'Wang', 'Allen');
```

```testcase:007-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('51', '20', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('8', '42', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('1', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('11', '47', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('52', '4', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('14', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('37', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('6', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('18', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('39', '15', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('40', '39', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('35', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('7', '32', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('12', '8', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('21', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('36', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('32', '12', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('17', '51', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('45', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('10', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('47', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('21', 'Wang', 'Allen');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (51, 20, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (8, 42, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (11, 47, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (52, 4, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (14, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (37, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (18, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (39, 15, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (40, 39, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (35, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (7, 32, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (12, 8, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (36, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (32, 12, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (17, 51, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (45, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (10, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (47, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Wang', 'Allen');
```

```testcase:008-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('10', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('41', '17', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('38', '29', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('38', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('6', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('4', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('44', '33', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('12', '44', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('23', '34', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('20', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('5', '30', 'Leetcode', 'California');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (10, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (41, 17, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (38, 29, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (38, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (4, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (44, 33, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (12, 44, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (23, 34, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (20, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (5, 30, 'Leetcode', 'California');
```

```testcase:009-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('45', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('51', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('6', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('7', '48', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('24', '36', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('21', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('35', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('30', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('31', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('39', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('4', '41', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('44', '14', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('37', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('3', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('23', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('25', '1', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('43', '14', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('44', '8', 'New York City', 'New York');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (45, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (51, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (7, 48, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 36, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (35, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (30, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (31, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (39, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (4, 41, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (44, 14, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (37, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (3, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (25, 1, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (43, 14, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (44, 8, 'New York City', 'New York');
```

```testcase:010-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('52', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('16', '51', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('29', '36', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('6', '21', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('6', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('45', '30', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('34', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('27', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('3', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('49', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('15', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('1', '13', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('1', '2', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('28', '50', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('45', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('45', '5', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('38', '27', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('6', '13', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('51', '35', 'New York City', 'New York');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (52, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (16, 51, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (29, 36, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (6, 21, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (45, 30, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (34, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (27, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (3, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (49, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (15, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 13, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 2, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (28, 50, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (45, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (45, 5, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (38, 27, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (6, 13, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (51, 35, 'New York City', 'New York');
```

```testcase:011-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('31', '46', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('41', '10', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('16', '23', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('38', '21', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('30', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('4', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('11', '2', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('31', '11', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('10', '1', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('42', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('1', '12', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('1', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('11', '14', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('28', '11', 'Leetcode', 'California');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (31, 46, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (41, 10, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (16, 23, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (38, 21, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (30, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (4, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (11, 2, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (31, 11, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (10, 1, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (42, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 12, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (11, 14, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (28, 11, 'Leetcode', 'California');
```

```testcase:012-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('42', '33', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('26', '12', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('26', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('22', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('3', '4', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('24', '20', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('23', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('52', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('1', '41', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('38', '4', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('21', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('18', '49', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('12', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('9', '32', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('5', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('8', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('25', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('52', '2', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('48', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('2', '1', 'New York City', 'New York');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (42, 33, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (26, 12, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (26, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (22, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (3, 4, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 20, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (52, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 41, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (38, 4, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (18, 49, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (12, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (9, 32, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (5, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (8, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (25, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (52, 2, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (48, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (2, 1, 'New York City', 'New York');
```

```testcase:013-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('49', '1', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('45', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('7', '24', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('27', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('52', '23', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('6', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('1', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('13', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('46', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('15', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('41', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('47', '33', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('42', '29', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('8', '15', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('1', '35', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('31', '1', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('17', '1', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('33', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('29', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('6', '1', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('1', '51', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('1', '35', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('40', 'Alice', 'Bob');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (49, 1, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (45, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (7, 24, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (27, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (52, 23, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (13, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (46, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (15, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (41, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (47, 33, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (42, 29, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (8, 15, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 35, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (31, 1, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (17, 1, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (33, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (29, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (6, 1, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 51, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 35, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (40, 'Alice', 'Bob');
```

```testcase:014-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('4', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('11', '34', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('1', '36', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('23', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('34', '34', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('16', '13', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('39', '43', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('11', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('21', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('38', '38', 'New York City', 'New York');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (4, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (11, 34, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 36, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (34, 34, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (16, 13, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (39, 43, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (11, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (38, 38, 'New York City', 'New York');
```

```testcase:015-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('17', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('25', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('32', '3', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('31', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('29', '14', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('18', '1', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('20', '16', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('24', '50', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('41', '16', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('47', '38', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('1', '39', 'New York City', 'New York');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (17, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (25, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (32, 3, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (31, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (29, 14, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (18, 1, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (20, 16, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 50, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (41, 16, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (47, 38, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 39, 'New York City', 'New York');
```

```testcase:016-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('38', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('5', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('3', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('44', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('5', '14', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('34', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('42', '19', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('40', '38', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('28', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('13', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('24', '51', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('17', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('4', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('13', '8', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('25', '33', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('24', '33', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('3', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('41', 'Alice', 'Bob');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (38, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (5, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (3, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (44, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (5, 14, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (34, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (42, 19, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (40, 38, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (28, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (13, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 51, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (17, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (4, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (13, 8, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (25, 33, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 33, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (3, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (41, 'Alice', 'Bob');
```

```testcase:017-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('1', '50', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('33', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('5', '24', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('1', '16', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('46', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('18', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('40', '13', 'Leetcode', 'California');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 50, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (33, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (5, 24, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 16, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (46, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (18, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (40, 13, 'Leetcode', 'California');
```

```testcase:018-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('19', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('31', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('36', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('6', '13', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('47', '48', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('22', '1', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('43', '18', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('22', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('38', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('48', '13', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('6', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('40', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('21', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('50', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('11', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('49', '27', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('15', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('51', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('11', '1', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('9', '23', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('13', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('46', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('18', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('29', '23', 'Leetcode', 'California');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (19, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (31, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (36, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (6, 13, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (47, 48, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (22, 1, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (43, 18, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (22, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (38, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (48, 13, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (6, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (40, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (50, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (11, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (49, 27, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (15, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (51, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (11, 1, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (9, 23, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (13, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (46, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (18, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (29, 23, 'Leetcode', 'California');
```

```testcase:019-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('17', '1', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('13', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('33', '13', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('2', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('23', '19', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('47', '18', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('35', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('3', '21', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('8', '13', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('41', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('1', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('47', '31', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('43', '45', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('39', '10', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('23', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('39', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('35', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('38', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('43', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('28', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('38', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('17', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('41', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('31', 'Wang', 'Allen');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (17, 1, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (13, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (33, 13, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (2, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (23, 19, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (47, 18, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (35, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (3, 21, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (8, 13, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (41, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (47, 31, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (43, 45, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (39, 10, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (39, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (35, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (38, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (43, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (28, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (38, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (17, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (41, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (31, 'Wang', 'Allen');
```

```testcase:020-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('23', '40', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('40', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('8', '37', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('15', '22', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('49', '1', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('14', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('24', '48', 'Leetcode', 'California');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (23, 40, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (40, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (8, 37, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (15, 22, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (49, 1, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (14, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 48, 'Leetcode', 'California');
```

```testcase:021-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('37', '17', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('25', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('40', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('29', '28', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('46', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('7', '40', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('15', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('38', '37', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('17', '2', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('11', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('16', '12', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('8', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('1', '1', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('27', '37', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('23', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('33', '10', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('41', '22', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('22', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('6', '39', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('1', '46', 'Leetcode', 'California');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (37, 17, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (25, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (40, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (29, 28, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (46, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (7, 40, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (15, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (38, 37, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (17, 2, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (11, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (16, 12, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (8, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 1, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (27, 37, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (33, 10, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (41, 22, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (22, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (6, 39, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 46, 'Leetcode', 'California');
```

```testcase:022-hidden:hidden:mysql
insert into Person (personId, lastName, firstName) values ('23', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('8', '49', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('30', '27', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('31', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('51', '5', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('5', 'Alice', 'Bob');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (8, 49, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (30, 27, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (31, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (51, 5, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (5, 'Alice', 'Bob');
```

```testcase:023-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('30', '33', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('16', '45', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('36', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('29', '25', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('24', '7', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('52', '28', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('13', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('11', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('14', '47', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('29', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('37', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('14', '26', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('42', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('11', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('17', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('30', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('5', 'Alice', 'Bob');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (30, 33, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (16, 45, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (36, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (29, 25, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 7, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (52, 28, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (13, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (11, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (14, 47, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (29, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (37, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (14, 26, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (42, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (11, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (17, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (30, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (5, 'Alice', 'Bob');
```

```testcase:024-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('21', '42', 'Leetcode', 'California');
insert into Address (addressId, personId, city, state) values ('41', '10', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('23', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('18', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('25', '23', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('9', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('21', 'Alice', 'Bob');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (21, 42, 'Leetcode', 'California');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (41, 10, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (18, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (25, 23, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (9, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Alice', 'Bob');
```

```testcase:025-hidden:hidden:mysql
insert into Address (addressId, personId, city, state) values ('1', '52', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('32', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('27', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('18', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('44', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('51', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('31', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('44', '32', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('34', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('28', '12', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('23', 'Wang', 'Allen');
insert into Person (personId, lastName, firstName) values ('1', 'Alice', 'Bob');
insert into Person (personId, lastName, firstName) values ('18', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('40', '49', 'Leetcode', 'California');
insert into Person (personId, lastName, firstName) values ('43', 'Alice', 'Bob');
insert into Address (addressId, personId, city, state) values ('49', '26', 'New York City', 'New York');
insert into Address (addressId, personId, city, state) values ('35', '31', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('21', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('32', '39', 'New York City', 'New York');
insert into Person (personId, lastName, firstName) values ('1', 'Wang', 'Allen');
insert into Address (addressId, personId, city, state) values ('24', '6', 'Leetcode', 'California');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 52, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (32, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (27, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (18, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (44, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (51, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (31, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (44, 32, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (34, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (28, 12, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (23, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Alice', 'Bob');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (18, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (40, 49, 'Leetcode', 'California');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (43, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (49, 26, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (35, 31, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (21, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (32, 39, 'New York City', 'New York');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (24, 6, 'Leetcode', 'California');
```