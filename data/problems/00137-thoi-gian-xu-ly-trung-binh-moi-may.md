---
title: "Thời gian xử lý trung bình mỗi máy"
slug: "thoi-gian-xu-ly-trung-binh-moi-may"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION", "ROUND"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Activity`

| Column Name | Type |
| :--- | :--- |
| machine_id | int |
| process_id | int |
| activity_type | enum |
| timestamp | float |

`(machine_id, process_id, activity_type)` là khóa chính (sự kết hợp của các cột có giá trị duy nhất) của bảng này.  
`machine_id` là mã định danh của máy.  
`process_id` là mã tiến trình đang chạy trên máy `machine_id`.  
`activity_type` là kiểu liệt kê (ENUM) gồm các giá trị ('start', 'end').  
`timestamp` là số thực dấu phẩy động biểu thị thời gian hiện tại tính bằng giây.  
Đảm bảo rằng mỗi cặp `(machine_id, process_id)` đều có đúng một hành động 'start' và một hành động 'end', với dấu thời gian 'start' luôn nhỏ hơn dấu thời gian 'end'.

Viết giải pháp SQL để tính **thời gian xử lý trung bình** (`processing_time`) của mỗi máy.  
Thời gian xử lý của một tiến trình là `timestamp` của hành động 'end' trừ đi `timestamp` của hành động 'start'.  
Thời gian xử lý trung bình của một máy là tổng thời gian hoàn thành tất cả các tiến trình chia cho tổng số tiến trình chạy trên máy đó.

Làm tròn `processing_time` đến **3 chữ số thập phân**.  
Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Activity`:

| machine_id | process_id | activity_type | timestamp |
| :--- | :--- | :--- | :--- |
| 0 | 0 | start | 0.712 |
| 0 | 0 | end | 1.520 |
| 0 | 1 | start | 3.140 |
| 0 | 1 | end | 4.120 |
| 1 | 0 | start | 0.550 |
| 1 | 0 | end | 1.550 |
| 1 | 1 | start | 0.430 |
| 1 | 1 | end | 1.420 |
| 2 | 0 | start | 4.100 |
| 2 | 0 | end | 4.512 |
| 2 | 1 | start | 2.500 |
| 2 | 1 | end | 5.000 |

#### Kết quả đầu ra (Output):

| machine_id | processing_time |
| :--- | :--- |
| 0 | 0.894 |
| 1 | 0.995 |
| 2 | 1.456 |

#### Giải thích:

- Máy 0 chạy 2 tiến trình:
  - Tiến trình 0: $1.520 - 0.712 = 0.808$ giây.
  - Tiến trình 1: $4.120 - 3.140 = 0.980$ giây.
  - Trung bình máy 0: $(0.808 + 0.980) / 2 = 0.894$ giây.
- Máy 1 chạy 2 tiến trình:
  - Tiến trình 0: $1.550 - 0.550 = 1.000$ giây.
  - Tiến trình 1: $1.420 - 0.430 = 0.990$ giây.
  - Trung bình máy 1: $(1.000 + 0.990) / 2 = 0.995$ giây.
- Máy 2 chạy 2 tiến trình:
  - Tiến trình 0: $4.512 - 4.100 = 0.412$ giây.
  - Tiến trình 1: $5.000 - 2.500 = 2.500$ giây.
  - Trung bình máy 2: $(0.412 + 2.500) / 2 = 1.456$ giây.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    a1.machine_id,
    ROUND(AVG(a2.timestamp - a1.timestamp), 3) AS processing_time
FROM Activity a1
JOIN Activity a2
    ON a1.machine_id = a2.machine_id
    AND a1.process_id = a2.process_id
    AND a1.activity_type = 'start'
    AND a2.activity_type = 'end'
GROUP BY a1.machine_id;
```

```sql:solution:mssql
SELECT
    a1.[machine_id],
    ROUND(AVG(a2.[timestamp] - a1.[timestamp]), 3) AS processing_time
FROM [Activity] a1
JOIN [Activity] a2
    ON a1.[machine_id] = a2.[machine_id]
    AND a1.[process_id] = a2.[process_id]
    AND a1.[activity_type] = 'start'
    AND a2.[activity_type] = 'end'
GROUP BY a1.[machine_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Activity (
    machine_id INT,
    process_id INT,
    activity_type ENUM('start', 'end'),
    timestamp FLOAT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Activity')
CREATE TABLE [Activity] (
    [machine_id] INT,
    [process_id] INT,
    [activity_type] VARCHAR(10),
    [timestamp] FLOAT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'start', '0.712');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'end', '1.52');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '1', 'start', '3.14');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '1', 'end', '4.12');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '0', 'start', '0.55');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '0', 'end', '1.55');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '1', 'start', '0.43');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '1', 'end', '1.42');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '0', 'start', '4.1');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '0', 'end', '4.512');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '1', 'start', '2.5');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '1', 'end', '5');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'start', '0.712');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'end', '1.52');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '1', 'start', '3.14');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '1', 'end', '4.12');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '0', 'start', '0.55');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '0', 'end', '1.55');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '1', 'start', '0.43');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '1', 'end', '1.42');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '0', 'start', '4.1');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '0', 'end', '4.512');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '1', 'start', '2.5');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '1', 'end', '5');
```

```testcase:002-sample:sample:mysql
insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'start', '0.712');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'start', '0.712');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'end', '1.52');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'end', '1.52');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '1', 'start', '3.14');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '1', 'start', '3.14');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '1', 'end', '4.12');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '1', 'end', '4.12');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '0', 'start', '0.55');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '0', 'start', '0.55');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '0', 'end', '1.55');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '0', 'end', '1.55');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '1', 'start', '0.43');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '1', 'start', '0.43');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '1', 'end', '1.42');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('1', '1', 'end', '1.42');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '0', 'start', '4.1');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '0', 'start', '4.1');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '0', 'end', '4.512');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '0', 'end', '4.512');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '1', 'start', '2.5');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '1', 'start', '2.5');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '1', 'end', '5');

insert into Activity (machine_id, process_id, activity_type, timestamp) values ('2', '1', 'end', '5');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'start', '0.712');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'start', '0.712');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'end', '1.52');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'end', '1.52');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '1', 'start', '3.14');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '1', 'start', '3.14');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '1', 'end', '4.12');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '1', 'end', '4.12');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '0', 'start', '0.55');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '0', 'start', '0.55');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '0', 'end', '1.55');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '0', 'end', '1.55');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '1', 'start', '0.43');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '1', 'start', '0.43');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '1', 'end', '1.42');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('1', '1', 'end', '1.42');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '0', 'start', '4.1');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '0', 'start', '4.1');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '0', 'end', '4.512');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '0', 'end', '4.512');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '1', 'start', '2.5');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '1', 'start', '2.5');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '1', 'end', '5');

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('2', '1', 'end', '5');
```

```testcase:003-sample:sample:mysql
insert into Activity (machine_id, process_id, activity_type, timestamp) values ('0', '0', 'start', '0.712');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES ('0', '0', 'start', '0.712');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 1.0), (0, 0, 'end', 2.0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 1.0), (0, 0, 'end', 2.0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 1.0), (0, 0, 'end', 3.0), (0, 1, 'start', 2.0), (0, 1, 'end', 5.0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 1.0), (0, 0, 'end', 3.0), (0, 1, 'start', 2.0), (0, 1, 'end', 5.0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.5), (0, 0, 'end', 1.5), (1, 0, 'start', 1.0), (1, 0, 'end', 3.0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.5), (0, 0, 'end', 1.5), (1, 0, 'start', 1.0), (1, 0, 'end', 3.0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 0, 'start', 1.500), (3, 0, 'end', 3.050);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (3, 1, 'start', 3.500), (3, 1, 'end', 5.050);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO Activity (machine_id, process_id, activity_type, timestamp) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 0, 'start', 0.000), (0, 0, 'end', 1.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (0, 1, 'start', 2.000), (0, 1, 'end', 3.250);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 0, 'start', 0.500), (1, 0, 'end', 1.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (1, 1, 'start', 2.500), (1, 1, 'end', 3.850);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 0, 'start', 1.000), (2, 0, 'end', 2.450);

INSERT INTO [Activity] ([machine_id], [process_id], [activity_type], [timestamp]) VALUES (2, 1, 'start', 3.000), (2, 1, 'end', 4.450);
```

