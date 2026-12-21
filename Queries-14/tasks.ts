/* 
-- Display all books with their titles and prices, ordered by price (lowest to highest)
-- select title, price from books order by price asc

-- Find all distinct countries where customers are from
-- select distinct country from customers

-- Find all books whose titles start with "The"
-- select * from books where title like 'The%'

-- Change the column name first_name to customer_first_name in the customers table
-- alter table customers 
-- rename column first_name to customer_first_name

-- Find all books in the Fantasy genre
-- select * from books where genre = 'Fantasy'

-- Count the total number of orders in the database
-- select count(*) from orders

-- Find the average price of books by genre, but only show genres with an average price greater than $14
-- select genre, avg(price) as average_price from books group by genre having avg(price) > 14

-- Find all customers whose email addresses end with .com and are from either USA or UK
-- select * from customers where email ilike ('%.com') and (country = 'USA' or country = 'UK')

-- Display all customers with their full name in uppercase (concatenated first and last name),
-- original email, and city in lowercase.
-- Only show customers from USA or UK.
-- select concat(upper(customer_first_name) , ' ',  upper(last_name)) as full_name, email, lower(city) 
-- as city_lowercase 
-- from customers where country = 'USA' or country = 'UK'


-- Find the total revenue, average order amount, maximum order amount, and
-- minimum order amount from all orders placed in June 2023.
select 
  sum(total_amount) as total_revenue,
  round(avg(total_amount), 2) as avg_order_amount,
  max(total_amount) as max_order_amount,
  min(total_amount) as min_order_amount,
  count(*) as total_orders_in_june
  from orders where order_date between '2023-06-01' and '2023-06-30'
























*/