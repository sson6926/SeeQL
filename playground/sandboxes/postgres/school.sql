CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    major TEXT
);

CREATE TABLE courses (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL
);

CREATE TABLE grades (
    student_id INTEGER REFERENCES students(id),
    course_id INTEGER REFERENCES courses(id),
    score DOUBLE PRECISION
);

INSERT INTO students VALUES
    (1, 'Ngô Gia Bảo', 'CNTT'),
    (2, 'Lê Bảo Anh', 'Kinh tế'),
    (3, 'Lý Hải Đăng', 'CNTT');

INSERT INTO courses VALUES
    (1, 'Cơ sở dữ liệu'),
    (2, 'Lập trình Python');

INSERT INTO grades VALUES
    (1, 1, 8.5),
    (2, 1, 9.0),
    (3, 2, 7.5),
    (3, 1, 8.0);
