CREATE TABLE customers (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id),
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    status TEXT
);

INSERT INTO customers VALUES
    (1, 'Nguyễn Minh Anh', 'Hà Nội'),
    (2, 'Trần Hoàng Nam', 'Đà Nẵng'),
    (3, 'Lê Khánh Linh', 'TP. HCM'),
    (4, 'Phạm Tuấn Tú', 'Hải Phòng'),
    (5, 'Vũ Thanh Mai', 'Cần Thơ');

INSERT INTO products VALUES
    (1, 'Bàn phím cơ', 1290000),
    (2, 'Chuột không dây', 450000),
    (3, 'Tai nghe', 820000),
    (4, 'Màn hình 27"', 4900000);

INSERT INTO orders VALUES
    (101, 1, 1, 2, 'Đã giao'),
    (102, 3, 2, 1, 'Đang giao'),
    (103, 2, 3, 2, 'Đã giao'),
    (104, 5, 4, 1, 'Đã giao'),
    (105, 4, 2, 3, 'Đã hủy'),
    (106, 2, 1, 1, 'Đang giao'),
    (107, 1, 3, 2, 'Đã giao');
