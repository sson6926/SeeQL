import sampleMarkdownTemplate from "@assets/files/problem-template.md?raw";
import {parseProblemMarkdown} from "@utils/problem/problemMarkdownParser.js";

const templateParsed = parseProblemMarkdown(sampleMarkdownTemplate);

export const MOCK_PROBLEMS = [
    {
        id: "1",
        title: "Tìm địa chỉ của nhân viên",
        topic: "JOINS",
        difficulty: "EASY",
        type: "QUERY",
        status: "PUBLISHED",
        timeLimit: 1000,
        memoryLimit: 256,
        tags: "SQL, Left Join, Relational Database, Person, Address",
        description: templateParsed.description || `## Mô tả bài toán
Viết một câu truy vấn SQL để tìm tên (**firstName**), họ (**lastName**), thành phố (**city**), và tiểu bang (**state**) của mỗi người trong bảng **Person**.
Nếu địa chỉ của một người không có trong bảng **Address**, hãy báo cáo kết quả là **null**.

### Cấu trúc bảng

#### Bảng: \`Person\`
| Tên cột | Kiểu dữ liệu |
| :--- | :--- |
| **personId** | \`INT (PRIMARY KEY)\` |
| **lastName** | \`VARCHAR\` |
| **firstName** | \`VARCHAR\` |

#### Bảng: \`Address\`
| Tên cột | Kiểu dữ liệu |
| :--- | :--- |
| **addressId** | \`INT (PRIMARY KEY)\` |
| **personId** | \`INT\` |
| **city** | \`VARCHAR\` |
| **state** | \`VARCHAR\` |

### Ví dụ
**Đầu vào:**
\`Person\` table:
| personId | lastName | firstName |
| :--- | :--- | :--- |
| 1 | Wang | Allen |
| 2 | Alice | Bob |

\`Address\` table:
| addressId | personId | city | state |
| :--- | :--- | :--- | :--- |
| 1 | 2 | New York City | New York |

**Đầu ra:**
| firstName | lastName | city | state |
| :--- | :--- | :--- | :--- |
| Allen | Wang | Null | Null |
| Bob | Alice | New York City | New York |`,
        starterSql: templateParsed.starterSql || `SELECT p.firstName, p.lastName, a.city, a.state
                                                  FROM Person p
-- Viết tiếp truy vấn của bạn tại đây`,
        solutionSql: templateParsed.solutionSql || `SELECT p.firstName, p.lastName, a.city, a.state
                                                    FROM Person p
                                                             LEFT JOIN Address a ON p.personId = a.personId;`,
        schemaSql: templateParsed.schemaSql || `CREATE TABLE Person
                                                (
                                                    personId  INT PRIMARY KEY,
                                                    lastName  VARCHAR(50),
                                                    firstName VARCHAR(50)
                                                );

        CREATE TABLE Address
        (
            addressId INT PRIMARY KEY,
            personId  INT,
            city      VARCHAR(50),
            state     VARCHAR(50)
        );`,
        testcases: templateParsed.testcases?.length > 0 ? templateParsed.testcases : [
            {
                name: "Test Case 1 (Mặc định)",
                input: `INSERT INTO Person
                        VALUES (1, 'Wang', 'Allen'),
                               (2, 'Alice', 'Bob');
                INSERT INTO Address
                VALUES (1, 2, 'New York City', 'New York');`,
                expected: `Allen|Wang|NULL|NULL\nBob|Alice|New York City|New York`,
                isHidden: false
            },
            {
                name: "Test Case 2 (Người không có địa chỉ)",
                input: `INSERT INTO Person
                        VALUES (1, 'Smith', 'John');`,
                expected: `John|Smith|NULL|NULL`,
                isHidden: true
            }
        ],
        updatedAt: "2026-09-05 14:30"
    },
    {
        id: "2",
        title: "Nhân viên có lương cao hơn quản lý",
        topic: "BASIC_SELECT",
        difficulty: "MEDIUM",
        type: "QUERY",
        status: "ARCHIVED",
        timeLimit: 1000,
        memoryLimit: 256,
        tags: "SQL, Self Join, Subquery",
        description: `## Mô tả bài toán
Tìm tất cả các nhân viên kiếm được nhiều tiền hơn người quản lý trực tiếp của họ.

### Bảng: \`Employee\`
| Tên cột | Kiểu dữ liệu |
| :--- | :--- |
| **id** | \`INT (PRIMARY KEY)\` |
| **name** | \`VARCHAR\` |
| **salary** | \`INT\` |
| **managerId** | \`INT\` |`,
        starterSql: `SELECT e.name AS Employee
                     FROM Employee e
-- Viết tiếp truy vấn của bạn tại đây`,
        solutionSql: `SELECT e.name AS Employee
                      FROM Employee e
                               JOIN Employee m ON e.managerId = m.id
                      WHERE e.salary > m.salary;`,
        schemaSql: `CREATE TABLE Employee
                    (
                        id        INT PRIMARY KEY,
                        name      VARCHAR(50),
                        salary    INT,
                        managerId INT
                    );`,
        testcases: [
            {
                name: "Test Case 1",
                input: `INSERT INTO Employee
                        VALUES (1, 'Joe', 70000, 3),
                               (2, 'Henry', 80000, 4),
                               (3, 'Sam', 60000, NULL),
                               (4, 'Max', 90000, NULL);`,
                expected: `Joe`,
                isHidden: false
            }
        ],
        updatedAt: "2026-09-04 09:15"
    },
    {
        id: "3",
        title: "Top 3 mức lương cao nhất mỗi phòng ban",
        topic: "WINDOW_FUNCTIONS",
        difficulty: "HARD",
        type: "QUERY",
        status: "PUBLISHED",
        timeLimit: 1500,
        memoryLimit: 256,
        tags: "SQL, DENSE_RANK, Window Function",
        description: `## Mô tả bài toán
Tìm những nhân viên có mức lương nằm trong top 3 mức lương cao nhất của phòng ban của họ.`,
        starterSql: `-- Viết tiếp truy vấn tại đây`,
        solutionSql: `WITH RankedSalaries AS (SELECT d.name AS    Department,
                                                     e.name AS    Employee,
                                                     e.salary,
                                                     DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC) AS rnk
                                              FROM Employee e
                                                       JOIN Department d ON e.departmentId = d.id)
                      SELECT Department, Employee, salary AS Salary
                      FROM RankedSalaries
                      WHERE rnk <= 3;`,
        schemaSql: `CREATE TABLE Department
                    (
                        id   INT PRIMARY KEY,
                        name VARCHAR(50)
                    );
        CREATE TABLE Employee
        (
            id           INT PRIMARY KEY,
            name         VARCHAR(50),
            salary       INT,
            departmentId INT
        );`,
        testcases: [],
        updatedAt: "2026-09-03 16:45"
    },
    {
        id: "4",
        title: "Khách hàng không bao giờ đặt hàng",
        topic: "JOINS",
        difficulty: "EASY",
        type: "QUERY",
        status: "PUBLISHED",
        timeLimit: 1000,
        memoryLimit: 256,
        tags: "SQL, Left Join, Null Check",
        description: `## Mô tả bài toán
Tìm tất cả khách hàng không bao giờ đặt bất kỳ đơn hàng nào từ bảng \`Orders\`.`,
        starterSql: `SELECT c.name AS Customers
                     FROM Customers c;`,
        solutionSql: `SELECT c.name AS Customers
                      FROM Customers c
                               LEFT JOIN Orders o ON c.id = o.customerId
                      WHERE o.customerId IS NULL;`,
        schemaSql: `CREATE TABLE Customers
                    (
                        id   INT PRIMARY KEY,
                        name VARCHAR(50)
                    );
        CREATE TABLE Orders
        (
            id         INT PRIMARY KEY,
            customerId INT
        );`,
        testcases: [],
        updatedAt: "2026-09-02 11:20"
    },
    {
        id: "5",
        title: "Tính tỷ lệ giữ chân người dùng ngày đầu tiên",
        topic: "AGGREGATES",
        difficulty: "MEDIUM",
        type: "QUERY",
        status: "PUBLISHED",
        timeLimit: 1200,
        memoryLimit: 256,
        tags: "SQL, Aggregate, Date Function",
        description: `## Mô tả bài toán
Tính tỷ lệ người chơi đăng nhập lại vào ngày ngay sau ngày đăng nhập đầu tiên của họ, làm tròn đến 2 chữ số thập phân.`,
        starterSql: `-- Viết tiếp truy vấn tại đây`,
        solutionSql: `SELECT ROUND(COUNT(DISTINCT a1.player_id) / (SELECT COUNT(DISTINCT player_id) FROM Activity),
                                   2) AS fraction
                      FROM Activity a1
                               JOIN (SELECT player_id, MIN(event_date) as first_login
                                     FROM Activity
                                     GROUP BY player_id) a2 ON a1.player_id = a2.player_id AND a1.event_date =
                                                                                               DATE_ADD(a2.first_login, INTERVAL 1 DAY);`,
        schemaSql: `CREATE TABLE Activity
                    (
                        player_id    INT,
                        device_id    INT,
                        event_date   DATE,
                        games_played INT
                    );`,
        testcases: [],
        updatedAt: "2026-09-01 10:05"
    },
    {
        id: "6",
        title: "Tìm các số xuất hiện liên tiếp ít nhất 3 lần",
        topic: "SUBQUERIES",
        difficulty: "MEDIUM",
        type: "QUERY",
        status: "DRAFT",
        timeLimit: 1000,
        memoryLimit: 256,
        tags: "SQL, Consecutive Numbers, Lead Lag",
        description: `## Mô tả bài toán
Tìm tất cả các số xuất hiện liên tiếp ít nhất 3 lần liên tiếp trong bảng \`Logs\`.`,
        starterSql: `-- Viết tiếp truy vấn tại đây`,
        solutionSql: `SELECT DISTINCT num AS ConsecutiveNums
                      FROM Logs
                      WHERE (id + 1, num) IN (SELECT id, num FROM Logs)
                        AND (id + 2, num) IN (SELECT id, num FROM Logs);`,
        schemaSql: `CREATE TABLE Logs
                    (
                        id  INT PRIMARY KEY,
                        num INT
                    );`,
        testcases: [],
        updatedAt: "2026-08-31 18:30"
    },
    {
        id: "7",
        title: "Tổng doanh thu bán hàng theo từng quý năm 2025",
        topic: "AGGREGATES",
        difficulty: "EASY",
        type: "QUERY",
        status: "PUBLISHED",
        timeLimit: 1000,
        memoryLimit: 256,
        tags: "SQL, Group By, Sum, Quarter",
        description: `## Mô tả bài toán
Tổng hợp và tính tổng doanh thu bán hàng theo từng quý trong năm 2025.`,
        starterSql: `-- Viết tiếp truy vấn tại đây`,
        solutionSql: `SELECT QUARTER(sale_date) AS quarter, SUM(amount) AS total_revenue
                      FROM Sales
                      WHERE YEAR (sale_date) = 2025
                      GROUP BY QUARTER(sale_date);`,
        schemaSql: `CREATE TABLE Sales
                    (
                        id        INT PRIMARY KEY,
                        sale_date DATE,
                        amount    DECIMAL(10, 2)
                    );`,
        testcases: [],
        updatedAt: "2026-08-30 08:45"
    },
    {
        id: "8",
        title: "Xếp hạng điểm thi theo từng môn học",
        topic: "WINDOW_FUNCTIONS",
        difficulty: "HARD",
        type: "QUERY",
        status: "DRAFT",
        timeLimit: 1200,
        memoryLimit: 256,
        tags: "SQL, Rank, Partition By",
        description: `## Mô tả bài toán
Xếp hạng điểm thi của học sinh theo từng môn học từ cao đến thấp.`,
        starterSql: `-- Viết tiếp truy vấn tại đây`,
        solutionSql: `SELECT subject,
                             student_name,
                             score,
                             RANK() OVER (PARTITION BY subject ORDER BY score DESC) as ranking
                      FROM ExamScores;`,
        schemaSql: `CREATE TABLE ExamScores
                    (
                        id           INT PRIMARY KEY,
                        subject      VARCHAR(50),
                        student_name VARCHAR(50),
                        score        INT
                    );`,
        testcases: [],
        updatedAt: "2026-08-29 14:10"
    }
];

export const getProblemById = (id) => {
    return MOCK_PROBLEMS.find((p) => String(p.id) === String(id)) || null;
};
