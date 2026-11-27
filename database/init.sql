CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(30) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  course VARCHAR(100) NOT NULL DEFAULT 'BCA',
  semester INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO students (roll_no, name, email, course, semester)
VALUES
  ('BCA001', 'Aarav Sharma', 'aarav@example.com', 'BCA', 5),
  ('BCA002', 'Meera Patel', 'meera@example.com', 'BCA', 3)
ON DUPLICATE KEY UPDATE name = VALUES(name);
