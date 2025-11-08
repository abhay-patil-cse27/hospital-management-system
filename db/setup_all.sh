#!/bin/bash
# ============================================
# Hospital Management System - Database Setup
# Linux/Mac Shell Script
# ============================================

echo "========================================"
echo "Hospital Management System"
echo "Database Setup Script"
echo "========================================"
echo ""

# Get database credentials
read -p "Enter PostgreSQL username (default: postgres): " DB_USER
DB_USER=${DB_USER:-postgres}

read -p "Enter database name (default: hospital_db): " DB_NAME
DB_NAME=${DB_NAME:-hospital_db}

echo ""
echo "Running SQL scripts..."
echo ""

# Function to run SQL file
run_sql() {
    echo "[$1] $2..."
    psql -U "$DB_USER" -d "$DB_NAME" -f "$3"
    if [ $? -ne 0 ]; then
        echo ""
        echo "========================================"
        echo "ERROR: Database setup failed at step $1"
        echo "========================================"
        exit 1
    fi
}

# Run all scripts in order
run_sql "1/7" "Creating schema" "00_create_schema.sql"
run_sql "2/7" "Creating tables" "01_create_tables.sql"
run_sql "3/7" "Creating indexes" "02_create_indexes.sql"
run_sql "4/7" "Creating functions" "03_create_functions.sql"
run_sql "5/7" "Creating triggers" "04_create_triggers.sql"
run_sql "6/7" "Creating views" "05_create_views.sql"
run_sql "7/7" "Inserting sample data" "06_insert_sample_data.sql"

echo ""
echo "========================================"
echo "Database setup completed successfully!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Update server/.env with your database credentials"
echo "2. Run: cd server && npm install"
echo "3. Run: npm run dev"
echo ""
