/*
 create table employe (
  id serial,
  name varchar(100),
  age int
);

-- renaming table name
-- alter table employe rename to employees

-- add column, chaile amra unique, check etc constraint o use korte pari
-- alter table employees add column email varchar(50);

-- Drop a column
-- alter table employees drop column email;

-- Renaming a column
-- alter table employees rename column username to user_name

-- Modify a constraint, name er varchar k 50 kore dibo 100 theke
-- alter table employees 
--   alter column user_name type varchar(50)

-- Add constrain in a column
-- alter table employees 
-- alter column email set not null

-- DROP CONSTRAINT
-- alter table employees
-- alter column email drop not null

-- set default values
-- email null jacche so default dicchi
-- insert into employees (user_name, age) values('Kamal', 56)
-- insert into employees (user_name, age, email) values ('Yamal', 21, 'yamaha22@gmail.com');

-- alter table employees
-- alter column email set default 'test@gmail.com'
-- email er default k drop kortasi coz ami table level e eTak unique rakhtasi
-- alter table employees alter column email drop default;

-- Add constraint (table-level constraint)
-- alter table employees add constraint unique_employees_email unique(email)

-- primary key banailam id k
-- alter table employees add constraint pk_employees_id primary key(id)

-- remove unique email constraint
-- alter table employees drop constraint unique_employees_email;

-- select * from employees
 */