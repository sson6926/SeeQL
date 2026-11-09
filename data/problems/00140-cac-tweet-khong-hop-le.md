---
title: "Các tweet không hợp lệ"
slug: "cac-tweet-khong-hop-le"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FILTERING", "STRING FUNCTION", "WHERE CLAUSE"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Tweets`

| Column Name | Type |
| :--- | :--- |
| tweet_id | int |
| content | varchar |

`tweet_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa tất cả các bài tweet trên một nền tảng mạng xã hội.

Viết giải pháp SQL để tìm ID của những bài tweet **không hợp lệ** (`invalid tweets`). Một bài tweet được coi là không hợp lệ nếu số lượng ký tự trong nội dung (`content`) của nó **lớn hơn 15**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tweets`:

| tweet_id | content |
| :--- | :--- |
| 1 | Vote for CODE |
| 2 | Let us make America great again! |

#### Kết quả đầu ra (Output):

| tweet_id |
| :--- |
| 2 |

#### Giải thích:

- Tweet 1 có độ dài nội dung là 14 ký tự (không lớn hơn 15) -> Hợp lệ.
- Tweet 2 có độ dài nội dung là 32 ký tự (lớn hơn 15) -> Không hợp lệ và được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT tweet_id
FROM Tweets
WHERE CHAR_LENGTH(content) > 15;
```

```sql:solution:mssql
SELECT [tweet_id]
FROM [Tweets]
WHERE LEN([content]) > 15;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tweets (
    tweet_id INT,
    content VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tweets')
CREATE TABLE [Tweets] (
    [tweet_id] INT,
    [content] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Tweets (tweet_id, content) values ('1', 'Let us Code');

insert into Tweets (tweet_id, content) values ('2', 'More than fifteen chars are here!');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('1', 'Let us Code');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('2', 'More than fifteen chars are here!');
```

```testcase:002-sample:sample:mysql
insert into Tweets (tweet_id, content) values ('1', 'Let us Code');

insert into Tweets (tweet_id, content) values ('1', 'Let us Code');

insert into Tweets (tweet_id, content) values ('2', 'More than fifteen chars are here!');

insert into Tweets (tweet_id, content) values ('2', 'More than fifteen chars are here!');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('1', 'Let us Code');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('1', 'Let us Code');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('2', 'More than fifteen chars are here!');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('2', 'More than fifteen chars are here!');
```

```testcase:003-sample:sample:mysql
insert into Tweets (tweet_id, content) values ('1', 'Let us Code');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES ('1', 'Let us Code');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '123456789012345');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '123456789012345');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '1234567890123456');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '1234567890123456');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'short'), (2, 'very long tweet exceeding fifteen chars');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'short'), (2, 'very long tweet exceeding fifteen chars');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO Tweets (tweet_id, content) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet 2 xxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet 3 xxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet 4 xxxxxxxxxxxxxxxx');

INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (5, 'Tweet 5 xxxxxxxxxxxxxxxxxxxx');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet 1 xxxx');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet 1 xxxx');
```

