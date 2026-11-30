---
title: "Tìm điểm chuẩn cho từng trường học"
slug: "tim-diem-chuan-cho-tung-truong-hoc"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Schools`

| Column Name | Type |
| :--- | :--- |
| school_id | int |
| capacity | int |

`school_id` là cột có giá trị duy nhất (unique) của bảng này.  
Mỗi dòng lưu thông tin về mã trường học `school_id` và chỉ tiêu tuyển sinh tối đa `capacity` của trường đó.

Bảng: `Exam`

| Column Name | Type |
| :--- | :--- |
| score | int |
| student_count | int |

`score` là cột có giá trị duy nhất (unique) của bảng này.  
Mỗi dòng lưu điểm thi `score` và tổng số lượng thí sinh `student_count` đạt điểm số ít nhất bằng `score`.  
Vì vậy, điểm thi càng cao thì số lượng thí sinh đạt được mức điểm đó càng ít (hoặc bằng).

Mỗi trường học muốn chọn một mức **điểm chuẩn** (`score`) là điểm số **thấp nhất** sao cho số lượng thí sinh trúng tuyển **không vượt quá** chỉ tiêu của trường (`student_count <= capacity`).  
Nếu chỉ tiêu của trường quá nhỏ đến mức không có bất kỳ mức điểm nào thỏa mãn (mọi điểm số đều có `student_count > capacity`), trường sẽ đặt điểm chuẩn là `-1`.

Viết giải pháp SQL để tìm điểm chuẩn cho từng trường học.

Trả về bảng kết quả gồm: `school_id`, `score` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Schools`:

| school_id | capacity |
| :--- | :--- |
| 11 | 151 |
| 5 | 575 |
| 9 | 115 |
| 10 | 124 |
| 7 | 649 |

Bảng `Exam`:

| score | student_count |
| :--- | :--- |
| 975 | 10 |
| 966 | 60 |
| 844 | 76 |
| 1030 | 1 |
| 915 | 90 |
| 511 | 577 |

#### Kết quả đầu ra (Output):

| school_id | score |
| :--- | :--- |
| 5 | 915 |
| 7 | 511 |
| 9 | 915 |
| 10 | 915 |
| 11 | 915 |

#### Giải thích:

- Trường 5 (chỉ tiêu 575): Các điểm có `student_count <= 575` gồm 975, 966, 844, 1030, 915. Điểm thấp nhất trong số đó là 915.
- Trường 7 (chỉ tiêu 649): Mọi điểm trong bảng đều có `student_count <= 649`. Điểm thấp nhất là 511 (có 577 học sinh).
- Trường 9, 10, 11 (chỉ tiêu lần lượt 115, 124, 151): Điểm thi thấp nhất có số học sinh <= chỉ tiêu là 915 (có 90 học sinh). Điểm 844 có 76 học sinh cũng thỏa mãn, nhưng điểm 915 có số học sinh là 90 <= chỉ tiêu (lưu ý điểm càng thấp thì số học sinh càng nhiều, ta tìm điểm số nhỏ nhất thỏa mãn `student_count <= capacity`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s.school_id,
    IFNULL(MIN(e.score), -1) AS score
FROM Schools s
LEFT JOIN Exam e ON s.capacity >= e.student_count
GROUP BY s.school_id;
```

```sql:solution:mssql
SELECT
    s.[school_id],
    COALESCE(MIN(e.[score]), -1) AS score
FROM [Schools] s
LEFT JOIN [Exam] e ON s.[capacity] >= e.[student_count]
GROUP BY s.[school_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Schools (
    school_id INT,
    capacity INT
);

CREATE TABLE IF NOT EXISTS Exam (
    score INT,
    student_count INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Schools')
CREATE TABLE [Schools] (
    [school_id] INT,
    [capacity] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Exam')
CREATE TABLE [Exam] (
    [score] INT,
    [student_count] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('11', '151');
INSERT INTO Schools (school_id, capacity) VALUES ('5', '575');
INSERT INTO Schools (school_id, capacity) VALUES ('9', '115');
INSERT INTO Schools (school_id, capacity) VALUES ('10', '124');
INSERT INTO Schools (school_id, capacity) VALUES ('7', '649');
INSERT INTO Exam (score, student_count) VALUES ('975', '10');
INSERT INTO Exam (score, student_count) VALUES ('966', '60');
INSERT INTO Exam (score, student_count) VALUES ('844', '76');
INSERT INTO Exam (score, student_count) VALUES ('1030', '1');
INSERT INTO Exam (score, student_count) VALUES ('915', '90');
INSERT INTO Exam (score, student_count) VALUES ('511', '577');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('11', '151');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('5', '575');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('9', '115');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('10', '124');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('7', '649');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('975', '10');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('966', '60');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('844', '76');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('1030', '1');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('915', '90');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('511', '577');
```

```testcase:002-sample:sample:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '5');
INSERT INTO Exam (score, student_count) VALUES ('100', '10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('100', '10');
```

```testcase:003-sample:sample:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '50');
INSERT INTO Exam (score, student_count) VALUES ('50', '50');
INSERT INTO Exam (score, student_count) VALUES ('60', '30');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '50');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('50', '50');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('60', '30');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '130');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '275');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '235');
INSERT INTO Exam (score, student_count) VALUES ('998', '5');
INSERT INTO Exam (score, student_count) VALUES ('913', '74');
INSERT INTO Exam (score, student_count) VALUES ('863', '127');
INSERT INTO Exam (score, student_count) VALUES ('706', '177');
INSERT INTO Exam (score, student_count) VALUES ('598', '203');
INSERT INTO Exam (score, student_count) VALUES ('522', '233');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '130');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '275');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '235');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('998', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('913', '74');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('863', '127');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('706', '177');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('598', '203');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('522', '233');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '437');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '302');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '375');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '429');
INSERT INTO Exam (score, student_count) VALUES ('967', '5');
INSERT INTO Exam (score, student_count) VALUES ('931', '78');
INSERT INTO Exam (score, student_count) VALUES ('709', '144');
INSERT INTO Exam (score, student_count) VALUES ('689', '168');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '437');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '302');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '375');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '429');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('967', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('931', '78');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('709', '144');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('689', '168');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '309');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '419');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '137');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '407');
INSERT INTO Schools (school_id, capacity) VALUES ('5', '389');
INSERT INTO Exam (score, student_count) VALUES ('900', '5');
INSERT INTO Exam (score, student_count) VALUES ('865', '29');
INSERT INTO Exam (score, student_count) VALUES ('720', '69');
INSERT INTO Exam (score, student_count) VALUES ('581', '100');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '309');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '419');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '137');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '407');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('5', '389');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('900', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('865', '29');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('720', '69');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('581', '100');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '88');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '418');
INSERT INTO Exam (score, student_count) VALUES ('949', '5');
INSERT INTO Exam (score, student_count) VALUES ('865', '63');
INSERT INTO Exam (score, student_count) VALUES ('679', '78');
INSERT INTO Exam (score, student_count) VALUES ('678', '94');
INSERT INTO Exam (score, student_count) VALUES ('676', '110');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '88');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '418');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('949', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('865', '63');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('679', '78');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('678', '94');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('676', '110');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '462');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '324');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '309');
INSERT INTO Exam (score, student_count) VALUES ('801', '5');
INSERT INTO Exam (score, student_count) VALUES ('793', '47');
INSERT INTO Exam (score, student_count) VALUES ('669', '68');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '462');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '324');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '309');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('801', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('793', '47');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('669', '68');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '93');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '231');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '324');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '373');
INSERT INTO Exam (score, student_count) VALUES ('992', '5');
INSERT INTO Exam (score, student_count) VALUES ('982', '33');
INSERT INTO Exam (score, student_count) VALUES ('817', '109');
INSERT INTO Exam (score, student_count) VALUES ('755', '164');
INSERT INTO Exam (score, student_count) VALUES ('674', '217');
INSERT INTO Exam (score, student_count) VALUES ('611', '274');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '93');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '231');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '324');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '373');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('992', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('982', '33');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('817', '109');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('755', '164');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('674', '217');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('611', '274');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '343');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '318');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '166');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '189');
INSERT INTO Schools (school_id, capacity) VALUES ('5', '27');
INSERT INTO Exam (score, student_count) VALUES ('935', '5');
INSERT INTO Exam (score, student_count) VALUES ('796', '22');
INSERT INTO Exam (score, student_count) VALUES ('676', '60');
INSERT INTO Exam (score, student_count) VALUES ('667', '84');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '343');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '318');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '166');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '189');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('5', '27');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('935', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('796', '22');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('676', '60');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('667', '84');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '154');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '206');
INSERT INTO Exam (score, student_count) VALUES ('836', '5');
INSERT INTO Exam (score, student_count) VALUES ('746', '54');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '154');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '206');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('836', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('746', '54');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '65');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '123');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '163');
INSERT INTO Exam (score, student_count) VALUES ('897', '5');
INSERT INTO Exam (score, student_count) VALUES ('890', '80');
INSERT INTO Exam (score, student_count) VALUES ('884', '155');
INSERT INTO Exam (score, student_count) VALUES ('810', '172');
INSERT INTO Exam (score, student_count) VALUES ('667', '218');
INSERT INTO Exam (score, student_count) VALUES ('646', '285');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '65');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '123');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '163');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('897', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('890', '80');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('884', '155');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('810', '172');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('667', '218');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('646', '285');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '258');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '93');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '191');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '331');
INSERT INTO Exam (score, student_count) VALUES ('943', '5');
INSERT INTO Exam (score, student_count) VALUES ('901', '50');
INSERT INTO Exam (score, student_count) VALUES ('786', '72');
INSERT INTO Exam (score, student_count) VALUES ('782', '133');
INSERT INTO Exam (score, student_count) VALUES ('742', '183');
INSERT INTO Exam (score, student_count) VALUES ('591', '238');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '258');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '93');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '191');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '331');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('943', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('901', '50');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('786', '72');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('782', '133');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('742', '183');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('591', '238');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '476');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '466');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '484');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '43');
INSERT INTO Schools (school_id, capacity) VALUES ('5', '336');
INSERT INTO Exam (score, student_count) VALUES ('983', '5');
INSERT INTO Exam (score, student_count) VALUES ('871', '54');
INSERT INTO Exam (score, student_count) VALUES ('849', '99');
INSERT INTO Exam (score, student_count) VALUES ('788', '150');
INSERT INTO Exam (score, student_count) VALUES ('634', '171');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '476');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '466');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '484');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '43');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('5', '336');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('983', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('871', '54');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('849', '99');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('788', '150');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('634', '171');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '138');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '174');
INSERT INTO Exam (score, student_count) VALUES ('815', '5');
INSERT INTO Exam (score, student_count) VALUES ('804', '41');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '138');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '174');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('815', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('804', '41');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '442');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '100');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '128');
INSERT INTO Exam (score, student_count) VALUES ('870', '5');
INSERT INTO Exam (score, student_count) VALUES ('812', '65');
INSERT INTO Exam (score, student_count) VALUES ('667', '105');
INSERT INTO Exam (score, student_count) VALUES ('591', '132');
INSERT INTO Exam (score, student_count) VALUES ('550', '151');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '442');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '100');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '128');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('870', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('812', '65');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('667', '105');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('591', '132');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('550', '151');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '57');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '247');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '420');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '72');
INSERT INTO Exam (score, student_count) VALUES ('979', '5');
INSERT INTO Exam (score, student_count) VALUES ('884', '60');
INSERT INTO Exam (score, student_count) VALUES ('702', '127');
INSERT INTO Exam (score, student_count) VALUES ('566', '204');
INSERT INTO Exam (score, student_count) VALUES ('555', '271');
INSERT INTO Exam (score, student_count) VALUES ('541', '339');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '57');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '247');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '420');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '72');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('979', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('884', '60');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('702', '127');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('566', '204');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('555', '271');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('541', '339');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '416');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '69');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '232');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '48');
INSERT INTO Schools (school_id, capacity) VALUES ('5', '439');
INSERT INTO Exam (score, student_count) VALUES ('774', '5');
INSERT INTO Exam (score, student_count) VALUES ('696', '75');
INSERT INTO Exam (score, student_count) VALUES ('683', '139');
INSERT INTO Exam (score, student_count) VALUES ('625', '161');
INSERT INTO Exam (score, student_count) VALUES ('569', '221');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '416');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '69');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '232');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '48');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('5', '439');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('774', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('696', '75');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('683', '139');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('625', '161');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('569', '221');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '435');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '138');
INSERT INTO Exam (score, student_count) VALUES ('989', '5');
INSERT INTO Exam (score, student_count) VALUES ('862', '82');
INSERT INTO Exam (score, student_count) VALUES ('843', '125');
INSERT INTO Exam (score, student_count) VALUES ('840', '164');
INSERT INTO Exam (score, student_count) VALUES ('797', '218');
INSERT INTO Exam (score, student_count) VALUES ('680', '264');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '435');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '138');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('989', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('862', '82');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('843', '125');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('840', '164');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('797', '218');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('680', '264');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '56');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '304');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '231');
INSERT INTO Exam (score, student_count) VALUES ('979', '5');
INSERT INTO Exam (score, student_count) VALUES ('891', '47');
INSERT INTO Exam (score, student_count) VALUES ('805', '105');
INSERT INTO Exam (score, student_count) VALUES ('704', '131');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '56');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '304');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '231');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('979', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('891', '47');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('805', '105');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('704', '131');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '127');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '339');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '31');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '178');
INSERT INTO Exam (score, student_count) VALUES ('983', '5');
INSERT INTO Exam (score, student_count) VALUES ('952', '39');
INSERT INTO Exam (score, student_count) VALUES ('838', '112');
INSERT INTO Exam (score, student_count) VALUES ('833', '149');
INSERT INTO Exam (score, student_count) VALUES ('638', '222');
INSERT INTO Exam (score, student_count) VALUES ('581', '238');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '127');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '339');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '31');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '178');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('983', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('952', '39');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('838', '112');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('833', '149');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('638', '222');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('581', '238');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '346');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '453');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '220');
INSERT INTO Schools (school_id, capacity) VALUES ('4', '499');
INSERT INTO Schools (school_id, capacity) VALUES ('5', '244');
INSERT INTO Exam (score, student_count) VALUES ('875', '5');
INSERT INTO Exam (score, student_count) VALUES ('647', '34');
INSERT INTO Exam (score, student_count) VALUES ('547', '56');
INSERT INTO Exam (score, student_count) VALUES ('523', '128');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '346');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '453');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '220');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('4', '499');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('5', '244');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('875', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('647', '34');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('547', '56');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('523', '128');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '79');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '127');
INSERT INTO Exam (score, student_count) VALUES ('899', '5');
INSERT INTO Exam (score, student_count) VALUES ('710', '28');
INSERT INTO Exam (score, student_count) VALUES ('653', '48');
INSERT INTO Exam (score, student_count) VALUES ('566', '123');
INSERT INTO Exam (score, student_count) VALUES ('552', '173');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '79');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '127');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('899', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('710', '28');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('653', '48');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('566', '123');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('552', '173');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Schools (school_id, capacity) VALUES ('1', '373');
INSERT INTO Schools (school_id, capacity) VALUES ('2', '98');
INSERT INTO Schools (school_id, capacity) VALUES ('3', '152');
INSERT INTO Exam (score, student_count) VALUES ('970', '5');
INSERT INTO Exam (score, student_count) VALUES ('750', '82');
INSERT INTO Exam (score, student_count) VALUES ('687', '116');
INSERT INTO Exam (score, student_count) VALUES ('520', '157');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('1', '373');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('2', '98');
INSERT INTO [Schools] ([school_id], [capacity]) VALUES ('3', '152');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('970', '5');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('750', '82');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('687', '116');
INSERT INTO [Exam] ([score], [student_count]) VALUES ('520', '157');
```
