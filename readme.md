STARTED TO LEARN POSTGRES

<!-- create table students (id serial primary key)


serial hcche type 

create database school

-- create database school;

-- drop database school;

-- create table students(
--   id serial,
--   name varchar(50),
--   age int,
--   isActive boolean,
--   dob date
-- );


-- drop table students

-- DROP + recreate if already exists
-- drop table if exists students

create table students(
  id serial primary key,
  name varchar(20) not null,
  email varchar(100) unique,
  age smallint check (age >= 18),
  isActive boolean default true
)


 -->