---
title: "Doanh nghiệp hoạt động tích cực"
slug: "doanh-nghiep-hoat-dong-tich-cuc"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Events`

| Column Name | Type |
| :--- | :--- |
| business_id | int |
| event_type | varchar |
| occurrences | int |

`(business_id, event_type)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng ghi nhận số lần một loại sự kiện cụ thể (`event_type`) đã diễn ra tại một doanh nghiệp (`business_id`).

**Mức độ hoạt động trung bình** của một loại sự kiện (`event_type`) là số lượt xuất hiện (`occurrences`) trung bình của loại sự kiện đó tính trên tất cả các doanh nghiệp có sự kiện này.

Một **doanh nghiệp hoạt động tích cực** là doanh nghiệp có **nhiều hơn một** loại sự kiện có số lần diễn ra (`occurrences`) **lớn hơn nghiêm ngặt** mức độ hoạt động trung bình của loại sự kiện đó.

Viết truy vấn SQL để tìm tất cả các doanh nghiệp hoạt động tích cực.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Events`:

| business_id | event_type | occurrences |
| :--- | :--- | :--- |
| 1 | reviews | 7 |
| 3 | reviews | 3 |
| 1 | ads | 11 |
| 2 | ads | 7 |
| 3 | ads | 6 |
| 1 | page views | 3 |
| 2 | page views | 12 |

#### Kết quả đầu ra (Output):

| business_id |
| :--- |
| 1 |

#### Giải thích:

- Sự kiện `'reviews'`: Trung bình occurrences là `(7 + 3) / 2 = 5.0`. Doanh nghiệp 1 có 7 > 5.0.
- Sự kiện `'ads'`: Trung bình occurrences là `(11 + 7 + 6) / 3 = 8.0`. Doanh nghiệp 1 có 11 > 8.0.
- Sự kiện `'page views'`: Trung bình occurrences là `(3 + 12) / 2 = 7.5`. Doanh nghiệp 2 có 12 > 7.5.
- Doanh nghiệp 1 có 2 loại sự kiện (`'reviews'` và `'ads'`) vượt mức trung bình, do đó là doanh nghiệp hoạt động tích cực.
- Doanh nghiệp 2 chỉ có 1 sự kiện (`'page views'`) vượt mức trung bình.
- Doanh nghiệp 3 không có sự kiện nào vượt mức trung bình.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH EventAvg AS (
    SELECT
        event_type,
        AVG(occurrences) AS avg_occ
    FROM Events
    GROUP BY event_type
)
SELECT e.business_id
FROM Events e
JOIN EventAvg ea ON e.event_type = ea.event_type
WHERE e.occurrences > ea.avg_occ
GROUP BY e.business_id
HAVING COUNT(e.event_type) > 1;
```

```sql:solution:mssql
WITH EventAvg AS (
    SELECT
        [event_type],
        AVG([occurrences] * 1.0) AS avg_occ
    FROM [Events]
    GROUP BY [event_type]
)
SELECT e.[business_id]
FROM [Events] e
JOIN EventAvg ea ON e.[event_type] = ea.[event_type]
WHERE e.[occurrences] > ea.avg_occ
GROUP BY e.[business_id]
HAVING COUNT(e.[event_type]) > 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Events (
    business_id INT,
    event_type VARCHAR(20),
    occurrences INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Events')
CREATE TABLE [Events] (
    [business_id] INT,
    [event_type] VARCHAR(20),
    [occurrences] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Events (business_id, event_type, occurrences) values ('1', 'reviews', '7');
insert into Events (business_id, event_type, occurrences) values ('3', 'reviews', '3');
insert into Events (business_id, event_type, occurrences) values ('1', 'ads', '11');
insert into Events (business_id, event_type, occurrences) values ('2', 'ads', '7');
insert into Events (business_id, event_type, occurrences) values ('3', 'ads', '6');
insert into Events (business_id, event_type, occurrences) values ('1', 'page views', '3');
insert into Events (business_id, event_type, occurrences) values ('2', 'page views', '12');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page views', 12);
```

```testcase:002-sample:sample:mysql
insert into Events (business_id, event_type, occurrences) values ('1', 'reviews', '7');
insert into Events (business_id, event_type, occurrences) values ('1', 'reviews', '7');
insert into Events (business_id, event_type, occurrences) values ('3', 'reviews', '3');
insert into Events (business_id, event_type, occurrences) values ('3', 'reviews', '3');
insert into Events (business_id, event_type, occurrences) values ('1', 'ads', '11');
insert into Events (business_id, event_type, occurrences) values ('1', 'ads', '11');
insert into Events (business_id, event_type, occurrences) values ('2', 'ads', '7');
insert into Events (business_id, event_type, occurrences) values ('2', 'ads', '7');
insert into Events (business_id, event_type, occurrences) values ('3', 'ads', '6');
insert into Events (business_id, event_type, occurrences) values ('3', 'ads', '6');
insert into Events (business_id, event_type, occurrences) values ('1', 'page views', '3');
insert into Events (business_id, event_type, occurrences) values ('1', 'page views', '3');
insert into Events (business_id, event_type, occurrences) values ('2', 'page views', '12');
insert into Events (business_id, event_type, occurrences) values ('2', 'page views', '12');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page views', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page views', 12);
```

```testcase:003-hidden:hidden:mysql
insert into Events (business_id, event_type, occurrences) values ('1', 'reviews', '7');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 7);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 22);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 22);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'clicks', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'clicks', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 22);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 7);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 7);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 22);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 7);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'page_views', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'ads', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'clicks', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'reviews', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'clicks', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'purchases', 7);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'clicks', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'purchases', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'page_views', 28);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'page_views', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'ads', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'clicks', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'reviews', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'clicks', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'purchases', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'clicks', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'purchases', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'page_views', 28);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'reviews', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'page_views', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'ads', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'clicks', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'page_views', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'ads', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'purchases', 4);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'reviews', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'page_views', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'ads', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'clicks', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'page_views', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'ads', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'purchases', 4);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'ads', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'purchases', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'clicks', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'reviews', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'page_views', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'ads', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'reviews', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'clicks', 6);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'ads', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'purchases', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'clicks', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'reviews', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'page_views', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'ads', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'reviews', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'clicks', 6);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 27);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 27);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 7);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'clicks', 7);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'reviews', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'ads', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'page_views', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'purchases', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'ads', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'reviews', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'page_views', 15);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'clicks', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'reviews', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'ads', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'page_views', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'purchases', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'ads', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'reviews', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'page_views', 15);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 16);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 16);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'page_views', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'ads', 16);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'page_views', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'ads', 16);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 22);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 22);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 28);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 16);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 28);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 16);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 7);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 16);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 16);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'purchases', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'reviews', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'clicks', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'reviews', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'purchases', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'ads', 12);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'page_views', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'page_views', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'purchases', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'clicks', 21);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'purchases', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'reviews', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'clicks', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'reviews', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'purchases', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'ads', 12);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'page_views', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'page_views', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'purchases', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'clicks', 21);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 6);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 8);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 27);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 6);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 8);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 27);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 5);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 6);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 5);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 6);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 9);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 4);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 25);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'purchases', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'clicks', 7);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 19);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 30);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'reviews', 22);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'ads', 25);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 9);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 4);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 25);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'purchases', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'clicks', 7);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 19);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 30);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'reviews', 22);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'ads', 25);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'page_views', 14);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'clicks', 11);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'purchases', 10);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'reviews', 29);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (1, 'ads', 18);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'clicks', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'page_views', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'reviews', 27);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (2, 'ads', 15);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'page_views', 21);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'purchases', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'reviews', 16);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (3, 'ads', 23);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'page_views', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'ads', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'reviews', 20);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'clicks', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (4, 'purchases', 24);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'page_views', 17);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (5, 'clicks', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'purchases', 2);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'ads', 3);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'reviews', 26);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (6, 'page_views', 13);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'clicks', 1);
INSERT INTO Events (business_id, event_type, occurrences) VALUES (7, 'reviews', 5);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'page_views', 14);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'clicks', 11);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'purchases', 10);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'reviews', 29);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (1, 'ads', 18);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'clicks', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'page_views', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'reviews', 27);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (2, 'ads', 15);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'page_views', 21);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'purchases', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'reviews', 16);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (3, 'ads', 23);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'page_views', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'ads', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'reviews', 20);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'clicks', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (4, 'purchases', 24);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'page_views', 17);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (5, 'clicks', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'purchases', 2);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'ads', 3);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'reviews', 26);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (6, 'page_views', 13);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'clicks', 1);
INSERT INTO [Events] ([business_id], [event_type], [occurrences]) VALUES (7, 'reviews', 5);
```