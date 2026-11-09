---
title: "Phim thân thiện gia đình được phát tháng trước"
slug: "phim-than-thien-gia-dinh-duoc-phat-thang-truoc"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "DATE TIME", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `TVProgram`

| Column Name | Type |
| :--- | :--- |
| program_date | date |
| content_id | varchar |
| channel | varchar |

Tổ hợp `(program_date, content_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các chương trình phát trên truyền hình.  
`content_id` là mã định danh của nội dung được chiếu trên một kênh `channel` vào ngày `program_date`.

Bảng: `Content`

| Column Name | Type |
| :--- | :--- |
| content_id | varchar |
| title | varchar |
| Kids_content | enum |
| content_type | varchar |

`content_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`Kids_content` là kiểu ENUM có các giá trị ('Y', 'N'), trong đó:
- `'Y'`: Nội dung phù hợp cho trẻ em / thân thiện với gia đình.
- `'N'`: Nội dung không dành cho trẻ em.

`content_type` là thể loại của nội dung (ví dụ: 'Movies', 'Series', v.v.).

Viết giải pháp SQL để báo cáo tiêu đề (`title`) phân biệt của các bộ phim thân thiện với trẻ em (`Kids_content = 'Y'`) thuộc thể loại phim điện ảnh (`content_type = 'Movies'`) được phát sóng trong **tháng 6 năm 2020**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `TVProgram`:

| program_date | content_id | channel |
| :--- | :--- | :--- |
| 2020-06-10 08:00 | 1 | LC-Channel |
| 2020-05-11 12:00 | 2 | LC-Channel |
| 2020-06-12 12:00 | 3 | LC-Channel |
| 2020-05-13 14:00 | 4 | Disney Ch |
| 2020-06-18 14:00 | 4 | Disney Ch |
| 2020-07-15 16:00 | 5 | Disney Ch |

Bảng `Content`:

| content_id | title | Kids_content | content_type |
| :--- | :--- | :--- | :--- |
| 1 | Leetcode Movie | Y | Movies |
| 2 | Alg. for Kids | Y | Series |
| 3 | Database BF | N | Movies |
| 4 | Aladdin | Y | Movies |
| 5 | Cinderella | Y | Movies |

#### Kết quả đầu ra (Output):

| title |
| :--- |
| Leetcode Movie |
| Aladdin |

#### Giải thích:

- 'Leetcode Movie': Chiếu ngày 2020-06-10 (tháng 6/2020), Kids_content = 'Y', thể loại 'Movies' -> Thỏa mãn!
- 'Alg. for Kids': Chiếu tháng 5/2020 và là 'Series' -> Không thỏa mãn.
- 'Database BF': Kids_content = 'N' -> Không thỏa mãn.
- 'Aladdin': Chiếu ngày 2020-06-18 (tháng 6/2020), Kids_content = 'Y', thể loại 'Movies' -> Thỏa mãn!
- 'Cinderella': Chiếu tháng 7/2020 -> Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT c.title
FROM TVProgram t
JOIN Content c ON t.content_id = c.content_id
WHERE t.program_date >= '2020-06-01' AND t.program_date <= '2020-06-30'
  AND c.Kids_content = 'Y'
  AND c.content_type = 'Movies';
```

```sql:solution:mssql
SELECT DISTINCT c.[title]
FROM [TVProgram] t
JOIN [Content] c ON t.[content_id] = c.[content_id]
WHERE t.[program_date] >= '2020-06-01' AND t.[program_date] <= '2020-06-30'
  AND c.[Kids_content] = 'Y'
  AND c.[content_type] = 'Movies';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS TVProgram (
    program_date DATE,
    content_id VARCHAR(30),
    channel VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Content (
    content_id VARCHAR(30),
    title VARCHAR(30),
    Kids_content ENUM('Y', 'N'),
    content_type VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'TVProgram')
CREATE TABLE [TVProgram] (
    [program_date] DATE,
    [content_id] VARCHAR(30),
    [channel] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Content')
CREATE TABLE [Content] (
    [content_id] VARCHAR(30),
    [title] VARCHAR(30),
    [Kids_content] VARCHAR(1),
    [content_type] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10 08:00', '1', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-11 12:00', '2', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-12 12:00', '3', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-13 14:00', '4', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-18 14:00', '4', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-15 16:00', '5', 'Disney Ch');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Leetcode Movie', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Alg. for Kids', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Database Sols', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Aladdin', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Cinderella', 'Y', 'Movies');
```

```testcase:001-sample:sample:mssql
INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10 08:00', 1, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-11 12:00', 2, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-12 12:00', 3, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-13 14:00', 4, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-18 14:00', 4, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-15 16:00', 5, 'Disney Ch');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Leetcode Movie', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Alg. for Kids', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Database Sols', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Aladdin', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Cinderella', 'Y', 'Movies');
```

```testcase:002-sample:sample:mysql
INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10 08:00', '1', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10 08:00', '1', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-11 12:00', '2', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-11 12:00', '2', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-12 12:00', '3', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-12 12:00', '3', 'LC-Channel');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-13 14:00', '4', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-13 14:00', '4', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-18 14:00', '4', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-18 14:00', '4', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-15 16:00', '5', 'Disney Ch');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-15 16:00', '5', 'Disney Ch');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Leetcode Movie', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Leetcode Movie', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Alg. for Kids', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Alg. for Kids', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Database Sols', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Database Sols', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Aladdin', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Aladdin', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Cinderella', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Cinderella', 'Y', 'Movies');
```

```testcase:002-sample:sample:mssql
INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10 08:00', 1, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10 08:00', 1, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-11 12:00', 2, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-11 12:00', 2, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-12 12:00', 3, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-12 12:00', 3, 'LC-Channel');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-13 14:00', 4, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-13 14:00', 4, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-18 14:00', 4, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-18 14:00', 4, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-15 16:00', 5, 'Disney Ch');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-15 16:00', 5, 'Disney Ch');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Leetcode Movie', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Leetcode Movie', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Alg. for Kids', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Alg. for Kids', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Database Sols', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Database Sols', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Aladdin', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Aladdin', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Cinderella', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Cinderella', 'Y', 'Movies');
```

```testcase:003-sample:sample:mysql
INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10 08:00', '1', 'LC-Channel');
```

```testcase:003-sample:sample:mssql
INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10 08:00', 1, 'LC-Channel');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Finding Nemo', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-05', '1', 'Disney');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-15', '1', 'HBO');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Finding Nemo', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-05', 1, 'Disney');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-15', 1, 'HBO');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Toy Story', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-31', '1', 'Disney');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Toy Story', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-31', 1, 'Disney');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Shrek 1', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Shrek 2', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-01', '1', 'Disney');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-30', '2', 'Disney');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Shrek 1', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Shrek 2', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-01', 1, 'Disney');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-30', 2, 'Disney');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Horror Night', 'N', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10', '1', 'Cinemax');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Horror Night', 'N', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10', 1, 'Cinemax');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Peppa Pig', 'Y', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-12', '1', 'Cartoon');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Peppa Pig', 'Y', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-12', 1, 'Cartoon');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('7', 'Soul', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('8', 'Luca', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-26', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-15', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-18', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-16', '2', 'Ch_1');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('7', 'Soul', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('8', 'Luca', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-26', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-15', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-18', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-16', 2, 'Ch_1');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('7', 'Soul', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('8', 'Luca', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-12', '8', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-06', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-02', '7', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-04', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-02', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-28', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-16', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-28', '5', 'Ch_1');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('7', 'Soul', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('8', 'Luca', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-12', 8, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-06', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-02', 7, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-04', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-02', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-28', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-16', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-28', 5, 'Ch_1');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('7', 'Soul', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('8', 'Luca', 'Y', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-12', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-25', '8', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-06', '8', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-26', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-05', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-25', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-19', '5', 'Ch_1');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('7', 'Soul', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('8', 'Luca', 'Y', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-12', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-25', 8, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-06', 8, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-10', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-26', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-05', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-25', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-19', 5, 'Ch_1');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-02', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-27', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-15', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-04', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-20', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-14', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-13', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-14', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-04', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-08', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-17', '1', 'Ch_1');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-02', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-27', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-15', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-04', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-20', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-14', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-13', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-14', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-04', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-08', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-17', 1, 'Ch_1');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-03', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-01', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-12', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-10', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-20', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-15', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-06', '2', 'Ch_1');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-03', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-01', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-12', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-10', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-20', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-15', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-06', 2, 'Ch_1');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-10', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-04', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-02', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-08', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-26', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-10', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-07', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-01', '1', 'Ch_1');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-10', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-04', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-02', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-08', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-26', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-10', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-07', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-01', 1, 'Ch_1');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('7', 'Soul', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('8', 'Luca', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-08', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-11', '8', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-01', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-26', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-09', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-27', '7', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-12', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-16', '5', 'Ch_1');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('7', 'Soul', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('8', 'Luca', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-08', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-11', 8, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-01', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-26', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-09', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-27', 7, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-12', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-16', 5, 'Ch_1');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-22', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-09', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-06', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-14', '1', 'Ch_1');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-22', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-09', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-06', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-14', 1, 'Ch_1');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-24', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-23', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-01', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-23', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-14', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-10', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-05', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-05', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-22', '3', 'Ch_1');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-24', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-23', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-01', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-23', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-14', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-10', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-05', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-05', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-22', 3, 'Ch_1');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('7', 'Soul', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-12', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-20', '7', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-15', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-17', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-18', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-05', '6', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-14', '7', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-07', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-12', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-22', '2', 'Ch_1');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('7', 'Soul', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-12', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-20', 7, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-15', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-17', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-18', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-05', 6, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-14', 7, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-07', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-12', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-22', 2, 'Ch_1');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'N', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-28', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-12', '5', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-07', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-14', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-17', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-15', '2', 'Ch_1');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'N', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-28', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-12', 5, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-07', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-14', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-17', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-15', 2, 'Ch_1');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('7', 'Soul', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('8', 'Luca', 'Y', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-26', '8', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-04', '7', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-14', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-18', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-23', '1', 'Ch_1');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('7', 'Soul', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('8', 'Luca', 'Y', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-26', 8, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-04', 7, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-14', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-18', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-23', 1, 'Ch_1');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-08', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-09', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-15', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-08', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-26', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-16', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-10', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-10', '4', 'Ch_1');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'N', 'Movies');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-08', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-09', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-15', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-08', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-26', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-16', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-10', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-10', 4, 'Ch_1');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('5', 'Moana', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('6', 'Coco', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-28', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-09', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-05', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-10', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-26', '4', 'Ch_1');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('5', 'Moana', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('6', 'Coco', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-28', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-09', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-05', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-10', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-26', 4, 'Ch_1');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-02', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-06', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-10', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-19', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-16', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-01', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-03', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-09', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-17', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-07', '4', 'Ch_1');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-02', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-06', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-10', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-19', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-16', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-01', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-03', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-09', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-17', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-07', 4, 'Ch_1');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('1', 'Cars', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('2', 'Up', 'Y', 'Movies');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-08', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-26', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-20', '2', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-20', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-24', '3', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-23', '1', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-01', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-11', '4', 'Ch_1');

INSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-05-08', '3', 'Ch_1');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('1', 'Cars', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('2', 'Up', 'Y', 'Movies');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('3', 'Brave', 'Y', 'Series');

INSERT INTO [Content] ([content_id], [title], [Kids_content], [content_type]) VALUES ('4', 'Tangled', 'N', 'Series');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-08', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-07-26', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-20', 2, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-20', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-24', 3, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-23', 1, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-06-01', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-11', 4, 'Ch_1');

INSERT INTO [TVProgram] ([program_date], [content_id], [channel]) VALUES ('2020-05-08', 3, 'Ch_1');
```
