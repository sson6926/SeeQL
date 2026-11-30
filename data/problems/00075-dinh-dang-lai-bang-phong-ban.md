---
title: "Định dạng lại bảng phòng ban"
slug: "dinh-dang-lai-bang-phong-ban"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "CASE WHEN", "PIVOT"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Department`

| Column Name | Type |
| :--- | :--- |
| id | int |
| revenue | int |
| month | varchar |

`(id, month)` là khóa chính (sự kết hợp các cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về doanh thu của từng phòng ban (`id`) trong mỗi tháng (`month`).  
Cột `month` nhận một trong các giá trị sau: `["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]`.

Viết truy vấn SQL để định dạng lại bảng trên sao cho kết quả có cột mã phòng ban `id` và một cột doanh thu riêng cho **từng tháng trong năm** (`Jan_Revenue`, `Feb_Revenue`, ..., `Dec_Revenue`). Nếu một phòng ban không có doanh thu trong tháng nào đó, giá trị hiển thị ở cột tương ứng là `null`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Department`:

| id | revenue | month |
| :--- | :--- | :--- |
| 1 | 8000 | Jan |
| 2 | 9000 | Jan |
| 3 | 10000 | Feb |
| 1 | 7000 | Feb |
| 1 | 6000 | Mar |

#### Kết quả đầu ra (Output):

| id | Jan_Revenue | Feb_Revenue | Mar_Revenue | Apr_Revenue | May_Revenue | Jun_Revenue | Jul_Revenue | Aug_Revenue | Sep_Revenue | Oct_Revenue | Nov_Revenue | Dec_Revenue |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 8000 | 7000 | 6000 | null | null | null | null | null | null | null | null | null |
| 2 | 9000 | null | null | null | null | null | null | null | null | null | null | null |
| 3 | null | 10000 | null | null | null | null | null | null | null | null | null | null |

#### Giải thích:

- Phòng ban 1 có doanh thu tháng 1 là 8000, tháng 2 là 7000, tháng 3 là 6000; các tháng còn lại từ tháng 4 đến tháng 12 không có dữ liệu nên là `null`.
- Phòng ban 2 chỉ có dữ liệu tháng 1 (9000); các tháng khác là `null`.
- Phòng ban 3 chỉ có dữ liệu tháng 2 (10000); các tháng khác là `null`.
- Bảng kết quả trả về có 13 cột (1 cột `id` và 12 cột tương ứng với 12 tháng).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    id,
    SUM(CASE WHEN month = 'Jan' THEN revenue ELSE NULL END) AS Jan_Revenue,
    SUM(CASE WHEN month = 'Feb' THEN revenue ELSE NULL END) AS Feb_Revenue,
    SUM(CASE WHEN month = 'Mar' THEN revenue ELSE NULL END) AS Mar_Revenue,
    SUM(CASE WHEN month = 'Apr' THEN revenue ELSE NULL END) AS Apr_Revenue,
    SUM(CASE WHEN month = 'May' THEN revenue ELSE NULL END) AS May_Revenue,
    SUM(CASE WHEN month = 'Jun' THEN revenue ELSE NULL END) AS Jun_Revenue,
    SUM(CASE WHEN month = 'Jul' THEN revenue ELSE NULL END) AS Jul_Revenue,
    SUM(CASE WHEN month = 'Aug' THEN revenue ELSE NULL END) AS Aug_Revenue,
    SUM(CASE WHEN month = 'Sep' THEN revenue ELSE NULL END) AS Sep_Revenue,
    SUM(CASE WHEN month = 'Oct' THEN revenue ELSE NULL END) AS Oct_Revenue,
    SUM(CASE WHEN month = 'Nov' THEN revenue ELSE NULL END) AS Nov_Revenue,
    SUM(CASE WHEN month = 'Dec' THEN revenue ELSE NULL END) AS Dec_Revenue
FROM Department
GROUP BY id;
```

```sql:solution:mssql
SELECT
    [id],
    SUM(CASE WHEN [month] = 'Jan' THEN [revenue] ELSE NULL END) AS [Jan_Revenue],
    SUM(CASE WHEN [month] = 'Feb' THEN [revenue] ELSE NULL END) AS [Feb_Revenue],
    SUM(CASE WHEN [month] = 'Mar' THEN [revenue] ELSE NULL END) AS [Mar_Revenue],
    SUM(CASE WHEN [month] = 'Apr' THEN [revenue] ELSE NULL END) AS [Apr_Revenue],
    SUM(CASE WHEN [month] = 'May' THEN [revenue] ELSE NULL END) AS [May_Revenue],
    SUM(CASE WHEN [month] = 'Jun' THEN [revenue] ELSE NULL END) AS [Jun_Revenue],
    SUM(CASE WHEN [month] = 'Jul' THEN [revenue] ELSE NULL END) AS [Jul_Revenue],
    SUM(CASE WHEN [month] = 'Aug' THEN [revenue] ELSE NULL END) AS [Aug_Revenue],
    SUM(CASE WHEN [month] = 'Sep' THEN [revenue] ELSE NULL END) AS [Sep_Revenue],
    SUM(CASE WHEN [month] = 'Oct' THEN [revenue] ELSE NULL END) AS [Oct_Revenue],
    SUM(CASE WHEN [month] = 'Nov' THEN [revenue] ELSE NULL END) AS [Nov_Revenue],
    SUM(CASE WHEN [month] = 'Dec' THEN [revenue] ELSE NULL END) AS [Dec_Revenue]
FROM [Department]
GROUP BY [id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Department (
    id INT,
    revenue INT,
    month VARCHAR(5)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Department')
CREATE TABLE [Department] (
    [id] INT,
    [revenue] INT,
    [month] VARCHAR(5)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Department (id, revenue, month) values ('1', '8000', 'Jan');
insert into Department (id, revenue, month) values ('2', '9000', 'Jan');
insert into Department (id, revenue, month) values ('3', '10000', 'Feb');
insert into Department (id, revenue, month) values ('1', '7000', 'Feb');
insert into Department (id, revenue, month) values ('1', '6000', 'Mar');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8000, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 9000, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 10000, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7000, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6000, 'Mar');
```

```testcase:002-sample:sample:mysql
insert into Department (id, revenue, month) values ('1', '8000', 'Jan');
insert into Department (id, revenue, month) values ('1', '8000', 'Jan');
insert into Department (id, revenue, month) values ('2', '9000', 'Jan');
insert into Department (id, revenue, month) values ('2', '9000', 'Jan');
insert into Department (id, revenue, month) values ('3', '10000', 'Feb');
insert into Department (id, revenue, month) values ('3', '10000', 'Feb');
insert into Department (id, revenue, month) values ('1', '7000', 'Feb');
insert into Department (id, revenue, month) values ('1', '7000', 'Feb');
insert into Department (id, revenue, month) values ('1', '6000', 'Mar');
insert into Department (id, revenue, month) values ('1', '6000', 'Mar');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8000, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8000, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 9000, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 9000, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 10000, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 10000, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7000, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7000, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6000, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6000, 'Mar');
```

```testcase:003-hidden:hidden:mysql
insert into Department (id, revenue, month) values ('1', '8000', 'Jan');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8000, 'Jan');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 5000, 'Jan');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 5000, 'Jan');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 11117, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (1, 1656, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 8960, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 3113, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (2, 10673, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 9439, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 3651, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (3, 2494, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (3, 14779, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (4, 7231, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (4, 1045, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 13211, 'Sep');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 11117, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1656, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 8960, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3113, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 10673, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9439, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 3651, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 2494, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 14779, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7231, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 1045, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 13211, 'Sep');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 5052, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (1, 6945, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (1, 9093, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (1, 9732, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (2, 13529, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (2, 4548, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 6507, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 13202, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 13403, 'Jul');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 5052, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6945, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 9093, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 9732, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13529, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 4548, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6507, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13202, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13403, 'Jul');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 2495, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (1, 3097, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 11351, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 6605, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (2, 13073, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 10204, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (2, 1633, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (2, 1334, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (3, 12695, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 5822, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 14101, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 7231, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (4, 13370, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (4, 7151, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (4, 7337, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 9355, 'Mar');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 2495, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3097, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 11351, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6605, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13073, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 10204, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1633, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1334, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12695, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 5822, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 14101, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7231, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 13370, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7151, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7337, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 9355, 'Mar');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 8881, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (1, 3476, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 7046, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 1832, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (2, 5113, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 13287, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 3475, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 2234, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (4, 7199, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (4, 9708, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 9296, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (5, 11897, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (5, 14877, 'Mar');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8881, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3476, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 7046, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1832, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 5113, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13287, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 3475, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 2234, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7199, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 9708, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 9296, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 11897, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 14877, 'Mar');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 10616, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (1, 10818, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (2, 2491, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (2, 1775, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 1154, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 5368, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (3, 9435, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (3, 4365, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (3, 11541, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 13505, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 11925, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 2194, 'Apr');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 10616, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 10818, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 2491, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1775, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1154, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 5368, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9435, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4365, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 11541, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13505, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 11925, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 2194, 'Apr');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 1775, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (1, 12476, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 13404, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 3610, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (2, 3237, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (2, 8572, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (3, 6805, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (3, 3103, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (3, 3683, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 13643, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 4083, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (3, 9712, 'Oct');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1775, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 12476, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13404, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3610, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3237, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 8572, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6805, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 3103, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 3683, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13643, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4083, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9712, 'Oct');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 6117, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (1, 6263, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 10252, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 2754, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 4311, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 14618, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (3, 4410, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 5224, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (3, 12570, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 6473, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (3, 13532, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (4, 2476, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (4, 7442, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (4, 10660, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (4, 12926, 'Sep');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6117, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6263, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 10252, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 2754, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 4311, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 14618, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4410, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 5224, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12570, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6473, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13532, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 2476, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7442, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 10660, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 12926, 'Sep');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 5897, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (1, 13414, 'May');
INSERT INTO Department (id, revenue, month) VALUES (1, 4196, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (1, 14849, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (1, 9407, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (1, 3917, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (2, 13904, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 12529, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (2, 3521, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 4433, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 6003, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 12389, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (4, 7213, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (4, 13721, 'May');
INSERT INTO Department (id, revenue, month) VALUES (4, 5290, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (5, 13171, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (5, 2777, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (5, 2409, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (5, 7892, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (5, 14741, 'Feb');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 5897, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 13414, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 4196, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 14849, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 9407, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3917, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13904, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 12529, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3521, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4433, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6003, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12389, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7213, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 13721, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 5290, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 13171, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 2777, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 2409, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 7892, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 14741, 'Feb');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 13745, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (1, 6274, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 13500, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (3, 7369, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (3, 2205, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (3, 6057, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (3, 13578, 'Nov');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 13745, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6274, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13500, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 7369, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 2205, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6057, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13578, 'Nov');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 7717, 'May');
INSERT INTO Department (id, revenue, month) VALUES (1, 1327, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (1, 7516, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (1, 14512, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (1, 6489, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (2, 9469, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 12581, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 2460, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (3, 2741, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (4, 5113, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (4, 8480, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (4, 3696, 'May');
INSERT INTO Department (id, revenue, month) VALUES (4, 9507, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (4, 5562, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (5, 14643, 'May');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7717, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1327, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7516, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 14512, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6489, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 9469, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 12581, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 2460, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 2741, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 5113, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 8480, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 3696, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 9507, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 5562, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 14643, 'May');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 10519, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (1, 4080, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 1471, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 5952, 'Dec');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 10519, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 4080, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1471, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 5952, 'Dec');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 2533, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (1, 13897, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (1, 4121, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (1, 4429, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (1, 2860, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (1, 1442, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 6603, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (2, 3409, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 4062, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (3, 6403, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (3, 13216, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 5002, 'Aug');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 2533, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 13897, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 4121, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 4429, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 2860, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1442, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6603, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3409, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 4062, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6403, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13216, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 5002, 'Aug');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 3476, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (1, 3076, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (1, 3902, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (1, 13732, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 6232, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 4678, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 3647, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (3, 3293, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (3, 6737, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (3, 12669, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (3, 9441, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (3, 14872, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 12172, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (4, 14031, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (4, 6463, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (4, 7957, 'Feb');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3476, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3076, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3902, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 13732, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6232, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 4678, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3647, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 3293, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6737, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12669, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9441, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 14872, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12172, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 14031, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 6463, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7957, 'Feb');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 14870, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (1, 11157, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (1, 6723, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (1, 8547, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 7264, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 10287, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 10184, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (2, 13593, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (3, 9810, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (3, 11217, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 8564, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 12595, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (3, 3395, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 2907, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (4, 1160, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 12965, 'Jan');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 14870, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 11157, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6723, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8547, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 7264, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 10287, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 10184, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13593, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9810, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 11217, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 8564, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12595, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 3395, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 2907, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 1160, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 12965, 'Jan');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 6690, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (1, 1247, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (1, 14605, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (1, 13601, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 10779, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (2, 13388, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (2, 14194, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (2, 2893, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 1929, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (3, 9934, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 6870, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (3, 1243, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 8370, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (3, 4980, 'May');
INSERT INTO Department (id, revenue, month) VALUES (4, 11510, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (4, 4956, 'May');
INSERT INTO Department (id, revenue, month) VALUES (4, 1384, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 8100, 'Jun');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6690, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1247, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 14605, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 13601, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 10779, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13388, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 14194, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 2893, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 1929, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9934, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6870, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 1243, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 8370, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4980, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 11510, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 4956, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 1384, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 8100, 'Jun');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 7513, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 8290, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 13960, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 6755, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 14266, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (2, 3464, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 14085, 'Sep');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7513, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 8290, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 13960, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6755, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 14266, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 3464, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 14085, 'Sep');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 11813, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (1, 6839, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (1, 2799, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (2, 12464, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 11389, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (2, 8871, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 7251, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 5801, 'May');
INSERT INTO Department (id, revenue, month) VALUES (3, 1295, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 4746, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 12717, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (3, 4889, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (3, 9666, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (4, 11271, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (4, 6248, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (4, 5050, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (4, 13318, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (4, 5200, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (4, 8364, 'Apr');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 11813, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 6839, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 2799, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 12464, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 11389, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 8871, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 7251, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 5801, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 1295, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4746, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 12717, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 4889, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 9666, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 11271, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 6248, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 5050, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 13318, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 5200, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 8364, 'Apr');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 11542, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (1, 4952, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (1, 1799, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (1, 8540, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (2, 2946, 'May');
INSERT INTO Department (id, revenue, month) VALUES (2, 8706, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (2, 1455, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (2, 7543, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 6475, 'Jul');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 11542, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 4952, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1799, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8540, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 2946, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 8706, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 1455, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 7543, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6475, 'Jul');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 1383, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (1, 11811, 'May');
INSERT INTO Department (id, revenue, month) VALUES (1, 3158, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (2, 14650, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (2, 6347, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (3, 11080, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (3, 5529, 'Mar');
INSERT INTO Department (id, revenue, month) VALUES (3, 8418, 'Feb');
INSERT INTO Department (id, revenue, month) VALUES (3, 13942, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (3, 13778, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (3, 6460, 'Jul');
INSERT INTO Department (id, revenue, month) VALUES (4, 14322, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (4, 3621, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (4, 14745, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (4, 7102, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (4, 13805, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (5, 5147, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (5, 7962, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (5, 1728, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (5, 8223, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (5, 11744, 'Mar');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 1383, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 11811, 'May');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 3158, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 14650, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 6347, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 11080, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 5529, 'Mar');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 8418, 'Feb');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13942, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 13778, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 6460, 'Jul');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 14322, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 3621, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 14745, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 7102, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 13805, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 5147, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 7962, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 1728, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 8223, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 11744, 'Mar');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Department (id, revenue, month) VALUES (1, 8881, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (1, 13856, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (1, 7476, 'Apr');
INSERT INTO Department (id, revenue, month) VALUES (1, 14354, 'Dec');
INSERT INTO Department (id, revenue, month) VALUES (2, 5524, 'Jun');
INSERT INTO Department (id, revenue, month) VALUES (3, 10199, 'Oct');
INSERT INTO Department (id, revenue, month) VALUES (3, 8113, 'Sep');
INSERT INTO Department (id, revenue, month) VALUES (4, 5482, 'Jan');
INSERT INTO Department (id, revenue, month) VALUES (5, 10044, 'Aug');
INSERT INTO Department (id, revenue, month) VALUES (5, 2890, 'Nov');
INSERT INTO Department (id, revenue, month) VALUES (5, 13106, 'Jun');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 8881, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 13856, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 7476, 'Apr');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (1, 14354, 'Dec');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (2, 5524, 'Jun');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 10199, 'Oct');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (3, 8113, 'Sep');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (4, 5482, 'Jan');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 10044, 'Aug');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 2890, 'Nov');
INSERT INTO [Department] ([id], [revenue], [month]) VALUES (5, 13106, 'Jun');
```