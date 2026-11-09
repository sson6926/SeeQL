---
title: "Tính tiền thưởng đặc biệt"
slug: "tinh-tien-thuong-dac-biet"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |
| salary | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã nhân viên `employee_id`, tên nhân viên `name`, và mức lương `salary`.

Viết giải pháp SQL để tính tiền thưởng (`bonus`) cho từng nhân viên theo quy tắc:
- Tiền thưởng của nhân viên là **100% lương** (`salary`) nếu `employee_id` là **số lẻ** VÀ tên nhân viên **không bắt đầu bằng chữ cái `'M'`** (không phân biệt hoa thường với 'M' / 'm').
- Trong tất cả các trường hợp còn lại, tiền thưởng bằng `0`.

Trả về bảng kết quả gồm `employee_id` và `bonus`, sắp xếp theo `employee_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | name | salary |
| :--- | :--- | :--- |
| 2 | Meir | 3000 |
| 3 | Michael | 3800 |
| 7 | Addilyn | 7400 |
| 8 | Juan | 6100 |
| 9 | Kannon | 7700 |

#### Kết quả đầu ra (Output):

| employee_id | bonus |
| :--- | :--- |
| 2 | 0 |
| 3 | 0 |
| 7 | 7400 |
| 8 | 0 |
| 9 | 7700 |

#### Giải thích:

- Nhân viên có `employee_id = 2` và `8` là số chẵn -> Thưởng 0.
- Nhân viên có `employee_id = 3` là số lẻ nhưng tên bắt đầu bằng chữ 'M' (Michael) -> Thưởng 0.
- Nhân viên có `employee_id = 7` (Addilyn) và `9` (Kannon) đều có ID lẻ và tên không bắt đầu bằng 'M' -> Thưởng 100% lương (tương ứng 7400 và 7700).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    employee_id,
    CASE
        WHEN employee_id % 2 = 1 AND name NOT LIKE 'M%' THEN salary
        ELSE 0
    END AS bonus
FROM Employees
ORDER BY employee_id ASC;
```

```sql:solution:mssql
SELECT
    [employee_id],
    CASE
        WHEN [employee_id] % 2 = 1 AND [name] NOT LIKE 'M%' THEN [salary]
        ELSE 0
    END AS bonus
FROM [Employees]
ORDER BY [employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    name VARCHAR(30),
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [name] VARCHAR(30),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Meir', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Michael', '3800');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Addilyn', '7400');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Juan', '6100');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Kannon', '7700');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Meir', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Michael', '3800');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Addilyn', '7400');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Juan', '6100');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Kannon', '7700');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Mary', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Mark', '6000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Mary', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Mark', '6000');
```

```testcase:003-sample:sample:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Anna', '10000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Anna', '10000');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Oscar', '12178');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Nancy', '11573');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Charlie', '10072');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Emma', '14936');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Mike', '5551');
INSERT INTO Employees (employee_id, name, salary) VALUES ('11', 'Mary', '5366');
INSERT INTO Employees (employee_id, name, salary) VALUES ('13', 'Mary', '4252');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Oscar', '12178');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Nancy', '11573');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Charlie', '10072');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Emma', '14936');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Mike', '5551');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('11', 'Mary', '5366');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('13', 'Mary', '4252');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '4905');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Peter', '2948');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Mia', '3123');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Mary', '4438');
INSERT INTO Employees (employee_id, name, salary) VALUES ('10', 'Alice', '14018');
INSERT INTO Employees (employee_id, name, salary) VALUES ('12', 'Lucas', '13703');
INSERT INTO Employees (employee_id, name, salary) VALUES ('14', 'Bob', '9620');
INSERT INTO Employees (employee_id, name, salary) VALUES ('16', 'Oscar', '3129');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '4905');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Peter', '2948');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Mia', '3123');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Mary', '4438');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('10', 'Alice', '14018');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('12', 'Lucas', '13703');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('14', 'Bob', '9620');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('16', 'Oscar', '3129');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Peter', '10514');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Mike', '9265');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Peter', '10514');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Mike', '9265');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '7973');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Oscar', '12364');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Mason', '14937');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '7973');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Oscar', '12364');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Mason', '14937');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Charlie', '13347');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Bob', '7306');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Mason', '7690');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Nancy', '9251');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Charlie', '13347');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Bob', '7306');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Mason', '7690');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Nancy', '9251');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Mary', '12652');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'David', '4999');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Peter', '12213');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Alice', '12916');
INSERT INTO Employees (employee_id, name, salary) VALUES ('10', 'Mary', '10410');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Mary', '12652');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'David', '4999');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Peter', '12213');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Alice', '12916');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('10', 'Mary', '10410');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '11710');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Emma', '11163');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Mia', '13106');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Bob', '6028');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Charlie', '4213');
INSERT INTO Employees (employee_id, name, salary) VALUES ('11', 'Bob', '5824');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '11710');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Emma', '11163');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Mia', '13106');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Bob', '6028');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Charlie', '4213');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('11', 'Bob', '5824');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'David', '12816');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Lucas', '2360');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Nancy', '8429');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Mia', '3739');
INSERT INTO Employees (employee_id, name, salary) VALUES ('10', 'Oscar', '7936');
INSERT INTO Employees (employee_id, name, salary) VALUES ('12', 'Charlie', '14529');
INSERT INTO Employees (employee_id, name, salary) VALUES ('14', 'Mike', '7799');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'David', '12816');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Lucas', '2360');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Nancy', '8429');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Mia', '3739');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('10', 'Oscar', '7936');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('12', 'Charlie', '14529');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('14', 'Mike', '7799');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Charlie', '13708');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Mary', '9472');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Mia', '14846');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Mason', '8035');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Mason', '7066');
INSERT INTO Employees (employee_id, name, salary) VALUES ('11', 'Mia', '6236');
INSERT INTO Employees (employee_id, name, salary) VALUES ('13', 'Oscar', '2570');
INSERT INTO Employees (employee_id, name, salary) VALUES ('15', 'Nancy', '10613');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Charlie', '13708');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Mary', '9472');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Mia', '14846');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Mason', '8035');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Mason', '7066');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('11', 'Mia', '6236');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('13', 'Oscar', '2570');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('15', 'Nancy', '10613');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'David', '5586');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Charlie', '5434');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'David', '5586');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Charlie', '5434');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Alice', '6250');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Monica', '9262');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Lucas', '2728');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Alice', '6250');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Monica', '9262');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Lucas', '2728');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Monica', '13533');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Mary', '7898');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Lucas', '3216');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Oscar', '2121');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Monica', '13533');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Mary', '7898');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Lucas', '3216');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Oscar', '2121');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Mia', '5864');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Peter', '2942');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Charlie', '7923');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Mary', '12504');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Nancy', '4908');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Mia', '5864');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Peter', '2942');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Charlie', '7923');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Mary', '12504');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Nancy', '4908');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Oscar', '2299');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Mason', '4571');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Lucas', '9307');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Emma', '5264');
INSERT INTO Employees (employee_id, name, salary) VALUES ('10', 'Nancy', '11962');
INSERT INTO Employees (employee_id, name, salary) VALUES ('12', 'Emma', '5305');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Oscar', '2299');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Mason', '4571');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Lucas', '9307');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Emma', '5264');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('10', 'Nancy', '11962');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('12', 'Emma', '5305');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Nancy', '12247');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Mary', '4922');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Peter', '13287');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Bob', '9870');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Lucas', '5100');
INSERT INTO Employees (employee_id, name, salary) VALUES ('11', 'Oscar', '14042');
INSERT INTO Employees (employee_id, name, salary) VALUES ('13', 'Mason', '11033');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Nancy', '12247');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Mary', '4922');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Peter', '13287');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Bob', '9870');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Lucas', '5100');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('11', 'Oscar', '14042');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('13', 'Mason', '11033');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Bob', '10873');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Emma', '3299');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Emma', '13069');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Peter', '9187');
INSERT INTO Employees (employee_id, name, salary) VALUES ('10', 'Charlie', '13164');
INSERT INTO Employees (employee_id, name, salary) VALUES ('12', 'Mike', '6497');
INSERT INTO Employees (employee_id, name, salary) VALUES ('14', 'Alice', '10664');
INSERT INTO Employees (employee_id, name, salary) VALUES ('16', 'Monica', '13272');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Bob', '10873');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Emma', '3299');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Emma', '13069');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Peter', '9187');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('10', 'Charlie', '13164');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('12', 'Mike', '6497');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('14', 'Alice', '10664');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('16', 'Monica', '13272');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Emma', '2731');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Charlie', '6003');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Emma', '2731');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Charlie', '6003');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Emma', '11918');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Lucas', '4294');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Mary', '2586');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Emma', '11918');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Lucas', '4294');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Mary', '2586');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Mary', '7976');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Peter', '11346');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Mary', '9899');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Monica', '12466');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Mary', '7976');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Peter', '11346');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Mary', '9899');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Monica', '12466');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Emma', '3199');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Alice', '4858');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Mia', '4466');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Nancy', '13817');
INSERT INTO Employees (employee_id, name, salary) VALUES ('10', 'Mia', '7814');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Emma', '3199');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Alice', '4858');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Mia', '4466');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Nancy', '13817');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('10', 'Mia', '7814');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'David', '14599');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '7003');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Mike', '6857');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Charlie', '6944');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Nancy', '6481');
INSERT INTO Employees (employee_id, name, salary) VALUES ('11', 'Monica', '11589');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'David', '14599');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '7003');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Mike', '6857');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Charlie', '6944');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Nancy', '6481');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('11', 'Monica', '11589');
```
