-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - SCHEMA SETUP
-- ============================================
-- Run this FIRST to create custom schema
-- ============================================

-- Create custom schema
CREATE SCHEMA IF NOT EXISTS hospital;

-- Set search path to use hospital schema by default
SET search_path TO hospital, public;

-- Grant permissions (if using a specific user)
-- GRANT ALL ON SCHEMA hospital TO your_user;
-- GRANT ALL ON ALL TABLES IN SCHEMA hospital TO your_user;
-- GRANT ALL ON ALL SEQUENCES IN SCHEMA hospital TO your_user;
-- GRANT ALL ON ALL FUNCTIONS IN SCHEMA hospital TO your_user;

-- Success message
SELECT 'Schema "hospital" created successfully!' as status;
SELECT 'Current search path: ' || current_setting('search_path') as info;
