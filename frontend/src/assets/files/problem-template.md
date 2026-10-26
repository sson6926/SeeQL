---
title: "Combine Two Tables"
slug: "combine-two-tables"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Left Join"]
---
## Mô tả đề bài

Table: `Person`

| Column Name | Type |
| :--- | :--- |
| personId | int |
| lastName | varchar |
| firstName | varchar |

`personId` is the primary key (column with unique values) for this table.  
This table contains information about the ID of some persons and their first and last names.

Table: `Address`

| Column Name | Type |
| :--- | :--- |
| addressId | int |
| personId | int |
| city | varchar |
| state | varchar |

`addressId` is the primary key (column with unique values) for this table.  
Each row of this table contains information about the city and state of one person with ID = `personId`.

Write a solution to report the first name, last name, city, and state of each person in the `Person` table. If the address of a `personId` is not present in the `Address` table, report `null` instead.

Return the result table in **any order**.

---

### Ví dụ minh họa (Example 1)

#### Input:

`Person` table:

| personId | lastName | firstName |
| :--- | :--- | :--- |
| 1 | Wang | Allen |
| 2 | Alice | Bob |

`Address` table:

| addressId | personId | city | state |
| :--- | :--- | :--- | :--- |
| 1 | 2 | New York City | New York |
| 2 | 3 | Leetcode | California |

#### Output:

| firstName | lastName | city | state |
| :--- | :--- | :--- | :--- |
| Allen | Wang | Null | Null |
| Bob | Alice | New York City | New York |

#### Explanation:

There is no address in the Address table for personId = 1, so we return null in their city and state.  
addressId = 1 contains information about personId = 2, including their city and state.

```sql:starter
# Write your MySQL query statement below
```

```sql:solution
SELECT firstName, lastName, city, state
FROM Person
LEFT JOIN Address USING (personId);
```

## Cấu trúc bảng (Schema)

```sql:schema
CREATE TABLE IF NOT EXISTS Person (personId INT, firstName VARCHAR(255), lastName VARCHAR(255));
CREATE TABLE IF NOT EXISTS Address (addressId INT, personId INT, city VARCHAR(255), state VARCHAR(255));
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample
INSERT INTO Person (personId, lastName, firstName) VALUES ('1', 'Wang', 'Allen');
INSERT INTO Address (addressId, personId, city, state) VALUES ('1', '2', 'New York City', 'New York');
```

```testcase:002-hidden:hidden
INSERT INTO Person (personId, lastName, firstName) VALUES ('1', 'Wang', 'Allen');
INSERT INTO Person (personId, lastName, firstName) VALUES ('2', 'Alice', 'Bob');
INSERT INTO Address (addressId, personId, city, state) VALUES ('1', '2', 'New York City', 'New York');
INSERT INTO Address (addressId, personId, city, state) VALUES ('2', '3', 'Leetcode', 'California');
```
