---
title: "Đếm số lần xuất hiện của nghệ sĩ trên bảng xếp hạng Spotify"
slug: "dem-so-lan-xuat-hien-cua-nghe-si-tren-bang-xep-hang-spotify"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "ORDER BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Spotify`

| Column Name | Type |
| :--- | :--- |
| id | int |
| track_name | varchar |
| artist | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã bài hát (`id`), tên bài hát (`track_name`) và tên nghệ sĩ thể hiện (`artist`).

Viết giải pháp SQL để đếm số lần mỗi nghệ sĩ xuất hiện trên bảng xếp hạng Spotify.

Trả về bảng kết quả gồm tên nghệ sĩ (`artist`) và số lần xuất hiện (`occurrences`). Sắp xếp bảng kết quả theo `occurrences` **giảm dần**, trường hợp có cùng số lần xuất hiện thì sắp xếp theo `artist` **tăng dần** theo bảng chữ cái.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Spotify`:

| id | track_name | artist |
| :--- | :--- | :--- |
| 303651 | Heartless | The Weeknd |
| 685314 | Memories | Maroon 5 |
| 736808 | Bad Guy | Billie Eilish |
| 843975 | All I Want for Christmas Is You | Mariah Carey |
| 896443 | Lose You to Love Me | Selena Gomez |
| 547832 | Birds | Imagine Dragons |
| 47194  | Blinding Lights | The Weeknd |
| 769584 | Circles | Post Malone |
| 518460 | Look At Her Now | Selena Gomez |
| 650728 | God's Plan | Drake |

#### Kết quả đầu ra (Output):

| artist | occurrences |
| :--- | :--- |
| Selena Gomez | 2 |
| The Weeknd | 2 |
| Billie Eilish | 1 |
| Drake | 1 |
| Imagine Dragons | 1 |
| Mariah Carey | 1 |
| Maroon 5 | 1 |
| Post Malone | 1 |

#### Giải thích:

- `Selena Gomez` xuất hiện 2 lần ("Lose You to Love Me", "Look At Her Now").
- `The Weeknd` xuất hiện 2 lần ("Heartless", "Blinding Lights").
- Hai nghệ sĩ trên đều có 2 lần xuất hiện, do đó được sắp xếp tăng dần theo tên (`Selena Gomez` trước `The Weeknd`).
- Các nghệ sĩ còn lại đều xuất hiện 1 lần và được sắp xếp theo thứ tự bảng chữ cái.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    artist,
    COUNT(*) AS occurrences
FROM Spotify
GROUP BY artist
ORDER BY occurrences DESC, artist ASC;
```

```sql:solution:mssql
SELECT
    [artist],
    COUNT(*) AS occurrences
FROM [Spotify]
GROUP BY [artist]
ORDER BY occurrences DESC, [artist] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Spotify (
    id INT,
    track_name VARCHAR(100),
    artist VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Spotify')
CREATE TABLE [Spotify] (
    [id] INT,
    [track_name] VARCHAR(100),
    [artist] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (303651, 'Heartless', 'The Weeknd');
INSERT INTO Spotify (id, track_name, artist) VALUES (685314, 'Memories', 'Maroon 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (736808, 'Bad Guy', 'Billie Eilish');
INSERT INTO Spotify (id, track_name, artist) VALUES (843975, 'All I Want for Christmas Is You', 'Mariah Carey');
INSERT INTO Spotify (id, track_name, artist) VALUES (896443, 'Lose You to Love Me', 'Selena Gomez');
INSERT INTO Spotify (id, track_name, artist) VALUES (547832, 'Birds', 'Imagine Dragons');
INSERT INTO Spotify (id, track_name, artist) VALUES (47194, 'Blinding Lights', 'The Weeknd');
INSERT INTO Spotify (id, track_name, artist) VALUES (769584, 'Circles', 'Post Malone');
INSERT INTO Spotify (id, track_name, artist) VALUES (518460, 'Look At Her Now', 'Selena Gomez');
INSERT INTO Spotify (id, track_name, artist) VALUES (650728, 'God''s Plan', 'Drake');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (303651, 'Heartless', 'The Weeknd');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (685314, 'Memories', 'Maroon 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (736808, 'Bad Guy', 'Billie Eilish');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (843975, 'All I Want for Christmas Is You', 'Mariah Carey');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (896443, 'Lose You to Love Me', 'Selena Gomez');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (547832, 'Birds', 'Imagine Dragons');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (47194, 'Blinding Lights', 'The Weeknd');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (769584, 'Circles', 'Post Malone');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (518460, 'Look At Her Now', 'Selena Gomez');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (650728, 'God''s Plan', 'Drake');
```

```testcase:002-sample:sample:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Song A', 'Artist 1');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Song B', 'Artist 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Song C', 'Artist 1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Song A', 'Artist 1');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Song B', 'Artist 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Song C', 'Artist 1');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (100, 'Solo Track', 'Solo Artist');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (100, 'Solo Track', 'Solo Artist');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'T1', 'Eminem');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'T2', 'Eminem');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'T3', 'Eminem');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'T4', 'Eminem');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'T1', 'Eminem');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'T2', 'Eminem');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'T3', 'Eminem');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'T4', 'Eminem');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'T1', 'Charlie Puth');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'T2', 'Bruno Mars');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'T3', 'Adele');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'T4', 'Zayn');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'T1', 'Charlie Puth');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'T2', 'Bruno Mars');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'T3', 'Adele');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'T4', 'Zayn');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'A1', 'Zebra');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'A2', 'Zebra');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'B1', 'Apple');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'B2', 'Apple');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'C1', 'Banana');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'C2', 'Banana');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'A1', 'Zebra');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'A2', 'Zebra');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'B1', 'Apple');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'B2', 'Apple');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'C1', 'Banana');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'C2', 'Banana');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Hello', 'Adele');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Hello', 'Lionel Richie');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Hello', 'Martin Solveig');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Hello', 'Adele');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Hello', 'Lionel Richie');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Hello', 'Martin Solveig');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Don''t Stop', 'Queen');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Rock & Roll', 'Led Zeppelin');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Can''t Stop', 'Red Hot Chili Peppers');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Don''t Stop', 'Queen');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Rock & Roll', 'Led Zeppelin');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Can''t Stop', 'Red Hot Chili Peppers');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Lac Troi', 'Son Tung M-TP');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Chay Ngay Di', 'Son Tung M-TP');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Noi Nay Co Anh', 'Son Tung M-TP');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Lac Troi', 'Son Tung M-TP');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Chay Ngay Di', 'Son Tung M-TP');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Noi Nay Co Anh', 'Son Tung M-TP');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (100000001, 'Track 1', 'Taylor Swift');
INSERT INTO Spotify (id, track_name, artist) VALUES (100000002, 'Track 2', 'Taylor Swift');
INSERT INTO Spotify (id, track_name, artist) VALUES (999999999, 'Track 3', 'Ed Sheeran');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (100000001, 'Track 1', 'Taylor Swift');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (100000002, 'Track 2', 'Taylor Swift');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (999999999, 'Track 3', 'Ed Sheeran');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Song 1', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Song 2', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Song 3', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Song 4', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Song 5', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Song 6', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Song 7', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Song 8', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Song 9', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'Song 10', 'Winner Artist');
INSERT INTO Spotify (id, track_name, artist) VALUES (11, 'Track 11', 'Runner Up');
INSERT INTO Spotify (id, track_name, artist) VALUES (12, 'Track 12', 'Runner Up');
INSERT INTO Spotify (id, track_name, artist) VALUES (13, 'Track 13', 'Runner Up');
INSERT INTO Spotify (id, track_name, artist) VALUES (14, 'Track 14', 'Runner Up');
INSERT INTO Spotify (id, track_name, artist) VALUES (15, 'Track 15', 'Runner Up');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Song 1', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Song 2', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Song 3', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Song 4', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Song 5', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Song 6', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Song 7', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Song 8', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Song 9', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'Song 10', 'Winner Artist');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (11, 'Track 11', 'Runner Up');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (12, 'Track 12', 'Runner Up');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (13, 'Track 13', 'Runner Up');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (14, 'Track 14', 'Runner Up');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (15, 'Track 15', 'Runner Up');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (0, 'Hit 0', 'Artist A');
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Hit 1', 'Artist B');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Hit 2', 'Artist C');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Hit 3', 'Artist D');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Hit 4', 'Artist E');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Hit 5', 'Artist F');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Hit 6', 'Artist G');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Hit 7', 'Artist H');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Hit 8', 'Artist I');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Hit 9', 'Artist J');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (0, 'Hit 0', 'Artist A');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Hit 1', 'Artist B');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Hit 2', 'Artist C');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Hit 3', 'Artist D');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Hit 4', 'Artist E');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Hit 5', 'Artist F');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Hit 6', 'Artist G');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Hit 7', 'Artist H');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Hit 8', 'Artist I');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Hit 9', 'Artist J');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'P1', 'A');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'P2', 'A');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'P3', 'A');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'P4', 'A');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'P5', 'B');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'P6', 'B');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'P7', 'B');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'P8', 'C');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'P9', 'C');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'P10', 'D');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'P1', 'A');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'P2', 'A');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'P3', 'A');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'P4', 'A');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'P5', 'B');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'P6', 'B');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'P7', 'B');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'P8', 'C');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'P9', 'C');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'P10', 'D');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Track 1', 'Blink 182');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Track 2', 'Blink 182');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Track 3', 'Sum 41');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Track 4', 'Maroon 5');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Track 1', 'Blink 182');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Track 2', 'Blink 182');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Track 3', 'Sum 41');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Track 4', 'Maroon 5');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Song 1', 'X');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Song 2', 'Y');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Song 3', 'X');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Song 4', 'Z');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Song 1', 'X');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Song 2', 'Y');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Song 3', 'X');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Song 4', 'Z');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Album track 1', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Album track 2', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Album track 3', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Album track 4', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Album track 5', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Album track 6', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Album track 7', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Album track 8', 'Coldplay');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Other', 'Radiohead');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Album track 1', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Album track 2', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Album track 3', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Album track 4', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Album track 5', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Album track 6', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Album track 7', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Album track 8', 'Coldplay');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Other', 'Radiohead');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'T1', 'Zack');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'T2', 'Bob');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'T3', 'Alice');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'T4', 'Zack');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'T5', 'Bob');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'T6', 'Alice');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'T1', 'Zack');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'T2', 'Bob');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'T3', 'Alice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'T4', 'Zack');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'T5', 'Bob');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'T6', 'Alice');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Dua Lipa', 'Dua Lipa');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'New Rules', 'Dua Lipa');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Self Titled', 'Self Titled');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Dua Lipa', 'Dua Lipa');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'New Rules', 'Dua Lipa');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Self Titled', 'Self Titled');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Song 1', 'Singer 99');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Song 2', 'Singer 98');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Song 3', 'Singer 97');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Song 4', 'Singer 96');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Song 5', 'Singer 95');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Song 6', 'Singer 94');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Song 7', 'Singer 93');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Song 8', 'Singer 92');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Song 9', 'Singer 91');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'Song 10', 'Singer 90');
INSERT INTO Spotify (id, track_name, artist) VALUES (11, 'Song 11', 'Singer 89');
INSERT INTO Spotify (id, track_name, artist) VALUES (12, 'Song 12', 'Singer 88');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Song 1', 'Singer 99');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Song 2', 'Singer 98');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Song 3', 'Singer 97');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Song 4', 'Singer 96');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Song 5', 'Singer 95');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Song 6', 'Singer 94');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Song 7', 'Singer 93');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Song 8', 'Singer 92');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Song 9', 'Singer 91');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'Song 10', 'Singer 90');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (11, 'Song 11', 'Singer 89');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (12, 'Song 12', 'Singer 88');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Track 1', 'Band 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Track 2', 'Band 3');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Track 3', 'Band 4');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Track 4', 'Band 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Track 5', 'Band 1');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Track 6', 'Band 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Track 7', 'Band 3');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Track 8', 'Band 4');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Track 9', 'Band 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'Track 10', 'Band 1');
INSERT INTO Spotify (id, track_name, artist) VALUES (11, 'Track 11', 'Band 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (12, 'Track 12', 'Band 3');
INSERT INTO Spotify (id, track_name, artist) VALUES (13, 'Track 13', 'Band 4');
INSERT INTO Spotify (id, track_name, artist) VALUES (14, 'Track 14', 'Band 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (15, 'Track 15', 'Band 1');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Track 1', 'Band 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Track 2', 'Band 3');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Track 3', 'Band 4');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Track 4', 'Band 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Track 5', 'Band 1');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Track 6', 'Band 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Track 7', 'Band 3');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Track 8', 'Band 4');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Track 9', 'Band 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'Track 10', 'Band 1');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (11, 'Track 11', 'Band 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (12, 'Track 12', 'Band 3');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (13, 'Track 13', 'Band 4');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (14, 'Track 14', 'Band 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (15, 'Track 15', 'Band 1');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (50, 'Song 1', 'Drake');
INSERT INTO Spotify (id, track_name, artist) VALUES (40, 'Song 2', 'Drake');
INSERT INTO Spotify (id, track_name, artist) VALUES (30, 'Song 3', 'Kanye West');
INSERT INTO Spotify (id, track_name, artist) VALUES (20, 'Song 4', 'Travis Scott');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'Song 5', 'Drake');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (50, 'Song 1', 'Drake');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (40, 'Song 2', 'Drake');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (30, 'Song 3', 'Kanye West');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (20, 'Song 4', 'Travis Scott');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'Song 5', 'Drake');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Theme', 'The London Symphony Orchestra Featuring Special Guests');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Overture', 'The London Symphony Orchestra Featuring Special Guests');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Theme', 'The London Symphony Orchestra Featuring Special Guests');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Overture', 'The London Symphony Orchestra Featuring Special Guests');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Hit 1', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Hit 2', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Hit 3', 'Blackpink');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Hit 4', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Hit 5', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Hit 6', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Hit 7', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Hit 8', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Hit 9', 'Blackpink');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'Hit 10', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (11, 'Hit 11', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (12, 'Hit 12', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (13, 'Hit 13', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (14, 'Hit 14', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (15, 'Hit 15', 'Blackpink');
INSERT INTO Spotify (id, track_name, artist) VALUES (16, 'Hit 16', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (17, 'Hit 17', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (18, 'Hit 18', 'BTS');
INSERT INTO Spotify (id, track_name, artist) VALUES (19, 'Hit 19', 'Twice');
INSERT INTO Spotify (id, track_name, artist) VALUES (20, 'Hit 20', 'BTS');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Hit 1', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Hit 2', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Hit 3', 'Blackpink');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Hit 4', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Hit 5', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Hit 6', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Hit 7', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Hit 8', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Hit 9', 'Blackpink');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'Hit 10', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (11, 'Hit 11', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (12, 'Hit 12', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (13, 'Hit 13', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (14, 'Hit 14', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (15, 'Hit 15', 'Blackpink');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (16, 'Hit 16', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (17, 'Hit 17', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (18, 'Hit 18', 'BTS');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (19, 'Hit 19', 'Twice');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (20, 'Hit 20', 'BTS');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'T1', 'David Bowie');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'T2', 'David Bowie');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'T3', 'David Gilmour');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'T4', 'David Guetta');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'T1', 'David Bowie');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'T2', 'David Bowie');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'T3', 'David Gilmour');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'T4', 'David Guetta');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Spotify (id, track_name, artist) VALUES (1, 'Track 1', 'Artist 8');
INSERT INTO Spotify (id, track_name, artist) VALUES (2, 'Track 2', 'Artist 7');
INSERT INTO Spotify (id, track_name, artist) VALUES (3, 'Track 3', 'Artist 6');
INSERT INTO Spotify (id, track_name, artist) VALUES (4, 'Track 4', 'Artist 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (5, 'Track 5', 'Artist 4');
INSERT INTO Spotify (id, track_name, artist) VALUES (6, 'Track 6', 'Artist 3');
INSERT INTO Spotify (id, track_name, artist) VALUES (7, 'Track 7', 'Artist 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (8, 'Track 8', 'Artist 1');
INSERT INTO Spotify (id, track_name, artist) VALUES (9, 'Track 9', 'Artist 8');
INSERT INTO Spotify (id, track_name, artist) VALUES (10, 'Track 10', 'Artist 7');
INSERT INTO Spotify (id, track_name, artist) VALUES (11, 'Track 11', 'Artist 6');
INSERT INTO Spotify (id, track_name, artist) VALUES (12, 'Track 12', 'Artist 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (13, 'Track 13', 'Artist 4');
INSERT INTO Spotify (id, track_name, artist) VALUES (14, 'Track 14', 'Artist 3');
INSERT INTO Spotify (id, track_name, artist) VALUES (15, 'Track 15', 'Artist 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (16, 'Track 16', 'Artist 1');
INSERT INTO Spotify (id, track_name, artist) VALUES (17, 'Track 17', 'Artist 8');
INSERT INTO Spotify (id, track_name, artist) VALUES (18, 'Track 18', 'Artist 7');
INSERT INTO Spotify (id, track_name, artist) VALUES (19, 'Track 19', 'Artist 6');
INSERT INTO Spotify (id, track_name, artist) VALUES (20, 'Track 20', 'Artist 5');
INSERT INTO Spotify (id, track_name, artist) VALUES (21, 'Track 21', 'Artist 4');
INSERT INTO Spotify (id, track_name, artist) VALUES (22, 'Track 22', 'Artist 3');
INSERT INTO Spotify (id, track_name, artist) VALUES (23, 'Track 23', 'Artist 2');
INSERT INTO Spotify (id, track_name, artist) VALUES (24, 'Track 24', 'Artist 1');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (1, 'Track 1', 'Artist 8');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (2, 'Track 2', 'Artist 7');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (3, 'Track 3', 'Artist 6');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (4, 'Track 4', 'Artist 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (5, 'Track 5', 'Artist 4');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (6, 'Track 6', 'Artist 3');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (7, 'Track 7', 'Artist 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (8, 'Track 8', 'Artist 1');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (9, 'Track 9', 'Artist 8');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (10, 'Track 10', 'Artist 7');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (11, 'Track 11', 'Artist 6');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (12, 'Track 12', 'Artist 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (13, 'Track 13', 'Artist 4');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (14, 'Track 14', 'Artist 3');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (15, 'Track 15', 'Artist 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (16, 'Track 16', 'Artist 1');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (17, 'Track 17', 'Artist 8');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (18, 'Track 18', 'Artist 7');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (19, 'Track 19', 'Artist 6');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (20, 'Track 20', 'Artist 5');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (21, 'Track 21', 'Artist 4');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (22, 'Track 22', 'Artist 3');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (23, 'Track 23', 'Artist 2');
INSERT INTO [Spotify] ([id], [track_name], [artist]) VALUES (24, 'Track 24', 'Artist 1');
```
