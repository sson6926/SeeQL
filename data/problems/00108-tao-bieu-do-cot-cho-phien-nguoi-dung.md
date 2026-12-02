---
title: "Tạo biểu đồ cột cho phiên người dùng"
slug: "tao-bieu-do-cot-cho-phien-nguoi-dung"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "CASE WHEN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Sessions`

| Column Name | Type |
| :--- | :--- |
| session_id | int |
| duration | int |

`session_id` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
`duration` là khoảng thời gian (tính bằng giây) mà người dùng truy cập ứng dụng trong phiên đó.

Bạn muốn biết người dùng dành bao nhiêu thời gian trên ứng dụng của mình. Bạn quyết định phân loại các phiên truy cập vào 4 nhóm (`bin`):
- `"[0-5>"`: Dưới 5 phút (từ 0 đến dưới 300 giây).
- `"[5-10>"`: Từ 5 phút đến dưới 10 phút (từ 300 đến dưới 600 giây).
- `"[10-15>"`: Từ 10 phút đến dưới 15 phút (từ 600 đến dưới 900 giây).
- `"15 or more"`: Từ 15 phút trở lên (từ 900 giây trở lên).

Viết giải pháp SQL để báo cáo số lượng phiên truy cập `total` rơi vào từng nhóm `bin`. Ngay cả khi một nhóm không có phiên nào, bạn vẫn phải hiển thị nhóm đó với `total = 0`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sessions`:

| session_id | duration |
| :--- | :--- |
| 1 | 30 |
| 2 | 199 |
| 3 | 299 |
| 4 | 580 |
| 5 | 1000 |

#### Kết quả đầu ra (Output):

| bin | total |
| :--- | :--- |
| [0-5> | 3 |
| [5-10> | 1 |
| [10-15> | 0 |
| 15 or more | 1 |

#### Giải thích:

- Các phiên 1, 2 và 3 có thời lượng lần lượt là 30s, 199s, 299s (đều < 300s) -> Nhóm `[0-5>` có 3 phiên.
- Phiên 4 có thời lượng 580s (300 <= 580 < 600) -> Nhóm `[5-10>` có 1 phiên.
- Không có phiên nào trong khoảng [600, 900) -> Nhóm `[10-15>` có 0 phiên.
- Phiên 5 có thời lượng 1000s (>= 900s) -> Nhóm `15 or more` có 1 phiên.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT '[0-5>' AS bin, COUNT(session_id) AS total FROM Sessions WHERE duration >= 0 AND duration < 300
UNION ALL
SELECT '[5-10>' AS bin, COUNT(session_id) AS total FROM Sessions WHERE duration >= 300 AND duration < 600
UNION ALL
SELECT '[10-15>' AS bin, COUNT(session_id) AS total FROM Sessions WHERE duration >= 600 AND duration < 900
UNION ALL
SELECT '15 or more' AS bin, COUNT(session_id) AS total FROM Sessions WHERE duration >= 900;
```

```sql:solution:mssql
SELECT '[0-5>' AS bin, COUNT(session_id) AS total FROM [Sessions] WHERE duration >= 0 AND duration < 300
UNION ALL
SELECT '[5-10>' AS bin, COUNT(session_id) AS total FROM [Sessions] WHERE duration >= 300 AND duration < 600
UNION ALL
SELECT '[10-15>' AS bin, COUNT(session_id) AS total FROM [Sessions] WHERE duration >= 600 AND duration < 900
UNION ALL
SELECT '15 or more' AS bin, COUNT(session_id) AS total FROM [Sessions] WHERE duration >= 900;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Sessions (
    session_id INT,
    duration INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sessions')
CREATE TABLE [Sessions] (
    [session_id] INT,
    [duration] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '30');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '199');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '299');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '580');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1000');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 30);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 199);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 299);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 580);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '30');

INSERT INTO Sessions (session_id, duration) VALUES ('1', '30');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '199');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '199');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '299');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '299');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '580');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '580');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1000');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 30);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 30);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 199);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 199);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 299);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 299);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 580);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 580);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1000);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1000);
```

```testcase:003-sample:sample:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '30');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 30);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '10');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '50');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 10);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 50);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '0');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '299');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '300');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '599');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '600');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '899');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '900');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 0);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 299);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 300);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 599);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 600);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 899);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 900);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '900');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1200');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 900);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1200);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '150');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '450');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '750');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1500');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 150);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 450);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 750);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1500);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '86400');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 86400);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '1464');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1670');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '173');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1355');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '788');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '1491');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '566');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '774');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 1464);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1670);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 173);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1355);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 788);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 1491);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 566);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 774);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '165');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '613');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '439');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '369');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '413');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '1456');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '1748');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '650');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '390');

INSERT INTO Sessions (session_id, duration) VALUES ('10', '229');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 165);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 613);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 439);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 369);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 413);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 1456);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 1748);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 650);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 390);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (10, 229);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '173');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1145');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '864');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '209');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1092');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '661');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '1349');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '1761');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '799');

INSERT INTO Sessions (session_id, duration) VALUES ('10', '436');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 173);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1145);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 864);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 209);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1092);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 661);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 1349);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 1761);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 799);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (10, 436);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '1527');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1480');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1155');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1666');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '917');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 1527);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1480);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1155);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1666);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 917);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '707');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1653');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1480');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '679');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1331');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 707);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1653);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1480);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 679);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1331);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '412');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1046');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1554');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1003');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '437');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '47');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '140');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '991');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '1573');

INSERT INTO Sessions (session_id, duration) VALUES ('10', '1154');

INSERT INTO Sessions (session_id, duration) VALUES ('11', '228');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 412);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1046);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1554);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1003);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 437);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 47);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 140);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 991);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 1573);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (10, 1154);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (11, 228);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '381');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '694');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '480');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1418');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '898');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '1501');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '1288');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '21');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '722');

INSERT INTO Sessions (session_id, duration) VALUES ('10', '1622');

INSERT INTO Sessions (session_id, duration) VALUES ('11', '1607');

INSERT INTO Sessions (session_id, duration) VALUES ('12', '1591');

INSERT INTO Sessions (session_id, duration) VALUES ('13', '373');

INSERT INTO Sessions (session_id, duration) VALUES ('14', '466');

INSERT INTO Sessions (session_id, duration) VALUES ('15', '1224');

INSERT INTO Sessions (session_id, duration) VALUES ('16', '743');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 381);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 694);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 480);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1418);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 898);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 1501);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 1288);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 21);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 722);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (10, 1622);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (11, 1607);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (12, 1591);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (13, 373);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (14, 466);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (15, 1224);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (16, 743);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '55');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '471');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1621');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1197');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1618');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '988');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '1745');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '1003');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '390');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 55);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 471);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1621);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1197);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1618);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 988);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 1745);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 1003);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 390);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '1087');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1314');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '308');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '121');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1502');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '1258');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '370');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 1087);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1314);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 308);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 121);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1502);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 1258);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 370);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '697');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '517');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '63');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '147');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1620');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '1581');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '1321');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '654');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 697);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 517);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 63);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 147);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1620);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 1581);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 1321);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 654);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '807');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1512');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '92');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '913');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1453');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '823');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '643');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '1602');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 807);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1512);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 92);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 913);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1453);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 823);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 643);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 1602);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '1498');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1107');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '992');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '142');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '598');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '1025');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '793');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '111');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '795');

INSERT INTO Sessions (session_id, duration) VALUES ('10', '959');

INSERT INTO Sessions (session_id, duration) VALUES ('11', '379');

INSERT INTO Sessions (session_id, duration) VALUES ('12', '377');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 1498);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1107);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 992);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 142);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 598);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 1025);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 793);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 111);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 795);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (10, 959);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (11, 379);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (12, 377);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '396');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1146');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1298');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1194');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '314');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '827');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '486');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '61');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '1659');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 396);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1146);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1298);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1194);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 314);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 827);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 486);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 61);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 1659);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '153');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '603');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1786');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1472');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '770');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '226');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '923');

INSERT INTO Sessions (session_id, duration) VALUES ('8', '144');

INSERT INTO Sessions (session_id, duration) VALUES ('9', '1133');

INSERT INTO Sessions (session_id, duration) VALUES ('10', '442');

INSERT INTO Sessions (session_id, duration) VALUES ('11', '313');

INSERT INTO Sessions (session_id, duration) VALUES ('12', '1291');

INSERT INTO Sessions (session_id, duration) VALUES ('13', '1052');

INSERT INTO Sessions (session_id, duration) VALUES ('14', '68');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 153);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 603);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1786);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1472);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 770);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 226);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 923);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (8, 144);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (9, 1133);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (10, 442);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (11, 313);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (12, 1291);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (13, 1052);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (14, 68);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '1147');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '1332');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1619');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '1026');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '1756');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '216');

INSERT INTO Sessions (session_id, duration) VALUES ('7', '1680');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 1147);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 1332);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1619);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 1026);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 1756);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 216);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (7, 1680);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sessions (session_id, duration) VALUES ('1', '1684');

INSERT INTO Sessions (session_id, duration) VALUES ('2', '762');

INSERT INTO Sessions (session_id, duration) VALUES ('3', '1556');

INSERT INTO Sessions (session_id, duration) VALUES ('4', '947');

INSERT INTO Sessions (session_id, duration) VALUES ('5', '875');

INSERT INTO Sessions (session_id, duration) VALUES ('6', '886');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sessions] ([session_id], [duration]) VALUES (1, 1684);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (2, 762);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (3, 1556);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (4, 947);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (5, 875);

INSERT INTO [Sessions] ([session_id], [duration]) VALUES (6, 886);
```
