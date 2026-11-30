---
title: "Nhận diện mẫu chuỗi DNA"
slug: "nhan-dien-mau-chuoi-dna"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING FUNCTION", "CONDITIONAL STATEMENT"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Samples`

| Column Name | Type |
| :--- | :--- |
| sample_id | int |
| dna_sequence | varchar |
| species | varchar |

`sample_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã mẫu thí nghiệm, chuỗi trình tự DNA và loài sinh vật tương ứng.

Viết một giải pháp SQL để phân tích từng chuỗi DNA trong bảng `Samples` và nhận diện sự hiện diện của các mẫu cấu trúc sau:
- `has_start`: Nhận giá trị `1` nếu chuỗi DNA bắt đầu bằng bộ ba mã mở đầu **`ATG`**, ngược lại nhận `0`.
- `has_stop`: Nhận giá trị `1` nếu chuỗi DNA kết thúc bằng một trong các bộ ba mã kết thúc **`TAA`**, **`TAG`**, hoặc **`TGA`**, ngược lại nhận `0`.
- `has_atat`: Nhận giá trị `1` nếu chuỗi DNA chứa mẫu **`ATAT`** ở bất kỳ vị trí nào, ngược lại nhận `0`.
- `has_g_or_c`: Nhận giá trị `1` nếu chuỗi DNA chứa ít nhất `3` bazơ `G` liên tiếp (**`GGG`**) HOẶC ít nhất `3` bazơ `C` liên tiếp (**`CCC`**), ngược lại nhận `0`.

Trả về bảng kết quả gồm các cột `sample_id`, `dna_sequence`, `species`, `has_start`, `has_stop`, `has_atat`, `has_g_or_c` được sắp xếp theo `sample_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Samples`:

| sample_id | dna_sequence | species |
| :--- | :--- | :--- |
| 1 | ATGCTAGCTAGCTAA | Human |
| 2 | GGGTCAATCATC | Human |
| 3 | ATATATCGTAGCTA | Human |
| 4 | ATGGGGTCATCATAA | Mouse |
| 5 | TCAGTCAGTCAG | Mouse |
| 6 | ATATCGCGCTAG | Zebrafish |
| 7 | CGTATGCGTCGTA | Zebrafish |

#### Kết quả đầu ra (Output):

| sample_id | dna_sequence | species | has_start | has_stop | has_atat | has_g_or_c |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | ATGCTAGCTAGCTAA | Human | 1 | 1 | 0 | 0 |
| 2 | GGGTCAATCATC | Human | 0 | 0 | 0 | 1 |
| 3 | ATATATCGTAGCTA | Human | 0 | 0 | 1 | 0 |
| 4 | ATGGGGTCATCATAA | Mouse | 1 | 1 | 0 | 1 |
| 5 | TCAGTCAGTCAG | Mouse | 0 | 0 | 0 | 0 |
| 6 | ATATCGCGCTAG | Zebrafish | 0 | 1 | 1 | 0 |
| 7 | CGTATGCGTCGTA | Zebrafish | 0 | 0 | 0 | 0 |

#### Giải thích:

- Mẫu 1 (`ATGCTAGCTAGCTAA`): Bắt đầu bằng `ATG` (`has_start = 1`), kết thúc bằng `TAA` (`has_stop = 1`), không chứa `ATAT` (`has_atat = 0`), không chứa `GGG`/`CCC` (`has_g_or_c = 0`).
- Mẫu 2 (`GGGTCAATCATC`): Chứa `GGG` (`has_g_or_c = 1`), các điều kiện khác không thỏa mãn.
- Mẫu 3 (`ATATATCGTAGCTA`): Chứa `ATAT` (`has_atat = 1`), các điều kiện khác không thỏa mãn.
- Mẫu 4 (`ATGGGGTCATCATAA`): Bắt đầu bằng `ATG` (`has_start = 1`), kết thúc bằng `TAA` (`has_stop = 1`), chứa `GGG` (`has_g_or_c = 1`).
- Mẫu 5 (`TCAGTCAGTCAG`): Không thỏa mãn bất kỳ mẫu nào (`0` cho tất cả).
- Mẫu 6 (`ATATCGCGCTAG`): Kết thúc bằng `TAG` (`has_stop = 1`), chứa `ATAT` (`has_atat = 1`).
- Mẫu 7 (`CGTATGCGTCGTA`): Không thỏa mãn bất kỳ mẫu nào.
- Bảng kết quả được sắp xếp theo `sample_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    sample_id,
    dna_sequence,
    species,
    IF(dna_sequence LIKE 'ATG%', 1, 0) AS has_start,
    IF(dna_sequence LIKE '%TAA' OR dna_sequence LIKE '%TAG' OR dna_sequence LIKE '%TGA', 1, 0) AS has_stop,
    IF(dna_sequence LIKE '%ATAT%', 1, 0) AS has_atat,
    IF(dna_sequence LIKE '%GGG%' OR dna_sequence LIKE '%CCC%', 1, 0) AS has_g_or_c
FROM Samples
ORDER BY sample_id ASC;
```

```sql:solution:mssql
SELECT
    [sample_id],
    [dna_sequence],
    [species],
    CASE WHEN [dna_sequence] LIKE 'ATG%' THEN 1 ELSE 0 END AS [has_start],
    CASE WHEN [dna_sequence] LIKE '%TAA' OR [dna_sequence] LIKE '%TAG' OR [dna_sequence] LIKE '%TGA' THEN 1 ELSE 0 END AS [has_stop],
    CASE WHEN [dna_sequence] LIKE '%ATAT%' THEN 1 ELSE 0 END AS [has_atat],
    CASE WHEN [dna_sequence] LIKE '%GGG%' OR [dna_sequence] LIKE '%CCC%' THEN 1 ELSE 0 END AS [has_g_or_c]
FROM [Samples]
ORDER BY [sample_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Samples (
    sample_id INT,
    dna_sequence VARCHAR(255),
    species VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Samples')
CREATE TABLE [Samples] (
    [sample_id] INT,
    [dna_sequence] VARCHAR(255),
    [species] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGCTAGCTAGCTAA', 'Human');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'GGGTCAATCATC', 'Human');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'ATATATCGTAGCTA', 'Human');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (4, 'ATGGGGTCATCATAA', 'Mouse');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (5, 'TCAGTCAGTCAG', 'Mouse');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (6, 'ATATCGCGCTAG', 'Zebrafish');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (7, 'CGTATGCGTCGTA', 'Zebrafish');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGCTAGCTAGCTAA', 'Human');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'GGGTCAATCATC', 'Human');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'ATATATCGTAGCTA', 'Human');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (4, 'ATGGGGTCATCATAA', 'Mouse');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (5, 'TCAGTCAGTCAG', 'Mouse');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (6, 'ATATCGCGCTAG', 'Zebrafish');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (7, 'CGTATGCGTCGTA', 'Zebrafish');
```

```testcase:002-sample:sample:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGCCCATATTGA', 'Drosophila');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'CCCGGG', 'E. coli');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'ATGTAG', 'Yeast');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGCCCATATTGA', 'Drosophila');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'CCCGGG', 'E. coli');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'ATGTAG', 'Yeast');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGGGATATTAG', 'Mutant');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGGGATATTAG', 'Mutant');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ACGTACGTACGT', 'Base');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ACGTACGTACGT', 'Base');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'CCCTAA', 'Sp1');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'CCCTAG', 'Sp2');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'CCCTGA', 'Sp3');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (4, 'CCCTGG', 'Sp4');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'CCCTAA', 'Sp1');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'CCCTAG', 'Sp2');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'CCCTGA', 'Sp3');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (4, 'CCCTGG', 'Sp4');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (10, 'ATGAAAA', 'Proto');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (20, 'AATGAAAA', 'Proto2');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (10, 'ATGAAAA', 'Proto');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (20, 'AATGAAAA', 'Proto2');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ACCCCA', 'TypeA');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'AGGGGA', 'TypeB');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'ACCGGA', 'TypeC');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ACCCCA', 'TypeA');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'AGGGGA', 'TypeB');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'ACCGGA', 'TypeC');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATAT', 'Mini');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'TATAT', 'Mini2');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'ATA', 'Mini3');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATAT', 'Mini');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'TATAT', 'Mini2');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'ATA', 'Mini3');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATG', 'Short');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATG', 'Short');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'TAA', 'Short2');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'TAG', 'Short3');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'TGA', 'Short4');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'TAA', 'Short2');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'TAG', 'Short3');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'TGA', 'Short4');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGATATGGGTAA', 'Combo1');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'ATGCCCATATTGA', 'Combo2');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGATATGGGTAA', 'Combo1');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'ATGCCCATATTGA', 'Combo2');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'GGGGGG', 'PolyG');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'CCCCCC', 'PolyC');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'GGGGGG', 'PolyG');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'CCCCCC', 'PolyC');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (100, 'ATATATAT', 'RepAT');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (100, 'ATATATAT', 'RepAT');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGTTTTTTTT', 'Spec1');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'TTTTTTTTTAA', 'Spec2');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGTTTTTTTT', 'Spec1');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'TTTTTTTTTAA', 'Spec2');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (999999, 'ATGNNNTAA', 'DeepSea');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (999999, 'ATGNNNTAA', 'DeepSea');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGTAAC', 'EndC');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'ATGTAGG', 'EndG');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'ATGTGAT', 'EndT');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGTAAC', 'EndC');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'ATGTAGG', 'EndG');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'ATGTGAT', 'EndT');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'CATGTAA', 'StartC');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'GATGTAA', 'StartG');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'CATGTAA', 'StartC');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'GATGTAA', 'StartG');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'GGGA', 'StartGGG');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'AGGG', 'EndGGG');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'CCCA', 'StartCCC');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (4, 'ACCC', 'EndCCC');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'GGGA', 'StartGGG');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'AGGG', 'EndGGG');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'CCCA', 'StartCCC');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (4, 'ACCC', 'EndCCC');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATATAAAA', 'StartATAT');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'AAAAATAT', 'EndATAT');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATATAAAA', 'StartATAT');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'AAAAATAT', 'EndATAT');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (5, 'ATGAAATGA', 'Homo sapiens');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'ATGAAATAG', 'Mus musculus');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (5, 'ATGAAATGA', 'Homo sapiens');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'ATGAAATAG', 'Mus musculus');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGCCCATATTAG', 'Species A');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'ATGCCCATATTAG', 'Species B');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGCCCATATTAG', 'Species A');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'ATGCCCATATTAG', 'Species B');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATAA', 'Long1');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'ATGAAAAAAAAAAAAAAAAAAAATATAAAAAAAAAAAAAAAAAAAAAAATGA', 'Long2');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATAA', 'Long1');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'ATGAAAAAAAAAAAAAAAAAAAATATAAAAAAAAAAAAAAAAAAAAAAATGA', 'Long2');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (50, 'ATGTAA', 'Sp50');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (30, 'ATGTAG', 'Sp30');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (10, 'ATGTGA', 'Sp10');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (50, 'ATGTAA', 'Sp50');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (30, 'ATGTAG', 'Sp30');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (10, 'ATGTGA', 'Sp10');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (1, 'ATGTAA', 'Sp1');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (2, 'ATGTAG', 'Sp2');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (3, 'ATGTGA', 'Sp3');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (4, 'ATGATATTAG', 'Sp4');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (5, 'ATGGGGTAA', 'Sp5');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (6, 'ATGCCCATATTAG', 'Sp6');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (7, 'TTTTTTTTTT', 'Sp7');
INSERT INTO Samples (sample_id, dna_sequence, species) VALUES (8, 'ATATGGGCCC', 'Sp8');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (1, 'ATGTAA', 'Sp1');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (2, 'ATGTAG', 'Sp2');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (3, 'ATGTGA', 'Sp3');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (4, 'ATGATATTAG', 'Sp4');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (5, 'ATGGGGTAA', 'Sp5');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (6, 'ATGCCCATATTAG', 'Sp6');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (7, 'TTTTTTTTTT', 'Sp7');
INSERT INTO [Samples] ([sample_id], [dna_sequence], [species]) VALUES (8, 'ATATGGGCCC', 'Sp8');
```
