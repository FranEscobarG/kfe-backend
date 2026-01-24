CREATE DATABASE kfe_db;
USE kfe_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'empleado') DEFAULT 'empleado',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('Desayunos');
INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('Comidas');
INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('Bebidas Frias y Refrescos');
INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('Bollería y Repostería');
INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('Cafés');
INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('Tes e infuciones');
INSERT INTO `kfe_db`.`categories` (`name`) VALUES ('De Temporada');

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    image_url VARCHAR(255),
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_amount DECIMAL(10,2) NOT NULL,
    cash_received DECIMAL(10,2),
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sale_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sale_id INT,
    product_id INT,
    quantity INT,
    unit_price DECIMAL(10,2),
    FOREIGN KEY (sale_id) REFERENCES sales(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);  