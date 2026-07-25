CREATE DATABASE IF NOT EXISTS topsis_catfood;
USE topsis_catfood;

-- ======================
-- ROLES
-- ======================

CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ======================
-- USERS
-- ======================

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    role_id INT NOT NULL,

    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (role_id)
    REFERENCES roles(id)
);

-- ======================
-- CRITERIA
-- ======================

CREATE TABLE criteria (
    id INT PRIMARY KEY AUTO_INCREMENT,

    code VARCHAR(20) NOT NULL UNIQUE,
    criteria_name VARCHAR(100) NOT NULL,

    weight DECIMAL(5,2) NOT NULL,

    type ENUM('benefit','cost') NOT NULL,

    description TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ======================
-- ALTERNATIVES
-- ======================

CREATE TABLE alternatives (
    id INT PRIMARY KEY AUTO_INCREMENT,

    product_code VARCHAR(20) NOT NULL UNIQUE,

    product_name VARCHAR(150) NOT NULL,

    brand VARCHAR(100),

    category VARCHAR(100),

    package_weight DECIMAL(10,2),

    image_url TEXT,

    description TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ======================
-- ALTERNATIVE SCORES
-- ======================

CREATE TABLE alternative_scores (
    id INT PRIMARY KEY AUTO_INCREMENT,

    alternative_id INT NOT NULL,
    criteria_id INT NOT NULL,

    score DECIMAL(10,2) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (alternative_id)
        REFERENCES alternatives(id)
        ON DELETE CASCADE,

    FOREIGN KEY (criteria_id)
        REFERENCES criteria(id)
        ON DELETE CASCADE
);