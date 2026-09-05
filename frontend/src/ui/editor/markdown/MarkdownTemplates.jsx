export const MARKDOWN_TEMPLATES = [
    {
        id: "full_problem",
        title: "Mẫu đề bài hoàn chỉnh",
        description: "Bao gồm mô tả, cấu trúc schema bảng, ví dụ và kết quả mong muốn",
        content: `# [Tên bài toán]

## Mô tả
Viết một câu truy vấn SQL để giải quyết yêu cầu bài toán sau...

## Cấu trúc bảng (Schema)
Bảng: 'Employees'

| Tên cột    | Kiểu dữ liệu | Mô tả               |
| :--------- | :----------- | :------------------ |
| id         | int          | Khóa chính          |
| name       | varchar      | Tên nhân viên       |
| salary     | int          | Mức lương hiện tại  |
| manager_id | int          | ID người quản lý    |

## Ví dụ
### Dữ liệu đầu vào
Bảng Employees:

| id | name  | salary | manager_id |
| :- | :---- | :----- | :--------- |
| 1  | Joe   | 70000  | 3          |
| 2  | Henry | 80000  | 4          |
| 3  | Sam   | 60000  | Null       |
| 4  | Max   | 90000  | Null       |

### Kết quả mong muốn
| Employee |
| :------- |
| Joe      |

## Lưu ý
- Sắp xếp kết quả tăng dần theo cột \`name\`.
`
    },
    {
        id: "schema_table",
        title: "Mẫu bảng Schema SQL",
        description: "Bảng định nghĩa các cột, kiểu dữ liệu và mô tả ràng buộc",
        content: `
### Bảng: 'TenBang'

| Tên cột  | Kiểu dữ liệu   | Ràng buộc                    |
| :------- | :------------- | :--------------------------- |
| id       | int            | PRIMARY KEY, AUTO_INCREMENT  |
| user_id  | int            | FOREIGN KEY                  |
| amount   | decimal(10, 2) | NOT NULL                     |
| status   | varchar(50)    | DEFAULT 'pending'            |
`
    },
    {
        id: "testcases",
        title: "Mẫu Test Cases & Kết quả",
        description: "Bộ test case gồm dữ liệu đầu vào và bảng output tương ứng",
        content: `
### Bộ dữ liệu mẫu (Test Case 1)
**Input:**
\`\`\`sql
INSERT INTO Employees (id, name, salary) VALUES
(1, 'John Doe', 50000),
(2, 'Jane Smith', 75000);
\`\`\`

**Expected Output:**
| name       | salary |
| :--------- | :----- |
| Jane Smith | 75000  |
`
    },
    {
        id: "callout_notes",
        title: "Khối ghi chú & Cảnh báo (Callout)",
        description: "Các khối thông báo lưu ý quan trọng cho học viên",
        content: `
> [!NOTE]
> Ghi chú hướng dẫn thêm cho học viên về cú pháp câu lệnh.

> [!WARNING]
> Lưu ý tránh sử dụng truy vấn lồng không tối ưu (subquery N+1).
`
    }
];

export const MARKDOWN_SNIPPETS = [
    {
        label: "sql",
        insertText: "```sql\n${1:-- Viết câu truy vấn SQL tại đây}\n```\n$0",
        documentation: "Chèn khối editor SQL"
    },
    {
        label: "table",
        insertText: "| ${1:Cột 1    } | ${2:Cột 2    } |\n| :-------- | :-------- |\n| ${3:Dữ liệu 1} | ${4:Dữ liệu 2} |\n$0",
        documentation: "Chèn bảng Markdown chuẩn"
    },
    {
        label: "schema",
        insertText: "### Bảng: '${1:TableName}'\n\n| Tên cột | Kiểu dữ liệu | Ràng buộc       |\n| :------ | :----------- | :-------------- |\n| ${2:id } | ${3:int      } | ${4:PRIMARY KEY} |\n$0",
        documentation: "Chèn mẫu bảng Schema cơ sở dữ liệu"
    },
    {
        label: "example",
        insertText: "## Ví dụ\n### Dữ liệu đầu vào\n| ${1:id} | ${2:name} |\n| :-- | :---- |\n| 1   | Test  |\n\n### Kết quả mong muốn\n| ${1:id} |\n| :-- |\n| 1   |\n$0",
        documentation: "Chèn mẫu Ví dụ dữ liệu đầu vào & đầu ra"
    },
    {
        label: "callout",
        insertText: "> [!${1|NOTE,WARNING,TIP,IMPORTANT|}]\n> ${2:Nội dung ghi chú}\n$0",
        documentation: "Chèn khối Callout thông báo"
    }
];
