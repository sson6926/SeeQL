---
title: "Các quốc gia an toàn để đầu tư"
slug: "cac-quoc-gia-an-toan-de-dau-tu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "SUBQUERY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Person`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| phone_number | varchar |

`id` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
Mỗi dòng chứa tên và số điện thoại `phone_number` của một người.  
Số điện thoại có định dạng `'xxx-yyyyyyy'`, trong đó `xxx` là mã quốc gia gồm 3 ký tự số và `yyyyyyy` là số điện thoại cá nhân gồm 7 ký tự số. Cả hai đều có thể chứa chữ số 0 ở đầu.

Bảng: `Country`

| Column Name | Type |
| :--- | :--- |
| name | varchar |
| country_code | varchar |

`country_code` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
Mỗi dòng chứa tên quốc gia và mã quốc gia gồm 3 chữ số tương ứng.

Bảng: `Calls`

| Column Name | Type |
| :--- | :--- |
| caller_id | int |
| callee_id | int |
| duration | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng thể hiện cuộc gọi từ người gọi `caller_id` đến người nhận `callee_id` với thời lượng cuộc gọi tính bằng phút là `duration`. `caller_id` và `callee_id` không bao giờ trùng nhau.

Một công ty viễn thông muốn đầu tư vào các quốc gia nơi người dân có xu hướng gọi điện nhiều hơn mức trung bình toàn cầu.  
Một quốc gia được xem là an toàn để đầu tư nếu **thời lượng cuộc gọi trung bình của quốc gia đó lớn hơn hẳn thời lượng cuộc gọi trung bình toàn cầu** (tất cả các cuộc gọi trong bảng `Calls`).  
Lưu ý: Thời lượng cuộc gọi của một quốc gia là trung bình cộng thời lượng của tất cả các cuộc gọi mà người dân nước đó tham gia (dù với vai trò là người gọi `caller_id` hay người nhận `callee_id`).

Viết giải pháp SQL để tìm tất cả các quốc gia an toàn để đầu tư.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Person`:

| id | name | phone_number |
| :--- | :--- | :--- |
| 3 | Jonathan | 051-1234567 |
| 12 | Elvis | 051-7654321 |
| 1 | Moncef | 212-1234567 |
| 2 | Maroua | 212-6523651 |
| 7 | Meir | 972-1234567 |
| 9 | Rachel | 972-0011100 |

Bảng `Country`:

| name | country_code |
| :--- | :--- |
| Peru | 051 |
| Israel | 972 |
| Morocco | 212 |
| Germany | 049 |
| Ethiopia | 251 |

Bảng `Calls`:

| caller_id | callee_id | duration |
| :--- | :--- | :--- |
| 1 | 9 | 33 |
| 2 | 9 | 4 |
| 1 | 2 | 59 |
| 3 | 12 | 102 |
| 3 | 12 | 330 |
| 12 | 3 | 5 |
| 7 | 9 | 13 |
| 7 | 1 | 3 |
| 9 | 7 | 1 |
| 1 | 7 | 7 |

#### Kết quả đầu ra (Output):

| country |
| :--- |
| Peru |

#### Giải thích:

- Thời lượng cuộc gọi trung bình toàn cầu: (33 + 4 + 59 + 102 + 330 + 5 + 13 + 3 + 1 + 7) / 10 = 55.7 phút.
- Peru (mã 051, gồm các người 3 và 12): Tham gia các cuộc gọi có thời lượng: 102, 330, 5 -> Trung bình: (102 + 330 + 5) / 3 = 145.67 phút (> 55.7) -> Đạt điều kiện!
- Morocco (mã 212, gồm các người 1 và 2): Trung bình: (33 + 4 + 59 + 59 + 3 + 7) / 6 = 27.5 phút (<= 55.7).
- Israel (mã 972, gồm các người 7 và 9): Trung bình: (33 + 4 + 13 + 13 + 3 + 1 + 1 + 7) / 8 = 9.375 phút (<= 55.7).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT c.name AS country
FROM Person p
JOIN Country c ON LEFT(p.phone_number, 3) = c.country_code
JOIN Calls cl ON p.id = cl.caller_id OR p.id = cl.callee_id
GROUP BY c.name
HAVING AVG(cl.duration) > (SELECT AVG(duration) FROM Calls);
```

```sql:solution:mssql
SELECT c.[name] AS country
FROM [Person] p
JOIN [Country] c ON LEFT(p.[phone_number], 3) = c.[country_code]
JOIN [Calls] cl ON p.[id] = cl.[caller_id] OR p.[id] = cl.[callee_id]
GROUP BY c.[name]
HAVING AVG(cl.[duration] * 1.0) > (SELECT AVG([duration] * 1.0) FROM [Calls]);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Person (
    id INT,
    name VARCHAR(15),
    phone_number VARCHAR(11)
);

CREATE TABLE IF NOT EXISTS Country (
    name VARCHAR(15),
    country_code VARCHAR(3)
);

CREATE TABLE IF NOT EXISTS Calls (
    caller_id INT,
    callee_id INT,
    duration INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Person')
CREATE TABLE [Person] (
    [id] INT,
    [name] VARCHAR(15),
    [phone_number] VARCHAR(11)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Country')
CREATE TABLE [Country] (
    [name] VARCHAR(15),
    [country_code] VARCHAR(3)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Calls')
CREATE TABLE [Calls] (
    [caller_id] INT,
    [callee_id] INT,
    [duration] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Person (id, name, phone_number) VALUES ('3', 'Jonathan', '051-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('12', 'Elvis', '051-7654321');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'Moncef', '212-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'Maroua', '212-6523651');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'Meir', '972-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'Rachel', '972-0011100');

INSERT INTO Country (name, country_code) VALUES ('Peru', '051');

INSERT INTO Country (name, country_code) VALUES ('Israel', '972');

INSERT INTO Country (name, country_code) VALUES ('Morocco', '212');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Country (name, country_code) VALUES ('Ethiopia', '251');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '9', '33');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '9', '4');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '59');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '12', '102');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '12', '330');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('12', '3', '5');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '9', '13');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '1', '3');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('9', '7', '1');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '7', '7');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'Jonathan', '051-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (12, 'Elvis', '051-7654321');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'Moncef', '212-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'Maroua', '212-6523651');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'Meir', '972-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'Rachel', '972-0011100');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Peru', '051');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Israel', '972');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Morocco', '212');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Ethiopia', '251');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 9, 33);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 9, 4);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 59);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 12, 102);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 12, 330);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (12, 3, 5);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 9, 13);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 1, 3);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (9, 7, 1);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 7, 7);
```

```testcase:002-sample:sample:mysql
INSERT INTO Person (id, name, phone_number) VALUES ('3', 'Jonathan', '051-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'Jonathan', '051-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('12', 'Elvis', '051-7654321');

INSERT INTO Person (id, name, phone_number) VALUES ('12', 'Elvis', '051-7654321');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'Moncef', '212-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'Moncef', '212-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'Maroua', '212-6523651');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'Maroua', '212-6523651');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'Meir', '972-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'Meir', '972-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'Rachel', '972-0011100');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'Rachel', '972-0011100');

INSERT INTO Country (name, country_code) VALUES ('Peru', '051');

INSERT INTO Country (name, country_code) VALUES ('Peru', '051');

INSERT INTO Country (name, country_code) VALUES ('Israel', '972');

INSERT INTO Country (name, country_code) VALUES ('Israel', '972');

INSERT INTO Country (name, country_code) VALUES ('Morocco', '212');

INSERT INTO Country (name, country_code) VALUES ('Morocco', '212');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Country (name, country_code) VALUES ('Ethiopia', '251');

INSERT INTO Country (name, country_code) VALUES ('Ethiopia', '251');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '9', '33');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '9', '33');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '9', '4');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '9', '4');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '59');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '59');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '12', '102');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '12', '102');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '12', '330');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '12', '330');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('12', '3', '5');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('12', '3', '5');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '9', '13');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '9', '13');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '1', '3');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '1', '3');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('9', '7', '1');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('9', '7', '1');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '7', '7');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '7', '7');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'Jonathan', '051-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'Jonathan', '051-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (12, 'Elvis', '051-7654321');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (12, 'Elvis', '051-7654321');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'Moncef', '212-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'Moncef', '212-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'Maroua', '212-6523651');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'Maroua', '212-6523651');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'Meir', '972-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'Meir', '972-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'Rachel', '972-0011100');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'Rachel', '972-0011100');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Peru', '051');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Peru', '051');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Israel', '972');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Israel', '972');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Morocco', '212');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Morocco', '212');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Ethiopia', '251');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Ethiopia', '251');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 9, 33);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 9, 33);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 9, 4);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 9, 4);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 59);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 59);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 12, 102);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 12, 102);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 12, 330);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 12, 330);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (12, 3, 5);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (12, 3, 5);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 9, 13);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 9, 13);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 1, 3);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 1, 3);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (9, 7, 1);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (9, 7, 1);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 7, 7);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 7, 7);
```

```testcase:003-sample:sample:mysql
INSERT INTO Person (id, name, phone_number) VALUES ('3', 'Jonathan', '051-1234567');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'Jonathan', '051-1234567');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('UK', '044');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'John', '001-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'Paul', '044-1234567');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('UK', '044');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'John', '001-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'Paul', '044-1234567');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'An', '084-1111111');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'Binh', '084-2222222');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'Ken', '081-3333333');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'Ryu', '081-4444444');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '100');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '4', '10');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'An', '084-1111111');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'Binh', '084-2222222');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'Ken', '081-3333333');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'Ryu', '081-4444444');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 100);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 4, 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'Pierre', '033-1234567');

INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'John', '001-1234567');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'Jane', '001-7654321');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '3', '50');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'Pierre', '033-1234567');

INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'John', '001-1234567');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'Jane', '001-7654321');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 3, 50);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('C1', '100');

INSERT INTO Country (name, country_code) VALUES ('C2', '200');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'U1', '100-1111111');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'U2', '200-2222222');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '30');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '1', '30');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('C1', '100');

INSERT INTO [Country] ([name], [country_code]) VALUES ('C2', '200');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'U1', '100-1111111');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'U2', '200-2222222');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 30);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 1, 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('C1', '100');

INSERT INTO Country (name, country_code) VALUES ('C2', '200');

INSERT INTO Country (name, country_code) VALUES ('C3', '300');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'U1', '100-1111111');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'U2', '200-2222222');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'U3', '300-3333333');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '10');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '1000');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('C1', '100');

INSERT INTO [Country] ([name], [country_code]) VALUES ('C2', '200');

INSERT INTO [Country] ([name], [country_code]) VALUES ('C3', '300');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'U1', '100-1111111');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'U2', '200-2222222');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'U3', '300-3333333');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 10);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 1000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '033-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '033-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '033-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '084-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '033-0000005');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '1', '270');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '3', '179');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '1', '66');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '4', '35');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '198');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '5', '4');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '94');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '2', '248');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '4', '199');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '5', '176');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '5', '12');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '171');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '033-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '033-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '033-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '084-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '033-0000005');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 1, 270);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 3, 179);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 1, 66);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 4, 35);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 198);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 5, 4);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 94);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 2, 248);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 4, 199);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 5, 176);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 5, 12);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 171);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '084-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '081-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '081-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '081-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '084-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '049-0000006');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '6', '189');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '147');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '1', '236');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '133');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '1', '221');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '2', '26');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '5', '229');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '5', '146');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '6', '200');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '084-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '081-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '081-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '081-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '084-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '049-0000006');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 6, 189);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 147);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 1, 236);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 133);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 1, 221);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 2, 26);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 5, 229);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 5, 146);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 6, 200);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '001-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '081-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '033-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '049-0000004');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '229');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '2', '7');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '292');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '1', '238');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '290');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '2', '168');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '239');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '265');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '4', '125');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '28');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '001-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '081-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '033-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '049-0000004');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 229);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 2, 7);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 292);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 1, 238);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 290);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 2, 168);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 239);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 265);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 4, 125);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 28);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '049-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '001-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '001-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '081-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '084-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '049-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '049-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '084-0000008');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'P_9', '049-0000009');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '6', '180');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '5', '270');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '9', '106');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '1', '222');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '106');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '7', '190');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '7', '258');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '4', '256');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '049-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '001-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '001-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '081-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '084-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '049-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '049-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '084-0000008');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'P_9', '049-0000009');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 6, 180);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 5, 270);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 9, 106);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 1, 222);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 106);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 7, 190);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 7, 258);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 4, 256);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '081-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '033-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '033-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '033-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '049-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '081-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '049-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '001-0000008');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'P_9', '081-0000009');

INSERT INTO Person (id, name, phone_number) VALUES ('10', 'P_10', '049-0000010');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '5', '126');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('10', '8', '137');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('10', '4', '263');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '2', '235');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('10', '1', '5');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '8', '290');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '081-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '033-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '033-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '033-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '049-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '081-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '049-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '001-0000008');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'P_9', '081-0000009');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (10, 'P_10', '049-0000010');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 5, 126);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (10, 8, 137);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (10, 4, 263);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 2, 235);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (10, 1, 5);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 8, 290);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '084-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '081-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '001-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '084-0000004');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '2', '19');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '192');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '4', '265');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '3', '219');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '10');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '39');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '146');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '4', '20');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '38');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '2', '48');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '3', '155');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '084-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '081-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '001-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '084-0000004');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 2, 19);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 192);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 4, 265);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 3, 219);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 10);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 39);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 146);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 4, 20);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 38);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 2, 48);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 3, 155);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '033-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '033-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '081-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '081-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '049-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '033-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '084-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '001-0000008');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '4', '148');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '8', '49');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '1', '77');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '4', '182');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '2', '281');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '4', '168');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '2', '54');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '1', '119');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '1', '262');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '7', '224');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '2', '275');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '4', '174');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '3', '146');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '6', '153');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '033-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '033-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '081-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '081-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '049-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '033-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '084-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '001-0000008');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 4, 148);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 8, 49);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 1, 77);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 4, 182);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 2, 281);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 4, 168);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 2, 54);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 1, 119);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 1, 262);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 7, 224);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 2, 275);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 4, 174);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 3, 146);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 6, 153);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '081-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '049-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '033-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '049-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '001-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '084-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '033-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '033-0000008');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '1', '268');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '4', '21');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '8', '78');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '1', '253');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '081-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '049-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '033-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '049-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '001-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '084-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '033-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '033-0000008');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 1, 268);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 4, 21);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 8, 78);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 1, 253);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '001-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '033-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '084-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '033-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '033-0000005');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '5', '51');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '3', '262');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '2', '136');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '2', '300');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '001-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '033-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '084-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '033-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '033-0000005');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 5, 51);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 3, 262);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 2, 136);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 2, 300);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '033-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '049-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '001-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '033-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '081-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '049-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '084-0000007');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '5', '169');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '7', '236');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '216');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '2', '48');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '1', '45');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '7', '59');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '6', '107');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '4', '274');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '5', '71');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '1', '165');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '6', '200');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '033-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '049-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '001-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '033-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '081-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '049-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '084-0000007');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 5, 169);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 7, 236);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 216);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 2, 48);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 1, 45);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 7, 59);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 6, 107);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 4, 274);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 5, 71);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 1, 165);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 6, 200);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '033-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '033-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '001-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '081-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '084-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '081-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '033-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '081-0000008');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'P_9', '049-0000009');

INSERT INTO Person (id, name, phone_number) VALUES ('10', 'P_10', '033-0000010');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('9', '7', '47');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '3', '71');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('10', '7', '222');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '10', '42');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '8', '273');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '6', '117');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '1', '299');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '7', '257');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '1', '21');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '10', '91');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '3', '218');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '4', '148');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '10', '51');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '033-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '033-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '001-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '081-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '084-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '081-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '033-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '081-0000008');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'P_9', '049-0000009');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (10, 'P_10', '033-0000010');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (9, 7, 47);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 3, 71);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (10, 7, 222);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 10, 42);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 8, 273);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 6, 117);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 1, 299);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 7, 257);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 1, 21);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 10, 91);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 3, 218);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 4, 148);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 10, 51);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '001-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '084-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '049-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '033-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '049-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '001-0000006');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '6', '191');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '6', '29');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('5', '4', '285');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '1', '116');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '001-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '084-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '049-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '033-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '049-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '001-0000006');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 6, 191);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 6, 29);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (5, 4, 285);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 1, 116);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '033-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '084-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '084-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '001-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '001-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '081-0000006');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '40');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '279');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '104');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '2', '23');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '35');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '3', '276');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '3', '222');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '5', '154');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '1', '40');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '3', '160');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '6', '112');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '3', '131');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '3', '116');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '6', '154');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '033-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '084-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '084-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '001-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '001-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '081-0000006');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 40);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 279);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 104);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 2, 23);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 35);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 3, 276);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 3, 222);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 5, 154);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 1, 40);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 3, 160);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 6, 112);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 3, 131);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 3, 116);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 6, 154);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '001-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '084-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '001-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '033-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '049-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '084-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '033-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '084-0000008');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '1', '53');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '4', '171');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '2', '122');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('8', '7', '164');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '1', '278');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '001-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '084-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '001-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '033-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '049-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '084-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '033-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '084-0000008');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 1, 53);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 4, 171);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 2, 122);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (8, 7, 164);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 1, 278);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '001-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '033-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '084-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '001-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '084-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '001-0000006');

INSERT INTO Person (id, name, phone_number) VALUES ('7', 'P_7', '033-0000007');

INSERT INTO Person (id, name, phone_number) VALUES ('8', 'P_8', '001-0000008');

INSERT INTO Person (id, name, phone_number) VALUES ('9', 'P_9', '081-0000009');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '6', '75');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('9', '5', '299');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('3', '6', '134');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '1', '125');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('6', '7', '230');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '1', '200');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '2', '127');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '9', '187');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '8', '160');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('9', '4', '98');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '5', '25');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '7', '42');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '3', '27');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('7', '9', '28');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '001-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '033-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '084-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '001-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '084-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '001-0000006');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (7, 'P_7', '033-0000007');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (8, 'P_8', '001-0000008');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (9, 'P_9', '081-0000009');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 6, 75);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (9, 5, 299);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (3, 6, 134);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 1, 125);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (6, 7, 230);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 1, 200);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 2, 127);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 9, 187);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 8, 160);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (9, 4, 98);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 5, 25);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 7, 42);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 3, 27);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (7, 9, 28);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Country (name, country_code) VALUES ('USA', '001');

INSERT INTO Country (name, country_code) VALUES ('France', '033');

INSERT INTO Country (name, country_code) VALUES ('Japan', '081');

INSERT INTO Country (name, country_code) VALUES ('Vietnam', '084');

INSERT INTO Country (name, country_code) VALUES ('Germany', '049');

INSERT INTO Person (id, name, phone_number) VALUES ('1', 'P_1', '049-0000001');

INSERT INTO Person (id, name, phone_number) VALUES ('2', 'P_2', '001-0000002');

INSERT INTO Person (id, name, phone_number) VALUES ('3', 'P_3', '049-0000003');

INSERT INTO Person (id, name, phone_number) VALUES ('4', 'P_4', '001-0000004');

INSERT INTO Person (id, name, phone_number) VALUES ('5', 'P_5', '049-0000005');

INSERT INTO Person (id, name, phone_number) VALUES ('6', 'P_6', '049-0000006');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('1', '4', '249');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '3', '58');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '2', '286');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('2', '3', '238');

INSERT INTO Calls (caller_id, callee_id, duration) VALUES ('4', '2', '52');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Country] ([name], [country_code]) VALUES ('USA', '001');

INSERT INTO [Country] ([name], [country_code]) VALUES ('France', '033');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Japan', '081');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Vietnam', '084');

INSERT INTO [Country] ([name], [country_code]) VALUES ('Germany', '049');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (1, 'P_1', '049-0000001');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (2, 'P_2', '001-0000002');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (3, 'P_3', '049-0000003');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (4, 'P_4', '001-0000004');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (5, 'P_5', '049-0000005');

INSERT INTO [Person] ([id], [name], [phone_number]) VALUES (6, 'P_6', '049-0000006');

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (1, 4, 249);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 3, 58);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 2, 286);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (2, 3, 238);

INSERT INTO [Calls] ([caller_id], [callee_id], [duration]) VALUES (4, 2, 52);
```
