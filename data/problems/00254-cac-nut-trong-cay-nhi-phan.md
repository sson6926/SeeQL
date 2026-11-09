---
title: "Các nút trong cây nhị phân"
slug: "cac-nut-trong-cay-nhi-phan"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["LEFT JOIN", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Tree`

| Column Name | Type |
| :--- | :--- |
| N | int |
| P | int |

`N` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về nút `N` trong cây nhị phân và nút cha `P` của nó.

Viết một giải pháp SQL để xác định loại nút cho từng nút trong cây nhị phân:
- **`Root`**: Nếu nút đó là nút gốc của cây (`P IS NULL`).
- **`Leaf`**: Nếu nút đó là nút lá (không có bất kỳ nút con nào coi `N` là cha).
- **`Inner`**: Nếu nút đó là nút trung gian (có nút cha và đồng thời là cha của ít nhất một nút khác).

Trả về bảng kết quả gồm hai cột `N` và `Type`, được sắp xếp theo `N` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tree`:

| N | P |
| :--- | :--- |
| 1 | 2 |
| 3 | 2 |
| 6 | 8 |
| 9 | 8 |
| 2 | 5 |
| 8 | 5 |
| 5 | null |

#### Kết quả đầu ra (Output):

| N | Type |
| :--- | :--- |
| 1 | Leaf |
| 2 | Inner |
| 3 | Leaf |
| 5 | Root |
| 6 | Leaf |
| 8 | Inner |
| 9 | Leaf |

#### Giải thích:

- Nút 5 không có nút cha (`P IS NULL`) -> `Root`.
- Nút 2 và 8 có nút cha là 5, đồng thời là cha của các nút khác (2 là cha của 1 và 3; 8 là cha của 6 và 9) -> `Inner`.
- Nút 1, 3, 6, 9 không phải là cha của bất kỳ nút nào -> `Leaf`.
Kết quả được sắp xếp theo `N` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    t.N,
    CASE
        WHEN t.P IS NULL THEN 'Root'
        WHEN EXISTS (SELECT 1 FROM Tree c WHERE c.P = t.N) THEN 'Inner'
        ELSE 'Leaf'
    END AS Type
FROM Tree t
ORDER BY t.N ASC;
```

```sql:solution:mssql
SELECT
    t.[N],
    CASE
        WHEN t.[P] IS NULL THEN 'Root'
        WHEN EXISTS (SELECT 1 FROM [Tree] c WHERE c.[P] = t.[N]) THEN 'Inner'
        ELSE 'Leaf'
    END AS [Type]
FROM [Tree] t
ORDER BY t.[N] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tree (
    N INT,
    P INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tree')
CREATE TABLE [Tree] (
    [N] INT,
    [P] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Tree (N, P) VALUES (1, 2);
INSERT INTO Tree (N, P) VALUES (3, 2);
INSERT INTO Tree (N, P) VALUES (6, 8);
INSERT INTO Tree (N, P) VALUES (9, 8);
INSERT INTO Tree (N, P) VALUES (2, 5);
INSERT INTO Tree (N, P) VALUES (8, 5);
INSERT INTO Tree (N, P) VALUES (5, NULL);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (1, 2);
INSERT INTO [Tree] ([N], [P]) VALUES (3, 2);
INSERT INTO [Tree] ([N], [P]) VALUES (6, 8);
INSERT INTO [Tree] ([N], [P]) VALUES (9, 8);
INSERT INTO [Tree] ([N], [P]) VALUES (2, 5);
INSERT INTO [Tree] ([N], [P]) VALUES (8, 5);
INSERT INTO [Tree] ([N], [P]) VALUES (5, NULL);
```

```testcase:002-sample:sample:mysql
INSERT INTO Tree (N, P) VALUES (1, NULL);
INSERT INTO Tree (N, P) VALUES (2, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (1, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (2, 1);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (10, NULL);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (10, NULL);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (1, NULL);
INSERT INTO Tree (N, P) VALUES (2, 1);
INSERT INTO Tree (N, P) VALUES (3, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (1, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (2, 1);
INSERT INTO [Tree] ([N], [P]) VALUES (3, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (60, NULL);
INSERT INTO Tree (N, P) VALUES (61, 60);
INSERT INTO Tree (N, P) VALUES (62, 60);
INSERT INTO Tree (N, P) VALUES (63, 61);
INSERT INTO Tree (N, P) VALUES (64, 61);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (60, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (61, 60);
INSERT INTO [Tree] ([N], [P]) VALUES (62, 60);
INSERT INTO [Tree] ([N], [P]) VALUES (63, 61);
INSERT INTO [Tree] ([N], [P]) VALUES (64, 61);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (70, NULL);
INSERT INTO Tree (N, P) VALUES (71, 70);
INSERT INTO Tree (N, P) VALUES (72, 70);
INSERT INTO Tree (N, P) VALUES (73, 71);
INSERT INTO Tree (N, P) VALUES (74, 71);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (70, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (71, 70);
INSERT INTO [Tree] ([N], [P]) VALUES (72, 70);
INSERT INTO [Tree] ([N], [P]) VALUES (73, 71);
INSERT INTO [Tree] ([N], [P]) VALUES (74, 71);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (80, NULL);
INSERT INTO Tree (N, P) VALUES (81, 80);
INSERT INTO Tree (N, P) VALUES (82, 80);
INSERT INTO Tree (N, P) VALUES (83, 81);
INSERT INTO Tree (N, P) VALUES (84, 81);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (80, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (81, 80);
INSERT INTO [Tree] ([N], [P]) VALUES (82, 80);
INSERT INTO [Tree] ([N], [P]) VALUES (83, 81);
INSERT INTO [Tree] ([N], [P]) VALUES (84, 81);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (90, NULL);
INSERT INTO Tree (N, P) VALUES (91, 90);
INSERT INTO Tree (N, P) VALUES (92, 90);
INSERT INTO Tree (N, P) VALUES (93, 91);
INSERT INTO Tree (N, P) VALUES (94, 91);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (90, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (91, 90);
INSERT INTO [Tree] ([N], [P]) VALUES (92, 90);
INSERT INTO [Tree] ([N], [P]) VALUES (93, 91);
INSERT INTO [Tree] ([N], [P]) VALUES (94, 91);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (100, NULL);
INSERT INTO Tree (N, P) VALUES (101, 100);
INSERT INTO Tree (N, P) VALUES (102, 100);
INSERT INTO Tree (N, P) VALUES (103, 101);
INSERT INTO Tree (N, P) VALUES (104, 101);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (100, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (101, 100);
INSERT INTO [Tree] ([N], [P]) VALUES (102, 100);
INSERT INTO [Tree] ([N], [P]) VALUES (103, 101);
INSERT INTO [Tree] ([N], [P]) VALUES (104, 101);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (110, NULL);
INSERT INTO Tree (N, P) VALUES (111, 110);
INSERT INTO Tree (N, P) VALUES (112, 110);
INSERT INTO Tree (N, P) VALUES (113, 111);
INSERT INTO Tree (N, P) VALUES (114, 111);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (110, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (111, 110);
INSERT INTO [Tree] ([N], [P]) VALUES (112, 110);
INSERT INTO [Tree] ([N], [P]) VALUES (113, 111);
INSERT INTO [Tree] ([N], [P]) VALUES (114, 111);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (120, NULL);
INSERT INTO Tree (N, P) VALUES (121, 120);
INSERT INTO Tree (N, P) VALUES (122, 120);
INSERT INTO Tree (N, P) VALUES (123, 121);
INSERT INTO Tree (N, P) VALUES (124, 121);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (120, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (121, 120);
INSERT INTO [Tree] ([N], [P]) VALUES (122, 120);
INSERT INTO [Tree] ([N], [P]) VALUES (123, 121);
INSERT INTO [Tree] ([N], [P]) VALUES (124, 121);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (130, NULL);
INSERT INTO Tree (N, P) VALUES (131, 130);
INSERT INTO Tree (N, P) VALUES (132, 130);
INSERT INTO Tree (N, P) VALUES (133, 131);
INSERT INTO Tree (N, P) VALUES (134, 131);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (130, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (131, 130);
INSERT INTO [Tree] ([N], [P]) VALUES (132, 130);
INSERT INTO [Tree] ([N], [P]) VALUES (133, 131);
INSERT INTO [Tree] ([N], [P]) VALUES (134, 131);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (140, NULL);
INSERT INTO Tree (N, P) VALUES (141, 140);
INSERT INTO Tree (N, P) VALUES (142, 140);
INSERT INTO Tree (N, P) VALUES (143, 141);
INSERT INTO Tree (N, P) VALUES (144, 141);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (140, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (141, 140);
INSERT INTO [Tree] ([N], [P]) VALUES (142, 140);
INSERT INTO [Tree] ([N], [P]) VALUES (143, 141);
INSERT INTO [Tree] ([N], [P]) VALUES (144, 141);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (150, NULL);
INSERT INTO Tree (N, P) VALUES (151, 150);
INSERT INTO Tree (N, P) VALUES (152, 150);
INSERT INTO Tree (N, P) VALUES (153, 151);
INSERT INTO Tree (N, P) VALUES (154, 151);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (150, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (151, 150);
INSERT INTO [Tree] ([N], [P]) VALUES (152, 150);
INSERT INTO [Tree] ([N], [P]) VALUES (153, 151);
INSERT INTO [Tree] ([N], [P]) VALUES (154, 151);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (160, NULL);
INSERT INTO Tree (N, P) VALUES (161, 160);
INSERT INTO Tree (N, P) VALUES (162, 160);
INSERT INTO Tree (N, P) VALUES (163, 161);
INSERT INTO Tree (N, P) VALUES (164, 161);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (160, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (161, 160);
INSERT INTO [Tree] ([N], [P]) VALUES (162, 160);
INSERT INTO [Tree] ([N], [P]) VALUES (163, 161);
INSERT INTO [Tree] ([N], [P]) VALUES (164, 161);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (170, NULL);
INSERT INTO Tree (N, P) VALUES (171, 170);
INSERT INTO Tree (N, P) VALUES (172, 170);
INSERT INTO Tree (N, P) VALUES (173, 171);
INSERT INTO Tree (N, P) VALUES (174, 171);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (170, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (171, 170);
INSERT INTO [Tree] ([N], [P]) VALUES (172, 170);
INSERT INTO [Tree] ([N], [P]) VALUES (173, 171);
INSERT INTO [Tree] ([N], [P]) VALUES (174, 171);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (180, NULL);
INSERT INTO Tree (N, P) VALUES (181, 180);
INSERT INTO Tree (N, P) VALUES (182, 180);
INSERT INTO Tree (N, P) VALUES (183, 181);
INSERT INTO Tree (N, P) VALUES (184, 181);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (180, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (181, 180);
INSERT INTO [Tree] ([N], [P]) VALUES (182, 180);
INSERT INTO [Tree] ([N], [P]) VALUES (183, 181);
INSERT INTO [Tree] ([N], [P]) VALUES (184, 181);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (190, NULL);
INSERT INTO Tree (N, P) VALUES (191, 190);
INSERT INTO Tree (N, P) VALUES (192, 190);
INSERT INTO Tree (N, P) VALUES (193, 191);
INSERT INTO Tree (N, P) VALUES (194, 191);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (190, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (191, 190);
INSERT INTO [Tree] ([N], [P]) VALUES (192, 190);
INSERT INTO [Tree] ([N], [P]) VALUES (193, 191);
INSERT INTO [Tree] ([N], [P]) VALUES (194, 191);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (200, NULL);
INSERT INTO Tree (N, P) VALUES (201, 200);
INSERT INTO Tree (N, P) VALUES (202, 200);
INSERT INTO Tree (N, P) VALUES (203, 201);
INSERT INTO Tree (N, P) VALUES (204, 201);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (200, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (201, 200);
INSERT INTO [Tree] ([N], [P]) VALUES (202, 200);
INSERT INTO [Tree] ([N], [P]) VALUES (203, 201);
INSERT INTO [Tree] ([N], [P]) VALUES (204, 201);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (210, NULL);
INSERT INTO Tree (N, P) VALUES (211, 210);
INSERT INTO Tree (N, P) VALUES (212, 210);
INSERT INTO Tree (N, P) VALUES (213, 211);
INSERT INTO Tree (N, P) VALUES (214, 211);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (210, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (211, 210);
INSERT INTO [Tree] ([N], [P]) VALUES (212, 210);
INSERT INTO [Tree] ([N], [P]) VALUES (213, 211);
INSERT INTO [Tree] ([N], [P]) VALUES (214, 211);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (220, NULL);
INSERT INTO Tree (N, P) VALUES (221, 220);
INSERT INTO Tree (N, P) VALUES (222, 220);
INSERT INTO Tree (N, P) VALUES (223, 221);
INSERT INTO Tree (N, P) VALUES (224, 221);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (220, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (221, 220);
INSERT INTO [Tree] ([N], [P]) VALUES (222, 220);
INSERT INTO [Tree] ([N], [P]) VALUES (223, 221);
INSERT INTO [Tree] ([N], [P]) VALUES (224, 221);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (230, NULL);
INSERT INTO Tree (N, P) VALUES (231, 230);
INSERT INTO Tree (N, P) VALUES (232, 230);
INSERT INTO Tree (N, P) VALUES (233, 231);
INSERT INTO Tree (N, P) VALUES (234, 231);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (230, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (231, 230);
INSERT INTO [Tree] ([N], [P]) VALUES (232, 230);
INSERT INTO [Tree] ([N], [P]) VALUES (233, 231);
INSERT INTO [Tree] ([N], [P]) VALUES (234, 231);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (240, NULL);
INSERT INTO Tree (N, P) VALUES (241, 240);
INSERT INTO Tree (N, P) VALUES (242, 240);
INSERT INTO Tree (N, P) VALUES (243, 241);
INSERT INTO Tree (N, P) VALUES (244, 241);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (240, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (241, 240);
INSERT INTO [Tree] ([N], [P]) VALUES (242, 240);
INSERT INTO [Tree] ([N], [P]) VALUES (243, 241);
INSERT INTO [Tree] ([N], [P]) VALUES (244, 241);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tree (N, P) VALUES (250, NULL);
INSERT INTO Tree (N, P) VALUES (251, 250);
INSERT INTO Tree (N, P) VALUES (252, 250);
INSERT INTO Tree (N, P) VALUES (253, 251);
INSERT INTO Tree (N, P) VALUES (254, 251);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tree] ([N], [P]) VALUES (250, NULL);
INSERT INTO [Tree] ([N], [P]) VALUES (251, 250);
INSERT INTO [Tree] ([N], [P]) VALUES (252, 250);
INSERT INTO [Tree] ([N], [P]) VALUES (253, 251);
INSERT INTO [Tree] ([N], [P]) VALUES (254, 251);
```
