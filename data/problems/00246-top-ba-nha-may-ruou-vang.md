---
title: "Top ba nhà máy rượu vang"
slug: "top-ba-nha-may-ruou-vang"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Wineries`

| Column Name | Type |
| :--- | :--- |
| id | int |
| country | varchar |
| points | int |
| winery | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã định danh `id`, quốc gia `country`, điểm số đánh giá `points` và tên nhà máy rượu `winery`.

Viết một giải pháp SQL để tìm **top 3 nhà máy rượu vang** hàng đầu ở mỗi quốc gia dựa trên **tổng số điểm** tích lũy được.  
Quy tắc xếp hạng:
- Nhà máy nào có tổng điểm cao hơn sẽ xếp trên.
- Nếu hai nhà máy có tổng điểm bằng nhau, xếp theo thứ tự bảng chữ cái của tên nhà máy `winery` tăng dần.
- Kết quả định dạng hiển thị cho mỗi nhà máy gồm: `winery (total_points)`.
- Nếu một quốc gia không có nhà máy đứng thứ hai, hiển thị `'No second winery'`.
- Nếu một quốc gia không có nhà máy đứng thứ ba, hiển thị `'No third winery'`.

Trả về bảng kết quả gồm các cột `country`, `top_winery`, `second_winery`, `third_winery` được sắp xếp theo `country` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Wineries`:

| id | country | points | winery |
| :--- | :--- | :--- | :--- |
| 103 | Australia | 84 | WhisperingPines |
| 737 | Australia | 85 | GrapesGalore |
| 848 | Australia | 100 | HarmonyHill |
| 222 | Hungary | 60 | MoonlitCellars |
| 116 | USA | 47 | RoyalVines |
| 124 | USA | 45 | EagleNest |
| 648 | India | 69 | SunsetVines |
| 894 | USA | 39 | RoyalVines |
| 677 | USA | 9 | PacificCrest |

#### Kết quả đầu ra (Output):

| country | top_winery | second_winery | third_winery |
| :--- | :--- | :--- | :--- |
| Australia | HarmonyHill (100) | GrapesGalore (85) | WhisperingPines (84) |
| Hungary | MoonlitCellars (60) | No second winery | No third winery |
| India | SunsetVines (69) | No second winery | No third winery |
| USA | RoyalVines (86) | EagleNest (45) | PacificCrest (9) |

#### Giải thích:

- Ở `Australia`: HarmonyHill (100 điểm), GrapesGalore (85 điểm), WhisperingPines (84 điểm). Đủ 3 nhà máy.
- Ở `Hungary`: Chỉ có MoonlitCellars (60 điểm). Cột thứ hai và ba lần lượt là 'No second winery' và 'No third winery'.
- Ở `India`: Chỉ có SunsetVines (69 điểm). Tương tự Hungary.
- Ở `USA`: RoyalVines có tổng điểm `47 + 39 = 86`, EagleNest có 45 điểm, PacificCrest có 9 điểm.
Kết quả được sắp xếp theo `country` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH WineryPoints AS (
    SELECT
        country,
        winery,
        SUM(points) AS total_points
    FROM Wineries
    GROUP BY country, winery
),
RankedWineries AS (
    SELECT
        country,
        winery,
        total_points,
        ROW_NUMBER() OVER (
            PARTITION BY country
            ORDER BY total_points DESC, winery ASC
        ) AS rn
    FROM WineryPoints
)
SELECT
    country,
    MAX(CASE WHEN rn = 1 THEN CONCAT(winery, ' (', total_points, ')') END) AS top_winery,
    COALESCE(MAX(CASE WHEN rn = 2 THEN CONCAT(winery, ' (', total_points, ')') END), 'No second winery') AS second_winery,
    COALESCE(MAX(CASE WHEN rn = 3 THEN CONCAT(winery, ' (', total_points, ')') END), 'No third winery') AS third_winery
FROM RankedWineries
WHERE rn <= 3
GROUP BY country
ORDER BY country ASC;
```

```sql:solution:mssql
WITH WineryPoints AS (
    SELECT
        [country],
        [winery],
        SUM([points]) AS total_points
    FROM [Wineries]
    GROUP BY [country], [winery]
),
RankedWineries AS (
    SELECT
        [country],
        [winery],
        total_points,
        ROW_NUMBER() OVER (
            PARTITION BY [country]
            ORDER BY total_points DESC, [winery] ASC
        ) AS rn
    FROM WineryPoints
)
SELECT
    [country],
    MAX(CASE WHEN rn = 1 THEN CONCAT([winery], ' (', total_points, ')') END) AS top_winery,
    COALESCE(MAX(CASE WHEN rn = 2 THEN CONCAT([winery], ' (', total_points, ')') END), 'No second winery') AS second_winery,
    COALESCE(MAX(CASE WHEN rn = 3 THEN CONCAT([winery], ' (', total_points, ')') END), 'No third winery') AS third_winery
FROM RankedWineries
WHERE rn <= 3
GROUP BY [country]
ORDER BY [country] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Wineries (
    id INT,
    country VARCHAR(60),
    points INT,
    winery VARCHAR(60)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Wineries')
CREATE TABLE [Wineries] (
    [id] INT,
    [country] VARCHAR(60),
    [points] INT,
    [winery] VARCHAR(60)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (103, 'Australia', 84, 'WhisperingPines');
INSERT INTO Wineries (id, country, points, winery) VALUES (737, 'Australia', 85, 'GrapesGalore');
INSERT INTO Wineries (id, country, points, winery) VALUES (848, 'Australia', 100, 'HarmonyHill');
INSERT INTO Wineries (id, country, points, winery) VALUES (222, 'Hungary', 60, 'MoonlitCellars');
INSERT INTO Wineries (id, country, points, winery) VALUES (116, 'USA', 47, 'RoyalVines');
INSERT INTO Wineries (id, country, points, winery) VALUES (124, 'USA', 45, 'EagleNest');
INSERT INTO Wineries (id, country, points, winery) VALUES (648, 'India', 69, 'SunsetVines');
INSERT INTO Wineries (id, country, points, winery) VALUES (894, 'USA', 39, 'RoyalVines');
INSERT INTO Wineries (id, country, points, winery) VALUES (677, 'USA', 9, 'PacificCrest');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (103, 'Australia', 84, 'WhisperingPines');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (737, 'Australia', 85, 'GrapesGalore');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (848, 'Australia', 100, 'HarmonyHill');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (222, 'Hungary', 60, 'MoonlitCellars');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (116, 'USA', 47, 'RoyalVines');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (124, 'USA', 45, 'EagleNest');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (648, 'India', 69, 'SunsetVines');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (894, 'USA', 39, 'RoyalVines');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (677, 'USA', 9, 'PacificCrest');
```

```testcase:002-sample:sample:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'France', 95, 'ChateauA');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'France', 90, 'ChateauB');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Italy', 88, 'VinoC');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'France', 95, 'ChateauA');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'France', 90, 'ChateauB');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Italy', 88, 'VinoC');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Spain', 90, 'BodegaSolo');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Spain', 90, 'BodegaSolo');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Chile', 80, 'WineryB');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Chile', 80, 'WineryA');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Chile', 80, 'WineryB');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Chile', 80, 'WineryA');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country6', 76, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country6', 86, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country6', 96, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country6', 66, 'WineryDelta');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country6', 76, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country6', 86, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country6', 96, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country6', 66, 'WineryDelta');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country7', 77, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country7', 87, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country7', 97, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country7', 67, 'WineryDelta');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country7', 77, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country7', 87, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country7', 97, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country7', 67, 'WineryDelta');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country8', 78, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country8', 88, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country8', 98, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country8', 68, 'WineryDelta');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country8', 78, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country8', 88, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country8', 98, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country8', 68, 'WineryDelta');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country9', 79, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country9', 89, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country9', 99, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country9', 69, 'WineryDelta');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country9', 79, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country9', 89, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country9', 99, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country9', 69, 'WineryDelta');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country10', 80, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country10', 90, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country10', 100, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country10', 70, 'WineryDelta');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country10', 80, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country10', 90, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country10', 100, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country10', 70, 'WineryDelta');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country11', 81, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country11', 91, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country11', 101, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country11', 71, 'WineryDelta');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country11', 81, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country11', 91, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country11', 101, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country11', 71, 'WineryDelta');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country12', 82, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country12', 92, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country12', 102, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country12', 72, 'WineryDelta');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country12', 82, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country12', 92, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country12', 102, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country12', 72, 'WineryDelta');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country13', 83, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country13', 93, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country13', 103, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country13', 73, 'WineryDelta');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country13', 83, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country13', 93, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country13', 103, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country13', 73, 'WineryDelta');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country14', 84, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country14', 94, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country14', 104, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country14', 74, 'WineryDelta');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country14', 84, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country14', 94, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country14', 104, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country14', 74, 'WineryDelta');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country15', 85, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country15', 95, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country15', 105, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country15', 75, 'WineryDelta');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country15', 85, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country15', 95, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country15', 105, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country15', 75, 'WineryDelta');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country16', 86, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country16', 96, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country16', 106, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country16', 76, 'WineryDelta');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country16', 86, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country16', 96, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country16', 106, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country16', 76, 'WineryDelta');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country17', 87, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country17', 97, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country17', 107, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country17', 77, 'WineryDelta');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country17', 87, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country17', 97, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country17', 107, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country17', 77, 'WineryDelta');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country18', 88, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country18', 98, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country18', 108, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country18', 78, 'WineryDelta');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country18', 88, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country18', 98, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country18', 108, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country18', 78, 'WineryDelta');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country19', 89, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country19', 99, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country19', 109, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country19', 79, 'WineryDelta');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country19', 89, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country19', 99, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country19', 109, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country19', 79, 'WineryDelta');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country20', 90, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country20', 100, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country20', 110, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country20', 80, 'WineryDelta');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country20', 90, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country20', 100, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country20', 110, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country20', 80, 'WineryDelta');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country21', 91, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country21', 101, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country21', 111, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country21', 81, 'WineryDelta');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country21', 91, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country21', 101, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country21', 111, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country21', 81, 'WineryDelta');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country22', 92, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country22', 102, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country22', 112, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country22', 82, 'WineryDelta');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country22', 92, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country22', 102, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country22', 112, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country22', 82, 'WineryDelta');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country23', 93, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country23', 103, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country23', 113, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country23', 83, 'WineryDelta');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country23', 93, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country23', 103, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country23', 113, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country23', 83, 'WineryDelta');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country24', 94, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country24', 104, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country24', 114, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country24', 84, 'WineryDelta');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country24', 94, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country24', 104, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country24', 114, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country24', 84, 'WineryDelta');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Wineries (id, country, points, winery) VALUES (1, 'Country25', 95, 'WineryAlpha');
INSERT INTO Wineries (id, country, points, winery) VALUES (2, 'Country25', 105, 'WineryBeta');
INSERT INTO Wineries (id, country, points, winery) VALUES (3, 'Country25', 115, 'WineryGamma');
INSERT INTO Wineries (id, country, points, winery) VALUES (4, 'Country25', 85, 'WineryDelta');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (1, 'Country25', 95, 'WineryAlpha');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (2, 'Country25', 105, 'WineryBeta');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (3, 'Country25', 115, 'WineryGamma');
INSERT INTO [Wineries] ([id], [country], [points], [winery]) VALUES (4, 'Country25', 85, 'WineryDelta');
```
