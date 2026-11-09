---
title: "Đếm số lần xuất hiện của từ trong văn bản"
slug: "dem-so-lan-xuat-hien-cua-tu-trong-van-ban"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "STRING FUNCTION", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Files`

| Column Name | Type |
| :--- | :--- |
| file_name | varchar |
| content | text |

`file_name` là cột có giá trị duy nhất của bảng này.  
Mỗi dòng chứa tên tệp (`file_name`) và nội dung của tệp đó (`content`).

Viết một giải pháp SQL để đếm số lượng tệp có chứa ít nhất một lần xuất hiện của các từ **'bull'** và **'bear'** dưới dạng một **từ đứng độc lập** (standalone word).

Quy tắc:
- Không tính các trường hợp từ xuất hiện mà không có khoảng trắng ở cả hai phía (ví dụ: 'bullet', 'bears', 'bull.' hay từ 'bear' đứng ở đầu hoặc cuối câu mà không có dấu cách bao quanh sẽ **không** được tính).
- Nói cách khác, chỉ tính các tệp có chứa chuỗi con `' bull '` hoặc `' bear '` (có dấu cách trước và sau từ).

Trả về kết quả gồm từ (`word`) và số tệp tương ứng (`count`) theo thứ tự bất kỳ.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Files`:

| file_name | content |
| :--- | :--- |
| draft1.txt | The stock exchange predicts a bull market which would make many investors happy. |
| draft2.txt | The stock exchange predicts a bull market which would make many investors happy, but analysts warn of possibility of too much optimism and that in fact we are awaiting a bear market. |
| draft3.txt | The stock exchange predicts a bull market which would make many investors happy, but analysts warn of possibility of too much optimism and that in fact we are awaiting a bear market. As always predicting the future market is an uncertain game and all investors should follow their instincts and best practices. |

#### Kết quả đầu ra (Output):

| word | count |
| :--- | :--- |
| bull | 3 |
| bear | 2 |

#### Giải thích:

- Từ `' bull '` xuất hiện trong cả 3 tệp ("draft1.txt", "draft2.txt", "draft3.txt") -> tổng số tệp là 3.
- Từ `' bear '` xuất hiện trong "draft2.txt" và "draft3.txt" -> tổng số tệp là 2.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT 'bull' AS word, COUNT(*) AS count
FROM Files
WHERE content LIKE '% bull %'
UNION
SELECT 'bear' AS word, COUNT(*) AS count
FROM Files
WHERE content LIKE '% bear %';
```

```sql:solution:mssql
SELECT 'bull' AS word, COUNT(*) AS count
FROM [Files]
WHERE [content] LIKE '% bull %'
UNION
SELECT 'bear' AS word, COUNT(*) AS count
FROM [Files]
WHERE [content] LIKE '% bear %';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Files (
    file_name VARCHAR(100),
    content TEXT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Files')
CREATE TABLE [Files] (
    [file_name] VARCHAR(100),
    [content] VARCHAR(MAX)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Files (file_name, content) VALUES ('draft1.txt', 'The stock exchange predicts a bull market which would make many investors happy.');
INSERT INTO Files (file_name, content) VALUES ('draft2.txt', 'The stock exchange predicts a bull market which would make many investors happy, but analysts warn of possibility of too much optimism and that in fact we are awaiting a bear market.');
INSERT INTO Files (file_name, content) VALUES ('draft3.txt', 'The stock exchange predicts a bull market which would make many investors happy, but analysts warn of possibility of too much optimism and that in fact we are awaiting a bear market. As always predicting the future market is an uncertain game and all investors should follow their instincts and best practices.');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('draft1.txt', 'The stock exchange predicts a bull market which would make many investors happy.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('draft2.txt', 'The stock exchange predicts a bull market which would make many investors happy, but analysts warn of possibility of too much optimism and that in fact we are awaiting a bear market.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('draft3.txt', 'The stock exchange predicts a bull market which would make many investors happy, but analysts warn of possibility of too much optimism and that in fact we are awaiting a bear market. As always predicting the future market is an uncertain game and all investors should follow their instincts and best practices.');
```

```testcase:002-sample:sample:mysql
INSERT INTO Files (file_name, content) VALUES ('file1.txt', 'This is a bull market');
INSERT INTO Files (file_name, content) VALUES ('file2.txt', 'This is a bear market');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('file1.txt', 'This is a bull market');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file2.txt', 'This is a bear market');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('empty.txt', 'The quick brown fox jumps over the lazy dog.');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('empty.txt', 'The quick brown fox jumps over the lazy dog.');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('sub.txt', 'The bullet was fired and bears were seen in the forest.');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('sub.txt', 'The bullet was fired and bears were seen in the forest.');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('boundary.txt', 'bull is strong and so is bear');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('boundary.txt', 'bull is strong and so is bear');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('punct.txt', 'We saw a bull. We saw a bear, too.');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('punct.txt', 'We saw a bull. We saw a bear, too.');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('one_bull.txt', 'I see a bull running fast.');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('one_bull.txt', 'I see a bull running fast.');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('one_bear.txt', 'I see a bear climbing tree.');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('one_bear.txt', 'I see a bear climbing tree.');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('multi_bull.txt', 'A bull and another bull walked together.');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('multi_bull.txt', 'A bull and another bull walked together.');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('both.txt', 'Both a bull and a bear lived here.');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('both.txt', 'Both a bull and a bear lived here.');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('upper.txt', 'There is a BULL and a BEAR in the market.');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('upper.txt', 'There is a BULL and a BEAR in the market.');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('b1.txt', 'The bull is big.');
INSERT INTO Files (file_name, content) VALUES ('b2.txt', 'Another bull here.');
INSERT INTO Files (file_name, content) VALUES ('b3.txt', 'A third bull seen.');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('b1.txt', 'The bull is big.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('b2.txt', 'Another bull here.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('b3.txt', 'A third bull seen.');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('br1.txt', 'The bear sleeps.');
INSERT INTO Files (file_name, content) VALUES ('br2.txt', 'A wild bear appears.');
INSERT INTO Files (file_name, content) VALUES ('br3.txt', 'Big brown bear walks.');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('br1.txt', 'The bear sleeps.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('br2.txt', 'A wild bear appears.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('br3.txt', 'Big brown bear walks.');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('tab.txt', 'A bull is here and a bear is there.');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('tab.txt', 'A bull is here and a bear is there.');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('long.txt', 'Bulldozer, bullish, forbearance, bearing, unbearable are not counted.');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('long.txt', 'Bulldozer, bullish, forbearance, bearing, unbearable are not counted.');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('num.txt', 'In 2024 a bull was sold for 1000 dollars.');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('num.txt', 'In 2024 a bull was sold for 1000 dollars.');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('doc_1.txt', 'Doc 1 describes a bull and a bear market dynamics.');
INSERT INTO Files (file_name, content) VALUES ('doc_2.txt', 'Doc 2 describes a bull and a bear market dynamics.');
INSERT INTO Files (file_name, content) VALUES ('doc_3.txt', 'Doc 3 describes a bull and a bear market dynamics.');
INSERT INTO Files (file_name, content) VALUES ('doc_4.txt', 'Doc 4 describes a bull and a bear market dynamics.');
INSERT INTO Files (file_name, content) VALUES ('doc_5.txt', 'Doc 5 describes a bull and a bear market dynamics.');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('doc_1.txt', 'Doc 1 describes a bull and a bear market dynamics.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('doc_2.txt', 'Doc 2 describes a bull and a bear market dynamics.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('doc_3.txt', 'Doc 3 describes a bull and a bear market dynamics.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('doc_4.txt', 'Doc 4 describes a bull and a bear market dynamics.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('doc_5.txt', 'Doc 5 describes a bull and a bear market dynamics.');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('hyphen.txt', 'He is bull-headed and bear-like.');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('hyphen.txt', 'He is bull-headed and bear-like.');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('quotes.txt', 'The "bull" and "bear" words in quotes.');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('quotes.txt', 'The "bull" and "bear" words in quotes.');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('file_1.txt', 'This has a bull today.');
INSERT INTO Files (file_name, content) VALUES ('file_2.txt', 'This has a bear today.');
INSERT INTO Files (file_name, content) VALUES ('file_3.txt', 'This has a bull today.');
INSERT INTO Files (file_name, content) VALUES ('file_4.txt', 'This has a bear today.');
INSERT INTO Files (file_name, content) VALUES ('file_5.txt', 'This has a bull today.');
INSERT INTO Files (file_name, content) VALUES ('file_6.txt', 'This has a bear today.');
INSERT INTO Files (file_name, content) VALUES ('file_7.txt', 'This has a bull today.');
INSERT INTO Files (file_name, content) VALUES ('file_8.txt', 'This has a bear today.');
INSERT INTO Files (file_name, content) VALUES ('file_9.txt', 'This has a bull today.');
INSERT INTO Files (file_name, content) VALUES ('file_10.txt', 'This has a bear today.');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_1.txt', 'This has a bull today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_2.txt', 'This has a bear today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_3.txt', 'This has a bull today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_4.txt', 'This has a bear today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_5.txt', 'This has a bull today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_6.txt', 'This has a bear today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_7.txt', 'This has a bull today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_8.txt', 'This has a bear today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_9.txt', 'This has a bull today.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('file_10.txt', 'This has a bear today.');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('line.txt', 'Seeing a bull
and a bear
everywhere.');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('line.txt', 'Seeing a bull
and a bear
everywhere.');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('news_1.txt', 'Economy report number 1 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_2.txt', 'Economy report number 2 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_3.txt', 'Economy report number 3 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_4.txt', 'Economy report number 4 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_5.txt', 'Economy report number 5 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_6.txt', 'Economy report number 6 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_7.txt', 'Economy report number 7 with general commentary.');
INSERT INTO Files (file_name, content) VALUES ('news_8.txt', 'Economy report number 8 with general commentary.');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_1.txt', 'Economy report number 1 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_2.txt', 'Economy report number 2 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_3.txt', 'Economy report number 3 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_4.txt', 'Economy report number 4 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_5.txt', 'Economy report number 5 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_6.txt', 'Economy report number 6 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_7.txt', 'Economy report number 7 with general commentary.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('news_8.txt', 'Economy report number 8 with general commentary.');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('f1.txt', 'Has a bull inside.');
INSERT INTO Files (file_name, content) VALUES ('bear_1.txt', 'Doc 1 has a bear inside.');
INSERT INTO Files (file_name, content) VALUES ('bear_2.txt', 'Doc 2 has a bear inside.');
INSERT INTO Files (file_name, content) VALUES ('bear_3.txt', 'Doc 3 has a bear inside.');
INSERT INTO Files (file_name, content) VALUES ('bear_4.txt', 'Doc 4 has a bear inside.');
INSERT INTO Files (file_name, content) VALUES ('bear_5.txt', 'Doc 5 has a bear inside.');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('f1.txt', 'Has a bull inside.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('bear_1.txt', 'Doc 1 has a bear inside.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('bear_2.txt', 'Doc 2 has a bear inside.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('bear_3.txt', 'Doc 3 has a bear inside.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('bear_4.txt', 'Doc 4 has a bear inside.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('bear_5.txt', 'Doc 5 has a bear inside.');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('spaces.txt', 'Lots of spaces   bull   and   bear   around.');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('spaces.txt', 'Lots of spaces   bull   and   bear   around.');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Files (file_name, content) VALUES ('item_1.txt', 'Entry 1 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_2.txt', 'Entry 2 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_3.txt', 'Entry 3 containing a bull nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_4.txt', 'Entry 4 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_5.txt', 'Entry 5 containing a bear ');
INSERT INTO Files (file_name, content) VALUES ('item_6.txt', 'Entry 6 containing a bull nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_7.txt', 'Entry 7 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_8.txt', 'Entry 8 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_9.txt', 'Entry 9 containing a bull nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_10.txt', 'Entry 10 containing a bear ');
INSERT INTO Files (file_name, content) VALUES ('item_11.txt', 'Entry 11 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_12.txt', 'Entry 12 containing a bull nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_13.txt', 'Entry 13 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_14.txt', 'Entry 14 containing nothing relevant.');
INSERT INTO Files (file_name, content) VALUES ('item_15.txt', 'Entry 15 containing a bull a bear ');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_1.txt', 'Entry 1 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_2.txt', 'Entry 2 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_3.txt', 'Entry 3 containing a bull nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_4.txt', 'Entry 4 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_5.txt', 'Entry 5 containing a bear ');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_6.txt', 'Entry 6 containing a bull nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_7.txt', 'Entry 7 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_8.txt', 'Entry 8 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_9.txt', 'Entry 9 containing a bull nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_10.txt', 'Entry 10 containing a bear ');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_11.txt', 'Entry 11 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_12.txt', 'Entry 12 containing a bull nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_13.txt', 'Entry 13 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_14.txt', 'Entry 14 containing nothing relevant.');
INSERT INTO [Files] ([file_name], [content]) VALUES ('item_15.txt', 'Entry 15 containing a bull a bear ');
```
