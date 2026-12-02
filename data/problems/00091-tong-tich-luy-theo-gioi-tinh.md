---
title: "Tổng tích lũy theo giới tính"
slug: "tong-tich-luy-theo-gioi-tinh"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Scores`

| Column Name | Type |
| :--- | :--- |
| player_name | varchar |
| gender | varchar |
| day | date |
| score_points | int |

Tổ hợp `(gender, day)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Một cuộc thi được tổ chức giữa đội nữ (`gender = 'F'`) và đội nam (`gender = 'M'`).  
Mỗi dòng thể hiện tên người chơi `player_name`, giới tính `gender`, ngày thi đấu `day` và số điểm `score_points` mà người chơi đó ghi được vào ngày hôm đó.

Viết giải pháp SQL để tính tổng điểm tích lũy (`total`) của từng giới tính sau mỗi ngày thi đấu.

Trả về bảng kết quả được sắp xếp theo `gender` và `day` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Scores`:

| player_name | gender | day | score_points |
| :--- | :--- | :--- | :--- |
| Aron | F | 2020-01-01 | 17 |
| Alice | F | 2020-01-07 | 23 |
| Bajrang | M | 2020-01-07 | 7 |
| Khali | M | 2019-12-25 | 11 |
| Slaman | M | 2019-12-30 | 13 |
| Joe | M | 2019-12-31 | 3 |
| Jose | M | 2019-12-18 | 2 |
| Priya | F | 2019-12-31 | 23 |
| Priyanka | F | 2019-12-30 | 17 |

#### Kết quả đầu ra (Output):

| gender | day | total |
| :--- | :--- | :--- |
| F | 2019-12-30 | 17 |
| F | 2019-12-31 | 40 |
| F | 2020-01-01 | 57 |
| F | 2020-01-07 | 80 |
| M | 2019-12-18 | 2 |
| M | 2019-12-25 | 13 |
| M | 2019-12-30 | 26 |
| M | 2019-12-31 | 29 |
| M | 2020-01-07 | 36 |

#### Giải thích:

Đối với đội nữ:
- Ngày đầu tiên (2019-12-30): Priyanka ghi 17 điểm -> Tổng tích lũy = 17.
- Ngày thứ hai (2019-12-31): Priya ghi 23 điểm -> Tổng tích lũy = 17 + 23 = 40.
- Ngày thứ ba (2020-01-01): Aron ghi 17 điểm -> Tổng tích lũy = 40 + 17 = 57.
- Ngày thứ tư (2020-01-07): Alice ghi 23 điểm -> Tổng tích lũy = 57 + 23 = 80.

Tương tự cho đội nam, tổng điểm tích lũy được tính cộng dồn qua từng ngày thi đấu.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    gender,
    day,
    SUM(score_points) OVER (
        PARTITION BY gender
        ORDER BY day ASC
    ) AS total
FROM Scores
ORDER BY gender ASC, day ASC;
```

```sql:solution:mssql
SELECT
    [gender],
    [day],
    SUM([score_points]) OVER (
        PARTITION BY [gender]
        ORDER BY [day] ASC
    ) AS total
FROM [Scores]
ORDER BY [gender] ASC, [day] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Scores (
    player_name VARCHAR(20),
    gender VARCHAR(1),
    day DATE,
    score_points INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Scores')
CREATE TABLE [Scores] (
    [player_name] VARCHAR(20),
    [gender] VARCHAR(1),
    [day] DATE,
    [score_points] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Aron', 'F', '2020-01-01', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Alice', 'F', '2020-01-07', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Bajrang', 'M', '2020-01-07', '7');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Khali', 'M', '2019-12-25', '11');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Slaman', 'M', '2019-12-30', '13');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Joe', 'M', '2019-12-31', '3');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Jose', 'M', '2019-12-18', '2');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Priya', 'F', '2019-12-31', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Priyanka', 'F', '2019-12-30', '17');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Aron', 'F', '2020-01-01', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Alice', 'F', '2020-01-07', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Bajrang', 'M', '2020-01-07', 7);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Khali', 'M', '2019-12-25', 11);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Slaman', 'M', '2019-12-30', 13);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Joe', 'M', '2019-12-31', 3);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Jose', 'M', '2019-12-18', 2);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Priya', 'F', '2019-12-31', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Priyanka', 'F', '2019-12-30', 17);
```

```testcase:002-sample:sample:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Aron', 'F', '2020-01-01', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Aron', 'F', '2020-01-01', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Alice', 'F', '2020-01-07', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Alice', 'F', '2020-01-07', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Bajrang', 'M', '2020-01-07', '7');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Bajrang', 'M', '2020-01-07', '7');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Khali', 'M', '2019-12-25', '11');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Khali', 'M', '2019-12-25', '11');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Slaman', 'M', '2019-12-30', '13');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Slaman', 'M', '2019-12-30', '13');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Joe', 'M', '2019-12-31', '3');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Joe', 'M', '2019-12-31', '3');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Jose', 'M', '2019-12-18', '2');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Jose', 'M', '2019-12-18', '2');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Priya', 'F', '2019-12-31', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Priya', 'F', '2019-12-31', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Priyanka', 'F', '2019-12-30', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Priyanka', 'F', '2019-12-30', '17');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Aron', 'F', '2020-01-01', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Aron', 'F', '2020-01-01', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Alice', 'F', '2020-01-07', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Alice', 'F', '2020-01-07', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Bajrang', 'M', '2020-01-07', 7);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Bajrang', 'M', '2020-01-07', 7);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Khali', 'M', '2019-12-25', 11);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Khali', 'M', '2019-12-25', 11);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Slaman', 'M', '2019-12-30', 13);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Slaman', 'M', '2019-12-30', 13);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Joe', 'M', '2019-12-31', 3);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Joe', 'M', '2019-12-31', 3);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Jose', 'M', '2019-12-18', 2);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Jose', 'M', '2019-12-18', 2);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Priya', 'F', '2019-12-31', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Priya', 'F', '2019-12-31', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Priyanka', 'F', '2019-12-30', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Priyanka', 'F', '2019-12-30', 17);
```

```testcase:003-sample:sample:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Aron', 'F', '2020-01-01', '17');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Aron', 'F', '2020-01-01', 17);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Anna', 'F', '2020-01-01', '10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Anna', 'F', '2020-01-01', 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Bob', 'M', '2020-01-01', '15');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Bob', 'M', '2020-01-01', 15);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Anna', 'F', '2020-01-01', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('Bob', 'M', '2020-01-01', '20');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Anna', 'F', '2020-01-01', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('Bob', 'M', '2020-01-01', 20);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('P_1', 'F', '2020-02-01', '5');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('P_2', 'F', '2020-02-02', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('P_3', 'F', '2020-02-03', '15');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('P_4', 'F', '2020-02-04', '20');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('P_5', 'F', '2020-02-05', '25');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('P_1', 'F', '2020-02-01', 5);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('P_2', 'F', '2020-02-02', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('P_3', 'F', '2020-02-03', 15);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('P_4', 'F', '2020-02-04', 20);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('P_5', 'F', '2020-02-05', 25);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_1', 'M', '2020-03-01', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_2', 'M', '2020-03-02', '20');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_3', 'M', '2020-03-03', '30');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_4', 'M', '2020-03-04', '40');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_5', 'M', '2020-03-05', '50');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_1', 'M', '2020-03-01', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_2', 'M', '2020-03-02', 20);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_3', 'M', '2020-03-03', 30);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_4', 'M', '2020-03-04', 40);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_5', 'M', '2020-03-05', 50);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_6', 'F', '2020-04-06', '48');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_19', 'F', '2020-04-19', '29');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_13', 'M', '2020-04-13', '30');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_15', 'M', '2020-04-15', '30');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_26', 'M', '2020-04-26', '17');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_6', 'F', '2020-04-06', 48);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_19', 'F', '2020-04-19', 29);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_13', 'M', '2020-04-13', 30);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_15', 'M', '2020-04-15', 30);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_26', 'M', '2020-04-26', 17);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_7', 'F', '2020-04-07', '49');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_20', 'F', '2020-04-20', '6');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_27', 'F', '2020-04-27', '50');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_7', 'M', '2020-04-07', '6');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_13', 'M', '2020-04-13', '44');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_16', 'M', '2020-04-16', '29');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_26', 'M', '2020-04-26', '45');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_7', 'F', '2020-04-07', 49);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_20', 'F', '2020-04-20', 6);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_27', 'F', '2020-04-27', 50);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_7', 'M', '2020-04-07', 6);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_13', 'M', '2020-04-13', 44);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_16', 'M', '2020-04-16', 29);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_26', 'M', '2020-04-26', 45);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_10', 'F', '2020-04-10', '24');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_12', 'F', '2020-04-12', '48');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_13', 'F', '2020-04-13', '36');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_18', 'F', '2020-04-18', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_21', 'F', '2020-04-21', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_25', 'F', '2020-04-25', '3');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_6', 'M', '2020-04-06', '34');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_11', 'M', '2020-04-11', '4');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_13', 'M', '2020-04-13', '26');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_14', 'M', '2020-04-14', '28');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_22', 'M', '2020-04-22', '12');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_26', 'M', '2020-04-26', '35');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_10', 'F', '2020-04-10', 24);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_12', 'F', '2020-04-12', 48);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_13', 'F', '2020-04-13', 36);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_18', 'F', '2020-04-18', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_21', 'F', '2020-04-21', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_25', 'F', '2020-04-25', 3);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_6', 'M', '2020-04-06', 34);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_11', 'M', '2020-04-11', 4);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_13', 'M', '2020-04-13', 26);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_14', 'M', '2020-04-14', 28);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_22', 'M', '2020-04-22', 12);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_26', 'M', '2020-04-26', 35);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_3', 'F', '2020-04-03', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_14', 'F', '2020-04-14', '50');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_18', 'F', '2020-04-18', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_10', 'M', '2020-04-10', '39');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_17', 'M', '2020-04-17', '37');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_21', 'M', '2020-04-21', '29');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_24', 'M', '2020-04-24', '44');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_27', 'M', '2020-04-27', '22');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_3', 'F', '2020-04-03', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_14', 'F', '2020-04-14', 50);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_18', 'F', '2020-04-18', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_10', 'M', '2020-04-10', 39);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_17', 'M', '2020-04-17', 37);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_21', 'M', '2020-04-21', 29);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_24', 'M', '2020-04-24', 44);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_27', 'M', '2020-04-27', 22);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_7', 'F', '2020-04-07', '12');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_12', 'F', '2020-04-12', '48');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_19', 'F', '2020-04-19', '47');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_22', 'F', '2020-04-22', '47');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_27', 'F', '2020-04-27', '46');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_2', 'M', '2020-04-02', '33');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_12', 'M', '2020-04-12', '20');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_14', 'M', '2020-04-14', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_20', 'M', '2020-04-20', '34');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_26', 'M', '2020-04-26', '38');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_7', 'F', '2020-04-07', 12);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_12', 'F', '2020-04-12', 48);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_19', 'F', '2020-04-19', 47);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_22', 'F', '2020-04-22', 47);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_27', 'F', '2020-04-27', 46);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_2', 'M', '2020-04-02', 33);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_12', 'M', '2020-04-12', 20);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_14', 'M', '2020-04-14', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_20', 'M', '2020-04-20', 34);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_26', 'M', '2020-04-26', 38);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_1', 'F', '2020-04-01', '39');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_2', 'F', '2020-04-02', '27');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_4', 'F', '2020-04-04', '1');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_5', 'F', '2020-04-05', '41');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_14', 'F', '2020-04-14', '33');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_20', 'F', '2020-04-20', '20');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_1', 'M', '2020-04-01', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_6', 'M', '2020-04-06', '24');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_18', 'M', '2020-04-18', '24');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_23', 'M', '2020-04-23', '7');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_1', 'F', '2020-04-01', 39);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_2', 'F', '2020-04-02', 27);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_4', 'F', '2020-04-04', 1);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_5', 'F', '2020-04-05', 41);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_14', 'F', '2020-04-14', 33);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_20', 'F', '2020-04-20', 20);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_1', 'M', '2020-04-01', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_6', 'M', '2020-04-06', 24);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_18', 'M', '2020-04-18', 24);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_23', 'M', '2020-04-23', 7);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_8', 'F', '2020-04-08', '34');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_19', 'F', '2020-04-19', '20');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_21', 'F', '2020-04-21', '18');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_25', 'F', '2020-04-25', '12');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_27', 'F', '2020-04-27', '4');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_7', 'M', '2020-04-07', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_10', 'M', '2020-04-10', '8');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_13', 'M', '2020-04-13', '40');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_14', 'M', '2020-04-14', '39');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_19', 'M', '2020-04-19', '40');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_22', 'M', '2020-04-22', '27');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_8', 'F', '2020-04-08', 34);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_19', 'F', '2020-04-19', 20);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_21', 'F', '2020-04-21', 18);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_25', 'F', '2020-04-25', 12);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_27', 'F', '2020-04-27', 4);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_7', 'M', '2020-04-07', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_10', 'M', '2020-04-10', 8);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_13', 'M', '2020-04-13', 40);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_14', 'M', '2020-04-14', 39);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_19', 'M', '2020-04-19', 40);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_22', 'M', '2020-04-22', 27);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_4', 'F', '2020-04-04', '28');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_15', 'F', '2020-04-15', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_26', 'F', '2020-04-26', '15');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_11', 'M', '2020-04-11', '41');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_15', 'M', '2020-04-15', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_16', 'M', '2020-04-16', '39');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_17', 'M', '2020-04-17', '47');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_21', 'M', '2020-04-21', '12');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_4', 'F', '2020-04-04', 28);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_15', 'F', '2020-04-15', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_26', 'F', '2020-04-26', 15);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_11', 'M', '2020-04-11', 41);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_15', 'M', '2020-04-15', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_16', 'M', '2020-04-16', 39);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_17', 'M', '2020-04-17', 47);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_21', 'M', '2020-04-21', 12);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_19', 'F', '2020-04-19', '27');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_23', 'F', '2020-04-23', '23');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_3', 'M', '2020-04-03', '21');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_6', 'M', '2020-04-06', '31');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_7', 'M', '2020-04-07', '36');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_17', 'M', '2020-04-17', '8');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_23', 'M', '2020-04-23', '17');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_19', 'F', '2020-04-19', 27);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_23', 'F', '2020-04-23', 23);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_3', 'M', '2020-04-03', 21);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_6', 'M', '2020-04-06', 31);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_7', 'M', '2020-04-07', 36);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_17', 'M', '2020-04-17', 8);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_23', 'M', '2020-04-23', 17);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_3', 'F', '2020-04-03', '29');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_8', 'F', '2020-04-08', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_10', 'F', '2020-04-10', '50');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_25', 'F', '2020-04-25', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_4', 'M', '2020-04-04', '46');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_18', 'M', '2020-04-18', '21');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_3', 'F', '2020-04-03', 29);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_8', 'F', '2020-04-08', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_10', 'F', '2020-04-10', 50);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_25', 'F', '2020-04-25', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_4', 'M', '2020-04-04', 46);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_18', 'M', '2020-04-18', 21);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_5', 'F', '2020-04-05', '18');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_26', 'F', '2020-04-26', '8');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_4', 'M', '2020-04-04', '33');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_11', 'M', '2020-04-11', '21');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_17', 'M', '2020-04-17', '18');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_18', 'M', '2020-04-18', '21');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_20', 'M', '2020-04-20', '40');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_21', 'M', '2020-04-21', '42');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_5', 'F', '2020-04-05', 18);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_26', 'F', '2020-04-26', 8);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_4', 'M', '2020-04-04', 33);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_11', 'M', '2020-04-11', 21);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_17', 'M', '2020-04-17', 18);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_18', 'M', '2020-04-18', 21);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_20', 'M', '2020-04-20', 40);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_21', 'M', '2020-04-21', 42);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_2', 'F', '2020-04-02', '44');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_3', 'F', '2020-04-03', '36');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_9', 'F', '2020-04-09', '37');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_12', 'F', '2020-04-12', '13');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_25', 'F', '2020-04-25', '48');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_2', 'M', '2020-04-02', '45');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_5', 'M', '2020-04-05', '7');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_7', 'M', '2020-04-07', '13');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_23', 'M', '2020-04-23', '11');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_2', 'F', '2020-04-02', 44);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_3', 'F', '2020-04-03', 36);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_9', 'F', '2020-04-09', 37);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_12', 'F', '2020-04-12', 13);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_25', 'F', '2020-04-25', 48);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_2', 'M', '2020-04-02', 45);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_5', 'M', '2020-04-05', 7);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_7', 'M', '2020-04-07', 13);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_23', 'M', '2020-04-23', 11);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_4', 'F', '2020-04-04', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_14', 'F', '2020-04-14', '45');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_24', 'F', '2020-04-24', '24');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_13', 'M', '2020-04-13', '6');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_23', 'M', '2020-04-23', '35');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_4', 'F', '2020-04-04', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_14', 'F', '2020-04-14', 45);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_24', 'F', '2020-04-24', 24);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_13', 'M', '2020-04-13', 6);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_23', 'M', '2020-04-23', 35);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_11', 'F', '2020-04-11', '47');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_12', 'F', '2020-04-12', '37');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_22', 'F', '2020-04-22', '13');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_25', 'F', '2020-04-25', '18');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_27', 'F', '2020-04-27', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_4', 'M', '2020-04-04', '17');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_11', 'M', '2020-04-11', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_14', 'M', '2020-04-14', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_17', 'M', '2020-04-17', '34');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_18', 'M', '2020-04-18', '44');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_20', 'M', '2020-04-20', '18');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_11', 'F', '2020-04-11', 47);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_12', 'F', '2020-04-12', 37);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_22', 'F', '2020-04-22', 13);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_25', 'F', '2020-04-25', 18);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_27', 'F', '2020-04-27', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_4', 'M', '2020-04-04', 17);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_11', 'M', '2020-04-11', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_14', 'M', '2020-04-14', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_17', 'M', '2020-04-17', 34);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_18', 'M', '2020-04-18', 44);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_20', 'M', '2020-04-20', 18);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_3', 'F', '2020-04-03', '2');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_5', 'F', '2020-04-05', '4');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_6', 'F', '2020-04-06', '39');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_15', 'F', '2020-04-15', '24');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_19', 'F', '2020-04-19', '14');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_20', 'F', '2020-04-20', '21');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_11', 'M', '2020-04-11', '6');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_16', 'M', '2020-04-16', '10');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_19', 'M', '2020-04-19', '39');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_21', 'M', '2020-04-21', '41');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_27', 'M', '2020-04-27', '14');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_3', 'F', '2020-04-03', 2);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_5', 'F', '2020-04-05', 4);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_6', 'F', '2020-04-06', 39);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_15', 'F', '2020-04-15', 24);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_19', 'F', '2020-04-19', 14);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_20', 'F', '2020-04-20', 21);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_11', 'M', '2020-04-11', 6);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_16', 'M', '2020-04-16', 10);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_19', 'M', '2020-04-19', 39);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_21', 'M', '2020-04-21', 41);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_27', 'M', '2020-04-27', 14);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_4', 'F', '2020-04-04', '5');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_5', 'F', '2020-04-05', '50');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('F_26', 'F', '2020-04-26', '18');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_3', 'M', '2020-04-03', '16');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_5', 'M', '2020-04-05', '25');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_13', 'M', '2020-04-13', '35');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_16', 'M', '2020-04-16', '21');

INSERT INTO Scores (player_name, gender, day, score_points) VALUES ('M_27', 'M', '2020-04-27', '31');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_4', 'F', '2020-04-04', 5);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_5', 'F', '2020-04-05', 50);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('F_26', 'F', '2020-04-26', 18);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_3', 'M', '2020-04-03', 16);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_5', 'M', '2020-04-05', 25);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_13', 'M', '2020-04-13', 35);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_16', 'M', '2020-04-16', 21);

INSERT INTO [Scores] ([player_name], [gender], [day], [score_points]) VALUES ('M_27', 'M', '2020-04-27', 31);
```
