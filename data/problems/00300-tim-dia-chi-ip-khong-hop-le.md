---
title: "Tìm địa chỉ IP không hợp lệ"
slug: "tim-dia-chi-ip-khong-hop-le"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING MANIPULATION", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `logs`

| Column Name | Type |
| :--- | :--- |
| log_id | int |
| ip | varchar |
| status_code | int |

`log_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin nhật ký truy cập máy chủ bao gồm mã định danh `log_id`, địa chỉ IP của người dùng `ip`, và mã trạng thái HTTP phản hồi `status_code`.

Một địa chỉ IPv4 bao gồm 4 octet được ngăn cách nhau bởi 3 dấu chấm (`.`).  
Một địa chỉ IP bị coi là **không hợp lệ** (invalid) nếu thỏa mãn bất kỳ điều kiện nào sau đây:
1. **Không đúng 4 octet**: Có ít hơn hoặc nhiều hơn 4 octet (tức là số dấu chấm khác 3).
2. **Có số 0 ở đầu (leading zero)**: Bất kỳ octet nào có chữ số 0 ở đầu và độ dài lớn hơn 1 (ví dụ: `01.02.03.04` hoặc `192.168.001.1` là không hợp lệ; tuy nhiên một octet chỉ gồm đúng một chữ số `0` như `192.168.0.1` thì hoàn toàn hợp lệ).
3. **Giá trị vượt quá 255**: Bất kỳ octet nào chứa giá trị số lớn hơn `255` (ví dụ: `256.1.1.1` hoặc `192.168.1.300`).
4. **Ký tự không hợp lệ**: Chứa ký tự không phải chữ số bên trong octet.

Viết một giải pháp SQL để tìm tất cả các địa chỉ IP không hợp lệ và đếm số lần xuất hiện của từng địa chỉ IP đó (**invalid_count**).

Trả về bảng kết quả gồm các cột `ip` và `invalid_count` sắp xếp theo `invalid_count` **giảm dần**, sau đó theo `ip` **giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `logs`:

| log_id | ip | status_code |
| :--- | :--- | :--- |
| 1 | 192.168.1.1 | 200 |
| 2 | 256.1.2.3 | 404 |
| 3 | 256.1.2.3 | 500 |
| 4 | 192.168.001.1 | 200 |
| 5 | 192.168.1 | 400 |
| 6 | 192.168.1.001 | 200 |

#### Kết quả đầu ra (Output):

| ip | invalid_count |
| :--- | :--- |
| 256.1.2.3 | 2 |
| 192.168.1 | 1 |
| 192.168.1.001 | 1 |
| 192.168.001.1 | 1 |

#### Giải thích:
- `192.168.1.1`: Hợp lệ (4 octet, các giá trị đều <= 255, không có số 0 đứng đầu).
- `256.1.2.3`: Không hợp lệ vì octet đầu tiên là 256 (> 255). Xuất hiện 2 lần trong bảng $\rightarrow invalid\_count = 2$.
- `192.168.001.1`: Không hợp lệ vì octet thứ ba "001" có chữ số 0 đứng đầu. Xuất hiện 1 lần.
- `192.168.1`: Không hợp lệ vì chỉ có 3 octet (2 dấu chấm). Xuất hiện 1 lần.
- `192.168.1.001`: Không hợp lệ vì octet cuối cùng "001" có chữ số 0 đứng đầu. Xuất hiện 1 lần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH InvalidLogs AS (
    SELECT ip
    FROM logs
    WHERE
        LENGTH(ip) - LENGTH(REPLACE(ip, '.', '')) != 3
        OR ip REGEXP '(^|\\.)0[0-9]'
        OR ip REGEXP '(^|\\.)([0-9]{4,}|[3-9][0-9]{2}|2[6-9][0-9]|25[6-9])(\\..*|$)'
        OR ip REGEXP '[^0-9.]'
)
SELECT
    ip,
    COUNT(*) AS invalid_count
FROM InvalidLogs
GROUP BY ip
ORDER BY invalid_count DESC, ip DESC;
```

```sql:solution:mssql
WITH InvalidLogs AS (
    SELECT [ip]
    FROM [logs]
    WHERE
        LEN([ip]) - LEN(REPLACE([ip], '.', '')) <> 3
        OR [ip] LIKE '0[0-9]%'
        OR [ip] LIKE '%.0[0-9]%'
        OR REPLACE([ip], '.', '') LIKE '%[^0-9]%'
        OR TRY_CAST(PARSENAME([ip], 4) AS INT) > 255
        OR TRY_CAST(PARSENAME([ip], 3) AS INT) > 255
        OR TRY_CAST(PARSENAME([ip], 2) AS INT) > 255
        OR TRY_CAST(PARSENAME([ip], 1) AS INT) > 255
        OR TRY_CAST(PARSENAME([ip], 4) AS INT) IS NULL
        OR TRY_CAST(PARSENAME([ip], 3) AS INT) IS NULL
        OR TRY_CAST(PARSENAME([ip], 2) AS INT) IS NULL
        OR TRY_CAST(PARSENAME([ip], 1) AS INT) IS NULL
)
SELECT
    [ip],
    COUNT(*) AS invalid_count
FROM InvalidLogs
GROUP BY [ip]
ORDER BY invalid_count DESC, [ip] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS logs (
    log_id INT,
    ip VARCHAR(255),
    status_code INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'logs')
CREATE TABLE [logs] (
    [log_id] INT,
    [ip] VARCHAR(255),
    [status_code] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192.168.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '256.1.2.3', 404);
INSERT INTO logs (log_id, ip, status_code) VALUES (3, '256.1.2.3', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (4, '192.168.001.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (5, '192.168.1', 400);
INSERT INTO logs (log_id, ip, status_code) VALUES (6, '192.168.1.001', 200);
```

```testcase:001-sample:sample:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192.168.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '256.1.2.3', 404);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (3, '256.1.2.3', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (4, '192.168.001.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (5, '192.168.1', 400);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (6, '192.168.1.001', 200);
```

```testcase:002-sample:sample:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (10, '999.999.999.999', 500);
```

```testcase:002-sample:sample:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (10, '999.999.999.999', 500);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '10.0.0.1', 200);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '10.0.0.1', 200);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '0.0.0.0', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '127.0.0.1', 200);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '0.0.0.0', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '127.0.0.1', 200);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '1.2.3.4.5', 200);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '1.2.3.4.5', 200);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '10.1', 200);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '10.1', 200);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '01.2.3.4', 200);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '01.2.3.4', 200);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '1.02.3.4', 200);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '1.02.3.4', 200);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '255.255.255.255', 200);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '255.255.255.255', 200);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192.168.1.300', 404);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192.168.1.300', 404);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (999999, '280.0.0.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (888888, '10.0.0.1', 200);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (999999, '280.0.0.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (888888, '10.0.0.1', 200);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '400.1.1.1', 200);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '400.1.1.1', 200);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192.168.-1.1', 400);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192.168.-1.1', 400);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '1000.1.1.1', 200);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '1000.1.1.1', 200);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192.168.00.1', 200);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192.168.00.1', 200);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192.168.abc.1', 200);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192.168.abc.1', 200);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192..1.1', 200);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192..1.1', 200);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '999.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '999.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (3, '999.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (4, '888.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (5, '888.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (6, '777.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (7, '10.0.0.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (8, '10.0.0.2', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (9, '10.0.0.3', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (10, '10.0.0.4', 200);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '999.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '999.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (3, '999.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (4, '888.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (5, '888.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (6, '777.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (7, '10.0.0.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (8, '10.0.0.2', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (9, '10.0.0.3', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (10, '10.0.0.4', 200);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '192.168.1.1.', 200);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '192.168.1.1.', 200);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '.192.168.1.1', 200);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '.192.168.1.1', 200);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '1.1.1.256', 200);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '1.1.1.256', 200);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '900.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '900.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (3, '900.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (4, '900.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (5, '800.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (6, '800.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (7, '800.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (8, '700.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (9, '700.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (10, '600.1.1.1', 200);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '900.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '900.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (3, '900.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (4, '900.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (5, '800.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (6, '800.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (7, '800.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (8, '700.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (9, '700.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (10, '600.1.1.1', 200);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '251.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '252.2.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (3, '253.3.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (4, '254.4.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (5, '255.5.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (6, '256.6.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (7, '257.7.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (8, '258.8.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (9, '259.9.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (10, '260.10.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (11, '261.11.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (12, '262.12.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (13, '263.13.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (14, '264.14.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (15, '265.15.1.1', 200);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '251.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '252.2.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (3, '253.3.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (4, '254.4.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (5, '255.5.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (6, '256.6.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (7, '257.7.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (8, '258.8.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (9, '259.9.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (10, '260.10.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (11, '261.11.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (12, '262.12.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (13, '263.13.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (14, '264.14.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (15, '265.15.1.1', 200);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO logs (log_id, ip, status_code) VALUES (1, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (2, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (3, '03.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (4, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (5, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (6, '06.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (7, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (8, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (9, '09.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (10, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (11, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (12, '012.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (13, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (14, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (15, '015.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (16, '300.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (17, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (18, '018.1.1.1', 200);
INSERT INTO logs (log_id, ip, status_code) VALUES (19, '10.1.1.1', 500);
INSERT INTO logs (log_id, ip, status_code) VALUES (20, '300.1.1.1', 200);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (1, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (2, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (3, '03.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (4, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (5, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (6, '06.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (7, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (8, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (9, '09.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (10, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (11, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (12, '012.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (13, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (14, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (15, '015.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (16, '300.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (17, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (18, '018.1.1.1', 200);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (19, '10.1.1.1', 500);
INSERT INTO [logs] ([log_id], [ip], [status_code]) VALUES (20, '300.1.1.1', 200);
```
