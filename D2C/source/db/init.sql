-- Runs once, when the Postgres container is first created.
-- One database per service: services never share tables.
CREATE DATABASE auth_db;
CREATE DATABASE product_db;
CREATE DATABASE order_db;
