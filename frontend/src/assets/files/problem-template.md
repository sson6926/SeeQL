---
title: "Tìm địa chỉ và thông tin cư trú của nhân viên"
topic: "JOINS"
difficulty: "EASY"
type: "QUERY"
timeLimit: 1000
memoryLimit: 256
tags: ["SQL", "Left Join", "Relational Database", "Person", "Address"]
---

## Mô tả đề bài

Hệ thống quản lý nhân sự của công ty lưu trữ thông tin cá nhân và thông tin địa chỉ cư trú của nhân viên tại hai bảng riêng biệt: **Person** và **Address**.

Viết một câu truy vấn SQL để lấy danh sách đầy đủ gồm các thông tin: `firstName`, `lastName`, `city`, và `state` của từng nhân viên trong bảng **Person**.

> [!NOTE]
> - Nếu địa chỉ của một nhân viên (`personId`) không tồn tại trong bảng **Address**, hệ thống vẫn cần hiển thị thông tin nhân viên đó và báo cáo giá trị `NULL` cho cả hai trường `city` và `state`.
> - Kết quả trả về có thể sắp xếp theo bất kỳ thứ tự nào.

---

### Cấu trúc dữ liệu đầu vào

Bảng **Person**:
| Tên cột | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| `personId` | INT | Khóa chính định danh duy nhất của nhân viên |
| `lastName` | VARCHAR(255) | Họ của nhân viên |
| `firstName` | VARCHAR(255) | Tên của nhân viên |

Bảng **Address**:
| Tên cột | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| `addressId` | INT | Khóa chính của bảng địa chỉ |
| `personId` | INT | Mã định danh nhân viên (khóa ngoại liên kết tới Person) |
| `city` | VARCHAR(255) | Thành phố cư trú |
| `state` | VARCHAR(255) | Tỉnh / Bang cư trú |

---

### Ví dụ minh họa

#### Dữ liệu đầu vào (Input):

Bảng **Person**:
| personId | lastName | firstName |
| :--- | :--- | :--- |
| 1 | Wang | Allen |
| 2 | Alice | Bob |

Bảng **Address**:
| addressId | personId | city | state |
| :--- | :--- | :--- | :--- |
| 1 | 2 | New York City | New York |
| 2 | 3 | Leetcode | California |

#### Kết quả đầu ra (Output):
| firstName | lastName | city | state |
| :--- | :--- | :--- | :--- |
| Allen | Wang | NULL | NULL |
| Bob | Alice | New York City | New York |

#### Giải thích chi tiết:
- Nhân viên có `personId = 1` (Allen Wang) không có bản ghi tương ứng nào trong bảng **Address**, vì vậy hai cột `city` và `state` được gán giá trị `NULL`.
- Nhân viên có `personId = 2` (Bob Alice) có địa chỉ tại thành phố `New York City`, bang `New York`.
- Bản ghi có `addressId = 2` trong bảng Address ứng với `personId = 3` không thuộc bảng Person nên không xuất hiện trong kết quả đầu ra.

> [!TIP]
> Sử dụng mệnh đề `LEFT JOIN` giữa bảng `Person` và `Address` với điều kiện ghép nối `Person.personId = Address.personId`.

```sql:starter
-- Viết câu truy vấn SQL của bạn tại đây:
SELECT 
```

```sql:solution
SELECT 
    p.firstName,
    p.lastName,
    a.city,
    a.state
FROM Person p
LEFT JOIN Address a ON p.personId = a.personId;
```

## Cấu trúc bảng (Schema)
```sql:schema
CREATE TABLE Person (
    personId INT PRIMARY KEY,
    lastName VARCHAR(255),
    firstName VARCHAR(255)
);

CREATE TABLE Address (
    addressId INT PRIMARY KEY,
    personId INT,
    city VARCHAR(255),
    state VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)
```testcase:Testcase 1:visible
INSERT INTO Person (personId, lastName, firstName) VALUES
  (1, 'Wang', 'Allen'),
  (2, 'Alice', 'Bob');
INSERT INTO Address (addressId, personId, city, state) VALUES
  (1, 2, 'New York City', 'New York'),
  (2, 3, 'Leetcode', 'California');
```

```testcase:Testcase 2:visible
INSERT INTO Person (personId, lastName, firstName) VALUES
  (1, 'Tran', 'Van A'),
  (2, 'Nguyen', 'Thi B'),
  (3, 'Le', 'Hoang C');
INSERT INTO Address (addressId, personId, city, state) VALUES
  (1, 1, 'Ha Noi', 'HN'),
  (2, 2, 'Da Nang', 'DN');
```

```testcase:Testcase 3:hidden
INSERT INTO Person (personId, lastName, firstName) VALUES
  (100, 'Do', 'Minh D');
```
