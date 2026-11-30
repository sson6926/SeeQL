---
title: "Số lượng bình luận cho mỗi bài viết"
slug: "so-luong-binh-luan-cho-moi-bai-viet"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Submissions`

| Column Name | Type |
| :--- | :--- |
| sub_id | int |
| parent_id | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng đại diện cho một bài viết (post) hoặc một bình luận (comment).  
`parent_id` có giá trị `null` nếu dòng đó là một bài viết gốc.  
`parent_id` của bình luận chính là `sub_id` của bài viết gốc hoặc bình luận mà nó trực thuộc.

Viết giải pháp SQL để tìm số lượng bình luận cho mỗi bài viết gốc (post).  
Bảng kết quả phải chứa `post_id` (chính là `sub_id` của bài viết gốc) và tổng số lượng bình luận phân biệt `number_of_comments` trực tiếp của bài viết đó.  
Nếu một bài viết không có bất kỳ bình luận nào, `number_of_comments` phải bằng 0.  
Lưu ý rằng nhiều người có thể gửi bình luận trùng lặp, bạn chỉ đếm các `sub_id` khác nhau.

Trả về bảng kết quả được sắp xếp theo `post_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Submissions`:

| sub_id | parent_id |
| :--- | :--- |
| 1 | Null |
| 2 | Null |
| 1 | Null |
| 12 | Null |
| 3 | 1 |
| 5 | 2 |
| 3 | 1 |
| 4 | 1 |
| 9 | 1 |
| 10 | 2 |
| 6 | 7 |

#### Kết quả đầu ra (Output):

| post_id | number_of_comments |
| :--- | :--- |
| 1 | 3 |
| 2 | 2 |
| 12 | 0 |

#### Giải thích:

- Bài viết có ID = 1 có các bình luận khác nhau với ID = 3, 4, 9 (bình luận 3 xuất hiện 2 lần nhưng chỉ tính 1 lần) -> 3 bình luận.
- Bài viết có ID = 2 có 2 bình luận là 5 và 10 -> 2 bình luận.
- Bài viết có ID = 12 không có bình luận nào -> 0 bình luận.
- Dòng `(6, 7)` có `parent_id = 7`, nhưng 7 không phải là một bài viết gốc nên không được đưa vào danh sách bài viết.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s1.sub_id AS post_id,
    COUNT(DISTINCT s2.sub_id) AS number_of_comments
FROM Submissions s1
LEFT JOIN Submissions s2 ON s1.sub_id = s2.parent_id
WHERE s1.parent_id IS NULL
GROUP BY s1.sub_id
ORDER BY post_id ASC;
```

```sql:solution:mssql
SELECT
    s1.[sub_id] AS post_id,
    COUNT(DISTINCT s2.[sub_id]) AS number_of_comments
FROM [Submissions] s1
LEFT JOIN [Submissions] s2 ON s1.[sub_id] = s2.[parent_id]
WHERE s1.[parent_id] IS NULL
GROUP BY s1.[sub_id]
ORDER BY post_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Submissions (
    sub_id INT,
    parent_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Submissions')
CREATE TABLE [Submissions] (
    [sub_id] INT,
    [parent_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('12', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('4', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('10', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', '7');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (12, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (4, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (10, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, 7);
```

```testcase:002-sample:sample:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('12', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('12', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('4', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('4', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('10', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('10', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', '7');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (12, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (12, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (4, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (4, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (10, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (10, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, 7);
```

```testcase:003-sample:sample:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('10', NULL);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (10, NULL);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', '1');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', '1');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', '99');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', '99');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, 99);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, 99);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('15', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('28', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '28');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (15, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (28, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 28);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('26', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('26', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '26');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '26');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (26, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (26, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 26);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 26);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('1', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('12', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('12', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('18', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('18', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('18', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '1');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '6');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '6');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '19');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (1, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (12, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (12, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (18, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (18, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (18, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 1);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 6);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 6);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 19);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '19');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 19);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('16', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '17');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (16, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 17);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '17');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 17);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('18', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '19');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (18, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 19);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('5', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('14', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('14', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('15', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('15', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('15', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('18', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '5');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '14');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '14');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '14');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '15');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('66', '18');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('67', '23');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('67', '23');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('68', '23');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('69', '23');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('69', '23');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (5, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (14, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (14, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (15, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (15, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (15, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (18, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 5);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 14);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 14);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 14);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 15);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (66, 18);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (67, 23);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (67, 23);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (68, 23);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (69, 23);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (69, 23);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('3', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('23', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('29', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '3');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '21');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '21');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '23');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '23');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '29');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (3, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (23, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (29, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 3);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 21);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 21);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 23);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 23);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 29);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('2', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('27', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('27', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('27', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '2');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '27');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (2, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (27, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (27, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (27, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 2);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 27);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('11', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('27', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('27', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('27', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('29', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('29', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('29', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '11');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '27');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('66', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('66', '29');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('67', '29');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (11, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (27, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (27, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (27, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (29, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (29, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (29, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 11);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 27);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (66, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (66, 29);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (67, 29);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('26', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '13');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (26, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 13);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('4', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('7', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('7', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('7', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('17', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('21', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('25', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('25', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('25', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '4');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '4');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '4');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '4');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '4');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '4');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '7');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '17');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('66', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('67', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('68', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('68', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('69', '25');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('69', '25');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (4, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (7, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (7, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (7, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (17, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (21, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (25, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (25, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (25, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 4);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 4);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 4);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 4);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 4);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 4);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 7);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 17);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (66, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (67, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (68, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (68, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (69, 25);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (69, 25);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('6', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('8', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('16', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('22', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '6');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '6');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '6');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '6');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '8');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '22');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (6, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (8, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (16, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (22, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 6);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 6);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 6);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 6);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 8);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 22);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('13', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('19', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '13');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '19');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '19');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (13, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (19, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 13);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 19);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 19);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('9', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('16', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('16', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('16', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('20', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('22', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('22', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('28', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('28', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('28', NULL);

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('50', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('51', '9');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('52', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('53', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('54', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('55', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('56', '16');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('57', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('58', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('59', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('60', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('61', '20');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('62', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('63', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('64', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('65', '22');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('66', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('66', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('67', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('67', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('68', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('68', '28');

INSERT INTO Submissions (sub_id, parent_id) VALUES ('69', '28');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (9, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (16, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (16, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (16, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (20, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (22, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (22, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (28, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (28, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (28, NULL);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (50, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (51, 9);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (52, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (53, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (54, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (55, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (56, 16);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (57, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (58, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (59, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (60, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (61, 20);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (62, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (63, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (64, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (65, 22);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (66, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (66, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (67, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (67, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (68, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (68, 28);

INSERT INTO [Submissions] ([sub_id], [parent_id]) VALUES (69, 28);
```
