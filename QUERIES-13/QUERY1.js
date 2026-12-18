/* 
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
-- create table students(
--   id serial primary key,
--   name varchar(20) not null,
--   email varchar(100) unique,
--   age smallint check (age >= 18),
--   isActive boolean default true
-- )
-- drop table students
-- create table students (
--   id serial,
--   username varchar(20) not null,
--   email varchar(100),
--   age smallint check (age >= 18),
--   isActive boolean default true,
--   primary key(id),
--   -- name kamal r email kamal@gmail onno row te hoite parbena
--   unique(username, email)
-- )
-- create table person (
--   id serial,
--   username varchar(50),
--   email varchar(50),
--   age int check (age >= 20),
--   isActive boolean default true,
--   primary key (id),
--   unique (username, email)
-- )
-- amra shikhbo single rowe insert
-- insert into
--   person (id, username, email, age, isActive)
-- values
--   (2, 'mizan', 'mizan@mail.com', 28, true)

-- is active dilam na
-- insert into
--   person (id, username, email, age)
-- values
--   (2, 'kamal', 'mizan@mail.com', 28)


-- -- select username, email from person;
-- select * from person;

*/


