---
title: "Số cuộc gọi giữa hai người"
slug: "so-cuoc-goi-giua-hai-nguoi"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "CONDITIONAL LOGIC", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Calls`

| Column Name | Type |
| :--- | :--- |
| from_id | int |
| to_id | int |
| duration | int |

Bảng này không có khóa chính, có thể chứa các dòng trùng lặp.  
Bảng này chứa thời lượng cuộc gọi điện thoại (tính theo giây) giữa `from_id` và `to_id`.  
Đảm bảo rằng `from_id != to_id`.

Viết giải pháp SQL để báo cáo số lượng cuộc gọi (`call_count`) và tổng thời lượng cuộc gọi (`total_duration`) giữa từng cặp hai người phân biệt `(person1, person2)` thỏa mãn điều kiện `person1 < person2`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Calls`:

| from_id | to_id | duration |
| :--- | :--- | :--- |
| 1 | 2 | 59 |
| 2 | 1 | 11 |
| 1 | 3 | 20 |
| 3 | 4 | 100 |
| 3 | 4 | 200 |
| 3 | 4 | 200 |
| 4 | 3 | 499 |

#### Kết quả đầu ra (Output):

| person1 | person2 | call_count | total_duration |
| :--- | :--- | :--- | :--- |
| 1 | 2 | 2 | 70 |
| 1 | 3 | 1 | 20 |
| 3 | 4 | 4 | 999 |

#### Giải thích:

- Giữa người dùng 1 và 2: có 2 cuộc gọi (1 cuộc 1 -> 2 mất 59 giây, 1 cuộc 2 -> 1 mất 11 giây), tổng thời lượng là 70 giây. Cặp hiển thị là (1, 2) vì 1 < 2.
- Giữa người dùng 1 và 3: có 1 cuộc gọi (1 -> 3) mất 20 giây. Cặp hiển thị là (1, 3).
- Giữa người dùng 3 và 4: có 4 cuộc gọi (3 cuộc 3 -> 4, 1 cuộc 4 -> 3), tổng thời lượng là 100 + 200 + 200 + 499 = 999 giây. Cặp hiển thị là (3, 4).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    IF(from_id < to_id, from_id, to_id) AS person1,
    IF(from_id < to_id, to_id, from_id) AS person2,
    COUNT(*) AS call_count,
    SUM(duration) AS total_duration
FROM Calls
GROUP BY person1, person2;
```

```sql:solution:mssql
SELECT
    CASE WHEN [from_id] < [to_id] THEN [from_id] ELSE [to_id] END AS person1,
    CASE WHEN [from_id] < [to_id] THEN [to_id] ELSE [from_id] END AS person2,
    COUNT(*) AS call_count,
    SUM([duration]) AS total_duration
FROM [Calls]
GROUP BY
    CASE WHEN [from_id] < [to_id] THEN [from_id] ELSE [to_id] END,
    CASE WHEN [from_id] < [to_id] THEN [to_id] ELSE [from_id] END;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Calls (
    from_id INT,
    to_id INT,
    duration INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Calls')
CREATE TABLE [Calls] (
    [from_id] INT,
    [to_id] INT,
    [duration] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Calls (from_id, to_id, duration) values ('1', '2', '59');

insert into Calls (from_id, to_id, duration) values ('2', '1', '11');

insert into Calls (from_id, to_id, duration) values ('1', '3', '20');

insert into Calls (from_id, to_id, duration) values ('3', '4', '100');

insert into Calls (from_id, to_id, duration) values ('3', '4', '200');

insert into Calls (from_id, to_id, duration) values ('3', '4', '200');

insert into Calls (from_id, to_id, duration) values ('4', '3', '499');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '2', '59');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('2', '1', '11');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '3', '20');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '100');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '200');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '200');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('4', '3', '499');
```

```testcase:002-sample:sample:mysql
insert into Calls (from_id, to_id, duration) values ('1', '2', '59');

insert into Calls (from_id, to_id, duration) values ('1', '2', '59');

insert into Calls (from_id, to_id, duration) values ('2', '1', '11');

insert into Calls (from_id, to_id, duration) values ('2', '1', '11');

insert into Calls (from_id, to_id, duration) values ('1', '3', '20');

insert into Calls (from_id, to_id, duration) values ('1', '3', '20');

insert into Calls (from_id, to_id, duration) values ('3', '4', '100');

insert into Calls (from_id, to_id, duration) values ('3', '4', '100');

insert into Calls (from_id, to_id, duration) values ('3', '4', '200');

insert into Calls (from_id, to_id, duration) values ('3', '4', '200');

insert into Calls (from_id, to_id, duration) values ('3', '4', '200');

insert into Calls (from_id, to_id, duration) values ('3', '4', '200');

insert into Calls (from_id, to_id, duration) values ('4', '3', '499');

insert into Calls (from_id, to_id, duration) values ('4', '3', '499');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '2', '59');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '2', '59');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('2', '1', '11');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('2', '1', '11');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '3', '20');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '3', '20');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '100');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '100');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '200');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '200');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '200');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('3', '4', '200');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('4', '3', '499');

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('4', '3', '499');
```

```testcase:003-sample:sample:mysql
insert into Calls (from_id, to_id, duration) values ('1', '2', '59');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES ('1', '2', '59');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 2, 45);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 2, 45);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (10, 20, 30);

INSERT INTO Calls (from_id, to_id, duration) VALUES (20, 10, 70);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (10, 20, 30);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (20, 10, 70);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 10);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 20);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 30);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 10);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 20);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 999, 0);

INSERT INTO Calls (from_id, to_id, duration) VALUES (999, 1, 10000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 999, 0);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (999, 1, 10000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 50);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 60);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 1, 70);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 50);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 60);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 1, 70);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 10);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 4, 20);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 30);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 8, 40);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 10);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 4, 20);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 30);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 8, 40);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 7, 332);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 2, 253);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 7, 188);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 3, 24);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 92);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 7, 110);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 5, 280);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 248);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 1, 357);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 5, 173);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 7, 252);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 6, 417);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 142);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 6, 487);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 4, 198);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 7, 332);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 2, 253);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 7, 188);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 3, 24);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 92);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 7, 110);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 5, 280);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 248);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 1, 357);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 5, 173);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 7, 252);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 6, 417);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 142);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 6, 487);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 4, 198);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 372);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 3, 457);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 1, 155);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 3, 369);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 1, 16);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 2, 262);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 382);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 442);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 160);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 2, 98);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 5, 111);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 103);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 5, 29);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 6, 125);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 5, 151);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 7, 43);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 3, 482);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 266);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 372);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 3, 457);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 1, 155);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 3, 369);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 1, 16);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 2, 262);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 382);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 442);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 160);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 2, 98);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 5, 111);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 103);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 5, 29);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 6, 125);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 5, 151);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 7, 43);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 3, 482);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 266);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 47);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 1, 305);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 5, 454);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 6, 219);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 5, 461);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 7, 220);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 4, 449);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 344);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 47);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 1, 305);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 5, 454);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 6, 219);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 5, 461);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 7, 220);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 4, 449);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 344);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 1, 491);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 1, 70);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 5, 398);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 7, 324);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 4, 269);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 2, 417);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 103);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 5, 254);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 6, 208);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 6, 171);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 4, 394);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 5, 368);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 6, 133);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 1, 491);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 1, 70);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 5, 398);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 7, 324);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 4, 269);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 2, 417);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 103);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 5, 254);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 6, 208);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 6, 171);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 4, 394);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 5, 368);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 6, 133);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 2, 353);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 5, 137);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 2, 255);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 4, 373);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 1, 16);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 366);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 6, 231);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 5, 43);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 7, 100);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 8);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 7, 145);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 5, 198);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 6, 382);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 6, 335);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 4, 122);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 2, 353);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 5, 137);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 2, 255);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 4, 373);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 1, 16);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 366);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 6, 231);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 5, 43);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 7, 100);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 8);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 7, 145);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 5, 198);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 6, 382);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 6, 335);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 4, 122);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 379);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 5, 232);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 95);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 6, 196);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 7, 79);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 5, 273);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 3, 318);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 369);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 6, 488);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 374);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 4, 147);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 4, 307);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 2, 197);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 5, 414);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 379);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 5, 232);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 95);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 6, 196);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 7, 79);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 5, 273);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 3, 318);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 369);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 6, 488);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 374);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 4, 147);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 4, 307);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 2, 197);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 5, 414);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 5, 290);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 2, 79);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 2, 219);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 4, 457);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 5, 462);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 4, 410);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 2, 233);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 2, 420);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 5, 176);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 5, 403);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 6, 194);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 4, 282);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 2, 362);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 455);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 5, 290);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 2, 79);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 2, 219);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 4, 457);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 5, 462);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 4, 410);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 2, 233);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 2, 420);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 5, 176);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 5, 403);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 6, 194);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 4, 282);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 2, 362);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 455);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 7, 360);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 6, 365);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 2, 43);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 369);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 4, 460);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 3, 204);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 5, 386);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 6, 388);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 3, 193);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 2, 250);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 16);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 99);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 6, 449);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 4, 60);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 35);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 7, 112);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 1, 327);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 6, 256);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 7, 360);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 6, 365);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 2, 43);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 369);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 4, 460);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 3, 204);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 5, 386);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 6, 388);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 3, 193);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 2, 250);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 16);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 99);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 6, 449);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 4, 60);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 35);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 7, 112);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 1, 327);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 6, 256);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 26);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 143);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 166);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 1, 207);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 7, 340);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 1, 83);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 282);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 2, 235);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 4, 357);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 6, 328);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 3, 178);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 5, 60);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 6, 425);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 7, 459);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 7, 118);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 4, 433);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 26);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 143);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 166);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 1, 207);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 7, 340);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 1, 83);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 282);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 2, 235);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 4, 357);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 6, 328);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 3, 178);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 5, 60);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 6, 425);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 7, 459);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 7, 118);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 4, 433);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 7, 462);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 95);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 4, 148);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 2, 319);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 2, 359);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 3, 22);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 5, 11);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 61);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 7, 462);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 2, 95);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 4, 148);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 2, 319);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 2, 359);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 3, 22);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 5, 11);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 61);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 5, 79);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 7, 184);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 3, 436);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 410);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 1, 311);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 332);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 1, 196);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 5, 271);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 3, 199);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 7, 146);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 4, 390);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 4, 296);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 5, 79);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 7, 184);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 3, 436);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 410);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 1, 311);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 332);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 1, 196);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 5, 271);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 3, 199);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 7, 146);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 4, 390);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 4, 296);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 7, 500);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 7, 8);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 4, 36);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 1, 255);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 2, 433);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 3, 56);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 1, 474);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 389);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 7, 162);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 4, 447);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 6, 428);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 56);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 1, 148);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 6, 345);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 7, 500);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 7, 8);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 4, 36);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 1, 255);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 2, 433);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 3, 56);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 1, 474);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 389);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 7, 162);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 4, 447);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 6, 428);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 56);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 1, 148);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 6, 345);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 7, 153);

INSERT INTO Calls (from_id, to_id, duration) VALUES (2, 4, 12);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 3, 127);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 3, 328);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 4, 239);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 4, 490);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 5, 321);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 2, 68);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 4, 34);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 115);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 7, 153);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (2, 4, 12);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 3, 127);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 3, 328);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 4, 239);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 4, 490);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 5, 321);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 2, 68);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 4, 34);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 115);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 7, 28);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 6, 265);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 3, 464);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 5, 472);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 1, 392);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 1, 381);

INSERT INTO Calls (from_id, to_id, duration) VALUES (3, 5, 442);

INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 7, 165);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 4, 186);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 4, 118);

INSERT INTO Calls (from_id, to_id, duration) VALUES (7, 6, 46);

INSERT INTO Calls (from_id, to_id, duration) VALUES (5, 7, 129);

INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 2, 357);

INSERT INTO Calls (from_id, to_id, duration) VALUES (6, 5, 236);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 7, 28);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 6, 265);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 3, 464);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 5, 472);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 1, 392);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 1, 381);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (3, 5, 442);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (1, 7, 165);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 4, 186);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 4, 118);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (7, 6, 46);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (5, 7, 129);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (4, 2, 357);

INSERT INTO [Calls] ([from_id], [to_id], [duration]) VALUES (6, 5, 236);
```
