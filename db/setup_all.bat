@echo off
REM ============================================
REM Hospital Management System - Database Setup
REM Windows Batch Script
REM ============================================

echo ========================================
echo Hospital Management System
echo Database Setup Script
echo ========================================
echo.

set /p DB_USER="Enter PostgreSQL username (default: postgres): "
if "%DB_USER%"=="" set DB_USER=postgres

set /p DB_NAME="Enter database name (default: hospital_db): "
if "%DB_NAME%"=="" set DB_NAME=hospital_mgmt

echo.
echo Running SQL scripts...
echo.

echo [1/7] Creating schema...
psql -U %DB_USER% -d %DB_NAME% -f 00_create_schema.sql
if %ERRORLEVEL% NEQ 0 goto error

echo [2/7] Creating tables...
psql -U %DB_USER% -d %DB_NAME% -f 01_create_tables.sql
if %ERRORLEVEL% NEQ 0 goto error

echo [3/7] Creating indexes...
psql -U %DB_USER% -d %DB_NAME% -f 02_create_indexes.sql
if %ERRORLEVEL% NEQ 0 goto error

echo [4/7] Creating functions...
psql -U %DB_USER% -d %DB_NAME% -f 03_create_functions.sql
if %ERRORLEVEL% NEQ 0 goto error

echo [5/7] Creating triggers...
psql -U %DB_USER% -d %DB_NAME% -f 04_create_triggers.sql
if %ERRORLEVEL% NEQ 0 goto error

echo [6/7] Creating views...
psql -U %DB_USER% -d %DB_NAME% -f 05_create_views.sql
if %ERRORLEVEL% NEQ 0 goto error

echo [7/7] Inserting sample data...
psql -U %DB_USER% -d %DB_NAME% -f 06_insert_sample_data.sql
if %ERRORLEVEL% NEQ 0 goto error

echo.
echo ========================================
echo Database setup completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. Update server/.env with your database credentials
echo 2. Run: cd server ^&^& npm install
echo 3. Run: npm run dev
echo.
pause
exit /b 0

:error
echo.
echo ========================================
echo ERROR: Database setup failed!
echo ========================================
echo Please check the error messages above.
echo.
pause
exit /b 1
