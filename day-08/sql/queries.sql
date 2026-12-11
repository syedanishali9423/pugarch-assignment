USE facility_db;
-- 1. Employees of each department
SELECT d.name AS department, e.name AS employee, e.salary FROM employees e JOIN departments d ON d.id = e.department_id ORDER BY d.name;
-- 2. Average salary per department
SELECT d.name, ROUND(AVG(e.salary),2) AS avg_salary FROM employees e JOIN departments d ON d.id = e.department_id GROUP BY d.name;
-- 3. Highest paid employee
SELECT name, salary FROM employees WHERE salary = (SELECT MAX(salary) FROM employees);
-- 4. Poor facilities (score < 50)
SELECT name, location, hygiene_score FROM facilities WHERE hygiene_score < 50 ORDER BY hygiene_score;
-- 5. Complaint count per facility (only those with more than 1)
SELECT f.name, COUNT(c.id) AS complaints FROM facilities f JOIN complaints c ON c.facility_id = f.id GROUP BY f.id, f.name HAVING COUNT(c.id) > 1;
-- 6. Inspection history of one facility
SELECT i.inspected_on, i.score, i.notes, u.name AS inspector FROM inspections i LEFT JOIN users u ON u.id = i.inspector_id WHERE i.facility_id = 1 ORDER BY i.inspected_on DESC;
-- 7. Transaction example
START TRANSACTION; UPDATE facilities SET hygiene_score = 50 WHERE id = 1; INSERT INTO inspections(facility_id,score,notes,inspected_on) VALUES (1,50,'Re-inspection',CURDATE()); COMMIT;
