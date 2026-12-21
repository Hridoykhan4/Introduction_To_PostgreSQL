/* 
-- Scalar Function
-- upper, lower, concat, length
-- select upper(first_name) as first_name_in_upper, first_name from students
-- select upper(first_name), first_name from students // column er naam upper thakbe
-- select lower(first_name) as first_name_in_lower, first_name from students
-- select concat(first_name, last_name) from students
-- select first_name, length(first_name) as name_length from students;

-- Aggregate Function
-- avg, max, min, sum, total
-- Average age of students
-- select avg(age) as avg_age from students
-- Max age
-- select max(age) as max_age from students;
-- select min(age) as min_age from students
-- select sum(age) as sum_total_age from students
select count(first_name) as total_students from students

*/