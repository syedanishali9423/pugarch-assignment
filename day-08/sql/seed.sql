USE facility_db;
INSERT INTO users(name,email,password,role) VALUES ('Admin','admin@example.com','hashed','admin'),('Inspector One','insp@example.com','hashed','inspector');
INSERT INTO departments(name) VALUES ('Engineering'),('HR'),('Maintenance');
INSERT INTO employees(name,salary,department_id) VALUES ('Asha',60000,1),('Ravi',45000,2),('Neha',75000,1),('Om',38000,3);
INSERT INTO facilities(name,location,hygiene_score,department_id) VALUES ('Block A Restroom','Pune',42,3),('Canteen','Nagpur',81,3),('Block B Restroom','Mumbai',35,3);
INSERT INTO inspections(facility_id,inspector_id,score,notes,inspected_on) VALUES (1,2,40,'Dirty floor','2026-10-01'),(1,2,45,'Improved','2026-11-01'),(2,2,85,'Good','2026-10-05'),(3,2,30,'Odor issue','2026-10-10');
INSERT INTO complaints(facility_id,description,status) VALUES (1,'No water','open'),(1,'Bad smell','open'),(3,'Broken tap','resolved');
