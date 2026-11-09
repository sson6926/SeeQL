---
title: "Kết quả bầu cử"
slug: "ket-qua-bau-cu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Votes`

| Column Name | Type |
| :--- | :--- |
| voter | varchar |
| candidate | varchar |

Cặp `(voter, candidate)` là khóa chính (sự kết hợp các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa tên cử tri (`voter`) và ứng cử viên mà họ bỏ phiếu (`candidate`). Cột `candidate` có thể nhận giá trị `NULL`.

Cuộc bầu cử được tổ chức tại một thành phố, nơi mỗi người có thể bỏ phiếu cho **một hoặc nhiều** ứng viên, hoặc chọn **không bỏ phiếu** (khi đó `candidate` là `NULL`).  
Mỗi cử tri có đúng **1 phiếu bầu**. Nếu một cử tri bầu cho nhiều ứng viên hợp lệ, phiếu bầu của họ sẽ được chia đều cho tất cả các ứng viên đó.  
Ví dụ: Nếu một cử tri bầu cho 2 ứng viên, mỗi ứng viên nhận được 0.5 phiếu. Những người chọn không bỏ phiếu sẽ nhận 0 phiếu bầu cho ứng viên của họ.

Viết một giải pháp SQL để tìm ứng cử viên nhận được nhiều phiếu bầu nhất và giành chiến thắng trong cuộc bầu cử.  
Nếu có nhiều ứng viên có số phiếu bằng nhau và cùng cao nhất, hãy trả về tất cả những ứng viên đó.

Trả về bảng kết quả được sắp xếp theo `candidate` theo **thứ tự tăng dần** (bảng chữ cái).

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Votes`:

| voter | candidate |
| :--- | :--- |
| Kathy | null |
| Charles | Ryan |
| Charles | Christine |
| Charles | Kathy |
| Benjamin | Christine |
| Anthony | Ryan |
| Edward | Ryan |
| Terry | null |
| Evelyn | Kathy |
| Arthur | Christine |

#### Kết quả đầu ra (Output):

| candidate |
| :--- |
| Christine |
| Ryan |

#### Giải thích:

- Kathy và Terry không tham gia bỏ phiếu (`null`), không đóng góp phiếu nào.
- Charles chia đều 1 phiếu cho 3 ứng viên (Ryan, Christine, Kathy), mỗi người nhận 1/3 ≈ 0.33 phiếu.
- Benjamin, Anthony, Edward, Evelyn và Arthur mỗi người bầu cho 1 ứng viên, đóng góp trọn vẹn 1 phiếu.
- Tổng số phiếu nhận được:
  - Ryan: 0.33 (Charles) + 1 (Anthony) + 1 (Edward) = 2.33
  - Christine: 0.33 (Charles) + 1 (Benjamin) + 1 (Arthur) = 2.33
  - Kathy: 0.33 (Charles) + 1 (Evelyn) = 1.33
- Ryan và Christine cùng có số phiếu cao nhất (2.33), được sắp xếp theo thứ tự bảng chữ cái.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        candidate,
        SUM(1.0 / COUNT(candidate) OVER (PARTITION BY voter)) AS tot
    FROM Votes
    WHERE candidate IS NOT NULL
    GROUP BY candidate
),
P AS (
    SELECT
        candidate,
        RANK() OVER (ORDER BY tot DESC) AS rk
    FROM T
)
SELECT candidate
FROM P
WHERE rk = 1
ORDER BY candidate ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [candidate],
        SUM(1.0 / COUNT([candidate]) OVER (PARTITION BY [voter])) AS tot
    FROM [Votes]
    WHERE [candidate] IS NOT NULL
    GROUP BY [candidate]
),
P AS (
    SELECT
        [candidate],
        RANK() OVER (ORDER BY tot DESC) AS rk
    FROM T
)
SELECT [candidate]
FROM P
WHERE rk = 1
ORDER BY [candidate] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Votes (
    voter VARCHAR(30),
    candidate VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Votes')
CREATE TABLE [Votes] (
    [voter] VARCHAR(30),
    [candidate] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Votes (voter, candidate) VALUES ('Kathy', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Charles', 'Ryan');
INSERT INTO Votes (voter, candidate) VALUES ('Charles', 'Christine');
INSERT INTO Votes (voter, candidate) VALUES ('Charles', 'Kathy');
INSERT INTO Votes (voter, candidate) VALUES ('Benjamin', 'Christine');
INSERT INTO Votes (voter, candidate) VALUES ('Anthony', 'Ryan');
INSERT INTO Votes (voter, candidate) VALUES ('Edward', 'Ryan');
INSERT INTO Votes (voter, candidate) VALUES ('Terry', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Evelyn', 'Kathy');
INSERT INTO Votes (voter, candidate) VALUES ('Arthur', 'Christine');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Kathy', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Charles', 'Ryan');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Charles', 'Christine');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Charles', 'Kathy');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Benjamin', 'Christine');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Anthony', 'Ryan');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Edward', 'Ryan');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Terry', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Evelyn', 'Kathy');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Arthur', 'Christine');
```

```testcase:002-sample:sample:mysql
INSERT INTO Votes (voter, candidate) VALUES ('Alice', 'Bob');
INSERT INTO Votes (voter, candidate) VALUES ('Charlie', 'Bob');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Alice', 'Bob');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Charlie', 'Bob');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('Voter1', 'Winner');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Voter1', 'Winner');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('Voter1', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Voter2', NULL);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Voter1', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Voter2', NULL);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'A');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'A');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'Alice');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'Bob');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'Alice');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'Bob');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'B');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'B');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C1');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C2');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C3');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C4');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C1');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C1');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C2');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C3');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C4');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C1');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('Alice', 'Alice');
INSERT INTO Votes (voter, candidate) VALUES ('Bob', 'Alice');
INSERT INTO Votes (voter, candidate) VALUES ('Charlie', 'Bob');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Alice', 'Alice');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Bob', 'Alice');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Charlie', 'Bob');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V2', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'A');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'A');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'Leader');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'Leader');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'Leader');
INSERT INTO Votes (voter, candidate) VALUES ('V4', 'Trailer');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'Leader');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'Leader');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'Leader');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V4', 'Trailer');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V4', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V5', 'B');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V4', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V5', 'B');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'CandidateOne');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'CandidateTwo');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'CandidateOne');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'CandidateOne');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'CandidateTwo');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'CandidateOne');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('SuperVoter', 'Cand1');
INSERT INTO Votes (voter, candidate) VALUES ('SuperVoter', 'Cand2');
INSERT INTO Votes (voter, candidate) VALUES ('SuperVoter', 'Cand3');
INSERT INTO Votes (voter, candidate) VALUES ('SuperVoter', 'Cand4');
INSERT INTO Votes (voter, candidate) VALUES ('SuperVoter', 'Cand5');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('SuperVoter', 'Cand1');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('SuperVoter', 'Cand2');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('SuperVoter', 'Cand3');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('SuperVoter', 'Cand4');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('SuperVoter', 'Cand5');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('Citizen1', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen2', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen3', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen4', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen5', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen6', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen7', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen8', 'President');
INSERT INTO Votes (voter, candidate) VALUES ('Citizen9', 'President');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen1', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen2', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen3', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen4', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen5', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen6', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen7', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen8', 'President');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Citizen9', 'President');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V4', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V5', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V5', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V6', 'C');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V4', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V5', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V5', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V6', 'C');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('John Doe', 'Mary Jane');
INSERT INTO Votes (voter, candidate) VALUES ('Peter Parker', 'Mary Jane');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('John Doe', 'Mary Jane');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Peter Parker', 'Mary Jane');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'Candidate X');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'Candidate Y');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'Candidate X');
INSERT INTO Votes (voter, candidate) VALUES ('V4', 'Candidate Y');
INSERT INTO Votes (voter, candidate) VALUES ('V5', 'Candidate X');
INSERT INTO Votes (voter, candidate) VALUES ('V6', 'Candidate Y');
INSERT INTO Votes (voter, candidate) VALUES ('V7', 'Candidate X');
INSERT INTO Votes (voter, candidate) VALUES ('V8', 'Candidate Y');
INSERT INTO Votes (voter, candidate) VALUES ('V9', 'Candidate X');
INSERT INTO Votes (voter, candidate) VALUES ('V10', 'Candidate Y');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'Candidate X');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'Candidate Y');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'Candidate X');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V4', 'Candidate Y');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V5', 'Candidate X');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V6', 'Candidate Y');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V7', 'Candidate X');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V8', 'Candidate Y');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V9', 'Candidate X');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V10', 'Candidate Y');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'Zulu');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'Alpha');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'Zulu');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'Alpha');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'D');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'E');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'F');
INSERT INTO Votes (voter, candidate) VALUES ('V4', 'A');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'D');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'E');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'F');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V4', 'A');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C1');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C2');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'C3');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C1');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C2');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C3');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'C1');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'C2');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'C3');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C1');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C2');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'C3');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C1');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C2');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C3');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'C1');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'C2');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'C3');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'Lucky');
INSERT INTO Votes (voter, candidate) VALUES ('Lazy1', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Lazy2', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Lazy3', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Lazy4', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Lazy5', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Lazy6', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('Lazy7', NULL);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'Lucky');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy1', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy2', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy3', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy4', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy5', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy6', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('Lazy7', NULL);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V1', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V2', 'C');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V3', 'C');
INSERT INTO Votes (voter, candidate) VALUES ('V4', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V5', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V6', 'C');
INSERT INTO Votes (voter, candidate) VALUES ('V7', 'D');
INSERT INTO Votes (voter, candidate) VALUES ('V8', 'D');
INSERT INTO Votes (voter, candidate) VALUES ('V9', NULL);
INSERT INTO Votes (voter, candidate) VALUES ('V10', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V11', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V12', 'C');
INSERT INTO Votes (voter, candidate) VALUES ('V13', 'D');
INSERT INTO Votes (voter, candidate) VALUES ('V14', 'A');
INSERT INTO Votes (voter, candidate) VALUES ('V14', 'D');
INSERT INTO Votes (voter, candidate) VALUES ('V15', 'B');
INSERT INTO Votes (voter, candidate) VALUES ('V16', 'C');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V1', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V2', 'C');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V3', 'C');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V4', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V5', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V6', 'C');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V7', 'D');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V8', 'D');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V9', NULL);
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V10', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V11', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V12', 'C');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V13', 'D');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V14', 'A');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V14', 'D');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V15', 'B');
INSERT INTO [Votes] ([voter], [candidate]) VALUES ('V16', 'C');
```
