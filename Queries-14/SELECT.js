/* CREATE TABLE if not exists students (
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
-- select * from students
-- select first_name, age from students

-- column alias
-- select first_name as "First Name", age as "USER AGE", blood_group as "Blood" from students

-- sorting
-- select first_name, blood_group, country, dob, age from students order by age asc
-- select first_name, blood_group, country, dob, age from students order by dob desc

-- distinct, kono ekTa column er distinct value koyta ase dekhe feltasi, country koyta ase total
-- select distinct country from students
-- select distinct course from students

-- data filtering
-- = operator
-- select students from Pakistan
-- select first_name, country from students where country = 'Pakistan'

-- select students with 'A' grade in physics
-- select first_name, last_name from students where grade = 'A'

-- select students with a specific blood group ('A+')
-- select first_name from students where blood_group = 'A+'

-- OR Operator
-- Select students from the nepal or from Bangladesh
-- select first_name, last_name, country from students where country = 'India' or country = 'Nepal'

-- select students with a grade of 'A' or 'B' in Mathematics or Physics (AND, OR mix)
-- select first_name, grade, course from students
-- where (grade = 'A' or grade = 'B') and (course = 'Mathematics' or course = 'Physics')

-- AND Operator
-- Select students from the nepal the age is 20
-- select first_name, country, age from students where country = 'Nepal' and age = 20

-- Select students from the Nepal or from Bangladesh and the age is 20
-- select first_name, country, age from students where (country = 'Nepal' or country= 'Bangladesh') and age = 20


-- Comparison operators
-- select students older than 20
-- select * from students
-- where age > 20

-- select * from students
-- where age >= 20

-- select students those are not from BD
-- select first_name, country from students where country != 'Bangladesh'
-- select first_name from students where country <> 'Bangladesh'

-- between operator
--  select students whose age is between 20 and 22
--select first_name, last_name, age from students where age between 20 and 22    -- 20 & 22 (shoho) er moddhe

-- select distinct age from students
-- select students those of birth is between 2006-2008
-- select first_name, last_name, dob from students where 
-- dob between '2006-01-01' and '2008-01-01'


-- select students from nepal, pakistan or india
-- select first_name, age from students where country = 'Nepal' or country = 'Pakistan' or country = 'India'
-- select first_name, country from students where country in ('Pakistan', 'Nepal', 'India')

-- select students enrolled in 'Physics', 'Mathematics', 'Biology'
-- select first_name, course from students where course in ('Physics', 'Biology')

-- Like, ILike, search type er kaj
-- Select students whose first name starts with 'A'
-- select * from students where first_name like 'A%'
-- M diye shuru kin2 total character hobe total 6, mane M er por _____
-- select first_name from students where first_name like 'M_____' -- Maliha, Mehedi
-- shurute ja iccha ta sheshe a thakbe
-- select first_name from students where first_name like '%a'

-- shurute ja iccha last er aager character a
-- select first_name from students where first_name like '%a_' --Arafat, Rifat, Imran, Rayhan

-- select first_name from students where first_name like '%a__' -- Rumana, Farhana

-- case insensitive, m/M doesn't matter
-- select first_name from students where first_name ilike 'm%'

-- select students whose last name ends with 'n'
-- select last_name, country from students where last_name like '%n'




-- Not operator
-- select students who are not from Bangladesh


-- Select students who are not from Bangladesh

-- NOT OPERATOR
-- Select students those are not from Bangladesh
-- select first_name, country from students where not country = 'Bangladesh'
-- Select students whose grade is not 'A'
select first_name, grade from students where not grade = 'A'

















 */