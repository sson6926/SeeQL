---
title: "Diện tích hình chữ nhật"
slug: "dien-tich-hinh-chu-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "MATH"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Points`

| Column Name | Type |
| :--- | :--- |
| id | int |
| x_value | int |
| y_value | int |

`id` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
Mỗi điểm trong không gian hai chiều được biểu diễn bởi tọa độ `(x_value, y_value)`.

Viết giải pháp SQL để báo cáo tất cả các hình chữ nhật có cạnh song song với các trục tọa độ (`axis-aligned`) và có **diện tích lớn hơn 0** (`non-zero area`) có thể tạo thành từ bất kỳ 2 điểm nào trong bảng `Points`.

Mỗi dòng trong bảng kết quả gồm 3 cột `(p1, p2, area)` với:
- `p1` và `p2` là mã `id` của 2 điểm xác định 2 góc đối diện của hình chữ nhật (với `p1 < p2`).
- `area` là diện tích của hình chữ nhật (`area = |x1 - x2| * |y1 - y2| > 0`).

Trả về bảng kết quả được sắp xếp theo `area` **giảm dần**. Nếu diện tích bằng nhau, sắp xếp theo `p1` **tăng dần**, nếu vẫn bằng nhau thì sắp xếp theo `p2` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Points`:

| id | x_value | y_value |
| :--- | :--- | :--- |
| 1 | 2 | 7 |
| 2 | 4 | 8 |
| 3 | 2 | 10 |

#### Kết quả đầu ra (Output):

| p1 | p2 | area |
| :--- | :--- | :--- |
| 2 | 3 | 4 |
| 1 | 2 | 2 |

#### Giải thích:

- Điểm 1 (2, 7) và Điểm 2 (4, 8): Cùng tạo thành hình chữ nhật có diện tích |2 - 4| * |7 - 8| = 2 * 1 = 2.
- Điểm 2 (4, 8) và Điểm 3 (2, 10): Cùng tạo thành hình chữ nhật có diện tích |4 - 2| * |8 - 10| = 2 * 2 = 4.
- Điểm 1 (2, 7) và Điểm 3 (2, 10): Có cùng hoành độ x = 2 nên diện tích = 0 -> Bị loại bỏ.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p1.id AS p1,
    p2.id AS p2,
    ABS(p1.x_value - p2.x_value) * ABS(p1.y_value - p2.y_value) AS area
FROM Points p1
JOIN Points p2 ON p1.id < p2.id
WHERE p1.x_value != p2.x_value AND p1.y_value != p2.y_value
ORDER BY area DESC, p1 ASC, p2 ASC;
```

```sql:solution:mssql
SELECT
    p1.[id] AS p1,
    p2.[id] AS p2,
    ABS(p1.[x_value] - p2.[x_value]) * ABS(p1.[y_value] - p2.[y_value]) AS area
FROM [Points] p1
JOIN [Points] p2 ON p1.[id] < p2.[id]
WHERE p1.[x_value] != p2.[x_value] AND p1.[y_value] != p2.[y_value]
ORDER BY area DESC, p1 ASC, p2 ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Points (
    id INT,
    x_value INT,
    y_value INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Points')
CREATE TABLE [Points] (
    [id] INT,
    [x_value] INT,
    [y_value] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '2', '7');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '4', '8');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '2', '10');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 2, 7);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 4, 8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 2, 10);
```

```testcase:002-sample:sample:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '2', '7');

INSERT INTO Points (id, x_value, y_value) VALUES ('1', '2', '7');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '4', '8');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '4', '8');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '2', '10');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '2', '10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 2, 7);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 2, 7);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 4, 8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 4, 8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 2, 10);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 2, 10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '2', '7');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 2, 7);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '0', '1');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '0', '5');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '0', '10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 0, 1);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 0, 5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 0, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '1', '5');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '5', '5');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 1, 5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 5, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '0', '0');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '0', '2');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '2', '0');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '2', '2');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 0, 0);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 0, 2);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 2, 0);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 2, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-5', '-5');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '5', '5');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -5, -5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 5, 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '0', '0');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '1', '2');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '0', '0');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '2', '1');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 0, 0);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 1, 2);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 0, 0);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 2, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '17', '19');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-1', '9');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '6', '-10');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '3', '-6');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '13', '9');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '-19', '4');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 17, 19);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -1, 9);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 6, -10);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 3, -6);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 13, 9);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, -19, 4);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-5', '9');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '9', '-4');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '2', '-8');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-6', '18');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '-10', '8');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '13', '2');

INSERT INTO Points (id, x_value, y_value) VALUES ('7', '6', '19');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -5, 9);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 9, -4);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 2, -8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -6, 18);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, -10, 8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, 13, 2);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (7, 6, 19);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-4', '-19');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-16', '-16');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-6', '-1');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '5', '-15');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '17', '-20');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '-16', '-5');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -4, -19);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -16, -16);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -6, -1);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 5, -15);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 17, -20);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, -16, -5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '15', '10');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-20', '-4');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '7', '13');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-10', '-2');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '15', '7');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 15, 10);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -20, -4);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 7, 13);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -10, -2);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 15, 7);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '13', '19');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-14', '-7');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '19', '-4');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-5', '16');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 13, 19);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -14, -7);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 19, -4);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -5, 16);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '17', '-10');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '7', '5');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-6', '18');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-10', '-16');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '0', '19');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '-15', '17');

INSERT INTO Points (id, x_value, y_value) VALUES ('7', '-14', '14');

INSERT INTO Points (id, x_value, y_value) VALUES ('8', '0', '-14');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 17, -10);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 7, 5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -6, 18);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -10, -16);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 0, 19);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, -15, 17);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (7, -14, 14);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (8, 0, -14);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-14', '11');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '12', '12');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-10', '-4');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-16', '-20');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '13', '-20');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '1', '3');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -14, 11);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 12, 12);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -10, -4);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -16, -20);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 13, -20);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, 1, 3);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '5', '10');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '1', '12');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-7', '-1');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-15', '-15');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '16', '-12');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 5, 10);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 1, 12);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -7, -1);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -15, -15);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 16, -12);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '6', '7');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-16', '-12');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '0', '5');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '18', '15');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '-7', '6');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '0', '5');

INSERT INTO Points (id, x_value, y_value) VALUES ('7', '3', '-11');

INSERT INTO Points (id, x_value, y_value) VALUES ('8', '-17', '7');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 6, 7);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -16, -12);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 0, 5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 18, 15);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, -7, 6);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, 0, 5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (7, 3, -11);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (8, -17, 7);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '2', '8');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-18', '14');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-3', '-1');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-19', '16');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '8', '11');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '-3', '0');

INSERT INTO Points (id, x_value, y_value) VALUES ('7', '-18', '-1');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 2, 8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -18, 14);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -3, -1);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -19, 16);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 8, 11);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, -3, 0);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (7, -18, -1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-1', '8');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '9', '18');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '6', '9');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '8', '-12');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -1, 8);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 9, 18);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 6, 9);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 8, -12);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-6', '14');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '17', '9');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-11', '14');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-2', '-2');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '-2', '-5');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '-7', '20');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -6, 14);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 17, 9);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -11, 14);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -2, -2);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, -2, -5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, -7, 20);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '11', '-5');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '0', '2');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-15', '16');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '8', '-7');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 11, -5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 0, 2);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -15, 16);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 8, -7);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-1', '15');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '-17', '-3');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '-20', '-16');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-5', '-17');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '15', '-5');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '0', '19');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -1, 15);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, -17, -3);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, -20, -16);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -5, -17);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, 15, -5);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, 0, 19);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '20', '-7');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '4', '6');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '19', '6');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '6', '-15');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, 20, -7);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 4, 6);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 19, 6);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, 6, -15);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Points (id, x_value, y_value) VALUES ('1', '-8', '17');

INSERT INTO Points (id, x_value, y_value) VALUES ('2', '9', '-12');

INSERT INTO Points (id, x_value, y_value) VALUES ('3', '15', '15');

INSERT INTO Points (id, x_value, y_value) VALUES ('4', '-15', '-1');

INSERT INTO Points (id, x_value, y_value) VALUES ('5', '-17', '-6');

INSERT INTO Points (id, x_value, y_value) VALUES ('6', '5', '-14');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (1, -8, 17);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (2, 9, -12);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (3, 15, 15);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (4, -15, -1);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (5, -17, -6);

INSERT INTO [Points] ([id], [x_value], [y_value]) VALUES (6, 5, -14);
```
