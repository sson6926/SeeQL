---
title: "Hoán đổi giới tính nhân viên"
slug: "hoan-doi-gioi-tinh-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UPDATE", "CASE WHEN", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Salary`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| sex | char |
| salary | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Cột `sex` nhận một trong hai giá trị ký tự là `'m'` (nam) hoặc `'f'` (nữ).  
Bảng này chứa thông tin về mã nhân viên (`id`), tên (`name`), giới tính (`sex`) và mức lương (`salary`).

Viết một câu lệnh SQL để hoán đổi tất cả các giá trị giới tính trong bảng: chuyển toàn bộ `'f'` thành `'m'` và ngược lại chuyển toàn bộ `'m'` thành `'f'`. Yêu cầu chỉ sử dụng **duy nhất một câu lệnh UPDATE** và không sử dụng bất kỳ bảng tạm trung gian nào.

Lưu ý: Bạn phải viết câu lệnh `UPDATE` cập nhật trực tiếp dữ liệu trên bảng `Salary`.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Salary`:

| id | name | sex | salary |
| :--- | :--- | :--- | :--- |
| 1 | A | m | 2500 |
| 2 | B | f | 1500 |
| 3 | C | m | 5500 |
| 4 | D | f | 500 |

#### Kết quả đầu ra (Output):

| id | name | sex | salary |
| :--- | :--- | :--- | :--- |
| 1 | A | f | 2500 |
| 2 | B | m | 1500 |
| 3 | C | f | 5500 |
| 4 | D | m | 500 |

#### Giải thích:

- Nhân viên 1 (A) ban đầu có giới tính `'m'`, sau khi cập nhật chuyển thành `'f'`.
- Nhân viên 2 (B) ban đầu có giới tính `'f'`, sau khi cập nhật chuyển thành `'m'`.
- Nhân viên 3 (C) ban đầu có giới tính `'m'`, sau khi cập nhật chuyển thành `'f'`.
- Nhân viên 4 (D) ban đầu có giới tính `'f'`, sau khi cập nhật chuyển thành `'m'`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
UPDATE Salary
SET sex = CASE WHEN sex = 'm' THEN 'f' ELSE 'm' END;
```

```sql:solution:mssql
UPDATE [Salary]
SET [sex] = CASE WHEN [sex] = 'm' THEN 'f' ELSE 'm' END;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Salary (
    id INT,
    name VARCHAR(100),
    sex CHAR(1),
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salary')
CREATE TABLE [Salary] (
    [id] INT,
    [name] VARCHAR(100),
    [sex] CHAR(1),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'A', 'm', 2500);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'B', 'f', 1500);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'C', 'm', 5500);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'D', 'f', 500);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'A', 'm', 2500);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'B', 'f', 1500);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'C', 'm', 5500);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'D', 'f', 500);
```

```testcase:002-sample:sample:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'John', 'm', 3000);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Mike', 'm', 4000);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'John', 'm', 3000);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Mike', 'm', 4000);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Alice', 'f', 6000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Alice', 'f', 6000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Emma', 'f', 7000);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Olivia', 'f', 8000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Emma', 'f', 7000);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Olivia', 'f', 8000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 1654);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 11396);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'm', 10563);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 1497);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 1654);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 11396);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'm', 10563);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 1497);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 11357);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 14814);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'm', 3218);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 9646);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 11357);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 14814);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'm', 3218);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 9646);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'm', 7520);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 6904);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'm', 8712);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 14609);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'm', 8529);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 8088);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 6515);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'f', 13754);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'm', 7520);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 6904);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'm', 8712);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 14609);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'm', 8529);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 8088);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 6515);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'f', 13754);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 3511);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 10744);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 2131);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 8543);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 4010);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'f', 5943);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'f', 13667);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 14583);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'm', 10556);
INSERT INTO Salary (id, name, sex, salary) VALUES (10, 'Kate10', 'm', 10998);
INSERT INTO Salary (id, name, sex, salary) VALUES (11, 'Leo11', 'f', 2058);
INSERT INTO Salary (id, name, sex, salary) VALUES (12, 'Mia12', 'f', 14299);
INSERT INTO Salary (id, name, sex, salary) VALUES (13, 'Nick13', 'm', 7043);
INSERT INTO Salary (id, name, sex, salary) VALUES (14, 'Ora14', 'm', 6994);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 3511);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 10744);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 2131);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 8543);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 4010);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'f', 5943);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'f', 13667);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 14583);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'm', 10556);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (10, 'Kate10', 'm', 10998);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (11, 'Leo11', 'f', 2058);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (12, 'Mia12', 'f', 14299);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (13, 'Nick13', 'm', 7043);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (14, 'Ora14', 'm', 6994);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'm', 12797);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 2078);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 2649);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 3854);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'm', 12027);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 5929);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'f', 10414);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 9471);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'm', 4237);
INSERT INTO Salary (id, name, sex, salary) VALUES (10, 'Kate10', 'm', 6989);
INSERT INTO Salary (id, name, sex, salary) VALUES (11, 'Leo11', 'm', 2241);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'm', 12797);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 2078);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 2649);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 3854);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'm', 12027);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 5929);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'f', 10414);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 9471);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'm', 4237);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (10, 'Kate10', 'm', 6989);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (11, 'Leo11', 'm', 2241);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 11659);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 3224);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 9883);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 12925);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 7181);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 13944);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'f', 11781);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'f', 7222);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'm', 7235);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 11659);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 3224);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 9883);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 12925);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 7181);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 13944);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'f', 11781);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'f', 7222);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'm', 7235);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'm', 1865);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 2982);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 14536);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'm', 1865);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 2982);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 14536);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 11751);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 1933);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 5052);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 7376);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 6019);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'f', 10109);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 4952);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 11110);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 11751);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 1933);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 5052);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 7376);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 6019);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'f', 10109);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 4952);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 11110);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 5461);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 10967);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 2002);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 5811);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 9974);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 14896);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 3370);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 1262);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 5461);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 10967);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 2002);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 5811);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 9974);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 14896);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 3370);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 1262);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 3764);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 1301);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 2443);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 13430);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'm', 10919);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'f', 13118);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 7700);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 4505);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 3764);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 1301);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 2443);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 13430);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'm', 10919);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'f', 13118);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 7700);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 4505);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 11078);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 12605);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 5180);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 11078);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 12605);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 5180);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'm', 5677);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 4003);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 4811);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 13548);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 6433);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'f', 10686);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 9032);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'f', 9956);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'f', 10690);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'm', 5677);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 4003);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 4811);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 13548);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 6433);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'f', 10686);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 9032);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'f', 9956);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'f', 10690);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 8881);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 9686);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 3948);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 4877);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 3545);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 13855);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 8881);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 9686);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 3948);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 4877);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 3545);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 13855);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'm', 13917);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 1718);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 14290);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 4079);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 2742);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 3134);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 5569);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'f', 9001);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'f', 11179);
INSERT INTO Salary (id, name, sex, salary) VALUES (10, 'Kate10', 'f', 13816);
INSERT INTO Salary (id, name, sex, salary) VALUES (11, 'Leo11', 'f', 3429);
INSERT INTO Salary (id, name, sex, salary) VALUES (12, 'Mia12', 'm', 6419);
INSERT INTO Salary (id, name, sex, salary) VALUES (13, 'Nick13', 'f', 7863);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'm', 13917);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 1718);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 14290);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 4079);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 2742);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 3134);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 5569);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'f', 9001);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'f', 11179);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (10, 'Kate10', 'f', 13816);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (11, 'Leo11', 'f', 3429);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (12, 'Mia12', 'm', 6419);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (13, 'Nick13', 'f', 7863);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 6736);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 3764);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 11650);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 5031);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 11350);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 3529);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'f', 2434);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 5625);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 6736);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 3764);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 11650);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 5031);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 11350);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 3529);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'f', 2434);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 5625);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 4863);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 3545);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'm', 3571);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 4392);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 4863);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 3545);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'm', 3571);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 4392);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 2964);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'm', 4889);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 8779);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'f', 4074);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 9268);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'f', 7492);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'f', 6320);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 6364);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'f', 2205);
INSERT INTO Salary (id, name, sex, salary) VALUES (10, 'Kate10', 'm', 7911);
INSERT INTO Salary (id, name, sex, salary) VALUES (11, 'Leo11', 'm', 2774);
INSERT INTO Salary (id, name, sex, salary) VALUES (12, 'Mia12', 'm', 12252);
INSERT INTO Salary (id, name, sex, salary) VALUES (13, 'Nick13', 'm', 4536);
INSERT INTO Salary (id, name, sex, salary) VALUES (14, 'Ora14', 'm', 13366);
INSERT INTO Salary (id, name, sex, salary) VALUES (15, 'Paul15', 'f', 6712);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 2964);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'm', 4889);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 8779);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'f', 4074);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 9268);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'f', 7492);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'f', 6320);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 6364);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'f', 2205);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (10, 'Kate10', 'm', 7911);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (11, 'Leo11', 'm', 2774);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (12, 'Mia12', 'm', 12252);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (13, 'Nick13', 'm', 4536);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (14, 'Ora14', 'm', 13366);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (15, 'Paul15', 'f', 6712);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 12934);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 2040);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'm', 13275);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 6525);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 7297);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 1606);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'f', 13635);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 5136);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'f', 12496);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 12934);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 2040);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'm', 13275);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 6525);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 7297);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 1606);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'f', 13635);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 5136);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'f', 12496);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'f', 5890);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 11220);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'f', 5109);
INSERT INTO Salary (id, name, sex, salary) VALUES (4, 'Eve4', 'm', 7399);
INSERT INTO Salary (id, name, sex, salary) VALUES (5, 'Frank5', 'f', 1611);
INSERT INTO Salary (id, name, sex, salary) VALUES (6, 'Gina6', 'm', 13662);
INSERT INTO Salary (id, name, sex, salary) VALUES (7, 'Hank7', 'm', 6260);
INSERT INTO Salary (id, name, sex, salary) VALUES (8, 'Ivy8', 'm', 3901);
INSERT INTO Salary (id, name, sex, salary) VALUES (9, 'Jack9', 'f', 5954);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'f', 5890);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 11220);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'f', 5109);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (4, 'Eve4', 'm', 7399);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (5, 'Frank5', 'f', 1611);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (6, 'Gina6', 'm', 13662);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (7, 'Hank7', 'm', 6260);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (8, 'Ivy8', 'm', 3901);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (9, 'Jack9', 'f', 5954);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Salary (id, name, sex, salary) VALUES (1, 'Ben1', 'm', 7043);
INSERT INTO Salary (id, name, sex, salary) VALUES (2, 'Cara2', 'f', 4104);
INSERT INTO Salary (id, name, sex, salary) VALUES (3, 'Dan3', 'm', 6179);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (1, 'Ben1', 'm', 7043);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (2, 'Cara2', 'f', 4104);
INSERT INTO [Salary] ([id], [name], [sex], [salary]) VALUES (3, 'Dan3', 'm', 6179);
```
