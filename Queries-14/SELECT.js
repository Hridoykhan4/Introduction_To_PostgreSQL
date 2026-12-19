/* 
CREATE TABLE if not exists students (
  student_id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) not null,
  last_name VARCHAR(50) not null,
  age INT,
  grade CHAR(2),
  course VARCHAR(50),
  email VARCHAR(100) unique,
  dob DATE,
  blood_group VARCHAR(5),
  country VARCHAR(50)
);

-- INSERT INTO students(first_name, last_name, age, grade, course, email, dob, blood_group, country) values ('Arafat', 'Rahman', 20, 'A+', 'Computer Science', 'arafat.rahman01@example.com', '2006-03-14', 'O+', 'Bangladesh'),
--   ('Nadia', 'Islam', 21, 'A', 'Software Engineering', 'nadia.islam02@example.com', '2005-07-22', 'A+', 'Bangladesh'),
--   ('Tanvir', 'Ahmed', 19, 'B+', 'Data Science', 'tanvir.ahmed03@example.com', '2007-01-11', 'B+', 'Bangladesh'),
--   ('Sumaiya', 'Akter', 22, 'A+', 'Mathematics', 'sumaiya.akter04@example.com', '2004-11-05', 'AB+', 'Bangladesh'),
--   ('Mehedi', 'Hasan', 20, 'B', 'Physics', 'mehedi.hasan05@example.com', '2006-05-19', 'O-', 'Bangladesh'),
--   ('Farhana', 'Chowdhury', 21, 'A', 'Economics', 'farhana.c06@example.com', '2005-09-30', 'A-', 'Bangladesh'),
--   ('Sakib', 'Mahmud', 23, 'C+', 'Chemistry', 'sakib.mahmud07@example.com', '2003-12-02', 'B-', 'Bangladesh'),
--   ('Tasnim', 'Jahan', 19, 'A+', 'Biology', 'tasnim.jahan08@example.com', '2007-04-18', 'O+', 'Bangladesh'),
--   ('Rifat', 'Karim', 22, 'B+', 'Computer Science', 'rifat.karim09@example.com', '2004-08-27', 'A+', 'Bangladesh'),
--   ('Mithila', 'Roy', 20, 'A', 'Statistics', 'mithila.roy10@example.com', '2006-02-09', 'B+', 'India'),
--   ('Imran', 'Hossain', 24, 'C', 'History', 'imran.hossain11@example.com', '2002-06-15', 'O+', 'Bangladesh'),
--   ('Sabrina', 'Sultana', 21, 'A+', 'English', 'sabrina.sultana12@example.com', '2005-10-03', 'AB-', 'Bangladesh'),
--   ('Nafis', 'Iqbal', 20, 'B+', 'Software Engineering', 'nafis.iqbal13@example.com', '2006-07-12', 'A+', 'Bangladesh'),
--   ('Lamia', 'Begum', 19, 'A', 'Accounting', 'lamia.begum14@example.com', '2007-03-25', 'O-', 'Bangladesh'),
--   ('Fahim', 'Faisal', 22, 'B', 'Finance', 'fahim.faisal15@example.com', '2004-01-29', 'B+', 'Bangladesh'),
--   ('Anika', 'Tabassum', 21, 'A+', 'Information Systems', 'anika.tabassum16@example.com', '2005-12-17', 'A-', 'Bangladesh'),
--   ('Sajid', 'Alam', 23, 'C+', 'Mechanical Eng', 'sajid.alam17@example.com', '2003-05-08', 'O+', 'Pakistan'),
--   ('Priya', 'Das', 20, 'A', 'Computer Science', 'priya.das18@example.com', '2006-09-14', 'B-', 'Nepal'),
--   ('Mahmudul', 'Tariq', 21, 'B+', 'Electrical Eng', 'mahmudul.tariq19@example.com', '2005-04-06', 'AB+', 'Bangladesh'),
--   ('Zarin', 'Subah', 19, 'A+', 'Data Science', 'zarin.subah20@example.com', '2007-08-21', 'O+', 'Bangladesh'),
--   ('Rayhan', 'Kabir', 22, 'B', 'Cybersecurity', 'rayhan.kabir21@example.com', '2004-06-30', 'A+', 'Bangladesh'),
--   ('Tisha', 'Moni', 20, 'A', 'Psychology', 'tisha.moni22@example.com', '2006-11-11', 'B+', 'Bangladesh'),
--   ('Ashraful', 'Mia', 24, 'C', 'Sociology', 'ashraful.mia23@example.com', '2002-02-19', 'O-', 'Bangladesh'),
--   ('Jannatul', 'Ferdous', 21, 'A+', 'Biotechnology', 'jannatul.f24@example.com', '2005-07-04', 'A+', 'Bangladesh'),
--   ('Emon', 'Sarker', 20, 'B+', 'Networking', 'emon.sarker25@example.com', '2006-10-28', 'B-', 'Bangladesh'),
--   ('Maliha', 'Noor', 19, 'A', 'Marketing', 'maliha.noor26@example.com', '2007-05-16', 'AB+', 'Sri Lanka'),
--   ('Shuvo', 'Debnath', 22, 'B+', 'AI Engineering', 'shuvo.debnath27@example.com', '2004-03-07', 'O+', 'Bangladesh'),
--   ('Rumana', 'Khatun', 23, 'C+', 'Law', 'rumana.khatun28@example.com', '2003-09-23', 'A-', 'Bangladesh'),
--   ('Tariqul', 'Islam', 21, 'B', 'Civil Eng', 'tariqul.islam29@example.com', '2005-12-12', 'B+', 'Bangladesh'),
--   ('Sadia', 'Afrin', 20, 'A+', 'Software Engineering', 'sadia.afrin30@example.com', '2006-01-01', 'O+', 'Bangladesh');

-- using select
select * from students

*/