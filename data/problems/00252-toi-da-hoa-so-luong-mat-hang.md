---
title: "Tối đa hóa số lượng mặt hàng"
slug: "toi-da-hoa-so-luong-mat-hang"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION ALL", "AGGREGATION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Inventory`

| Column Name | Type |
| :--- | :--- |
| item_id | int |
| item_type | varchar |
| item_category | varchar |
| square_footage | decimal |

`item_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã mặt hàng `item_id`, loại mặt hàng `item_type` (`prime_eligible` hoặc `not_prime`), danh mục mặt hàng `item_category` và diện tích lưu trữ cần thiết `square_footage`.

Nhà kho có tổng diện tích lưu trữ là `500,000` feet vuông. Nhà kho muốn tối đa hóa số lượng mặt hàng lưu trữ theo chiến lược sau:
1. Lưu trữ tối đa số lượng mặt hàng thuộc loại ưu tiên (`prime_eligible`) theo các lô chứa tất cả các mặt hàng thuộc nhóm này.
2. Dùng toàn bộ diện tích còn lại để lưu trữ tối đa số lượng mặt hàng không ưu tiên (`not_prime`) theo các lô tương tự.

Lưu ý:
- Số lượng mặt hàng `item_count` phải là số nguyên.
- Nếu không thể lưu trữ được mặt hàng nào thuộc nhóm `not_prime`, hiển thị `0`.
- Bảng kết quả gồm loại mặt hàng `item_type` và số lượng `item_count`.

Trả về bảng kết quả được sắp xếp theo `item_count` **giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Inventory`:

| item_id | item_type | item_category | square_footage |
| :--- | :--- | :--- | :--- |
| 1374 | prime_eligible | Watches | 68.00 |
| 4245 | not_prime | Art | 26.40 |
| 5743 | prime_eligible | Software | 325.00 |
| 8543 | not_prime | Clothing | 64.50 |
| 2556 | not_prime | Shoes | 15.00 |
| 2452 | prime_eligible | Scientific | 85.00 |
| 3255 | not_prime | Furniture | 22.60 |
| 1672 | prime_eligible | Beauty | 8.50 |
| 4256 | prime_eligible | Furniture | 55.50 |
| 6325 | prime_eligible | Food | 13.20 |

#### Kết quả đầu ra (Output):

| item_type | item_count |
| :--- | :--- |
| prime_eligible | 5400 |
| not_prime | 8 |

#### Giải thích:

- Nhóm `prime_eligible` gồm 6 mặt hàng với tổng diện tích là `68 + 325 + 85 + 8.50 + 55.50 + 13.20 = 555.20`.
- Số lô prime tối đa có thể chứa: `FLOOR(500000 / 555.20) = 900` lô.
- Tổng số mặt hàng prime là: `900 * 6 = 5400` mặt hàng.
- Diện tích đã sử dụng cho prime: `900 * 555.20 = 499680` feet vuông.
- Diện tích còn lại: `500000 - 499680 = 320` feet vuông.
- Nhóm `not_prime` gồm 4 mặt hàng với tổng diện tích là `26.40 + 64.50 + 15.00 + 22.60 = 128.50`.
- Số lô not_prime có thể chứa: `FLOOR(320 / 128.50) = 2` lô.
- Tổng số mặt hàng not_prime là: `2 * 4 = 8` mặt hàng.
Bảng kết quả được sắp xếp theo `item_count` giảm dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Summary AS (
    SELECT
        item_type,
        COUNT(*) AS item_cnt,
        SUM(square_footage) AS total_sqft
    FROM Inventory
    GROUP BY item_type
),
PrimeData AS (
    SELECT
        COALESCE(MAX(item_cnt), 0) AS prime_cnt,
        COALESCE(MAX(total_sqft), 0) AS prime_sqft,
        CASE
            WHEN COALESCE(MAX(total_sqft), 0) > 0 THEN FLOOR(500000.0 / MAX(total_sqft))
            ELSE 0
        END AS prime_batches
    FROM Summary
    WHERE item_type = 'prime_eligible'
),
NonPrimeData AS (
    SELECT
        COALESCE(MAX(item_cnt), 0) AS non_prime_cnt,
        COALESCE(MAX(total_sqft), 0) AS non_prime_sqft
    FROM Summary
    WHERE item_type = 'not_prime'
)
SELECT
    'prime_eligible' AS item_type,
    CAST(p.prime_batches * p.prime_cnt AS SIGNED) AS item_count
FROM PrimeData p
UNION ALL
SELECT
    'not_prime' AS item_type,
    CAST(CASE
        WHEN np.non_prime_sqft > 0 THEN
            FLOOR((500000.0 - p.prime_batches * p.prime_sqft) / np.non_prime_sqft) * np.non_prime_cnt
        ELSE 0
    END AS SIGNED) AS item_count
FROM PrimeData p, NonPrimeData np
ORDER BY item_count DESC;
```

```sql:solution:mssql
WITH Summary AS (
    SELECT
        [item_type],
        COUNT(*) AS item_cnt,
        SUM([square_footage]) AS total_sqft
    FROM [Inventory]
    GROUP BY [item_type]
),
PrimeData AS (
    SELECT
        COALESCE(MAX(item_cnt), 0) AS prime_cnt,
        COALESCE(MAX(total_sqft), 0) AS prime_sqft,
        CASE
            WHEN COALESCE(MAX(total_sqft), 0) > 0 THEN FLOOR(500000.0 / MAX(total_sqft))
            ELSE 0
        END AS prime_batches
    FROM Summary
    WHERE [item_type] = 'prime_eligible'
),
NonPrimeData AS (
    SELECT
        COALESCE(MAX(item_cnt), 0) AS non_prime_cnt,
        COALESCE(MAX(total_sqft), 0) AS non_prime_sqft
    FROM Summary
    WHERE [item_type] = 'not_prime'
)
SELECT
    'prime_eligible' AS item_type,
    CAST(p.prime_batches * p.prime_cnt AS BIGINT) AS item_count
FROM PrimeData p
UNION ALL
SELECT
    'not_prime' AS item_type,
    CAST(CASE
        WHEN np.non_prime_sqft > 0 THEN
            FLOOR((500000.0 - p.prime_batches * p.prime_sqft) / np.non_prime_sqft) * np.non_prime_cnt
        ELSE 0
    END AS BIGINT) AS item_count
FROM PrimeData p, NonPrimeData np
ORDER BY item_count DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Inventory (
    item_id INT,
    item_type VARCHAR(50),
    item_category VARCHAR(50),
    square_footage DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Inventory')
CREATE TABLE [Inventory] (
    [item_id] INT,
    [item_type] VARCHAR(50),
    [item_category] VARCHAR(50),
    [square_footage] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1374, 'prime_eligible', 'Watches', 68.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4245, 'not_prime', 'Art', 26.40);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (5743, 'prime_eligible', 'Software', 325.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (8543, 'not_prime', 'Clothing', 64.50);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2556, 'not_prime', 'Shoes', 15.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2452, 'prime_eligible', 'Scientific', 85.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3255, 'not_prime', 'Furniture', 22.60);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1672, 'prime_eligible', 'Beauty', 8.50);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4256, 'prime_eligible', 'Furniture', 55.50);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (6325, 'prime_eligible', 'Food', 13.20);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1374, 'prime_eligible', 'Watches', 68.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4245, 'not_prime', 'Art', 26.40);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (5743, 'prime_eligible', 'Software', 325.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (8543, 'not_prime', 'Clothing', 64.50);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2556, 'not_prime', 'Shoes', 15.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2452, 'prime_eligible', 'Scientific', 85.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3255, 'not_prime', 'Furniture', 22.60);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1672, 'prime_eligible', 'Beauty', 8.50);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4256, 'prime_eligible', 'Furniture', 55.50);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (6325, 'prime_eligible', 'Food', 13.20);
```

```testcase:002-sample:sample:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'Electronics', 1000.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'not_prime', 'Books', 50.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'Electronics', 1000.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'not_prime', 'Books', 50.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'Heavy', 600000.00);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'Heavy', 600000.00);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'A', 250000.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'B', 250000.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'A', 250000.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'B', 250000.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 230.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 280.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 112.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 142.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 230.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 280.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 112.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 142.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 235.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 285.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 114.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 144.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 235.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 285.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 114.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 144.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 240.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 290.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 116.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 146.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 240.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 290.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 116.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 146.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 245.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 295.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 118.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 148.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 245.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 295.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 118.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 148.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 250.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 300.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 120.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 150.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 250.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 300.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 120.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 150.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 255.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 305.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 122.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 152.00);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 255.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 305.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 122.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 152.00);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 260.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 310.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 124.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 154.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 260.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 310.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 124.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 154.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 265.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 315.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 126.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 156.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 265.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 315.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 126.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 156.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 270.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 320.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 128.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 158.00);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 270.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 320.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 128.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 158.00);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 275.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 325.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 130.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 160.00);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 275.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 325.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 130.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 160.00);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 280.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 330.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 132.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 162.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 280.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 330.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 132.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 162.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 285.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 335.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 134.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 164.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 285.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 335.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 134.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 164.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 290.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 340.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 136.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 166.00);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 290.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 340.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 136.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 166.00);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 295.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 345.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 138.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 168.00);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 295.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 345.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 138.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 168.00);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 300.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 350.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 140.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 170.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 300.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 350.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 140.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 170.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 305.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 355.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 142.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 172.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 305.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 355.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 142.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 172.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 310.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 360.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 144.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 174.00);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 310.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 360.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 144.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 174.00);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 315.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 365.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 146.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 176.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 315.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 365.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 146.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 176.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 320.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 370.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 148.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 178.00);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 320.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 370.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 148.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 178.00);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (1, 'prime_eligible', 'ItemP1', 325.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (2, 'prime_eligible', 'ItemP2', 375.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (3, 'not_prime', 'ItemNP1', 150.00);
INSERT INTO Inventory (item_id, item_type, item_category, square_footage) VALUES (4, 'not_prime', 'ItemNP2', 180.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (1, 'prime_eligible', 'ItemP1', 325.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (2, 'prime_eligible', 'ItemP2', 375.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (3, 'not_prime', 'ItemNP1', 150.00);
INSERT INTO [Inventory] ([item_id], [item_type], [item_category], [square_footage]) VALUES (4, 'not_prime', 'ItemNP2', 180.00);
```
