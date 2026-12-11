-- MySQL schema. Run: mysql -u root -p < schema.sql
CREATE DATABASE IF NOT EXISTS facility_db; USE facility_db;
CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(150) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL, role VARCHAR(30) DEFAULT 'staff');
CREATE TABLE departments (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) UNIQUE NOT NULL);
CREATE TABLE employees (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, salary DECIMAL(10,2) NOT NULL, department_id INT NOT NULL,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE RESTRICT);
CREATE TABLE facilities (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, location VARCHAR(120) NOT NULL, hygiene_score INT DEFAULT 0,
  department_id INT, FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL);
CREATE TABLE inspections (id INT AUTO_INCREMENT PRIMARY KEY, facility_id INT NOT NULL, inspector_id INT, score INT NOT NULL, notes TEXT, inspected_on DATE NOT NULL,
  FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE, FOREIGN KEY (inspector_id) REFERENCES users(id) ON DELETE SET NULL);
CREATE TABLE complaints (id INT AUTO_INCREMENT PRIMARY KEY, facility_id INT NOT NULL, description TEXT NOT NULL, status VARCHAR(20) DEFAULT 'open', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (facility_id) REFERENCES facilities(id) ON DELETE CASCADE);
CREATE INDEX idx_inspections_facility ON inspections(facility_id);   -- speeds up JOINs / history lookups
CREATE INDEX idx_complaints_facility ON complaints(facility_id);
