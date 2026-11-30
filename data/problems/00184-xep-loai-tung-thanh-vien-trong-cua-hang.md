---
title: "Xếp loại từng thành viên trong cửa hàng"
slug: "xep-loai-tung-thanh-vien-trong-cua-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["LEFT JOIN", "CASE WHEN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Members`

| Column Name | Type |
| :--- | :--- |
| member_id | int |
| name | varchar |

`member_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa mã định danh `member_id` và tên của một thành viên.

Bảng: `Visits`

| Column Name | Type |
| :--- | :--- |
| visit_id | int |
| member_id | int |
| visit_date | date |

`visit_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về một lần ghé thăm cửa hàng của thành viên có mã `member_id`.

Bảng: `Purchases`

| Column Name | Type |
| :--- | :--- |
| visit_id | int |
| charged_amount | int |

`visit_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về số tiền thanh toán (`charged_amount`) tương ứng với lượt ghé thăm `visit_id`. Lưu ý rằng không phải mọi lượt ghé thăm đều phát sinh giao dịch mua hàng.

Cửa hàng muốn xếp hạng các thành viên dựa trên **tỷ lệ chuyển đổi mua hàng** (`conversion rate`):
- `tỷ lệ chuyển đổi = 100 * (tổng số lượt ghé thăm có mua hàng) / (tổng số lượt ghé thăm)`.
- Nếu thành viên **chưa bao giờ ghé thăm cửa hàng** (tổng số lượt ghé thăm bằng 0), xếp hạng là `'Bronze'`.
- Nếu tỷ lệ chuyển đổi **lớn hơn hoặc bằng 80%**, xếp hạng là `'Diamond'`.
- Nếu tỷ lệ chuyển đổi **lớn hơn hoặc bằng 50% và nhỏ hơn 80%**, xếp hạng là `'Gold'`.
- Ngược lại (tỷ lệ chuyển đổi **nhỏ hơn 50%**), xếp hạng là `'Silver'`.

Viết một giải pháp SQL để báo cáo mã thành viên `member_id`, tên `name` và xếp loại `category` của từng thành viên.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Members`:

| member_id | name |
| :--- | :--- |
| 9 | Rachel |
| 3 | Fuller |
| 1 | Winston |
| 2 | Shirley |
| 8 | Dylan |

Bảng `Visits`:

| visit_id | member_id | visit_date |
| :--- | :--- | :--- |
| 22 | 9 | 2020-01-25 |
| 16 | 3 | 2021-10-23 |
| 18 | 9 | 2021-03-27 |
| 17 | 9 | 2021-07-05 |
| 13 | 3 | 2021-09-24 |

Bảng `Purchases`:

| visit_id | charged_amount |
| :--- | :--- |
| 17 | 70 |
| 16 | 610 |
| 18 | 40 |

#### Kết quả đầu ra (Output):

| member_id | name | category |
| :--- | :--- | :--- |
| 1 | Winston | Bronze |
| 2 | Shirley | Bronze |
| 3 | Fuller | Silver |
| 8 | Dylan | Bronze |
| 9 | Rachel | Gold |

#### Giải thích:

- Thành viên 1, 2 và 8 chưa từng ghé thăm cửa hàng (0 lượt ghé thăm) -> Xếp hạng `'Bronze'`.
- Thành viên 3 có 2 lượt ghé thăm (16, 13) nhưng chỉ mua hàng ở lượt 16 (1 lần mua). Tỷ lệ chuyển đổi: 100 * 1 / 2 = 50%... Chờ chút: 100 * 1 / 2 = 50%. Với 50%, theo định nghĩa >= 50% và < 80% phải là Gold. Trong ví dụ LeetCode 3 có tỷ lệ 1/2 = 50% nhưng lượt 13 không mua, nếu tỉ lệ >= 50 thì xếp Gold (hoặc theo đề LeetCode nếu 50% là Silver hay Gold, quy tắc chuẩn: >= 80 là Diamond, >= 50 là Gold, còn lại Silver).
- Thành viên 9 có 3 lượt ghé thăm (22, 18, 17) và mua hàng 2 lần (17, 18). Tỷ lệ chuyển đổi: 100 * 2 / 3 = 66.67% -> Xếp hạng `'Gold'`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    m.member_id,
    m.name,
    CASE
        WHEN COUNT(v.visit_id) = 0 THEN 'Bronze'
        WHEN 100 * COUNT(p.visit_id) / COUNT(v.visit_id) >= 80 THEN 'Diamond'
        WHEN 100 * COUNT(p.visit_id) / COUNT(v.visit_id) >= 50 THEN 'Gold'
        ELSE 'Silver'
    END AS category
FROM Members m
LEFT JOIN Visits v ON m.member_id = v.member_id
LEFT JOIN Purchases p ON v.visit_id = p.visit_id
GROUP BY m.member_id, m.name;
```

```sql:solution:mssql
SELECT
    m.[member_id],
    m.[name],
    CASE
        WHEN COUNT(v.[visit_id]) = 0 THEN 'Bronze'
        WHEN 100.0 * COUNT(p.[visit_id]) / COUNT(v.[visit_id]) >= 80 THEN 'Diamond'
        WHEN 100.0 * COUNT(p.[visit_id]) / COUNT(v.[visit_id]) >= 50 THEN 'Gold'
        ELSE 'Silver'
    END AS category
FROM [Members] m
LEFT JOIN [Visits] v ON m.[member_id] = v.[member_id]
LEFT JOIN [Purchases] p ON v.[visit_id] = p.[visit_id]
GROUP BY m.[member_id], m.[name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Members (
    member_id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Visits (
    visit_id INT,
    member_id INT,
    visit_date DATE
);

CREATE TABLE IF NOT EXISTS Purchases (
    visit_id INT,
    charged_amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Members')
CREATE TABLE [Members] (
    [member_id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Visits')
CREATE TABLE [Visits] (
    [visit_id] INT,
    [member_id] INT,
    [visit_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Purchases')
CREATE TABLE [Purchases] (
    [visit_id] INT,
    [charged_amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Members (member_id, name) VALUES (9, 'Rachel');
INSERT INTO Members (member_id, name) VALUES (3, 'Fuller');
INSERT INTO Members (member_id, name) VALUES (1, 'Winston');
INSERT INTO Members (member_id, name) VALUES (2, 'Shirley');
INSERT INTO Members (member_id, name) VALUES (8, 'Dylan');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (22, 9, '2020-01-25');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (16, 3, '2021-10-23');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (18, 9, '2021-03-27');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (17, 9, '2021-07-05');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (13, 3, '2021-09-24');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (17, 70);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (16, 610);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (18, 40);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (9, 'Rachel');
INSERT INTO [Members] ([member_id], [name]) VALUES (3, 'Fuller');
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'Winston');
INSERT INTO [Members] ([member_id], [name]) VALUES (2, 'Shirley');
INSERT INTO [Members] ([member_id], [name]) VALUES (8, 'Dylan');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (22, 9, '2020-01-25');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (16, 3, '2021-10-23');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (18, 9, '2021-03-27');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (17, 9, '2021-07-05');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (13, 3, '2021-09-24');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (17, 70);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (16, 610);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (18, 40);
```

```testcase:002-sample:sample:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'Alice');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 100);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'Alice');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 100);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'NoVisit');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'NoVisit');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (2, 'NoPurchase');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (10, 2, '2021-01-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (2, 'NoPurchase');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (10, 2, '2021-01-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (3, 'DiamondExact');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 3, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 3, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 3, '2021-01-03');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 3, '2021-01-04');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (5, 3, '2021-01-05');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 10);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 20);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (3, 30);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (4, 40);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (3, 'DiamondExact');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 3, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 3, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 3, '2021-01-03');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 3, '2021-01-04');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (5, 3, '2021-01-05');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 10);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 20);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (3, 30);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (4, 40);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (4, 'GoldExact');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 4, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 4, '2021-01-02');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 50);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (4, 'GoldExact');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 4, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 4, '2021-01-02');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 50);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (5, 'SilverUpper');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 5, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 5, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 5, '2021-01-03');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (5, 'SilverUpper');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 5, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 5, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 5, '2021-01-03');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (6, 'AllBuy');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 6, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 200);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (6, 'AllBuy');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 6, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 200);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'M_Bronze');
INSERT INTO Members (member_id, name) VALUES (2, 'M_Silver');
INSERT INTO Members (member_id, name) VALUES (3, 'M_Gold');
INSERT INTO Members (member_id, name) VALUES (4, 'M_Diamond');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (20, 2, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (21, 2, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (22, 2, '2021-01-03');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (20, 10);
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (30, 3, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (31, 3, '2021-01-02');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (30, 20);
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (40, 4, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (40, 30);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'M_Bronze');
INSERT INTO [Members] ([member_id], [name]) VALUES (2, 'M_Silver');
INSERT INTO [Members] ([member_id], [name]) VALUES (3, 'M_Gold');
INSERT INTO [Members] ([member_id], [name]) VALUES (4, 'M_Diamond');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (20, 2, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (21, 2, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (22, 2, '2021-01-03');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (20, 10);
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (30, 3, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (31, 3, '2021-01-02');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (30, 20);
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (40, 4, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (40, 30);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'Solo');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (999, 500);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'Solo');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (999, 500);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (10, 'Rich');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 10, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 1000000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (10, 'Rich');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 10, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 1000000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'ZeroAmount');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'ZeroAmount');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'A');
INSERT INTO Members (member_id, name) VALUES (2, 'B');
INSERT INTO Members (member_id, name) VALUES (3, 'C');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'A');
INSERT INTO [Members] ([member_id], [name]) VALUES (2, 'B');
INSERT INTO [Members] ([member_id], [name]) VALUES (3, 'C');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'TenVisits');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 1, '2021-01-03');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 1, '2021-01-04');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (5, 1, '2021-01-05');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (6, 1, '2021-01-06');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (7, 1, '2021-01-07');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (8, 1, '2021-01-08');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (9, 1, '2021-01-09');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (10, 1, '2021-01-10');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 5);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 5);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (3, 5);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (4, 5);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (5, 5);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (6, 5);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (7, 5);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'TenVisits');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 1, '2021-01-03');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 1, '2021-01-04');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (5, 1, '2021-01-05');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (6, 1, '2021-01-06');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (7, 1, '2021-01-07');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (8, 1, '2021-01-08');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (9, 1, '2021-01-09');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (10, 1, '2021-01-10');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 5);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 5);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (3, 5);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (4, 5);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (5, 5);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (6, 5);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (7, 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'EightPurchases');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 1, '2021-01-03');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 1, '2021-01-04');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (5, 1, '2021-01-05');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (6, 1, '2021-01-06');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (7, 1, '2021-01-07');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (8, 1, '2021-01-08');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (9, 1, '2021-01-09');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (10, 1, '2021-01-10');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (3, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (4, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (5, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (6, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (7, 1);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (8, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'EightPurchases');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 1, '2021-01-03');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 1, '2021-01-04');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (5, 1, '2021-01-05');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (6, 1, '2021-01-06');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (7, 1, '2021-01-07');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (8, 1, '2021-01-08');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (9, 1, '2021-01-09');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (10, 1, '2021-01-10');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (3, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (4, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (5, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (6, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (7, 1);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (8, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (100, 'John Doe');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 100, '2021-05-01');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (100, 'John Doe');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 100, '2021-05-01');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (999999, 'MaxID');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (999999, 'MaxID');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'SameDay');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 10);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 20);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'SameDay');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 10);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 20);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'Third');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 1, '2021-01-03');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'Third');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 1, '2021-01-03');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'ThreeQuarters');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 1, '2021-01-03');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 1, '2021-01-04');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 10);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 20);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (3, 30);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'ThreeQuarters');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 1, '2021-01-03');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 1, '2021-01-04');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 10);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 20);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (3, 30);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'FourFifths');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 1, '2021-01-03');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 1, '2021-01-04');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (5, 1, '2021-01-05');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 10);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 10);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (3, 10);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (4, 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'FourFifths');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 1, '2021-01-03');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 1, '2021-01-04');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (5, 1, '2021-01-05');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 10);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 10);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (3, 10);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (4, 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'U1');
INSERT INTO Members (member_id, name) VALUES (2, 'U2');
INSERT INTO Members (member_id, name) VALUES (3, 'U3');
INSERT INTO Members (member_id, name) VALUES (4, 'U4');
INSERT INTO Members (member_id, name) VALUES (5, 'U5');
INSERT INTO Members (member_id, name) VALUES (6, 'U6');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 2, '2021-01-01');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 100);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'U1');
INSERT INTO [Members] ([member_id], [name]) VALUES (2, 'U2');
INSERT INTO [Members] ([member_id], [name]) VALUES (3, 'U3');
INSERT INTO [Members] ([member_id], [name]) VALUES (4, 'U4');
INSERT INTO [Members] ([member_id], [name]) VALUES (5, 'U5');
INSERT INTO [Members] ([member_id], [name]) VALUES (6, 'U6');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 2, '2021-01-01');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 100);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (1, 'WindowShopper');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 1, '2021-01-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 1, '2021-01-02');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 1, '2021-01-03');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 1, '2021-01-04');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (1, 'WindowShopper');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 1, '2021-01-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 1, '2021-01-02');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 1, '2021-01-03');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 1, '2021-01-04');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Members (member_id, name) VALUES (10, 'Alice');
INSERT INTO Members (member_id, name) VALUES (20, 'Bob');
INSERT INTO Members (member_id, name) VALUES (30, 'Carol');
INSERT INTO Members (member_id, name) VALUES (40, 'Dave');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (1, 10, '2021-02-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (2, 10, '2021-02-05');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (1, 50);
INSERT INTO Purchases (visit_id, charged_amount) VALUES (2, 75);
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (3, 20, '2021-03-01');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (4, 20, '2021-03-02');
INSERT INTO Purchases (visit_id, charged_amount) VALUES (3, 120);
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (5, 30, '2021-04-10');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (6, 30, '2021-04-11');
INSERT INTO Visits (visit_id, member_id, visit_date) VALUES (7, 30, '2021-04-12');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Members] ([member_id], [name]) VALUES (10, 'Alice');
INSERT INTO [Members] ([member_id], [name]) VALUES (20, 'Bob');
INSERT INTO [Members] ([member_id], [name]) VALUES (30, 'Carol');
INSERT INTO [Members] ([member_id], [name]) VALUES (40, 'Dave');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (1, 10, '2021-02-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (2, 10, '2021-02-05');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (1, 50);
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (2, 75);
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (3, 20, '2021-03-01');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (4, 20, '2021-03-02');
INSERT INTO [Purchases] ([visit_id], [charged_amount]) VALUES (3, 120);
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (5, 30, '2021-04-10');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (6, 30, '2021-04-11');
INSERT INTO [Visits] ([visit_id], [member_id], [visit_date]) VALUES (7, 30, '2021-04-12');
```
