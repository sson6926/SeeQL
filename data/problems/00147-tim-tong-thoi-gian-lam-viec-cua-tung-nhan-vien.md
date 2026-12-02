---
title: "Tìm tổng thời gian làm việc của từng nhân viên"
slug: "tim-tong-thoi-gian-lam-viec-cua-tung-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| emp_id | int |
| event_day | date |
| in_time | int |
| out_time | int |

`(emp_id, event_day, in_time)` là khóa chính của bảng này.  
Bảng này chứa thông tin về thời gian vào (`in_time`) và thời gian ra (`out_time`) của các nhân viên tại văn phòng theo từng ngày (`event_day`).  
Thời gian tính bằng phút từ 1 đến 1440. Đảm bảo rằng `in_time < out_time`.

Viết giải pháp SQL để tính tổng thời gian (tính bằng phút) mà mỗi nhân viên đã làm việc tại văn phòng trong từng ngày. Lưu ý rằng một nhân viên có thể vào và ra khỏi văn phòng nhiều lần trong một ngày. Thời gian làm việc của một lần vào/ra là `out_time - in_time`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| emp_id | event_day | in_time | out_time |
| :--- | :--- | :--- | :--- |
| 1 | 2020-11-28 | 4 | 32 |
| 1 | 2020-11-28 | 55 | 200 |
| 1 | 2020-12-03 | 1 | 42 |
| 2 | 2020-11-28 | 3 | 33 |
| 2 | 2020-12-09 | 47 | 74 |

#### Kết quả đầu ra (Output):

| day | emp_id | total_time |
| :--- | :--- | :--- |
| 2020-11-28 | 1 | 173 |
| 2020-12-03 | 1 | 41 |
| 2020-11-28 | 2 | 30 |
| 2020-12-09 | 2 | 27 |

#### Giải thích:

- Nhân viên 1 vào ngày 2020-11-28 làm việc 2 lượt: (32 - 4) + (200 - 55) = 28 + 145 = 173 phút.
- Nhân viên 1 vào ngày 2020-12-03 làm việc: 42 - 1 = 41 phút.
- Nhân viên 2 vào ngày 2020-11-28 làm việc: 33 - 3 = 30 phút.
- Nhân viên 2 vào ngày 2020-12-09 làm việc: 74 - 47 = 27 phút.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    event_day AS day,
    emp_id,
    SUM(out_time - in_time) AS total_time
FROM Employees
GROUP BY event_day, emp_id;
```

```sql:solution:mssql
SELECT
    [event_day] AS [day],
    [emp_id],
    SUM([out_time] - [in_time]) AS total_time
FROM [Employees]
GROUP BY [event_day], [emp_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    emp_id INT,
    event_day DATE,
    in_time INT,
    out_time INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [emp_id] INT,
    [event_day] DATE,
    [in_time] INT,
    [out_time] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '4', '32');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '55', '200');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-12-3', '1', '42');

insert into Employees (emp_id, event_day, in_time, out_time) values ('2', '2020-11-28', '3', '33');

insert into Employees (emp_id, event_day, in_time, out_time) values ('2', '2020-12-9', '47', '74');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '4', '32');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '55', '200');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-12-3', '1', '42');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('2', '2020-11-28', '3', '33');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('2', '2020-12-9', '47', '74');
```

```testcase:002-sample:sample:mysql
insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '4', '32');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '4', '32');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '55', '200');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '55', '200');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-12-3', '1', '42');

insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-12-3', '1', '42');

insert into Employees (emp_id, event_day, in_time, out_time) values ('2', '2020-11-28', '3', '33');

insert into Employees (emp_id, event_day, in_time, out_time) values ('2', '2020-11-28', '3', '33');

insert into Employees (emp_id, event_day, in_time, out_time) values ('2', '2020-12-9', '47', '74');

insert into Employees (emp_id, event_day, in_time, out_time) values ('2', '2020-12-9', '47', '74');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '4', '32');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '4', '32');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '55', '200');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '55', '200');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-12-3', '1', '42');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-12-3', '1', '42');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('2', '2020-11-28', '3', '33');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('2', '2020-11-28', '3', '33');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('2', '2020-12-9', '47', '74');

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('2', '2020-12-9', '47', '74');
```

```testcase:003-sample:sample:mysql
insert into Employees (emp_id, event_day, in_time, out_time) values ('1', '2020-11-28', '4', '32');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES ('1', '2020-11-28', '4', '32');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-01-01', 10, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-01-01', 10, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-01-01', 10, 60);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-01-01', 70, 120);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-01-01', 10, 60);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-01-01', 70, 120);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-01-01', 10, 60);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-01-02', 20, 80);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-01-01', 10, 60);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-01-02', 20, 80);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-05-01', 10, 50);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-05-01', 15, 65);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-05-01', 10, 50);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-05-01', 15, 65);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-05-01', 60, 61);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-05-01', 60, 61);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (99, '2020-12-31', 1, 1440);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (99, '2020-12-31', 1, 1440);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (5, '2020-06-10', 10, 30);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (5, '2020-06-10', 40, 60);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (5, '2020-06-10', 70, 90);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (5, '2020-06-10', 100, 120);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (5, '2020-06-10', 10, 30);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (5, '2020-06-10', 40, 60);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (5, '2020-06-10', 70, 90);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (5, '2020-06-10', 100, 120);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-04', 451, 618);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 642, 840);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 864, 991);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 361, 388);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 353, 449);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 200, 225);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 516, 545);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 195, 213);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-03', 848, 924);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 754, 818);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-02', 581, 697);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-01', 220, 269);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 68, 224);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 436, 456);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 105, 299);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-04', 451, 618);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 642, 840);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 864, 991);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 361, 388);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 353, 449);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 200, 225);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 516, 545);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 195, 213);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-03', 848, 924);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 754, 818);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-02', 581, 697);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-01', 220, 269);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 68, 224);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 436, 456);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 105, 299);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 800, 901);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-04', 478, 605);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 37, 231);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 367, 554);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 216, 330);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-03', 750, 822);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 709, 794);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 719, 749);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 184, 322);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 409, 482);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-04', 666, 766);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 800, 901);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-04', 478, 605);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 37, 231);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 367, 554);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 216, 330);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-03', 750, 822);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 709, 794);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 719, 749);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 184, 322);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 409, 482);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-04', 666, 766);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 245, 290);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 615, 755);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 964, 1137);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 274, 342);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 819, 848);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 409, 502);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 245, 290);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 615, 755);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 964, 1137);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 274, 342);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 819, 848);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 409, 502);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 516, 567);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-01', 869, 988);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 49, 142);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 916, 985);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 436, 503);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 654, 757);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 119, 278);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-04', 716, 881);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 688, 735);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 486, 636);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 917, 1020);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 230, 417);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 821, 878);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 516, 567);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-01', 869, 988);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 49, 142);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 916, 985);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 436, 503);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 654, 757);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 119, 278);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-04', 716, 881);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 688, 735);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 486, 636);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 917, 1020);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 230, 417);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 821, 878);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 222, 290);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 216, 310);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 955, 1123);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 337, 412);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 801, 883);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-01', 751, 816);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 975, 1112);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 222, 290);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 216, 310);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 955, 1123);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 337, 412);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 801, 883);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-01', 751, 816);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 975, 1112);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 906, 1102);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 253, 349);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 277, 434);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 433, 458);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 724, 797);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 571, 725);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 259, 348);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 473, 535);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 417, 597);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 17, 191);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 203, 221);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 955, 1062);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 446, 477);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 906, 1102);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 253, 349);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 277, 434);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 433, 458);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 724, 797);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 571, 725);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 259, 348);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 473, 535);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 417, 597);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 17, 191);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 203, 221);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 955, 1062);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 446, 477);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 103, 286);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 679, 821);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-04', 107, 166);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 702, 814);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 601, 773);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-03', 453, 498);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 403, 449);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 103, 286);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 679, 821);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-04', 107, 166);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 702, 814);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 601, 773);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-03', 453, 498);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 403, 449);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 438, 583);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 410, 482);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 167, 203);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 540, 722);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 973, 1087);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 173, 344);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 487, 556);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 710, 728);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 411, 519);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 171, 188);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 9, 151);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 798, 853);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 579, 624);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 625, 758);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 438, 583);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 410, 482);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 167, 203);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 540, 722);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 973, 1087);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 173, 344);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 487, 556);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 710, 728);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 411, 519);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 171, 188);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 9, 151);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 798, 853);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 579, 624);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 625, 758);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 995, 1159);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 268, 355);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 663, 757);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 171, 183);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 796, 964);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 316, 512);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 995, 1159);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 268, 355);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 663, 757);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 171, 183);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 796, 964);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 316, 512);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 10, 65);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-03', 426, 449);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 509, 596);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 242, 294);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 75, 244);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-03', 962, 1107);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 10, 65);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-03', 426, 449);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 509, 596);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 242, 294);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 75, 244);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-03', 962, 1107);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 630, 770);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 267, 447);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 970, 1088);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-01', 353, 442);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 744, 864);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 379, 561);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-03', 798, 982);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-04', 850, 937);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-03', 77, 272);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 126, 146);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 103, 187);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 730, 916);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 52, 221);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 71, 164);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 221, 417);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-03', 601, 681);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 630, 770);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 267, 447);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 970, 1088);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-01', 353, 442);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 744, 864);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 379, 561);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-03', 798, 982);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-04', 850, 937);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-03', 77, 272);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 126, 146);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 103, 187);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 730, 916);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 52, 221);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 71, 164);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 221, 417);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-03', 601, 681);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 977, 1164);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 280, 319);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 872, 930);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 374, 480);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 282, 457);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 96, 236);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 977, 1164);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 280, 319);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 872, 930);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 374, 480);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 282, 457);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 96, 236);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-03', 864, 963);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 151, 209);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-02', 559, 704);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 623, 705);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 919, 981);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 421, 487);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-04', 871, 943);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 573, 760);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-01', 783, 884);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 72, 258);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 398, 574);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 611, 719);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-01', 467, 596);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-03', 864, 963);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 151, 209);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-02', 559, 704);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 623, 705);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 919, 981);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 421, 487);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-04', 871, 943);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 573, 760);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-01', 783, 884);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 72, 258);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 398, 574);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 611, 719);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-01', 467, 596);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-04', 366, 481);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 194, 293);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 760, 911);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-01', 376, 390);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (3, '2020-10-02', 495, 686);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-01', 127, 137);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-04', 805, 880);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (4, '2020-10-02', 838, 937);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-10-02', 451, 651);

INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-10-02', 406, 489);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-04', 366, 481);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 194, 293);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 760, 911);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-01', 376, 390);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (3, '2020-10-02', 495, 686);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-01', 127, 137);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-04', 805, 880);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (4, '2020-10-02', 838, 937);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (2, '2020-10-02', 451, 651);

INSERT INTO [Employees] ([emp_id], [event_day], [in_time], [out_time]) VALUES (1, '2020-10-02', 406, 489);
```
