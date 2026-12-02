---
title: "Đếm số lượng tài khoản theo phân khúc thu nhập"
slug: "dem-so-luong-tai-khoan-theo-phan-khuc-thu-nhap"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "CASE WHEN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Accounts`

| Column Name | Type |
| :--- | :--- |
| account_id | int |
| income | int |

`account_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về mã tài khoản `account_id` và thu nhập hàng tháng `income` của tài khoản đó.

Viết giải pháp SQL để thống kê số lượng tài khoản ngân hàng thuộc từng phân khúc thu nhập sau:
- `"Low Salary"`: Thu nhập **nghiêm ngặt nhỏ hơn** `$20,000`.
- `"Average Salary"`: Thu nhập nằm trong khoảng từ `$20,000` đến `$50,000` (bao gồm cả `$20,000` và `$50,000`).
- `"High Salary"`: Thu nhập **nghiêm ngặt lớn hơn** `$50,000`.

Bảng kết quả phải chứa **đầy đủ cả 3 loại phân khúc**. Nếu một phân khúc không có bất kỳ tài khoản nào, hãy trả về số lượng tài khoản là `0`.

Trả về bảng kết quả gồm: `category`, `accounts_count` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Accounts`:

| account_id | income |
| :--- | :--- |
| 3 | 108939 |
| 2 | 12747 |
| 8 | 87709 |
| 6 | 91796 |

#### Kết quả đầu ra (Output):

| category | accounts_count |
| :--- | :--- |
| Low Salary | 1 |
| Average Salary | 0 |
| High Salary | 3 |

#### Giải thích:

- Tài khoản 2 có thu nhập 12747 (< 20000) -> 1 tài khoản thuộc `Low Salary`.
- Không có tài khoản nào có thu nhập trong đoạn [20000, 50000] -> 0 tài khoản thuộc `Average Salary`.
- Tài khoản 3, 6, 8 đều có thu nhập > 50000 -> 3 tài khoản thuộc `High Salary`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT 'Low Salary' AS category, COUNT(*) AS accounts_count
FROM Accounts
WHERE income < 20000
UNION ALL
SELECT 'Average Salary' AS category, COUNT(*) AS accounts_count
FROM Accounts
WHERE income >= 20000 AND income <= 50000
UNION ALL
SELECT 'High Salary' AS category, COUNT(*) AS accounts_count
FROM Accounts
WHERE income > 50000;
```

```sql:solution:mssql
SELECT 'Low Salary' AS category, COUNT(*) AS accounts_count
FROM [Accounts]
WHERE [income] < 20000
UNION ALL
SELECT 'Average Salary' AS category, COUNT(*) AS accounts_count
FROM [Accounts]
WHERE [income] >= 20000 AND [income] <= 50000
UNION ALL
SELECT 'High Salary' AS category, COUNT(*) AS accounts_count
FROM [Accounts]
WHERE [income] > 50000;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Accounts (
    account_id INT,
    income INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Accounts')
CREATE TABLE [Accounts] (
    [account_id] INT,
    [income] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Accounts (account_id, income) VALUES ('3', '108939');
INSERT INTO Accounts (account_id, income) VALUES ('2', '12747');
INSERT INTO Accounts (account_id, income) VALUES ('8', '87709');
INSERT INTO Accounts (account_id, income) VALUES ('6', '91796');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '108939');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '12747');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('8', '87709');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '91796');
```

```testcase:002-sample:sample:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '20000');
INSERT INTO Accounts (account_id, income) VALUES ('2', '50000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '20000');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '50000');
```

```testcase:003-sample:sample:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '19999');
INSERT INTO Accounts (account_id, income) VALUES ('2', '50001');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '19999');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '50001');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '3879');
INSERT INTO Accounts (account_id, income) VALUES ('2', '33912');
INSERT INTO Accounts (account_id, income) VALUES ('3', '48305');
INSERT INTO Accounts (account_id, income) VALUES ('4', '144676');
INSERT INTO Accounts (account_id, income) VALUES ('5', '18009');
INSERT INTO Accounts (account_id, income) VALUES ('6', '15121');
INSERT INTO Accounts (account_id, income) VALUES ('7', '148972');
INSERT INTO Accounts (account_id, income) VALUES ('8', '46427');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '3879');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '33912');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '48305');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '144676');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '18009');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '15121');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '148972');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('8', '46427');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '2873');
INSERT INTO Accounts (account_id, income) VALUES ('2', '64864');
INSERT INTO Accounts (account_id, income) VALUES ('3', '5879');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '2873');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '64864');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '5879');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '45803');
INSERT INTO Accounts (account_id, income) VALUES ('2', '21803');
INSERT INTO Accounts (account_id, income) VALUES ('3', '139453');
INSERT INTO Accounts (account_id, income) VALUES ('4', '25410');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '45803');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '21803');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '139453');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '25410');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '3311');
INSERT INTO Accounts (account_id, income) VALUES ('2', '3280');
INSERT INTO Accounts (account_id, income) VALUES ('3', '145960');
INSERT INTO Accounts (account_id, income) VALUES ('4', '23043');
INSERT INTO Accounts (account_id, income) VALUES ('5', '53138');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '3311');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '3280');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '145960');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '23043');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '53138');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '34717');
INSERT INTO Accounts (account_id, income) VALUES ('2', '92380');
INSERT INTO Accounts (account_id, income) VALUES ('3', '11741');
INSERT INTO Accounts (account_id, income) VALUES ('4', '97959');
INSERT INTO Accounts (account_id, income) VALUES ('5', '15592');
INSERT INTO Accounts (account_id, income) VALUES ('6', '50334');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '34717');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '92380');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '11741');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '97959');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '15592');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '50334');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '144853');
INSERT INTO Accounts (account_id, income) VALUES ('2', '9324');
INSERT INTO Accounts (account_id, income) VALUES ('3', '49910');
INSERT INTO Accounts (account_id, income) VALUES ('4', '25940');
INSERT INTO Accounts (account_id, income) VALUES ('5', '100158');
INSERT INTO Accounts (account_id, income) VALUES ('6', '60662');
INSERT INTO Accounts (account_id, income) VALUES ('7', '1711');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '144853');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '9324');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '49910');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '25940');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '100158');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '60662');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '1711');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '62633');
INSERT INTO Accounts (account_id, income) VALUES ('2', '36715');
INSERT INTO Accounts (account_id, income) VALUES ('3', '14310');
INSERT INTO Accounts (account_id, income) VALUES ('4', '34886');
INSERT INTO Accounts (account_id, income) VALUES ('5', '14199');
INSERT INTO Accounts (account_id, income) VALUES ('6', '33195');
INSERT INTO Accounts (account_id, income) VALUES ('7', '2546');
INSERT INTO Accounts (account_id, income) VALUES ('8', '19530');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '62633');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '36715');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '14310');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '34886');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '14199');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '33195');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '2546');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('8', '19530');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '92976');
INSERT INTO Accounts (account_id, income) VALUES ('2', '130250');
INSERT INTO Accounts (account_id, income) VALUES ('3', '5615');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '92976');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '130250');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '5615');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '117626');
INSERT INTO Accounts (account_id, income) VALUES ('2', '80660');
INSERT INTO Accounts (account_id, income) VALUES ('3', '111566');
INSERT INTO Accounts (account_id, income) VALUES ('4', '28090');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '117626');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '80660');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '111566');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '28090');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '112061');
INSERT INTO Accounts (account_id, income) VALUES ('2', '79679');
INSERT INTO Accounts (account_id, income) VALUES ('3', '12565');
INSERT INTO Accounts (account_id, income) VALUES ('4', '15329');
INSERT INTO Accounts (account_id, income) VALUES ('5', '42771');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '112061');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '79679');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '12565');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '15329');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '42771');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '19807');
INSERT INTO Accounts (account_id, income) VALUES ('2', '33458');
INSERT INTO Accounts (account_id, income) VALUES ('3', '102504');
INSERT INTO Accounts (account_id, income) VALUES ('4', '38512');
INSERT INTO Accounts (account_id, income) VALUES ('5', '24283');
INSERT INTO Accounts (account_id, income) VALUES ('6', '5733');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '19807');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '33458');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '102504');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '38512');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '24283');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '5733');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '44060');
INSERT INTO Accounts (account_id, income) VALUES ('2', '70733');
INSERT INTO Accounts (account_id, income) VALUES ('3', '8464');
INSERT INTO Accounts (account_id, income) VALUES ('4', '13680');
INSERT INTO Accounts (account_id, income) VALUES ('5', '134438');
INSERT INTO Accounts (account_id, income) VALUES ('6', '48119');
INSERT INTO Accounts (account_id, income) VALUES ('7', '49233');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '44060');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '70733');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '8464');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '13680');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '134438');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '48119');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '49233');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '138522');
INSERT INTO Accounts (account_id, income) VALUES ('2', '83931');
INSERT INTO Accounts (account_id, income) VALUES ('3', '34531');
INSERT INTO Accounts (account_id, income) VALUES ('4', '72592');
INSERT INTO Accounts (account_id, income) VALUES ('5', '8322');
INSERT INTO Accounts (account_id, income) VALUES ('6', '6349');
INSERT INTO Accounts (account_id, income) VALUES ('7', '119033');
INSERT INTO Accounts (account_id, income) VALUES ('8', '2056');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '138522');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '83931');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '34531');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '72592');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '8322');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '6349');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '119033');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('8', '2056');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '43076');
INSERT INTO Accounts (account_id, income) VALUES ('2', '47940');
INSERT INTO Accounts (account_id, income) VALUES ('3', '21164');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '43076');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '47940');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '21164');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '57729');
INSERT INTO Accounts (account_id, income) VALUES ('2', '1637');
INSERT INTO Accounts (account_id, income) VALUES ('3', '39032');
INSERT INTO Accounts (account_id, income) VALUES ('4', '82671');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '57729');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '1637');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '39032');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '82671');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '46689');
INSERT INTO Accounts (account_id, income) VALUES ('2', '135357');
INSERT INTO Accounts (account_id, income) VALUES ('3', '55628');
INSERT INTO Accounts (account_id, income) VALUES ('4', '148460');
INSERT INTO Accounts (account_id, income) VALUES ('5', '12820');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '46689');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '135357');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '55628');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '148460');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '12820');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '30043');
INSERT INTO Accounts (account_id, income) VALUES ('2', '28067');
INSERT INTO Accounts (account_id, income) VALUES ('3', '149317');
INSERT INTO Accounts (account_id, income) VALUES ('4', '94688');
INSERT INTO Accounts (account_id, income) VALUES ('5', '17361');
INSERT INTO Accounts (account_id, income) VALUES ('6', '49228');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '30043');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '28067');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '149317');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '94688');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '17361');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '49228');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '9776');
INSERT INTO Accounts (account_id, income) VALUES ('2', '10061');
INSERT INTO Accounts (account_id, income) VALUES ('3', '29838');
INSERT INTO Accounts (account_id, income) VALUES ('4', '24938');
INSERT INTO Accounts (account_id, income) VALUES ('5', '35816');
INSERT INTO Accounts (account_id, income) VALUES ('6', '9318');
INSERT INTO Accounts (account_id, income) VALUES ('7', '110809');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '9776');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '10061');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '29838');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '24938');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '35816');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '9318');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '110809');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '43057');
INSERT INTO Accounts (account_id, income) VALUES ('2', '7200');
INSERT INTO Accounts (account_id, income) VALUES ('3', '70841');
INSERT INTO Accounts (account_id, income) VALUES ('4', '149851');
INSERT INTO Accounts (account_id, income) VALUES ('5', '44187');
INSERT INTO Accounts (account_id, income) VALUES ('6', '11447');
INSERT INTO Accounts (account_id, income) VALUES ('7', '34604');
INSERT INTO Accounts (account_id, income) VALUES ('8', '92042');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '43057');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '7200');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '70841');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '149851');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('5', '44187');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('6', '11447');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('7', '34604');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('8', '92042');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '67374');
INSERT INTO Accounts (account_id, income) VALUES ('2', '27797');
INSERT INTO Accounts (account_id, income) VALUES ('3', '46979');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '67374');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '27797');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '46979');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Accounts (account_id, income) VALUES ('1', '3390');
INSERT INTO Accounts (account_id, income) VALUES ('2', '41569');
INSERT INTO Accounts (account_id, income) VALUES ('3', '86202');
INSERT INTO Accounts (account_id, income) VALUES ('4', '32054');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('1', '3390');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('2', '41569');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('3', '86202');
INSERT INTO [Accounts] ([account_id], [income]) VALUES ('4', '32054');
```
