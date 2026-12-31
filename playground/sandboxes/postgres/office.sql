CREATE TABLE departments (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE employees (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    salary INTEGER
);

INSERT INTO departments VALUES
    (1, 'Kỹ thuật'),
    (2, 'Kinh doanh'),
    (3, 'Nhân sự');

INSERT INTO employees VALUES
    (1, 'Lê Minh', 1, 25000000),
    (2, 'Trần Ngọc', 1, 30000000),
    (3, 'Hà Phương', 2, 18000000),
    (4, 'Vũ Dũng', 3, 21000000);
