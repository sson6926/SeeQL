---
title: "Hiệu quả quảng cáo"
slug: "hieu-qua-quang-cao"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "CONDITIONAL LOGIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Ads`

| Column Name | Type |
| :--- | :--- |
| ad_id | int |
| user_id | int |
| action | enum |

Tổ hợp `(ad_id, user_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin hành động của người dùng `user_id` đối với quảng cáo `ad_id`. Cột `action` có giá trị là một trong các giá trị: `'Clicked'` (đã nhấp), `'Viewed'` (đã xem), hoặc `'Ignored'` (đã bỏ qua).

Một công ty truyền thông trực tuyến muốn đánh giá hiệu quả quảng cáo bằng tỷ lệ nhấp chuột (Click-Through Rate - CTR).  
CTR của một quảng cáo được tính theo công thức:
$$\text{CTR} = \frac{\text{Số lượt Clicked}}{\text{Số lượt Clicked} + \text{Số lượt Viewed}} \times 100$$
Nếu cả hai số lượt Clicked và Viewed của một quảng cáo đều bằng 0, CTR được quy ước bằng 0.

Viết giải pháp SQL để tính `ctr` cho từng quảng cáo, làm tròn đến **2 chữ số thập phân**.

Trả về bảng kết quả được sắp xếp theo `ctr` **giảm dần**, trong trường hợp bằng điểm CTR thì sắp xếp theo `ad_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Ads`:

| ad_id | user_id | action |
| :--- | :--- | :--- |
| 1 | 1 | Clicked |
| 2 | 2 | Clicked |
| 3 | 3 | Viewed |
| 5 | 5 | Ignored |
| 1 | 7 | Ignored |
| 2 | 7 | Viewed |
| 3 | 5 | Clicked |
| 1 | 4 | Viewed |
| 2 | 11 | Viewed |
| 1 | 2 | Clicked |

#### Kết quả đầu ra (Output):

| ad_id | ctr |
| :--- | :--- |
| 1 | 66.67 |
| 3 | 50.00 |
| 2 | 33.33 |
| 5 | 0.00 |

#### Giải thích:

- Quảng cáo 1: Clicked = 2, Viewed = 1 -> CTR = (2 / 3) * 100 = 66.67%.
- Quảng cáo 3: Clicked = 1, Viewed = 1 -> CTR = (1 / 2) * 100 = 50.00%.
- Quảng cáo 2: Clicked = 1, Viewed = 2 -> CTR = (1 / 3) * 100 = 33.33%.
- Quảng cáo 5: Clicked = 0, Viewed = 0, Ignored = 1 -> CTR = 0.00%.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    ad_id,
    ROUND(
        COALESCE(
            SUM(CASE WHEN action = 'Clicked' THEN 1.0 ELSE 0 END) /
            NULLIF(SUM(CASE WHEN action IN ('Clicked', 'Viewed') THEN 1.0 ELSE 0 END), 0) * 100
        , 0), 2
    ) AS ctr
FROM Ads
GROUP BY ad_id
ORDER BY ctr DESC, ad_id ASC;
```

```sql:solution:mssql
SELECT
    [ad_id],
    ROUND(
        COALESCE(
            SUM(CASE WHEN [action] = 'Clicked' THEN 1.0 ELSE 0 END) /
            NULLIF(SUM(CASE WHEN [action] IN ('Clicked', 'Viewed') THEN 1.0 ELSE 0 END), 0) * 100
        , 0), 2
    ) AS ctr
FROM [Ads]
GROUP BY [ad_id]
ORDER BY ctr DESC, [ad_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Ads (
    ad_id INT,
    user_id INT,
    action ENUM('Clicked', 'Viewed', 'Ignored')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Ads')
CREATE TABLE [Ads] (
    [ad_id] INT,
    [user_id] INT,
    [action] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '3', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '5', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '7', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '7', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '5', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '4', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '11', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '2', 'Clicked');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 3, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 5, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 7, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 7, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 5, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 4, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 11, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 2, 'Clicked');
```

```testcase:002-sample:sample:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '3', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '3', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '5', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '5', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '7', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '7', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '7', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '7', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '5', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '5', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '4', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '4', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '11', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '11', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '2', 'Clicked');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 3, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 3, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 5, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 5, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 7, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 7, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 7, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 7, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 5, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 5, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 4, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 4, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 11, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 11, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 2, 'Clicked');
```

```testcase:003-sample:sample:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Ignored');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Ignored');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Viewed');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Viewed');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('20', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('10', '1', 'Clicked');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (20, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (10, 1, 'Clicked');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '2', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '1', 'Viewed');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 2, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 1, 'Viewed');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '6', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '13', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '2', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '20', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '18', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '29', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '4', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '25', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '25', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '8', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('6', '19', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('6', '10', 'Viewed');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 6, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 13, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 2, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 20, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 18, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 29, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 4, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 25, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 25, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 8, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (6, 19, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (6, 10, 'Viewed');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('7', '6', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('16', '3', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '26', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '7', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '5', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '11', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '15', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '27', 'Viewed');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (7, 6, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (16, 3, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 26, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 7, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 5, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 11, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 15, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 27, 'Viewed');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '23', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '27', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '28', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '10', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '18', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '14', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '17', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('3', '1', 'Ignored');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 23, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 27, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 28, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 10, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 18, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 14, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 17, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (3, 1, 'Ignored');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '12', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '22', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('10', '16', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('10', '2', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '9', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '23', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '6', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '14', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '11', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('16', '9', 'Clicked');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 12, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 22, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (10, 16, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (10, 2, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 9, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 23, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 6, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 14, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 11, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (16, 9, 'Clicked');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '11', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '12', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '2', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '21', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '28', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('6', '18', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '4', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '5', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '23', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '29', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '16', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '21', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '14', 'Clicked');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 11, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 12, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 2, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 21, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 28, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (6, 18, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 4, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 5, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 23, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 29, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 16, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 21, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 14, 'Clicked');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '27', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '14', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '29', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '6', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '13', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '15', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '16', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '25', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '20', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Viewed');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 27, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 14, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 29, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 6, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 13, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 15, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 16, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 25, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 20, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Viewed');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '11', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '7', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '24', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '19', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '6', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '8', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '17', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '28', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '14', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '29', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '22', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('7', '5', 'Clicked');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 11, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 7, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 24, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 19, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 6, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 8, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 17, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 28, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 14, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 29, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 22, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (7, 5, 'Clicked');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('13', '19', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('13', '29', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '10', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '24', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '29', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('9', '25', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '17', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '21', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '5', 'Ignored');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (13, 19, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (13, 29, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 10, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 24, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 29, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (9, 25, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 17, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 21, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 5, 'Ignored');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '26', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '8', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '4', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '19', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '10', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '24', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '28', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '6', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '27', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '3', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '16', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '27', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '21', 'Viewed');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 26, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 8, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 4, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 19, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 10, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 24, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 28, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 6, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 27, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 3, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 16, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 27, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 21, 'Viewed');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '26', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '18', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '23', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('5', '16', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '7', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '27', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '3', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('19', '7', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '21', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '7', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '18', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '29', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('10', '12', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('10', '15', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('10', '17', 'Viewed');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 26, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 18, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 23, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (5, 16, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 7, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 27, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 3, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (19, 7, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 21, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 7, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 18, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 29, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (10, 12, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (10, 15, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (10, 17, 'Viewed');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '27', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '21', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '26', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('15', '27', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '12', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('13', '19', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('13', '18', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('13', '16', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('13', '5', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '11', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '15', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '28', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '4', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '10', 'Clicked');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 27, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 21, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 26, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (15, 27, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 12, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (13, 19, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (13, 18, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (13, 16, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (13, 5, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 11, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 15, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 28, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 4, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 10, 'Clicked');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '25', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '24', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '21', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('16', '9', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('16', '28', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('16', '25', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('16', '12', 'Ignored');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 25, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 24, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 21, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (16, 9, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (16, 28, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (16, 25, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (16, 12, 'Ignored');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '12', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('9', '26', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('9', '10', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('9', '21', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('9', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '7', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '14', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '9', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('2', '22', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '7', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '12', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '26', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '10', 'Viewed');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 12, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (9, 26, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (9, 10, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (9, 21, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (9, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 7, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 14, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 9, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (2, 22, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 7, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 12, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 26, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 10, 'Viewed');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '4', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '15', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '27', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '18', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('12', '1', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '10', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '23', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('8', '16', 'Clicked');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 4, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 15, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 27, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 18, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (12, 1, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 10, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 23, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (8, 16, 'Clicked');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '28', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '23', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '6', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '9', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '5', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '17', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '4', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '23', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '1', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('4', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('6', '2', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('6', '24', 'Viewed');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 28, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 23, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 6, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 9, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 5, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 17, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 4, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 23, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 1, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (4, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (6, 2, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (6, 24, 'Viewed');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '6', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '25', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '23', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('17', '8', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '6', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '27', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('18', '25', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '17', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '23', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '7', 'Clicked');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('14', '24', 'Ignored');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '5', 'Viewed');

INSERT INTO Ads (ad_id, user_id, action) VALUES ('1', '4', 'Viewed');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 6, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 25, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 23, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (17, 8, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 6, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 27, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (18, 25, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 17, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 23, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 7, 'Clicked');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (14, 24, 'Ignored');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 5, 'Viewed');

INSERT INTO [Ads] ([ad_id], [user_id], [action]) VALUES (1, 4, 'Viewed');
```
