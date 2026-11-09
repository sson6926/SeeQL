---
title: "Lấy hoạt động gần nhất thứ hai"
slug: "lay-hoat-dong-gan-nhat-thu-hai"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "UNION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `UserActivity`

| Column Name | Type |
| :--- | :--- |
| username | varchar |
| activity | varchar |
| startDate | date |
| endDate | date |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng lưu thông tin về hoạt động mà người dùng thực hiện trong một khoảng thời gian từ `startDate` đến `endDate`.  
Đối với mỗi người dùng, các khoảng thời gian hoạt động không bao giờ chồng chéo lên nhau.

Viết giải pháp SQL để lấy thông tin hoạt động gần đây nhất thứ hai (`second most recent activity`) của từng người dùng.  
Nếu một người dùng chỉ thực hiện duy nhất 1 hoạt động, hãy trả về chính hoạt động đó của họ.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `UserActivity`:

| username | activity | startDate | endDate |
| :--- | :--- | :--- | :--- |
| Alice | Travel | 2020-02-12 | 2020-02-20 |
| Alice | Dancing | 2020-02-21 | 2020-02-23 |
| Alice | Travel | 2020-02-24 | 2020-02-28 |
| Bob | Travel | 2020-02-11 | 2020-02-18 |

#### Kết quả đầu ra (Output):

| username | activity | startDate | endDate |
| :--- | :--- | :--- | :--- |
| Alice | Dancing | 2020-02-21 | 2020-02-23 |
| Bob | Travel | 2020-02-11 | 2020-02-18 |

#### Giải thích:

- Alice có 3 hoạt động được sắp xếp theo thời gian giảm dần:
  1. Travel (2020-02-24 đến 2020-02-28) - Gần đây nhất.
  2. Dancing (2020-02-21 đến 2020-02-23) - Gần đây thứ hai -> Được chọn.
  3. Travel (2020-02-12 đến 2020-02-20) - Gần đây thứ ba.
- Bob chỉ có duy nhất 1 hoạt động (Travel từ 2020-02-11 đến 2020-02-18) nên trả về chính hoạt động đó.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ranked AS (
    SELECT
        username,
        activity,
        startDate,
        endDate,
        ROW_NUMBER() OVER (PARTITION BY username ORDER BY startDate DESC) AS rn,
        COUNT(*) OVER (PARTITION BY username) AS total_count
    FROM UserActivity
)
SELECT username, activity, startDate, endDate
FROM Ranked
WHERE rn = 2 OR total_count = 1;
```

```sql:solution:mssql
WITH Ranked AS (
    SELECT
        [username],
        [activity],
        [startDate],
        [endDate],
        ROW_NUMBER() OVER (PARTITION BY [username] ORDER BY [startDate] DESC) AS rn,
        COUNT(*) OVER (PARTITION BY [username]) AS total_count
    FROM [UserActivity]
)
SELECT [username], [activity], [startDate], [endDate]
FROM Ranked
WHERE rn = 2 OR total_count = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS UserActivity (
    username VARCHAR(30),
    activity VARCHAR(30),
    startDate DATE,
    endDate DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'UserActivity')
CREATE TABLE [UserActivity] (
    [username] VARCHAR(30),
    [activity] VARCHAR(30),
    [startDate] DATE,
    [endDate] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Dancing', '2020-02-21', '2020-02-23');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-24', '2020-02-28');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Bob', 'Travel', '2020-02-11', '2020-02-18');
```

```testcase:001-sample:sample:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Dancing', '2020-02-21', '2020-02-23');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-24', '2020-02-28');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Bob', 'Travel', '2020-02-11', '2020-02-18');
```

```testcase:002-sample:sample:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Dancing', '2020-02-21', '2020-02-23');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Dancing', '2020-02-21', '2020-02-23');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-24', '2020-02-28');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-24', '2020-02-28');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Bob', 'Travel', '2020-02-11', '2020-02-18');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Bob', 'Travel', '2020-02-11', '2020-02-18');
```

```testcase:002-sample:sample:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Dancing', '2020-02-21', '2020-02-23');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Dancing', '2020-02-21', '2020-02-23');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-24', '2020-02-28');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-24', '2020-02-28');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Bob', 'Travel', '2020-02-11', '2020-02-18');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Bob', 'Travel', '2020-02-11', '2020-02-18');
```

```testcase:003-sample:sample:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');
```

```testcase:003-sample:sample:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Alice', 'Travel', '2020-02-12', '2020-02-20');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Solo', 'Walking', '2020-01-01', '2020-01-05');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Solo', 'Walking', '2020-01-01', '2020-01-05');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Duo', 'First', '2020-01-01', '2020-01-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Duo', 'Second', '2020-01-06', '2020-01-10');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Duo', 'First', '2020-01-01', '2020-01-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Duo', 'Second', '2020-01-06', '2020-01-10');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Quad', 'A1', '2020-01-01', '2020-01-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Quad', 'A2', '2020-01-06', '2020-01-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Quad', 'A3', '2020-01-11', '2020-01-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('Quad', 'A4', '2020-01-16', '2020-01-20');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Quad', 'A1', '2020-01-01', '2020-01-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Quad', 'A2', '2020-01-06', '2020-01-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Quad', 'A3', '2020-01-11', '2020-01-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('Quad', 'A4', '2020-01-16', '2020-01-20');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('U1', 'Run', '2020-02-01', '2020-02-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('U2', 'Swim', '2020-02-01', '2020-02-05');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('U1', 'Run', '2020-02-01', '2020-02-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('U2', 'Swim', '2020-02-01', '2020-02-05');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('UserA', 'A1', '2020-03-01', '2020-03-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('UserA', 'A2', '2020-03-06', '2020-03-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('UserA', 'A3', '2020-03-11', '2020-03-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('UserB', 'B1', '2020-03-01', '2020-03-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('UserB', 'B2', '2020-03-06', '2020-03-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('UserB', 'B3', '2020-03-11', '2020-03-15');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('UserA', 'A1', '2020-03-01', '2020-03-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('UserA', 'A2', '2020-03-06', '2020-03-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('UserA', 'A3', '2020-03-11', '2020-03-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('UserB', 'B1', '2020-03-01', '2020-03-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('UserB', 'B2', '2020-03-06', '2020-03-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('UserB', 'B3', '2020-03-11', '2020-03-15');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-05', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-04', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Hiking', '2020-04-06', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Hiking', '2020-04-10', '2020-04-13');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-05', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-04', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Hiking', '2020-04-06', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Hiking', '2020-04-10', '2020-04-13');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-05', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-10', '2020-04-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-16', '2020-04-21');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Reading', '2020-04-07', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-10', '2020-04-12');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-05', '2020-04-08');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-05', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-10', '2020-04-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-16', '2020-04-21');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Reading', '2020-04-07', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-10', '2020-04-12');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-05', '2020-04-08');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Coding', '2020-04-07', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-10', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-14', '2020-04-18');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Cooking', '2020-04-06', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-11', '2020-04-16');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Hiking', '2020-04-06', '2020-04-11');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Painting', '2020-04-12', '2020-04-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Coding', '2020-04-16', '2020-04-21');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Coding', '2020-04-07', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-10', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-14', '2020-04-18');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Cooking', '2020-04-06', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-11', '2020-04-16');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Hiking', '2020-04-06', '2020-04-11');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Painting', '2020-04-12', '2020-04-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Coding', '2020-04-16', '2020-04-21');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-06', '2020-04-08');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-09', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-14', '2020-04-16');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-04', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Hiking', '2020-04-07', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Hiking', '2020-04-05', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-10', '2020-04-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Painting', '2020-04-07', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Gaming', '2020-04-10', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Cooking', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Coding', '2020-04-04', '2020-04-07');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-06', '2020-04-08');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-09', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-14', '2020-04-16');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-04', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Hiking', '2020-04-07', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Hiking', '2020-04-05', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-10', '2020-04-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Painting', '2020-04-07', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Gaming', '2020-04-10', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Cooking', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Coding', '2020-04-04', '2020-04-07');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-04', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-10', '2020-04-12');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-13', '2020-04-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Reading', '2020-04-05', '2020-04-07');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Painting', '2020-04-08', '2020-04-11');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-12', '2020-04-14');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Cooking', '2020-04-07', '2020-04-12');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Coding', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Coding', '2020-04-07', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Cooking', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Reading', '2020-04-06', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Gaming', '2020-04-10', '2020-04-15');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-04', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-10', '2020-04-12');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-13', '2020-04-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Reading', '2020-04-05', '2020-04-07');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Painting', '2020-04-08', '2020-04-11');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-12', '2020-04-14');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Cooking', '2020-04-07', '2020-04-12');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Coding', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Coding', '2020-04-07', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Cooking', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Reading', '2020-04-06', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Gaming', '2020-04-10', '2020-04-15');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-07', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Gaming', '2020-04-10', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-14', '2020-04-19');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-06', '2020-04-11');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Reading', '2020-04-12', '2020-04-14');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Painting', '2020-04-15', '2020-04-19');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Gaming', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Hiking', '2020-04-04', '2020-04-08');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Gaming', '2020-04-09', '2020-04-14');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-07', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Gaming', '2020-04-10', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-14', '2020-04-19');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-06', '2020-04-11');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Reading', '2020-04-12', '2020-04-14');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Painting', '2020-04-15', '2020-04-19');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Gaming', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Hiking', '2020-04-04', '2020-04-08');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Gaming', '2020-04-09', '2020-04-14');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Gaming', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Coding', '2020-04-04', '2020-04-08');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-09', '2020-04-12');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-13', '2020-04-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Reading', '2020-04-06', '2020-04-11');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Cooking', '2020-04-12', '2020-04-17');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Coding', '2020-04-05', '2020-04-08');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-09', '2020-04-13');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Gaming', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Coding', '2020-04-04', '2020-04-08');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-09', '2020-04-12');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-13', '2020-04-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Reading', '2020-04-06', '2020-04-11');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Cooking', '2020-04-12', '2020-04-17');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Coding', '2020-04-05', '2020-04-08');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-09', '2020-04-13');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-05', '2020-04-07');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-08', '2020-04-12');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Cooking', '2020-04-05', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Painting', '2020-04-11', '2020-04-16');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-17', '2020-04-21');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Cooking', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Hiking', '2020-04-01', '2020-04-03');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-05', '2020-04-07');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-08', '2020-04-12');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Cooking', '2020-04-05', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Painting', '2020-04-11', '2020-04-16');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-17', '2020-04-21');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Cooking', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Hiking', '2020-04-01', '2020-04-03');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-05', '2020-04-08');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-09', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Hiking', '2020-04-04', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Painting', '2020-04-10', '2020-04-12');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-05', '2020-04-08');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-09', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Hiking', '2020-04-04', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Painting', '2020-04-10', '2020-04-12');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-06', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Gaming', '2020-04-11', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Coding', '2020-04-14', '2020-04-17');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Reading', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Hiking', '2020-04-04', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Painting', '2020-04-05', '2020-04-07');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Gaming', '2020-04-08', '2020-04-12');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Gaming', '2020-04-04', '2020-04-07');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_5', 'Cooking', '2020-04-08', '2020-04-11');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-06', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Gaming', '2020-04-11', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Coding', '2020-04-14', '2020-04-17');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Reading', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Hiking', '2020-04-04', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Painting', '2020-04-05', '2020-04-07');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Gaming', '2020-04-08', '2020-04-12');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Painting', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Gaming', '2020-04-04', '2020-04-07');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_5', 'Cooking', '2020-04-08', '2020-04-11');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-05');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-05');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Coding', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-07', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Gaming', '2020-04-05', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Hiking', '2020-04-11', '2020-04-13');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Hiking', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Painting', '2020-04-06', '2020-04-09');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_4', 'Cooking', '2020-04-10', '2020-04-12');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Coding', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-07', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Reading', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Gaming', '2020-04-05', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Hiking', '2020-04-11', '2020-04-13');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Hiking', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Painting', '2020-04-06', '2020-04-09');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_4', 'Cooking', '2020-04-10', '2020-04-12');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Coding', '2020-04-05', '2020-04-07');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Cooking', '2020-04-06', '2020-04-08');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Coding', '2020-04-05', '2020-04-07');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Cooking', '2020-04-06', '2020-04-08');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-07', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Hiking', '2020-04-01', '2020-04-05');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-07', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Hiking', '2020-04-01', '2020-04-05');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-01', '2020-04-06');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Hiking', '2020-04-07', '2020-04-11');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Painting', '2020-04-12', '2020-04-14');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Reading', '2020-04-15', '2020-04-19');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-05', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-11', '2020-04-15');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-16', '2020-04-19');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-04');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_3', 'Cooking', '2020-04-05', '2020-04-08');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-01', '2020-04-06');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Hiking', '2020-04-07', '2020-04-11');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Painting', '2020-04-12', '2020-04-14');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Reading', '2020-04-15', '2020-04-19');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-05', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-11', '2020-04-15');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-16', '2020-04-19');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Painting', '2020-04-01', '2020-04-04');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_3', 'Cooking', '2020-04-05', '2020-04-08');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_1', 'Cooking', '2020-04-06', '2020-04-10');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-03');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Gaming', '2020-04-04', '2020-04-08');

INSERT INTO UserActivity (username, activity, startDate, endDate) VALUES ('User_2', 'Coding', '2020-04-09', '2020-04-13');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Gaming', '2020-04-01', '2020-04-05');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_1', 'Cooking', '2020-04-06', '2020-04-10');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-01', '2020-04-03');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Gaming', '2020-04-04', '2020-04-08');

INSERT INTO [UserActivity] ([username], [activity], [startDate], [endDate]) VALUES ('User_2', 'Coding', '2020-04-09', '2020-04-13');
```
