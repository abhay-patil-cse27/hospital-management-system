-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - DATABASE SETUP
-- ============================================
-- Run this FIRST to create the database and user
-- Execute as PostgreSQL superuser (postgres)
-- ============================================

-- Create database (if not exists)
-- Note: You may need to run this separately as it cannot be in a transaction
-- CREATE DATABASE hospital_db;

-- Connect to hospital_db database before running the rest
-- \c hospital_db

-- Create user (optional - if you want a dedicated user)
-- CREATE USER hospital_admin WITH PASSWORD 'your_secure_password';
-- GRANT ALL PRIVILEGES ON DATABASE hospital_db TO hospital_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO hospital_admin;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO hospital_admin;

-- Success message
SELECT 'Database setup complete! Now run the other SQL files in order.' as status;
