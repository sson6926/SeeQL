---
title: "Kết hợp hai bảng"
slug: "ket-hop-hai-bang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Join"]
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
INSERT INTO Person (personId, lastName, firstName) VALUES ('1', 'Wang', 'Allen');
INSERT INTO Address (addressId, personId, city, state) VALUES ('1', '2', 'New York City', 'New York');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 2, 'New York City', 'New York');
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Person (personId, lastName, firstName) VALUES ('1', 'Wang', 'Allen');
INSERT INTO Person (personId, lastName, firstName) VALUES ('2', 'Alice', 'Bob');
INSERT INTO Address (addressId, personId, city, state) VALUES ('1', '2', 'New York City', 'New York');
INSERT INTO Address (addressId, personId, city, state) VALUES ('2', '3', 'Leetcode', 'California');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (1, 'Wang', 'Allen');
INSERT INTO [Person] ([personId], [lastName], [firstName]) VALUES (2, 'Alice', 'Bob');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (1, 2, 'New York City', 'New York');
INSERT INTO [Address] ([addressId], [personId], [city], [state]) VALUES (2, 3, 'Leetcode', 'California');
```
