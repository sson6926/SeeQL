---
title: "Báo cáo các ngày liên tiếp"
slug: "bao-cao-cac-ngay-lien-tiep"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Failed`

| Column Name | Type |
| :--- | :--- |
| fail_date | date |

`fail_date` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa các ngày mà các tác vụ trong hệ thống bị thất bại.

Bảng: `Succeeded`

| Column Name | Type |
| :--- | :--- |
| success_date | date |

`success_date` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa các ngày mà các tác vụ trong hệ thống thực hiện thành công.

Một hệ thống giám sát theo dõi trạng thái hoạt động mỗi ngày: hoặc là thất bại (`failed`), hoặc là thành công (`succeeded`). Trong cùng một ngày, hệ thống sẽ không có cả hai trạng thái.

Viết giải pháp SQL để tạo báo cáo về các khoảng thời gian liên tiếp có cùng trạng thái hoạt động trong năm **2019**, bao gồm các cột `period_state`, `start_date` và `end_date`.
- `period_state` có giá trị là `'failed'` nếu các tác vụ trong khoảng thời gian đó thất bại, hoặc `'succeeded'` nếu các tác vụ thành công.
- Khoảng thời gian được tính từ ngày bắt đầu `start_date` đến ngày kết thúc `end_date`.

Trả về bảng kết quả được sắp xếp theo `start_date` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Failed`:

| fail_date |
| :--- |
| 2018-12-28 |
| 2018-12-29 |
| 2019-01-04 |
| 2019-01-05 |

Bảng `Succeeded`:

| success_date |
| :--- |
| 2018-12-30 |
| 2018-12-31 |
| 2019-01-01 |
| 2019-01-02 |
| 2019-01-03 |
| 2019-01-06 |

#### Kết quả đầu ra (Output):

| period_state | start_date | end_date |
| :--- | :--- | :--- |
| succeeded | 2019-01-01 | 2019-01-03 |
| failed | 2019-01-04 | 2019-01-05 |
| succeeded | 2019-01-06 | 2019-01-06 |

#### Giải thích:

- Các ngày trong năm 2018 bị loại bỏ vì chỉ xét năm 2019.
- Từ 2019-01-01 đến 2019-01-03: Tất cả đều thành công (`succeeded`).
- Từ 2019-01-04 đến 2019-01-05: Tất cả đều thất bại (`failed`).
- Ngày 2019-01-06: Thành công (`succeeded`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT fail_date AS dt, 'failed' AS period_state
    FROM Failed
    WHERE fail_date BETWEEN '2019-01-01' AND '2019-12-31'
    UNION ALL
    SELECT success_date AS dt, 'succeeded' AS period_state
    FROM Succeeded
    WHERE success_date BETWEEN '2019-01-01' AND '2019-12-31'
),
G AS (
    SELECT period_state, dt,
           SUBDATE(dt, INTERVAL ROW_NUMBER() OVER (PARTITION BY period_state ORDER BY dt) DAY) AS grp
    FROM T
)
SELECT period_state, MIN(dt) AS start_date, MAX(dt) AS end_date
FROM G
GROUP BY period_state, grp
ORDER BY start_date ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT [fail_date] AS dt, 'failed' AS period_state
    FROM [Failed]
    WHERE [fail_date] BETWEEN '2019-01-01' AND '2019-12-31'
    UNION ALL
    SELECT [success_date] AS dt, 'succeeded' AS period_state
    FROM [Succeeded]
    WHERE [success_date] BETWEEN '2019-01-01' AND '2019-12-31'
),
G AS (
    SELECT period_state, dt,
           DATEADD(day, -ROW_NUMBER() OVER (PARTITION BY period_state ORDER BY dt), dt) AS grp
    FROM T
)
SELECT period_state, MIN(dt) AS start_date, MAX(dt) AS end_date
FROM G
GROUP BY period_state, grp
ORDER BY start_date ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Failed (
    fail_date DATE
);

CREATE TABLE IF NOT EXISTS Succeeded (
    success_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Failed')
CREATE TABLE [Failed] (
    [fail_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Succeeded')
CREATE TABLE [Succeeded] (
    [success_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Failed (fail_date) VALUES ('2018-12-28');

INSERT INTO Failed (fail_date) VALUES ('2018-12-29');

INSERT INTO Failed (fail_date) VALUES ('2019-01-04');

INSERT INTO Failed (fail_date) VALUES ('2019-01-05');

INSERT INTO Succeeded (success_date) VALUES ('2018-12-30');

INSERT INTO Succeeded (success_date) VALUES ('2018-12-31');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-06');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-28');

INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-29');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2018-12-30');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2018-12-31');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-06');
```

```testcase:002-sample:sample:mysql
INSERT INTO Failed (fail_date) VALUES ('2018-12-28');

INSERT INTO Failed (fail_date) VALUES ('2018-12-28');

INSERT INTO Failed (fail_date) VALUES ('2018-12-29');

INSERT INTO Failed (fail_date) VALUES ('2018-12-29');

INSERT INTO Failed (fail_date) VALUES ('2019-01-04');

INSERT INTO Failed (fail_date) VALUES ('2019-01-04');

INSERT INTO Failed (fail_date) VALUES ('2019-01-05');

INSERT INTO Failed (fail_date) VALUES ('2019-01-05');

INSERT INTO Succeeded (success_date) VALUES ('2018-12-30');

INSERT INTO Succeeded (success_date) VALUES ('2018-12-30');

INSERT INTO Succeeded (success_date) VALUES ('2018-12-31');

INSERT INTO Succeeded (success_date) VALUES ('2018-12-31');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-06');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-06');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-28');

INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-28');

INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-29');

INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-29');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-05');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2018-12-30');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2018-12-30');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2018-12-31');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2018-12-31');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-06');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-06');
```

```testcase:003-sample:sample:mysql
INSERT INTO Failed (fail_date) VALUES ('2018-12-28');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2018-12-28');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-05-10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-10');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-07-20');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-20');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2018-05-01');

INSERT INTO Succeeded (success_date) VALUES ('2020-01-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2018-05-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2020-01-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-01-01');

INSERT INTO Failed (fail_date) VALUES ('2019-01-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-03');

INSERT INTO Failed (fail_date) VALUES ('2019-01-04');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-05');

INSERT INTO Failed (fail_date) VALUES ('2019-01-06');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-01');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-03');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-04');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-05');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-06');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-03-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-04');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-05');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-06');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-07');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-08');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-09');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-11');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-12');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-13');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-15');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-04');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-06');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-07');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-08');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-09');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-11');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-12');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-13');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-15');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-03-16');

INSERT INTO Failed (fail_date) VALUES ('2019-03-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-18');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-19');

INSERT INTO Failed (fail_date) VALUES ('2019-03-20');

INSERT INTO Failed (fail_date) VALUES ('2019-03-21');

INSERT INTO Failed (fail_date) VALUES ('2019-03-22');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-24');

INSERT INTO Failed (fail_date) VALUES ('2019-03-25');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-26');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-27');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-28');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-29');

INSERT INTO Failed (fail_date) VALUES ('2019-03-30');

INSERT INTO Failed (fail_date) VALUES ('2019-03-31');

INSERT INTO Failed (fail_date) VALUES ('2019-04-01');

INSERT INTO Failed (fail_date) VALUES ('2019-04-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-03');

INSERT INTO Failed (fail_date) VALUES ('2019-04-04');

INSERT INTO Failed (fail_date) VALUES ('2019-04-05');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-06');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-07');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-08');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-18');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-22');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-24');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-25');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-26');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-27');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-28');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-29');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-30');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-31');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-01');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-03');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-06');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-07');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-08');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-02-16');

INSERT INTO Failed (fail_date) VALUES ('2019-02-17');

INSERT INTO Failed (fail_date) VALUES ('2019-02-18');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-19');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-20');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-21');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-22');

INSERT INTO Failed (fail_date) VALUES ('2019-02-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-25');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-17');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-18');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-19');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-20');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-21');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-22');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-25');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-03-01');

INSERT INTO Failed (fail_date) VALUES ('2019-03-02');

INSERT INTO Failed (fail_date) VALUES ('2019-03-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-04');

INSERT INTO Failed (fail_date) VALUES ('2019-03-05');

INSERT INTO Failed (fail_date) VALUES ('2019-03-06');

INSERT INTO Failed (fail_date) VALUES ('2019-03-07');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-08');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-09');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-11');

INSERT INTO Failed (fail_date) VALUES ('2019-03-12');

INSERT INTO Failed (fail_date) VALUES ('2019-03-13');

INSERT INTO Failed (fail_date) VALUES ('2019-03-14');

INSERT INTO Failed (fail_date) VALUES ('2019-03-15');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-01');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-02');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-05');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-06');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-07');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-08');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-09');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-11');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-12');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-13');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-14');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-15');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-05-13');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-15');

INSERT INTO Failed (fail_date) VALUES ('2019-05-16');

INSERT INTO Failed (fail_date) VALUES ('2019-05-17');

INSERT INTO Failed (fail_date) VALUES ('2019-05-18');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-19');

INSERT INTO Failed (fail_date) VALUES ('2019-05-20');

INSERT INTO Failed (fail_date) VALUES ('2019-05-21');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-22');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-24');

INSERT INTO Failed (fail_date) VALUES ('2019-05-25');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-26');

INSERT INTO Succeeded (success_date) VALUES ('2019-05-27');

INSERT INTO Failed (fail_date) VALUES ('2019-05-28');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-13');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-15');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-17');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-18');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-21');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-22');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-24');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-25');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-26');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-05-27');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-05-28');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-02-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-04');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-05');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-06');

INSERT INTO Failed (fail_date) VALUES ('2019-02-07');

INSERT INTO Failed (fail_date) VALUES ('2019-02-08');

INSERT INTO Failed (fail_date) VALUES ('2019-02-09');

INSERT INTO Failed (fail_date) VALUES ('2019-02-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-11');

INSERT INTO Failed (fail_date) VALUES ('2019-02-12');

INSERT INTO Failed (fail_date) VALUES ('2019-02-13');

INSERT INTO Failed (fail_date) VALUES ('2019-02-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-15');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-16');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-17');

INSERT INTO Failed (fail_date) VALUES ('2019-02-18');

INSERT INTO Failed (fail_date) VALUES ('2019-02-19');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-20');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-04');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-06');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-07');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-08');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-09');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-11');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-12');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-13');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-15');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-16');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-17');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-18');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-19');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-20');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-07-01');

INSERT INTO Failed (fail_date) VALUES ('2019-07-02');

INSERT INTO Failed (fail_date) VALUES ('2019-07-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-04');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-05');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-06');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-07');

INSERT INTO Failed (fail_date) VALUES ('2019-07-08');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-09');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-11');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-01');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-02');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-04');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-06');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-07');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-08');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-09');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-11');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-07-15');

INSERT INTO Failed (fail_date) VALUES ('2019-07-16');

INSERT INTO Failed (fail_date) VALUES ('2019-07-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-18');

INSERT INTO Failed (fail_date) VALUES ('2019-07-19');

INSERT INTO Failed (fail_date) VALUES ('2019-07-20');

INSERT INTO Failed (fail_date) VALUES ('2019-07-21');

INSERT INTO Failed (fail_date) VALUES ('2019-07-22');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-25');

INSERT INTO Failed (fail_date) VALUES ('2019-07-26');

INSERT INTO Failed (fail_date) VALUES ('2019-07-27');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-28');

INSERT INTO Failed (fail_date) VALUES ('2019-07-29');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-30');

INSERT INTO Succeeded (success_date) VALUES ('2019-07-31');

INSERT INTO Succeeded (success_date) VALUES ('2019-08-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-08-02');

INSERT INTO Failed (fail_date) VALUES ('2019-08-03');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-15');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-18');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-22');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-25');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-27');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-28');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-07-29');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-30');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-07-31');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-08-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-08-02');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-08-03');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-06-07');

INSERT INTO Failed (fail_date) VALUES ('2019-06-08');

INSERT INTO Failed (fail_date) VALUES ('2019-06-09');

INSERT INTO Failed (fail_date) VALUES ('2019-06-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-06-11');

INSERT INTO Succeeded (success_date) VALUES ('2019-06-12');

INSERT INTO Failed (fail_date) VALUES ('2019-06-13');

INSERT INTO Failed (fail_date) VALUES ('2019-06-14');

INSERT INTO Failed (fail_date) VALUES ('2019-06-15');

INSERT INTO Succeeded (success_date) VALUES ('2019-06-16');

INSERT INTO Succeeded (success_date) VALUES ('2019-06-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-06-18');

INSERT INTO Failed (fail_date) VALUES ('2019-06-19');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-07');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-08');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-09');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-06-11');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-06-12');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-13');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-14');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-15');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-06-16');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-06-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-06-18');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-06-19');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-04-09');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-11');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-12');

INSERT INTO Failed (fail_date) VALUES ('2019-04-13');

INSERT INTO Failed (fail_date) VALUES ('2019-04-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-15');

INSERT INTO Failed (fail_date) VALUES ('2019-04-16');

INSERT INTO Failed (fail_date) VALUES ('2019-04-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-18');

INSERT INTO Failed (fail_date) VALUES ('2019-04-19');

INSERT INTO Failed (fail_date) VALUES ('2019-04-20');

INSERT INTO Failed (fail_date) VALUES ('2019-04-21');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-22');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-25');

INSERT INTO Failed (fail_date) VALUES ('2019-04-26');

INSERT INTO Failed (fail_date) VALUES ('2019-04-27');

INSERT INTO Failed (fail_date) VALUES ('2019-04-28');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-29');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-30');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-09');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-11');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-12');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-13');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-15');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-18');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-21');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-22');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-25');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-27');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-28');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-29');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-30');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-03-15');

INSERT INTO Failed (fail_date) VALUES ('2019-03-16');

INSERT INTO Failed (fail_date) VALUES ('2019-03-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-18');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-19');

INSERT INTO Failed (fail_date) VALUES ('2019-03-20');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-21');

INSERT INTO Failed (fail_date) VALUES ('2019-03-22');

INSERT INTO Failed (fail_date) VALUES ('2019-03-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-25');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-26');

INSERT INTO Failed (fail_date) VALUES ('2019-03-27');

INSERT INTO Failed (fail_date) VALUES ('2019-03-28');

INSERT INTO Failed (fail_date) VALUES ('2019-03-29');

INSERT INTO Succeeded (success_date) VALUES ('2019-03-30');

INSERT INTO Failed (fail_date) VALUES ('2019-03-31');

INSERT INTO Failed (fail_date) VALUES ('2019-04-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-04-03');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-15');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-18');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-20');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-22');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-25');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-27');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-28');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-29');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-03-30');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-03-31');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-04-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-04-03');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-01-11');

INSERT INTO Failed (fail_date) VALUES ('2019-01-12');

INSERT INTO Failed (fail_date) VALUES ('2019-01-13');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-15');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-16');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-17');

INSERT INTO Failed (fail_date) VALUES ('2019-01-18');

INSERT INTO Failed (fail_date) VALUES ('2019-01-19');

INSERT INTO Failed (fail_date) VALUES ('2019-01-20');

INSERT INTO Failed (fail_date) VALUES ('2019-01-21');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-22');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-23');

INSERT INTO Failed (fail_date) VALUES ('2019-01-24');

INSERT INTO Failed (fail_date) VALUES ('2019-01-25');

INSERT INTO Failed (fail_date) VALUES ('2019-01-26');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-11');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-12');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-13');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-15');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-16');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-17');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-18');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-21');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-22');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-23');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-24');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-25');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-26');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-01-01');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-03');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-04');

INSERT INTO Failed (fail_date) VALUES ('2019-01-05');

INSERT INTO Failed (fail_date) VALUES ('2019-01-06');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-07');

INSERT INTO Failed (fail_date) VALUES ('2019-01-08');

INSERT INTO Failed (fail_date) VALUES ('2019-01-09');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-10');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-11');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-01');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-03');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-05');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-06');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-07');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-08');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-09');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-10');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-11');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-02-20');

INSERT INTO Failed (fail_date) VALUES ('2019-02-21');

INSERT INTO Failed (fail_date) VALUES ('2019-02-22');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-23');

INSERT INTO Failed (fail_date) VALUES ('2019-02-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-25');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-26');

INSERT INTO Failed (fail_date) VALUES ('2019-02-27');

INSERT INTO Failed (fail_date) VALUES ('2019-02-28');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-22');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-23');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-25');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-27');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-28');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-01-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-15');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-16');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-17');

INSERT INTO Failed (fail_date) VALUES ('2019-01-18');

INSERT INTO Failed (fail_date) VALUES ('2019-01-19');

INSERT INTO Failed (fail_date) VALUES ('2019-01-20');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-21');

INSERT INTO Failed (fail_date) VALUES ('2019-01-22');

INSERT INTO Failed (fail_date) VALUES ('2019-01-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-24');

INSERT INTO Failed (fail_date) VALUES ('2019-01-25');

INSERT INTO Failed (fail_date) VALUES ('2019-01-26');

INSERT INTO Failed (fail_date) VALUES ('2019-01-27');

INSERT INTO Failed (fail_date) VALUES ('2019-01-28');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-29');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-30');

INSERT INTO Succeeded (success_date) VALUES ('2019-01-31');

INSERT INTO Failed (fail_date) VALUES ('2019-02-01');

INSERT INTO Failed (fail_date) VALUES ('2019-02-02');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-03');

INSERT INTO Failed (fail_date) VALUES ('2019-02-04');

INSERT INTO Failed (fail_date) VALUES ('2019-02-05');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-06');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-15');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-16');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-17');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-18');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-20');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-22');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-24');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-25');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-27');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-01-28');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-29');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-30');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-01-31');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-01');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-02');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-03');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-04');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-05');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-06');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Succeeded (success_date) VALUES ('2019-09-14');

INSERT INTO Succeeded (success_date) VALUES ('2019-09-15');

INSERT INTO Failed (fail_date) VALUES ('2019-09-16');

INSERT INTO Failed (fail_date) VALUES ('2019-09-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-09-18');

INSERT INTO Succeeded (success_date) VALUES ('2019-09-19');

INSERT INTO Succeeded (success_date) VALUES ('2019-09-20');

INSERT INTO Failed (fail_date) VALUES ('2019-09-21');

INSERT INTO Failed (fail_date) VALUES ('2019-09-22');

INSERT INTO Failed (fail_date) VALUES ('2019-09-23');

INSERT INTO Failed (fail_date) VALUES ('2019-09-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-09-25');

INSERT INTO Failed (fail_date) VALUES ('2019-09-26');

INSERT INTO Failed (fail_date) VALUES ('2019-09-27');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-09-14');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-09-15');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-09-18');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-09-19');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-09-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-22');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-23');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-09-25');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-09-27');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Failed (fail_date) VALUES ('2019-02-08');

INSERT INTO Failed (fail_date) VALUES ('2019-02-09');

INSERT INTO Failed (fail_date) VALUES ('2019-02-10');

INSERT INTO Failed (fail_date) VALUES ('2019-02-11');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-12');

INSERT INTO Failed (fail_date) VALUES ('2019-02-13');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-14');

INSERT INTO Failed (fail_date) VALUES ('2019-02-15');

INSERT INTO Failed (fail_date) VALUES ('2019-02-16');

INSERT INTO Failed (fail_date) VALUES ('2019-02-17');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-18');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-19');

INSERT INTO Failed (fail_date) VALUES ('2019-02-20');

INSERT INTO Failed (fail_date) VALUES ('2019-02-21');

INSERT INTO Failed (fail_date) VALUES ('2019-02-22');

INSERT INTO Failed (fail_date) VALUES ('2019-02-23');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-24');

INSERT INTO Succeeded (success_date) VALUES ('2019-02-25');

INSERT INTO Failed (fail_date) VALUES ('2019-02-26');

INSERT INTO Failed (fail_date) VALUES ('2019-02-27');

INSERT INTO Failed (fail_date) VALUES ('2019-02-28');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-08');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-09');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-10');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-11');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-12');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-13');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-14');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-15');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-16');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-17');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-18');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-19');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-20');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-21');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-22');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-23');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-24');

INSERT INTO [Succeeded] ([success_date]) VALUES ('2019-02-25');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-26');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-27');

INSERT INTO [Failed] ([fail_date]) VALUES ('2019-02-28');
```
